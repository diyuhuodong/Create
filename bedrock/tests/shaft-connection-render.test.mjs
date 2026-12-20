import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import test from "node:test";
import { convertCreativeMotorVisual, convertKineticComponentVisual } from "../tools/convert-java-models.mjs";
import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const names = ["down", "up", "north", "south", "west", "east"];
const normals = [[0,-1,0], [0,1,0], [0,0,-1], [0,0,1], [-1,0,0], [1,0,0]];
const key = p => `${p.x}:${p.y}:${p.z}`;
const plus = (p, n, step) => ({ x: p.x+n[0]*step, y: p.y+n[1]*step, z: p.z+n[2]*step });
function rotate([x,y,z], [rx,ry,rz]) {
	const rad = Math.PI / 180;
	let c = Math.cos(rx*rad), s = Math.sin(rx*rad);
	[y,z] = [c*y-s*z, s*y+c*z];
	c = Math.cos(ry*rad); s = Math.sin(ry*rad);
	[x,z] = [c*x+s*z, -s*x+c*z];
	c = Math.cos(rz*rad); s = Math.sin(rz*rad);
	return [c*x-s*y, s*x+c*y, z];
}
function around(point, pivot, rotation, bedrock = true) {
	const angles = bedrock ? [-rotation[0], -rotation[1], rotation[2]] : rotation;
	return rotate(point.map((v,i) => v-pivot[i]), angles).map((v,i) => v+pivot[i]);
}
function squareMatches(actual, expected, label) {
	assert.equal(actual.length, 4, label);
	for (const p of actual) assert.ok(expected.some(q => p.every((v,i) => Math.abs(v-q[i]) < 1e-7)),
		`${label}: unmatched corner ${JSON.stringify(p)} vs ${JSON.stringify(expected)}`);
}

test("Java motor and separately placed shafts have coincident rotating end faces in all six directions", async () => {
	const half = await json("../../src/main/resources/assets/create/models/block/shaft_half.json");
	const full = await json("../../src/main/resources/assets/create/models/block/shaft.json");
	const shaftGeometry = convertKineticComponentVisual({ identifier: "test", model: full })["minecraft:geometry"][0];
	const motorGeometry = {};
	for (const orientation of ["horizontal", "vertical"]) motorGeometry[orientation] = convertCreativeMotorVisual({
		identifier: "test", orientation, shaftModel: half,
		casingModel: await json(`../../src/main/resources/assets/create/models/block/creative_motor/block${orientation === "vertical" ? "_vertical" : ""}.json`)
	})["minecraft:geometry"][0];
	const clients = {};
	for (const type of ["shaft", "creative_motor"]) clients[type] = (await json(`../resource_pack/entity/${type}_visual.entity.json`))["minecraft:client_entity"].description;
	const animations = (await json("../resource_pack/animations/kinetic-visual.animation.json")).animations;
	const entities = [], blocks = new Map(), ticks = [];
	const dimension = { id: "minecraft:overworld", getBlock: p => blocks.get(key(p)),
		getEntities: opts => entities.filter(e => !e.removed && e.typeId === opts.type && (!opts.location ||
			Math.hypot(e.location.x-opts.location.x,e.location.y-opts.location.y,e.location.z-opts.location.z) <= opts.maxDistance)),
		spawnEntity(typeId, location) {
			const properties = new Map([["createbedrock:phase", 173]]), dynamic = new Map();
			const e = { typeId, location, rotation: { x: 0, y: 180 }, properties,
				getProperty: k => properties.get(k), setProperty: (k,v) => properties.set(k,v),
				getDynamicProperty: k => dynamic.get(k), setDynamicProperty: (k,v) => dynamic.set(k,v),
				setRotation(r) { this.rotation=r; }, remove() { this.removed=true; } };
			entities.push(e); return e;
		} };
	const system = { currentTick: 731, run: fn => fn() };
	globalThis.shaftConnectionMock = { system, ticks, world: { getDimension: () => dimension,
		afterEvents: { playerPlaceBlock: { subscribe() {} }, playerBreakBlock: { subscribe() {} } } } };
	const stubs = { "@minecraft/server": "export const {world,system} = globalThis.shaftConnectionMock;",
		"../kernel/index.js": "export const registerTickHandler = fn => globalThis.shaftConnectionMock.ticks.push(fn);" };
	const hooks = registerHooks({ resolve(s,c,next) { return s in stubs ? {url:`shaft-join:${s}`,shortCircuit:true}:next(s,c); },
		load(url,c,next) { return url.startsWith("shaft-join:") ? {format:"module",source:stubs[url.slice(11)],shortCircuit:true}:next(url,c); } });
	const network = new KineticWorld();
	function place(type, location, facing) {
		let states = { "minecraft:facing_direction": facing, "createbedrock:kinetic_visual": 0 };
		const permutation = () => ({ getAllStates: () => states, getState: k => states[k], withState: (k,v) => ({...states,[k]:v}) });
		const b = { typeId: `createbedrock:${type}`, dimension, location, get permutation() { return permutation(); },
			setPermutation(s) { states=s; } };
		blocks.set(key(location), b); network.trackPlacedBlock(b); network.tick(); return b;
	}
	const step = count => { for (let i=0;i<count;i++) { system.currentTick++; for (const tick of ticks) tick(); } };
	function renderedFace(entity, type, facing, normal, far, time) {
		const client = clients[type];
		const variable = { rotation_angle: 177, last_server_phase: 0 };
		const query = { property: k => entity.getProperty(k), time_stamp: Math.floor(time), frame_alpha: time%1, delta_time: 1/60 };
		const math = { mod: (a,b) => a%b, abs: Math.abs };
		for (const line of client.scripts.pre_animation) Function("variable","query","math",line)(variable,query,math);
		const geometry = type === "shaft" ? shaftGeometry : motorGeometry[facing<2?"vertical":"horizontal"];
		const animation = animations[type === "shaft" ? "animation.createbedrock.kinetic_visual_rotation" : "animation.createbedrock.creative_motor_visual"];
		const bone = geometry.bones.find(b => type === "shaft" ? b.name === "kinetic_visual_rotor" : b.name.startsWith("motor_shaft"));
		const cube = bone.cubes[0], vertices = [];
		for (let bits=0;bits<8;bits++) {
			let point=cube.origin.map((v,i)=>v+((bits>>i)&1)*cube.size[i]);
			for (let b=bone;b;b=geometry.bones.find(candidate=>candidate.name===b.parent)) {
				const rotation=(animation.bones[b.name]?.rotation??[0,0,0]).map(v=>typeof v==="number"?v:Function("variable",`return ${v}`)(variable));
				point=around(point,b.pivot,rotation);
			}
			point=around(point,[0,8,0],[0,entity.rotation.y,0]);
			vertices.push([-point[0]/16+entity.location.x,point[1]/16+entity.location.y,-point[2]/16+entity.location.z]);
		}
		const dot=p=>p.reduce((sum,v,i)=>sum+v*normal[i],0), limit=(far?Math.max:Math.min)(...vertices.map(dot));
		return vertices.filter(p=>Math.abs(dot(p)-limit)<1e-7);
	}
	try {
		const runtime=await import("../behavior_pack/scripts/kinetics/kinetic-visual-runtime.js");
		runtime.registerKineticVisuals(network);
		for (const parity of [0,1]) for (const [facing,normal] of normals.entries()) {
			const axis=normal[0]?0:normal[1]?1:2;
			const position={x:facing*8+parity*80,y:70,z:2};
			position[axis===0?"y":"x"]+=parity;
			const motor=place("creative_motor",position,names[facing]); step(35);
			const first=place("shaft",plus(position,normal,1),names[facing]); step(65);
			const second=place("shaft",plus(position,normal,2),names[facing]); step(10);
			const entityAt=b=>entities.find(e=>!e.removed&&e.getDynamicProperty("createbedrock:kinetic_visual_id")===`${dimension.id}:${key(b.location)}`);
			for (const speed of [16,-32,0,1,256,-256]) {
				network.setGeneratedSpeed(dimension.id,position,speed);network.tick();step(5);
				for (const time of [system.currentTick+.25,system.currentTick+3.75,12345.5]) {
					const motorFace=renderedFace(entityAt(motor),"creative_motor",facing,normal,true,time);
					const firstFace=renderedFace(entityAt(first),"shaft",facing,normal,false,time);
					squareMatches(motorFace,firstFace,`${names[facing]} ${speed} RPM motor/shaft`);
					squareMatches(renderedFace(entityAt(first),"shaft",facing,normal,true,time),renderedFace(entityAt(second),"shaft",facing,normal,false,time),"shaft/shaft");
					const worldSpeed=network.speedAt(dimension.id,position);
					const offset=([position.x,position.y,position.z].reduce((sum,v,i)=>sum+(i===axis?0:v),0)%2===0)?22.5:0;
					const angle=time*worldSpeed*.3+offset, expected=[];
					for (const a of [-.125,.125]) for (const b of [-.125,.125]) {
						const p=[a,b];p.splice(axis,0,0);
						const rotations=[0,0,0];rotations[axis]=angle;
						expected.push(rotate(p,rotations).map((v,i)=>v+[position.x,position.y,position.z][i]+.5+normal[i]*.5+(i===1?.01:0)));
					}
					squareMatches(motorFace,expected,`${names[facing]} Java positive-world-axis rotation`);
				}
			}
			// Re-created and legacy saved entities must rejoin the same clock,
			// regardless of their saved phase, yaw, or the order they are reconciled.
			entityAt(first).remove();
			entityAt(motor).properties.set("createbedrock:phase",173);
			entityAt(second).rotation={x:0,y:137};
			step(10);
			const time=system.currentTick+.625;
			squareMatches(renderedFace(entityAt(motor),"creative_motor",facing,normal,true,time),
				renderedFace(entityAt(first),"shaft",facing,normal,false,time),"reload motor/shaft");
			squareMatches(renderedFace(entityAt(first),"shaft",facing,normal,true,time),
				renderedFace(entityAt(second),"shaft",facing,normal,false,time),"reload shaft/shaft");
		}
	} finally { hooks.deregister(); delete globalThis.shaftConnectionMock; }
});
