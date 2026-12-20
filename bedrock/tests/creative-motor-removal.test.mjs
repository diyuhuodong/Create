import assert from "node:assert/strict";
import test from "node:test";
import { removeCreativeMotor } from "../behavior_pack/scripts/equipment/creative-motor-removal.js";

function fixture(mode = "survival") {
	const actions = [], slots = [undefined], permutation = {};
	const block = { typeId: "createbedrock:creative_motor", dimension: { id: "overworld" }, location: { x: 1, y: 2, z: 3 }, permutation,
		setType(type) { actions.push("remove"); this.typeId = type; },
		setPermutation(value) { assert.equal(value, permutation); this.typeId = "createbedrock:creative_motor"; actions.push("rollback"); } };
	const inventory = { size: 1, getItem: i => slots[i], setItem(i, item) { actions.push("give"); slots[i] = item; } };
	const options = { block, player: { getGameMode: () => mode, getComponent: () => ({ container: inventory }), sendMessage: () => {} },
		createItem: (typeId, amount) => ({ typeId, amount }),
		forgetKinetic: (id, p) => { assert.equal(id, "overworld"); assert.deepEqual(p, block.location); actions.push("forget"); },
		removeVisuals: (d, p) => { assert.equal(d, block.dimension); assert.deepEqual(p, block.location); actions.push("visuals"); } };
	return { options, inventory, slots, actions, block };
}

test("motor wrench recovery returns one item in survival and clears power and visuals", () => {
	const f = fixture();
	assert.equal(removeCreativeMotor(f.options).handled, true);
	assert.deepEqual(f.actions, ["remove", "give", "forget", "visuals"]);
	assert.deepEqual(f.slots[0], { typeId: "createbedrock:creative_motor", amount: 1 });
});

test("motor wrench creative recovery does not create a duplicate inventory item", () => {
	const f = fixture("creative"); f.slots[0] = { typeId: "minecraft:stone" };
	assert.equal(removeCreativeMotor(f.options).handled, true);
	assert.deepEqual(f.actions, ["remove", "forget", "visuals"]);
	assert.equal(f.slots[0].typeId, "minecraft:stone");
});

test("motor recovery fails closed in adventure, spectator, full inventory and non-motor targets", () => {
	for (const mode of ["adventure", "spectator"]) {
		const f = fixture(mode); assert.equal(removeCreativeMotor(f.options).handled, false); assert.deepEqual(f.actions, []);
	}
	const full = fixture(); full.slots[0] = { typeId: "minecraft:stone" };
	assert.equal(removeCreativeMotor(full.options).reason, "drop_unavailable"); assert.deepEqual(full.actions, []);
	const other = fixture(); other.block.typeId = "createbedrock:crushing_wheel";
	assert.equal(removeCreativeMotor(other.options).handled, false); assert.deepEqual(other.actions, []);
});

test("motor recovery rolls back a failed inventory write and never cleans a failed removal", () => {
	const f = fixture(); f.inventory.setItem = () => { throw Error("inventory unavailable"); };
	assert.throws(() => removeCreativeMotor(f.options), /inventory unavailable/);
	assert.deepEqual(f.actions, ["remove", "rollback"]);
	assert.equal(f.block.typeId, "createbedrock:creative_motor");
	const denied = fixture(); denied.block.setType = () => { throw Error("denied"); };
	assert.throws(() => removeCreativeMotor(denied.options), /denied/);
	assert.deepEqual(denied.actions, []);
	assert.equal(denied.slots[0], undefined);
});

test("motor recovery merges compatible stacks and drops overflow when the inventory is full", () => {
	const f = fixture();
	f.slots[0] = { typeId: "createbedrock:creative_motor", amount: 63, maxAmount: 64,
		isStackableWith: item => item.typeId === "createbedrock:creative_motor", clone() { return { ...this }; } };
	assert.equal(removeCreativeMotor(f.options).handled, true);
	assert.equal(f.slots[0].amount, 64);
	for (const kind of ["full", "incompatible"]) {
		const overflow = fixture();
		overflow.slots[0] = { typeId: "createbedrock:creative_motor", amount: kind === "full" ? 64 : 1, maxAmount: 64,
			isStackableWith: () => kind === "full" };
		let dropped;
		overflow.block.dimension.spawnItem = (item, location) => { dropped = { item, location }; };
		assert.equal(removeCreativeMotor(overflow.options).handled, true);
		assert.equal(dropped.item.amount, 1);
		assert.deepEqual(dropped.location, { x: 1.5, y: 2.5, z: 3.5 });
		assert.deepEqual(overflow.actions, ["remove", "forget", "visuals"]);
	}
});

test("failed overflow drop restores the motor without deleting its runtime state", () => {
	const f = fixture(); f.slots[0] = { typeId: "minecraft:stone" };
	f.block.dimension.spawnItem = () => { throw Error("unloaded"); };
	assert.throws(() => removeCreativeMotor(f.options), /unloaded/);
	assert.equal(f.block.typeId, "createbedrock:creative_motor");
	assert.deepEqual(f.actions, ["remove", "rollback"]);
});
