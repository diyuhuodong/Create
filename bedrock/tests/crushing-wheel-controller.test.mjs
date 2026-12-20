import assert from "node:assert/strict";
import test from "node:test";

import { crushingDirection, crushingOutlet, deriveCrushingWheelControllerLocations, resolveCrushingWheelControllerPair } from "../behavior_pack/scripts/processing/crushing-wheel-controller.js";

const controller = { x: 0, y: 64, z: 0 };

test("Crushing Wheel Controller is derived from the one-block gap between wheels", () => {
	assert.deepEqual(deriveCrushingWheelControllerLocations([
		{ axis: "y", location: { x: -1, y: 64, z: 0 } },
		{ axis: "y", location: { x: 1, y: 64, z: 0 } },
		{ axis: "y", location: { x: -1, y: 64, z: 0 } },
		{ axis: "y", location: { x: -1, y: 64, z: 2 } }
	]), [
		{ x: 0, y: 64, z: 0 },
		{ x: -1, y: 64, z: 1 }
	]);
});

test("Crushing Wheel Controller only activates for opposing, counter-rotating wheel pairs", () => {
	const resolved = resolveCrushingWheelControllerPair({
		controller,
		wheels: [
			{ axis: "y", location: { x: -1, y: 64, z: 0 }, speed: 128 },
			{ axis: "y", location: { x: 1, y: 64, z: 0 }, speed: -64 }
		]
	});
	assert.deepEqual(resolved, { active: true, rotationAxis: "y", separationAxis: "x", direction: { x: 0, y: 0, z: -1 }, speed: 128 });
});

test("Java cross product produces all six outlets and reversal swaps intake/output", () => {
	const examples = [
		["x", "z", {x:0,y:-1,z:0}], ["z", "x", {x:0,y:1,z:0}],
		["y", "z", {x:1,y:0,z:0}], ["z", "y", {x:-1,y:0,z:0}],
		["x", "y", {x:0,y:0,z:1}], ["y", "x", {x:0,y:0,z:-1}]
	];
	for(const [axis, separation, expected] of examples){
		assert.deepEqual(crushingDirection(axis, separation, 64), expected);
		const reverse=crushingDirection(axis,separation,-64);
		for(const key of ["x","y","z"])assert.equal(reverse[key], expected[key]===0?0:-expected[key]);
		const outlet=crushingOutlet(controller,expected);
		assert.equal(outlet.location.y,controller.y+.5+expected.y*.55);
		assert.equal(outlet.velocity.y,expected.y>0?.5:0);
	}
});

test("controller cannot be created between mismatched or coaxial wheels", () => {
	for(const axis of ["x","y"]){
		assert.deepEqual(deriveCrushingWheelControllerLocations([
			{axis:"x",location:{x:-1,y:64,z:0}}, {axis,location:{x:1,y:64,z:0}}
		]),[]);
	}
});

test("Crushing Wheel Controller rejects wheels that share rotation direction or an invalid axle", () => {
	assert.deepEqual(resolveCrushingWheelControllerPair({
		controller,
		wheels: [
			{ axis: "y", location: { x: -1, y: 64, z: 0 }, speed: 64 },
			{ axis: "y", location: { x: 1, y: 64, z: 0 }, speed: 64 }
		]
	}), { active: false, speed: 0 });
	assert.deepEqual(resolveCrushingWheelControllerPair({
		controller,
		wheels: [
			{ axis: "x", location: { x: -1, y: 64, z: 0 }, speed: 64 },
			{ axis: "x", location: { x: 1, y: 64, z: 0 }, speed: -64 }
		]
	}), { active: false, speed: 0 });
});
