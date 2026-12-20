import { creativeMotorFaceIndex, creativeMotorFacingIndex, creativeMotorValueBoxCenter, CREATIVE_MOTOR_NORMALS } from "./creative-motor-configuration.js";

/** Java MotorValueBox anchor and top-panel roll, with a surface-safe depth. */
export function creativeMotorPanelPose(facingDirection, blockFace) {
	const face = creativeMotorFaceIndex(blockFace), facing = creativeMotorFacingIndex(facingDirection);
	const center = creativeMotorValueBoxCenter(facing, face);
	if (!center) return undefined;
	const position = { ...center }, normal = CREATIVE_MOTOR_NORMALS[face];
	// The Java value anchor sits half a pixel inside the casing. Our mesh has
	// depth, so place it just outside the 3..13px side wall to prevent occlusion.
	for (const [i, axis] of ["x", "y", "z"].entries()) if (normal[i])
		position[axis] = .5 + normal[i] * (5/16 + .005);
	// -AngleHelper.horizontalAngle(facing)+180, reduced to [-180,180].
	const roll = face === 1 && facing >= 2 ? [0, 0, 0, 180, -90, 90][facing] : 0;
	return { position, roll };
}
