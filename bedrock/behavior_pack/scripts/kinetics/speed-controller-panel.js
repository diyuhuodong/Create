import { creativeMotorFaceIndex, CREATIVE_MOTOR_NORMALS } from "./creative-motor-configuration.js";
import { axisForFacing } from "./simple-relay-parity.js";

export function speedControllerPanelPose(facing, blockFace) {
	const face = creativeMotorFaceIndex(blockFace);
	const axis = axisForFacing(facing) === "z" ? "z" : "x";
	if (face === undefined || face < 2 || axisForFacing(face) === axis) return undefined;
	const normal = CREATIVE_MOTOR_NORMALS[face];
	return {
		position: { x: 0.5 + normal[0] * 0.505, y: 11 / 16, z: 0.5 + normal[2] * 0.505 },
		roll: 0
	};
}

export function isSpeedControllerPanel(facing, blockFace, faceLocation) {
	const pose = speedControllerPanelPose(facing, blockFace);
	return Boolean(pose && [faceLocation?.x, faceLocation?.y, faceLocation?.z].every(Number.isFinite)
		&& Math.hypot(faceLocation.x - pose.position.x, faceLocation.y - pose.position.y, faceLocation.z - pose.position.z) < 0.25);
}
