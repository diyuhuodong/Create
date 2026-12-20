import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

import {
	axisForFacing,
	axisForStates,
	cogwheelKind,
	facingValueForAxis,
	isValidCogwheelPosition,
	rotatedPillarAxis
} from "../behavior_pack/scripts/kinetics/simple-relay-parity.js";

test("simple relays normalize old numeric and current named facing states", () => {
	assert.equal(axisForFacing(5), "x");
	assert.equal(axisForFacing("up"), "y");
	assert.equal(axisForStates({ "minecraft:facing_direction": "north" }), "z");
	assert.equal(axisForStates({ "createbedrock:axis": "x" }), "x");
	assert.equal(facingValueForAxis("z", 2), 3);
	assert.equal(facingValueForAxis("z", "north"), "south");
});

test("wrench rotation follows Java rotated-pillar clicked-face semantics", () => {
	assert.equal(rotatedPillarAxis("x", "up"), "z");
	assert.equal(rotatedPillarAxis("z", "east"), "y");
	assert.equal(rotatedPillarAxis("y", 2), "x");
	assert.equal(rotatedPillarAxis("x", "east"), "x");
	assert.equal(rotatedPillarAxis("bad", "up"), undefined);
});

test("cogwheel placement collision rules mirror CogWheelBlock", () => {
	const sideSmall = { axis: "y", directionAxis: "x", typeId: "createbedrock:cogwheel" };
	const sideLarge = { axis: "y", directionAxis: "x", typeId: "createbedrock:large_cogwheel" };
	assert.equal(isValidCogwheelPosition({ axis: "y", large: false, neighbors: [sideSmall] }), true);
	assert.equal(isValidCogwheelPosition({ axis: "y", large: true, neighbors: [sideSmall] }), false);
	assert.equal(isValidCogwheelPosition({ axis: "y", large: false, neighbors: [sideLarge] }), false);
	assert.equal(isValidCogwheelPosition({ axis: "y", large: true, neighbors: [sideLarge] }), false);
	assert.equal(isValidCogwheelPosition({ axis: "y", large: true, neighbors: [
		{ ...sideLarge, axis: "x" }
	] }), true, "a neighbor shaft aimed into the candidate does not collide");
	assert.equal(isValidCogwheelPosition({ axis: "y", large: true, neighbors: [
		{ ...sideLarge, directionAxis: "y" }
	] }), true, "neighbors along the shaft axis are ignored");
	assert.equal(cogwheelKind("createbedrock:brass_encased_large_cogwheel"), "large");
});

test("shaft and cogwheel block contracts expose Java-scale bounds and safe placement", async () => {
	const root = resolve(import.meta.dirname, "..");
	const [shaftSource, cogSource, largeSource, runtimeSource, equipmentSource] = await Promise.all([
		readFile(resolve(root, "behavior_pack/blocks/shaft.json"), "utf8"),
		readFile(resolve(root, "behavior_pack/blocks/cogwheel.json"), "utf8"),
		readFile(resolve(root, "behavior_pack/blocks/large_cogwheel.json"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/kinetics/kinetic-runtime.js"), "utf8"),
		readFile(resolve(root, "behavior_pack/scripts/equipment/equipment-runtime.js"), "utf8")
	]);
	const shaft = JSON.parse(shaftSource)["minecraft:block"];
	const cog = JSON.parse(cogSource)["minecraft:block"];
	const large = JSON.parse(largeSource)["minecraft:block"];
	assert.deepEqual(shaft.components["minecraft:collision_box"], { origin: [-3, 0, -3], size: [6, 16, 6] });
	assert.equal(shaft.components["createbedrock:shaft_placement"] instanceof Object, true);
	assert.deepEqual(cog.components["minecraft:collision_box"], { origin: [-6, 0, -6], size: [12, 16, 12] });
	assert.equal(cog.components["createbedrock:small_cogwheel_placement"] instanceof Object, true);
	assert.equal(large.components["createbedrock:large_cogwheel_placement"] instanceof Object, true);
	assert.match(runtimeSource, /kineticWorld\.trackPlacedBlock\(block\)/);
	assert.match(runtimeSource, /function refreshSimpleRelays\(\)/);
	assert.match(equipmentSource, /forgetRemovedKineticBlock\(dimension\.id, location\)/);
	assert.match(equipmentSource, /removeVisualsAt\(dimension, location\)/);
	assert.match(equipmentSource, /getGameMode.*creative/);
});
