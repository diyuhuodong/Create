import { world } from "@minecraft/server";

import { BRACKET_TYPES, bracketTypeForNeighbor, girderConnectsToNeighbor, girderShapeForConnections, METAL_GIRDER, METAL_GIRDER_ENCASED_SHAFT, supportsGirderBrace } from "./girder.js";

const OFFSETS = Object.freeze({
	xNegative: { x: -1, y: 0, z: 0 },
	xPositive: { x: 1, y: 0, z: 0 },
	zNegative: { x: 0, y: 0, z: -1 },
	zPositive: { x: 0, y: 0, z: 1 }
});
const VERTICAL_OFFSETS = Object.freeze({
	top: { x: 0, y: 1, z: 0 },
	bottom: { x: 0, y: -1, z: 0 }
});
const SHAPE_STATE = "createbedrock:girder_shape";
const BRACKET_STATE = "createbedrock:bracket_type";
const TOP_BRACE_STATE = "createbedrock:top_brace";
const BOTTOM_BRACE_STATE = "createbedrock:bottom_brace";
let bracketUpdates = 0;
let failedUpdates = 0;
let girderUpdates = 0;
let registered = false;

function offset(location, delta) {
	return { x: location.x + delta.x, y: location.y + delta.y, z: location.z + delta.z };
}

function setState(block, name, value) {
	if (!block?.setPermutation || block.permutation?.getAllStates?.()[name] === value)
		return false;
	block.setPermutation(block.permutation.withState(name, value));
	return true;
}

function girderConnections(block) {
	return Object.fromEntries(Object.entries(OFFSETS).map(([key, delta]) => {
		const neighbor = block.dimension.getBlock(offset(block.location, delta));
		const directionAxis = key.startsWith("x") ? "x" : "z";
		return [key, girderConnectsToNeighbor(neighbor?.typeId, neighbor?.permutation?.getAllStates?.() ?? {}, directionAxis)];
	}));
}

export function updateMetalGirder(block) {
	if (block?.typeId !== METAL_GIRDER)
		return false;
	const shapeChanged = setState(block, SHAPE_STATE, girderShapeForConnections(girderConnections(block)));
	const above = block.dimension.getBlock(offset(block.location, VERTICAL_OFFSETS.top));
	const below = block.dimension.getBlock(offset(block.location, VERTICAL_OFFSETS.bottom));
	const topChanged = setState(block, TOP_BRACE_STATE, supportsGirderBrace(above?.typeId) ? 1 : 0);
	const bottomChanged = setState(block, BOTTOM_BRACE_STATE, supportsGirderBrace(below?.typeId) ? 1 : 0);
	const changed = shapeChanged || topChanged || bottomChanged;
	if (changed)
		girderUpdates++;
	return changed;
}

export function updateMetalGirderEncasedShaft(block) {
	if (block?.typeId !== METAL_GIRDER_ENCASED_SHAFT)
		return false;
	const above = block.dimension.getBlock(offset(block.location, VERTICAL_OFFSETS.top));
	const below = block.dimension.getBlock(offset(block.location, VERTICAL_OFFSETS.bottom));
	const topChanged = setState(block, TOP_BRACE_STATE, supportsGirderBrace(above?.typeId) ? 1 : 0);
	const bottomChanged = setState(block, BOTTOM_BRACE_STATE, supportsGirderBrace(below?.typeId) ? 1 : 0);
	if (topChanged || bottomChanged)
		girderUpdates++;
	return topChanged || bottomChanged;
}

export function updateBracket(block) {
	if (!BRACKET_TYPES[block?.typeId])
		return false;
	for (const delta of Object.values(OFFSETS)) {
		const type = bracketTypeForNeighbor(block.dimension.getBlock(offset(block.location, delta))?.typeId);
		if (!type)
			continue;
		const changed = setState(block, BRACKET_STATE, type);
		if (changed)
			bracketUpdates++;
		return changed;
	}
	return false;
}

export function refreshGirderNeighborhood(dimension, location) {
	for (const delta of [{ x: 0, y: 0, z: 0 }, ...Object.values(OFFSETS), ...Object.values(VERTICAL_OFFSETS)]) {
		const block = dimension.getBlock(offset(location, delta));
		updateMetalGirder(block);
		updateMetalGirderEncasedShaft(block);
		updateBracket(block);
	}
}

export function getGirderDiagnostics() {
	return { bracketUpdates, failedUpdates, girderUpdates };
}

export function registerGirders() {
	if (registered)
		return false;
	registered = true;
	world.afterEvents.playerPlaceBlock.subscribe(event => {
		try { refreshGirderNeighborhood(event.block.dimension, event.block.location); } catch { failedUpdates++; }
	});
	world.afterEvents.playerBreakBlock.subscribe(event => {
		try { refreshGirderNeighborhood(event.block.dimension, event.block.location); } catch { failedUpdates++; }
	});
	return true;
}
