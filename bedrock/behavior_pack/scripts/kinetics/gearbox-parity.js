import { axisForFacing, axisForFace, rotatedPillarAxis } from "./simple-relay-parity.js";

export const GEARBOX_BLOCK = "createbedrock:gearbox";
export const VERTICAL_GEARBOX_BLOCK = "createbedrock:vertical_gearbox";
export const GEARBOX_TYPES = Object.freeze(new Set([GEARBOX_BLOCK, VERTICAL_GEARBOX_BLOCK]));

export const GEARBOX_SIDES = Object.freeze({
	down: { axis: "y", sign: -1, vector: [0, -1, 0] },
	up: { axis: "y", sign: 1, vector: [0, 1, 0] },
	north: { axis: "z", sign: -1, vector: [0, 0, -1] },
	south: { axis: "z", sign: 1, vector: [0, 0, 1] },
	west: { axis: "x", sign: -1, vector: [-1, 0, 0] },
	east: { axis: "x", sign: 1, vector: [1, 0, 0] }
});

export function gearboxAxisForStates(typeId, states = {}) {
	if (typeId === VERTICAL_GEARBOX_BLOCK) {
		const placementAxis = axisForFacing(states["minecraft:cardinal_direction"]);
		// VerticalGearboxItem places the shared Java block with an axis
		// perpendicular to the player's horizontal facing.
		return placementAxis === "x" ? "z" : "x";
	}
	return axisForFacing(states["minecraft:facing_direction"])
		?? states["createbedrock:axis"]
		?? "y";
}

export function gearboxPortSides(axis) {
	if (!["x", "y", "z"].includes(axis))
		throw new TypeError(`Invalid gearbox axis: ${axis}`);
	return Object.keys(GEARBOX_SIDES).filter(side => GEARBOX_SIDES[side].axis !== axis);
}

export function gearboxSideForOffset(x, y, z) {
	if (Math.abs(x) + Math.abs(y) + Math.abs(z) !== 1)
		return undefined;
	return Object.entries(GEARBOX_SIDES).find(([, side]) => side.vector[0] === x && side.vector[1] === y && side.vector[2] === z)?.[0];
}

// Mirrors RotationPropagator#getAxisModifier for GearboxBlockEntity. Each of
// the four bevel gears is a distinct port; opposite and equal-signed adjacent
// ports reverse, while opposite-signed perpendicular ports retain the sign.
export function gearboxPortRatio(fromSide, toSide) {
	const from = GEARBOX_SIDES[fromSide], to = GEARBOX_SIDES[toSide];
	if (!from || !to || fromSide === toSide)
		return fromSide === toSide && from ? 1 : undefined;
	return from.axis === to.axis ? -1 : from.sign === to.sign ? -1 : 1;
}

export function verticalGearboxAxisForPlacement({ playerDirection, shaftNeighborSides = [] } = {}) {
	const axes = new Set(shaftNeighborSides.map(side => GEARBOX_SIDES[side]?.axis).filter(axis => axis === "x" || axis === "z"));
	if (axes.size === 1) {
		const neighborAxis = [...axes][0];
		return neighborAxis === "x" ? "z" : "x";
	}
	const playerAxis = axisForFace(playerDirection);
	return playerAxis === "x" ? "z" : "x";
}

export function cardinalForVerticalGearboxAxis(axis) {
	if (axis === "x") return "north";
	if (axis === "z") return "east";
	throw new TypeError(`Vertical Gearbox requires a horizontal axis: ${axis}`);
}

export function rotatedGearboxAxis(typeId, states, targetedFace) {
	return rotatedPillarAxis(gearboxAxisForStates(typeId, states), targetedFace);
}
