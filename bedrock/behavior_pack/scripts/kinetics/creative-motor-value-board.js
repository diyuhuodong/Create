import { world } from "@minecraft/server";

import { registerTickHandler } from "../kernel/index.js";
import { creativeMotorFaceIndex, isCreativeMotorValueBox } from "./creative-motor-configuration.js";
import { creativeMotorPanelPose } from "./creative-motor-panel.js";
import { isSpeedControllerPanel, speedControllerPanelPose } from "./speed-controller-panel.js";

const CREATIVE_MOTOR_BLOCK = "createbedrock:creative_motor";
const VALUE_BOARD_ENTITY = "createbedrock:creative_motor_value_board";
const VALUE_BOARD_ID = "createbedrock:creative_motor_value_board_id";

const valueBoards = new Map();

function boardId(block, face) {
	const { x, y, z } = block.location;
	return `${block.dimension.id}:${x}:${y}:${z}:${face}`;
}

function boardLocation(target) {
	return Object.fromEntries(["x", "y", "z"].map(axis => [axis, target.block.location[axis] + target.pose.position[axis]]));
}

function selectedItemTypeId(player) {
	try {
		const inventory = player.getComponent("minecraft:inventory")?.container;
		return inventory?.getItem(player.selectedSlotIndex)?.typeId;
	} catch {
		return undefined;
	}
}

function targetForPlayer(player) {
	if (player.isSneaking || !["creative", "survival"].includes(String(player.getGameMode?.()).toLowerCase()))
		return undefined;
	try {
		const hit = player.getBlockFromViewDirection({ maxDistance: 8 });
		const block = hit?.block;
		const face = creativeMotorFaceIndex(hit?.face);
		const controller = block?.typeId === "createbedrock:rotation_speed_controller";
		if ((!controller && block?.typeId !== CREATIVE_MOTOR_BLOCK) || !Number.isInteger(face))
			return undefined;
		const facingDirection = block.permutation?.getState?.("minecraft:facing_direction");
		const pose = controller ? speedControllerPanelPose(facingDirection, face) : creativeMotorPanelPose(facingDirection, face);
		if (!pose) return undefined;
		const highlighted = selectedItemTypeId(player) !== "createbedrock:clipboard" && (controller
			? isSpeedControllerPanel(facingDirection, face, hit.faceLocation) : isCreativeMotorValueBox({
			blockFace: face,
			faceLocation: hit.faceLocation,
			facingDirection
		}));
		return { block, face, pose, highlighted, id: boardId(block, face) };
	} catch {
		return undefined;
	}
}

function digitsForSpeed(speed) {
	const magnitude = Math.max(0, Math.min(256, Math.round(Math.abs(Number(speed) || 0))));
	return {
		hundreds: magnitude >= 100 ? Math.floor(magnitude / 100) : -1,
		tens: magnitude >= 10 ? Math.floor(magnitude / 10) % 10 : -1,
		ones: magnitude % 10,
		reverse: speed < 0
	};
}

export function isUsable(entity) {
	try {
		return typeof entity?.isValid === "function" ? entity.isValid() : entity?.isValid === true;
	} catch {
		return false;
	}
}

function findBoard(target) {
	const known = valueBoards.get(target.id);
	if (isUsable(known))
		return known;
	try {
		const matches = target.block.dimension.getEntities({
			type: VALUE_BOARD_ENTITY,
			location: { x: target.block.location.x + 0.5, y: target.block.location.y + 0.5, z: target.block.location.z + 0.5 },
			maxDistance: 1
		}).filter(candidate => candidate.getDynamicProperty(VALUE_BOARD_ID) === target.id && isUsable(candidate));
		const [entity, ...duplicates] = matches;
		// Recover across face changes/reloads, including old duplicated boards.
		for (const duplicate of duplicates) duplicate.remove();
		if (entity)
			valueBoards.set(target.id, entity);
		return entity;
	} catch {
		return undefined;
	}
}

function updateBoard(target, kineticWorld) {
	let entity = findBoard(target);
	if (!entity) {
		try {
			entity = target.block.dimension.spawnEntity(VALUE_BOARD_ENTITY, boardLocation(target));
			entity.setDynamicProperty(VALUE_BOARD_ID, target.id);
			valueBoards.set(target.id, entity);
		} catch (error) {
			console.warn(`[Create Bedrock] Could not create Creative Motor value board: ${error}`);
			return;
		}
	}
	const speed = target.block.typeId === "createbedrock:rotation_speed_controller"
		? kineticWorld.speedControllerTargetAt(target.block.dimension.id, target.block.location)
		: kineticWorld.generatedSpeedAt(target.block.dimension.id, target.block.location);
	const digits = digitsForSpeed(speed);
	try {
		entity.teleport(boardLocation(target));
		entity.setRotation?.({ x: 0, y: 0 });
		entity.setProperty("createbedrock:face", target.face);
		entity.setProperty("createbedrock:panel_roll", target.pose.roll);
		entity.setProperty("createbedrock:highlighted", target.highlighted);
		entity.setProperty("createbedrock:digit_hundreds", digits.hundreds);
		entity.setProperty("createbedrock:digit_tens", digits.tens);
		entity.setProperty("createbedrock:digit_ones", digits.ones);
		entity.setProperty("createbedrock:reverse", digits.reverse);
	} catch (error) {
		console.warn(`[Create Bedrock] Could not update Creative Motor value board: ${error}`);
	}
}

function removeBoard(id) {
	const entity = valueBoards.get(id);
	valueBoards.delete(id);
	try {
		entity?.remove();
	} catch {
		// The board can already be gone after a chunk unload or pack reload.
	}
}

/**
 * Bedrock has no Java-equivalent per-player world-space overlay. This keeps a
 * tiny non-colliding value board on precisely the same wrench-targeted face as
 * Java's ValueSettingsBoard; it is therefore intentionally visible to nearby
 * players while the board is focused.
 */
export function registerCreativeMotorValueBoards(kineticWorld) {
	if (!kineticWorld || typeof kineticWorld.generatedSpeedAt !== "function")
		throw new TypeError("Creative Motor value boards require a KineticWorld");
	let cleanupTicks = 0;
	registerTickHandler(() => {
		const targets = new Map();
		const players = world.getAllPlayers();
		for (const player of players) {
			const target = targetForPlayer(player);
			if (target) {
				target.highlighted ||= targets.get(target.id)?.highlighted ?? false;
				targets.set(target.id, target);
			}
		}
		for (const [id, target] of targets)
			updateBoard(target, kineticWorld);
		for (const id of valueBoards.keys())
			if (!targets.has(id)) removeBoard(id);
		// Remove loaded boards left by script/pack reloads, including pre-0.1.81
		// block-only identities. Restrict removal to our tagged display entities.
		if (cleanupTicks++ % 20 === 0) {
			const dimensions = new Map(players.filter(p => p.dimension).map(p => [p.dimension.id, p.dimension]));
			for (const dimension of dimensions.values()) try {
				for (const entity of dimension.getEntities({ type: VALUE_BOARD_ENTITY })) {
					const id = entity.getDynamicProperty(VALUE_BOARD_ID);
					if (typeof id === "string" && !targets.has(id)) entity.remove();
				}
			} catch { /* Unloaded dimensions are retried on the next sweep. */ }
		}
	});
}
