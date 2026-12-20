import { creativeMotorFacingIndex, CREATIVE_MOTOR_FACINGS as FACES } from "./creative-motor-configuration.js";
import { GEARBOX_TYPES, gearboxAxisForStates } from "./gearbox-parity.js";

const AXES = ["y", "y", "z", "z", "x", "x"];
const REAR_PORTS = new Set(["hand_crank", "encased_fan", "mechanical_drill", "mechanical_bearing", "windmill_bearing", "cuckoo_clock", "mysterious_cuckoo_clock"]);
const AXIAL_PORTS = new Set(["shaft", "powered_shaft", "andesite_encased_shaft", "brass_encased_shaft", "metal_girder_encased_shaft", "cogwheel", "large_cogwheel", "crushing_wheel", "flywheel", "clutch", "gearshift", "encased_chain_drive", "adjustable_chain_gearshift", "sequenced_gearshift", "rotation_speed_controller", "speedometer", "stressometer", "mechanical_press", "mechanical_saw", "gantry_shaft"]);

/** Physical shaft ports for placement, independent of whether a clutch is powered. */
export function neighborHasMotorShaftPort(block, face) {
	if (!block?.typeId?.startsWith("createbedrock:")) return false;
	const name = block.typeId.slice("createbedrock:".length), side = creativeMotorFacingIndex(face);
	if (side === undefined) return false;
	const states = block.permutation?.getAllStates?.() ?? {};
	const facing = creativeMotorFacingIndex(states["minecraft:facing_direction"] ?? states["minecraft:cardinal_direction"]);
	const axis = GEARBOX_TYPES.has(block.typeId) ? gearboxAxisForStates(block.typeId, states)
		: states["createbedrock:axis"] ?? AXES[facing];
	if (name === "creative_motor") return side === facing;
	// SawBlock has a rear port when horizontal. A vertical saw needs an
	// independent transverse-axis state; old Bedrock saws do not expose one.
	if (name === "mechanical_saw") {
		if (facing === undefined) return false;
		if (AXES[facing] !== "y") return side === (facing ^ 1);
		const transverse = states["createbedrock:axis"];
		return ["x", "z"].includes(transverse) && AXES[side] === transverse;
	}
	if (REAR_PORTS.has(name)) return facing !== undefined && side === (facing ^ 1);
	if (["millstone", "turntable"].includes(name)) return side === 0;
	if (name === "chain_conveyor") return AXES[side] === "y";
	if (["water_wheel", "large_water_wheel"].includes(name)) return AXES[side] === axis;
	if (["copper_backtank", "netherite_backtank"].includes(name)) return side === 1;
	if (["gearbox", "vertical_gearbox"].includes(name)) return axis !== undefined && AXES[side] !== axis;
	if (name.includes("encased") && name.includes("cogwheel"))
		return AXES[side] === axis && Boolean(states[side % 2 ? "createbedrock:top_shaft" : "createbedrock:bottom_shaft"]);
	return AXIAL_PORTS.has(name) && AXES[side] === axis;
}

/** CreativeMotorBlock override: face the available shaft, not away from it. */
export function creativeMotorPlacementFacing({ viewDirection, sneaking = false, shaftNeighbors = [] }) {
	let preferred;
	for (let i = 0; i < 6; i++) if (shaftNeighbors.includes(FACES[i]) || shaftNeighbors.includes(i)) {
		if (preferred !== undefined && AXES[preferred] !== AXES[i]) { preferred = undefined; break; }
		preferred = i;
	}
	if (!sneaking && preferred !== undefined) return FACES[preferred];
	if (![viewDirection?.x, viewDirection?.y, viewDirection?.z].every(Number.isFinite)) return undefined;
	const { x, y, z } = viewDirection;
	if (x === 0 && y === 0 && z === 0) return undefined;
	// Java getNearestLookingDirection: Y wins ties, then Z, then X.
	const looking = Math.abs(y) >= Math.max(Math.abs(x), Math.abs(z)) ? (y >= 0 ? 1 : 0)
		: Math.abs(z) >= Math.abs(x) ? (z >= 0 ? 3 : 2) : (x >= 0 ? 5 : 4);
	return FACES[sneaking ? looking : looking ^ 1];
}
