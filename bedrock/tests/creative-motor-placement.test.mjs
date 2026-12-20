import assert from "node:assert/strict";
import test from "node:test";
import { creativeMotorPlacementFacing, neighborHasMotorShaftPort } from "../behavior_pack/scripts/kinetics/creative-motor-placement.js";
import { CREATIVE_MOTOR_FACINGS as faces, CREATIVE_MOTOR_NORMALS as normals, creativeMotorValueBoxCenter, isCreativeMotorValueBox } from "../behavior_pack/scripts/kinetics/creative-motor-configuration.js";

test("motor placement faces the viewer normally and looks away while sneaking in all six directions", () => {
	for (let i = 0; i < 6; i++) {
		const [x,y,z] = normals[i], viewDirection = { x,y,z };
		assert.equal(creativeMotorPlacementFacing({ viewDirection }), faces[i ^ 1]);
		assert.equal(creativeMotorPlacementFacing({ viewDirection, sneaking: true, shaftNeighbors: [i ^ 1] }), faces[i]);
		assert.equal(creativeMotorPlacementFacing({ viewDirection, shaftNeighbors: [i] }), faces[i]);
	}
	assert.equal(creativeMotorPlacementFacing({ viewDirection: {} }), undefined);
});

test("preferred motor placement accepts opposite ends of one axis but rejects competing axes", () => {
	const viewDirection = { x: 0, y: 0, z: 1 };
	assert.equal(creativeMotorPlacementFacing({ viewDirection, shaftNeighbors: ["west", "east"] }), "east");
	assert.equal(creativeMotorPlacementFacing({ viewDirection, shaftNeighbors: ["up", "east"] }), "north");
});

test("physical shaft ports ignore source power but respect one-sided motors and rear machine ports", () => {
	const block = (name, states) => ({ typeId: `createbedrock:${name}`, permutation: { getAllStates: () => states } });
	for (let i = 0; i < 6; i++) {
		const motor = block("creative_motor", { "minecraft:facing_direction": faces[i] });
		assert(neighborHasMotorShaftPort(motor, i));
		assert(!neighborHasMotorShaftPort(motor, i ^ 1));
		const fan = block("encased_fan", { "minecraft:facing_direction": faces[i] });
		assert(neighborHasMotorShaftPort(fan, i ^ 1));
		assert(!neighborHasMotorShaftPort(fan, i));
	}
	assert(neighborHasMotorShaftPort(block("clutch", { "createbedrock:axis": "x", "createbedrock:enabled": 0 }), "east"));
	assert(!neighborHasMotorShaftPort(block("shaft", { "createbedrock:axis": "x" }), "up"));
	assert(!neighborHasMotorShaftPort(block("andesite_encased_cogwheel", { "createbedrock:axis": "y" }), "up"));
	assert(neighborHasMotorShaftPort(block("andesite_encased_cogwheel", { "createbedrock:axis": "y", "createbedrock:top_shaft": true }), "up"));
	assert(!neighborHasMotorShaftPort(block("unknown", {}), "up"));
});

test("motor value box uses Java's shifted spherical hit target, not a broad square", () => {
	for (let i = 0; i < 6; i++) for (let side = 0; side < 6; side++) {
		const center = creativeMotorValueBoxCenter(faces[i], faces[side]);
		const active = Math.floor(i/2) !== Math.floor(side/2) && (i < 2 || side !== 0);
		assert.equal(Boolean(center), active);
		if (!active) continue;
		assert(isCreativeMotorValueBox({ facingDirection: i, blockFace: side, faceLocation: center }));
		assert(!isCreativeMotorValueBox({ facingDirection: i, blockFace: side, faceLocation: { ...center, x: center.x+.25 } }));
		assert(!isCreativeMotorValueBox({ facingDirection: i, blockFace: side, faceLocation: { ...center, x: NaN } }));
	}
});
