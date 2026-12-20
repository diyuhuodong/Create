import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

import {
	ENCASED_SHAFT_TYPES,
	casingForEncasedShaft,
	encasedShaftForApplication,
	encasedShaftPermutationStates
} from "../behavior_pack/scripts/kinetics/encased-shaft-parity.js";

const root = resolve(import.meta.dirname, "..");

test("only Java casing items convert a normal Shaft into the matching hidden variant", () => {
	assert.equal(encasedShaftForApplication("createbedrock:andesite_casing", "createbedrock:shaft"), "createbedrock:andesite_encased_shaft");
	assert.equal(encasedShaftForApplication("createbedrock:brass_casing", "createbedrock:shaft"), "createbedrock:brass_encased_shaft");
	assert.equal(encasedShaftForApplication("createbedrock:andesite_alloy", "createbedrock:shaft"), undefined);
	assert.equal(encasedShaftForApplication("createbedrock:andesite_casing", "createbedrock:cogwheel"), undefined);
	assert.equal(casingForEncasedShaft("createbedrock:andesite_encased_shaft"), "createbedrock:andesite_casing");
	assert.equal(ENCASED_SHAFT_TYPES.size, 2);
});

test("encasing preserves the shaft axis while resetting only the visual-ready state", () => {
	assert.deepEqual(encasedShaftPermutationStates({
		"minecraft:facing_direction": "east",
		"createbedrock:kinetic_visual": 1
	}), {
		"minecraft:facing_direction": "east",
		"createbedrock:kinetic_visual": 0
	});
	assert.throws(() => encasedShaftPermutationStates({}));
});

test("both Encased Shaft blocks use a whole-machine visual and remain hidden from the normal creative catalog", async () => {
	for (const material of ["andesite", "brass"]) {
		const source = await readFile(resolve(root, `behavior_pack/blocks/${material}_encased_shaft.json`), "utf8");
		const block = JSON.parse(source)["minecraft:block"];
		assert.equal(block.description.menu_category.category, "none");
		assert.deepEqual(block.description.properties["createbedrock:kinetic_visual"], [0, 1]);
		assert.equal(block.components["minecraft:geometry"], `geometry.createbedrock.${material}_encased_shaft_visual`);
		assert.equal(block.components["minecraft:item_visual"].geometry.identifier, `geometry.createbedrock.${material}_encased_shaft_visual`);
		assert.equal(block.permutations.some(permutation => permutation.condition === "query.block_state('createbedrock:kinetic_visual') == 1"), true);
	}
});

test("runtime applies casings atomically and routes sneak-wrench removal back to a Shaft", async () => {
	const [kineticSource, equipmentSource] = await Promise.all([
		readFile(resolve(root, "behavior_pack/scripts/kinetics/kinetic-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/equipment/equipment-runtime.js"), "utf8")
	]);
	assert.match(kineticSource, /function applyEncasedShaftCasing/);
	assert.match(kineticSource, /replaceShaftType\(block, targetTypeId, states\)/);
	assert.match(kineticSource, /restoreItem\(\)/);
	assert.match(kineticSource, /replaceShaftType\(block, "createbedrock:shaft"/);
	assert.match(equipmentSource, /createbedrock:encased_shaft_remove_casing/);
	assert.match(equipmentSource, /"createbedrock:shaft", "createbedrock:andesite_encased_shaft", "createbedrock:brass_encased_shaft"/);
});
