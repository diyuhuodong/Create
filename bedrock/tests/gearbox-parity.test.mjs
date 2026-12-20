import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

import {
	GEARBOX_BLOCK,
	VERTICAL_GEARBOX_BLOCK,
	cardinalForVerticalGearboxAxis,
	gearboxAxisForStates,
	gearboxPortRatio,
	gearboxPortSides,
	rotatedGearboxAxis,
	verticalGearboxAxisForPlacement
} from "../behavior_pack/scripts/kinetics/gearbox-parity.js";
import { convertGearboxVisual } from "../tools/convert-java-models.mjs";
import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";

const root = resolve(import.meta.dirname, "..");
const repositoryRoot = resolve(root, "..");

test("gearbox content has complete Chinese display names", async () => {
	const language = (await readFile(resolve(root, "resource_pack/texts/zh_CN.lang"), "utf8")).split(/\r?\n/);
	assert.ok(language.includes("tile.createbedrock:gearbox.name=十字齿轮箱"));
	assert.ok(language.includes("tile.createbedrock:vertical_gearbox.name=竖直十字齿轮箱"));
	assert.ok(language.includes("entity.createbedrock:gearbox_visual.name=齿轮箱动态半轴"));
});

test("gearbox axes expose exactly the four Java shaft faces", () => {
	assert.equal(gearboxAxisForStates(GEARBOX_BLOCK, { "minecraft:facing_direction": "up" }), "y");
	assert.equal(gearboxAxisForStates(GEARBOX_BLOCK, { "minecraft:facing_direction": "east" }), "x");
	assert.equal(gearboxAxisForStates(VERTICAL_GEARBOX_BLOCK, { "minecraft:cardinal_direction": "north" }), "x");
	assert.equal(gearboxAxisForStates(VERTICAL_GEARBOX_BLOCK, { "minecraft:cardinal_direction": "east" }), "z");
	assert.deepEqual(gearboxPortSides("y"), ["north", "south", "west", "east"]);
	assert.deepEqual(gearboxPortSides("x"), ["down", "up", "north", "south"]);
	assert.deepEqual(gearboxPortSides("z"), ["down", "up", "west", "east"]);
});

test("gearbox internal signs mirror Java RotationPropagator", () => {
	assert.equal(gearboxPortRatio("west", "east"), -1);
	assert.equal(gearboxPortRatio("west", "north"), -1);
	assert.equal(gearboxPortRatio("west", "south"), 1);
	assert.equal(gearboxPortRatio("down", "north"), -1);
	assert.equal(gearboxPortRatio("down", "south"), 1);
});

test("Vertical Gearbox placement and wrench conversion preserve Java axes", () => {
	assert.equal(verticalGearboxAxisForPlacement({ playerDirection: "north" }), "x");
	assert.equal(verticalGearboxAxisForPlacement({ playerDirection: "east" }), "z");
	assert.equal(verticalGearboxAxisForPlacement({ playerDirection: "north", shaftNeighborSides: ["east"] }), "z");
	assert.equal(verticalGearboxAxisForPlacement({ playerDirection: "east", shaftNeighborSides: ["north"] }), "x");
	assert.equal(cardinalForVerticalGearboxAxis("x"), "north");
	assert.equal(cardinalForVerticalGearboxAxis("z"), "east");
	assert.equal(rotatedGearboxAxis(GEARBOX_BLOCK, { "minecraft:facing_direction": "up" }, "north"), "x");
	assert.equal(rotatedGearboxAxis(VERTICAL_GEARBOX_BLOCK, { "minecraft:cardinal_direction": "north" }, "up"), "z");
});

test("gearbox block and inventory models use the Java casing and crossed axles", async () => {
	const [regularSource, verticalSource] = await Promise.all([
		readFile(resolve(root, "behavior_pack/blocks/gearbox.json"), "utf8"),
		readFile(resolve(root, "behavior_pack/blocks/generated/p7_1/vertical_gearbox.json"), "utf8")
	]);
	const regular = JSON.parse(regularSource)["minecraft:block"];
	const vertical = JSON.parse(verticalSource)["minecraft:block"];
	assert.equal(regular.components["minecraft:geometry"], "geometry.createbedrock.gearbox");
	assert.equal(regular.components["minecraft:item_visual"].geometry.identifier, "geometry.createbedrock.gearbox_item");
	assert.ok(regular.components["createbedrock:gearbox_placement"]);
	assert.equal(vertical.components["minecraft:geometry"], "geometry.createbedrock.gearbox");
	assert.equal(vertical.components["minecraft:item_visual"].geometry.identifier, "geometry.createbedrock.vertical_gearbox_item");
	assert.ok(vertical.components["createbedrock:vertical_gearbox_placement"]);
	for (const definition of [regular, vertical]) {
		assert.ok(definition.components["minecraft:material_instances"].andesite_casing);
		assert.ok(definition.components["minecraft:material_instances"].gearbox);
		assert.deepEqual(definition.description.properties["createbedrock:kinetic_visual"], [0, 1]);
		assert.ok(definition.permutations.some(permutation => permutation.condition.includes("createbedrock:kinetic_visual")
			&& permutation.components["minecraft:geometry"] === "geometry.createbedrock.kinetic_visual_anchor"));
	}
});

test("gearbox visual converts the Java casing and SHAFT_HALF into one whole-machine skeleton", async () => {
	const [casingModel, shaftModel] = await Promise.all([
		readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/gearbox/block.json"), "utf8").then(JSON.parse),
		readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/shaft_half.json"), "utf8").then(JSON.parse)
	]);
	const geometries = convertGearboxVisual({ identifierPrefix: "geometry.createbedrock.gearbox_visual", casingModel, shaftModel });
	const casingRotations = { x: [0, 0, 90], y: [0, 0, 0], z: [90, 0, 0] };
	for (const [axis, geometry] of Object.entries(geometries)) {
		const definition = geometry["minecraft:geometry"][0];
		const shaftBones = definition.bones.filter(bone => bone.name.endsWith("_shaft"));
		const orientationBones = definition.bones.filter(bone => bone.name.endsWith("_orientation"));
		const casingOrientation = definition.bones.find(bone => bone.name === "gearbox_casing_orientation");
		const casing = definition.bones.find(bone => bone.name === "gearbox_casing");
		assert.equal(definition.description.identifier, `geometry.createbedrock.gearbox_visual_${axis}`);
		assert.equal(shaftBones.length, 4);
		assert.equal(orientationBones.length, 5);
		assert.deepEqual(casingOrientation.rotation, casingRotations[axis]);
		assert.deepEqual(casing.cubes.map(cube => [cube.origin, cube.size]), [
			[[-8, 0, -8], [16, 2, 16]],
			[[-7.05, 2, -7.05], [14.100000000000001, 12, 14.100000000000001]],
			[[-8, 14, -8], [16, 2, 16]]
		]);
		assert.ok(shaftBones.every(bone => bone.cubes[0].origin[2] === 0 && bone.cubes[0].size[2] === 8));
		assert.ok(!shaftBones.some(bone => bone.name.includes(axis === "x" ? "east" : axis === "y" ? "up" : "south")));
	}
});

test("equipment runtime routes the Create wrench through the gearbox-specific axis conversion", async () => {
	const source = await readFile(resolve(root, "behavior_pack/scripts/equipment/equipment-runtime.js"), "utf8");
	assert.match(source, /\["createbedrock:gearbox", "createbedrock:vertical_gearbox"\]\.includes/);
	assert.match(source, /return rotateGearboxAxis\(block, blockFace\)/);
});

test("all gearbox inputs keep Java output signs, reject closed faces and survive power loss and restore", () => {
	// Independent face table: do not derive expected speeds from gearboxPortRatio.
	const sides=["down","up","north","south","west","east"];
	const normals=[[0,-1,0],[0,1,0],[0,0,-1],[0,0,1],[-1,0,0],[1,0,0]];
	const axes=["y","y","z","z","x","x"];
	const signs=[-1,1,-1,1,-1,1];
	const dimension={id:"minecraft:overworld"}, pos={x:0,y:64,z:0};
	for(const axis of ["x","y","z"]) for(let input=0;input<6;input++) {
		const network=new KineticWorld();
		const locations=normals.map(([x,y,z])=>({x,y:64+y,z}));
		const place=(typeId,location,states)=>network.trackPlacedBlock({typeId,dimension,location,permutation:{getAllStates:()=>states}});
		place(axis==="y"?GEARBOX_BLOCK:VERTICAL_GEARBOX_BLOCK,pos,
			axis==="y"?{"minecraft:facing_direction":"up"}:{"minecraft:cardinal_direction":axis==="x"?"north":"east"});
		place("createbedrock:creative_motor",locations[input],{"minecraft:facing_direction":sides[input^1]});
		for(let output=0;output<6;output++) if(output!==input)
			place("createbedrock:shaft",locations[output],{"createbedrock:axis":axes[output]});
		for(const rpm of [16,-32,256,-256,0]) {
			network.setGeneratedSpeed(dimension.id,locations[input],rpm); network.tick();
			const restored=new KineticWorld(); restored.restore(network.snapshot()); restored.tick();
			for(let output=0;output<6;output++) if(output!==input) {
				const connected=axes[input]!==axis&&axes[output]!==axis;
				const ratio=axes[input]===axes[output]||signs[input]===signs[output]?-1:1;
				const expected=connected&&rpm!==0?rpm*signs[input^1]*ratio:0;
				assert.equal(network.speedAt(dimension.id,locations[output]),expected,`${axis} ${sides[input]} -> ${sides[output]}`);
				assert.equal(restored.speedAt(dimension.id,locations[output]),expected,"restored output");
			}
		}
		network.setGeneratedSpeed(dimension.id,locations[input],32); network.tick();
		network.trackBrokenBlock(dimension.id,locations[input]); network.tick();
		assert(Object.values(network.gearboxPortSpeedsAt(dimension.id,pos)).every(speed=>speed===0));
	}
});
