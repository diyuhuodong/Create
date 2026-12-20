export const METAL_GIRDER = "createbedrock:metal_girder";
export const METAL_GIRDER_ENCASED_SHAFT = "createbedrock:metal_girder_encased_shaft";
export const BRACKET_TYPES = Object.freeze({
	"createbedrock:metal_bracket": "metal",
	"createbedrock:wooden_bracket": "wooden"
});

export function girderShapeForConnections({ xNegative = false, xPositive = false, zNegative = false, zPositive = false } = {}) {
	const x = xNegative || xPositive;
	const z = zNegative || zPositive;
	if (x && z)
		return "cross";
	if (x)
		return "x";
	if (z)
		return "z";
	return "pole";
}

export function girderEncasedShaftAxis(states = {}) {
	const facing = states["minecraft:facing_direction"];
	return [4, 5, "west", "east"].includes(facing) ? "x" : "z";
}

/** A girder beam crosses the shaft, so it connects only perpendicular to it. */
export function girderConnectsToNeighbor(typeId, states, directionAxis) {
	if (typeId === METAL_GIRDER)
		return true;
	if (typeId === METAL_GIRDER_ENCASED_SHAFT)
		return girderEncasedShaftAxis(states) !== directionAxis;
	return false;
}

export function supportsGirderBrace(typeId) {
	return typeId === METAL_GIRDER || typeId === METAL_GIRDER_ENCASED_SHAFT;
}

export function bracketTypeForNeighbor(typeId) {
	if (typeof typeId !== "string")
		return undefined;
	if (typeId.includes("cogwheel"))
		return "cog";
	if (typeId.includes("fluid_pipe") || typeId.includes("mechanical_pump") || typeId.includes("fluid_valve"))
		return "pipe";
	if (typeId.includes("shaft") || typeId.includes("cog") || typeId.includes("gearbox"))
		return "shaft";
	return undefined;
}
