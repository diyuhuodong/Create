const AXES = Object.freeze(["x", "y", "z"]);

const FACING_AXIS = Object.freeze({
	0: "y", 1: "y", 2: "z", 3: "z", 4: "x", 5: "x",
	down: "y", up: "y", north: "z", south: "z", west: "x", east: "x"
});

const AXIS_FACING = Object.freeze({
	x: { name: "east", number: 5 },
	y: { name: "up", number: 1 },
	z: { name: "south", number: 3 }
});

const SMALL_COGWHEELS = new Set([
	"createbedrock:cogwheel",
	"createbedrock:andesite_encased_cogwheel",
	"createbedrock:brass_encased_cogwheel",
	"createbedrock:encased_cogwheel"
]);

const LARGE_COGWHEELS = new Set([
	"createbedrock:large_cogwheel",
	"createbedrock:andesite_encased_large_cogwheel",
	"createbedrock:brass_encased_large_cogwheel",
	"createbedrock:encased_large_cogwheel"
]);

export const SIMPLE_RELAY_BLOCKS = Object.freeze(new Set([
	"createbedrock:shaft",
	"createbedrock:andesite_encased_shaft",
	"createbedrock:brass_encased_shaft",
	"createbedrock:metal_girder_encased_shaft",
	"createbedrock:clutch",
	"createbedrock:gearshift",
	"createbedrock:sequenced_gearshift",
	"createbedrock:rotation_speed_controller",
	"createbedrock:encased_chain_drive",
	"createbedrock:adjustable_chain_gearshift",
	"createbedrock:cogwheel",
	"createbedrock:large_cogwheel",
	"createbedrock:andesite_encased_cogwheel",
	"createbedrock:brass_encased_cogwheel",
	"createbedrock:andesite_encased_large_cogwheel",
	"createbedrock:brass_encased_large_cogwheel"
]));

export function axisForFacing(value) {
	return FACING_AXIS[typeof value === "string" ? value.toLowerCase() : value];
}

export function axisForStates(states = {}, fallback = "y") {
	const axis = axisForFacing(states["minecraft:facing_direction"])
		?? states["createbedrock:axis"]
		?? fallback;
	return AXES.includes(axis) ? axis : fallback;
}

export function facingValueForAxis(axis, currentFacing) {
	const facing = AXIS_FACING[axis];
	if (!facing)
		throw new TypeError(`Unknown kinetic axis: ${axis}`);
	return typeof currentFacing === "number" ? facing.number : facing.name;
}

export function axisForFace(face) {
	if (typeof face === "number")
		return axisForFacing(face);
	return axisForFacing(String(face ?? "").toLowerCase());
}

/** Mirrors IWrenchable#getRotatedBlockState for RotatedPillarKineticBlock.AXIS. */
export function rotatedPillarAxis(currentAxis, targetedFace) {
	const targetedAxis = axisForFace(targetedFace);
	if (!AXES.includes(currentAxis) || !targetedAxis)
		return undefined;
	if (currentAxis === targetedAxis)
		return currentAxis;
	return AXES.find(axis => axis !== currentAxis && axis !== targetedAxis);
}

export function cogwheelKind(typeId) {
	if (SMALL_COGWHEELS.has(typeId)) return "small";
	if (LARGE_COGWHEELS.has(typeId)) return "large";
	return undefined;
}

/**
 * Mirrors CogWheelBlock#isValidCogwheelPosition. Each neighbor is one of the
 * six cardinal blocks and supplies the axis of its offset from the candidate.
 */
export function isValidCogwheelPosition({ axis, large = false, neighbors = [] } = {}) {
	if (!AXES.includes(axis))
		return false;
	for (const neighbor of neighbors) {
		if (!neighbor || neighbor.directionAxis === axis)
			continue;
		// A shaft aimed into this cog occupies only the center and cannot collide.
		if (neighbor.axis === neighbor.directionAxis)
			continue;
		const kind = cogwheelKind(neighbor.typeId);
		if (kind === "large" || (large && kind === "small"))
			return false;
	}
	return true;
}
