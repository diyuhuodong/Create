import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

import {
	ENCASED_COGWHEEL_TYPES,
	baseCogwheelForEncased,
	encasedCogwheelForApplication,
	encasedCogwheelPermutationStates,
	encasedCogwheelWrenchChange
} from "../behavior_pack/scripts/kinetics/encased-cogwheel-parity.js";

const root = resolve(import.meta.dirname, "..");

test("Java casing items map normal cogs to all four material and size variants", () => {
	assert.equal(encasedCogwheelForApplication("createbedrock:andesite_casing", "createbedrock:cogwheel"), "createbedrock:andesite_encased_cogwheel");
	assert.equal(encasedCogwheelForApplication("createbedrock:brass_casing", "createbedrock:large_cogwheel"), "createbedrock:brass_encased_large_cogwheel");
	assert.equal(encasedCogwheelForApplication("createbedrock:andesite_casing", "createbedrock:shaft"), undefined);
	assert.equal(baseCogwheelForEncased("createbedrock:andesite_encased_large_cogwheel"), "createbedrock:large_cogwheel");
	assert.equal(ENCASED_COGWHEEL_TYPES.size, 4);
});

test("encasing preserves axis and records independently detected Java shaft ends", () => {
	assert.deepEqual(encasedCogwheelPermutationStates({ "minecraft:facing_direction": 5 }, {
		topShaft: true,
		bottomShaft: false
	}), {
		"minecraft:facing_direction": 5,
		"createbedrock:top_shaft": 1,
		"createbedrock:bottom_shaft": 0,
		"createbedrock:kinetic_visual": 0
	});
});

test("axial wrench clicks toggle one shaft while side clicks rotate with Java shaft swapping", () => {
	const vertical = {
		"minecraft:facing_direction": "up",
		"createbedrock:top_shaft": 0,
		"createbedrock:bottom_shaft": 1
	};
	assert.deepEqual(encasedCogwheelWrenchChange(vertical, "up"), {
		...vertical,
		"createbedrock:top_shaft": 1
	});
	const rotated = encasedCogwheelWrenchChange(vertical, "east");
	assert.equal(rotated["minecraft:facing_direction"], "south");
	assert.equal(rotated["createbedrock:top_shaft"], 1);
	assert.equal(rotated["createbedrock:bottom_shaft"], 0);
});

test("all encased cog blocks are hidden conversion results with visual and shaft state contracts", async () => {
	for (const material of ["andesite", "brass"]) for (const size of ["", "large_"]) {
		const name = `${material}_encased_${size}cogwheel`;
		const block = JSON.parse(await readFile(resolve(root, `behavior_pack/blocks/${name}.json`), "utf8"))["minecraft:block"];
		assert.equal(block.description.menu_category.category, "none");
		assert.deepEqual(block.description.properties["createbedrock:kinetic_visual"], [0, 1]);
		assert.deepEqual(block.description.properties["createbedrock:top_shaft"], [0, 1]);
		assert.deepEqual(block.description.properties["createbedrock:bottom_shaft"], [0, 1]);
		assert.equal(block.components["minecraft:geometry"], `geometry.createbedrock.${name}_visual_item`);
		assert.equal(block.permutations.some(permutation => permutation.condition === "query.block_state('createbedrock:kinetic_visual') == 1"), true);
	}
});

test("runtime wires casing, axial wrench toggles, decasing and end-aware visual properties", async () => {
	const [kineticSource, equipmentSource, visualSource] = await Promise.all([
		readFile(resolve(root, "behavior_pack/scripts/kinetics/kinetic-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/equipment/equipment-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/kinetics/kinetic-visual-runtime.js"), "utf8")
	]);
	assert.match(kineticSource, /function applyEncasedCogwheelCasing/);
	assert.match(kineticSource, /function wrenchEncasedCogwheel/);
	assert.match(kineticSource, /function stripEncasedCogwheel/);
	assert.match(equipmentSource, /encased_cogwheel_remove_casing/);
	assert.match(visualSource, /visual\.usesEndShafts/);
	assert.match(visualSource, /createbedrock:top_shaft/);
});
