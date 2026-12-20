import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";

test("motor value board reuses a valid API 2.x entity across moving hit positions", async () => {
	const entities = [], ticks = [];
	let hit = { x: 0.4, y: 13/16, z: 7/16 }, rpm = 16, held = true, targeted = true;
	const dimension = { id: "minecraft:overworld", getEntities: () => entities.filter(e=>e.isValid),
		spawnEntity(typeId, location) {
			const entity = { typeId, location, isValid: true, props: {}, dynamic: {},
				setDynamicProperty(k,v) { this.dynamic[k]=v; }, getDynamicProperty(k) { return this.dynamic[k]; }, setProperty(k,v) { this.props[k] = v; },
				teleport(p) { this.location = p; }, remove() { this.isValid = false; } };
			entities.push(entity); return entity;
		} };
	const block = { typeId: "createbedrock:creative_motor", dimension, location: { x: 0, y: 64, z: 0 }, permutation: { getState: () => "south" } };
	const players = [{ dimension, getGameMode: () => "creative", selectedSlotIndex: 0, getComponent: () => ({ container: { getItem: () => held ? { typeId: "createbedrock:wrench" } : { typeId: "createbedrock:clipboard" } } }),
		getBlockFromViewDirection: () => targeted ? ({ block, face: "Up", faceLocation: hit }) : undefined }];
	globalThis.motorBoardMock = { world: { getAllPlayers: () => players }, ticks };
	const stubs = {
		"@minecraft/server": "export const world = globalThis.motorBoardMock.world;",
		"../kernel/index.js": "export const registerTickHandler = fn => globalThis.motorBoardMock.ticks.push(fn);"
	};
	const hooks = registerHooks({ resolve(spec, context, next) { return spec in stubs ? { url: `motor-board-mock:${spec}`, shortCircuit: true } : next(spec, context); },
		load(url, context, next) { const key = url.slice("motor-board-mock:".length); return url.startsWith("motor-board-mock:") && key in stubs ? { format: "module", source: stubs[key], shortCircuit: true } : next(url, context); } });
	try {
		const runtime = await import("../behavior_pack/scripts/kinetics/creative-motor-value-board.js");
		assert.equal(runtime.isUsable({ isValid: true }), true);
		assert.equal(runtime.isUsable({ isValid: false }), false);
		assert.equal(runtime.isUsable({ isValid: () => true }), true);
		assert.equal(runtime.isUsable({ isValid() { throw Error("unloaded"); } }), false);
		runtime.registerCreativeMotorValueBoards({ generatedSpeedAt: () => rpm });
		ticks[0]();
		hit = { x: 0.6, y: 13/16, z: 7/16 }; rpm = -256;
		ticks[0]();
		assert.equal(entities.length, 1);
		assert.deepEqual(entities[0].location, { x:.5, y:64+13/16+.005, z:7/16 });
		assert.equal(entities[0].props["createbedrock:panel_roll"],180);
		assert.equal(entities[0].props["createbedrock:highlighted"],true);
		assert.equal(entities[0].props["createbedrock:reverse"], true);
		assert.equal(entities[0].props["createbedrock:digit_hundreds"], 2);
		hit = { x:.2, y:13/16, z:.05 }; ticks[0]();
		assert.equal(entities.length,1,"moving to panel edge keeps passive digits");
		assert.equal(entities[0].props["createbedrock:highlighted"],false);
		hit = { x:.5, y:13/16, z:7/16 }; held = false; ticks[0]();
		assert.equal(entities[0].isValid,true,"clipboard can read a passive value");
		assert.equal(entities[0].props["createbedrock:highlighted"],false);
		players.push({ ...players[0], getBlockFromViewDirection: () => ({ block, face:"East", faceLocation:{x:13/16,y:.5,z:7/16} }) });
		ticks[0](); assert.equal(entities.length,2,"different faces must not fight over one entity");
		assert.equal(entities[0].props["createbedrock:face"],1);
		assert.equal(entities[1].props["createbedrock:face"],5);
		const old = dimension.spawnEntity("createbedrock:creative_motor_value_board",{x:0,y:64,z:0});
		old.setDynamicProperty("createbedrock:creative_motor_value_board_id","minecraft:overworld:0:64:0");
		for(let i=0;i<20;i++) ticks[0]();
		assert.equal(old.isValid,false,"pre-upgrade board IDs are swept");
		players.pop(); targeted = false; ticks[0]();
		assert.equal(entities[0].isValid, false);
		assert.equal(entities[1].isValid, false);
	} finally { hooks.deregister(); delete globalThis.motorBoardMock; }
});
