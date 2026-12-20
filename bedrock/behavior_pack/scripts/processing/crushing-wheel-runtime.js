import { ItemStack, system, world } from "@minecraft/server";

import { enqueueUniqueKernelTask, registerKernelTaskGroup, registerTickHandler } from "../kernel/index.js";
import { DeferredPersistence } from "../kernel/deferred-persistence.js";
import { deserializeVersionedState } from "../kernel/versioned-state.js";
import { CRUSHING_RECIPES } from "./generated/crushing-recipes.js";
import { crushingBeltEndpoints, selectCrushingEntityInput } from "./crushing-wheel-belt-interface.js";
import { CrushingWheelMachine } from "./crushing-wheel-machine.js";
import { crushingOutlet, deriveCrushingWheelControllerLocations, resolveCrushingWheelControllerPair } from "./crushing-wheel-controller.js";
import { supportedProcessingRecipes } from "./processing-item-support.js";
import { registerMovingBlockDataAdapter } from "../contraptions/moving-block-data.js";
import { createShardedMachineState } from "./sharded-machine-state.js";
import { canRemoveManagedLogisticsPort, registerManagedLogisticsPort, removeManagedLogisticsPort } from "../logistics/depot-runtime.js";

const CRUSHING_WHEEL_BLOCK = "createbedrock:crushing_wheel";
const CRUSHING_WHEEL_CONTROLLER_BLOCK = "createbedrock:crushing_wheel_controller";
const BELT_BLOCK = "createbedrock:belt";
const LEGACY_PERSISTENCE_KEY = "createbedrock:crushing_wheels_v1";
const PERSISTENCE_SCHEMA_VERSION = 1;
const CRUSHING_WHEEL_TASK_GROUP = "crushing_wheels";
const CRUSHING_WHEEL_TASK_BUDGET = 4;
const ACTIVE_CRUSHING_RECIPES = supportedProcessingRecipes(CRUSHING_RECIPES);
const HORIZONTAL_FACING = new Set(["north", "south", "east", "west", 2, 3, 4, 5]);
const wheels = new Map();
const controllers = new Map();
const bypassItems = new Map();
const shardedState = createShardedMachineState({
	keyPrefix: "createbedrock:crushing_wheel_state_v2",
	legacyKey: LEGACY_PERSISTENCE_KEY,
	name: "crushing wheel",
	world
});

function snapshot() {
	return [
		...[...wheels.values()].map(wheel => ({
			dimensionId: wheel.dimensionId,
			kind: "wheel",
			location: wheel.location,
			processor: wheel.machine.snapshot()
		})),
		...[...controllers.values()].map(controller => ({
			dimensionId: controller.dimensionId,
			kind: "controller",
			location: controller.location,
			processor: controller.machine.snapshot()
		}))
	].sort((left, right) => keyFor(left.dimensionId, left.location).localeCompare(keyFor(right.dimensionId, right.location)));
}

const persistence = new DeferredPersistence({
	name: "crushing_wheels",
	write() {
		shardedState.request(snapshot());
	},
	onError(error) {
		console.warn(`[Create Bedrock] Could not persist crushing wheel state: ${error}`);
	}
});

function keyFor(dimensionId, location) {
	return `${dimensionId}:${location.x}:${location.y}:${location.z}`;
}

function createCrushingWheelMachine(dimensionId, location) {
	return new CrushingWheelMachine(ACTIVE_CRUSHING_RECIPES, { id: `crushing-wheel:${keyFor(dimensionId, location)}` });
}

function controllerPortId(controller, role) {
	return `crushing-wheel-controller:${keyFor(controller.dimensionId, controller.location)}:${role}`;
}

function controllerPortBindings(controller) {
	return [
		{ id: controllerPortId(controller, "input"), port: controller.machine.inputPort, role: "input" },
		{ id: controllerPortId(controller, "output"), port: controller.machine.outputPort, role: "output" }
	];
}

function attachControllerPorts(controller) {
	for (const binding of controllerPortBindings(controller)) {
		registerManagedLogisticsPort({
			dimensionId: controller.dimensionId,
			id: binding.id,
			location: controller.location,
			onPortMutation: persist,
			port: binding.port,
			role: binding.role
		});
	}
}

function controllerPortsRemovable(controller) {
	return controllerPortBindings(controller).every(binding => canRemoveManagedLogisticsPort(binding.id));
}

function removeControllerPorts(controller) {
	for (const binding of controllerPortBindings(controller)) {
		removeManagedLogisticsPort({
			dimensionId: controller.dimensionId,
			id: binding.id,
			location: controller.location,
			role: binding.role
		});
	}
}

function persist() {
	persistence.request();
}

function ensureWheel(block) {
	const key = keyFor(block.dimension.id, block.location);
	let wheel = wheels.get(key);
	if (!wheel) {
		wheel = {
			dimensionId: block.dimension.id,
			location: { ...block.location },
			machine: createCrushingWheelMachine(block.dimension.id, block.location)
		};
		wheels.set(key, wheel);
	}
	return wheel;
}

function alignPlacedWheel(block, player, kineticWorld) {
	if (player?.isSneaking) return;
	const preferred = new Set();
	for (const axis of ["x", "y", "z"]) for (const step of [-1, 1]) {
		try {
			const location = { ...block.location, [axis]: block.location[axis] + step };
			const adjacent = block.dimension.getBlock(location);
			const node = kineticWorld.getNodesByType(adjacent.typeId).find(node => node.dimensionId === block.dimension.id
				&& ["x", "y", "z"].every(a => node.location[a] === location[a]));
			if (node?.axis === axis) preferred.add(axis);
		} catch { /* An unavailable neighbor cannot supply a preferred shaft axis. */ }
	}
	if (preferred.size !== 1) return;
	const axis = [...preferred][0];
	block.setPermutation(block.permutation.withState("minecraft:facing_direction", {x:5, y:1, z:3}[axis]));
	kineticWorld.trackPlacedBlock(block);
}

function ensureControllerAt(dimensionId, location) {
	const key = keyFor(dimensionId, location);
	let controller = controllers.get(key);
	if (!controller) {
		controller = {
			dimensionId,
			location: { ...location },
			machine: createCrushingWheelMachine(dimensionId, location)
		};
		controllers.set(key, controller);
	}
	attachControllerPorts(controller);
	return controller;
}

function ensureController(block) {
	return ensureControllerAt(block.dimension.id, block.location);
}

function controllerForWheel(wheel) {
	return [...controllers.values()].find(controller => controller.dimensionId === wheel.dimensionId
		&& Math.abs(controller.location.x - wheel.location.x)
		+ Math.abs(controller.location.y - wheel.location.y)
		+ Math.abs(controller.location.z - wheel.location.z) === 1);
}

function reconcileControllers() {
	const desired = new Map();
	const wheelsByDimension = new Map();
	for (const wheel of wheels.values()) {
		let block;
		try { block = world.getDimension(wheel.dimensionId).getBlock(wheel.location); } catch { continue; }
		if (block?.typeId !== CRUSHING_WHEEL_BLOCK) continue;
		const facing = block.permutation.getState("minecraft:facing_direction");
		wheel.axis = [4, 5, "east", "west"].includes(facing) ? "x" : [2, 3, "north", "south"].includes(facing) ? "z" : "y";
		const entries = wheelsByDimension.get(wheel.dimensionId) ?? [];
		entries.push(wheel);
		wheelsByDimension.set(wheel.dimensionId, entries);
	}
	for (const [dimensionId, entries] of wheelsByDimension) {
		for (const location of deriveCrushingWheelControllerLocations(entries)) {
			try {
				const block = world.getDimension(dimensionId).getBlock(location);
				if (block?.isAir || block?.typeId === CRUSHING_WHEEL_CONTROLLER_BLOCK)
					desired.set(keyFor(dimensionId, location), { dimensionId, location });
			} catch { /* Keep persisted contents until the chunk is available. */ }
		}
	}
	for (const entry of desired.values())
		ensureControllerAt(entry.dimensionId, entry.location);
	for (const [key, controller] of controllers) {
		if (desired.has(key) || controller.machine.hasContents() || !controllerPortsRemovable(controller))
			continue;
		removeControllerPorts(controller);
		controllers.delete(key);
	}
}

function captureWheel(dimensionId, location) {
	return wheels.get(keyFor(dimensionId, location))?.machine.snapshot();
}

function detachWheel(dimensionId, location) {
	const key = keyFor(dimensionId, location);
	const state = captureWheel(dimensionId, location);
	wheels.delete(key);
	persist();
	return state;
}

function captureController(dimensionId, location) {
	return controllers.get(keyFor(dimensionId, location))?.machine.snapshot();
}

function detachController(dimensionId, location) {
	const key = keyFor(dimensionId, location);
	const controller = controllers.get(key);
	const state = controller?.machine.snapshot();
	if (controller)
		removeControllerPorts(controller);
	controllers.delete(key);
	persist();
	return state;
}

function restoreWheel(dimensionId, location, state) {
	const machine = createCrushingWheelMachine(dimensionId, location);
	machine.restore(state);
	wheels.set(keyFor(dimensionId, location), {
		dimensionId,
		location: { ...location },
		machine
	});
	persist();
}

function restoreController(dimensionId, location, state) {
	const machine = createCrushingWheelMachine(dimensionId, location);
	machine.restore(state);
	const controller = {
		dimensionId,
		location: { ...location },
		machine
	};
	controllers.set(keyFor(dimensionId, location), controller);
	attachControllerPorts(controller);
	persist();
}

function restore() {
	try {
		const restored = shardedState.read();
		if (restored) {
			restoreRecords(restored.records);
			reconcileControllers();
			for (const warning of restored.warnings)
				console.warn(`[Create Bedrock] Ignored invalid crushing wheel shard ${warning.partition}: ${warning.error}`);
			console.warn("[Create Bedrock] Restored sharded crushing wheel state");
			return;
		}
	} catch (error) {
		console.warn(`[Create Bedrock] Could not restore sharded crushing wheel state: ${error}`);
	}

	const serialized = world.getDynamicProperty(LEGACY_PERSISTENCE_KEY);
	if (typeof serialized !== "string")
		return;
	try {
		const records = deserializeVersionedState(serialized, {
			schemaVersion: PERSISTENCE_SCHEMA_VERSION,
			upgrades: { 0: legacy => legacy }
		});
		restoreRecords(records);
		reconcileControllers();
		shardedState.markLegacyForMigration();
		persist();
	} catch (error) {
		console.warn(`[Create Bedrock] Ignored invalid crushing wheel state: ${error}`);
	}
}

function restoreRecords(records) {
	if (!Array.isArray(records))
		throw new TypeError("Crushing wheel records must be an array");
	for (const entry of records) {
		try {
			if (!entry?.dimensionId || !entry?.location)
				throw new TypeError("missing record location");
			const machine = createCrushingWheelMachine(entry.dimensionId, entry.location);
			machine.restore(entry.processor);
			const collection = entry.kind === "controller" ? controllers : wheels;
			const restored = {
				dimensionId: entry.dimensionId,
				location: entry.location,
				machine
			};
			collection.set(keyFor(entry.dimensionId, entry.location), restored);
			if (entry.kind === "controller")
				attachControllerPorts(restored);
		} catch (error) {
			console.warn(`[Create Bedrock] Ignored invalid crushing wheel ${entry?.dimensionId ?? "unknown"}: ${error}`);
		}
	}
}

function tryInsertFromPlayer(player, wheel) {
	const inventory = player.getComponent("minecraft:inventory")?.container;
	const slot = player.selectedSlotIndex;
	if (!inventory || !Number.isInteger(slot) || slot < 0 || slot >= inventory.size)
		return false;
	const stack = inventory.getItem(slot);
	if (!stack)
		return false;
	const inserted = wheel.machine.insertInput({ typeId: stack.typeId, count: stack.amount });
	if (!inserted.accepted)
		return false;
	if (stack.amount === inserted.accepted.count)
		inventory.setItem(slot);
	else {
		const remaining = stack.clone();
		remaining.amount -= inserted.accepted.count;
		inventory.setItem(slot, remaining);
	}
	return true;
}

function tryExtractToPlayer(player, wheel) {
	const inventory = player.getComponent("minecraft:inventory")?.container;
	const slot = player.selectedSlotIndex;
	if (!inventory || !Number.isInteger(slot) || slot < 0 || slot >= inventory.size || inventory.getItem(slot) !== undefined)
		return false;
	const output = wheel.machine.peekOutput();
	const input = output ? undefined : wheel.machine.peekInput();
	const next = output ?? input;
	if (!next)
		return false;
	let physical;
	try {
		physical = new ItemStack(next.typeId, next.count);
	} catch (error) {
		console.warn(`[Create Bedrock] Could not recreate crushing wheel inventory item: ${error}`);
		return false;
	}
	const extracted = output ? wheel.machine.extractOutput() : wheel.machine.extractInput();
	if (!extracted || extracted.typeId !== next.typeId || extracted.count !== next.count)
		throw new Error("Crushing wheel inventory changed while extracting an item");
	inventory.setItem(slot, physical);
	return true;
}

function controllerBelts(controller) {
	let dimension;
	try {
		dimension = world.getDimension(controller.dimensionId);
	} catch {
		return { inputs: [], outputs: [] };
	}
	const offsets = [
		{ x: -1, y: 0, z: 0 }, { x: 1, y: 0, z: 0 },
		{ x: 0, y: 0, z: -1 }, { x: 0, y: 0, z: 1 }
	];
	const belts = [];
	for (const offset of offsets) {
		const location = {
			x: controller.location.x + offset.x,
			y: controller.location.y + offset.y,
			z: controller.location.z + offset.z
		};
		try {
			const block = dimension.getBlock(location);
			const facing = block?.permutation?.getAllStates?.()["minecraft:facing_direction"];
			if (block?.typeId === BELT_BLOCK && HORIZONTAL_FACING.has(facing))
				belts.push({ facing, location });
		} catch {
			// A temporarily unavailable chunk has no usable belt endpoint this tick.
		}
	}
	return crushingBeltEndpoints({ belts, controller: controller.location });
}

function entityItem(entity) {
	try {
		const item = entity?.getComponent?.("minecraft:item")?.itemStack;
		if (!item || typeof item.typeId !== "string" || !Number.isInteger(item.amount) || item.amount < 1)
			return undefined;
		return { count: item.amount, typeId: item.typeId };
	} catch {
		return undefined;
	}
}

function intakeControllerEntity(controller, pair, endpoints) {
	if (!pair.active || controller.machine.hasContents())
		return false;
	let entities;
	try {
		entities = world.getDimension(controller.dimensionId).getEntities({
			location: { x: controller.location.x + 0.5, y: controller.location.y + 0.5, z: controller.location.z + 0.5 },
			maxDistance: 2,
			type: "minecraft:item"
		});
	} catch {
		return false;
	}
	const candidates = entities.map(entity => ({
		entity,
		id: entity.id,
		item: entityItem(entity),
		location: entity.location
	})).filter(candidate => bypassItems.get(candidate.id)?.controller !== keyFor(controller.dimensionId, controller.location)
		&& candidate.entity.getDynamicProperty("createbedrock:crushing_bypass") !== keyFor(controller.dimensionId, controller.location));
	const selected = selectCrushingEntityInput({
		controller: controller.location,
		endpoints,
		entities: candidates,
		pairActive: pair.active,
		direction: pair.direction
	});
	if (!selected)
		return false;
	const along = ["x", "y", "z"].reduce((sum, axis) => sum + (selected.location[axis] - controller.location[axis] - .5) * pair.direction[axis], 0);
	if (along < -.25) {
		try {
			selected.entity.clearVelocity();
			selected.entity.applyImpulse(Object.fromEntries(["x", "y", "z"].map(axis => [axis,
				pair.direction[axis] * Math.min(.5, pair.speed / 50) + (pair.direction[axis] === 0 ? (controller.location[axis] + .5 - selected.location[axis]) * .25 : 0)])));
		} catch { /* Retry while this item is still in the intake. */ }
		return false;
	}
	const preview = controller.machine.previewInput(selected.item);
	if (!preview.accepted || preview.accepted.count !== selected.item.count)
		return false;
	try {
		selected.entity.remove();
	} catch {
		return false;
	}
	const inserted = controller.machine.insertInput(selected.item);
	if (inserted.accepted?.count === selected.item.count)
		return true;
	try {
		world.getDimension(controller.dimensionId).spawnItem(new ItemStack(selected.item.typeId, selected.item.count), selected.location);
	} catch (error) {
		console.warn(`[Create Bedrock] Could not restore an unaccepted crushing input entity: ${error}`);
	}
	return false;
}

/**
 * Resolve the kinetic validity of a controller from tracked wheel nodes. This
 * is shared with the Redstone output device so processing and emitted state
 * always use the same two-wheel rule.
 */
export function getCrushingWheelControllerState(dimensionId, location, kineticWorld) {
	if (typeof dimensionId !== "string" || !location || !kineticWorld || typeof kineticWorld.getNodesByType !== "function")
		throw new TypeError("Crushing-wheel controller state requires a dimension, location, and kinetic world");
	const wheelsInDimension = kineticWorld.getNodesByType(CRUSHING_WHEEL_BLOCK)
		.filter(wheel => wheel.dimensionId === dimensionId)
		.map(wheel => ({ ...wheel, speed: kineticWorld.speedAt(dimensionId, wheel.location) }));
	return resolveCrushingWheelControllerPair({ controller: location, wheels: wheelsInDimension });
}

function processController(key, getKineticWorld) {
	const controller = controllers.get(key);
	if (!controller)
		return;
	const pair = getCrushingWheelControllerState(controller.dimensionId, controller.location, getKineticWorld());
	if (!pair.active) return;
	try {
		const gap = world.getDimension(controller.dimensionId).getBlock(controller.location);
		if (!gap || (!gap.isAir && gap.typeId !== CRUSHING_WHEEL_CONTROLLER_BLOCK)) return;
	} catch { return; }
	const endpoints = controllerBelts(controller);
	const acceptedEntity = intakeControllerEntity(controller, pair, endpoints);
	crushLivingEntity(controller, pair);
	const update = controller.machine.tick(pair.speed);
	if (controller.machine.hasContents() && system.currentTick % 5 === 0) {
		try {
			const dimension = world.getDimension(controller.dimensionId);
			// Java crushing_1/2/3 are vanilla netherrack-hit, gravel-place and
			// netherite-break events. Use their actual Bedrock event identifiers.
			dimension.playSound("hit.netherrack", controller.location, { volume: .35, pitch: .85 });
			if (system.currentTick % 10 === 0) dimension.playSound("dig.gravel", controller.location, { volume: .2, pitch: .85 });
			if (system.currentTick % 20 === 0) dimension.playSound("dig.netherite", controller.location, { volume: .15, pitch: .85 });
		} catch { /* Audio availability does not affect item processing. */ }
	}
	const ejected = ejectControllerOutput(controller, pair, endpoints);
	if (acceptedEntity || update || ejected)
		persist();
}

function ejectControllerOutput(controller, pair, endpoints) {
	// Existing routed output belongs to DepotNetwork. Free-standing crushers
	// eject at the Java outlet, instead of keeping output in an invisible menu.
	if (endpoints.outputs.length) return false;
	const stack = controller.machine.peekOutput();
	if (!stack) return false;
	const outlet = crushingOutlet(controller.location, pair.direction);
	let entity;
	try {
		entity = world.getDimension(controller.dimensionId).spawnItem(new ItemStack(stack.typeId, stack.count), outlet.location);
	} catch { return false; }
	const extracted = controller.machine.extractOutput({ maxCount: stack.count });
	if (!extracted) { entity.remove(); return false; }
	bypassItems.set(entity.id, { controller: keyFor(controller.dimensionId, controller.location), until: system.currentTick + 40 });
	try { entity.setDynamicProperty("createbedrock:crushing_bypass", keyFor(controller.dimensionId, controller.location)); } catch { /* In-memory bypass still covers immediate ejection. */ }
	try { entity.clearVelocity(); entity.applyImpulse(outlet.velocity); } catch { /* The spawned item still belongs to the world. */ }
	return true;
}

function crushLivingEntity(controller, pair) {
	if (controller.machine.hasContents()) return;
	try {
		const center = Object.fromEntries(["x", "y", "z"].map(axis => [axis, controller.location[axis] + .5]));
		const entities = world.getDimension(controller.dimensionId).getEntities({ location: center, maxDistance: 1.2 });
		const target = entities.find(entity => entity.getComponent("minecraft:health")
			&& !entity.typeId.startsWith("createbedrock:")
			&& !["creative", "spectator"].includes(entity.getGameMode?.())
			&& ["x", "y", "z"].every(axis => Math.abs(entity.location[axis] - center[axis]) <= .7));
		if (!target) return;
		const movement = Math.min(.5, pair.speed / 50);
		target.clearVelocity();
		target.applyImpulse({ x: pair.direction.x ? movement * pair.direction.x : target.isSneaking ? 0 : (center.x - target.location.x) / 2,
			y: movement * pair.direction.y, z: pair.direction.z ? movement * pair.direction.z : target.isSneaking ? 0 : (center.z - target.location.z) / 2 });
		target.applyDamage(4); // Java CKinetics.crushingDamage default, engine handles hurt immunity.
	} catch { /* The entity may leave or unload during processing. */ }
}

export function registerCrushingWheels(getKineticWorld) {
	registerKernelTaskGroup(CRUSHING_WHEEL_TASK_GROUP, CRUSHING_WHEEL_TASK_BUDGET);
	registerMovingBlockDataAdapter(CRUSHING_WHEEL_BLOCK, {
		capture: captureWheel,
		detach: detachWheel,
		restore: restoreWheel,
		schemaVersion: 1,
		validate(state) {
			if (!state || typeof state !== "object" || Array.isArray(state))
				throw new TypeError("Crushing Wheel moving data must be a machine snapshot");
		}
	});
	registerMovingBlockDataAdapter(CRUSHING_WHEEL_CONTROLLER_BLOCK, {
		capture: captureController,
		detach: detachController,
		restore: restoreController,
		schemaVersion: 1,
		validate(state) {
			if (!state || typeof state !== "object" || Array.isArray(state))
				throw new TypeError("Crushing Wheel Controller moving data must be a machine snapshot");
		}
	});
	world.afterEvents.playerPlaceBlock.subscribe(event => {
		if (event.block.typeId === CRUSHING_WHEEL_BLOCK) {
			alignPlacedWheel(event.block, event.player, getKineticWorld());
			ensureWheel(event.block);
			reconcileControllers();
			persist();
		}
	});
	world.afterEvents.playerBreakBlock.subscribe(event => {
		const key = keyFor(event.dimension.id, event.block.location);
		let changed = wheels.delete(key);
		const controller = controllers.get(key);
		if (controller) {
			try {
				removeControllerPorts(controller);
				controllers.delete(key);
				changed = true;
			} catch (error) {
				console.warn(`[Create Bedrock] Crushing controller endpoint removal deferred: ${error}`);
			}
		}
		reconcileControllers();
		if (changed)
			persist();
	});
	world.beforeEvents.playerBreakBlock.subscribe(event => {
		if (event.block.typeId !== CRUSHING_WHEEL_BLOCK)
			return;
		const wheel = wheels.get(keyFor(event.block.dimension.id, event.block.location));
		const controller = wheel && controllerForWheel(wheel);
		if (wheel?.machine.hasContents() || controller?.machine.hasContents()) {
			event.cancel = true;
			event.player.sendMessage("Cannot remove a crushing wheel while it or its internal controller stores or processes items.");
			return;
		}
		if (controller && !controllerPortsRemovable(controller)) {
			event.cancel = true;
			event.player.sendMessage("Cannot remove a crushing wheel while its internal controller has a belt route or item transport attached.");
		}
	});
	world.afterEvents.playerInteractWithBlock.subscribe(event => {
		if (event.block.typeId !== CRUSHING_WHEEL_BLOCK)
			return;
		const wheel = ensureWheel(event.block);
		// Java wheels accept dropped/belt items in the gap, not right-click input.
		// Empty-hand recovery remains available for inventories from older packs.
		const processor = controllerForWheel(wheel) ?? wheel;
		const changed = !event.itemStack && tryExtractToPlayer(event.player, processor);
		if (changed)
			persist();
	});
	registerTickHandler(() => {
		if (system.currentTick % 20 === 0) reconcileControllers();
		for (const [id, bypass] of bypassItems)
			if (system.currentTick >= bypass.until) bypassItems.delete(id);
		for (const key of controllers.keys())
			enqueueUniqueKernelTask(`crushing_wheel_controller:${key}`, () => processController(key, getKineticWorld), CRUSHING_WHEEL_TASK_GROUP);
		persistence.tick();
		shardedState.tick();
	});
	system.run(restore);
}
