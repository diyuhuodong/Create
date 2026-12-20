import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { addTankFillLevels, convertBlazeBurnerObj, convertControlledTransmissionVisual, convertCreativeMotorShaftProxy, convertCreativeMotorValueBoard, convertCreativeMotorVisual, creativeMotorValueBoardAnimation, convertCrushingWheelControllerProxy, convertCrushingWheelObj, convertCrushingWheelVisual, convertCubeColumnParent, convertEncasedCogwheelVisual, convertEncasedShaftVisual, convertFullCubeParent, convertGirderEncasedShaftVisual, convertJavaModel, convertKineticComponentVisual } from "../tools/convert-java-models.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

test("convertJavaModel preserves Java cube bounds, rotations, UVs, and materials", () => {
	const geometry = convertJavaModel({
		identifier: "geometry.createbedrock.fixture",
		model: {
			texture_size: [32, 16],
			textures: { side: "create:block/axis" },
			elements: [{
				from: [6, 2, 4],
				to: [10, 6, 12],
				rotation: { axis: "y", angle: 45, origin: [8, 4, 8] },
				faces: {
					north: { texture: "#side", uv: [2, 3, 6, 7], rotation: 90 }
				}
			}]
		}
	});

	const cube = geometry["minecraft:geometry"][0].bones[0].cubes[0];
	assert.deepEqual(cube.origin, [-2, 2, -4]);
	assert.deepEqual(cube.size, [4, 4, 8]);
	assert.deepEqual(cube.pivot, [0, 4, 0]);
	assert.deepEqual(cube.rotation, [0, 45, 0]);
	assert.deepEqual(cube.uv.north, {
		material_instance: "axis",
		uv: [2, 3],
		uv_size: [4, 4],
		uv_rotation: 90
	});
});

test("convertJavaModel uses configured values for unresolved parent texture variables", () => {
	const geometry = convertJavaModel({
		identifier: "geometry.createbedrock.fixture",
		textureOverrides: { side: "create:block/mechanical_bearing_side" },
		model: {
			elements: [{
				from: [0, 0, 0],
				to: [1, 1, 1],
				faces: { north: { texture: "#side", uv: [0, 0, 1, 1] } }
			}]
		}
	});

	assert.equal(geometry["minecraft:geometry"][0].bones[0].cubes[0].uv.north.material_instance, "mechanical_bearing_side");
});

test("cube_all parent conversion emits a named Java-equivalent cube", () => {
	const geometry = convertFullCubeParent({
		identifier: "geometry.createbedrock.rose_quartz_lamp",
		model: {
			parent: "minecraft:block/cube_all",
			textures: { all: "create:block/rose_quartz_lamp" }
		}
	});
	const cube = geometry["minecraft:geometry"][0].bones[0].cubes[0];
	assert.deepEqual(cube.origin, [-8, 0, -8]);
	assert.deepEqual(cube.size, [16, 16, 16]);
	assert.equal(cube.uv.north.material_instance, "all");
	assert.throws(() => convertFullCubeParent({
		identifier: "geometry.createbedrock.invalid",
		model: { parent: "minecraft:block/cube_all", textures: {} }
	}));
});

test("cube_column parent conversion preserves its end and side materials", () => {
	const geometry = convertCubeColumnParent({
		identifier: "geometry.createbedrock.railway_casing",
		model: {
			parent: "minecraft:block/cube_column",
			textures: {
				end: "create:block/railway_casing",
				side: "create:block/railway_casing_side"
			}
		}
	});
	const cube = geometry["minecraft:geometry"][0].bones[0].cubes[0];
	assert.equal(cube.uv.up.material_instance, "end");
	assert.equal(cube.uv.down.material_instance, "end");
	assert.equal(cube.uv.north.material_instance, "side");
});

test("Crushing Wheel conversion rejects dummy OBJ content instead of silently drawing a proxy", () => {
	assert.throws(() => convertCrushingWheelObj({ identifier: "geometry.test", source: "v 0 0 0\nf 1 1 1\nusemtl plates\n" }));
});

test("kinetic component conversion keeps the complete Java mesh in one atlas-backed rotor", () => {
	const geometry = convertKineticComponentVisual({
		identifier: "geometry.createbedrock.kinetic_fixture",
		model: {
			texture_size: [32, 32],
			textures: { axle: "create:block/axis", gear: "create:block/cogwheel" },
			elements: [
				{ from: [6, 0, 6], to: [10, 16, 10], faces: { north: { texture: "#axle", uv: [6, 0, 10, 16] } } },
				{ from: [-1, 6, 6], to: [17, 10, 10], faces: { up: { texture: "#gear", uv: [7, 6, 16, 8] } } }
			]
		}
	});
	const model = geometry["minecraft:geometry"][0];
	assert.equal(model.description.texture_width, 512);
	assert.deepEqual(model.bones.map(bone => bone.name), ["kinetic_visual_root", "kinetic_visual_rotor"]);
	assert.equal(model.bones[1].parent, "kinetic_visual_root");
	assert.equal(model.bones[1].cubes.length, 2);
	assert.deepEqual(model.bones[1].cubes[0].uv.north, { material_instance: "default", uv: [12, 0], uv_size: [8, 32] });
	assert.deepEqual(model.bones[1].cubes[1].uv.up, { material_instance: "default", uv: [103, 6], uv_size: [9, 2] });
});

test("Encased Shaft conversion keeps the Java casing fixed around one complete rotating shaft", () => {
	const geometry = convertEncasedShaftVisual({
		identifier: "geometry.createbedrock.encased_shaft_fixture",
		casingModel: {
			textures: { casing: "create:block/brass_casing" },
			elements: [{
				from: [0, 0, 0], to: [16, 16, 2],
				faces: { north: { texture: "#casing", uv: [0, 0, 16, 16] } }
			}]
		},
		shaftModel: {
			textures: { axis: "create:block/axis" },
			elements: [{
				from: [6, 0, 6], to: [10, 16, 10],
				faces: { north: { texture: "#axis", uv: [6, 0, 10, 16] } }
			}]
		}
	});
	const model = geometry["minecraft:geometry"][0];
	assert.equal(model.description.texture_width, 512);
	assert.deepEqual(model.bones.map(bone => bone.name), ["kinetic_visual_root", "encased_shaft_casing", "kinetic_visual_rotor"]);
	assert.equal(model.bones[1].parent, "kinetic_visual_root");
	assert.equal(model.bones[2].parent, "kinetic_visual_root");
	assert.equal(model.bones[1].cubes[0].uv.north.uv[0], 224, "brass casing occupies its own atlas tile");
	assert.equal(model.bones[2].cubes[0].uv.north.uv[0], 12, "shaft retains the Java axis UV");
});

test("Encased Cogwheel conversion keeps four fixed casing states around one rotating cog and two optional shafts", () => {
	const cube = texture => ({
		from: [6, 6, 6], to: [10, 10, 10],
		faces: { north: { texture, uv: [0, 0, 4, 4] } }
	});
	const casing = { textures: { casing: "create:block/andesite_casing" }, elements: [cube("#casing")] };
	const converted = convertEncasedCogwheelVisual({
		identifier: "geometry.createbedrock.encased_cog_fixture",
		casingModels: { none: casing, top: casing, bottom: casing, top_bottom: casing },
		cogModel: { textures: { cog: "create:block/cogwheel" }, elements: [cube("#cog")] },
		shaftModel: { textures: { axis: "create:block/axis" }, elements: [cube("#axis")] },
		itemModel: { textures: { cog: "create:block/cogwheel" }, elements: [cube("#cog")] }
	});
	const visual = converted.visual["minecraft:geometry"][0];
	assert.equal(visual.description.texture_width, 512);
	assert.deepEqual(visual.bones.slice(0, 6).map(bone => bone.name), [
		"kinetic_visual_root",
		"encased_cogwheel_casing_none",
		"encased_cogwheel_casing_top",
		"encased_cogwheel_casing_bottom",
		"encased_cogwheel_casing_top_bottom",
		"kinetic_visual_rotor"
	]);
	assert.equal(visual.bones.find(bone => bone.name === "encased_cogwheel_top_shaft").parent, "encased_cogwheel_top_orientation");
	assert.equal(converted.item["minecraft:geometry"][0].description.identifier, "geometry.createbedrock.encased_cog_fixture_item");
});

test("Metal Girder Encased Shaft conversion keeps one fixed Java beam around one rotating shaft", () => {
	const cube = texture => ({
		from: [4, 4, 4], to: [12, 12, 12],
		faces: { north: { texture, uv: [0, 0, 8, 8] } }
	});
	const girder = { textures: { girder: "create:block/girder" }, elements: [cube("#girder")] };
	const shaft = { textures: { axis: "create:block/axis" }, elements: [cube("#axis")] };
	const converted = convertGirderEncasedShaftVisual({
		identifier: "geometry.createbedrock.girder_fixture",
		casingModel: girder,
		topModel: girder,
		bottomModel: girder,
		shaftModel: shaft
	});
	const visual = converted.visual["minecraft:geometry"][0];
	assert.equal(visual.description.texture_width, 512);
	assert.deepEqual(visual.bones.map(bone => bone.name), [
		"girder_visual_root", "girder_visual_casing", "girder_visual_top_brace",
		"girder_visual_bottom_brace", "girder_visual_shaft_orientation", "kinetic_visual_rotor"
	]);
	assert.deepEqual(visual.bones[4].rotation, [90, 0, 0]);
	assert.equal(visual.bones[5].parent, "girder_visual_shaft_orientation");
	assert.equal(converted.item["minecraft:geometry"][0].description.identifier, "geometry.createbedrock.girder_fixture_item");
});

test("controlled transmission conversion keeps two Java casing states and six independently selectable half-shafts", () => {
	const element = texture => ({
		from: [6, 6, 8], to: [10, 10, 16],
		faces: { south: { texture, uv: [6, 6, 10, 10] } }
	});
	const converted = convertControlledTransmissionVisual({
		identifier: "geometry.createbedrock.clutch_visual",
		casingOffModel: { textures: { casing: "create:block/clutch_off" }, elements: [element("#casing")] },
		casingOnModel: { textures: { casing: "create:block/clutch_on" }, elements: [element("#casing")] },
		itemModel: { textures: { casing: "create:block/clutch_off" }, elements: [element("#casing")] },
		shaftModel: { textures: { axis: "create:block/axis_top" }, elements: [element("#axis")] }
	});
	const visual = converted.visual["minecraft:geometry"][0];
	assert.equal(visual.description.texture_width, 672);
	assert.equal(visual.bones.find(bone => bone.name === "controlled_transmission_casing_off").cubes[0].uv.south.uv[0], 128 + 12);
	for (const side of ["down", "up", "north", "south", "west", "east"])
		assert.equal(visual.bones.find(bone => bone.name === `controlled_transmission_${side}_shaft`).parent, `controlled_transmission_${side}_orientation`);
	assert.equal(converted.item["minecraft:geometry"][0].description.identifier, "geometry.createbedrock.clutch_item");
});

test("Crushing Wheel Controller retains Java's invisible internal render contract", () => {
	const geometry = convertCrushingWheelControllerProxy("geometry.createbedrock.crushing_wheel_controller");
	const [anchor] = geometry["minecraft:geometry"][0].bones[0].cubes;
	assert.deepEqual(anchor.size, [.02, .02, .02], "non-empty subpixel anchor avoids Bedrock's empty bounds error");
});

test("Crushing Wheel production conversion retains one assembly, original UVs and both wheel faces", async () => {
	const source = await readFile(resolve(projectRoot, "src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"), "utf8");
	const visual = convertCrushingWheelVisual({ identifier: "geometry.test", source })["minecraft:geometry"][0];
	assert.deepEqual(visual.bones.map(b => b.name), ["crushing_wheel_orientation", "crushing_wheel"]);
	assert.equal(visual.description.texture_width, 2560);
	const cubes = visual.bones[1].cubes;
	assert.equal(cubes.length, 45, "two continuous caps replace hundreds of narrow strips");
	assert(cubes.every(c => c.size.every(n => n > 0)), "no zero-thickness carriers");
	const plateFaces = cubes.filter(c => Object.values(c.uv).every(f => Math.min(f.uv[0], f.uv[0] + f.uv_size[0]) >= 0 && Math.max(f.uv[0], f.uv[0] + f.uv_size[0]) <= 512));
	assert.equal(plateFaces.length, 32, "original outer tooth walls are retained without the 0.016px ribbons");
	assert(plateFaces.every(c => Object.keys(c.uv).length === 1), "one outward face, no coincident north/south pair");
	const inserts = cubes.filter(c => c.uv.up?.uv[0] >= 512 && c.uv.up?.uv[0] < 1024);
	assert.equal(inserts.length, 1);
	assert.deepEqual(inserts[0].uv.down, { material_instance: "default", uv: [512, 512], uv_size: [512, -256] });
	assert.equal(Object.keys(inserts[0].uv).length, 2, "alpha-cutout cap must not draw a square outer wall");
	assert.equal(JSON.stringify(visual).includes("poly_mesh"), false);
});

test("Creative Motor keeps its casing static and converts Java's protruding front shaft exactly", () => {
	const geometry = convertCreativeMotorShaftProxy({
		identifier: "geometry.createbedrock.creative_motor_shaft",
		model: {
			textures: { "0": "create:block/axis", "1": "create:block/axis_top" },
			elements: [{
				name: "Axis",
				from: [6, 6, 8],
				to: [10, 10, 16],
				faces: {
					north: { texture: "#1", uv: [6, 6, 10, 10], rotation: 180 },
					south: { texture: "#1", uv: [6, 6, 10, 10] },
					east: { texture: "#0", uv: [6, 0, 10, 8], rotation: 270 },
					west: { texture: "#0", uv: [6, 0, 10, 8], rotation: 90 },
					up: { texture: "#0", uv: [6, 0, 10, 8], rotation: 180 },
					down: { texture: "#0", uv: [6, 0, 10, 8] }
				}
			}]
		}
	});
	const bones = geometry["minecraft:geometry"][0].bones;
	assert.equal(bones[0].name, "motor_orientation");
	assert.equal(bones[1].name, "motor_shaft");
	assert.equal(bones[1].parent, "motor_orientation");
	assert.deepEqual(bones[1].cubes[0].origin, [-2, 6, 0]);
	assert.deepEqual(bones[1].cubes[0].size, [4, 4, 8]);
	assert.equal(bones[1].cubes[0].uv.south.material_instance, "axis_top");
	assert.equal(bones[1].cubes[0].rotation, undefined);
});

test("Creative Motor visual is one complete machine skeleton with a static casing and rotating shaft", () => {
	const geometry = convertCreativeMotorVisual({
		identifier: "geometry.createbedrock.creative_motor_visual_horizontal",
		orientation: "horizontal",
		casingModel: {
			textures: { casing: "create:block/creative_casing", panel: "create:block/flap_display_front" },
			elements: [{
				from: [0, 0, 0], to: [16, 16, 16],
				faces: { north: { texture: "#casing", uv: [0, 0, 16, 16] }, south: { texture: "#panel", uv: [0, 0, 16, 16] } }
			}]
		},
		shaftModel: {
			textures: { side: "create:block/axis", cap: "create:block/axis_top" },
			elements: [{
				name: "Axis", from: [6, 6, 8], to: [10, 10, 16],
				faces: {
					east: { texture: "#side", uv: [6, 0, 10, 8] },
					south: { texture: "#cap", uv: [6, 6, 10, 10] }
				}
			}]
		}
	});
	const bones = geometry["minecraft:geometry"][0].bones;
	assert.equal(geometry["minecraft:geometry"][0].description.texture_width, 80);
	assert.deepEqual(bones.map(bone => bone.name), ["motor_root", "motor_casing", "motor_shaft_horizontal"]);
	assert.equal(bones[1].parent, "motor_root");
	assert.equal(bones[2].parent, "motor_root");
	assert.deepEqual(bones[1].cubes[0].uv.north, { material_instance: "default", uv: [32, 0], uv_size: [16, 16] });
	assert.deepEqual(bones[1].cubes[0].uv.south, { material_instance: "default", uv: [64, 0], uv_size: [16, 16] });
	assert.deepEqual(bones[2].cubes[0].origin, [-2, 6, 0]);
	assert.deepEqual(bones[2].cubes[0].size, [4, 4, 8]);
	assert.equal(bones[2].cubes[0].uv.south.material_instance, "default");
	assert.throws(() => convertCreativeMotorVisual({ identifier: "invalid", casingModel: {}, orientation: "diagonal", shaftModel: {} }));
});

test("Creative Motor value board is a compact face-attached 3D number", () => {
	const geometry = convertCreativeMotorValueBoard("geometry.createbedrock.creative_motor_value_board");
	const bones = geometry["minecraft:geometry"][0].bones;
	assert.equal(geometry["minecraft:geometry"][0].description.texture_width, 2);
	assert.equal(bones[0].name, "board_root");
	assert.equal(bones.some(bone => bone.name === "board_outline"), true);
	assert.equal(bones.find(bone => bone.name === "board_outline").cubes.length, 4);
	assert.equal(bones.some(bone => bone.name === "board_backplate"), false);
	assert.equal(bones.some(bone => bone.name === "board_hundreds_2"), true);
	assert.equal(bones.some(bone => bone.name === "board_tens_5"), true);
	assert.equal(bones.some(bone => bone.name === "board_ones_6"), true);
	assert.equal(bones.some(bone => bone.name === "board_forward"), false);
	assert.equal(bones.some(bone => bone.name === "board_reverse"), false);
	const animation = creativeMotorValueBoardAnimation().animations["animation.createbedrock.creative_motor_value_board"];
	assert.match(animation.bones.board_root.rotation[0], /createbedrock:face/);
	assert.deepEqual(animation.bones.board_root.scale, [0.45, 0.45, 0.45]);
	assert.match(animation.bones.board_ones_6.scale[0], /digit_ones/);
});

test("Blaze Burner OBJ conversion retains a state-swappable brazier, blaze, and flame silhouette", () => {
	const geometry = convertBlazeBurnerObj({
		identifier: "geometry.createbedrock.blaze_burner",
		source: "v 0 0 0\nv 1 0 0\nf 1 2 1\nusemtl m_1\n"
	});
	const cubes = geometry["minecraft:geometry"][0].bones[0].cubes;
	assert.equal(cubes.some(cube => cube.uv.north.material_instance === "blaze_heater_brazier"), true);
	assert.equal(cubes.some(cube => cube.uv.north.material_instance === "blaze_face"), true);
	assert.equal(cubes.some(cube => cube.uv.north.material_instance === "blaze_flame"), true);
	assert.equal(JSON.stringify(geometry).includes("poly_mesh"), false);
});

test("Fluid Tank fill variants retain source cubes and append a fluid material cube", () => {
	const base = convertJavaModel({
		identifier: "geometry.createbedrock.fluid_tank",
		model: {
			elements: [{ from: [0, 0, 0], to: [16, 16, 16], faces: { north: { texture: "create:block/fluid_tank", uv: [0, 0, 16, 16] } } }]
		}
	});
	const variants = addTankFillLevels(base, "fluid_tank");
	assert.equal(variants.length, 4);
	const fourth = variants[3]["minecraft:geometry"][0];
	assert.equal(fourth.description.identifier, "geometry.createbedrock.fluid_tank_level_4");
	assert.equal(fourth.bones[0].cubes.at(-1).uv.up.material_instance, "fluid_fill");
});
