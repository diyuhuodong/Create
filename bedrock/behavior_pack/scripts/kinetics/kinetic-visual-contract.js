export const KINETIC_VISUALS = Object.freeze({
	// The complete motor is one visual entity: root orientation, static casing,
	// control panel, and its one rotating Java SHAFT_HALF child.
	"createbedrock:creative_motor": { entityType: "createbedrock:creative_motor_visual", hidesBlock: true, usesFacing: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:shaft": { entityType: "createbedrock:shaft_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:andesite_encased_shaft": { entityType: "createbedrock:andesite_encased_shaft_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:brass_encased_shaft": { entityType: "createbedrock:brass_encased_shaft_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:metal_girder_encased_shaft": { entityType: "createbedrock:metal_girder_encased_shaft_visual", hidesBlock: true, usesGirderBraces: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:cogwheel": { entityType: "createbedrock:cogwheel_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:large_cogwheel": { entityType: "createbedrock:large_cogwheel_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:andesite_encased_cogwheel": { entityType: "createbedrock:andesite_encased_cogwheel_visual", hidesBlock: true, usesEndShafts: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:brass_encased_cogwheel": { entityType: "createbedrock:brass_encased_cogwheel_visual", hidesBlock: true, usesEndShafts: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:andesite_encased_large_cogwheel": { entityType: "createbedrock:andesite_encased_large_cogwheel_visual", hidesBlock: true, usesEndShafts: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:brass_encased_large_cogwheel": { entityType: "createbedrock:brass_encased_large_cogwheel_visual", hidesBlock: true, usesEndShafts: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:crushing_wheel": { entityType: "createbedrock:crushing_wheel_visual", hidesBlock: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:gearbox": { entityType: "createbedrock:gearbox_visual", hidesBlock: true, usesGearboxPorts: true },
	"createbedrock:vertical_gearbox": { entityType: "createbedrock:gearbox_visual", hidesBlock: true, usesGearboxPorts: true },
	"createbedrock:clutch": { entityType: "createbedrock:clutch_visual", hidesBlock: true, usesSplitShaftPorts: true },
	"createbedrock:gearshift": { entityType: "createbedrock:gearshift_visual", hidesBlock: true, usesSplitShaftPorts: true },
	"createbedrock:sequenced_gearshift": { entityType: "createbedrock:sequenced_gearshift_visual", hidesBlock: true, usesSplitShaftPorts: true },
	"createbedrock:rotation_speed_controller": { entityType: "createbedrock:rotation_speed_controller_visual", hidesBlock: true, usesControllerBracket: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:encased_chain_drive": { entityType: "createbedrock:encased_chain_drive_visual", hidesBlock: true, usesChainDriveState: true, usesPhase: true, usesJavaRotationOffset: true },
	"createbedrock:adjustable_chain_gearshift": { entityType: "createbedrock:adjustable_chain_gearshift_visual", hidesBlock: true, usesChainDriveState: true, usesPhase: true, usesJavaRotationOffset: true }
});

export const KINETIC_VISUAL_ENTITY_TYPES = Object.freeze([...new Set(Object.values(KINETIC_VISUALS)
	.map(visual => visual.entityType))]);

export function kineticVisualForBlock(typeId) {
	return KINETIC_VISUALS[typeId];
}

export function kineticVisualAxis(axis) {
	return ({ x: 0, y: 1, z: 2 })[axis] ?? 1;
}

// Mirrors KineticBlockEntityVisual.rotationOffset from Create Java. Alternating
// shafts/cogs receive 22.5 degrees; large cogs use an additional 11.25-degree
// tooth offset on the other parity so adjacent Java layouts visually mesh.
export function kineticVisualPhaseOffset(typeId, axis, location) {
	if (!Number.isInteger(location?.x) || !Number.isInteger(location?.y) || !Number.isInteger(location?.z))
		throw new TypeError("Kinetic visual phase offsets require an integer block location");
	const perpendicularSum = (axis === "x" ? 0 : location.x)
		+ (axis === "y" ? 0 : location.y)
		+ (axis === "z" ? 0 : location.z);
	if (perpendicularSum % 2 === 0)
		return 22.5;
	return typeId.endsWith("large_cogwheel") ? 11.25 : 0;
}

export function kineticVisualId(dimensionId, location) {
	if (typeof dimensionId !== "string" || !Number.isInteger(location?.x)
		|| !Number.isInteger(location?.y) || !Number.isInteger(location?.z))
		throw new TypeError("Kinetic visuals require a dimension and integer block location");
	return `${dimensionId}:${location.x}:${location.y}:${location.z}`;
}
