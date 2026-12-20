import { system, world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

import { enqueueUniqueKernelTask, registerKernelTaskGroup, registerTickHandler } from "../kernel/index.js";
import { DeferredPersistence } from "../kernel/deferred-persistence.js";
import { ShardedStateStore } from "../kernel/sharded-state-store.js";
import { deserializeVersionedState, serializeVersionedState } from "../kernel/versioned-state.js";
import { createWorldDynamicPropertyStorage } from "../kernel/world-dynamic-property-storage.js";
import { KineticWorld } from "./kinetic-world.js";
import { registerCreativeMotorValueBoards } from "./creative-motor-value-board.js";
import { registerBlockComponent } from "../kernel/register-block-component.js";
import { playCreateSound } from "../effects/effects-runtime.js";
import { creativeMotorPlacementFacing, neighborHasMotorShaftPort } from "./creative-motor-placement.js";
import { axisForStates, cogwheelKind, facingValueForAxis, isValidCogwheelPosition, rotatedPillarAxis, SIMPLE_RELAY_BLOCKS } from "./simple-relay-parity.js";
import { GEARBOX_BLOCK, GEARBOX_TYPES, VERTICAL_GEARBOX_BLOCK, cardinalForVerticalGearboxAxis, gearboxAxisForStates, rotatedGearboxAxis, verticalGearboxAxisForPlacement } from "./gearbox-parity.js";
import { ENCASED_SHAFT_TYPES, encasedShaftForApplication, encasedShaftPermutationStates } from "./encased-shaft-parity.js";
import { ENCASED_COGWHEEL_TYPES, baseCogwheelForEncased, encasedCogwheelForApplication, encasedCogwheelPermutationStates, encasedCogwheelWrenchChange } from "./encased-cogwheel-parity.js";
import { METAL_GIRDER_BLOCK, METAL_GIRDER_ENCASED_SHAFT_BLOCK, SHAFT_ITEM, girderEncasedAxisForApplication, girderEncasedPermutationStates, girderStatesAfterShaftRemoval } from "./girder-encased-shaft-parity.js";
import { CHAIN_DRIVE_TYPES, chainDrivePermutationStates, chainDriveState, resolvedChainDriveState } from "./chain-drive-parity.js";
import { normalizeSequence, SEQUENCE_MODIFIERS } from "./sequenced-gearshift-program.js";
import { removeVisualsAt } from "./kinetic-visual-runtime.js";
import { refreshGirderNeighborhood } from "../materials/girder-runtime.js";
import {
	creativeMotorFacingIndex,
	CREATIVE_MOTOR_NORMALS,
	rotatedCreativeMotorFacing,
	isCreativeMotorValueBox,
	nudgeCreativeMotorSpeed,
	parseCreativeMotorSpeed
} from "./creative-motor-configuration.js";

const kineticWorld = new KineticWorld();
const LEGACY_PERSISTENCE_KEY = "createbedrock:kinetic_world_v1";
const PERSISTENCE_SCHEMA_VERSION = 1;
const BELT_CONNECTOR = "createbedrock:belt_connector";
const CLUTCH_BLOCK = "createbedrock:clutch";
const CREATIVE_MOTOR_BLOCK = "createbedrock:creative_motor";
const GEARSHIFT_BLOCK = "createbedrock:gearshift";
const CHAIN_GEARSHIFT_BLOCK = "createbedrock:adjustable_chain_gearshift";
const SEQUENCED_GEARSHIFT_BLOCK = "createbedrock:sequenced_gearshift";
const LARGE_WATER_WHEEL_BLOCK = "createbedrock:large_water_wheel";
const WATER_WHEEL_STRUCTURE_BLOCK = "createbedrock:water_wheel_structure";
const GEARBOX_SIDE_NAMES = ["down", "up", "north", "south", "west", "east"];
const WATER_WHEEL_CHECK_INTERVAL = 20;
const KINETIC_DIMENSION_TASK_BUDGET = 2;
const pendingBeltEndpoints = new Map();
const pendingMotorForms = new Map();
const motorEditRevisions = new Map();
const motorKey = (dimensionId, location) => `${dimensionId}:${location.x}:${location.y}:${location.z}`;
function invalidateMotorEditor(dimensionId, location) {
	const key = motorKey(dimensionId, location);
	if (motorEditRevisions.has(key)) motorEditRevisions.set(key, motorEditRevisions.get(key) + 1);
}

function finishMotorEditor(playerId) {
	const key = pendingMotorForms.get(playerId);
	pendingMotorForms.delete(playerId);
	if (![...pendingMotorForms.values()].includes(key)) motorEditRevisions.delete(key);
}

function validMotorEditor(player, dimensionId, location, revision) {
	if (!canConfigureMotor(player) || player.dimension?.id !== dimensionId) return false;
	if (Math.hypot(player.location.x-location.x-.5, player.location.y-location.y-.5, player.location.z-location.z-.5) > 8) return false;
	return (motorEditRevisions.get(motorKey(dimensionId, location)) ?? 0) === revision;
}
let waterWheelTicks = 0;
let legacyStatePendingMigration = false;

function sectionKey(dimensionId, location) {
	return `${dimensionId}:${Math.floor(location.x / 16)}:${Math.floor(location.y / 16)}:${Math.floor(location.z / 16)}`;
}

function kineticRecords() {
	const snapshot = kineticWorld.snapshot();
	return [
		...snapshot.nodes.map(node => ({ kind: "node", ...node })),
		...snapshot.beltLinks.map(link => ({ kind: "belt_link", ...link }))
	];
}

function restoreKineticRecords(records) {
	const nodes = [];
	const beltLinks = [];
	for (const record of records) {
		if (record?.kind === "node") {
			const { kind, ...node } = record;
			nodes.push(node);
		} else if (record?.kind === "belt_link") {
			const { kind, ...link } = record;
			beltLinks.push(link);
		}
	}
	kineticWorld.restore({ beltLinks, nodes, schemaVersion: 2 });
}

const shardedPersistence = new ShardedStateStore({
	keyPrefix: "createbedrock:kinetic_state_v2",
	onCommit() {
		if (!legacyStatePendingMigration)
			return;
		world.setDynamicProperty(LEGACY_PERSISTENCE_KEY, undefined);
		legacyStatePendingMigration = false;
	},
	onError(error) {
		console.warn(`[Create Bedrock] Could not write sharded kinetic state: ${error}`);
	},
	partitionFor(record) {
		if (record?.kind === "node")
			return sectionKey(record.dimensionId, record.location);
		if (record?.kind === "belt_link")
			return sectionKey(record.left.dimensionId, record.left.location);
		throw new TypeError("Unknown kinetic persistent record");
	},
	storage: createWorldDynamicPropertyStorage(world)
});

const persistence = new DeferredPersistence({
	name: "kinetics",
	write() {
		shardedPersistence.request(kineticRecords());
	},
	onError(error) {
		console.warn(`[Create Bedrock] Could not persist kinetic state: ${error}`);
	}
});

function persist() {
	persistence.request();
}

function selectedCasingStack(player, itemTypeId) {
	const container = player?.getComponent?.("minecraft:inventory")?.container;
	const slot = player?.selectedSlotIndex;
	if (!container || !Number.isInteger(slot) || slot < 0 || slot >= container.size)
		return undefined;
	const stack = container.getItem(slot);
	if (stack?.typeId !== itemTypeId || stack.amount < 1)
		return undefined;
	return {
		consume() {
			if (String(player.getGameMode?.()).toLowerCase() === "creative")
				return () => {};
			const restored = stack.clone();
			if (stack.amount === 1)
				container.setItem(slot, undefined);
			else {
				const remainder = stack.clone();
				remainder.amount--;
				container.setItem(slot, remainder);
			}
			return () => container.setItem(slot, restored);
		}
	};
}

function replaceShaftType(block, targetTypeId, states) {
	if (typeof block?.setType !== "function" || typeof block?.setPermutation !== "function")
		throw new TypeError("Shaft conversion requires mutable block access");
	block.setType(targetTypeId);
	let next = block.permutation;
	for (const [name, value] of Object.entries(states))
		next = next.withState(name, value);
	block.setPermutation(next);
}

const AXIS_ENDS = Object.freeze({
	x: Object.freeze([{ face: 4, offset: [-1, 0, 0], state: "bottomShaft" }, { face: 5, offset: [1, 0, 0], state: "topShaft" }]),
	y: Object.freeze([{ face: 0, offset: [0, -1, 0], state: "bottomShaft" }, { face: 1, offset: [0, 1, 0], state: "topShaft" }]),
	z: Object.freeze([{ face: 2, offset: [0, 0, -1], state: "bottomShaft" }, { face: 3, offset: [0, 0, 1], state: "topShaft" }])
});

function adjacentEncasedCogwheelShafts(block, states) {
	const result = { topShaft: false, bottomShaft: false };
	const axis = axisForStates(states);
	for (const end of AXIS_ENDS[axis] ?? []) {
		let neighbor;
		try {
			neighbor = block.dimension.getBlock({
				x: block.location.x + end.offset[0],
				y: block.location.y + end.offset[1],
				z: block.location.z + end.offset[2]
			});
		} catch {
			continue;
		}
		result[end.state] = neighborHasMotorShaftPort(neighbor, end.face ^ 1);
	}
	return result;
}

export function applyEncasedShaftCasing(player, block, itemTypeId) {
	const targetTypeId = encasedShaftForApplication(itemTypeId, block?.typeId);
	const selected = targetTypeId ? selectedCasingStack(player, itemTypeId) : undefined;
	if (!targetTypeId || !selected)
		return false;
	const previous = block.permutation;
	const restoreItem = selected.consume();
	try {
		const states = encasedShaftPermutationStates(previous.getAllStates());
		replaceShaftType(block, targetTypeId, states);
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackPlacedBlock(block);
		playCreateSound(block.dimension, "createbedrock:confirm", block.location, { volume: .8, pitch: 1 });
		persist();
		return true;
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		restoreItem();
		console.warn(`[Create Bedrock] Could not encase Shaft: ${error}`);
		return false;
	}
}

export function applyEncasedCogwheelCasing(player, block, itemTypeId) {
	const targetTypeId = encasedCogwheelForApplication(itemTypeId, block?.typeId);
	const selected = targetTypeId ? selectedCasingStack(player, itemTypeId) : undefined;
	if (!targetTypeId || !selected)
		return false;
	const previous = block.permutation;
	const restoreItem = selected.consume();
	try {
		const previousStates = previous.getAllStates();
		const states = encasedCogwheelPermutationStates(previousStates, adjacentEncasedCogwheelShafts(block, previousStates));
		replaceShaftType(block, targetTypeId, states);
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackPlacedBlock(block);
		playCreateSound(block.dimension, "createbedrock:confirm", block.location, { volume: .8, pitch: 1 });
		persist();
		return true;
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		restoreItem();
		console.warn(`[Create Bedrock] Could not encase Cogwheel: ${error}`);
		return false;
	}
}

function adjacentGirderBraces(block) {
	const isGirder = neighbor => neighbor?.typeId === METAL_GIRDER_BLOCK || neighbor?.typeId === METAL_GIRDER_ENCASED_SHAFT_BLOCK;
	let above;
	let below;
	try { above = block.dimension.getBlock({ x: block.location.x, y: block.location.y + 1, z: block.location.z }); } catch {}
	try { below = block.dimension.getBlock({ x: block.location.x, y: block.location.y - 1, z: block.location.z }); } catch {}
	return { topBrace: isGirder(above), bottomBrace: isGirder(below) };
}

/** Mirrors applying a Shaft to Metal Girder in GirderBlock#useItemOn. */
export function applyShaftToMetalGirder(player, block, itemTypeId, clickedFace) {
	if (block?.typeId !== METAL_GIRDER_BLOCK || itemTypeId !== SHAFT_ITEM)
		return false;
	const selected = selectedCasingStack(player, itemTypeId);
	if (!selected)
		return false;
	const previous = block.permutation;
	const restoreItem = selected.consume();
	try {
		const previousStates = previous.getAllStates();
		const axis = girderEncasedAxisForApplication(previousStates, clickedFace);
		const braces = adjacentGirderBraces(block);
		const states = girderEncasedPermutationStates(axis, {
			...previousStates,
			"createbedrock:top_brace": braces.topBrace ? 1 : 0,
			"createbedrock:bottom_brace": braces.bottomBrace ? 1 : 0
		});
		replaceShaftType(block, METAL_GIRDER_ENCASED_SHAFT_BLOCK, states);
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackPlacedBlock(block);
		refreshGirderNeighborhood(block.dimension, block.location);
		playCreateSound(block.dimension, "createbedrock:confirm", block.location, { volume: .8, pitch: 1.25 });
		persist();
		return true;
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		restoreItem();
		console.warn(`[Create Bedrock] Could not insert Shaft into Metal Girder: ${error}`);
		return false;
	}
}

/** Mirrors GirderEncasedShaftBlock#onWrenched: remove only the Shaft. */
export function wrenchGirderEncasedShaft(block) {
	if (block?.typeId !== METAL_GIRDER_ENCASED_SHAFT_BLOCK || !block?.permutation?.getAllStates)
		return { handled: false, reason: "unsupported" };
	const previous = block.permutation;
	try {
		const states = girderStatesAfterShaftRemoval(previous.getAllStates());
		block.setType(METAL_GIRDER_BLOCK);
		let next = block.permutation;
		for (const [name, value] of Object.entries(states))
			next = next.withState(name, value);
		block.setPermutation(next);
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackBrokenBlock(block.dimension.id, block.location);
		refreshGirderNeighborhood(block.dimension, block.location);
		playCreateSound(block.dimension, "createbedrock:wrench_rotate", block.location, { volume: 1, pitch: 0.5 + Math.random() });
		persist();
		return { handled: true };
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		console.warn(`[Create Bedrock] Could not remove Shaft from Metal Girder: ${error}`);
		return { handled: false, reason: "domain_rejected" };
	}
}

export function stripEncasedShaft(block) {
	if (!ENCASED_SHAFT_TYPES.has(block?.typeId) || !block?.permutation?.getAllStates)
		return { handled: false, reason: "unsupported" };
	const previous = block.permutation;
	try {
		const states = encasedShaftPermutationStates(previous.getAllStates());
		replaceShaftType(block, "createbedrock:shaft", {
			"minecraft:facing_direction": states["minecraft:facing_direction"],
			"createbedrock:kinetic_visual": 0
		});
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackPlacedBlock(block);
		persist();
		return { handled: true };
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		console.warn(`[Create Bedrock] Could not remove Shaft casing: ${error}`);
		return { handled: false, reason: "domain_rejected" };
	}
}

export function stripEncasedCogwheel(block) {
	const targetTypeId = baseCogwheelForEncased(block?.typeId);
	if (!targetTypeId || !block?.permutation?.getAllStates)
		return { handled: false, reason: "unsupported" };
	const previous = block.permutation;
	try {
		const states = previous.getAllStates();
		replaceShaftType(block, targetTypeId, {
			"minecraft:facing_direction": states["minecraft:facing_direction"],
			"createbedrock:kinetic_visual": 0
		});
		removeVisualsAt(block.dimension, block.location);
		kineticWorld.trackPlacedBlock(block);
		persist();
		return { handled: true };
	} catch (error) {
		try { block.setPermutation(previous); } catch {}
		console.warn(`[Create Bedrock] Could not remove Cogwheel casing: ${error}`);
		return { handled: false, reason: "domain_rejected" };
	}
}

export function wrenchEncasedCogwheel(block, clickedFace) {
	if (!ENCASED_COGWHEEL_TYPES.has(block?.typeId) || !block?.permutation?.getAllStates)
		return false;
	try {
		const states = block.permutation.getAllStates();
		const nextStates = encasedCogwheelWrenchChange(states, clickedFace);
		if (!nextStates)
			return false;
		const nextAxis = axisForStates(nextStates);
		if (nextAxis !== axisForStates(states) && !validCogwheelAt(block, nextAxis))
			return false;
		let next = block.permutation;
		for (const name of ["minecraft:facing_direction", "createbedrock:top_shaft", "createbedrock:bottom_shaft"])
			if (nextStates[name] !== states[name]) next = next.withState(name, nextStates[name]);
		block.setPermutation(next);
		kineticWorld.trackPlacedBlock(block);
		playCreateSound(block.dimension, "createbedrock:wrench_rotate", block.location, { volume: 1, pitch: 0.5 + Math.random() });
		persist();
		return true;
	} catch (error) {
		console.warn(`[Create Bedrock] Could not adjust Encased Cogwheel: ${error}`);
		return false;
	}
}

function setClutchEnabled(block, enabled) {
	if (block?.typeId !== CLUTCH_BLOCK || typeof enabled !== "boolean")
		return false;
	const current = block.permutation.getAllStates()["createbedrock:enabled"];
	const worldChanged = (current !== 0 && current !== false) !== enabled;
	if (worldChanged)
		block.setPermutation(block.permutation.withState("createbedrock:enabled", enabled ? 1 : 0));
	const networkChanged = kineticWorld.setClutchEnabled(block.dimension.id, block.location, enabled);
	if (worldChanged || networkChanged)
		persist();
	return worldChanged || networkChanged;
}

function setBlockState(block, stateName, value) {
	if (!block?.permutation?.getAllStates || typeof block.setPermutation !== "function")
		return false;
	const current = block.permutation.getAllStates()[stateName];
	if (current === value)
		return false;
	try {
		block.setPermutation(block.permutation.withState(stateName, value));
		return true;
	} catch {
		return false;
	}
}

function setGearshiftReversed(block, reversed) {
	if (block?.typeId !== GEARSHIFT_BLOCK || typeof reversed !== "boolean")
		return false;
	const worldChanged = setBlockState(block, "createbedrock:powered", reversed ? 1 : 0);
	const networkChanged = kineticWorld.setGearshiftReversed(block.dimension.id, block.location, reversed);
	if (worldChanged || networkChanged)
		persist();
	return worldChanged || networkChanged;
}

function setChainGearshiftSignal(block, signal) {
	if (block?.typeId !== CHAIN_GEARSHIFT_BLOCK || !Number.isInteger(signal) || signal < 0 || signal > 15)
		return false;
	const worldChanged = setBlockState(block, "createbedrock:signal", signal);
	const networkChanged = kineticWorld.setChainGearshiftSignal(block.dimension.id, block.location, signal);
	if (worldChanged || networkChanged)
		persist();
	return worldChanged || networkChanged;
}

function setSequencedGearshiftPowered(block, powered) {
	if (block?.typeId !== SEQUENCED_GEARSHIFT_BLOCK || typeof powered !== "boolean")
		return false;
	const worldChanged = setBlockState(block, "createbedrock:powered", powered ? 1 : 0);
	const networkChanged = kineticWorld.setSequencedGearshiftPowered(block.dimension.id, block.location, powered);
	if (worldChanged || networkChanged)
		persist();
	return worldChanged || networkChanged;
}

async function showSequencedGearshiftProgram(block, player) {
	const dimensionId = block.dimension.id;
	const location = { ...block.location };
	const opened = kineticWorld.sequencedGearshiftStateAt(dimensionId, location);
	if (!opened || !canConfigureMotor(player)) return;
	if (opened.active) {
		player.sendMessage?.("程序正在执行，请等待完成后再编辑。");
		return;
	}
	const types = ["angle", "distance", "delay", "await", "end", "timed_rotation"];
	const labels = ["旋转角度", "移动距离", "延时（刻）", "等待红石脉冲", "结束", "旧版定时旋转"];
	const form = new ModalFormData().title("序列变速器（最多五条指令）");
	for (let i = 0; i < 5; i++) {
		const step = opened.program[i] ?? { type: "end", value: 0, multiplier: 1 };
		form.dropdown(`指令 ${i + 1}`, labels, { defaultValueIndex: types.indexOf(step.type) });
		form.textField("参数（角度 1–360° / 距离 1–128 格 / 延时 1–600 刻）", "输入整数", { defaultValue: String(step.value || 20) });
		form.dropdown("转速倍率", ["正转 ×2", "正转 ×1", "反转 ×1", "反转 ×2"], {
			defaultValueIndex: Math.max(0, SEQUENCE_MODIFIERS.indexOf(step.multiplier))
		});
	}
	const result = await form.submitButton("保存").show(player);
	if (result.canceled || !canConfigureMotor(player)) return;
	const current = world.getDimension(dimensionId).getBlock(location);
	const saved = kineticWorld.sequencedGearshiftStateAt(dimensionId, location);
	const position = player.location;
	if (current?.typeId !== SEQUENCED_GEARSHIFT_BLOCK || !saved || saved.active
		|| player.dimension?.id !== dimensionId || !position
		|| Math.hypot(position.x - location.x - 0.5, position.y - location.y - 0.5, position.z - location.z - 0.5) > 10
		|| JSON.stringify(saved.program) !== JSON.stringify(opened.program)) {
		player.sendMessage?.("程序正在执行或已发生变化，请重新打开设置。");
		return;
	}
	try {
		const program = [];
		for (let i = 0; i < 5; i++) {
			const [typeIndex, value, modifierIndex] = result.formValues.slice(i * 3, i * 3 + 3);
			const type = types[typeIndex];
			program.push({ type, value: Number(value), multiplier: SEQUENCE_MODIFIERS[modifierIndex] });
			if (type === "end") break;
		}
		configureKineticSequencedGearshift(dimensionId, location, normalizeSequence(program));
		player.sendMessage?.("序列变速器程序已保存。");
	} catch (error) {
		player.sendMessage?.(`程序无效：${error.message}`);
	}
}

export function persistKineticWorld() {
	persist();
}

export function setKineticClutchRedstonePowered(dimensionId, location, powered) {
	if (typeof dimensionId !== "string" || !location || typeof powered !== "boolean")
		throw new TypeError("Redstone clutch updates require a dimension, location, and power state");
	const block = world.getDimension(dimensionId).getBlock(location);
	return setClutchEnabled(block, !powered);
}

export function setKineticGearshiftRedstonePowered(dimensionId, location, powered) {
	if (typeof dimensionId !== "string" || !location || typeof powered !== "boolean")
		throw new TypeError("Redstone gearshift updates require a dimension, location, and power state");
	return setGearshiftReversed(world.getDimension(dimensionId).getBlock(location), powered);
}

export function setKineticChainGearshiftRedstonePower(dimensionId, location, power) {
	if (typeof dimensionId !== "string" || !location || !Number.isInteger(power) || power < 0 || power > 15)
		throw new TypeError("Chain-gearshift updates require a dimension, location, and power from 0 to 15");
	return setChainGearshiftSignal(world.getDimension(dimensionId).getBlock(location), power);
}

export function setKineticSequencedGearshiftRedstonePowered(dimensionId, location, powered) {
	if (typeof dimensionId !== "string" || !location || typeof powered !== "boolean")
		throw new TypeError("Sequenced-gearshift updates require a dimension, location, and power state");
	return setSequencedGearshiftPowered(world.getDimension(dimensionId).getBlock(location), powered);
}

export function configureKineticSequencedGearshift(dimensionId, location, program) {
	const changed = kineticWorld.configureSequencedGearshift(dimensionId, location, program);
	if (changed)
		persist();
	return changed;
}

/**
 * Set a configurable kinetic source's target speed. Redstone devices use this
 * narrow API instead of mutating KineticWorld directly so persistence and
 * dirty-network propagation remain identical to normal player configuration.
 */
export function setKineticGeneratedSpeed(dimensionId, location, speed) {
	if (typeof dimensionId !== "string" || !location || !Number.isFinite(speed))
		throw new TypeError("Kinetic speed updates require a dimension, location, and finite speed");
	const changed = kineticWorld.setGeneratedSpeed(dimensionId, location, speed);
	if (changed) {
		invalidateMotorEditor(dimensionId, location);
		persist();
	}
	return changed;
}

/**
 * Set the requested output speed of a Rotation Speed Controller. Unlike a
 * generated source, the controller only transfers capacity from a powered
 * kinetic side through a valid large-cog output.
 */
export function setKineticSpeedControllerTarget(dimensionId, location, speed) {
	if (typeof dimensionId !== "string" || !location || !Number.isFinite(speed))
		throw new TypeError("Rotation Speed Controller updates require a dimension, location, and finite target speed");
	const changed = kineticWorld.setSpeedControllerTarget(dimensionId, location, speed);
	if (changed)
		persist();
	return changed;
}

function restore() {
	try {
		const restored = shardedPersistence.read();
		if (restored) {
			restoreKineticRecords(restored.records);
			refreshGearboxes();
			refreshChainDrives();
			for (const warning of restored.warnings)
				console.warn(`[Create Bedrock] Ignored invalid kinetic shard ${warning.partition}: ${warning.error}`);
			console.warn("[Create Bedrock] Restored sharded kinetic world state");
			return;
		}
	} catch (error) {
		console.warn(`[Create Bedrock] Could not restore sharded kinetic state: ${error}`);
	}

	const value = world.getDynamicProperty(LEGACY_PERSISTENCE_KEY);
	if (typeof value !== "string")
		return;

	try {
		kineticWorld.restore(deserializeVersionedState(value, {
			schemaVersion: PERSISTENCE_SCHEMA_VERSION,
			upgrades: {
				0: legacy => legacy
			}
		}));
		refreshGearboxes();
		refreshChainDrives();
		legacyStatePendingMigration = true;
		persist();
		console.warn("[Create Bedrock] Restored kinetic world state");
	} catch (error) {
		console.warn(`[Create Bedrock] Ignored invalid kinetic world state: ${error}`);
	}
}

function waterOffsets(axis, radius) {
	const offsets = [];
	for (const offset of [
		{ x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 },
		{ x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 },
		{ x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }
	]) {
		if (offset[axis] !== 0)
			continue;
		if (radius === 1) {
			offsets.push(offset);
			continue;
		}
		const outer = { x: offset.x * radius, y: offset.y * radius, z: offset.z * radius };
		offsets.push(outer);
		for (const side of [
			{ x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 },
			{ x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 },
			{ x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }
		]) {
			if (side[axis] !== 0 || (side.x !== 0 && offset.x !== 0) || (side.y !== 0 && offset.y !== 0) || (side.z !== 0 && offset.z !== 0))
				continue;
			offsets.push({ x: outer.x + side.x, y: outer.y + side.y, z: outer.z + side.z });
		}
	}
	return offsets;
}

function wheelStructureLocations(location, axis) {
	const perpendicular = ["x", "y", "z"].filter(candidate => candidate !== axis);
	const locations = [];
	for (const first of [-1, 0, 1])
		for (const second of [-1, 0, 1]) {
			if (first === 0 && second === 0)
				continue;
			locations.push({
				x: location.x + (perpendicular[0] === "x" ? first : perpendicular[1] === "x" ? second : 0),
				y: location.y + (perpendicular[0] === "y" ? first : perpendicular[1] === "y" ? second : 0),
				z: location.z + (perpendicular[0] === "z" ? first : perpendicular[1] === "z" ? second : 0)
			});
		}
	return locations;
}

function placeLargeWaterWheelStructure(block) {
	if (block?.typeId !== LARGE_WATER_WHEEL_BLOCK)
		return false;
	let changed = false;
	const facing = block.permutation?.getAllStates?.()["minecraft:facing_direction"];
	const axis = facing === 4 || facing === 5 ? "x" : facing === 2 || facing === 3 ? "z" : "y";
	for (const location of wheelStructureLocations(block.location, axis)) {
		const target = block.dimension.getBlock(location);
		if (target?.typeId !== "minecraft:air")
			continue;
		target.setType(WATER_WHEEL_STRUCTURE_BLOCK);
		changed = true;
	}
	return changed;
}

function removeLargeWaterWheelStructure(dimensionId, location, axis) {
	const dimension = world.getDimension(dimensionId);
	let changed = false;
	for (const marker of wheelStructureLocations(location, axis)) {
		const target = dimension.getBlock(marker);
		if (target?.typeId !== WATER_WHEEL_STRUCTURE_BLOCK)
			continue;
		target.setType("minecraft:air");
		changed = true;
	}
	return changed;
}

function refreshWaterWheel(wheel) {
	const dimension = world.getDimension(wheel.dimensionId);
	let hasWater = false;
	for (const offset of waterOffsets(wheel.axis, wheel.waterRadius)) {
		const neighbor = dimension.getBlock({
			x: wheel.location.x + offset.x,
			y: wheel.location.y + offset.y,
			z: wheel.location.z + offset.z
		});
		if (neighbor?.typeId === "minecraft:water") {
			hasWater = true;
			break;
		}
	}
	const speed = wheel.typeId === "createbedrock:large_water_wheel" ? 4 : 8;
	if (wheel.typeId === LARGE_WATER_WHEEL_BLOCK)
		placeLargeWaterWheelStructure(dimension.getBlock(wheel.location));
	if (kineticWorld.setGeneratedSpeed(wheel.dimensionId, wheel.location, hasWater ? speed : 0))
		persist();
}

function creativeMotorAt(dimensionId, location) {
	try {
		const block = world.getDimension(dimensionId).getBlock(location);
		return block?.typeId === CREATIVE_MOTOR_BLOCK ? block : undefined;
	} catch {
		return undefined;
	}
}

function simpleRelayNeighbors(block) {
	const neighbors = [];
	for (let i = 0; i < CREATIVE_MOTOR_NORMALS.length; i++) {
		const [x, y, z] = CREATIVE_MOTOR_NORMALS[i];
		let neighbor;
		try {
			neighbor = block.dimension.getBlock({ x: block.location.x + x, y: block.location.y + y, z: block.location.z + z });
		} catch {
			continue;
		}
		const directionAxis = x !== 0 ? "x" : y !== 0 ? "y" : "z";
		const kind = cogwheelKind(neighbor?.typeId);
		neighbors.push({
			axis: kind ? axisForStates(neighbor.permutation?.getAllStates?.() ?? {}, null) : undefined,
			directionAxis,
			index: i,
			neighbor,
			typeId: neighbor?.typeId
		});
	}
	return neighbors;
}

function validCogwheelAt(block, axis, large = cogwheelKind(block?.typeId) === "large") {
	return isValidCogwheelPosition({ axis, large, neighbors: simpleRelayNeighbors(block) });
}

function preferredSimpleRelayAxis(block) {
	const preferred = new Set();
	for (const candidate of simpleRelayNeighbors(block)) {
		if (SIMPLE_RELAY_BLOCKS.has(candidate.typeId)) {
			const axis = axisForStates(candidate.neighbor.permutation?.getAllStates?.() ?? {}, null);
			if (axis === candidate.directionAxis)
				preferred.add(candidate.directionAxis);
		} else if (neighborHasMotorShaftPort(candidate.neighbor, candidate.index ^ 1)) {
			preferred.add(candidate.directionAxis);
		}
	}
	return preferred.size === 1 ? [...preferred][0] : undefined;
}

function adjacentSmallCogwheelAxis(block) {
	const axes = new Set();
	for (const candidate of simpleRelayNeighbors(block)) {
		if (cogwheelKind(candidate.typeId) !== "small")
			continue;
		const axis = axisForStates(candidate.neighbor.permutation?.getAllStates?.() ?? {}, null);
		if (axis)
			axes.add(axis);
	}
	return axes.size === 1 ? [...axes][0] : undefined;
}

function speedControllerOutputAxis(block) {
	let below;
	try {
		below = block.dimension.getBlock({ x: block.location.x, y: block.location.y - 1, z: block.location.z });
	} catch {
		return undefined;
	}
	if (below?.typeId !== "createbedrock:rotation_speed_controller")
		return undefined;
	const inputAxis = axisForStates(below.permutation?.getAllStates?.() ?? {}, null);
	return inputAxis === "x" ? "z" : inputAxis === "z" ? "x" : undefined;
}

function configureCogwheelPlacement(placement, large) {
	if (!placement.player || placement.cancel)
		return;
	let permutation = placement.permutationToPlace;
	const states = permutation?.getAllStates?.() ?? {};
	let axis = axisForStates(states);
	if (!placement.player.isSneaking) {
		const preferred = (large ? speedControllerOutputAxis(placement.block) : undefined)
			?? adjacentSmallCogwheelAxis(placement.block)
			?? preferredSimpleRelayAxis(placement.block);
		if (preferred) {
			axis = preferred;
			permutation = permutation.withState("minecraft:facing_direction", facingValueForAxis(axis, states["minecraft:facing_direction"]));
		}
	}
	if (isValidCogwheelPosition({ axis, large, neighbors: simpleRelayNeighbors(placement.block) })) {
		placement.permutationToPlace = permutation;
		return;
	}
	placement.cancel = true;
	placement.player.onScreenDisplay?.setActionBar?.("齿轮与相邻齿轮发生碰撞，无法放置");
}

function configureShaftPlacement(placement) {
	if (!placement.player || placement.cancel || placement.player.isSneaking)
		return;
	const preferred = preferredSimpleRelayAxis(placement.block);
	if (!preferred)
		return;
	const states = placement.permutationToPlace?.getAllStates?.() ?? {};
	placement.permutationToPlace = placement.permutationToPlace.withState(
		"minecraft:facing_direction",
		facingValueForAxis(preferred, states["minecraft:facing_direction"])
	);
}

/**
 * Rotate a Creative Motor clockwise around the clicked face's axis, as IWrenchable does.
 *
 * Unlike most Create Bedrock blocks, motors use the placement-direction trait.
 * Current Bedrock exposes that trait as named directions while older saves can
 * still present numeric indices, so this intentionally bypasses the generic
 * wrench state enumerator. Re-tracking the node also updates its output shaft
 * axis and all connected kinetic networks immediately.
 */
export function rotateCreativeMotorFacing(block, clickedFace) {
	if (block?.typeId !== CREATIVE_MOTOR_BLOCK || !block.setPermutation)
		return false;
	const namesByIndex = ["down", "up", "north", "south", "west", "east"];
	let current;
	try {
		current = block.permutation?.getState?.("minecraft:facing_direction");
	} catch {
		return false;
	}
	const normalized = typeof current === "string" ? current : namesByIndex[creativeMotorFacingIndex(current)];
	const next = rotatedCreativeMotorFacing(normalized, clickedFace);
	if (!next)
		return false;
	if (next === normalized) return true;
	try {
		block.setPermutation(block.permutation.withState("minecraft:facing_direction", typeof current === "number" ? namesByIndex.indexOf(next) : next));
		const updated = creativeMotorAt(block.dimension.id, block.location);
		if (!updated)
			return false;
		kineticWorld.trackPlacedBlock(updated);
		invalidateMotorEditor(block.dimension.id, block.location);
		playCreateSound(block.dimension, "createbedrock:wrench_rotate", block.location, { volume: 1, pitch: 0.5 + Math.random() });
		persist();
		return true;
	} catch (error) {
		console.warn(`[Create Bedrock] Could not rotate Creative Motor: ${error}`);
		return false;
	}
}

/** Rotate a Shaft/Cogwheel around the clicked face and rebuild its network. */
export function rotateSimpleRelayAxis(block, clickedFace) {
	if (!SIMPLE_RELAY_BLOCKS.has(block?.typeId) || !block.setPermutation)
		return false;
	try {
		const states = block.permutation?.getAllStates?.() ?? {};
		const currentAxis = axisForStates(states);
		const chain = CHAIN_DRIVE_TYPES.has(block.typeId) ? chainDriveState(states) : undefined;
		const rotationFace = chain && chain.part !== "none"
			? ({ x: "east", y: "up", z: "south" })[chain.connectionAxis] : clickedFace;
		const nextAxis = rotatedPillarAxis(currentAxis, rotationFace);
		if (!nextAxis)
			return false;
		if (cogwheelKind(block.typeId) && !validCogwheelAt(block, nextAxis))
			return false;
		if (nextAxis !== currentAxis) {
			let permutation = block.permutation.withState(
				"minecraft:facing_direction",
				facingValueForAxis(nextAxis, states["minecraft:facing_direction"])
			);
			if (chain) permutation = permutation.withState("createbedrock:chain_part", "none");
			block.setPermutation(permutation);
			kineticWorld.trackPlacedBlock(block);
			if (chain) refreshChainDrives();
			playCreateSound(block.dimension, "createbedrock:wrench_rotate", block.location, { volume: 1, pitch: 0.5 + Math.random() });
			persist();
		}
		return true;
	} catch (error) {
		console.warn(`[Create Bedrock] Could not rotate simple kinetic relay: ${error}`);
		return false;
	}
}

/** Rotate Java's one GearboxBlock while preserving the two Bedrock item IDs. */
function applyGearboxAxis(block, axis) {
	const previous = block.permutation;
	const targetType = axis === "y" ? GEARBOX_BLOCK : VERTICAL_GEARBOX_BLOCK;
	try {
		if (block.typeId !== targetType) block.setType(targetType);
		const stateName = targetType === GEARBOX_BLOCK ? "minecraft:facing_direction" : "minecraft:cardinal_direction";
		const stateValue = targetType === GEARBOX_BLOCK ? "up" : cardinalForVerticalGearboxAxis(axis);
		block.setPermutation(block.permutation.withState(stateName, stateValue));
	} catch (error) {
		// setType and withState are two operations. Never leave a failed turn
		// with a new block ID but the old network/visual orientation.
		block.setPermutation(previous);
		throw error;
	}
}

export function rotateGearboxAxis(block, clickedFace) {
	if (!GEARBOX_TYPES.has(block?.typeId) || typeof block.setType !== "function")
		return false;
	try {
		const states = block.permutation?.getAllStates?.() ?? {};
		const currentAxis = gearboxAxisForStates(block.typeId, states);
		const nextAxis = rotatedGearboxAxis(block.typeId, states, clickedFace);
		if (!nextAxis)
			return false;
		if (nextAxis === currentAxis)
			return true;
		applyGearboxAxis(block, nextAxis);
		kineticWorld.trackPlacedBlock(block);
		playCreateSound(block.dimension, "createbedrock:wrench_rotate", block.location, { volume: 1, pitch: 0.5 + Math.random() });
		persist();
		return true;
	} catch (error) {
		console.warn(`[Create Bedrock] Could not rotate Gearbox: ${error}`);
		return false;
	}
}

function horizontalViewDirection(player) {
	const view = player?.getViewDirection?.();
	if (![view?.x, view?.z].every(Number.isFinite))
		return "north";
	return Math.abs(view.x) > Math.abs(view.z) ? view.x >= 0 ? "east" : "west" : view.z >= 0 ? "south" : "north";
}

function configureGearboxPlacement(placement, vertical) {
	if (!placement?.permutationToPlace)
		return;
	if (!vertical) {
		placement.permutationToPlace = placement.permutationToPlace.withState("minecraft:facing_direction", "up");
		return;
	}
	const shaftNeighborSides = [];
	for (const index of [2, 3, 4, 5]) {
		const [x, y, z] = CREATIVE_MOTOR_NORMALS[index];
		let neighbor;
		try { neighbor = placement.block.dimension.getBlock({ x: placement.block.location.x + x, y: placement.block.location.y + y, z: placement.block.location.z + z }); }
		catch { continue; }
		if (neighborHasMotorShaftPort(neighbor, index ^ 1))
			shaftNeighborSides.push(GEARBOX_SIDE_NAMES[index]);
	}
	const axis = verticalGearboxAxisForPlacement({ playerDirection: horizontalViewDirection(placement.player), shaftNeighborSides });
	placement.permutationToPlace = placement.permutationToPlace.withState("minecraft:cardinal_direction", cardinalForVerticalGearboxAxis(axis));
}

export function refreshKineticBlock(block) {
	if (!block || !kineticWorld.trackPlacedBlock(block))
		return false;
	persist();
	return true;
}

export function forgetRemovedKineticBlock(dimensionId, location) {
	invalidateMotorEditor(dimensionId, location);
	const changed = kineticWorld.trackBrokenBlock(dimensionId, location);
	if (changed) persist();
	return changed;
}

function refreshCreativeMotors() {
	for (const node of kineticWorld.snapshot().nodes) {
		if (node.typeId !== CREATIVE_MOTOR_BLOCK) continue;
		let block;
		try { block = world.getDimension(node.dimensionId).getBlock(node.location); } catch { continue; }
		if (!block) continue; // Keep unloaded chunks, not confirmed-removed motors.
		if (block.typeId !== CREATIVE_MOTOR_BLOCK) {
			forgetRemovedKineticBlock(node.dimensionId, node.location);
			continue;
		}
		const facing = creativeMotorFacingIndex(block.permutation.getState("minecraft:facing_direction"));
		if (facing !== undefined && facing !== node.facing && kineticWorld.trackPlacedBlock(block)) {
			invalidateMotorEditor(node.dimensionId, node.location);
			persist();
		}
	}
}

function refreshSimpleRelays() {
	for (const node of kineticWorld.snapshot().nodes) {
		if (!SIMPLE_RELAY_BLOCKS.has(node.typeId))
			continue;
		let block;
		try { block = world.getDimension(node.dimensionId).getBlock(node.location); } catch { continue; }
		if (!block)
			continue;
		if (block.typeId !== node.typeId) {
			forgetRemovedKineticBlock(node.dimensionId, node.location);
			continue;
		}
		const axis = axisForStates(block.permutation?.getAllStates?.() ?? {});
		if (axis !== node.axis && kineticWorld.trackPlacedBlock(block))
			persist();
	}
}

function refreshGearboxes() {
	for (const node of kineticWorld.snapshot().nodes) {
		if (!GEARBOX_TYPES.has(node.typeId)) continue;
		let block;
		try { block = world.getDimension(node.dimensionId).getBlock(node.location); } catch { continue; }
		if (!block) continue; // Defer unloaded chunks until their real state can be read.
		if (!GEARBOX_TYPES.has(block.typeId)) {
			forgetRemovedKineticBlock(node.dimensionId, node.location);
			continue;
		}
		try {
			const axis = gearboxAxisForStates(block.typeId, block.permutation.getAllStates());
			// Old vertical records stored Y irrespective of cardinal_direction;
			// old regular blocks could face horizontally but still drop the regular
			// item. Preserve the actual world axis and normalize its item-bearing ID.
			const typeId = axis === "y" ? GEARBOX_BLOCK : VERTICAL_GEARBOX_BLOCK;
			if (block.typeId !== typeId) applyGearboxAxis(block, axis);
			if ((node.axis !== axis || node.typeId !== block.typeId) && kineticWorld.trackPlacedBlock(block)) persist();
		} catch (error) {
			console.warn(`[Create Bedrock] Could not refresh Gearbox: ${error}`);
		}
	}
}

function refreshChainDrives() {
	let changed = false;
	for (const node of kineticWorld.snapshot().nodes) {
		if (!CHAIN_DRIVE_TYPES.has(node.typeId)) continue;
		let block;
		try { block = world.getDimension(node.dimensionId).getBlock(node.location); } catch { continue; }
		if (!block) continue;
		if (!CHAIN_DRIVE_TYPES.has(block.typeId)) {
			forgetRemovedKineticBlock(node.dimensionId, node.location);
			continue;
		}
		try {
			const states = block.permutation.getAllStates();
			const current = chainDriveState(states);
			const neighbors = [];
			let unavailable = false;
			for (const [offsetAxis, positive, delta] of [
				["x", false, [-1, 0, 0]], ["x", true, [1, 0, 0]],
				["y", false, [0, -1, 0]], ["y", true, [0, 1, 0]],
				["z", false, [0, 0, -1]], ["z", true, [0, 0, 1]]
			]) {
				let neighbor;
				try { neighbor = block.dimension.getBlock({ x: block.location.x + delta[0], y: block.location.y + delta[1], z: block.location.z + delta[2] }); }
				catch { unavailable = true; continue; }
				if (!neighbor) { unavailable = true; continue; }
				if (!CHAIN_DRIVE_TYPES.has(neighbor?.typeId)) continue;
				neighbors.push({ ...chainDriveState(neighbor.permutation?.getAllStates?.() ?? {}), offsetAxis, positive, typeId: neighbor.typeId });
			}
			// Unloaded chunks must not tear down the saved chain geometry.
			if (unavailable) continue;
			const next = resolvedChainDriveState({ ...current, neighbors });
			if (next.part !== states["createbedrock:chain_part"] || next.connectionAxis !== states["createbedrock:chain_connection_axis"]) {
				let permutation = block.permutation;
				const target = chainDrivePermutationStates(states, next);
				for (const name of ["createbedrock:chain_part", "createbedrock:chain_connection_axis"])
					if (target[name] !== states[name]) permutation = permutation.withState(name, target[name]);
				block.setPermutation(permutation);
				changed = true;
			}
			if (node.axis !== next.axis || node.connectionAxis !== next.connectionAxis || node.part !== next.part)
				if (kineticWorld.trackPlacedBlock(block)) changed = true;
		} catch (error) {
			console.warn(`[Create Bedrock] Could not refresh Encased Chain Drive: ${error}`);
		}
	}
	if (changed) persist();
	return changed;
}

function setCreativeMotorSpeed(block, speed) {
	if (block?.typeId !== CREATIVE_MOTOR_BLOCK || !Number.isInteger(speed) || speed === 0)
		return false;
	const changed = kineticWorld.setGeneratedSpeed(block.dimension.id, block.location, speed);
	if (changed) {
		invalidateMotorEditor(block.dimension.id, block.location);
		playCreateSound(block.dimension, "createbedrock:scroll_value", block.location, { volume: 0.4, pitch: 1 });
		persist();
	}
	return changed;
}

function showCreativeMotorExactConfiguration(block, player) {
	if (block?.typeId !== CREATIVE_MOTOR_BLOCK || !canConfigureMotor(player))
		return false;
	const dimensionId = block.dimension.id;
	const location = { ...block.location };
	const openedSpeed = kineticWorld.generatedSpeedAt(dimensionId, location);
	const revision = motorEditRevisions.get(motorKey(dimensionId, location)) ?? 0;

	return new ModalFormData()
		.title("创造马达：精确设置")
		.label("输入有符号转速：正数为正转，负数为反转；范围 -256..-1 或 1..256 RPM。")
		.textField("转速（RPM）", "例如 -16", { defaultValue: String(openedSpeed) })
		.submitButton("保存")
		.show(player)
		.then(response => {
			if (response.canceled || !canConfigureMotor(player))
				return false;
			if (!validMotorEditor(player, dimensionId, location, revision)) {
				player.sendMessage?.("马达或操作位置已改变，请重新打开设置。");
				return false;
			}
			const currentBlock = creativeMotorAt(dimensionId, location);
			if (!currentBlock) {
				player.sendMessage?.("创造马达已被移除，未保存转速。");
				return false;
			}
			if (kineticWorld.generatedSpeedAt(dimensionId, location) !== openedSpeed) {
				player.sendMessage?.("创造马达转速已被其他操作修改，请重新打开配置。");
				return false;
			}
			try {
				const speed = parseCreativeMotorSpeed(response.formValues?.[0]);
				if (setCreativeMotorSpeed(currentBlock, speed)) {
					player.sendMessage?.(`创造马达转速已设为 ${speed} RPM。`);
					return true;
				}
				player.sendMessage?.(`创造马达转速未改变（当前为 ${kineticWorld.generatedSpeedAt(dimensionId, location)} RPM）。`);
				return false;
			} catch (error) {
				player.sendMessage?.(`无法保存创造马达转速：${error.message ?? error}`);
				return false;
			}
		})
		.catch(error => player.sendMessage?.(`无法打开创造马达配置：${error.message ?? error}`));
}

function showCreativeMotorConfiguration(block, player) {
	if (block?.typeId !== CREATIVE_MOTOR_BLOCK || !canConfigureMotor(player))
		return false;
	const dimensionId = block.dimension.id;
	const location = { ...block.location };
	const speed = kineticWorld.generatedSpeedAt(dimensionId, location);
	const revision = motorEditRevisions.get(motorKey(dimensionId, location)) ?? 0;
	const form = new ActionFormData()
		.title("创造马达")
		.body(`转速大小：${Math.abs(speed)} RPM · ${speed < 0 ? "反转" : "正转"}\n\n调大小不改变正反转。精确输入允许 -256..-1 或 1..256。扳手点数字区外转向，潜行右键回收。`)
		.button("转速大小 +1 RPM")
		.button("转速大小 +32 RPM")
		.button("转速大小 -1 RPM")
		.button("转速大小 -32 RPM")
		.button("设为正转")
		.button("设为反转")
		.button("精确输入…");
	return form.show(player)
		.then(response => {
			if (response.canceled || !Number.isInteger(response.selection) || !canConfigureMotor(player))
				return false;
			if (!validMotorEditor(player, dimensionId, location, revision) || kineticWorld.generatedSpeedAt(dimensionId, location) !== speed) {
				player.sendMessage?.("马达已被其它操作修改，或你已离开，请重新打开设置。");
				return false;
			}
			const currentBlock = creativeMotorAt(dimensionId, location);
			if (!currentBlock)
				return false;
			if (response.selection === 6)
				return showCreativeMotorExactConfiguration(currentBlock, player);
			const currentSpeed = kineticWorld.generatedSpeedAt(dimensionId, location);
			const next = response.selection === 4
				? Math.max(1, Math.abs(currentSpeed))
				: response.selection === 5
					? -Math.max(1, Math.abs(currentSpeed))
					: nudgeCreativeMotorSpeed(currentSpeed, [1, 32, -1, -32][response.selection]);
			if (setCreativeMotorSpeed(currentBlock, next))
				player.sendMessage?.(`创造马达转速已设为 ${next} RPM。`);
			return true;
		})
		.catch(error => player.sendMessage?.(`无法打开创造马达配置：${error.message ?? error}`));
}

function canConfigureMotor(player) {
	return ["creative", "survival"].includes(String(player?.getGameMode?.()).toLowerCase());
}

function handleCreativeMotorValueBox(event) {
	if (event.cancel || !canConfigureMotor(event.player) || event.itemStack?.typeId === "createbedrock:clipboard" || event.player?.isSneaking || event.block?.typeId !== CREATIVE_MOTOR_BLOCK)
		return false;
	if (!isCreativeMotorValueBox({
		blockFace: event.blockFace,
		faceLocation: event.faceLocation,
		facingDirection: event.block.permutation?.getState?.("minecraft:facing_direction")
	}))
		return false;

	// Java's hold-to-open value board is replaced by a stable Bedrock form. The
	// visible value box therefore opens an RPM editor, while normal clicks
	// outside it continue into the standard wrench rotation route.
	event.cancel = true;
	if (event.isFirstEvent === false)
		return true;
	const dimensionId = event.block.dimension.id;
	const location = { ...event.block.location };
	const player = event.player;
	if (pendingMotorForms.has(player.id)) return true;
	const key = motorKey(dimensionId, location);
	pendingMotorForms.set(player.id, key);
	if (!motorEditRevisions.has(key)) motorEditRevisions.set(key, 0);
	system.run(() => {
		Promise.resolve().then(() => {
			const block = creativeMotorAt(dimensionId, location);
			return block ? showCreativeMotorConfiguration(block, player) : false;
		}).catch(error => console.warn(`[Create Bedrock] Could not open motor editor: ${error}`))
			.finally(() => finishMotorEditor(player.id));
	});
	return true;
}

export function registerKinetics() {
	system.beforeEvents.startup.subscribe(event => {
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:motor_placement", {
			beforeOnPlayerPlace(placement) {
				if (!placement.player || placement.cancel) return;
				const block = placement.block, neighbors = [];
				for (let i = 0; i < 6; i++) {
					const [x,y,z] = CREATIVE_MOTOR_NORMALS[i];
					let neighbor;
					try { neighbor = block.dimension.getBlock({ x: block.location.x+x, y: block.location.y+y, z: block.location.z+z }); } catch { continue; }
					if (neighborHasMotorShaftPort(neighbor, i ^ 1)) neighbors.push(i);
				}
				const facing = creativeMotorPlacementFacing({ viewDirection: placement.player.getViewDirection(), sneaking: placement.player.isSneaking, shaftNeighbors: neighbors });
				if (facing) placement.permutationToPlace = placement.permutationToPlace.withState("minecraft:facing_direction", facing);
			}
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:shaft_placement", {
			beforeOnPlayerPlace(placement) { configureShaftPlacement(placement); }
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:chain_drive_placement", {
			beforeOnPlayerPlace(placement) { configureShaftPlacement(placement); }
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:speed_controller_placement", {
			beforeOnPlayerPlace(placement) {
				if (!placement.player || placement.cancel) return;
				const state = placement.permutationToPlace.getAllStates();
				let axis = axisForStates(state);
				try {
					const above = placement.block.dimension.getBlock({ ...placement.block.location, y: placement.block.location.y + 1 });
					if (above?.typeId === "createbedrock:large_cogwheel") {
						const cogAxis = axisForStates(above.permutation.getAllStates());
						if (cogAxis !== "y") axis = cogAxis === "x" ? "z" : "x";
					}
				} catch {}
				if (axis === "y") {
					const view = placement.player.getViewDirection();
					axis = Math.abs(view.x) > Math.abs(view.z) ? "x" : "z";
				}
				placement.permutationToPlace = placement.permutationToPlace.withState("minecraft:facing_direction", facingValueForAxis(axis, state["minecraft:facing_direction"]));
			}
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:small_cogwheel_placement", {
			beforeOnPlayerPlace(placement) { configureCogwheelPlacement(placement, false); }
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:large_cogwheel_placement", {
			beforeOnPlayerPlace(placement) { configureCogwheelPlacement(placement, true); }
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:gearbox_placement", {
			beforeOnPlayerPlace(placement) { configureGearboxPlacement(placement, false); }
		});
		registerBlockComponent(event.blockComponentRegistry, "createbedrock:vertical_gearbox_placement", {
			beforeOnPlayerPlace(placement) { configureGearboxPlacement(placement, true); }
		});
	});
	registerKernelTaskGroup("kinetics", KINETIC_DIMENSION_TASK_BUDGET);
	system.run(restore);
	registerCreativeMotorValueBoards(kineticWorld);

	world.afterEvents.playerPlaceBlock.subscribe(event => {
		if (event.block.typeId === CREATIVE_MOTOR_BLOCK) invalidateMotorEditor(event.block.dimension.id, event.block.location);
		if (kineticWorld.trackPlacedBlock(event.block))
			persist();
		if (CHAIN_DRIVE_TYPES.has(event.block.typeId)) system.run(() => refreshChainDrives());
		try {
			placeLargeWaterWheelStructure(event.block);
		} catch (error) {
			console.warn(`[Create Bedrock] Could not place large-water-wheel structure: ${error}`);
		}
	});

	world.afterEvents.playerBreakBlock.subscribe(event => {
		invalidateMotorEditor(event.dimension.id, event.block.location);
		const wasLargeWaterWheel = event.block.typeId === LARGE_WATER_WHEEL_BLOCK;
		const axis = kineticWorld.snapshot().nodes.find(node => node.dimensionId === event.dimension.id
			&& node.location.x === event.block.location.x && node.location.y === event.block.location.y && node.location.z === event.block.location.z)?.axis ?? "y";
		if (kineticWorld.trackBrokenBlock(event.dimension.id, event.block.location))
			persist();
		if (CHAIN_DRIVE_TYPES.has(event.block.typeId)) system.run(() => refreshChainDrives());
		if (wasLargeWaterWheel) {
			try {
				removeLargeWaterWheelStructure(event.dimension.id, event.block.location, axis);
			} catch (error) {
				console.warn(`[Create Bedrock] Could not remove large-water-wheel structure: ${error}`);
			}
		}
	});

	world.afterEvents.itemStartUseOn?.subscribe(event => {
		try {
			if (!applyShaftToMetalGirder(event.source, event.block, event.itemStack?.typeId, event.blockFace)
				&& !applyEncasedShaftCasing(event.source, event.block, event.itemStack?.typeId))
				applyEncasedCogwheelCasing(event.source, event.block, event.itemStack?.typeId);
		} catch (error) {
			console.warn(`[Create Bedrock] Casing interaction failed: ${error}`);
		}
	});

	world.beforeEvents.playerInteractWithBlock.subscribe(event => {
		try {
			if (event.block?.typeId === SEQUENCED_GEARSHIFT_BLOCK && !event.itemStack && !event.player.isSneaking && canConfigureMotor(event.player)) {
				event.cancel = true;
				if (event.isFirstEvent !== false)
					system.run(() => showSequencedGearshiftProgram(event.block, event.player).catch(error => console.warn(`[Create Bedrock] Sequence editor: ${error}`)));
				return;
			}
			handleCreativeMotorValueBox(event);
		} catch (error) {
			console.warn(`[Create Bedrock] Could not route Creative Motor value-box interaction: ${error}`);
		}
	});

	world.afterEvents.playerInteractWithBlock.subscribe(event => {
		if (event.itemStack?.typeId === BELT_CONNECTOR) {
			const playerId = event.player.id;
			const pending = pendingBeltEndpoints.get(playerId);
			if (!pending) {
				if (kineticWorld.isBeltPulley(event.block.dimension.id, event.block.location)) {
					pendingBeltEndpoints.set(playerId, {
						dimensionId: event.block.dimension.id,
						location: { ...event.block.location }
					});
					console.warn("[Create Bedrock] Belt connector selected its first shaft");
				}
				return;
			}

			pendingBeltEndpoints.delete(playerId);
			const result = pending.dimensionId === event.block.dimension.id
				? kineticWorld.connectBelt(pending.dimensionId, pending.location, event.block.location)
				: { ok: false, reason: "different_dimension" };
			if (result.ok) {
				persist();
				console.warn("[Create Bedrock] Belt link created");
			} else {
				console.warn(`[Create Bedrock] Belt link rejected: ${result.reason}`);
			}
			return;
		}

		if (kineticWorld.activateHandCrank(event.block)) {
			persist();
			console.warn(`[Create Bedrock] Hand crank activated at ${event.block.location.x}, ${event.block.location.y}, ${event.block.location.z}`);
		}
	});

	registerTickHandler(() => {
		if (system.currentTick % 20 === 0) {
			refreshCreativeMotors();
			refreshSimpleRelays();
			refreshGearboxes();
			refreshChainDrives();
		}
		waterWheelTicks++;
		if (waterWheelTicks >= WATER_WHEEL_CHECK_INTERVAL) {
			waterWheelTicks = 0;
			for (const wheel of kineticWorld.getWaterDrivenSourceNodes()) {
				const key = `water-wheel:${wheel.dimensionId}:${wheel.location.x}:${wheel.location.y}:${wheel.location.z}`;
				enqueueUniqueKernelTask(key, () => refreshWaterWheel(wheel), "kinetics");
			}
		}
		for (const dimensionId of kineticWorld.advanceTick())
			enqueueUniqueKernelTask(`kinetics:${dimensionId}`, () => kineticWorld.resolveDirtyDimension(dimensionId), "kinetics");
		if (kineticWorld.consumePersistenceDirty())
			persist();
		persistence.tick();
		shardedPersistence.tick();
	});
}

export function getKineticWorldForTesting() {
	return kineticWorld;
}

export function getKineticSpeedAt(dimensionId, location) {
	return kineticWorld.speedAt(dimensionId, location);
}

export function getKineticNetworkAt(dimensionId, location) {
	return kineticWorld.networkAt(dimensionId, location);
}

export function getKineticDiagnostics() {
	return {
		...kineticWorld.diagnostics(),
		persistence: {
			deferred: persistence.diagnostics(),
			sharded: shardedPersistence.diagnostics()
		}
	};
}
