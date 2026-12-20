import { axisForFace, axisForStates, facingValueForAxis } from "./simple-relay-parity.js";

export const METAL_GIRDER_BLOCK = "createbedrock:metal_girder";
export const METAL_GIRDER_ENCASED_SHAFT_BLOCK = "createbedrock:metal_girder_encased_shaft";
export const SHAFT_ITEM = "createbedrock:shaft";

/**
 * Mirrors GirderBlock#useItemOn: an existing X beam always receives a Z shaft;
 * otherwise the clicked north/south face selects Z and every other face selects X.
 */
export function girderEncasedAxisForApplication(states = {}, clickedFace) {
	const shape = states["createbedrock:girder_shape"];
	return shape === "x" || shape === "cross" || axisForFace(clickedFace) === "z" ? "z" : "x";
}

export function girderEncasedPermutationStates(axis, states = {}) {
	if (axis !== "x" && axis !== "z")
		throw new TypeError("Metal Girder Encased Shaft requires a horizontal axis");
	return {
		"minecraft:facing_direction": facingValueForAxis(axis, states["minecraft:facing_direction"]),
		"createbedrock:top_brace": states["createbedrock:top_brace"] ? 1 : 0,
		"createbedrock:bottom_brace": states["createbedrock:bottom_brace"] ? 1 : 0,
		"createbedrock:kinetic_visual": 0
	};
}

/** Mirrors GirderEncasedShaftBlock#getRotatedBlockState. */
export function girderStatesAfterShaftRemoval(states = {}) {
	const axis = axisForStates(states, "z");
	return {
		"createbedrock:girder_shape": axis === "z" ? "x" : "z",
		"createbedrock:top_brace": states["createbedrock:top_brace"] ? 1 : 0,
		"createbedrock:bottom_brace": states["createbedrock:bottom_brace"] ? 1 : 0
	};
}

export function girderEncasedAxis(states = {}) {
	const axis = axisForStates(states, "z");
	return axis === "x" ? "x" : "z";
}
