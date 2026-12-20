import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { convertCreativeMotorVisual } from "../tools/convert-java-models.mjs";
import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";
import { rotatedCreativeMotorFacing } from "../behavior_pack/scripts/kinetics/creative-motor-configuration.js";

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const names = ["down", "up", "north", "south", "west", "east"];
const normals = [[0,-1,0], [0,1,0], [0,0,-1], [0,0,1], [-1,0,0], [1,0,0]];
const clean = p => p.map(v => Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e9) / 1e9);

function rotate([x,y,z], [rx,ry,rz]) {
	const rad = Math.PI / 180;
	let c = Math.cos(rx*rad), s = Math.sin(rx*rad);
	[y,z] = [c*y-s*z, s*y+c*z];
	c = Math.cos(ry*rad); s = Math.sin(ry*rad);
	[x,z] = [c*x+s*z, -s*x+c*z];
	c = Math.cos(rz*rad); s = Math.sin(rz*rad);
	return [c*x-s*y, s*x+c*y, z];
}

async function fixture() {
	const entity = (await json("../resource_pack/entity/creative_motor_visual.entity.json"))["minecraft:client_entity"].description;
	const animation = (await json("../resource_pack/animations/kinetic-visual.animation.json")).animations["animation.createbedrock.creative_motor_visual"];
	const block = (await json("../behavior_pack/blocks/creative_motor.json"))["minecraft:block"];
	const shaftModel = await json("../../src/main/resources/assets/create/models/block/shaft_half.json");
	const geometry = {};
	for (const orientation of ["horizontal", "vertical"]) {
		const casingModel = await json(`../../src/main/resources/assets/create/models/block/creative_motor/block${orientation === "vertical" ? "_vertical" : ""}.json`);
		geometry[orientation] = convertCreativeMotorVisual({ identifier: "test", orientation, casingModel, shaftModel })["minecraft:geometry"][0];
	}
	return { entity, animation, block, geometry };
}

function visibleTip(fixture, facing) {
	const v = { facing };
	// Evaluate the shipped root expressions, not a second hard-coded facing table.
	for (const line of fixture.entity.scripts.pre_animation.filter(line => /^variable\.root_[xyz] =/.test(line)))
		Function("variable", line)(v);
	const angles = fixture.animation.bones.motor_root.rotation.map(value => typeof value === "number" ? value : v[value.replace("variable.", "")]);
	const geometry = fixture.geometry[facing < 2 ? "vertical" : "horizontal"];
	const root = geometry.bones.find(bone => bone.name === "motor_root");
	const shaft = geometry.bones.find(bone => bone.name.startsWith("motor_shaft")).cubes[0];
	const axis = facing < 2 ? 1 : 2;
	const tip = shaft.origin.map((v,i) => v + shaft.size[i] * (i === axis ? 1 : 0.5) - root.pivot[i]);
	// Bedrock bone X/Y rotations have opposite signs to RH geometry rotations;
	// the yaw-zero entity's model-to-world transform turns the model by 180 Y.
	const local = rotate(tip, [-angles[0], -angles[1], angles[2]]);
	return clean([-local[0]/8, local[1]/8, -local[2]/8]);
}

test("motor visible shaft endpoint and powered neighbor agree in all six facings and wrench rotations", async () => {
	const f = await fixture();
	for (const [facing, name] of names.entries()) {
		const output = visibleTip(f, facing);
		assert.deepEqual(output, normals[facing], `${name}: rendered shaft must point at FACING`);
		for (const face of names) {
			const next = names.indexOf(rotatedCreativeMotorFacing(name, face));
			assert.deepEqual(visibleTip(f, next), normals[next], `${name} wrench ${face}`);
		}
		const world = new KineticWorld(), dimension = { id: "minecraft:overworld" }, location = { x: 0, y: 64, z: 0 };
		world.trackPlacedBlock({ typeId: "createbedrock:creative_motor", dimension, location,
			permutation: { getAllStates: () => ({ "minecraft:facing_direction": name }) } });
		const axis = output[0] ? "x" : output[1] ? "y" : "z";
		for (const sign of [1,-1]) world.trackPlacedBlock({ typeId: "createbedrock:shaft", dimension,
			location: { x: sign*output[0], y: 64+sign*output[1], z: sign*output[2] }, permutation: { getAllStates: () => ({ "createbedrock:axis": axis }) } });
		for (const rpm of [16,-16]) {
			world.setGeneratedSpeed(dimension.id, location, rpm); world.tick();
			assert.equal(Math.abs(world.speedAt(dimension.id, { x: output[0], y: 64+output[1], z: output[2] })), 16);
			assert.equal(world.speedAt(dimension.id, { x: -output[0], y: 64-output[1], z: -output[2] }), 0);
		}
	}
});

test("motor static placement shell and whole-entity visual use the same output direction", async () => {
	const f = await fixture();
	for (const [i, name] of names.entries()) {
		const permutation = f.block.permutations.find(p => p.condition === `query.block_state('minecraft:facing_direction') == '${name}'`);
		const angles = permutation?.components["minecraft:transformation"]?.rotation ?? [0,0,0];
		const output = clean(rotate(i < 2 ? [0,1,0] : [0,0,1], angles));
		assert.deepEqual(output, normals[i], `${name}: static shell`);
		assert.deepEqual(output, visibleTip(f, i), `${name}: shell/visual handover`);
	}
});

test("motor runtime resets saved entity yaw and reuses the whole machine through all facings", async () => {
	const entities = [], ticks = [], dimensionId = "minecraft:overworld";
	let facing = "south", hidden = 0;
	const block = { typeId: "createbedrock:creative_motor", location: { x: 0, y: 64, z: 0 },
		permutation: { getState: () => facing, getAllStates: () => ({ "minecraft:facing_direction": facing, "createbedrock:kinetic_visual": hidden }),
			withState: (_key, value) => value }, setPermutation(value) { hidden = value; } };
	const dimension = { id: dimensionId, getBlock: () => block,
		getEntities: opts => entities.filter(e => !e.removed && e.typeId === opts.type),
		spawnEntity(typeId, location) {
			const props = new Map(), dynamic = new Map();
			const entity = { typeId, location, rotation: { x: 0, y: 180 },
				getProperty: k => props.get(k), setProperty: (k,v) => props.set(k,v),
				getDynamicProperty: k => dynamic.get(k), setDynamicProperty: (k,v) => dynamic.set(k,v),
				setRotation(value) { this.rotation = value; }, remove() { this.removed = true; } };
			entities.push(entity); return entity;
		} };
	block.dimension = dimension;
	const system = { currentTick: 0, run: fn => fn() };
	globalThis.motorOrientationMock = { system, ticks, world: { getDimension: () => dimension,
		afterEvents: { playerPlaceBlock: { subscribe() {} }, playerBreakBlock: { subscribe() {} } } } };
	const stubs = {
		"@minecraft/server": "export const {world,system} = globalThis.motorOrientationMock;",
		"../kernel/index.js": "export const registerTickHandler = fn => globalThis.motorOrientationMock.ticks.push(fn);"
	};
	const hooks = registerHooks({ resolve(spec,context,next) { return spec in stubs ? { url: `motor-orientation:${spec}`, shortCircuit: true } : next(spec,context); },
		load(url,context,next) { const key = url.slice("motor-orientation:".length); return url.startsWith("motor-orientation:") && key in stubs ? { format: "module", source: stubs[key], shortCircuit: true } : next(url,context); } });
	try {
		const runtime = await import("../behavior_pack/scripts/kinetics/kinetic-visual-runtime.js");
		const world = new KineticWorld(); world.trackPlacedBlock(block);
		world.setGeneratedSpeed(dimensionId, block.location, -32); world.tick();
		runtime.registerKineticVisuals(world);
		for (const direction of [...names, 0,1,2,3,4,5]) {
			facing = direction; entities[0].rotation = { x: 45, y: 180 };
			world.trackPlacedBlock(block); world.tick();
			for (let i=0; i<5; i++) { system.currentTick++; ticks[0](); }
			assert.equal(entities.length, 1, "turning must not respawn the casing/shaft separately");
			assert.deepEqual(entities[0].rotation, { x: 0, y: 0 });
			assert.equal(entities[0].getProperty("createbedrock:facing"), typeof direction === "string" ? names.indexOf(direction) : direction);
			assert.equal(entities[0].getProperty("createbedrock:rpm"), -32);
			assert.equal(hidden, 1);
		}
	} finally { hooks.deregister(); delete globalThis.motorOrientationMock; }
});
