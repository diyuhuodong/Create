import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import test from "node:test";
import { convertGearboxVisual } from "../tools/convert-java-models.mjs";
import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const sides = ["down", "up", "north", "south", "west", "east"];
const normals = [[0,-1,0], [0,1,0], [0,0,-1], [0,0,1], [-1,0,0], [1,0,0]];
const axes = ["y", "y", "z", "z", "x", "x"];
function rotate([x,y,z], angles) {
	const [rx,ry,rz] = angles.map(a => a*Math.PI/180);
	[y,z] = [Math.cos(rx)*y-Math.sin(rx)*z, Math.sin(rx)*y+Math.cos(rx)*z];
	[x,z] = [Math.cos(ry)*x+Math.sin(ry)*z, -Math.sin(ry)*x+Math.cos(ry)*z];
	return [Math.cos(rz)*x-Math.sin(rz)*y, Math.sin(rz)*x+Math.cos(rz)*y, z];
}
const approx = (p,q) => p.every((v,i) => Math.abs(v-q[i])<1e-7);

test("rendered gearbox tips match Java world-axis rotation for all ports, inputs, signs and reloads", async () => {
	const geometries = convertGearboxVisual({
		identifierPrefix: "test",
		casingModel: await json("../../src/main/resources/assets/create/models/block/gearbox/block.json"),
		shaftModel: await json("../../src/main/resources/assets/create/models/block/shaft_half.json")
	});
	const client = (await json("../resource_pack/entity/gearbox_visual.entity.json"))["minecraft:client_entity"].description;
	const animation = (await json("../resource_pack/animations/kinetic-visual.animation.json")).animations["animation.createbedrock.gearbox_visual"];
	const entities = [], ticks = [], blocks = new Map(), key = p => `${p.x}:${p.y}:${p.z}`;
	const dimension = { id: "minecraft:overworld", getBlock: p => blocks.get(key(p)),
		getEntities: opts => entities.filter(e => !e.removed && e.typeId === opts.type),
		spawnEntity(typeId, location) {
			const properties = new Map(), dynamic = new Map();
			const entity = { typeId, location, getProperty:k=>properties.get(k), setProperty:(k,v)=>properties.set(k,v),
				getDynamicProperty:k=>dynamic.get(k), setDynamicProperty:(k,v)=>dynamic.set(k,v),
				setRotation(r) { this.rotation=r; }, remove() { this.removed=true; } };
			entities.push(entity); return entity;
		} };
	const system = { currentTick: 0, run: fn=>fn() };
	globalThis.gearboxRenderMock = { system, ticks, world: { getDimension:()=>dimension,
		afterEvents: { playerPlaceBlock:{subscribe(){}}, playerBreakBlock:{subscribe(){}} } } };
	const stubs = { "@minecraft/server":"export const {world,system}=globalThis.gearboxRenderMock;",
		"../kernel/index.js":"export const registerTickHandler=fn=>globalThis.gearboxRenderMock.ticks.push(fn);" };
	const hooks = registerHooks({ resolve(s,c,next) { return s in stubs ? {url:`gearbox-render:${s}`,shortCircuit:true}:next(s,c); },
		load(url,c,next) { return url.startsWith("gearbox-render:") ? {format:"module",source:stubs[url.slice(15)],shortCircuit:true}:next(url,c); } });
	const network = new KineticWorld();
	const step = () => { for(let i=0;i<5;i++) { system.currentTick++; ticks.forEach(t=>t()); } };
	function place(typeId, location, states) {
		const block = { typeId, location, dimension, permutation:{getAllStates:()=>states} };
		blocks.set(key(location),block); network.trackPlacedBlock(block); return block;
	}
	try {
		const runtime = await import("../behavior_pack/scripts/kinetics/kinetic-visual-runtime.js");
		runtime.registerKineticVisuals(network);
		for(const boxAxis of ["x","y","z"]) for(const parity of [0,1]) for(let input=0;input<6;input++) {
			if(axes[input]===boxAxis) continue;
			blocks.clear(); entities.forEach(e=>e.remove()); network.restore({nodes:[],beltLinks:[]});
			const pos={x:parity,y:64,z:0};
			place(boxAxis==="y"?"createbedrock:gearbox":"createbedrock:vertical_gearbox",pos,
				boxAxis==="y"?{"minecraft:facing_direction":"up"}:{"minecraft:cardinal_direction":boxAxis==="x"?"north":"east"});
			const normal=normals[input];
			const source=place("createbedrock:creative_motor",{x:pos.x+normal[0],y:pos.y+normal[1],z:pos.z+normal[2]}, {"minecraft:facing_direction":sides[input^1]});
			for(let output=0;output<6;output++) if(output!==input) {
				const n=normals[output];
				place("createbedrock:shaft",{x:pos.x+n[0],y:pos.y+n[1],z:pos.z+n[2]}, {"createbedrock:axis":axes[output]});
			}
			for(const rpm of [0,16,-32,256,-256]) {
				network.setGeneratedSpeed(dimension.id,source.location,rpm); network.tick(); step();
				const saved=network.snapshot(); network.restore(saved); network.tick(); step();
				const entity=entities.find(e=>!e.removed&&e.typeId==="createbedrock:gearbox_visual");
				assert(entity); assert.deepEqual(entity.rotation,{x:0,y:0});
				const portSpeeds=network.gearboxPortSpeedsAt(dimension.id,pos);
				for(const time of [0,17.25,12345.5]) {
					const variable={}, query={property:k=>entity.getProperty(k),time_stamp:Math.floor(time),frame_alpha:time%1};
					for(const line of client.scripts.pre_animation) Function("variable","query","math",line)(variable,query,{mod:(a,b)=>a%b,abs:Math.abs});
					const geometry=geometries[boxAxis]["minecraft:geometry"][0];
					for(let side=0;side<6;side++) {
						const bone=geometry.bones.find(b=>b.name===`gearbox_${sides[side]}_shaft`);
						if(axes[side]===boxAxis) { assert.equal(bone,undefined); continue; }
						const axisIndex="xyz".indexOf(axes[side]);
						const offset=([pos.x,pos.y,pos.z].reduce((sum,v,i)=>sum+(i===axisIndex?0:v),0)%2===0)?22.5:0;
						const expected=[];
						for(const a of [-2,2]) for(const b of [-2,2]) {
							const p=[a,b]; p.splice(axisIndex,0,normals[side][axisIndex]*8);
							const rotation=[0,0,0]; rotation[axisIndex]=time*portSpeeds[sides[side]]*.3+offset;
							expected.push(rotate(p,rotation));
						}
						for(const a of [-2,2]) for(const b of [-2,2]) {
							let p=[a,b,8];
							for(let current=bone;current;current=geometry.bones.find(c=>c.name===current.parent)) {
								const rotation=(animation.bones[current.name]?.rotation??current.rotation??[0,0,0]).map(v=>typeof v==="number"?v:Function("variable",`return ${v}`)(variable));
								p=rotate(p,[-rotation[0],-rotation[1],rotation[2]]);
							}
							p=[-p[0],p[1],-p[2]];
							assert(expected.some(q=>approx(p,q)),`${boxAxis}/${sides[input]}->${sides[side]} ${rpm}RPM t=${time}: ${p} vs ${JSON.stringify(expected)}`);
						}
					}
				}
			}
		}
	} finally { hooks.deregister(); delete globalThis.gearboxRenderMock; }
});
