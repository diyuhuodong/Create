import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { convertCreativeMotorVisual } from "../tools/convert-java-models.mjs";

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const java = "../../src/main/resources/assets/create/models/";
const models = "../resource_pack/models/entity/";
const closeVector = (actual, expected) => {
	assert.equal(actual.length, expected.length);
	actual.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 1e-9, `${value} != ${expected[i]}`));
};

test("motor hitboxes retain Java's recessed casing bounds when the entity replaces its shell", async () => {
	const source = await readFile(new URL("../../src/main/java/com/simibubi/create/AllShapes.java", import.meta.url), "utf8");
	assert.match(source, /MOTOR_BLOCK = shape\(3, 0, 3, 13, 14, 13\)\.forDirectional\(\)/);
	const block = (await json("../behavior_pack/blocks/creative_motor.json"))["minecraft:block"];
	for (const kind of ["minecraft:collision_box", "minecraft:selection_box"]) {
		assert.deepEqual(block.components[kind], { origin:[-5,3,-8], size:[10,10,14] });
		for (const direction of ["up","down"]) {
			const variant = block.permutations.find(p=>p.condition===`query.block_state('minecraft:facing_direction') == '${direction}'`);
			assert.deepEqual(variant.components[kind], { origin:[-5,0,-5], size:[10,14,10] });
		}
		assert.equal(block.permutations.find(p=>p.condition.includes("kinetic_visual")).components[kind], undefined);
	}
});

test("shipped wrench retains every original Java body and gear cuboid and rotation", async () => {
	const bones = (await json(`${models}wrench.geo.json`))["minecraft:geometry"][0].bones;
	for (const [name, file] of [["wrench", "item"], ["gear", "gear"]]) {
		const source = await json(`${java}item/wrench/${file}.json`);
		const cubes = bones.find(bone => bone.name === name).cubes;
		assert.equal(cubes.length, source.elements.length);
		for (const [i, element] of source.elements.entries()) {
			const cube = cubes[i];
			closeVector(cube.origin, element.from.map((n, axis) => n + [-8,9,-14][axis]));
			closeVector(cube.size, element.to.map((n, axis) => n - element.from[axis]));
			if (element.rotation?.angle) {
				assert.deepEqual(cube.pivot, element.rotation.origin.map((n, axis) => n + [-8,9,-14][axis]));
				assert.deepEqual(cube.rotation, ["x","y","z"].map(axis => axis === element.rotation.axis ? element.rotation.angle : 0));
			}
		}
	}
	assert.deepEqual(bones.find(bone => bone.name === "gear").pivot, [1,16,-6]);
	const attachable = await json("../resource_pack/attachables/wrench.attachable.json");
	assert.equal(attachable["minecraft:attachable"].description.textures.default, "textures/create_java/item/wrench");
});

test("motor visual uses the real Java horizontal and vertical casing and half-shaft bounds", async () => {
	const shaftModel = await json(`${java}block/shaft_half.json`);
	for (const orientation of ["horizontal", "vertical"]) {
		const casingModel = await json(`${java}block/creative_motor/block${orientation === "vertical" ? "_vertical" : ""}.json`);
		const identifier = `geometry.createbedrock.creative_motor_visual_${orientation}`;
		const converted = convertCreativeMotorVisual({ identifier, orientation, casingModel, shaftModel });
		const bones = converted["minecraft:geometry"][0].bones;
		const casing = bones.find(bone => bone.name === "motor_casing");
		assert.equal(casing.cubes.length, casingModel.elements.length);
		for (const [i, e] of casingModel.elements.entries()) {
			assert.deepEqual(casing.cubes[i].origin, [e.from[0]-8, e.from[1], e.from[2]-8]);
			assert.deepEqual(casing.cubes[i].size, e.to.map((v,j) => v-e.from[j]));
		}
		const shaft = bones.find(bone => bone.name.startsWith("motor_shaft")).cubes[0];
		assert.deepEqual(shaft.size, orientation === "horizontal" ? [4,4,8] : [4,8,4]);
		assert.deepEqual(shaft.origin, orientation === "horizontal" ? [-2,6,0] : [-2,8,-2]);
	}
});
