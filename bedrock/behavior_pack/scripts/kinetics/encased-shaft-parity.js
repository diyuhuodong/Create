export const ENCASED_SHAFT_TYPES = Object.freeze(new Set([
	"createbedrock:andesite_encased_shaft",
	"createbedrock:brass_encased_shaft"
]));

const CASING_TARGETS = Object.freeze({
	"createbedrock:andesite_casing": "createbedrock:andesite_encased_shaft",
	"createbedrock:brass_casing": "createbedrock:brass_encased_shaft"
});

const CASINGS_BY_SHAFT = Object.freeze({
	"createbedrock:andesite_encased_shaft": "createbedrock:andesite_casing",
	"createbedrock:brass_encased_shaft": "createbedrock:brass_casing"
});

export function encasedShaftForApplication(itemTypeId, blockTypeId) {
	return blockTypeId === "createbedrock:shaft" ? CASING_TARGETS[itemTypeId] : undefined;
}

export function casingForEncasedShaft(blockTypeId) {
	return CASINGS_BY_SHAFT[blockTypeId];
}

export function encasedShaftPermutationStates(states = {}) {
	const facing = states["minecraft:facing_direction"];
	if (facing === undefined)
		throw new TypeError("Encased Shaft conversion requires a placement direction");
	return {
		"minecraft:facing_direction": facing,
		"createbedrock:kinetic_visual": 0
	};
}
