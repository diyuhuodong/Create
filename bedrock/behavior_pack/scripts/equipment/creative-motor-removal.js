/** Motor-only removal: no machine inventory or logistics ports to discard. */
export function removeCreativeMotor({ block, player, createItem, forgetKinetic, removeVisuals }) {
	if (block?.typeId !== "createbedrock:creative_motor") return { handled: false };
	const mode = String(player.getGameMode?.()).toLowerCase();
	if (!["creative", "survival"].includes(mode)) return { handled: false };
	const dimension = block.dimension, location = { ...block.location }, permutation = block.permutation;
	const inventory = player.getComponent("minecraft:inventory")?.container;
	let slot = -1, item, returnedItem;
	if (mode === "survival") {
		if (!inventory) return { handled: false, reason: "inventory_unavailable" };
		item = createItem("createbedrock:creative_motor", 1);
		for (let i = 0; i < inventory.size; i++) {
			const existing = inventory.getItem(i);
			if (existing?.isStackableWith?.(item) && existing.amount < existing.maxAmount) {
				slot = i; returnedItem = existing.clone(); returnedItem.amount++; break;
			}
		}
		if (slot < 0) for (let i = 0; i < inventory.size; i++) if (!inventory.getItem(i)) { slot = i; returnedItem = item; break; }
		if (slot < 0 && typeof dimension.spawnItem !== "function") return { handled: false, reason: "drop_unavailable" };
	}
	block.setType("minecraft:air");
	try {
		if (slot >= 0) inventory.setItem(slot, returnedItem);
		else if (item) dimension.spawnItem(item, { x: location.x+.5, y: location.y+.5, z: location.z+.5 });
	}
	catch (error) { block.setPermutation(permutation); throw error; }
	forgetKinetic(dimension.id, location);
	removeVisuals(dimension, location);
	return { handled: true };
}
