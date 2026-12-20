import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { chainDriveHasPort, chainDriveState, resolvedChainDriveState } from "../behavior_pack/scripts/kinetics/chain-drive-parity.js";
import { convertChainDriveVisual } from "../tools/convert-java-models.mjs";

test("Chain Drive state normalizes Java part and perpendicular connection axes", () => {
	assert.deepEqual(chainDriveState({ "minecraft:facing_direction": "up" }), { axis: "y", connectionAxis: "z", part: "none" });
	assert.deepEqual(chainDriveState({
		"minecraft:facing_direction": "east",
		"createbedrock:chain_connection_axis": "y",
		"createbedrock:chain_part": "middle"
	}), { axis: "x", connectionAxis: "y", part: "middle" });
});

test("Chain Drive adjacency produces Java start, end, and middle sections", () => {
	const neighbor = (positive, offsetAxis = "z") => ({
		axis: "y", connectionAxis: offsetAxis, part: "none", offsetAxis, positive,
		typeId: "createbedrock:encased_chain_drive"
	});
	assert.equal(resolvedChainDriveState({ axis: "y", connectionAxis: "z", neighbors: [neighbor(true)] }).part, "start");
	assert.equal(resolvedChainDriveState({ axis: "y", connectionAxis: "z", neighbors: [neighbor(false)] }).part, "end");
	assert.equal(resolvedChainDriveState({ axis: "y", connectionAxis: "z", neighbors: [neighbor(false), neighbor(true)] }).part, "middle");
	assert.equal(chainDriveHasPort({ connectionAxis: "z", part: "start" }, "z", true), true);
	assert.equal(chainDriveHasPort({ connectionAxis: "z", part: "start" }, "z", false), false);
});

test("an established Chain Drive run keeps its connection axis when a crossing neighbor appears", () => {
	const neighbors = [
		{ axis: "y", connectionAxis: "x", part: "none", offsetAxis: "x", positive: true, typeId: "createbedrock:encased_chain_drive" },
		{ axis: "y", connectionAxis: "z", part: "none", offsetAxis: "z", positive: true, typeId: "createbedrock:encased_chain_drive" }
	];
	assert.deepEqual(resolvedChainDriveState({ axis: "y", connectionAxis: "z", neighbors }), {
		axis: "y", connectionAxis: "z", part: "start"
	});
});

function worldDirection(vector, xRotation, yRotation) {
	const xAngle = -xRotation * Math.PI / 180;
	const yAngle = -yRotation * Math.PI / 180;
	let [x, y, z] = vector;
	[y, z] = [Math.cos(xAngle) * y - Math.sin(xAngle) * z, Math.sin(xAngle) * y + Math.cos(xAngle) * z];
	[x, z] = [Math.cos(yAngle) * x + Math.sin(yAngle) * z, -Math.sin(yAngle) * x + Math.cos(yAngle) * z];
	return [-x, y, -z].map(value => Math.round(value) || 0);
}

test("every chain-drive casing selects its Java shape and opens towards its connected neighbor", async () => {
	const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
	const models = {};
	for (const name of ["single", "end_vertical", "end_horizontal", "middle_vertical", "middle_horizontal"])
		models[name] = await json(`../../src/main/resources/assets/create/models/block/encased_chain_drive/${name}.json`);
	const itemModel = await json("../../src/main/resources/assets/create/models/block/encased_chain_drive/item.json");
	const shaftModel = await json("../../src/main/resources/assets/create/models/block/shaft.json");
	const geometry = convertChainDriveVisual({
		identifier: "geometry.test_visual", casingOffModels: models, casingOnModels: models, itemModel, shaftModel
	}).visual["minecraft:geometry"][0];
	const animation = (await json("../resource_pack/animations/kinetic-visual.animation.json")).animations["animation.createbedrock.chain_drive_visual"];
	for (const name of ["encased_chain_drive", "adjustable_chain_gearshift"]) {
		const client = (await json(`../resource_pack/entity/${name}_visual.entity.json`))["minecraft:client_entity"].description;
		for (const axis of [0, 1, 2]) for (const connection of [0, 1, 2].filter(value => value !== axis))
			for (const part of [0, 1, 2, 3]) for (const powered of [0, 1]) {
				const variable = {};
				const properties = { axis, connection_axis: connection, chain_part: part, powered, rpm: 0, phase: 0 };
				for (const line of client.scripts.pre_animation)
					Function("variable", "query", "math", line)(variable, { property: key => properties[key.split(":")[1]] }, Math);
				const visible = geometry.bones.filter(bone => /_(off|on)$/.test(bone.name)
					&& Function("variable", `return ${animation.bones[bone.name].scale}`)(variable));
				assert.equal(visible.length, 1);
				const variant = part === 0 ? "single" : `${part === 2 ? "middle" : "end"}_${axis === 1 ? "vertical" : "horizontal"}`;
				assert.equal(visible[0].name, `chain_drive_${variant}_${powered ? "on" : "off"}`);
				const shaftAxis = part === 0 ? [0, 0, 1] : axis === 1 ? [0, 1, 0] : [1, 0, 0];
				assert.equal(Math.abs(worldDirection(shaftAxis, variable.casing_x, variable.casing_y)[axis]), 1);
				if (part !== 0) {
					const openSide = [0, 0, axis === 1 ? 1 : -1];
					const projected = worldDirection(openSide, variable.casing_x, variable.casing_y);
					assert.equal(part === 2 ? Math.abs(projected[connection]) : projected[connection], part === 3 ? -1 : 1);
				}
			}
	}
});
