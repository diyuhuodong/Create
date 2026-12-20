import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

import {
	girderEncasedAxisForApplication,
	girderEncasedPermutationStates,
	girderStatesAfterShaftRemoval
} from "../behavior_pack/scripts/kinetics/girder-encased-shaft-parity.js";

const root = resolve(import.meta.dirname, "..");

test("applying a Shaft to a Metal Girder follows Java's perpendicular horizontal-axis rule", () => {
	assert.equal(girderEncasedAxisForApplication({ "createbedrock:girder_shape": "x" }, "east"), "z");
	assert.equal(girderEncasedAxisForApplication({ "createbedrock:girder_shape": "pole" }, "north"), "z");
	assert.equal(girderEncasedAxisForApplication({ "createbedrock:girder_shape": "pole" }, "up"), "x");
	assert.deepEqual(girderEncasedPermutationStates("x", {
		"createbedrock:top_brace": 1,
		"createbedrock:bottom_brace": 0
	}), {
		"minecraft:facing_direction": "east",
		"createbedrock:top_brace": 1,
		"createbedrock:bottom_brace": 0,
		"createbedrock:kinetic_visual": 0
	});
});

test("normal wrenching removes only the Shaft and restores the perpendicular Girder beam", () => {
	assert.deepEqual(girderStatesAfterShaftRemoval({ "minecraft:facing_direction": "south", "createbedrock:top_brace": 1 }), {
		"createbedrock:girder_shape": "x",
		"createbedrock:top_brace": 1,
		"createbedrock:bottom_brace": 0
	});
	assert.deepEqual(girderStatesAfterShaftRemoval({ "minecraft:facing_direction": "east" }), {
		"createbedrock:girder_shape": "z",
		"createbedrock:top_brace": 0,
		"createbedrock:bottom_brace": 0
	});
});

test("Metal Girder Encased Shaft has Java acquisition, wrench, split-loot, and whole-machine visual routes", async () => {
	const [runtime, equipment, blockSource, lootSource] = await Promise.all([
		readFile(resolve(root, "behavior_pack/scripts/kinetics/kinetic-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/equipment/equipment-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/blocks/metal_girder_encased_shaft.json"), "utf8"),
		readFile(resolve(root, "behavior_pack/loot_tables/blocks/metal_girder_encased_shaft.json"), "utf8")
	]);
	assert.match(runtime, /applyShaftToMetalGirder/);
	assert.match(runtime, /wrenchGirderEncasedShaft/);
	assert.match(equipment, /girder_encased_shaft_removal/);
	assert.match(blockSource, /metal_girder_encased_shaft_visual_item/);
	assert.match(blockSource, /createbedrock:top_brace/);
	assert.match(lootSource, /createbedrock:metal_girder/);
	assert.match(lootSource, /createbedrock:shaft/);
});
