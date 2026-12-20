export const CREATIVE_MOTOR_MIN_SPEED = -256;
export const CREATIVE_MOTOR_MAX_SPEED = 256;
export const CREATIVE_MOTOR_MIN_MAGNITUDE = 1;
export const CREATIVE_MOTOR_MAX_MAGNITUDE = 256;

// Legacy UI footprint constants; actual hit testing uses Java's sphere around
// the recessed, one-pixel-shifted MotorValueBox centre.
export const CREATIVE_MOTOR_VALUE_BOX_MIN = 4 / 16;
export const CREATIVE_MOTOR_VALUE_BOX_MAX = 12 / 16;

const FACE_AXIS = Object.freeze(["y", "y", "z", "z", "x", "x"]);
const FACING_DIRECTION_INDEX = Object.freeze({
	down: 0,
	up: 1,
	north: 2,
	south: 3,
	west: 4,
	east: 5
});

// Interaction events and raycasts both use Direction, but Script API releases
// have exposed it as either the numeric enum or a named string. Normalising
// here keeps the value board and its click target on the exact same faces.
export function creativeMotorFaceIndex(face) {
	if (Number.isInteger(face) && face >= 0 && face <= 5)
		return face;
	if (typeof face !== "string")
		return undefined;
	return FACING_DIRECTION_INDEX[face.toLowerCase()];
}

/**
 * Convert the modern placement-direction strings to Bedrock's numeric face
 * index. Numbers stay accepted solely to keep old saved permutations readable.
 */
export function creativeMotorFacingIndex(facingDirection) {
	return creativeMotorFaceIndex(facingDirection);
}

export const CREATIVE_MOTOR_FACINGS = Object.freeze(["down", "up", "north", "south", "west", "east"]);
export const CREATIVE_MOTOR_NORMALS = Object.freeze([[0,-1,0],[0,1,0],[0,0,-1],[0,0,1],[-1,0,0],[1,0,0]]);

/** IWrenchable: clockwise around the clicked axis, unchanged on the shaft axis. */
export function rotatedCreativeMotorFacing(facing, clickedFace) {
	const current = creativeMotorFacingIndex(facing), face = creativeMotorFaceIndex(clickedFace);
	if (current === undefined || face === undefined) return undefined;
	const cycles = { x: [1, 2, 0, 3], y: [2, 5, 3, 4], z: [1, 5, 0, 4] };
	const cycle = cycles[FACE_AXIS[face]], index = cycle.indexOf(current);
	return CREATIVE_MOTOR_FACINGS[index < 0 ? current : cycle[(index + 1) % 4]];
}

export function creativeMotorValueBoxCenter(facingDirection, blockFace) {
	const facing = creativeMotorFacingIndex(facingDirection), side = creativeMotorFaceIndex(blockFace);
	if (facing === undefined || side === undefined || FACE_AXIS[facing] === FACE_AXIS[side] || (FACE_AXIS[facing] !== "y" && side === 0)) return undefined;
	return Object.fromEntries(["x", "y", "z"].map((axis, i) => [axis, 0.5 + CREATIVE_MOTOR_NORMALS[side][i] * 4.5 / 16 - CREATIVE_MOTOR_NORMALS[facing][i] / 16]));
}

/** Whether a hit targets one of Java Create's visible Creative Motor value boxes. */
export function isCreativeMotorValueBox({ blockFace, faceLocation, facingDirection }) {
	const center = creativeMotorValueBoxCenter(facingDirection, blockFace);
	if (!center || ![faceLocation?.x, faceLocation?.y, faceLocation?.z].every(Number.isFinite)) return false;
	return Math.hypot(faceLocation.x-center.x, faceLocation.y-center.y, faceLocation.z-center.z) < 0.25;
}

/** Parse the positive magnitude field used by the Bedrock motor editor. */
export function parseCreativeMotorMagnitude(value) {
	if (typeof value !== "string" || !/^\d+$/.test(value.trim()))
		throw new TypeError("Speed magnitude must be a whole number");
	const magnitude = Number(value.trim());
	if (!Number.isSafeInteger(magnitude) || magnitude < CREATIVE_MOTOR_MIN_MAGNITUDE || magnitude > CREATIVE_MOTOR_MAX_MAGNITUDE)
		throw new RangeError(`Speed magnitude must be between ${CREATIVE_MOTOR_MIN_MAGNITUDE} and ${CREATIVE_MOTOR_MAX_MAGNITUDE} RPM`);
	return magnitude;
}

export function creativeMotorSpeed(direction, magnitude) {
	if (direction !== 1 && direction !== -1)
		throw new TypeError("Creative motor direction must be 1 or -1");
	if (!Number.isInteger(magnitude) || magnitude < CREATIVE_MOTOR_MIN_MAGNITUDE || magnitude > CREATIVE_MOTOR_MAX_MAGNITUDE)
		throw new RangeError(`Speed magnitude must be between ${CREATIVE_MOTOR_MIN_MAGNITUDE} and ${CREATIVE_MOTOR_MAX_MAGNITUDE} RPM`);
	return direction * magnitude;
}

/**
 * Modal-form dropdowns have returned both indexes and labels across Script API
 * versions. Accept each representation so choosing \"反转\" cannot silently
 * fall through to the positive direction.
 */
export function creativeMotorDirectionFromEditorValue(value) {
	if (value === 1 || value === true)
		return -1;
	if (value === 0 || value === false)
		return 1;
	if (typeof value !== "string")
		throw new TypeError("Creative Motor direction selection is invalid");
	const normalized = value.trim().toLowerCase();
	if (["1", "reverse", "反转"].includes(normalized))
		return -1;
	if (["0", "forward", "正转"].includes(normalized))
		return 1;
	throw new TypeError("Creative Motor direction selection is invalid");
}

/** Apply an editor nudge while retaining Java Create's non-zero value range. */
export function nudgeCreativeMotorSpeed(speed, delta) {
	if (!Number.isInteger(speed) || Math.abs(speed) > CREATIVE_MOTOR_MAX_SPEED)
		throw new RangeError(`Speed must be between ${CREATIVE_MOTOR_MIN_SPEED} and ${CREATIVE_MOTOR_MAX_SPEED} RPM`);
	if (![1, 32, -1, -32].includes(delta))
		throw new TypeError("Creative motor nudges must be ±1 or ±32 RPM");
	const magnitude = Math.max(1, Math.min(CREATIVE_MOTOR_MAX_SPEED, Math.abs(speed) + delta));
	return (speed < 0 ? -1 : 1) * magnitude;
}

/** Parse the exact signed RPM entered in the Bedrock wrench form. */
export function parseCreativeMotorSpeed(value) {
	if (typeof value !== "string" || !/^-?\d+$/.test(value.trim()))
		throw new TypeError("Speed must be a whole number");
	const speed = Number(value.trim());
	if (!Number.isSafeInteger(speed) || speed === 0 || speed < CREATIVE_MOTOR_MIN_SPEED || speed > CREATIVE_MOTOR_MAX_SPEED)
		throw new RangeError(`Speed must be between ${CREATIVE_MOTOR_MIN_SPEED} and ${CREATIVE_MOTOR_MAX_SPEED} RPM`);
	return speed;
}
