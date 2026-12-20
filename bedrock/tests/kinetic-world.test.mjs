import assert from "node:assert/strict";
import test from "node:test";

import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";

function block(typeId, x, y, z) {
	return {
		dimension: { id: "minecraft:overworld" },
		location: { x, y, z },
		typeId
	};
}

function facedBlock(typeId, x, y, z, facingDirection) {
	return {
		...block(typeId, x, y, z),
		permutation: { getAllStates: () => ({ "minecraft:facing_direction": facingDirection }) }
	};
}

function stateBlock(typeId, x, y, z, states) {
	return {
		...block(typeId, x, y, z),
		permutation: { getAllStates: () => states }
	};
}

test("Creative Motor transmits only through its output face with Java world-axis speed signs", () => {
	const names = ["down", "up", "north", "south", "west", "east"];
	const normals = [[0,-1,0], [0,1,0], [0,0,-1], [0,0,1], [-1,0,0], [1,0,0]];
	for (const [index, name] of names.entries()) for (const facing of [index, name]) {
		const world = new KineticWorld();
		const motor = facedBlock("createbedrock:creative_motor", 0, 64, 0, facing);
		const [x,y,z] = normals[index], axis = x ? "x" : y ? "y" : "z";
		const front = stateBlock("createbedrock:shaft", x, 64+y, z, { "createbedrock:axis": axis });
		const back = stateBlock("createbedrock:shaft", -x, 64-y, -z, { "createbedrock:axis": axis });
		for (const block of [motor, front, back]) world.trackPlacedBlock(block);
		for (const rpm of [16, -32, 256]) {
			world.setGeneratedSpeed(motor.dimension.id, motor.location, rpm);
			world.tick();
			assert.equal(world.speedAt(motor.dimension.id, front.location), rpm * (index % 2 ? 1 : -1), name);
			assert.equal(world.speedAt(motor.dimension.id, back.location), 0, name);
			assert.equal(world.generatedSpeedAt(motor.dimension.id, motor.location), rpm);
		}
		const restored = new KineticWorld();
		restored.restore(world.snapshot());
		restored.tick();
		assert.equal(restored.snapshot().nodes.find(n => n.typeId === motor.typeId).facing, index);
		assert.equal(restored.speedAt(motor.dimension.id, front.location), 256 * (index % 2 ? 1 : -1));
		assert.equal(restored.speedAt(motor.dimension.id, back.location), 0);
		world.trackBrokenBlock(motor.dimension.id, motor.location);
		world.tick();
		assert.equal(world.speedAt(motor.dimension.id, front.location), 0);
	}
});

test("Creative Motor reorientation updates output ports while preserving configured RPM", () => {
	const world = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", 0, 64, 0, "south");
	const north = stateBlock("createbedrock:shaft", 0, 64, -1, { "createbedrock:axis": "z" });
	const south = stateBlock("createbedrock:shaft", 0, 64, 1, { "createbedrock:axis": "z" });
	for (const block of [motor, north, south]) world.trackPlacedBlock(block);
	world.setGeneratedSpeed(motor.dimension.id, motor.location, -128);
	world.tick();
	assert.equal(world.speedAt(motor.dimension.id, south.location), -128);
	world.trackPlacedBlock(facedBlock(motor.typeId, 0, 64, 0, "north"));
	world.tick();
	assert.equal(world.generatedSpeedAt(motor.dimension.id, motor.location), -128);
	assert.equal(world.speedAt(motor.dimension.id, north.location), 128);
	assert.equal(world.speedAt(motor.dimension.id, south.location), 0);
});

test("KineticWorld tracks placement, hand-crank activation, and overload", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	world.trackPlacedBlock(block("createbedrock:millstone", 0, 66, 0));

	assert.equal(world.activateHandCrank(crank), true);
	world.tick();

	const [network] = world.latestResolved;
	assert.equal(network.stalled, false);
	assert.equal(network.stressImpact, 8);
	assert.equal(network.nodeStates.at(-1).speed, 16);
});

test("KineticWorld exposes mechanical-pump speed as a static fluid consumer", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const pump = block("createbedrock:mechanical_pump", 0, 65, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(pump);
	world.activateHandCrank(crank, 2);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", pump.location), 16);
	assert.equal(world.latestResolved[0].stressImpact, 4);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", pump.location), 0);
});

test("KineticWorld projects immutable resolved network readings for gauge consumers", () => {
	const world = new KineticWorld();
	const motor = block("createbedrock:creative_motor", 0, 64, 0);
	const gauge = stateBlock("createbedrock:stressometer", 0, 65, 0, { "createbedrock:axis": "y" });
	world.trackPlacedBlock(motor);
	world.trackPlacedBlock(gauge);
	world.setGeneratedSpeed("minecraft:overworld", motor.location, 64);
	world.tick();
	assert.deepEqual(world.networkAt("minecraft:overworld", gauge.location), {
		hasConflict: false,
		overloaded: false,
		speed: 64,
		stressCapacity: 16384,
		stressImpact: 0
	});
	assert.deepEqual(world.networkAt("minecraft:overworld", { x: 4, y: 64, z: 0 }), {
		hasConflict: false,
		overloaded: false,
		speed: 0,
		stressCapacity: 0,
		stressImpact: 0
	});
});

test("KineticWorld recovers a stalled consumer line after its excess load is removed", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	for (let y = 65; y <= 69; y++)
		world.trackPlacedBlock(block("createbedrock:millstone", 0, y, 0));
	world.activateHandCrank(crank, 3);
	world.tick();
	assert.equal(world.latestResolved[0].overloaded, true);
	assert.equal(world.speedAt("minecraft:overworld", { x: 0, y: 65, z: 0 }), 0);

	world.trackBrokenBlock("minecraft:overworld", { x: 0, y: 69, z: 0 });
	world.tick();
	assert.equal(world.latestResolved[0].overloaded, false);
	assert.equal(world.speedAt("minecraft:overworld", { x: 0, y: 65, z: 0 }), 16);
});

test("KineticWorld safely stalls conflicting continuous and hand-crank sources", () => {
	const world = new KineticWorld();
	const wheel = block("createbedrock:water_wheel", 0, 64, 0);
	const crank = block("createbedrock:hand_crank", 0, 65, 0);
	const shaft = block("createbedrock:shaft", 0, 66, 0);
	world.trackPlacedBlock(wheel);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(shaft);
	world.setGeneratedSpeed("minecraft:overworld", wheel.location, 8);
	world.activateHandCrank(crank, 3);
	world.tick();
	assert.equal(world.latestResolved[0].hasConflict, true);
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 0);

	world.setGeneratedSpeed("minecraft:overworld", wheel.location, 0);
	world.tick();
	assert.equal(world.latestResolved[0].hasConflict, false);
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 16);
});

test("KineticWorld propagates and persists generated source speed", () => {
	const world = new KineticWorld();
	const wheel = block("createbedrock:water_wheel", 0, 64, 0);
	const shaft = block("createbedrock:shaft", 0, 65, 0);
	world.trackPlacedBlock(wheel);
	world.trackPlacedBlock(shaft);
	assert.equal(world.setGeneratedSpeed("minecraft:overworld", wheel.location, 8), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 8);

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), 8);
	assert.equal(restored.setGeneratedSpeed("minecraft:overworld", wheel.location, 0), true);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), 0);
});

test("KineticWorld captures and restores one moving kinetic node without replacing its neighbors", () => {
	const world = new KineticWorld();
	const motor = block("createbedrock:creative_motor", 0, 64, 0);
	const shaft = block("createbedrock:shaft", 0, 65, 0);
	world.trackPlacedBlock(motor);
	world.trackPlacedBlock(shaft);
	world.setGeneratedSpeed("minecraft:overworld", motor.location, -96);
	const captured = world.captureNode("minecraft:overworld", motor.location);
	assert.equal(captured?.generatedSpeed, -96);
	world.trackBrokenBlock("minecraft:overworld", motor.location);
	assert.equal(world.captureNode("minecraft:overworld", motor.location), undefined);
	world.restoreCapturedNode(captured);
	assert.equal(world.generatedSpeedAt("minecraft:overworld", motor.location), -96);
	assert.deepEqual(world.getNodesByType("createbedrock:shaft")[0].location, shaft.location);
});

test("KineticWorld transfers a Rotation Speed Controller target through its powered axial input and upper large cog", () => {
	const world = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", -1, 64, 0, "east");
	const controller = facedBlock("createbedrock:rotation_speed_controller", 0, 64, 0, "east");
	const wheel = facedBlock("createbedrock:large_cogwheel", 0, 65, 0, "north");
	const shaft = facedBlock("createbedrock:shaft", 0, 65, 1, "north");
	world.trackPlacedBlock(motor);
	world.trackPlacedBlock(controller);
	world.trackPlacedBlock(wheel);
	world.trackPlacedBlock(shaft);
	assert.equal(world.setGeneratedSpeed("minecraft:overworld", controller.location, -96), false);
	assert.equal(world.setSpeedControllerTarget("minecraft:overworld", controller.location, -96), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), -96);
	assert.equal(world.speedAt("minecraft:overworld", motor.location), 16);

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), -96);
	assert.equal(restored.speedControllerTargetAt("minecraft:overworld", controller.location), -96);
	assert.throws(() => restored.setSpeedControllerTarget("minecraft:overworld", controller.location, 257), /between/);
	assert.equal(restored.setSpeedControllerTarget("minecraft:overworld", controller.location, 0), true);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), 0);
	assert.equal(restored.speedAt("minecraft:overworld", motor.location), 16);
});

test("KineticWorld can regulate in the opposite direction when the upper cog is the powered side", () => {
	const world = new KineticWorld();
	const controller = facedBlock("createbedrock:rotation_speed_controller", 0, 64, 0, "east");
	const inputShaft = facedBlock("createbedrock:shaft", 1, 64, 0, "east");
	const largeCog = facedBlock("createbedrock:large_cogwheel", 0, 65, 0, "north");
	// The shaft must point south toward the cog; the old fixture incorrectly
	// depended on power leaking through the back of a north-facing motor.
	const motor = facedBlock("createbedrock:creative_motor", 0, 65, -1, "south");
	for (const placed of [controller, inputShaft, largeCog, motor])
		world.trackPlacedBlock(placed);
	world.setSpeedControllerTarget("minecraft:overworld", controller.location, -48);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", motor.location), 16);
	assert.equal(world.speedAt("minecraft:overworld", inputShaft.location), -48);
});

test("KineticWorld does not let an unpowered or invalid Rotation Speed Controller create motion", () => {
	const unpowered = new KineticWorld();
	const controller = facedBlock("createbedrock:rotation_speed_controller", 0, 64, 0, "east");
	const wheel = facedBlock("createbedrock:large_cogwheel", 0, 65, 0, "north");
	const shaft = facedBlock("createbedrock:shaft", 0, 65, 1, "north");
	for (const placed of [controller, wheel, shaft])
		unpowered.trackPlacedBlock(placed);
	unpowered.setSpeedControllerTarget("minecraft:overworld", controller.location, 64);
	unpowered.tick();
	assert.equal(unpowered.speedAt("minecraft:overworld", shaft.location), 0);

	const invalidOutput = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", -1, 64, 0, "east");
	const invalidController = facedBlock("createbedrock:rotation_speed_controller", 0, 64, 0, "east");
	const invalidShaft = facedBlock("createbedrock:shaft", 0, 65, 0, "north");
	for (const placed of [motor, invalidController, invalidShaft])
		invalidOutput.trackPlacedBlock(placed);
	invalidOutput.setSpeedControllerTarget("minecraft:overworld", invalidController.location, 64);
	invalidOutput.tick();
	assert.equal(invalidOutput.speedAt("minecraft:overworld", invalidShaft.location), 0);
});

test("KineticWorld hands only spare input stress capacity to Rotation Speed Controller output", () => {
	const world = new KineticWorld();
	const waterWheel = facedBlock("createbedrock:water_wheel", -1, 64, 0, "east");
	const controller = facedBlock("createbedrock:rotation_speed_controller", 0, 64, 0, "east");
	const largeCog = facedBlock("createbedrock:large_cogwheel", 0, 65, 0, "north");
	const shaft = facedBlock("createbedrock:shaft", 0, 65, 1, "north");
	for (const placed of [waterWheel, controller, largeCog, shaft])
		world.trackPlacedBlock(placed);
	for (let z = 2; z <= 10; z++)
		world.trackPlacedBlock(facedBlock("createbedrock:millstone", 0, 65, z, "north"));
	world.setGeneratedSpeed("minecraft:overworld", waterWheel.location, 8);
	world.setSpeedControllerTarget("minecraft:overworld", controller.location, 64);
	world.tick();
	const outputNetwork = world.latestResolved.find(network => network.stressImpact === 72);
	assert.equal(outputNetwork?.stressCapacity, 64);
	assert.equal(outputNetwork?.overloaded, true);
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 0);
});

test("KineticWorld resumes an active hand crank after a restart", () => {
	const source = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const shaft = block("createbedrock:shaft", 0, 65, 0);
	source.trackPlacedBlock(crank);
	source.trackPlacedBlock(shaft);
	source.activateHandCrank(crank, 3);
	source.tick();
	assert.equal(source.speedAt("minecraft:overworld", shaft.location), 16);

	const restored = new KineticWorld();
	restored.restore(source.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), 16);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", shaft.location), 0);
});

test("KineticWorld rejects invalid hand-crank durations without corrupting source state", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	assert.throws(() => world.activateHandCrank(crank, 0), /positive integer/);
	assert.throws(() => world.activateHandCrank(crank, Number.NaN), /positive integer/);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", crank.location), 0);
});

test("KineticWorld marks each hand-crank state transition for persistence", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	assert.equal(world.consumePersistenceDirty(), true);
	assert.equal(world.consumePersistenceDirty(), false);
	world.activateHandCrank(crank, 2);
	assert.equal(world.consumePersistenceDirty(), true);
	world.advanceTick();
	assert.equal(world.consumePersistenceDirty(), true);
	world.advanceTick();
	assert.equal(world.consumePersistenceDirty(), true);
});

test("KineticWorld removes a broken block from the next resolution", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const shaft = block("createbedrock:shaft", 0, 65, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(shaft);
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.trackBrokenBlock("minecraft:overworld", shaft.location), true);
	world.tick();
	assert.equal(world.latestResolved.length, 1);
	assert.deepEqual(world.latestResolved[0].nodeIds, ["minecraft:overworld:0:64:0"]);
});

test("KineticWorld restores valid persisted nodes and ignores malformed entries", () => {
	const world = new KineticWorld();
	world.restore([
		{ dimensionId: "minecraft:overworld", location: { x: 0, y: 65, z: 0 }, typeId: "createbedrock:shaft" },
		{ dimensionId: "minecraft:overworld", location: { x: 0, y: 64, z: 0 }, typeId: "createbedrock:hand_crank" },
		{ dimensionId: "minecraft:overworld", location: { x: "bad", y: 64, z: 0 }, typeId: "createbedrock:shaft" },
		{ dimensionId: "minecraft:overworld", location: { x: 3, y: 64, z: 0 }, typeId: "createbedrock:unknown" }
	]);

	assert.deepEqual(world.snapshot(), {
		beltLinks: [],
		nodes: [
			{ axis: "y", dimensionId: "minecraft:overworld", location: { x: 0, y: 64, z: 0 }, typeId: "createbedrock:hand_crank" },
			{ axis: "y", dimensionId: "minecraft:overworld", location: { x: 0, y: 65, z: 0 }, typeId: "createbedrock:shaft" }
		],
		schemaVersion: 2
	});
});

test("KineticWorld only connects shafts along their rotation axis and meshes side-by-side cogwheels", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:shaft", 1, 64, 0));
	world.trackPlacedBlock(block("createbedrock:cogwheel", 0, 65, 0));
	world.trackPlacedBlock(block("createbedrock:cogwheel", -1, 65, 0));
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", { x: 1, y: 64, z: 0 }), 0);
	assert.equal(world.speedAt("minecraft:overworld", { x: 0, y: 65, z: 0 }), 16);
	assert.equal(world.speedAt("minecraft:overworld", { x: -1, y: 65, z: 0 }), -16);
});

test("KineticWorld derives its rotation axis from Bedrock placement direction", () => {
	const world = new KineticWorld();
	const crank = facedBlock("createbedrock:hand_crank", 0, 64, 0, 4);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(facedBlock("createbedrock:shaft", 1, 64, 0, 5));
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", { x: 1, y: 64, z: 0 }), 16);
	assert.equal(world.snapshot().nodes[0].axis, "x");
});

test("KineticWorld applies the large-to-small cogwheel ratio", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	world.trackPlacedBlock(block("createbedrock:large_cogwheel", 0, 66, 0));
	world.trackPlacedBlock(block("createbedrock:cogwheel", 1, 66, 1));
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", { x: 1, y: 66, z: 1 }), -32);
});

test("KineticWorld rejects cardinal large-cog meshes and supports Java's perpendicular large-cog diagonal", () => {
	const invalid = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	invalid.trackPlacedBlock(crank);
	invalid.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	invalid.trackPlacedBlock(block("createbedrock:large_cogwheel", 0, 66, 0));
	invalid.trackPlacedBlock(block("createbedrock:large_cogwheel", 1, 66, 0));
	invalid.activateHandCrank(crank);
	invalid.tick();
	assert.equal(invalid.speedAt("minecraft:overworld", { x: 1, y: 66, z: 0 }), 0);

	const valid = new KineticWorld();
	const source = block("createbedrock:hand_crank", 0, 64, 0);
	valid.trackPlacedBlock(source);
	valid.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	valid.trackPlacedBlock(block("createbedrock:large_cogwheel", 0, 66, 0));
	valid.trackPlacedBlock(facedBlock("createbedrock:large_cogwheel", 1, 67, 0, "east"));
	valid.activateHandCrank(source);
	valid.tick();
	assert.equal(valid.speedAt("minecraft:overworld", { x: 1, y: 67, z: 0 }), 16);
});

test("KineticWorld gives a horizontal gearbox four Java-sign-correct ports", () => {
	const world = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", -1, 64, 0, "east");
	const gearbox = facedBlock("createbedrock:gearbox", 0, 64, 0, "up");
	const east = stateBlock("createbedrock:shaft", 1, 64, 0, { "createbedrock:axis": "x" });
	const north = stateBlock("createbedrock:shaft", 0, 64, -1, { "createbedrock:axis": "z" });
	const south = stateBlock("createbedrock:shaft", 0, 64, 1, { "createbedrock:axis": "z" });
	const forbidden = stateBlock("createbedrock:shaft", 0, 65, 0, { "createbedrock:axis": "y" });
	for (const current of [motor, gearbox, east, north, south, forbidden]) world.trackPlacedBlock(current);
	world.setGeneratedSpeed(motor.dimension.id, motor.location, 16);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", east.location), -16);
	assert.equal(world.speedAt("minecraft:overworld", north.location), -16);
	assert.equal(world.speedAt("minecraft:overworld", south.location), 16);
	assert.equal(world.speedAt("minecraft:overworld", forbidden.location), 0);
	assert.deepEqual(world.gearboxPortSpeedsAt("minecraft:overworld", gearbox.location), {
		east: -16,
		north: -16,
		south: 16,
		west: 16
	});
});

test("KineticWorld makes the Vertical Gearbox a four-port horizontal-axis variant", () => {
	const world = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", 0, 63, 0, "up");
	const gearbox = stateBlock("createbedrock:vertical_gearbox", 0, 64, 0, { "minecraft:cardinal_direction": "north" });
	const up = stateBlock("createbedrock:shaft", 0, 65, 0, { "createbedrock:axis": "y" });
	const north = stateBlock("createbedrock:shaft", 0, 64, -1, { "createbedrock:axis": "z" });
	const south = stateBlock("createbedrock:shaft", 0, 64, 1, { "createbedrock:axis": "z" });
	const forbidden = stateBlock("createbedrock:shaft", 1, 64, 0, { "createbedrock:axis": "x" });
	for (const current of [motor, gearbox, up, north, south, forbidden]) world.trackPlacedBlock(current);
	world.setGeneratedSpeed(motor.dimension.id, motor.location, 32);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", up.location), -32);
	assert.equal(world.speedAt("minecraft:overworld", north.location), -32);
	assert.equal(world.speedAt("minecraft:overworld", south.location), 32);
	assert.equal(world.speedAt("minecraft:overworld", forbidden.location), 0);
});

test("KineticWorld lets an enabled clutch pass power and a disabled clutch isolate it", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const disabledClutch = stateBlock("createbedrock:clutch", 0, 65, 0, { "createbedrock:enabled": 0 });
	const enabledClutch = stateBlock("createbedrock:clutch", 0, 65, 0, { "createbedrock:enabled": 1 });
	const shaft = block("createbedrock:shaft", 0, 66, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(disabledClutch);
	world.trackPlacedBlock(shaft);
	world.activateHandCrank(crank);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 0);
	assert.deepEqual(world.splitShaftPortSpeedsAt("minecraft:overworld", disabledClutch.location), {
		negative: 16,
		positive: 0
	}, "a powered Java Clutch retains rotation on its source-side half-shaft");

	world.trackPlacedBlock(enabledClutch);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 16);
	assert.deepEqual(world.splitShaftPortSpeedsAt("minecraft:overworld", enabledClutch.location), {
		negative: 16,
		positive: 16
	});
	assert.equal(world.snapshot().nodes.find(node => node.typeId === "createbedrock:clutch").enabled, true);
	assert.equal(world.setClutchEnabled("minecraft:overworld", disabledClutch.location, false), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 0);
	assert.equal(world.setClutchEnabled("minecraft:overworld", disabledClutch.location, false), false);
});

test("KineticWorld transmits across a perpendicular encased chain-drive run", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	world.trackPlacedBlock(stateBlock("createbedrock:encased_chain_drive", 0, 66, 0, { "createbedrock:chain_part": "start", "createbedrock:chain_connection_axis": "z" }));
	world.trackPlacedBlock(stateBlock("createbedrock:encased_chain_drive", 0, 66, 1, { "createbedrock:chain_part": "end", "createbedrock:chain_connection_axis": "z" }));
	const output = block("createbedrock:shaft", 0, 67, 1);
	world.trackPlacedBlock(output);
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", output.location), 16);
});

test("Chain drives propagate only through facing chain ports, including mixed shaft axes", () => {
	const dimension = "minecraft:overworld";
	const world = new KineticWorld();
	const source = facedBlock("createbedrock:creative_motor", 0, 63, 0, "up");
	const first = stateBlock("createbedrock:encased_chain_drive", 0, 64, 0, {
		"minecraft:facing_direction": "up", "createbedrock:chain_part": "start", "createbedrock:chain_connection_axis": "z"
	});
	const second = stateBlock("createbedrock:encased_chain_drive", 0, 64, 1, {
		"minecraft:facing_direction": "east", "createbedrock:chain_part": "end", "createbedrock:chain_connection_axis": "z"
	});
	const output = facedBlock("createbedrock:shaft", 1, 64, 1, "east");
	for (const placed of [source, first, second, output]) world.trackPlacedBlock(placed);
	world.tick();
	assert.equal(world.speedAt(dimension, output.location), 16);
	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt(dimension, output.location), 16);
	restored.trackPlacedBlock(stateBlock(second.typeId, 0, 64, 1, {
		"minecraft:facing_direction": "east", "createbedrock:chain_part": "none", "createbedrock:chain_connection_axis": "y"
	}));
	restored.tick();
	assert.equal(restored.speedAt(dimension, output.location), 0);
});

test("KineticWorld transmits speed across persisted shaft belt links", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const firstShaft = block("createbedrock:shaft", 0, 65, 0);
	const secondShaft = block("createbedrock:shaft", 8, 65, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(firstShaft);
	world.trackPlacedBlock(secondShaft);
	assert.deepEqual(world.connectBelt("minecraft:overworld", firstShaft.location, secondShaft.location), { ok: true });
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", secondShaft.location), 16);
	const snapshot = world.snapshot();
	assert.equal(snapshot.beltLinks.length, 1);

	const restored = new KineticWorld();
	restored.restore(snapshot);
	restored.activateHandCrank(crank);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", secondShaft.location), 16);
});

test("KineticWorld rejects invalid belt geometry and removes links when a pulley breaks", () => {
	const world = new KineticWorld();
	const firstShaft = block("createbedrock:shaft", 0, 64, 0);
	const tooFar = block("createbedrock:shaft", 21, 64, 0);
	const diagonalVertical = block("createbedrock:shaft", 4, 64, 4);
	const valid = block("createbedrock:shaft", 8, 64, 0);
	world.trackPlacedBlock(firstShaft);
	world.trackPlacedBlock(tooFar);
	world.trackPlacedBlock(diagonalVertical);
	world.trackPlacedBlock(valid);

	assert.deepEqual(world.connectBelt("minecraft:overworld", firstShaft.location, tooFar.location), { ok: false, reason: "invalid_path" });
	assert.deepEqual(world.connectBelt("minecraft:overworld", firstShaft.location, diagonalVertical.location), { ok: false, reason: "invalid_path" });
	assert.deepEqual(world.connectBelt("minecraft:overworld", firstShaft.location, valid.location), { ok: true });
	assert.equal(world.trackBrokenBlock("minecraft:overworld", valid.location), true);
	assert.equal(world.snapshot().beltLinks.length, 0);
});

test("KineticWorld diagnostics report indexed nodes per dimension", () => {
	const world = new KineticWorld();
	world.trackPlacedBlock(block("createbedrock:shaft", 0, 64, 0));
	world.trackPlacedBlock({
		...block("createbedrock:cogwheel", 0, 64, 0),
		dimension: { id: "minecraft:nether" }
	});

	assert.deepEqual(world.diagnostics(), {
		beltLinks: 0,
		connections: 0,
		dirtyDimensions: 2,
		nodes: 2,
		nodesByDimension: { "minecraft:overworld": 1, "minecraft:nether": 1 },
		resolvedNetworks: 0
	});
});

test("KineticWorld refreshes cached connections when a placed node changes axis", () => {
	const world = new KineticWorld();
	const crank = facedBlock("createbedrock:hand_crank", 0, 64, 0, 4);
	const shaft = facedBlock("createbedrock:shaft", 1, 64, 0, 5);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(shaft);
	world.activateHandCrank(crank);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 16);
	assert.equal(world.diagnostics().connections, 1);

	world.trackPlacedBlock(facedBlock("createbedrock:shaft", 1, 64, 0, 2));
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", shaft.location), 0);
	assert.equal(world.diagnostics().connections, 0);
});

test("KineticWorld re-resolves only dirty dimensions while retaining other network states", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const overworldShaft = block("createbedrock:shaft", 0, 65, 0);
	const wheel = {
		...block("createbedrock:water_wheel", 0, 64, 0),
		dimension: { id: "minecraft:nether" }
	};
	const netherShaft = {
		...block("createbedrock:shaft", 0, 65, 0),
		dimension: { id: "minecraft:nether" }
	};
	for (const placed of [crank, overworldShaft, wheel, netherShaft])
		world.trackPlacedBlock(placed);
	world.activateHandCrank(crank);
	world.setGeneratedSpeed("minecraft:nether", wheel.location, 8);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", overworldShaft.location), 16);
	assert.equal(world.speedAt("minecraft:nether", netherShaft.location), 8);

	world.setGeneratedSpeed("minecraft:nether", wheel.location, 0);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", overworldShaft.location), 16);
	assert.equal(world.speedAt("minecraft:nether", netherShaft.location), 0);
});

test("KineticWorld can resolve dirty dimensions through budgeted atomic steps", () => {
	const world = new KineticWorld();
	const overworldCrank = block("createbedrock:hand_crank", 0, 64, 0);
	const netherCrank = { ...block("createbedrock:hand_crank", 0, 64, 0), dimension: { id: "minecraft:nether" } };
	world.trackPlacedBlock(overworldCrank);
	world.trackPlacedBlock(netherCrank);

	assert.deepEqual(new Set(world.advanceTick()), new Set(["minecraft:overworld", "minecraft:nether"]));
	assert.equal(world.resolveDirtyDimension("minecraft:overworld"), true);
	assert.equal(world.speedAt("minecraft:overworld", { x: 0, y: 64, z: 0 }), 0);
	assert.equal(world.resolveDirtyDimension("minecraft:nether"), true);
	assert.equal(world.resolveDirtyDimension("minecraft:nether"), false);
});

test("KineticWorld captures and restores only belt links internal to a moving assembly", () => {
	const world = new KineticWorld();
	for (const x of [0, 4, 8])
		world.trackPlacedBlock(block("createbedrock:shaft", x, 64, 0));
	world.connectBelt("minecraft:overworld", { x: 0, y: 64, z: 0 }, { x: 4, y: 64, z: 0 });
	world.connectBelt("minecraft:overworld", { x: 4, y: 64, z: 0 }, { x: 8, y: 64, z: 0 });

	const captured = world.captureInternalBeltLinks("minecraft:overworld", [
		{ x: 0, y: 64, z: 0 },
		{ x: 4, y: 64, z: 0 }
	], { x: 0, y: 64, z: 0 });
	assert.deepEqual(captured, [{
		left: { x: 0, y: 0, z: 0 },
		right: { x: 4, y: 0, z: 0 }
	}]);

	world.trackBrokenBlock("minecraft:overworld", { x: 0, y: 64, z: 0 });
	world.trackBrokenBlock("minecraft:overworld", { x: 4, y: 64, z: 0 });
	world.trackPlacedBlock(block("createbedrock:shaft", 10, 70, 10));
	world.trackPlacedBlock(block("createbedrock:shaft", 14, 70, 10));
	assert.equal(world.restoreInternalBeltLinks("minecraft:overworld", { x: 10, y: 70, z: 10 }, captured), 1);
	assert.equal(world.snapshot().beltLinks.length, 1);
});

test("KineticWorld carries power through the encased shaft and cogwheel variants", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:andesite_encased_shaft", 0, 65, 0));
	world.trackPlacedBlock(stateBlock("createbedrock:brass_encased_cogwheel", 0, 66, 0, {
		"minecraft:facing_direction": "up",
		"createbedrock:bottom_shaft": 1,
		"createbedrock:top_shaft": 0
	}));
	const output = block("createbedrock:andesite_encased_cogwheel", 1, 66, 0);
	world.trackPlacedBlock(output);
	world.activateHandCrank(crank);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", output.location), -16);
});

test("Encased Cogwheel axial transmission requires the matching Java shaft end", () => {
	for (const bottomShaft of [0, 1]) {
		const world = new KineticWorld();
		const crank = block("createbedrock:hand_crank", 0, 64, 0);
		const cog = stateBlock("createbedrock:andesite_encased_cogwheel", 0, 65, 0, {
			"minecraft:facing_direction": "up",
			"createbedrock:bottom_shaft": bottomShaft,
			"createbedrock:top_shaft": 0
		});
		world.trackPlacedBlock(crank);
		world.trackPlacedBlock(cog);
		world.activateHandCrank(crank);
		world.tick();
		assert.equal(world.speedAt("minecraft:overworld", cog.location), bottomShaft ? 16 : 0);
	}
});

test("KineticWorld reverses only the output side of a powered gearshift and persists it", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const gearshift = block("createbedrock:gearshift", 0, 65, 0);
	const output = block("createbedrock:shaft", 0, 66, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(gearshift);
	world.trackPlacedBlock(output);
	world.activateHandCrank(crank, 4);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 16);

	assert.equal(world.setGearshiftReversed("minecraft:overworld", gearshift.location, true), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), -16);
	assert.deepEqual(world.splitShaftPortSpeedsAt("minecraft:overworld", gearshift.location), {
		negative: 16,
		positive: -16
	});

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), -16);
});

test("KineticWorld respects gearshift and chain-gearshift states supplied at placement", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const gearshift = stateBlock("createbedrock:gearshift", 0, 65, 0, { "createbedrock:powered": 1 });
	const output = block("createbedrock:shaft", 0, 66, 0);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(gearshift);
	world.trackPlacedBlock(output);
	world.activateHandCrank(crank, 2);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), -16);

	const chainWorld = new KineticWorld();
	const chainCrank = block("createbedrock:hand_crank", 0, 64, 0);
	const chainGearshift = stateBlock("createbedrock:adjustable_chain_gearshift", 0, 66, 0, { "createbedrock:signal": 15, "createbedrock:chain_part": "start", "createbedrock:chain_connection_axis": "z" });
	const chain = stateBlock("createbedrock:encased_chain_drive", 0, 66, 1, { "createbedrock:chain_part": "end", "createbedrock:chain_connection_axis": "z" });
	const chainOutput = block("createbedrock:shaft", 0, 67, 1);
	chainWorld.trackPlacedBlock(chainCrank);
	chainWorld.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	chainWorld.trackPlacedBlock(chainGearshift);
	chainWorld.trackPlacedBlock(chain);
	chainWorld.trackPlacedBlock(chainOutput);
	chainWorld.activateHandCrank(chainCrank, 2);
	chainWorld.tick();
	assert.equal(chainWorld.speedAt("minecraft:overworld", chainOutput.location), 32);
});

test("KineticWorld applies and persists adjustable chain-gearshift analog speed modifiers", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const gearshift = stateBlock("createbedrock:adjustable_chain_gearshift", 0, 66, 0, { "createbedrock:chain_part": "start", "createbedrock:chain_connection_axis": "z" });
	const chain = stateBlock("createbedrock:encased_chain_drive", 0, 66, 1, { "createbedrock:chain_part": "end", "createbedrock:chain_connection_axis": "z" });
	const output = block("createbedrock:shaft", 0, 67, 1);
	world.trackPlacedBlock(crank);
	world.trackPlacedBlock(block("createbedrock:shaft", 0, 65, 0));
	world.trackPlacedBlock(gearshift);
	world.trackPlacedBlock(chain);
	world.trackPlacedBlock(output);
	world.activateHandCrank(crank, 4);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 16);

	assert.equal(world.setChainGearshiftSignal("minecraft:overworld", gearshift.location, 15), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 32);

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), 32);
});

test("KineticWorld coalesces rapid redstone control updates without duplicating nodes", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const gearshift = block("createbedrock:gearshift", 0, 65, 0);
	const output = block("createbedrock:shaft", 0, 66, 0);
	for (const placed of [crank, gearshift, output])
		world.trackPlacedBlock(placed);
	world.activateHandCrank(crank, 2);
	for (const reversed of [true, false, true, false, true])
		world.setGearshiftReversed("minecraft:overworld", gearshift.location, reversed);
	world.tick();

	assert.equal(world.speedAt("minecraft:overworld", output.location), -16);
	assert.equal(world.snapshot().nodes.length, 3);
	assert.deepEqual(world.latestResolved[0].nodeIds, [
		"minecraft:overworld:0:64:0",
		"minecraft:overworld:0:65:0",
		"minecraft:overworld:0:66:0"
	]);
});

test("KineticWorld exposes configurable motors and large water wheels as durable sources", () => {
	const world = new KineticWorld();
	const motor = block("createbedrock:creative_motor", 0, 64, 0);
	const motorOutput = block("createbedrock:flywheel", 0, 65, 0);
	const largeWheel = block("createbedrock:large_water_wheel", 4, 64, 0);
	const wheelOutput = block("createbedrock:metal_girder_encased_shaft", 4, 65, 0);
	for (const placed of [motor, motorOutput, largeWheel, wheelOutput])
		world.trackPlacedBlock(placed);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", motorOutput.location), 16);
	assert.equal(world.setGeneratedSpeed("minecraft:overworld", motor.location, -128), true);
	assert.throws(() => world.setGeneratedSpeed("minecraft:overworld", motor.location, 257), /between/);
	assert.equal(world.setGeneratedSpeed("minecraft:overworld", largeWheel.location, 4), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", motorOutput.location), -128);
	assert.equal(world.speedAt("minecraft:overworld", wheelOutput.location), 4);

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", motorOutput.location), -128);
	assert.equal(restored.speedAt("minecraft:overworld", wheelOutput.location), 4);
});

test("KineticWorld keeps a powered shaft durable while its external engine source is available", () => {
	const world = new KineticWorld();
	const poweredShaft = block("createbedrock:powered_shaft", 0, 64, 0);
	const output = block("createbedrock:shaft", 0, 65, 0);
	world.trackPlacedBlock(poweredShaft);
	world.trackPlacedBlock(output);
	assert.equal(world.setExternalSource("minecraft:overworld", poweredShaft.location, { capacity: 128, speed: 32 }), true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 32);

	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), 32);
	assert.equal(restored.setExternalSource("minecraft:overworld", poweredShaft.location, { capacity: 0, speed: 0 }), true);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), 0);
});

test("KineticWorld runs a finite sequenced gearshift program after a redstone pulse", () => {
	const world = new KineticWorld();
	const crank = block("createbedrock:hand_crank", 0, 64, 0);
	const gearshift = block("createbedrock:sequenced_gearshift", 0, 65, 0);
	const output = block("createbedrock:shaft", 0, 66, 0);
	for (const placed of [crank, gearshift, output])
		world.trackPlacedBlock(placed);
	world.configureSequencedGearshift("minecraft:overworld", gearshift.location, [
		{ duration: 2, multiplier: 1 },
		{ duration: 2, multiplier: -2 }
	]);
	world.activateHandCrank(crank, 20);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 0);
	world.setSequencedGearshiftPowered("minecraft:overworld", gearshift.location, true);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 16);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), 16);
	world.setSequencedGearshiftPowered("minecraft:overworld", gearshift.location, false);
	world.tick();
	assert.equal(world.speedAt("minecraft:overworld", output.location), -32);
	const restored = new KineticWorld();
	restored.restore(world.snapshot());
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), -32);
	restored.tick();
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), 0);
	restored.setSequencedGearshiftPowered("minecraft:overworld", gearshift.location, true);
	restored.tick();
	assert.equal(restored.speedAt("minecraft:overworld", output.location), 16);

	assert.throws(() => world.configureSequencedGearshift("minecraft:overworld", gearshift.location, []), /one to five/);
});

test("Sequenced Gearshift waits for the next rising edge and uses the actual input end for its ratio", () => {
	const dimension = "minecraft:overworld";
	const world = new KineticWorld();
	const motor = facedBlock("createbedrock:creative_motor", 0, 65, 0, "down");
	const gearshift = facedBlock("createbedrock:sequenced_gearshift", 0, 64, 0, "up");
	const output = facedBlock("createbedrock:shaft", 0, 63, 0, "up");
	for (const placed of [motor, gearshift, output]) world.trackPlacedBlock(placed);
	world.configureSequencedGearshift(dimension, gearshift.location, [
		{ type: "await" }, { type: "angle", value: 10, multiplier: -2 }, { type: "end" }
	]);
	world.tick();
	world.setSequencedGearshiftPowered(dimension, gearshift.location, true);
	world.tick();
	assert.equal(world.sequencedGearshiftStateAt(dimension, gearshift.location).stage, 1);
	assert.equal(world.speedAt(dimension, output.location), 0);
	world.setSequencedGearshiftPowered(dimension, gearshift.location, false);
	world.tick();
	assert.equal(world.sequencedGearshiftStateAt(dimension, gearshift.location).active, true);
	world.setSequencedGearshiftPowered(dimension, gearshift.location, true);
	world.tick();
	assert.equal(world.speedAt(dimension, output.location), 32);
	world.tick();
	world.tick();
	assert.equal(world.speedAt(dimension, output.location), 0);
	assert.equal(world.sequencedGearshiftStateAt(dimension, gearshift.location).active, false);
	world.tick();
	assert.equal(world.speedAt(dimension, output.location), 0);
});
