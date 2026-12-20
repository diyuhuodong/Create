import { system, world } from "@minecraft/server";

import { registerTickHandler } from "../kernel/index.js";
import { creativeMotorFacingIndex } from "./creative-motor-configuration.js";
import { KINETIC_VISUAL_ENTITY_TYPES, kineticVisualAxis, kineticVisualForBlock, kineticVisualId, kineticVisualPhaseOffset } from "./kinetic-visual-contract.js";

const VISUAL_ID_PROPERTY = "createbedrock:kinetic_visual_id";
const VISUAL_AXIS_PROPERTY = "createbedrock:axis";
const VISUAL_FACING_PROPERTY = "createbedrock:facing";
const VISUAL_RPM_PROPERTY = "createbedrock:rpm";
const VISUAL_PHASE_PROPERTY = "createbedrock:phase";
const VISUAL_ACTIVE_PROPERTY = "createbedrock:active";
const VISUAL_TOP_SHAFT_PROPERTY = "createbedrock:top_shaft";
const VISUAL_BOTTOM_SHAFT_PROPERTY = "createbedrock:bottom_shaft";
const VISUAL_TOP_BRACE_PROPERTY = "createbedrock:top_brace";
const VISUAL_BOTTOM_BRACE_PROPERTY = "createbedrock:bottom_brace";
const VISUAL_POWERED_PROPERTY = "createbedrock:powered";
const VISUAL_CHAIN_PART_PROPERTY = "createbedrock:chain_part";
const VISUAL_CONNECTION_AXIS_PROPERTY = "createbedrock:connection_axis";
const VISUAL_BLOCK_STATE = "createbedrock:kinetic_visual";
const RECONCILE_INTERVAL = 5;
const ORPHAN_SWEEP_INTERVAL = 80;
const DIMENSION_IDS = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];
const GEARBOX_PORTS = ["down", "up", "north", "south", "west", "east"];

let registered = false;
let ticks = 0;
let visualCount = 0;
let lastReconciled = 0;

function setVisualBlockState(block, visible) {
	const states = block?.permutation?.getAllStates?.();
	if (!states || states[VISUAL_BLOCK_STATE] === undefined || states[VISUAL_BLOCK_STATE] === (visible ? 1 : 0))
		return false;
	try {
		block.setPermutation(block.permutation.withState(VISUAL_BLOCK_STATE, visible ? 1 : 0));
		return true;
	} catch {
		return false;
	}
}

function visualAt(dimension, type, location, id) {
	try {
		const matches = dimension.getEntities({
			type,
			location: visualLocation(location),
			maxDistance: 0.35
		}).filter(entity => entity.getDynamicProperty(VISUAL_ID_PROPERTY) === id);
		const [visual, ...duplicates] = matches;
		// Older visual packages could leave a same-id entity behind after a
		// reload. Two overlapping entities with distinct client animation clocks
		// look exactly like a flickering machine, so retain one authoritative copy.
		for (const duplicate of duplicates)
			duplicate.remove();
		return visual;
	} catch {
		return undefined;
	}
}

function visualLocation(location) {
	// Entity positions use the block floor as Y.  Querying at Y + 0.5 while
	// spawning at Y made every reconciliation miss its own visual and leak a
	// duplicate entity. Keep both paths on the same non-colliding position.
	return { x: location.x + 0.5, y: location.y + 0.01, z: location.z + 0.5 };
}

function visualFacing(block) {
	const facing = block?.permutation?.getState?.("minecraft:facing_direction");
	return creativeMotorFacingIndex(facing) ?? 3;
}

function updateVisual(entity, node, speed, visual, block, portSpeeds = {}) {
	// Motor geometry rotates about its local output axis. The network already
	// carries Java's signed world-axis RPM, so undo facing sign for this bone.
	const localSign = visual.usesFacing && [0, 2, 4].includes(visualFacing(block)) ? -1 : 1;
	const localSpeed = localSign * speed;
	const rpm = Number.isFinite(localSpeed) ? Math.max(-256, Math.min(256, localSpeed)) : 0;
	try {
		entity.setProperty(VISUAL_AXIS_PROPERTY, kineticVisualAxis(node.axis));
		// All roots own orientation. Saved entity yaw must not rotate the shaft
		// away from its block axis or roll one end relative to its neighbor.
		entity.setRotation({ x: 0, y: 0 });
		if (visual.usesFacing) {
			entity.setProperty(VISUAL_FACING_PROPERTY, visualFacing(block));
		}
		if (visual.usesEndShafts) {
			const states = block?.permutation?.getAllStates?.() ?? {};
			entity.setProperty(VISUAL_TOP_SHAFT_PROPERTY, Boolean(states["createbedrock:top_shaft"]));
			entity.setProperty(VISUAL_BOTTOM_SHAFT_PROPERTY, Boolean(states["createbedrock:bottom_shaft"]));
		}
		if (visual.usesGirderBraces) {
			const states = block?.permutation?.getAllStates?.() ?? {};
			entity.setProperty(VISUAL_TOP_BRACE_PROPERTY, Boolean(states[VISUAL_TOP_BRACE_PROPERTY]));
			entity.setProperty(VISUAL_BOTTOM_BRACE_PROPERTY, Boolean(states[VISUAL_BOTTOM_BRACE_PROPERTY]));
		}
		entity.setProperty(VISUAL_RPM_PROPERTY, rpm);
		if (visual.usesGearboxPorts) {
			for (const side of GEARBOX_PORTS) {
				const portSpeed = Number.isFinite(portSpeeds[side]) ? Math.max(-256, Math.min(256, portSpeeds[side])) : 0;
				entity.setProperty(`createbedrock:rpm_${side}`, portSpeed);
			}
			for (const axis of ["x", "y", "z"])
				entity.setProperty(`createbedrock:phase_${axis}`, kineticVisualPhaseOffset("createbedrock:shaft", axis, node.location));
		}
		if (visual.usesSplitShaftPorts) {
			const states = block?.permutation?.getAllStates?.() ?? {};
			const powered = node.typeId === "createbedrock:clutch"
				? states["createbedrock:enabled"] === 0 || states["createbedrock:enabled"] === false
				: states["createbedrock:powered"] === 1 || states["createbedrock:powered"] === true;
			if (node.typeId === "createbedrock:sequenced_gearshift")
				entity.setProperty("createbedrock:sequence_stage", node.sequence?.stage ?? 0);
			else entity.setProperty(VISUAL_POWERED_PROPERTY, powered);
			for (const side of ["negative", "positive"]) {
				const portSpeed = Number.isFinite(portSpeeds[side]) ? Math.max(-256, Math.min(256, portSpeeds[side])) : 0;
				const rpmProperty = `createbedrock:rpm_${side}`;
				const phaseProperty = `createbedrock:phase_${side}`;
				const previousSpeed = entity.getProperty?.(rpmProperty);
				const offset = kineticVisualPhaseOffset(node.typeId, node.axis, node.location);
				if (portSpeed !== 0) entity.setProperty(phaseProperty, offset);
				else if (Number.isFinite(previousSpeed) && previousSpeed !== 0)
					entity.setProperty(phaseProperty, ((system.currentTick * previousSpeed * 0.3 + offset) % 360 + 360) % 360);
				else if (previousSpeed === undefined || (previousSpeed === 0 && entity.getProperty?.(VISUAL_PHASE_PROPERTY) !== offset))
					entity.setProperty(phaseProperty, offset);
				entity.setProperty(rpmProperty, portSpeed);
			}
			entity.setProperty(VISUAL_PHASE_PROPERTY, kineticVisualPhaseOffset(node.typeId, node.axis, node.location));
		}
		if (visual.usesChainDriveState) {
			const states = block?.permutation?.getAllStates?.() ?? {};
			const part = ({ none: 0, start: 1, middle: 2, end: 3 })[states["createbedrock:chain_part"]] ?? 0;
			entity.setProperty(VISUAL_CHAIN_PART_PROPERTY, part);
			entity.setProperty(VISUAL_CONNECTION_AXIS_PROPERTY, kineticVisualAxis(node.connectionAxis));
			entity.setProperty(VISUAL_POWERED_PROPERTY, Number(states["createbedrock:signal"] ?? 0) > 0);
		}
		if (visual.usesControllerBracket) {
			let above;
			try { above = block.dimension.getBlock({ ...node.location, y: node.location.y + 1 }); } catch {}
			const facing = above?.permutation?.getAllStates?.()["minecraft:facing_direction"];
			const axis = ({ 2: "z", 3: "z", 4: "x", 5: "x", north: "z", south: "z", west: "x", east: "x" })[facing];
			entity.setProperty("createbedrock:bracket", above?.typeId === "createbedrock:large_cogwheel" && axis !== undefined && axis !== node.axis);
		}
		if (visual.usesPhase) {
			const offset = visual.usesJavaRotationOffset
				? kineticVisualPhaseOffset(node.typeId, node.axis, node.location)
				: 0;
			// Since 0.1.87 phase stores the fixed Java coordinate offset. Each
			// client uses its shared level timestamp + frame alpha, just as Java's
			// getAngleForBe does. Entity age and old saved angles cannot split a shaft.
			entity.setProperty(VISUAL_PHASE_PROPERTY, localSign * offset);
		}
		const portActive = Object.values(portSpeeds).some(value => Number.isFinite(value) && Math.abs(value) > 0.0001);
		entity.setProperty(VISUAL_ACTIVE_PROPERTY, Math.abs(rpm) > 0.0001 || portActive);
		return true;
	} catch (error) {
		console.warn(`[Create Bedrock] Could not update kinetic visual: ${error}`);
		return false;
	}
}

function reconcileNode(kineticWorld, node) {
	const visual = kineticVisualForBlock(node.typeId);
	if (!visual)
		return false;
	let dimension;
	let block;
	try {
		dimension = world.getDimension(node.dimensionId);
		block = dimension.getBlock(node.location);
	} catch {
		return false;
	}
	if (!block || block.typeId !== node.typeId)
		return false;

	const id = kineticVisualId(node.dimensionId, node.location);
	let entity = visualAt(dimension, visual.entityType, node.location, id);
	if (!entity) {
		try {
			entity = dimension.spawnEntity(visual.entityType, visualLocation(node.location));
			entity.setDynamicProperty(VISUAL_ID_PROPERTY, id);
		} catch (error) {
			console.warn(`[Create Bedrock] Could not create kinetic visual: ${error}`);
			return false;
		}
	}

	const portSpeeds = visual.usesGearboxPorts
		? kineticWorld.gearboxPortSpeedsAt(node.dimensionId, node.location)
		: visual.usesSplitShaftPorts
			? kineticWorld.splitShaftPortSpeedsAt(node.dimensionId, node.location)
			: {};
	const speed = visual.usesControllerBracket
		? kineticWorld.speedControllerInputAt(node.dimensionId, node.location)
		: kineticWorld.speedAt(node.dimensionId, node.location);
	if (!updateVisual(entity, node, speed, visual, block, portSpeeds))
		return false;
	if (node.typeId === "createbedrock:sequenced_gearshift") {
		const stage = node.sequence?.stage ?? 0;
		if (block.permutation?.getState?.("createbedrock:sequence_stage") !== stage)
			try { block.setPermutation(block.permutation.withState("createbedrock:sequence_stage", stage)); } catch {}
	}
	// Also restore legacy Creative Motors whose shell an earlier pack hid while
	// it attempted to render the entire motor through a client entity.
	setVisualBlockState(block, Boolean(visual.hidesBlock));
	return true;
}

export function removeVisualsAt(dimension, location) {
	let removed = 0;
	for (const type of KINETIC_VISUAL_ENTITY_TYPES) {
		try {
				for (const entity of dimension.getEntities({
				type,
				location: visualLocation(location),
				maxDistance: 0.35
				})) {
					entity.remove();
				removed++;
			}
		} catch {
			// Entity definitions can be unavailable while a pack is being upgraded.
		}
	}
	return removed;
}

function sweepOrphans(activeIds) {
	for (const dimensionId of DIMENSION_IDS) {
		let dimension;
		try {
			dimension = world.getDimension(dimensionId);
		} catch {
			continue;
		}
		for (const type of KINETIC_VISUAL_ENTITY_TYPES) {
			try {
				for (const entity of dimension.getEntities({ type })) {
					if (!activeIds.has(entity.getDynamicProperty(VISUAL_ID_PROPERTY)))
						entity.remove();
				}
			} catch {
				// Keep reconciliation available even if a single visual definition failed to load.
			}
		}
	}
}

function reconcile(kineticWorld) {
	const nodes = kineticWorld.snapshot().nodes.filter(node => kineticVisualForBlock(node.typeId));
	const activeIds = new Set(nodes.map(node => kineticVisualId(node.dimensionId, node.location)));
	visualCount = nodes.reduce((count, node) => count + (reconcileNode(kineticWorld, node) ? 1 : 0), 0);
	lastReconciled = system.currentTick;
	if (ticks % ORPHAN_SWEEP_INTERVAL === 0)
		sweepOrphans(activeIds);
}

export function registerKineticVisuals(kineticWorld) {
	if (registered)
		return false;
	if (!kineticWorld || typeof kineticWorld.snapshot !== "function" || typeof kineticWorld.speedAt !== "function"
		|| typeof kineticWorld.gearboxPortSpeedsAt !== "function" || typeof kineticWorld.splitShaftPortSpeedsAt !== "function")
		throw new TypeError("Kinetic visuals require a KineticWorld");
	registered = true;

	world.afterEvents.playerPlaceBlock.subscribe(event => {
		if (!kineticVisualForBlock(event.block?.typeId))
			return;
		system.run(() => reconcile(kineticWorld));
	});
	world.afterEvents.playerBreakBlock.subscribe(event => {
		removeVisualsAt(event.dimension, event.block.location);
	});
	registerTickHandler(() => {
		ticks++;
		if (ticks % RECONCILE_INTERVAL === 0)
			reconcile(kineticWorld);
	});
	system.run(() => reconcile(kineticWorld));
	return true;
}

export function getKineticVisualDiagnostics() {
	return { lastReconciled, trackedVisuals: visualCount };
}
