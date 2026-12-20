import assert from "node:assert/strict";
import test from "node:test";

import { KINETIC_VISUAL_ENTITY_TYPES, kineticVisualAxis, kineticVisualForBlock, kineticVisualId, kineticVisualPhaseOffset } from "../behavior_pack/scripts/kinetics/kinetic-visual-contract.js";

test("kinetic visual contract maps the first dynamic kinetic blocks to dedicated entities", () => {
	assert.equal(kineticVisualForBlock("createbedrock:creative_motor").hidesBlock, true);
	assert.equal(kineticVisualForBlock("createbedrock:creative_motor").usesFacing, true);
	assert.equal(kineticVisualForBlock("createbedrock:creative_motor").usesPhase, true);
	assert.equal(kineticVisualForBlock("createbedrock:shaft").entityType, "createbedrock:shaft_visual");
	assert.equal(kineticVisualForBlock("createbedrock:andesite_encased_shaft").entityType, "createbedrock:andesite_encased_shaft_visual");
	assert.equal(kineticVisualForBlock("createbedrock:brass_encased_shaft").hidesBlock, true);
	assert.equal(kineticVisualForBlock("createbedrock:metal_girder_encased_shaft").usesGirderBraces, true);
	assert.equal(kineticVisualForBlock("createbedrock:shaft").usesJavaRotationOffset, true);
	assert.equal(kineticVisualForBlock("createbedrock:cogwheel").usesPhase, true);
	assert.equal(kineticVisualForBlock("createbedrock:large_cogwheel").usesPhase, true);
	assert.equal(kineticVisualForBlock("createbedrock:andesite_encased_cogwheel").usesEndShafts, true);
	assert.equal(kineticVisualForBlock("createbedrock:brass_encased_large_cogwheel").entityType, "createbedrock:brass_encased_large_cogwheel_visual");
	assert.equal(kineticVisualForBlock("createbedrock:crushing_wheel").entityType, "createbedrock:crushing_wheel_visual");
	assert.equal(kineticVisualForBlock("createbedrock:crushing_wheel").usesPhase, true);
	assert.equal(kineticVisualForBlock("createbedrock:gearbox").entityType, "createbedrock:gearbox_visual");
	assert.equal(kineticVisualForBlock("createbedrock:gearbox").hidesBlock, true);
	assert.equal(kineticVisualForBlock("createbedrock:vertical_gearbox").hidesBlock, true);
	assert.equal(kineticVisualForBlock("createbedrock:vertical_gearbox").usesGearboxPorts, true);
	assert.equal(kineticVisualForBlock("createbedrock:clutch").usesSplitShaftPorts, true);
	assert.equal(kineticVisualForBlock("createbedrock:gearshift").usesSplitShaftPorts, true);
	assert.equal(kineticVisualForBlock("createbedrock:encased_chain_drive").usesChainDriveState, true);
	assert.equal(kineticVisualForBlock("createbedrock:adjustable_chain_gearshift").usesChainDriveState, true);
	assert.equal(KINETIC_VISUAL_ENTITY_TYPES.length, 19);
	assert.equal(kineticVisualForBlock("minecraft:stone"), undefined);
});

test("kinetic visual phases mirror Create Java coordinate offsets", () => {
	assert.equal(kineticVisualPhaseOffset("createbedrock:shaft", "y", { x: 0, y: 64, z: 0 }), 22.5);
	assert.equal(kineticVisualPhaseOffset("createbedrock:cogwheel", "y", { x: 1, y: 64, z: 0 }), 0);
	assert.equal(kineticVisualPhaseOffset("createbedrock:large_cogwheel", "y", { x: 1, y: 64, z: 0 }), 11.25);
	assert.equal(kineticVisualPhaseOffset("createbedrock:brass_encased_large_cogwheel", "y", { x: 1, y: 64, z: 0 }), 11.25);
	assert.equal(kineticVisualPhaseOffset("createbedrock:cogwheel", "x", { x: 7, y: -3, z: 1 }), 22.5);
	assert.equal(kineticVisualPhaseOffset("createbedrock:cogwheel", "z", { x: -2, y: 1, z: 9 }), 0);
	assert.throws(() => kineticVisualPhaseOffset("createbedrock:shaft", "y", { x: 0.5, y: 0, z: 0 }));
});

test("kinetic visuals encode rotation axes and stable source identities", () => {
	assert.equal(kineticVisualAxis("x"), 0);
	assert.equal(kineticVisualAxis("y"), 1);
	assert.equal(kineticVisualAxis("z"), 2);
	assert.equal(kineticVisualAxis("unknown"), 1);
	assert.equal(kineticVisualId("minecraft:overworld", { x: -4, y: 64, z: 12 }), "minecraft:overworld:-4:64:12");
	assert.throws(() => kineticVisualId("minecraft:overworld", { x: 0.5, y: 64, z: 0 }));
});
