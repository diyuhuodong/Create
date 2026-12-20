import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

let sequence=0;
async function environment(axis="x", separation="z", rpm=64) {
	const id=++sequence, blocks=new Map(), entities=[], ticks=[], events={place:[],break:[],beforeBreak:[],interact:[]};
	const key=p=>[p.x,p.y,p.z].join(":");
	const center={x:0,y:64,z:0}, nodes=[-1,1].map(sign=>({typeId:"createbedrock:crushing_wheel",dimensionId:"minecraft:overworld",axis,
		location:{...center,[separation]:center[separation]+sign},speed:-sign*rpm}));
	class ItemStack { constructor(typeId,amount){this.typeId=typeId;this.amount=amount;} }
	const dimension={id:"minecraft:overworld",getBlock:p=>blocks.get(key(p))??{isAir:true,typeId:"minecraft:air"},
		getEntities:opts=>entities.filter(e=>!e.removed&&(!opts.type||e.typeId===opts.type)),
		spawnItem(stack,location){
			const props=new Map(), e={id:`item-${entities.length}`,typeId:"minecraft:item",location:{...location},stack,
				getComponent:type=>type==="minecraft:item"?{itemStack:stack}:undefined,
				getDynamicProperty:k=>props.get(k),setDynamicProperty:(k,v)=>props.set(k,v),
				remove(){this.removed=true;},clearVelocity(){this.velocity={x:0,y:0,z:0};},applyImpulse(v){this.velocity=v;}};
			entities.push(e);return e;
		}};
	const subscribe=name=>({subscribe:fn=>events[name].push(fn)});
	const world={getDimension:()=>dimension,getDynamicProperty:()=>undefined,
		afterEvents:{playerPlaceBlock:subscribe("place"),playerBreakBlock:subscribe("break"),playerInteractWithBlock:subscribe("interact")},
		beforeEvents:{playerBreakBlock:subscribe("beforeBreak")}};
	const system={currentTick:0,run:fn=>fn()};
	globalThis[`crushingMock${id}`]={world,system,ItemStack,ticks};
	const stubs={
		"@minecraft/server":`const m=globalThis.crushingMock${id};export const world=m.world,system=m.system,ItemStack=m.ItemStack;`,
		"kernel/index.js":`export const registerKernelTaskGroup=()=>{},enqueueUniqueKernelTask=(id,fn)=>fn(),registerTickHandler=fn=>globalThis.crushingMock${id}.ticks.push(fn);`,
		"kernel/deferred-persistence.js":"export class DeferredPersistence {request(){} tick(){}}",
		"sharded-machine-state.js":"export const createShardedMachineState=()=>({read:()=>undefined,request(){},tick(){},markLegacyForMigration(){}});",
		"contraptions/moving-block-data.js":"export const registerMovingBlockDataAdapter=()=>{};",
		"logistics/depot-runtime.js":"export const registerManagedLogisticsPort=()=>{},removeManagedLogisticsPort=()=>{},canRemoveManagedLogisticsPort=()=>true;"
	};
	const hooks=registerHooks({resolve(spec,context,next){const match=Object.keys(stubs).find(k=>spec.endsWith(k));return match?{url:`crushing-mock:${id}/${match}`,shortCircuit:true}:next(spec,context);},
		load(url,context,next){const match=Object.keys(stubs).find(k=>url===`crushing-mock:${id}/${k}`);return match?{format:"module",source:stubs[match],shortCircuit:true}:next(url,context);}});
	let runtime;
	try{runtime=await import(pathToFileURL(resolve(import.meta.dirname,"../behavior_pack/scripts/processing/crushing-wheel-runtime.js")).href+`?case=${id}`);}finally{hooks.deregister();}
	const kinetic={getNodesByType:()=>nodes,speedAt:(d,p)=>nodes.find(n=>key(n.location)===key(p))?.speed??0};
	runtime.registerCrushingWheels(()=>kinetic);
	for(const node of nodes){const block={typeId:node.typeId,dimension,location:node.location,permutation:{getState:()=>({x:5,y:1,z:3})[axis]}};
		blocks.set(key(node.location),block);events.place.forEach(fn=>fn({block}));}
	return {nodes,entities,events,dimension,center,blocks,key,ItemStack,
		drop:()=>dimension.spawnItem(new ItemStack("minecraft:amethyst_block",2),{x:.5,y:64.5,z:.5}),
		tick(n=1){for(let i=0;i<n;i++){system.currentTick++;ticks.forEach(fn=>fn());}}};
}

test("runtime accepts gap items, processes them and ejects down/up without re-ingesting its output",async()=>{
	for(const rpm of [64,-64]){
		const e=await environment("x","z",rpm),input=e.drop();e.tick(400);
		assert(input.removed);
		const output=e.entities.filter(x=>!x.removed);
		assert(output.length>0);
		assert(output.every(x=>x.stack.typeId==="minecraft:amethyst_shard"));
		assert(output.reduce((n,e)=>n+e.stack.amount,0)>=6);
		assert(output.every(x=>Math.abs(x.location.y-(rpm>0?63.95:65.05))<1e-8));
		assert(output.every(x=>x.velocity.y===(rpm>0?0:.5)));
	}
});

test("runtime pauses same-direction, stopped, blocked and missing-wheel arrangements",async()=>{
	for(const invalid of ["same","stopped","blocked","missing"]){
		const e=await environment();
		if(invalid==="same")e.nodes[1].speed=64;
		if(invalid==="stopped")e.nodes[0].speed=0;
		if(invalid==="blocked")e.blocks.set(e.key(e.center),{isAir:false,typeId:"minecraft:stone"});
		if(invalid==="missing")e.nodes.pop();
		const input=e.drop();e.tick(100);
		assert(!input.removed,invalid);
		assert.equal(e.entities.length,1,invalid);
	}
});

test("runtime no longer consumes right-click inventory on a single wheel",async()=>{
	const e=await environment();e.nodes.pop();let touched=false;
	const node=e.nodes[0],block=e.blocks.get(e.key(node.location));
	e.events.interact.forEach(fn=>fn({block,itemStack:new e.ItemStack("minecraft:amethyst_block",2),player:{getComponent(){touched=true;throw Error("inventory must not be consumed");}}}));
	e.tick(10);assert.equal(touched,false);
});
