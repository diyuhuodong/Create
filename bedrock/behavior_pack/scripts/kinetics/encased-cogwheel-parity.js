import { axisForFace, axisForStates, facingValueForAxis, rotatedPillarAxis } from "./simple-relay-parity.js";

export const ENCASED_COGWHEEL_TYPES = Object.freeze(new Set([
	"createbedrock:andesite_encased_cogwheel",
	"createbedrock:brass_encased_cogwheel",
	"createbedrock:andesite_encased_large_cogwheel",
	"createbedrock:brass_encased_large_cogwheel"
]));

const TARGETS = Object.freeze({
	"createbedrock:andesite_casing": Object.freeze({
		"createbedrock:cogwheel": "createbedrock:andesite_encased_cogwheel",
		"createbedrock:large_cogwheel": "createbedrock:andesite_encased_large_cogwheel"
	}),
	"createbedrock:brass_casing": Object.freeze({
		"createbedrock:cogwheel": "createbedrock:brass_encased_cogwheel",
		"createbedrock:large_cogwheel": "createbedrock:brass_encased_large_cogwheel"
	})
});

const BASES = Object.freeze({
	"createbedrock:andesite_encased_cogwheel": "createbedrock:cogwheel",
	"createbedrock:brass_encased_cogwheel": "createbedrock:cogwheel",
	"createbedrock:andesite_encased_large_cogwheel": "createbedrock:large_cogwheel",
	"createbedrock:brass_encased_large_cogwheel": "createbedrock:large_cogwheel"
});

const POSITIVE_FACES = new Set(["up", "south", "east", 1, 3, 5]);

export function encasedCogwheelForApplication(itemTypeId, blockTypeId) {
	return TARGETS[itemTypeId]?.[blockTypeId];
}

export function baseCogwheelForEncased(blockTypeId) {
	return BASES[blockTypeId];
}

export function encasedCogwheelPermutationStates(states = {}, { topShaft = false, bottomShaft = false } = {}) {
	const facing = states["minecraft:facing_direction"];
	if (facing === undefined)
		throw new TypeError("Encased Cogwheel conversion requires a placement direction");
	return {
		"minecraft:facing_direction": facing,
		"createbedrock:top_shaft": topShaft ? 1 : 0,
		"createbedrock:bottom_shaft": bottomShaft ? 1 : 0,
		"createbedrock:kinetic_visual": 0
	};
}

export function encasedCogwheelWrenchChange(states = {}, clickedFace) {
	const currentAxis = axisForStates(states);
	const clickedAxis = axisForFace(clickedFace);
	if (!clickedAxis)
		return undefined;
	if (clickedAxis === currentAxis) {
		const stateName = POSITIVE_FACES.has(clickedFace) ? "createbedrock:top_shaft" : "createbedrock:bottom_shaft";
		return { ...states, [stateName]: states[stateName] ? 0 : 1 };
	}

	const nextAxis = rotatedPillarAxis(currentAxis, clickedFace);
	if (!nextAxis)
		return undefined;
	const swap = (clickedAxis === "x" && currentAxis === "y")
		|| (clickedAxis === "y" && currentAxis === "z")
		|| (clickedAxis === "z" && currentAxis === "x");
	return {
		...states,
		"minecraft:facing_direction": facingValueForAxis(nextAxis, states["minecraft:facing_direction"]),
		"createbedrock:top_shaft": swap ? states["createbedrock:bottom_shaft"] ?? 0 : states["createbedrock:top_shaft"] ?? 0,
		"createbedrock:bottom_shaft": swap ? states["createbedrock:top_shaft"] ?? 0 : states["createbedrock:bottom_shaft"] ?? 0
	};
}
