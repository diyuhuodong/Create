import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";

async function environment() {
	const events = {}, queue = [], forms = [], sounds = [], ticks = [], blocks = new Map();
	const key = p => `${p.x}:${p.y}:${p.z}`;
	const subscribe = name => ({ subscribe(fn) { (events[name] ??= []).push(fn); } });
	const dimension = { id: "minecraft:overworld", getBlock: p => blocks.get(key(p)) };
	const world = { getDimension: () => dimension, getDynamicProperty() {}, setDynamicProperty() {},
		afterEvents: { playerPlaceBlock: subscribe("place"), playerBreakBlock: subscribe("break"), playerInteractWithBlock: subscribe("afterInteract") },
		beforeEvents: { playerInteractWithBlock: subscribe("interact") } };
	const system = { currentTick: 0, run: fn => queue.push(fn), beforeEvents: { startup: subscribe("startup") } };
	class Form {
		title() { return this; } body() { return this; } button() { return this; } label() { return this; }
		textField() { return this; } submitButton() { return this; }
		show(player) { this.player = player; forms.push(this); return new Promise(resolve => { this.respond = resolve; }); }
	}
	globalThis.motorEditorMock = { world, system, Form, ticks, sounds };
	const stubs = {
		"@minecraft/server": "export const { world, system } = globalThis.motorEditorMock;",
		"@minecraft/server-ui": "export const ActionFormData = globalThis.motorEditorMock.Form, ModalFormData = ActionFormData;",
		"kernel/index.js": "export const registerKernelTaskGroup=()=>{}, enqueueUniqueKernelTask=(id,fn)=>fn(), registerTickHandler=fn=>globalThis.motorEditorMock.ticks.push(fn);",
		"kernel/deferred-persistence.js": "export class DeferredPersistence { request() {} tick() {} }",
		"kernel/sharded-state-store.js": "export class ShardedStateStore { read() {} request() {} tick() {} }",
		"creative-motor-value-board.js": "export const registerCreativeMotorValueBoards=()=>{};",
		"effects/effects-runtime.js": "export const playCreateSound=(...args)=>globalThis.motorEditorMock.sounds.push(args);"
	};
	const hooks = registerHooks({
		resolve(spec, ctx, next) { const match = Object.keys(stubs).find(k => spec.endsWith(k)); return match ? { url: `motor-editor:${match}`, shortCircuit: true } : next(spec,ctx); },
		load(url, ctx, next) { const match = Object.keys(stubs).find(k => url === `motor-editor:${k}`); return match ? { format: "module", source: stubs[match], shortCircuit: true } : next(url,ctx); }
	});
	let runtime;
	try { runtime = await import("../behavior_pack/scripts/kinetics/kinetic-runtime.js"); } finally { hooks.deregister(); }
	function permutation(states) { return { getState: k => states[k], getAllStates: () => ({ ...states }), withState: (k,v) => permutation({ ...states, [k]: v }) }; }
	const block = { typeId: "createbedrock:creative_motor", dimension, location: { x:0,y:64,z:0 },
		permutation: permutation({ "minecraft:facing_direction": "south" }), setPermutation(p) { this.permutation = p; } };
	blocks.set(key(block.location), block);
	const player = { id: "p1", dimension, location: { x:0,y:64,z:2 }, getGameMode: () => "creative", getViewDirection: () => ({ x:0,y:0,z:1 }), sendMessage() {} };
	const emit = (name, value) => events[name]?.forEach(fn => fn(value));
	const flush = async () => { while(queue.length) queue.shift()(); await new Promise(resolve => setImmediate(resolve)); };
	runtime.registerKinetics(); await flush(); emit("place", { block });
	const interact = (extra = {}) => { const e = { player, block, blockFace: "Up", faceLocation: { x:.5,y:13/16,z:7/16 }, isFirstEvent: true, cancel: false, ...extra }; emit("interact",e); return e; };
	return { runtime, block, player, blocks, dimension, forms, sounds, events, emit, flush, interact, permutation, ticks, system,
		rpm: () => runtime.getKineticWorldForTesting().generatedSpeedAt(dimension.id, block.location) };
}

test("motor runtime routes panel hits, saves signed RPM, rejects stale forms and preserves speed on rotation", async () => {
	const e = await environment();
	try {
		const components = new Map();
		e.emit("startup", { blockComponentRegistry: { registerCustomComponent(id, value) { components.set(id, value); } } });
		const component = components.get("createbedrock:motor_placement");
		assert(component);
		assert(components.has("createbedrock:shaft_placement"));
		assert(components.has("createbedrock:small_cogwheel_placement"));
		assert(components.has("createbedrock:large_cogwheel_placement"));
		assert(components.has("createbedrock:gearbox_placement"));
		assert(components.has("createbedrock:vertical_gearbox_placement"));
		const placement = { player:e.player, block:e.block, permutationToPlace:e.block.permutation };
		component.beforeOnPlayerPlace(placement);
		assert.equal(placement.permutationToPlace.getState("minecraft:facing_direction"), "north");
		e.blocks.set("1:64:0", { typeId:"createbedrock:shaft", permutation:e.permutation({ "createbedrock:axis":"x" }) });
		component.beforeOnPlayerPlace(placement);
		assert.equal(placement.permutationToPlace.getState("minecraft:facing_direction"), "east");
		assert.equal(e.rpm(),16);
		for (const extra of [{ faceLocation:{ x:.01,y:13/16,z:.01 } }, { itemStack:{ typeId:"createbedrock:clipboard" } },
			{ player:{ ...e.player,isSneaking:true } }, { player:{ ...e.player,getGameMode:()=>"adventure" } }, { blockFace:"South" }])
			assert.equal(e.interact(extra).cancel,false);
		const open = async (extra={}) => { assert.equal(e.interact(extra).cancel,true); await e.flush(); return e.forms.at(-1); };
		const submit = async (form,response) => { form.respond(response); await e.flush(); };
		let f = await open(); // Empty hand, like Java's needsWrench=false.
		await open({ itemStack:{ typeId:"createbedrock:wrench" } }); assert.equal(e.forms.length,1);
		await submit(f,{ selection:5 }); assert.equal(e.rpm(),-16);
		f = await open(); await submit(f,{ selection:1 }); assert.equal(e.rpm(),-48);
		f = await open(); await submit(f,{ selection:3 }); assert.equal(e.rpm(),-16);
		f = await open(); await submit(f,{ selection:6 });
		await submit(e.forms.at(-1),{ formValues:["-127"] }); assert.equal(e.rpm(),-127);
		for (const value of ["0","257","12.5"]) {
			f = await open(); await submit(f,{ selection:6 });
			await submit(e.forms.at(-1),{ formValues:[value] }); assert.equal(e.rpm(),-127);
		}
		f = await open(); await submit(f,{ canceled:true }); assert.equal(e.rpm(),-127);
		// Rotation invalidates an already-open form, but does not reset signed RPM.
		f = await open(); assert(e.runtime.rotateCreativeMotorFacing(e.block,"Up"));
		await submit(f,{ selection:4 }); assert.equal(e.rpm(),-127);
		assert.equal(e.block.permutation.getState("minecraft:facing_direction"),"west");
		const soundCount=e.sounds.length; e.runtime.rotateCreativeMotorFacing(e.block,"West");
		assert.equal(e.sounds.length,soundCount,"clicking shaft axis is a silent no-op");
		e.runtime.rotateCreativeMotorFacing(e.block,"Up"); e.runtime.rotateCreativeMotorFacing(e.block,"Up"); e.runtime.rotateCreativeMotorFacing(e.block,"Up");
		f = await open(); e.player.location.x=20;
		await submit(f,{ selection:4 }); assert.equal(e.rpm(),-127); e.player.location.x=0;
		// A second player wins; even reverting to the old speed must invalidate the first form.
		f = await open();
		const second=await open({ player:{ ...e.player,id:"p2" } });
		await submit(second,{ selection:4 }); assert.equal(e.rpm(),127);
		e.runtime.setKineticGeneratedSpeed(e.dimension.id,e.block.location,-127);
		await submit(f,{ selection:0 }); assert.equal(e.rpm(),-127);
		// Destroy/re-place at the same coordinate does not inherit a stale pending edit.
		f = await open(); e.runtime.forgetRemovedKineticBlock(e.dimension.id,e.block.location); e.emit("place",{ block:e.block });
		await submit(f,{ selection:5 }); assert.equal(e.rpm(),16);
		assert(e.sounds.some(args=>args[1]==="createbedrock:scroll_value"));
		assert(e.sounds.some(args=>args[1]==="createbedrock:wrench_rotate"));
		// Exercise the actual gearbox callbacks, including ID changes. A mock
		// permutation carries its block type just like BlockPermutation does.
		let rejectNextState=false;
		function gearPermutation(typeId, states) {
			return { typeId, getAllStates:()=>({...states}), getState:k=>states[k], withState(k,v) {
				if(rejectNextState) { rejectNextState=false; throw new Error("injected state failure"); }
				assert.equal(k,typeId.endsWith(":gearbox")?"minecraft:facing_direction":"minecraft:cardinal_direction");
				return gearPermutation(typeId,{...states,[k]:v});
			} };
		}
		const gear={typeId:"createbedrock:gearbox",dimension:e.dimension,location:{x:10,y:64,z:0},
			permutation:gearPermutation("createbedrock:gearbox",{"minecraft:facing_direction":"east"}),
			setType(typeId) { this.typeId=typeId; this.permutation=gearPermutation(typeId, typeId.endsWith(":gearbox")?{"minecraft:facing_direction":"down"}:{"minecraft:cardinal_direction":"south"}); },
			setPermutation(p) { this.typeId=p.typeId; this.permutation=p; } };
		e.blocks.set("10:64:0",gear);
		const gp={player:e.player,block:gear,permutationToPlace:gear.permutation};
		components.get("createbedrock:gearbox_placement").beforeOnPlayerPlace(gp);
		assert.equal(gp.permutationToPlace.getState("minecraft:facing_direction"),"up");
		gear.setPermutation(gp.permutationToPlace); e.emit("place",{block:gear});
		assert(e.runtime.rotateGearboxAxis(gear,"North"));
		assert.equal(gear.typeId,"createbedrock:vertical_gearbox");
		assert.equal(gear.permutation.getState("minecraft:cardinal_direction"),"north");
		assert(e.runtime.rotateGearboxAxis(gear,"Up"));
		assert.equal(gear.permutation.getState("minecraft:cardinal_direction"),"east");
		assert(e.runtime.rotateGearboxAxis(gear,"East"));
		assert.equal(gear.typeId,"createbedrock:gearbox");
		const prior=gear.permutation, beforeSound=e.sounds.length;
		rejectNextState=true;
		assert.equal(e.runtime.rotateGearboxAxis(gear,"North"),false);
		assert.equal(gear.typeId,"createbedrock:gearbox"); assert.equal(gear.permutation,prior);
		assert.equal(e.sounds.length,beforeSound);
		const network=e.runtime.getKineticWorldForTesting();
		assert.equal(network.snapshot().nodes.find(n=>n.location.x===10).axis,"y");
		// Preferred adjacent shaft overrides the player's direction for vertical placement.
		gear.setType("createbedrock:vertical_gearbox"); gp.permutationToPlace=gear.permutation;
		e.blocks.set("11:64:0",{typeId:"createbedrock:shaft",permutation:e.permutation({"createbedrock:axis":"x"})});
		components.get("createbedrock:vertical_gearbox_placement").beforeOnPlayerPlace(gp);
		assert.equal(gp.permutationToPlace.getState("minecraft:cardinal_direction"),"east");
		gear.setPermutation(gp.permutationToPlace);
		const saved=network.snapshot();
		Object.assign(saved.nodes.find(n=>n.location.x===10),{typeId:gear.typeId,axis:"y"});
		network.restore(saved);
		// Unloaded blocks retain records. Once loaded, the real state repairs an old Y record.
		e.blocks.delete("10:64:0"); e.system.currentTick=20; e.ticks.forEach(t=>t());
		assert.equal(network.snapshot().nodes.find(n=>n.location.x===10).axis,"y");
		e.blocks.set("10:64:0",gear); e.system.currentTick=40; e.ticks.forEach(t=>t());
		assert.equal(network.snapshot().nodes.find(n=>n.location.x===10).axis,"z");
		// Legacy horizontal regular boxes normalize to the vertical item ID without rotating.
		gear.setPermutation(gearPermutation("createbedrock:gearbox",{"minecraft:facing_direction":"east"}));
		e.system.currentTick=60; e.ticks.forEach(t=>t());
		assert.equal(gear.typeId,"createbedrock:vertical_gearbox");
		assert.equal(network.snapshot().nodes.find(n=>n.location.x===10).axis,"x");
		gear.typeId="minecraft:air"; e.system.currentTick=80; e.ticks.forEach(t=>t());
		assert.equal(network.snapshot().nodes.some(n=>n.location.x===10),false);
	} finally { delete globalThis.motorEditorMock; }
});
