import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync, inflateSync } from "node:zlib";
import { bakeCrushingWheelInsert, sourceCrushingWheelCubes } from "./crushing-wheel-source.mjs";

const toolDirectory = dirname(fileURLToPath(import.meta.url));
const bedrockRoot = resolve(toolDirectory, "..");
const repositoryRoot = resolve(bedrockRoot, "..");

export const JAVA_MODELS = [
	{ name: "copper_backtank", source: "copper_backtank/block.json" },
	{ name: "netherite_backtank", source: "netherite_backtank/block.json" },
	// Toolbox colors share the Java mesh. Each block supplies its own `toolbox`
	// material instance, preserving the source silhouette without duplicating 16
	// geometries in the generated Bedrock pack.
	{ name: "toolbox", source: "toolbox/block.json", materialName: "toolbox" },
	{ name: "hand_crank", source: "hand_crank/block.json" },
	{ name: "shaft", source: "shaft.json", converter: "kinetic_component_visual_proxy" },
	{ name: "andesite_encased_shaft_visual", casing: "andesite", converter: "encased_shaft_visual_proxy" },
	{ name: "brass_encased_shaft_visual", casing: "brass", converter: "encased_shaft_visual_proxy" },
	// Java's girder-encased shaft is one perpendicular girder beam with a
	// rotating shaft through its bearing and optional vertical braces.
	{ name: "metal_girder_encased_shaft_visual", converter: "girder_encased_shaft_visual_proxy" },
	// Java's EncasedCogRenderer keeps the casing static, rotates a shaftless cog,
	// and conditionally adds one SHAFT_HALF on either axial face. Generate the
	// same whole-machine skeleton so Bedrock never has overlapping block/entity
	// gears or independently animated teeth and shafts.
	{ name: "andesite_encased_cogwheel_visual", casing: "andesite", converter: "encased_cogwheel_visual_proxy", large: false },
	{ name: "brass_encased_cogwheel_visual", casing: "brass", converter: "encased_cogwheel_visual_proxy", large: false },
	{ name: "andesite_encased_large_cogwheel_visual", casing: "andesite", converter: "encased_cogwheel_visual_proxy", large: true },
	{ name: "brass_encased_large_cogwheel_visual", casing: "brass", converter: "encased_cogwheel_visual_proxy", large: true },
	// Java renders the gearbox casing as a static block and adds four animated
	// SHAFT_HALF partials at runtime. Keep dedicated inventory models because the
	// item includes its two complete crossed axles while the placed block does not.
	{ name: "gearbox", source: "gearbox/block.json" },
	{ name: "gearbox_item", source: "gearbox/item.json" },
	{ name: "vertical_gearbox_item", source: "gearbox/item_vertical.json" },
	{ name: "gearbox_visual", converter: "gearbox_visual_proxy" },
	// Clutch and Gearshift are Java split shafts: a fixed powered/unpowered
	// casing plus two independently rotating SHAFT_HALF partials. Each Bedrock
	// visual is likewise one whole-machine skeleton with two RPM channels.
	{ name: "clutch_visual", converter: "controlled_transmission_visual_proxy", transmission: "clutch" },
	{ name: "gearshift_visual", converter: "controlled_transmission_visual_proxy", transmission: "gearshift" },
	{ name: "sequenced_gearshift_visual", converter: "controlled_transmission_visual_proxy", transmission: "sequenced_gearshift" },
	{ name: "rotation_speed_controller_visual", converter: "speed_controller_visual_proxy" },
	{ name: "encased_chain_drive_visual", converter: "chain_drive_visual_proxy", transmission: "encased_chain_drive" },
	{ name: "adjustable_chain_gearshift_visual", converter: "chain_drive_visual_proxy", transmission: "adjustable_chain_gearshift" },
	// The Java motor body is deliberately static while SHAFT_HALF rotates. In
	// Bedrock both parts live in one visual entity so its orientation, lifetime,
	// and animation are always a single coherent machine.
	{ name: "creative_motor", source: "creative_motor/block.json" },
	{ name: "creative_motor_vertical", source: "creative_motor/block_vertical.json" },
	{ name: "creative_motor_shaft", source: "shaft_half.json", converter: "creative_motor_shaft_proxy" },
	// Generates one complete entity geometry for each Java model variant, plus a
	// texture atlas containing the casing, panel, and shaft textures.
	{ name: "creative_motor_visual", converter: "creative_motor_visual_proxy" },
	{ name: "cogwheel", source: "cogwheel.json", converter: "kinetic_component_visual_proxy" },
	{ name: "large_cogwheel", source: "large_cogwheel.json", converter: "kinetic_component_visual_proxy" },
	{ name: "water_wheel", source: "water_wheel/block.json" },
	{ name: "millstone", source: "millstone/block.json" },
	{ name: "mechanical_press", source: "mechanical_press/block.json" },
	{ name: "mechanical_crafter", source: "mechanical_crafter/item.json" },
	{
		name: "clockwork_bearing",
		source: "bearing/block.json",
		textureOverrides: { back: "create:block/gearbox", side: "create:block/clockwork_bearing_side" }
	},
	{ name: "controls", source: "controls/item.json" },
	{ name: "contraption_controls", source: "contraption_controls/item.json" },
	{ name: "cart_assembler", source: "cart_assembler/block.json" },
	{ name: "minecart_anchor", source: "cart_assembler/minecart_anchor.json" },
	{ name: "sticker", source: "sticker/block.json" },
	{ name: "clipboard", source: "clipboard/block_empty.json" },
	{ name: "schematic_table", source: "schematic_table.json" },
	{ name: "schematicannon", source: "schematicannon/block.json" },
	{ name: "mechanical_plough", source: "mechanical_plough.json" },
	{
		name: "mechanical_drill",
		source: "mechanical_drill/block.json",
		textureOverrides: {
			"4": "create:block/mechanical_drill_top",
			"10": "create:block/andesite_casing_very_short",
			gearbox: "create:block/gearbox",
			gearbox_top: "create:block/gearbox_top"
		}
	},
	{ name: "deployer", source: "deployer/item.json" },
	{ name: "mechanical_harvester", source: "mechanical_harvester/item.json" },
	{ name: "mechanical_arm", source: "mechanical_arm/block.json" },
	{ name: "mechanical_roller", source: "mechanical_roller/block.json" },
	{ name: "piston_extension_pole", source: "piston_extension_pole.json" },
	{
		name: "mechanical_piston",
		source: "mechanical_piston/normal/block.json",
		textureOverrides: { "0": "create:block/andesite_casing", "1": "create:block/piston_bottom", "2": "create:block/gearbox", "6": "create:block/andesite_casing_piston" }
	},
	{ name: "mechanical_piston_head", source: "mechanical_piston/normal/head.json" },
	{ name: "rope_pulley", source: "rope_pulley/block.json" },
	{ name: "hose_pulley", source: "hose_pulley/block.json" },
	{ name: "elevator_pulley", source: "elevator_pulley/block.json" },
	{ name: "rope", source: "rope_pulley/rope.json" },
	{ name: "pulley_magnet", source: "rope_pulley/pulley_magnet.json" },
	{ name: "gantry_carriage", source: "gantry_carriage/horizontal.json" },
	{ name: "gantry_shaft", source: "gantry_shaft/block_single.json" },
	{ name: "portable_storage_interface", source: "portable_storage_interface/item.json" },
	{ name: "basin", source: "basin/block.json" },
	{
		name: "encased_fan",
		source: "encased_fan/block.json",
		textureOverrides: {
			"3": "create:block/funnel/andesite_funnel_frame",
			back: "create:block/gearbox",
			fan_casing: "create:block/fan_casing",
			fan_side: "create:block/fan_side"
		}
	},
	{
		name: "mechanical_mixer",
		source: "mechanical_mixer/block.json",
		textureOverrides: {
			"2": "create:block/gearbox_top",
			"4": "create:block/mixer_base_side",
			"11": "create:block/mechanical_press_top"
		}
	},
	{
		name: "mechanical_saw",
		source: "mechanical_saw/horizontal.json",
		textureOverrides: {
			andesite_casing_short: "create:block/andesite_casing_short",
			encased_belt: "create:block/encased_chain_drive",
			gearbox: "create:block/gearbox",
			gearbox_top: "create:block/gearbox_top",
			slit: "create:block/mechanical_saw_top_no_slot"
		}
	},
	{ name: "turntable", source: "turntable.json" },
	{
		name: "sail_frame",
		source: "sail_frame.json",
		textureOverrides: { "1": "create:block/sail/frame" }
	},
	{
		name: "white_sail",
		source: "white_sail.json",
		textureOverrides: {
			"0": "create:block/sail/canvas_white",
			"1": "create:block/sail/frame"
		}
	},
	{
		name: "nozzle",
		source: "nozzle/block.json",
		textureOverrides: {
			"3": "create:block/net",
			back: "create:block/gearbox"
		}
	},
	{
		name: "andesite_table_cloth",
		source: "table_cloth/block.json",
		textureOverrides: { "0": "create:block/table_cloth/andesite" }
	},
	{
		name: "brass_table_cloth",
		source: "table_cloth/block.json",
		textureOverrides: { "0": "create:block/table_cloth/brass" }
	},
	{
		name: "copper_table_cloth",
		source: "table_cloth/block.json",
		textureOverrides: { "0": "create:block/table_cloth/copper" }
	},
	{
		name: "metal_bracket",
		source: "bracket/item.json",
		textureOverrides: {
			plate: "create:block/bracket_plate_metal",
			bracket: "create:block/bracket_metal"
		}
	},
	{
		name: "wooden_bracket",
		source: "bracket/item.json",
		textureOverrides: {
			plate: "create:block/bracket_plate_wooden",
			bracket: "create:block/bracket_wooden"
		}
	},
	{ name: "metal_girder", source: "metal_girder/item.json" },
	{ name: "metal_girder_pole", source: "metal_girder/block_pole.json" },
	{ name: "metal_girder_x", source: "metal_girder/block_x.json" },
	{ name: "metal_girder_z", source: "metal_girder/block_z.json" },
	{ name: "metal_girder_cross", source: "metal_girder/block_cross.json" },
	{ name: "metal_girder_x_top", base: "block_x.json", braces: ["block_top.json"], converter: "girder_connected_proxy" },
	{ name: "metal_girder_x_bottom", base: "block_x.json", braces: ["block_bottom.json"], converter: "girder_connected_proxy" },
	{ name: "metal_girder_x_top_bottom", base: "block_x.json", braces: ["block_top.json", "block_bottom.json"], converter: "girder_connected_proxy" },
	{ name: "metal_girder_z_top", base: "block_z.json", braces: ["block_top.json"], converter: "girder_connected_proxy" },
	{ name: "metal_girder_z_bottom", base: "block_z.json", braces: ["block_bottom.json"], converter: "girder_connected_proxy" },
	{ name: "metal_girder_z_top_bottom", base: "block_z.json", braces: ["block_top.json", "block_bottom.json"], converter: "girder_connected_proxy" },
	{ name: "depot", source: "depot/block.json" },
	{ name: "belt", source: "belt/middle.json" },
	{ name: "belt_start", source: "belt/start.json" },
	{ name: "belt_end", source: "belt/end.json" },
	{ name: "chute", source: "chute/block.json" },
	{ name: "fluid_tank", source: "fluid_tank/block_single_window.json" },
	{ name: "fluid_tank_bottom", source: "fluid_tank/block_bottom_window.json" },
	{ name: "fluid_tank_middle", source: "fluid_tank/block_middle_window.json" },
	{ name: "fluid_tank_top", source: "fluid_tank/block_top_window.json" },
	{
		name: "crushing_wheel",
		source: "crushing_wheel/crushing_wheel.obj",
		converter: "crushing_wheel_proxy"
	},
	{ name: "crushing_wheel_controller", converter: "crushing_wheel_controller_proxy" },
	{
		name: "blaze_burner",
		source: "blaze_burner/item.obj",
		converter: "blaze_burner_proxy"
	},
	{ name: "fluid_pipe", source: "fluid_pipe/item.json" },
	{ name: "cardboard_block", source: "cardboard_block.json" },
	{ name: "bound_cardboard_block", source: "bound_cardboard_block.json" },
	{ name: "experience_block", source: "experience_block.json" },
	{
		name: "framed_glass_trapdoor_bottom",
		source: "framed_glass_trapdoor/block_bottom.json",
		textureOverrides: {
			"0": "create:block/glass_door_side",
			"1": "create:block/palettes/framed_glass"
		}
	},
	{
		name: "framed_glass_trapdoor_top",
		source: "framed_glass_trapdoor/block_top.json",
		textureOverrides: {
			"0": "create:block/glass_door_side",
			"1": "create:block/palettes/framed_glass"
		}
	},
	{
		name: "framed_glass_trapdoor_open",
		source: "framed_glass_trapdoor/block_open.json",
		textureOverrides: {
			"0": "create:block/glass_door_side",
			"1": "create:block/palettes/framed_glass"
		}
	},
	{
		name: "andesite_ladder",
		source: "ladder.json",
		textureOverrides: {
			"0": "create:block/ladder_andesite_hoop",
			"1": "create:block/ladder_andesite"
		}
	},
	{
		name: "brass_ladder",
		source: "ladder.json",
		textureOverrides: {
			"0": "create:block/ladder_brass_hoop",
			"1": "create:block/ladder_brass"
		}
	},
	{
		name: "copper_ladder",
		source: "ladder.json",
		textureOverrides: {
			"0": "create:block/ladder_copper_hoop",
			"1": "create:block/ladder_copper"
		}
	},
	{
		name: "andesite_scaffolding",
		source: "scaffold/block.json",
		textureOverrides: {
			inside: "create:block/scaffold/andesite_scaffold_inside",
			side: "create:block/scaffold/andesite_scaffold",
			top: "create:block/funnel/andesite_funnel_frame"
		}
	},
	{
		name: "brass_scaffolding",
		source: "scaffold/block.json",
		textureOverrides: {
			inside: "create:block/scaffold/brass_scaffold_inside",
			side: "create:block/scaffold/brass_scaffold",
			top: "create:block/funnel/brass_funnel_frame"
		}
	},
	{
		name: "copper_scaffolding",
		source: "scaffold/block.json",
		textureOverrides: {
			inside: "create:block/scaffold/copper_scaffold_inside",
			side: "create:block/scaffold/copper_scaffold",
			top: "create:block/funnel/copper_funnel_frame"
		}
	},
	{ name: "encased_fluid_pipe", source: "encased_fluid_pipe/block_open.json" },
	{ name: "glass_fluid_pipe", source: "fluid_pipe/window.json" },
	{ name: "fluid_valve", source: "fluid_valve/item.json" },
	{ name: "item_drain", source: "item_drain.json" },
	{ name: "portable_fluid_interface", source: "portable_fluid_interface/block.json" },
	{ name: "smart_fluid_pipe", source: "smart_fluid_pipe/item.json" },
	{ name: "spout", source: "spout/item.json" },
	{ name: "mechanical_pump", source: "mechanical_pump/block.json" },
	{
		name: "andesite_funnel",
		source: "funnel/block_vertical_filterless.json",
		textureOverrides: {
			base: "create:block/funnel/andesite_funnel",
			direction: "create:block/funnel/andesite_funnel_pull",
			frame: "create:block/funnel/andesite_funnel_frame",
			redstone: "create:block/funnel/andesite_funnel_unpowered"
		}
	},
	{
		name: "mechanical_bearing",
		source: "bearing/block.json",
		textureOverrides: {
			back: "create:block/gearbox",
			side: "create:block/mechanical_bearing_side"
		}
	},
	{ name: "redstone_analog_lever", source: "analog_lever/block.json", materialName: "redstone_surface" },
	{ name: "redstone_content_observer", source: "content_observer/block.json", materialName: "redstone_surface" },
	{ name: "redstone_powered_latch", source: "diodes/latch_off.json", materialName: "redstone_surface" },
	{ name: "redstone_pulse_extender", source: "diodes/pulse_extender.json", materialName: "redstone_surface" },
	{ name: "redstone_pulse_repeater", source: "diodes/pulse_repeater.json", materialName: "redstone_surface" },
	{ name: "redstone_pulse_timer", source: "diodes/pulse_timer.json", materialName: "redstone_surface" },
	{ name: "redstone_contact", source: "redstone_contact/block.json", materialName: "redstone_surface" },
	{ name: "elevator_contact", source: "elevator_contact/block.json", materialName: "elevator_contact" },
	{ name: "redstone_link", source: "redstone_link/receiver.json", materialName: "redstone_surface" },
	{ name: "redstone_requester", source: "redstone_requester/block.json", materialName: "redstone_surface" },
	{ name: "redstone_rotation_speed_controller", source: "rotation_speed_controller/block.json", materialName: "redstone_surface" },
	{ name: "redstone_display_link", source: "display_link/block.json", materialName: "redstone_surface" },
	{ name: "redstone_nixie_tube", source: "nixie_tube/block.json", materialName: "redstone_surface" },
	{ name: "redstone_stock_link", source: "stock_link/block_horizontal.json", materialName: "redstone_surface" },
	{ name: "redstone_lectern_controller", converter: "lectern_controller_proxy" },
	{ name: "desk_bell", source: "desk_bell/block.json" },
	{ name: "desk_bell_powered", source: "desk_bell/block_powered.json" },
	{ name: "stockpile_switch_wall", source: "threshold_switch/block_wall.json" },
	{ name: "stockpile_switch_floor", source: "threshold_switch/block_floor.json" },
	{ name: "stockpile_switch_ceiling", source: "threshold_switch/block_ceiling.json" },
	{ name: "display_board", source: "display_board/block.json" },
	{ name: "placard", source: "placard.json" },
	{ name: "stock_ticker", source: "stock_ticker.json" },
	{ name: "copycat_base", source: "copycat_base/block.json", converter: "full_cube_proxy" },
	{ name: "copycat_panel", source: "copycat_base/panel.json" },
	{ name: "copycat_step", source: "copycat_base/step.json" },
	{
		name: "copycat_bars",
		source: "copycat_panel/bars.json",
		textureOverrides: { edge: "create:block/copycat_base" }
	},
	{
		name: "copycat_bars_vertical",
		source: "copycat_panel/bars_vertical.json",
		textureOverrides: { edge: "create:block/copycat_base" }
	},
	{
		name: "rose_quartz_lamp",
		source: "rose_quartz_lamp.json",
		sourceRoot: "src/generated/resources/assets/create/models/block",
		converter: "full_cube_proxy"
	},
	...[
		"brass_block",
		"refined_radiance_casing",
		"shadow_steel_casing",
		"rose_quartz_tiles",
		"small_rose_quartz_tiles"
	].map(name => ({
		name,
		source: `${name}.json`,
		sourceRoot: "src/generated/resources/assets/create/models/block",
		converter: "full_cube_proxy"
	})),
	...[
		"andesite_alloy_block",
		"deepslate_zinc_ore",
		"raw_zinc_block",
		"zinc_ore"
	].map(name => ({
		name,
		source: `${name}.json`,
		sourceRoot: "src/generated/resources/assets/create/models/block",
		converter: "full_cube_proxy"
	})),
	...[
		"rose_quartz_block",
		"weathered_iron_block"
	].map(name => ({
		name,
		source: `${name}.json`,
		sourceRoot: "src/generated/resources/assets/create/models/block",
		converter: "cube_column_proxy"
	})),
	{
		name: "railway_casing",
		source: "railway_casing.json",
		sourceRoot: "src/generated/resources/assets/create/models/block",
		converter: "cube_column_proxy"
	},
	{ name: "cuckoo_clock", source: "cuckoo_clock/block.json" },
	{ name: "peculiar_bell", source: "peculiar_bell.json" },
	{ name: "haunted_bell", source: "haunted_bell.json" },
	...[
		"andesite_door",
		"brass_door",
		"copper_door",
		"framed_glass_door",
		"train_door"
	].flatMap(name => ["bottom", "top"].map(half => ({ name: `${name}_${half}`, source: `${name}/block_${half}.json` }))),
	...["small", "medium", "large"].flatMap(size => [
		{ name: `steam_whistle_${size}_floor`, source: `steam_whistle/block_${size}_floor.json` },
		{ name: `steam_whistle_extension_${size}`, source: `steam_whistle/extension/${size}_single.json` }
	]),
	...[
		["speedometer", "speedometer"],
		["stressometer", "stressometer"]
	].flatMap(([name, gauge]) => Array.from({ length: 16 }, (_, level) => ({
		name: `${name}_gauge_${level}`,
		converter: "gauge_proxy",
		gauge,
		level
	})))
];

export function plannedGeometryIdentifiers() {
	const identifiers = new Set(JAVA_MODELS.map(entry => `geometry.createbedrock.${entry.name}`));
	for (const entry of JAVA_MODELS) {
		if (entry.converter === "encased_cogwheel_visual_proxy")
			identifiers.add(`geometry.createbedrock.${entry.name}_item`);
		if (entry.converter === "girder_encased_shaft_visual_proxy")
			identifiers.add(`geometry.createbedrock.${entry.name}_item`);
		if (entry.converter === "controlled_transmission_visual_proxy")
			identifiers.add(`geometry.createbedrock.${entry.transmission}_item`);
		if (entry.converter === "chain_drive_visual_proxy")
			identifiers.add(`geometry.createbedrock.${entry.transmission}_item`);
		if (entry.converter === "speed_controller_visual_proxy")
			identifiers.add("geometry.createbedrock.rotation_speed_controller_item");
		if (!entry.name.startsWith("fluid_tank"))
			continue;
		for (const level of [1, 2, 3, 4])
			identifiers.add(`geometry.createbedrock.${entry.name}_level_${level}`);
	}
	return identifiers;
}

function materialName(texturePath) {
	return basename(texturePath).replace(/[^a-zA-Z0-9_]/g, "_");
}

function resolveTexture(reference, textures, overrides, seen = new Set()) {
	if (typeof reference !== "string")
		throw new TypeError("Java model face textures must be strings");
	if (!reference.startsWith("#"))
		return reference;

	const key = reference.slice(1);
	if (seen.has(key))
		throw new Error(`Circular Java texture reference: ${[...seen, key].join(" -> ")}`);
	const resolved = overrides[key] ?? textures[key];
	if (!resolved)
		throw new Error(`Unresolved Java texture variable #${key}`);
	seen.add(key);
	return resolveTexture(resolved, textures, overrides, seen);
}

function convertFace(face, textures, textureOverrides, materialOverride) {
	// Java's block-model format permits omitted UVs. The affected Create model
	// is a full 16×16 experience block, so its inherited full-texture default
	// maps directly to this Bedrock face representation.
	if (face.uv !== undefined && (!Array.isArray(face.uv) || face.uv.length !== 4))
		throw new TypeError("Java model face UVs must contain four coordinates when present");
	const [left, top, right, bottom] = face.uv ?? [0, 0, 16, 16];
	const converted = {
		material_instance: materialOverride ?? materialName(resolveTexture(face.texture, textures, textureOverrides)),
		uv: [left, top],
		uv_size: [right - left, bottom - top]
	};
	if (face.rotation !== undefined)
		converted.uv_rotation = face.rotation;
	return converted;
}

function convertRotation(rotation) {
	if (!rotation)
		return {};
	if (!Number.isFinite(rotation.angle) || !["x", "y", "z"].includes(rotation.axis) || !Array.isArray(rotation.origin))
		throw new TypeError("Unsupported Java element rotation");

	const converted = {
		pivot: [rotation.origin[0] - 8, rotation.origin[1], rotation.origin[2] - 8],
		rotation: [0, 0, 0]
	};
	converted.rotation[["x", "y", "z"].indexOf(rotation.axis)] = rotation.angle;
	return converted;
}

function modelParts(model) {
	const parts = [];
	if (Array.isArray(model?.elements))
		parts.push({ elements: model.elements, textures: model.textures ?? {} });
	for (const child of Object.values(model?.children ?? {})) {
		if (!Array.isArray(child?.elements))
			continue;
		parts.push({
			elements: child.elements,
			textures: { ...(model.textures ?? {}), ...(child.textures ?? {}) }
		});
	}
	return parts;
}

export function convertJavaModel({ identifier, model, textureOverrides = {}, materialName: materialOverride }) {
	const parts = modelParts(model);
	if (!identifier || parts.length === 0)
		throw new TypeError("Java model conversion requires an identifier and elements");
	const textureSize = model.texture_size ?? [16, 16];
	if (!Array.isArray(textureSize) || textureSize.length !== 2)
		throw new TypeError("Java model texture_size must contain width and height");

	const cubes = parts.flatMap(part => part.elements.map(element => {
		if (!Array.isArray(element.from) || !Array.isArray(element.to))
			throw new TypeError("Java model elements require from and to coordinates");
		const uv = Object.fromEntries(Object.entries(element.faces ?? {})
			.map(([direction, face]) => [direction, convertFace(face, part.textures, textureOverrides, materialOverride)]));
		return {
			origin: [element.from[0] - 8, element.from[1], element.from[2] - 8],
			size: element.to.map((coordinate, index) => coordinate - element.from[index]),
			uv,
			...convertRotation(element.rotation)
		};
	}));

	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: textureSize[0],
				texture_height: textureSize[1],
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{ name: "java_model", pivot: [0, 0, 0], cubes }]
		}]
	};
}

// Generated Create models such as rose_quartz_lamp intentionally inherit
// Minecraft's cube_all parent rather than duplicating six faces. Bedrock
// geometry has no equivalent parent inheritance, so retain the exact cube
// shape in a named geometry while the block definition supplies the Java
// texture through its `all` material instance.
export function convertFullCubeParent({ identifier, model }) {
	if (!(["minecraft:block/cube_all", "block/cube_all"].includes(model?.parent)) || typeof model?.textures?.all !== "string")
		throw new TypeError("Full-cube proxy requires a Java minecraft:block/cube_all model with an all texture");
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{
				name: "java_cube_all",
				pivot: [0, 0, 0],
				cubes: [cube([-8, 0, -8], [16, 16, 16], "all")]
			}]
		}]
	};
}

export function convertCubeColumnParent({ identifier, model }) {
	if (model?.parent !== "minecraft:block/cube_column"
		|| typeof model?.textures?.end !== "string"
		|| typeof model?.textures?.side !== "string")
		throw new TypeError("Cube-column proxy requires a Java minecraft:block/cube_column model with end and side textures");
	const column = cube([-8, 0, -8], [16, 16, 16], "side");
	column.uv.up.material_instance = "end";
	column.uv.down.material_instance = "end";
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{ name: "java_cube_column", pivot: [0, 0, 0], cubes: [column] }]
		}]
	};
}

function face(material, uv = [0, 0], uvSize = [16, 16]) {
	return { material_instance: material, uv, uv_size: uvSize };
}

function cube(origin, size, material, rotation) {
	return {
		origin,
		size,
		uv: Object.fromEntries(["north", "south", "east", "west", "up", "down"].map(direction => [direction, face(material)])),
		...(rotation ? { pivot: [0, 8, 0], rotation } : {})
	};
}

// Static item/block geometry must fit Bedrock's 30px envelope. The animated
// entity retains Java's full 34.250432px footprint and source surface layout.
const CRUSHING_WHEEL_SOURCE = Object.freeze({
	staticFootprintScale: 29.5 / 36,
	insertTextureSize: 16
});

function assertCrushingWheelObj(source) {
	if (typeof source !== "string" || !/^v\s/m.test(source) || !/^f\s/m.test(source) || !/^usemtl\s/m.test(source))
		throw new TypeError("Crushing Wheel OBJ must contain vertices, faces, and material groups");
}

const KINETIC_COMPONENT_ATLAS_TEXTURES = Object.freeze([
	"axis", "axis_top", "cogwheel_axis", "cogwheel", "large_cogwheel",
	"andesite_casing", "gearbox", "brass_casing", "brass_gearbox",
	"andesite_encased_cogwheel_side", "andesite_encased_cogwheel_side_connected",
	"brass_encased_cogwheel_side", "brass_encased_cogwheel_side_connected",
	"stripped_spruce_log_top", "stripped_dark_oak_log_top", "girder"
]);
const KINETIC_COMPONENT_TEXTURE_SIZES = Object.freeze({
	axis: 16,
	axis_top: 16,
	cogwheel_axis: 16,
	cogwheel: 32,
	large_cogwheel: 32,
	andesite_casing: 16,
	gearbox: 16,
	brass_casing: 16,
	brass_gearbox: 16,
	andesite_encased_cogwheel_side: 16,
	andesite_encased_cogwheel_side_connected: 32,
	brass_encased_cogwheel_side: 16,
	brass_encased_cogwheel_side_connected: 32,
	stripped_spruce_log_top: 16,
	stripped_dark_oak_log_top: 16,
	girder: 32
});
const KINETIC_COMPONENT_ATLAS_TILE_SIZE = 32;

function kineticComponentAtlasFace(faceDefinition, textures) {
	const texture = materialName(resolveTexture(faceDefinition.texture, textures, {}));
	const textureIndex = KINETIC_COMPONENT_ATLAS_TEXTURES.indexOf(texture);
	if (textureIndex < 0)
		throw new RangeError(`Kinetic component visual cannot atlas Java texture ${texture}`);
	const scale = KINETIC_COMPONENT_ATLAS_TILE_SIZE / KINETIC_COMPONENT_TEXTURE_SIZES[texture];
	const converted = convertFace(faceDefinition, textures, {}, "default");
	converted.uv = [textureIndex * KINETIC_COMPONENT_ATLAS_TILE_SIZE + converted.uv[0] * scale, converted.uv[1] * scale];
	converted.uv_size = converted.uv_size.map(value => value * scale);
	return converted;
}

function kineticComponentAtlasCube(element, textures) {
	if (!Array.isArray(element?.from) || !Array.isArray(element?.to))
		throw new TypeError("Kinetic component visual requires Java model element bounds");
	return {
		origin: [element.from[0] - 8, element.from[1], element.from[2] - 8],
		size: element.to.map((coordinate, index) => coordinate - element.from[index]),
		uv: Object.fromEntries(Object.entries(element.faces ?? {})
			.map(([direction, faceDefinition]) => [direction, kineticComponentAtlasFace(faceDefinition, textures)])),
		...convertRotation(element.rotation)
	};
}

// Shaft and cog models are copied directly from Create Java, but Bedrock entity
// rendering needs one texture and a stable parent/child transform. The root owns
// axis orientation while the child owns the complete rotating assembly, so the
// axle, hub and teeth can never drift apart or inherit conflicting Euler angles.
export function convertKineticComponentVisual({ identifier, model }) {
	if (!identifier || modelParts(model).length === 0)
		throw new TypeError("Kinetic component visual conversion requires an identifier and Java model elements");
	const cubes = modelParts(model).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				texture_height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				visible_bounds_width: 3,
				visible_bounds_height: 3,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "kinetic_visual_root", pivot: [0, 8, 0] },
				{ name: "kinetic_visual_rotor", parent: "kinetic_visual_root", pivot: [0, 8, 0], cubes }
			]
		}]
	};
}

// Java keeps an Encased Shaft's casing in the block model and renders the
// shaft through the kinetic renderer. Bedrock needs both pieces in one entity
// so the fixed casing and rotating shaft always share an axis and lifecycle.
export function convertEncasedShaftVisual({ identifier, casingModel, shaftModel }) {
	if (!identifier || modelParts(casingModel).length === 0 || modelParts(shaftModel).length === 0)
		throw new TypeError("Encased Shaft visual conversion requires an identifier, casing elements, and shaft elements");
	const casingCubes = modelParts(casingModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const shaftCubes = modelParts(shaftModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				texture_height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				visible_bounds_width: 3,
				visible_bounds_height: 3,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "kinetic_visual_root", pivot: [0, 8, 0] },
				{ name: "encased_shaft_casing", parent: "kinetic_visual_root", pivot: [0, 8, 0], cubes: casingCubes },
				{ name: "kinetic_visual_rotor", parent: "kinetic_visual_root", pivot: [0, 8, 0], cubes: shaftCubes }
			]
		}]
	};
}

// GirderEncasedShaftBlock's generated multipart state uses block.json for a
// Z-axis shaft, rotates that part 90 degrees around Y for X, and independently
// adds block_top/block_bottom. Keep the complete assembly in one entity: the
// root changes the horizontal axis, the girder and braces stay fixed, and the
// Java shaft is the only rotating child.
export function convertGirderEncasedShaftVisual({ identifier, casingModel, topModel, bottomModel, shaftModel }) {
	if (!identifier || modelParts(casingModel).length === 0 || modelParts(topModel).length === 0
		|| modelParts(bottomModel).length === 0 || modelParts(shaftModel).length === 0)
		throw new TypeError("Metal Girder Encased Shaft conversion requires casing, top, bottom, and shaft elements");
	const cubes = model => modelParts(model).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const casingCubes = cubes(casingModel);
	const topCubes = cubes(topModel);
	const bottomCubes = cubes(bottomModel);
	const shaftCubes = cubes(shaftModel);
	const description = {
		texture_width: KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE,
		texture_height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
		visible_bounds_width: 3,
		visible_bounds_height: 3,
		visible_bounds_offset: [0, 0.5, 0]
	};
	return {
		visual: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier, ...description },
				bones: [
					{ name: "girder_visual_root", pivot: [0, 8, 0] },
					{ name: "girder_visual_casing", parent: "girder_visual_root", pivot: [0, 8, 0], cubes: casingCubes },
					{ name: "girder_visual_top_brace", parent: "girder_visual_root", pivot: [0, 8, 0], cubes: topCubes },
					{ name: "girder_visual_bottom_brace", parent: "girder_visual_root", pivot: [0, 8, 0], cubes: bottomCubes },
					{ name: "girder_visual_shaft_orientation", parent: "girder_visual_root", pivot: [0, 8, 0], rotation: [90, 0, 0] },
					{ name: "kinetic_visual_rotor", parent: "girder_visual_shaft_orientation", pivot: [0, 8, 0], cubes: shaftCubes }
				]
			}]
		},
		item: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier: `${identifier}_item`, ...description },
				bones: [
					{ name: "girder_item_root", pivot: [0, 8, 0] },
					{ name: "girder_item_casing", parent: "girder_item_root", pivot: [0, 8, 0], cubes: casingCubes },
					{ name: "girder_item_shaft_orientation", parent: "girder_item_root", pivot: [0, 8, 0], rotation: [90, 0, 0] },
					{ name: "girder_item_shaft", parent: "girder_item_shaft_orientation", pivot: [0, 8, 0], cubes: shaftCubes }
				]
			}]
		}
	};
}

// A single geometry contains all four Java casing states. A lightweight
// animation selects exactly one casing and independently reveals the two
// rotating SHAFT_HALF children from TOP_SHAFT/BOTTOM_SHAFT entity properties.
export function convertEncasedCogwheelVisual({ identifier, casingModels, cogModel, shaftModel, itemModel }) {
	if (!identifier || !casingModels || modelParts(cogModel).length === 0
		|| modelParts(shaftModel).length === 0 || modelParts(itemModel).length === 0)
		throw new TypeError("Encased Cogwheel visual conversion requires an identifier, four casings, cog, shaft-half, and item models");
	const casingEntries = ["none", "top", "bottom", "top_bottom"].map(name => {
		const model = casingModels[name];
		if (modelParts(model).length === 0)
			throw new TypeError(`Encased Cogwheel visual is missing the ${name} casing model`);
		return {
			name,
			cubes: modelParts(model).flatMap(part => part.elements
				.map(element => kineticComponentAtlasCube(element, part.textures)))
		};
	});
	const cogCubes = modelParts(cogModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const shaftCubes = modelParts(shaftModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const itemCubes = modelParts(itemModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const description = {
		texture_width: KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE,
		texture_height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
		visible_bounds_width: 4,
		visible_bounds_height: 3,
		visible_bounds_offset: [0, 0.5, 0]
	};
	return {
		visual: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier, ...description },
				bones: [
					{ name: "kinetic_visual_root", pivot: [0, 8, 0] },
					...casingEntries.map(({ name, cubes }) => ({
						name: `encased_cogwheel_casing_${name}`,
						parent: "kinetic_visual_root",
						pivot: [0, 8, 0],
						cubes
					})),
					{ name: "kinetic_visual_rotor", parent: "kinetic_visual_root", pivot: [0, 8, 0], cubes: cogCubes },
					{ name: "encased_cogwheel_top_orientation", parent: "kinetic_visual_rotor", pivot: [0, 8, 0], rotation: [90, 0, 0] },
					{ name: "encased_cogwheel_top_shaft", parent: "encased_cogwheel_top_orientation", pivot: [0, 8, 0], cubes: shaftCubes },
					{ name: "encased_cogwheel_bottom_orientation", parent: "kinetic_visual_rotor", pivot: [0, 8, 0], rotation: [-90, 0, 0] },
					{ name: "encased_cogwheel_bottom_shaft", parent: "encased_cogwheel_bottom_orientation", pivot: [0, 8, 0], cubes: shaftCubes }
				]
			}]
		},
		item: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier: `${identifier}_item`, ...description },
				bones: [{ name: "encased_cogwheel_item", pivot: [0, 8, 0], cubes: itemCubes }]
			}]
		}
	};
}

const GEARBOX_PORTS = Object.freeze([
	// Bedrock bones reverse X/Y Euler signs and yaw-zero entities map local
	// +Z to world north. These are world-facing ports, not Java Euler angles.
	{ name: "down", axis: "y", rotation: [-90, 0, 0] },
	{ name: "up", axis: "y", rotation: [90, 0, 0] },
	{ name: "north", axis: "z", rotation: [0, 0, 0] },
	{ name: "south", axis: "z", rotation: [0, 180, 0] },
	{ name: "west", axis: "x", rotation: [0, -90, 0] },
	{ name: "east", axis: "x", rotation: [0, 90, 0] }
]);

const GEARBOX_CASING_ROTATIONS = Object.freeze({
	x: [0, 0, 90],
	y: [0, 0, 0],
	z: [90, 0, 0]
});

// Bedrock custom-block faces can occlude an entity that only draws Java's
// SHAFT_HALF inside the block volume. Render the Java casing and all four
// half-shafts as one skeleton, just like the Creative Motor whole-machine
// visual, so the one-pixel shaft reveal remains visible without extending the
// shaft beyond Java's block boundary.
export function convertGearboxVisual({ identifierPrefix, casingModel, shaftModel }) {
	if (!identifierPrefix || modelParts(casingModel).length === 0 || modelParts(shaftModel).length === 0)
		throw new TypeError("Gearbox visual conversion requires an identifier prefix plus Java casing and shaft-half elements");
	const casingCubes = modelParts(casingModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	const shaftCubes = modelParts(shaftModel).flatMap(part => part.elements
		.map(element => kineticComponentAtlasCube(element, part.textures)));
	return Object.fromEntries(["x", "y", "z"].map(boxAxis => [boxAxis, {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier: `${identifierPrefix}_${boxAxis}`,
				texture_width: KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				texture_height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
				visible_bounds_width: 3,
				visible_bounds_height: 3,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "gearbox_root", pivot: [0, 8, 0] },
				{ name: "gearbox_casing_orientation", parent: "gearbox_root", pivot: [0, 8, 0], rotation: GEARBOX_CASING_ROTATIONS[boxAxis] },
				{ name: "gearbox_casing", parent: "gearbox_casing_orientation", pivot: [0, 8, 0], cubes: casingCubes },
				...GEARBOX_PORTS.filter(port => port.axis !== boxAxis).flatMap(port => [
					{ name: `gearbox_${port.name}_orientation`, parent: "gearbox_root", pivot: [0, 8, 0], rotation: port.rotation },
					{ name: `gearbox_${port.name}_shaft`, parent: `gearbox_${port.name}_orientation`, pivot: [0, 8, 0], cubes: shaftCubes }
				])
			]
		}]
	}]));
}

const CONTROLLED_TRANSMISSION_ATLAS_TEXTURES = Object.freeze([
	"axis", "axis_top", "gearbox", "andesite_funnel_frame",
	"clutch_off", "clutch_on", "gearshift_off", "gearshift_on",
	"brass_gearbox", "sequenced_gearshift", "sequenced_gearshift_1", "sequenced_gearshift_2",
	"sequenced_gearshift_3", "sequenced_gearshift_4", "sequenced_gearshift_5",
	"rotation_speed_controller", "rotation_speed_controller_top", "brass_block",
	"brass_funnel_neutral", "brass_casing", "rotation_speed_controller_bracket"
]);
const CONTROLLED_TRANSMISSION_TILE_SIZE = 32;

function controlledTransmissionAtlasCube(element, textures) {
	if (!Array.isArray(element?.from) || !Array.isArray(element?.to))
		throw new TypeError("Controlled transmission visual requires Java model element bounds");
	const uv = Object.fromEntries(Object.entries(element.faces ?? {}).map(([direction, faceDefinition]) => {
		const texture = materialName(resolveTexture(faceDefinition.texture, textures, {}));
		const textureIndex = CONTROLLED_TRANSMISSION_ATLAS_TEXTURES.indexOf(texture);
		if (textureIndex < 0)
			throw new RangeError(`Controlled transmission visual cannot atlas Java texture ${texture}`);
		const converted = convertFace(faceDefinition, textures, {}, "default");
		converted.uv = [textureIndex * CONTROLLED_TRANSMISSION_TILE_SIZE + converted.uv[0] * 2, converted.uv[1] * 2];
		converted.uv_size = converted.uv_size.map(value => value * 2);
		return [direction, converted];
	}));
	const min = element.from.map((coordinate, index) => Math.min(coordinate, element.to[index]));
	return {
		origin: [min[0] - 8, min[1], min[2] - 8],
		size: element.to.map((coordinate, index) => Math.abs(coordinate - element.from[index])),
		uv,
		...convertRotation(element.rotation)
	};
}

function controlledTransmissionCubes(model) {
	return modelParts(model).flatMap(part => part.elements.flatMap(element => {
		const cube = controlledTransmissionAtlasCube(element, part.textures);
		const reversedAxis = element.from.findIndex((value, index) => value > element.to[index]);
		if (reversedAxis < 0) return [cube];
		// Java uses inverted bounds for the recessed bearing faces. Preserve the
		// location and outward normal of each recessed face with a thin positive
		// cuboid rather than placing a cap at the block's outside surface.
		const [negative, positive] = [["west", "east"], ["down", "up"], ["north", "south"]][reversedAxis];
		const recessFaces = [];
		for (const direction of [negative, positive]) {
			if (!cube.uv[direction]) continue;
			const origin = [...cube.origin];
			const size = [...cube.size];
			const plane = direction === positive ? origin[reversedAxis] : origin[reversedAxis] + size[reversedAxis];
			size[reversedAxis] = 0.01;
			origin[reversedAxis] = plane - (direction === positive ? 0.01 : 0);
			recessFaces.push({ ...cube, origin, size, uv: { [direction]: cube.uv[direction] } });
			delete cube.uv[direction];
		}
		return [cube, ...recessFaces];
	}));
}

// Both Java blocks use their Y-axis casing model and blockstate rotations,
// while the renderer adds one half-shaft at each axis end. Keep all six
// possible port bones in the one geometry and let the animation expose only
// the selected axis pair; this avoids block/entity overlap and preserves the
// source-side rotation of a disengaged Clutch.
export function convertControlledTransmissionVisual({ identifier, casingOffModel, casingOnModel, itemModel, shaftModel, stageModels }) {
	if (!identifier || [casingOffModel, casingOnModel, itemModel, shaftModel].some(model => modelParts(model).length === 0))
		throw new TypeError("Controlled transmission conversion requires two casings, an item model, and shaft-half elements");
	const description = {
		texture_width: CONTROLLED_TRANSMISSION_ATLAS_TEXTURES.length * CONTROLLED_TRANSMISSION_TILE_SIZE,
		texture_height: CONTROLLED_TRANSMISSION_TILE_SIZE,
		visible_bounds_width: 3,
		visible_bounds_height: 3,
		visible_bounds_offset: [0, 0.5, 0]
	};
	const shaftCubes = controlledTransmissionCubes(shaftModel);
	return {
		visual: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier, ...description },
				bones: [
					{ name: "controlled_transmission_root", pivot: [0, 8, 0] },
					...(stageModels ? stageModels.map((model, stage) => ({
						name: `sequence_casing_${stage}`, parent: "controlled_transmission_root", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(model)
					})) : [
						{ name: "controlled_transmission_casing_off", parent: "controlled_transmission_root", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(casingOffModel) },
						{ name: "controlled_transmission_casing_on", parent: "controlled_transmission_root", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(casingOnModel) }
					]),
					...GEARBOX_PORTS.flatMap(port => [
						{ name: `controlled_transmission_${port.name}_orientation`, parent: "controlled_transmission_root", pivot: [0, 8, 0], rotation: port.rotation },
						{ name: `controlled_transmission_${port.name}_shaft`, parent: `controlled_transmission_${port.name}_orientation`, pivot: [0, 8, 0], cubes: shaftCubes }
					])
				]
			}]
		},
		item: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier: identifier.replace(/_visual$/, "_item"), ...description },
				bones: [{ name: "controlled_transmission_item", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(itemModel) }]
			}]
		}
	};
}

export function convertSpeedControllerVisual({ casing, bracket, item, shaft }) {
	const description = {
		texture_width: CONTROLLED_TRANSMISSION_ATLAS_TEXTURES.length * CONTROLLED_TRANSMISSION_TILE_SIZE,
		texture_height: CONTROLLED_TRANSMISSION_TILE_SIZE,
		visible_bounds_width: 3, visible_bounds_height: 4, visible_bounds_offset: [0, 1, 0]
	};
	const geometry = (identifier, bones) => ({
		format_version: "1.21.0",
		"minecraft:geometry": [{ description: { identifier, ...description }, bones }]
	});
	return {
		visual: geometry("geometry.createbedrock.rotation_speed_controller_visual", [
			{ name: "controller_root", pivot: [0, 8, 0] },
			{ name: "controller_casing", parent: "controller_root", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(casing) },
			{ name: "controller_shaft_orientation", parent: "controller_root", pivot: [0, 8, 0], rotation: [90, 0, 0] },
			{ name: "controller_shaft", parent: "controller_shaft_orientation", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(shaft) },
			{ name: "controller_bracket", pivot: [0, 24, 0], cubes: controlledTransmissionCubes(bracket).map(cube => ({
				...cube, origin: [cube.origin[0], cube.origin[1] + 16, cube.origin[2]],
				...(cube.pivot ? { pivot: [cube.pivot[0], cube.pivot[1] + 16, cube.pivot[2]] } : {})
			})) }
		]),
		item: geometry("geometry.createbedrock.rotation_speed_controller_item", [
			{ name: "controller_item", pivot: [0, 8, 0], cubes: controlledTransmissionCubes(item) }
		])
	};
}

const CHAIN_DRIVE_ATLAS_TEXTURES = Object.freeze([
	"axis", "axis_top", "gearbox", "encased_chain_drive", "encased_chain_drive_end",
	"encased_chain_drive_middle", "adjustable_chain_gearshift", "adjustable_chain_gearshift_powered"
]);
const CHAIN_DRIVE_MODEL_VARIANTS = Object.freeze([
	"single", "end_vertical", "end_horizontal", "middle_vertical", "middle_horizontal"
]);

function chainDriveAtlasCube(element, textures) {
	if (!Array.isArray(element?.from) || !Array.isArray(element?.to))
		throw new TypeError("Chain Drive visual requires Java model element bounds");
	const uv = Object.fromEntries(Object.entries(element.faces ?? {}).map(([direction, faceDefinition]) => {
		const texture = materialName(resolveTexture(faceDefinition.texture, textures, {}));
		const index = CHAIN_DRIVE_ATLAS_TEXTURES.indexOf(texture);
		if (index < 0) throw new RangeError(`Chain Drive visual cannot atlas Java texture ${texture}`);
		const converted = convertFace(faceDefinition, textures, {}, "default");
		converted.uv = [index * 32 + converted.uv[0] * 2, converted.uv[1] * 2];
		converted.uv_size = converted.uv_size.map(value => value * 2);
		return [direction, converted];
	}));
	return {
		origin: [element.from[0] - 8, element.from[1], element.from[2] - 8],
		size: element.to.map((coordinate, index) => coordinate - element.from[index]),
		uv,
		...convertRotation(element.rotation)
	};
}

function chainDriveCubes(model) {
	return modelParts(model).flatMap(part => part.elements.map(element => chainDriveAtlasCube(element, part.textures)));
}

export function convertChainDriveVisual({ identifier, casingOffModels, casingOnModels, itemModel, shaftModel }) {
	if (!identifier || !casingOffModels || !casingOnModels || modelParts(itemModel).length === 0 || modelParts(shaftModel).length === 0)
		throw new TypeError("Chain Drive conversion requires all casing variants, an item model, and shaft elements");
	for (const variant of CHAIN_DRIVE_MODEL_VARIANTS)
		if (modelParts(casingOffModels[variant]).length === 0 || modelParts(casingOnModels[variant]).length === 0)
			throw new TypeError(`Chain Drive conversion is missing ${variant}`);
	const description = {
		texture_width: CHAIN_DRIVE_ATLAS_TEXTURES.length * 32,
		texture_height: 32,
		visible_bounds_width: 3,
		visible_bounds_height: 3,
		visible_bounds_offset: [0, 0.5, 0]
	};
	return {
		visual: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier, ...description },
				bones: [
					{ name: "chain_drive_root", pivot: [0, 8, 0] },
					...CHAIN_DRIVE_MODEL_VARIANTS.flatMap(variant => ["off", "on"].map(power => ({
						name: `chain_drive_${variant}_${power}`,
						parent: "chain_drive_root",
						pivot: [0, 8, 0],
						cubes: chainDriveCubes((power === "on" ? casingOnModels : casingOffModels)[variant])
					}))),
					{ name: "chain_drive_shaft_orientation", parent: "chain_drive_root", pivot: [0, 8, 0] },
					{ name: "chain_drive_shaft", parent: "chain_drive_shaft_orientation", pivot: [0, 8, 0], cubes: chainDriveCubes(shaftModel) }
				]
			}]
		},
		item: {
			format_version: "1.21.0",
			"minecraft:geometry": [{
				description: { identifier: identifier.replace(/_visual$/, "_item"), ...description },
				bones: [{ name: "chain_drive_item", pivot: [0, 8, 0], cubes: chainDriveCubes(itemModel) }]
			}]
		}
	};
}

export function convertCrushingWheelObj({ identifier, source }) {
	assertCrushingWheelObj(source);
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{
				name: "crushing_wheel",
				pivot: [0, 8, 0],
					cubes: sourceCrushingWheelCubes(source, CRUSHING_WHEEL_SOURCE.staticFootprintScale)
			}]
		}]
	};
}

// Java materializes this controller only as an invisible intermediary between
// two opposing wheels. It deliberately has no renderable cubes in Bedrock as
// well; runtime state owns the processing region between the visible wheels.
export function convertCrushingWheelControllerProxy(identifier) {
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 1,
				visible_bounds_height: 1,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{
				name: "crushing_wheel_controller",
				pivot: [0, 8, 0],
				cubes: [{ origin: [-.01, 7.99, -.01], size: [.02, .02, .02], uv: {
					north: { material_instance: "*", uv: [0, 0], uv_size: [1, 1] }
				} }]
			}]
		}]
	};
}

const CRUSHING_WHEEL_ATLAS_TEXTURES = Object.freeze([
	"crushing_wheel_plates",
	"crushing_wheel_insert",
	"axis",
	"axis_top",
	"spruce_log_top"
]);
const CRUSHING_WHEEL_ATLAS_SOURCE_OVERRIDES = Object.freeze({
	// Create's source material map references minecraft:block/spruce_log_top.
	// The entity atlas needs every source material in one texture image.
	spruce_log_top: resolve(bedrockRoot, "resource_pack/textures/createbedrock/kinetics/spruce_log_top.png")
});
const CRUSHING_WHEEL_ATLAS_TILE_SIZE = 512;

// The placed block needs to remain inside Bedrock's block-geometry envelope,
// but its dynamic entity does not. It therefore uses the source-calibrated
// wheel unchanged, including the thin circular stone body, rim teeth, wood core,
// exposed axle, and full 34.250432-pixel Java footprint. Unlike an assembly
// of interchangeable parts, Create renders it as one kinetic wheel, so one
// animated bone owns every cuboid in the visual.
export function convertCrushingWheelVisual({ identifier, source }) {
	assertCrushingWheelObj(source);
	const atlasCube = sourceCube => ({
		...sourceCube,
		uv: Object.fromEntries(Object.entries(sourceCube.uv).map(([direction, definition]) => {
			const textureIndex = CRUSHING_WHEEL_ATLAS_TEXTURES.indexOf(definition.material_instance);
			if (textureIndex < 0)
				throw new RangeError(`Crushing Wheel visual cannot atlas material ${definition.material_instance}`);
			const atlasScale = CRUSHING_WHEEL_ATLAS_TILE_SIZE / CRUSHING_WHEEL_SOURCE.insertTextureSize;
			return [direction, {
				...definition,
				material_instance: "default",
				uv: [textureIndex * CRUSHING_WHEEL_ATLAS_TILE_SIZE + definition.uv[0] * atlasScale, definition.uv[1] * atlasScale],
				uv_size: definition.uv_size.map(value => value * atlasScale)
			}];
		}))
	});
	const cubes = sourceCrushingWheelCubes(source).map(atlasCube);
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: CRUSHING_WHEEL_ATLAS_TEXTURES.length * CRUSHING_WHEEL_ATLAS_TILE_SIZE,
				texture_height: CRUSHING_WHEEL_ATLAS_TILE_SIZE,
				visible_bounds_width: 3,
				visible_bounds_height: 2.5,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "crushing_wheel_orientation", pivot: [0, 8, 0] },
				{
					name: "crushing_wheel",
					parent: "crushing_wheel_orientation",
					pivot: [0, 8, 0],
					cubes
				}
			]
		}]
	};
}

// Create's motor block model intentionally has an empty `shaft` group. Java
// renders AllPartialModels.SHAFT_HALF separately, from the block centre toward
// its FACING side. Keep this exact partial in a dedicated bone so only the
// output shaft rotates; the converted motor casing always stays still.
export function convertCreativeMotorShaftProxy({ identifier, model }) {
	const axis = model?.elements?.find(element => element?.name === "Axis");
	if (!axis || !Array.isArray(axis.from) || !Array.isArray(axis.to) || !axis.faces)
		throw new TypeError("Creative Motor shaft conversion requires the Java SHAFT_HALF Axis element");
	const shaft = {
		origin: [axis.from[0] - 8, axis.from[1], axis.from[2] - 8],
		size: axis.to.map((coordinate, index) => coordinate - axis.from[index]),
		uv: Object.fromEntries(Object.entries(axis.faces)
			.map(([direction, faceDefinition]) => [direction, convertFace(faceDefinition, model.textures ?? {}, {}, undefined)])),
		...convertRotation(axis.rotation)
	};
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "motor_orientation", pivot: [0, 8, 0] },
				{
					name: "motor_shaft",
					parent: "motor_orientation",
					pivot: [0, 8, 0],
					cubes: [shaft]
				}
			]
		}]
	};
}

const CREATIVE_MOTOR_ATLAS_TEXTURES = Object.freeze([
	"axis", "axis_top", "creative_casing", "creative_motor", "flap_display_front"
]);
const CREATIVE_MOTOR_ATLAS_TILE_SIZE = 16;

function creativeMotorAtlasFace(face, textures) {
	const texture = materialName(resolveTexture(face.texture, textures, {}));
	const index = CREATIVE_MOTOR_ATLAS_TEXTURES.indexOf(texture);
	if (index < 0)
		throw new RangeError(`Creative Motor visual cannot atlas Java texture ${texture}`);
	const converted = convertFace(face, textures, {}, "default");
	converted.uv[0] += index * CREATIVE_MOTOR_ATLAS_TILE_SIZE;
	return converted;
}

function creativeMotorAtlasCube(element, textures) {
	if (!Array.isArray(element?.from) || !Array.isArray(element?.to))
		throw new TypeError("Creative Motor visual requires Java model element bounds");
	return {
		origin: [element.from[0] - 8, element.from[1], element.from[2] - 8],
		size: element.to.map((coordinate, index) => coordinate - element.from[index]),
		uv: Object.fromEntries(Object.entries(element.faces ?? {})
			.map(([direction, face]) => [direction, creativeMotorAtlasFace(face, textures)])),
		...convertRotation(element.rotation)
	};
}

function creativeMotorCasingCubes(model) {
	return modelParts(model).flatMap(part => part.elements
		.map(element => creativeMotorAtlasCube(element, part.textures)));
}

function creativeMotorShaftCube(model, orientation) {
	const axis = model?.elements?.find(element => element?.name === "Axis");
	if (!axis || !Array.isArray(axis.from) || !Array.isArray(axis.to) || !axis.faces)
		throw new TypeError("Creative Motor visual requires the Java SHAFT_HALF Axis element");
	if (orientation === "horizontal")
		return creativeMotorAtlasCube(axis, model.textures ?? {});
	if (orientation !== "vertical")
		throw new RangeError(`Unknown Creative Motor visual orientation: ${orientation}`);
	const verticalFace = Object.freeze({ north: "down", south: "up", east: "east", west: "west", up: "north", down: "south" });
	return {
		origin: [axis.from[0] - 8, 8, axis.from[1] - 8],
		size: [axis.to[0] - axis.from[0], axis.to[2] - axis.from[2], axis.to[1] - axis.from[1]],
		uv: Object.fromEntries(Object.entries(axis.faces)
			.map(([direction, face]) => [verticalFace[direction], creativeMotorAtlasFace(face, model.textures ?? {})])),
		...convertRotation(axis.rotation)
	};
}

// Numeric glyph occupancy verified against Java 1.21.1's default ascii.png
// (128x128, row 3, columns 0..9). Keep a code-native 3D mesh, not a seven-segment display.
export const MOTOR_JAVA_DIGITS = Object.freeze([
	[".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
	["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", "#####"],
	[".###.", "#...#", "....#", "..##.", ".#...", "#...#", "#####"],
	[".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
	["...##", "..#.#", ".#..#", "#...#", "#####", "....#", "....#"],
	["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
	["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
	["#####", "#...#", "....#", "...#.", "..#..", "..#..", "..#.."],
	[".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
	[".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."]
]);

function valueBoardCube(origin, size, lit) {
	const uv = lit ? [1, 0] : [0, 0];
	return {
		origin,
		size,
		uv: Object.fromEntries(["north", "south", "east", "west", "up", "down"].map(direction => [direction, face("default", uv, [1, 1])]))
	};
}

function valueBoardDigitCubes(x, digit) {
	const cubes = [];
	for (const [row, pattern] of MOTOR_JAVA_DIGITS[digit].entries()) {
		// Merge adjacent pixels into runs, with no overlapping coplanar faces.
		for (let column = 0; column < pattern.length;) {
			if (pattern[column] !== "#") { column++; continue; }
			const start = column;
			while (pattern[column] === "#") column++;
			cubes.push(valueBoardCube([x + start - 2.5, 2.5-row, 0], [column-start, 1, .12], true));
		}
	}
	return cubes;
}

// Java's hover outline shows only the formatted value. Direction is selected
// inside its separate settings board, not painted next to the motor, so the
// Bedrock overlay follows that same compact, number-only presentation.
export function convertCreativeMotorValueBoard(identifier) {
	const bones = [
		// Java's value board is an interaction overlay. A solid Bedrock backplate
		// reads as an opaque black rectangle, so retain only its floating digits
		// while the player focuses the value box.
		{ name: "board_root", pivot: [0, 0, 0] },
		{ name: "board_roll", parent: "board_root", pivot: [0, 0, 0] },
		{ name: "board_text", parent: "board_roll", pivot: [0, 0, 0] },
		// ScrollValueRenderer draws a wide, non-filled outline around the Java
		// value. Four hairline cuboids reproduce that focus cue without creating
		// a dark panel or blocking the motor beneath it.
		{
			name: "board_outline",
			parent: "board_roll",
			pivot: [0, 0, 0],
			cubes: [
				valueBoardCube([-7, 3.15, -0.12], [14, 0.25, 0.22], true),
				valueBoardCube([-7, -3.4, -0.12], [14, 0.25, 0.22], true),
				valueBoardCube([-7, -3.15, -0.12], [0.25, 6.3, 0.22], true),
				valueBoardCube([6.75, -3.15, -0.12], [0.25, 6.3, 0.22], true)
			]
		}
	];
	for (const [place, x] of [["hundreds", -6], ["tens", 0], ["ones", 6]]) {
		for (let digit = 0; digit <= 9; digit++) {
			bones.push({
				name: `board_${place}_${digit}`,
				parent: "board_text",
				pivot: [0, 0, 0],
				cubes: valueBoardDigitCubes(x, digit)
			});
		}
	}
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 2,
				texture_height: 1,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0, 0]
			},
			bones
		}]
	};
}

export function creativeMotorValueBoardAnimation() {
	const hasHundreds = "query.property('createbedrock:digit_hundreds') >= 0";
	const hasTens = "query.property('createbedrock:digit_tens') >= 0";
	// ValueBox.TextValueBox: 0.5 * (1/64) * 3 * (9 / textWidth),
	// with a further half scale for a single digit (6px advance per glyph).
	const textScale = `${hasHundreds} ? 0.416666667 : 0.625`;
	const highlight = "query.property('createbedrock:highlighted') ? 1 : 0";
	const bones = {
		board_roll: { rotation: [0, 0, "query.property('createbedrock:panel_roll')"] },
		board_text: { scale: [textScale, textScale, 1], position: [`${hasHundreds} ? 0 : ${hasTens} ? -1.875 : -3.75`, 0, 0] },
		board_outline: { scale: [highlight, highlight, highlight] },
		board_root: {
			// The unscaled glyph geometry is authored in model pixels. Java renders
			// value text at 1/64 font scale inside a half-block hit target; a 0.45
			// model scale gives the same small, readable in-world cue instead of a
			// sign-sized display.
			scale: [0.45, 0.45, 0.45],
			rotation: [
				"query.property('createbedrock:face') == 0 ? 90 : query.property('createbedrock:face') == 1 ? -90 : 0",
				"query.property('createbedrock:face') == 2 ? 180 : query.property('createbedrock:face') == 4 ? 90 : query.property('createbedrock:face') == 5 ? -90 : 0",
				0
			]
		}
	};
	for (const place of ["hundreds", "tens", "ones"])
		for (let digit = 0; digit <= 9; digit++) {
			const shown = `query.property('createbedrock:digit_${place}') == ${digit} ? 1 : 0`;
			bones[`board_${place}_${digit}`] = { scale: [shown, shown, shown] };
		}
	return {
		format_version: "1.8.0",
		animations: {
			"animation.createbedrock.creative_motor_value_board": {
				animation_length: 1,
				loop: true,
				bones
			}
		}
	};
}

// A single entity owns the static shell, panel, and Java SHAFT_HALF. Its root
// handles direction while the shaft child is the only rotating bone.
export function convertCreativeMotorVisual({ identifier, casingModel, orientation, shaftModel }) {
	if (!identifier || !casingModel || !shaftModel)
		throw new TypeError("Creative Motor visual conversion requires casing and shaft models");
	const shaftBone = orientation === "vertical" ? "motor_shaft_vertical" : "motor_shaft_horizontal";
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: CREATIVE_MOTOR_ATLAS_TEXTURES.length * CREATIVE_MOTOR_ATLAS_TILE_SIZE,
				texture_height: CREATIVE_MOTOR_ATLAS_TILE_SIZE,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [
				{ name: "motor_root", pivot: [0, 8, 0] },
				{ name: "motor_casing", parent: "motor_root", pivot: [0, 8, 0], cubes: creativeMotorCasingCubes(casingModel) },
				{ name: shaftBone, parent: "motor_root", pivot: [0, 8, 0], cubes: [creativeMotorShaftCube(shaftModel, orientation)] }
			]
		}]
	};
}

function crc32(buffer) {
	let crc = 0xffffffff;
	for (const value of buffer) {
		crc ^= value;
		for (let bit = 0; bit < 8; bit++)
			crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
	}
	return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
	const typeBuffer = Buffer.from(type, "ascii");
	const chunk = Buffer.alloc(12 + data.length);
	chunk.writeUInt32BE(data.length, 0);
	typeBuffer.copy(chunk, 4);
	data.copy(chunk, 8);
	chunk.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 8 + data.length);
	return chunk;
}

function paeth(left, above, upperLeft) {
	const estimate = left + above - upperLeft;
	const leftDistance = Math.abs(estimate - left);
	const aboveDistance = Math.abs(estimate - above);
	const upperLeftDistance = Math.abs(estimate - upperLeft);
	return leftDistance <= aboveDistance && leftDistance <= upperLeftDistance ? left
		: aboveDistance <= upperLeftDistance ? above : upperLeft;
}

export function decodePngRgba(source) {
	if (source.subarray(0, 8).compare(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) !== 0)
		throw new TypeError("Creative Motor atlas source is not a PNG");
	let offset = 8;
	let header;
	let palette;
	let transparency;
	const data = [];
	while (offset < source.length) {
		const length = source.readUInt32BE(offset);
		const type = source.subarray(offset + 4, offset + 8).toString("ascii");
		const chunk = source.subarray(offset + 8, offset + 8 + length);
		offset += 12 + length;
		if (type === "IHDR") header = { bitDepth: chunk[8], colorType: chunk[9], height: chunk.readUInt32BE(4), width: chunk.readUInt32BE(0) };
		else if (type === "PLTE") palette = chunk;
		else if (type === "tRNS") transparency = chunk;
		else if (type === "IDAT") data.push(chunk);
		else if (type === "IEND") break;
	}
	if (!header || ![2, 3, 6].includes(header.colorType)
		|| (header.colorType !== 3 && header.bitDepth !== 8)
		|| (header.colorType === 3 && ![1, 2, 4, 8].includes(header.bitDepth)))
		throw new TypeError("Creative Motor atlas supports 8-bit RGB/RGBA and indexed PNG sources");
	const bytesPerPixel = header.colorType === 3 ? 1 : ({ 2: 3, 6: 4 })[header.colorType];
	const decoded = inflateSync(Buffer.concat(data));
	const scanlineLength = header.colorType === 3
		? Math.ceil(header.width * header.bitDepth / 8)
		: header.width * bytesPerPixel;
	const unfiltered = Buffer.alloc(header.height * scanlineLength);
	let cursor = 0;
	for (let y = 0; y < header.height; y++) {
		const filter = decoded[cursor++];
		const rowOffset = y * scanlineLength;
		for (let x = 0; x < scanlineLength; x++) {
			const raw = decoded[cursor++];
			const left = x >= bytesPerPixel ? unfiltered[rowOffset + x - bytesPerPixel] : 0;
			const above = y > 0 ? unfiltered[rowOffset - scanlineLength + x] : 0;
			const upperLeft = y > 0 && x >= bytesPerPixel ? unfiltered[rowOffset - scanlineLength + x - bytesPerPixel] : 0;
			const predictor = filter === 1 ? left : filter === 2 ? above : filter === 3 ? Math.floor((left + above) / 2) : filter === 4 ? paeth(left, above, upperLeft) : 0;
			unfiltered[rowOffset + x] = (raw + predictor) & 0xff;
		}
	}
	const rgba = Buffer.alloc(header.width * header.height * 4);
	for (let pixel = 0; pixel < header.width * header.height; pixel++) {
		const sourceIndex = header.colorType === 3
			? Math.floor(pixel / header.width) * scanlineLength + Math.floor((pixel % header.width) * header.bitDepth / 8)
			: pixel * bytesPerPixel;
		const targetIndex = pixel * 4;
		if (header.colorType === 3) {
			const bitOffset = (pixel % header.width) * header.bitDepth % 8;
			const paletteIndex = (unfiltered[sourceIndex] >> (8 - header.bitDepth - bitOffset)) & ((1 << header.bitDepth) - 1);
			rgba[targetIndex] = palette?.[paletteIndex * 3] ?? 0;
			rgba[targetIndex + 1] = palette?.[paletteIndex * 3 + 1] ?? 0;
			rgba[targetIndex + 2] = palette?.[paletteIndex * 3 + 2] ?? 0;
			rgba[targetIndex + 3] = transparency?.[paletteIndex] ?? 255;
		} else {
			unfiltered.copy(rgba, targetIndex, sourceIndex, sourceIndex + bytesPerPixel);
			if (header.colorType === 2) rgba[targetIndex + 3] = 255;
		}
	}
	return { height: header.height, rgba, width: header.width };
}

export function encodePngRgba({ height, rgba, width }) {
	const scanlines = Buffer.alloc(height * (1 + width * 4));
	for (let y = 0; y < height; y++) {
		const targetOffset = y * (1 + width * 4);
		scanlines[targetOffset] = 0;
		rgba.copy(scanlines, targetOffset + 1, y * width * 4, (y + 1) * width * 4);
	}
	const header = Buffer.alloc(13);
	header.writeUInt32BE(width, 0);
	header.writeUInt32BE(height, 4);
	header[8] = 8;
	header[9] = 6;
	return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk("IHDR", header), pngChunk("IDAT", deflateSync(scanlines)), pngChunk("IEND", Buffer.alloc(0))]);
}

async function writeCreativeMotorAtlas(resourcePackRoot) {
	const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
	const sourceDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/textures/block");
	const textures = await Promise.all(CREATIVE_MOTOR_ATLAS_TEXTURES.map(async name => ({
		...decodePngRgba(await readFile(resolve(sourceDirectory, `${name}.png`)))
	})));
	if (!textures.every(texture => texture.width === CREATIVE_MOTOR_ATLAS_TILE_SIZE && texture.height === CREATIVE_MOTOR_ATLAS_TILE_SIZE))
		throw new TypeError("Creative Motor atlas source textures must remain 16 by 16 pixels");
	const width = textures.length * CREATIVE_MOTOR_ATLAS_TILE_SIZE;
	const rgba = Buffer.alloc(width * CREATIVE_MOTOR_ATLAS_TILE_SIZE * 4);
	for (const [index, texture] of textures.entries()) {
		for (let y = 0; y < texture.height; y++)
			texture.rgba.copy(rgba, (y * width + index * texture.width) * 4, y * texture.width * 4, (y + 1) * texture.width * 4);
	}
	await mkdir(textureDirectory, { recursive: true });
	await writeFile(resolve(textureDirectory, "creative_motor_atlas.png"), encodePngRgba({ height: CREATIVE_MOTOR_ATLAS_TILE_SIZE, rgba, width }));
}

async function writeKineticComponentAtlas(resourcePackRoot) {
	const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
	const sourceDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/textures/block");
	const loadTexture = async name => {
		if (name === "stripped_spruce_log_top")
			return decodePngRgba(await readFile(resolve(bedrockRoot, "resource_pack/textures/createbedrock/kinetics/spruce_log_top.png")));
		if (name === "stripped_dark_oak_log_top") {
			// The Java model references Minecraft's vanilla Dark Oak texture,
			// which Create does not redistribute. Derive the matching dark wood
			// tone from the checked-in vanilla-compatible spruce tile so the
			// generated atlas remains deterministic and self-contained.
			const texture = decodePngRgba(await readFile(resolve(bedrockRoot, "resource_pack/textures/createbedrock/kinetics/spruce_log_top.png")));
			const rgba = Buffer.from(texture.rgba);
			for (let i = 0; i < rgba.length; i += 4) {
				rgba[i] = Math.round(rgba[i] * .48);
				rgba[i + 1] = Math.round(rgba[i + 1] * .42);
				rgba[i + 2] = Math.round(rgba[i + 2] * .34);
			}
			return { ...texture, rgba };
		}
		return decodePngRgba(await readFile(resolve(sourceDirectory, `${name}.png`)));
	};
	const textures = await Promise.all(KINETIC_COMPONENT_ATLAS_TEXTURES.map(async name => ({ name, ...await loadTexture(name) })));
	for (const texture of textures) {
		const expectedSize = KINETIC_COMPONENT_TEXTURE_SIZES[texture.name];
		if (texture.width !== expectedSize || texture.height !== expectedSize)
			throw new TypeError(`Kinetic component atlas source ${texture.name} must remain ${expectedSize} by ${expectedSize} pixels`);
	}
	const width = KINETIC_COMPONENT_ATLAS_TEXTURES.length * KINETIC_COMPONENT_ATLAS_TILE_SIZE;
	const rgba = Buffer.alloc(width * KINETIC_COMPONENT_ATLAS_TILE_SIZE * 4);
	for (const [index, texture] of textures.entries())
		for (let y = 0; y < KINETIC_COMPONENT_ATLAS_TILE_SIZE; y++)
			for (let x = 0; x < KINETIC_COMPONENT_ATLAS_TILE_SIZE; x++) {
				const sourceX = Math.floor(x * texture.width / KINETIC_COMPONENT_ATLAS_TILE_SIZE);
				const sourceY = Math.floor(y * texture.height / KINETIC_COMPONENT_ATLAS_TILE_SIZE);
				const sourceOffset = (sourceY * texture.width + sourceX) * 4;
				const targetOffset = (y * width + index * KINETIC_COMPONENT_ATLAS_TILE_SIZE + x) * 4;
				texture.rgba.copy(rgba, targetOffset, sourceOffset, sourceOffset + 4);
			}
	await mkdir(textureDirectory, { recursive: true });
	await writeFile(resolve(textureDirectory, "kinetic_component_atlas.png"), encodePngRgba({
		height: KINETIC_COMPONENT_ATLAS_TILE_SIZE,
		rgba,
		width
	}));
}

async function writeControlledTransmissionAtlas(resourcePackRoot) {
	const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
	const sourceDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/textures/block");
	const textures = await Promise.all(CONTROLLED_TRANSMISSION_ATLAS_TEXTURES.map(async name => ({
		name,
		...decodePngRgba(await readFile(resolve(sourceDirectory,
			["andesite_funnel_frame", "brass_funnel_neutral"].includes(name) ? `funnel/${name}.png` : `${name}.png`)))
	})));
	if (!textures.every(texture => [16, 32].includes(texture.width) && texture.height === texture.width))
		throw new TypeError("Controlled transmission atlas source textures must be 16 or 32 pixels square");
	const width = textures.length * CONTROLLED_TRANSMISSION_TILE_SIZE;
	const rgba = Buffer.alloc(width * CONTROLLED_TRANSMISSION_TILE_SIZE * 4);
	for (const [index, texture] of textures.entries())
		for (let y = 0; y < CONTROLLED_TRANSMISSION_TILE_SIZE; y++)
			for (let x = 0; x < CONTROLLED_TRANSMISSION_TILE_SIZE; x++) {
				const sourceX = Math.floor(x * texture.width / CONTROLLED_TRANSMISSION_TILE_SIZE);
				const sourceY = Math.floor(y * texture.height / CONTROLLED_TRANSMISSION_TILE_SIZE);
				const sourceOffset = (sourceY * texture.width + sourceX) * 4;
				const targetOffset = (y * width + index * CONTROLLED_TRANSMISSION_TILE_SIZE + x) * 4;
				texture.rgba.copy(rgba, targetOffset, sourceOffset, sourceOffset + 4);
			}
	await mkdir(textureDirectory, { recursive: true });
	await writeFile(resolve(textureDirectory, "controlled_transmission_atlas.png"), encodePngRgba({
		height: CONTROLLED_TRANSMISSION_TILE_SIZE,
		rgba,
		width
	}));
}

async function writeChainDriveAtlas(resourcePackRoot) {
	const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
	const sourceDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/textures/block");
	const textures = await Promise.all(CHAIN_DRIVE_ATLAS_TEXTURES.map(async name => ({
		name,
		...decodePngRgba(await readFile(resolve(sourceDirectory, `${name}.png`)))
	})));
	if (!textures.every(texture => texture.width === 16 && texture.height === 16))
		throw new TypeError("Chain Drive atlas source textures must remain 16 by 16 pixels");
	const width = textures.length * 32;
	const rgba = Buffer.alloc(width * 32 * 4);
	for (const [index, texture] of textures.entries())
		for (let y = 0; y < 32; y++)
			for (let x = 0; x < 32; x++) {
				const sourceOffset = (Math.floor(y / 2) * 16 + Math.floor(x / 2)) * 4;
				const targetOffset = (y * width + index * 32 + x) * 4;
				texture.rgba.copy(rgba, targetOffset, sourceOffset, sourceOffset + 4);
			}
	await mkdir(textureDirectory, { recursive: true });
	await writeFile(resolve(textureDirectory, "chain_drive_atlas.png"), encodePngRgba({ height: 32, rgba, width }));
}

export function createCrushingWheelAtlas(objSource, sourceTextures) {
	const textures = CRUSHING_WHEEL_ATLAS_TEXTURES.map(name => ({ ...sourceTextures[name], rgba: Buffer.from(sourceTextures[name].rgba) }));
	if (!textures.every(texture => [16, 32].includes(texture.width) && texture.width === texture.height))
		throw new TypeError("Crushing Wheel atlas source textures must remain square 16 or 32 pixel images");
	textures[1] = bakeCrushingWheelInsert(objSource, Object.fromEntries(CRUSHING_WHEEL_ATLAS_TEXTURES.map((name, i) => [name, textures[i]])), CRUSHING_WHEEL_ATLAS_TILE_SIZE);
	const width = textures.length * CRUSHING_WHEEL_ATLAS_TILE_SIZE;
	const rgba = Buffer.alloc(width * CRUSHING_WHEEL_ATLAS_TILE_SIZE * 4);
	for (const [index, texture] of textures.entries())
		for (let y = 0; y < CRUSHING_WHEEL_ATLAS_TILE_SIZE; y++)
			for (let x = 0; x < CRUSHING_WHEEL_ATLAS_TILE_SIZE; x++) {
				const sourceX = Math.floor(x * texture.width / CRUSHING_WHEEL_ATLAS_TILE_SIZE);
				const sourceY = Math.floor(y * texture.height / CRUSHING_WHEEL_ATLAS_TILE_SIZE);
				const targetOffset = (y * width + index * CRUSHING_WHEEL_ATLAS_TILE_SIZE + x) * 4;
				texture.rgba.copy(rgba, targetOffset, (sourceY * texture.width + sourceX) * 4, (sourceY * texture.width + sourceX + 1) * 4);
			}
	return { cap: textures[1], atlas: { height: CRUSHING_WHEEL_ATLAS_TILE_SIZE, rgba, width } };
}

async function writeCrushingWheelAtlas(resourcePackRoot) {
	const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
	const sourceDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/textures/block");
	const textures = Object.fromEntries(await Promise.all(CRUSHING_WHEEL_ATLAS_TEXTURES.map(async name => [name, decodePngRgba(await readFile(
		CRUSHING_WHEEL_ATLAS_SOURCE_OVERRIDES[name] ?? resolve(sourceDirectory, `${name}.png`)
	))])));
	const source = await readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"), "utf8");
	const { cap, atlas } = createCrushingWheelAtlas(source, textures);
	await mkdir(textureDirectory, { recursive: true });
	await writeFile(resolve(textureDirectory, "crushing_wheel_insert_baked.png"), encodePngRgba(cap));
	await writeFile(resolve(textureDirectory, "crushing_wheel_atlas.png"), encodePngRgba(atlas));
}

// Create renders the burner through several OBJ partials (cage, blaze, rods
// and flame). Bedrock's current data-driven block geometry cannot consume OBJ
// meshes or Flywheel partials, so this deliberately keeps the recognizable
// brazier/cage silhouette in standard cuboids while the material slots retain
// the original Java textures and can be switched by the runtime heat state.
export function convertBlazeBurnerObj({ identifier, source }) {
	if (typeof source !== "string" || !/^v\s/m.test(source) || !/^f\s/m.test(source) || !/^usemtl\s/m.test(source))
		throw new TypeError("Blaze Burner OBJ must contain vertices, faces, and material groups");
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{
				name: "blaze_burner",
				pivot: [0, 0, 0],
				cubes: [
					cube([-7, 0, -7], [14, 4, 14], "blaze_heater_brazier"),
					cube([-6, 4, -6], [2, 10, 2], "blaze_heater_brazier"),
					cube([4, 4, -6], [2, 10, 2], "blaze_heater_brazier"),
					cube([-6, 4, 4], [2, 10, 2], "blaze_heater_brazier"),
					cube([4, 4, 4], [2, 10, 2], "blaze_heater_brazier"),
					cube([-4, 4, -4], [8, 8, 8], "blaze_face"),
					cube([-3, 12, -3], [6, 3, 6], "blaze_flame")
				]
			}]
		}]
	};
}

function liquidCube(level) {
	return cube([-7, 4, -7], [14, level * 2, 14], "fluid_fill");
}

export function addTankFillLevels(geometry, name) {
	const base = geometry?.["minecraft:geometry"]?.[0];
	if (!base?.bones?.[0]?.cubes)
		throw new TypeError("Fluid tank geometry must contain a converted Java-model bone");
	return [1, 2, 3, 4].map(level => ({
		format_version: geometry.format_version,
		"minecraft:geometry": [{
			description: { ...base.description, identifier: `geometry.createbedrock.${name}_level_${level}` },
			bones: [{ ...base.bones[0], cubes: [...base.bones[0].cubes, liquidCube(level)] }]
		}]
	}));
}

// Create reuses the vanilla lectern model for the controller, so no Java
// model is present in its assets. This cuboid conversion keeps the distinct
// sloped reading stand and pedestal while the pack retains a standard
// Bedrock-only geometry with the existing brass-casing material.
export function convertLecternControllerProxy(identifier) {
	return {
		format_version: "1.21.0",
		"minecraft:geometry": [{
			description: {
				identifier,
				texture_width: 16,
				texture_height: 16,
				visible_bounds_width: 2,
				visible_bounds_height: 2,
				visible_bounds_offset: [0, 0.5, 0]
			},
			bones: [{
				name: "lectern_controller",
				pivot: [0, 0, 0],
				cubes: [
					cube([-7, 0, -7], [14, 2, 14], "redstone_surface"),
					cube([-3, 2, -3], [6, 8, 6], "redstone_surface"),
					cube([-7, 10, -5], [14, 3, 10], "redstone_surface", [-35, 0, 0])
				]
			}]
		}]
	};
}

/**
 * Java renders Gauge heads as dynamic Flywheel partials. Bedrock has no
 * equivalent per-block partial transform, so the build emits 16 source-model
 * composites whose dial rotation is quantized into block states. The meshes
 * and UVs remain direct Java assets; only the animation is discretized.
 */
export function convertGaugeProxy({ identifier, base, dial, head, level }) {
	if (!Number.isInteger(level) || level < 0 || level > 15)
		throw new RangeError("Gauge model level must be an integer between 0 and 15");
	if (![base, dial, head].every(model => Array.isArray(model?.elements)))
		throw new TypeError("Gauge proxy requires Java base, head, and dial model elements");
	const rotatedDial = dial.elements.map(element => ({
		...element,
		rotation: element.rotation && {
			...element.rotation,
			angle: -90 * (level / 15) * 1.125
		}
	}));
	return convertJavaModel({
		identifier,
		model: {
			texture_size: base.texture_size ?? [16, 16],
			textures: { ...(base.textures ?? {}), ...(head.textures ?? {}), ...(dial.textures ?? {}) },
			elements: [...base.elements, ...head.elements, ...rotatedDial]
		}
	});
}

export async function convertJavaModels(resourcePackRoot) {
	const outputDirectory = resolve(resourcePackRoot, "models/blocks");
	const entityOutputDirectory = resolve(resourcePackRoot, "models/entity");
	await mkdir(outputDirectory, { recursive: true });
	await mkdir(entityOutputDirectory, { recursive: true });
	for (const entry of JAVA_MODELS) {
		const source = entry.source && resolve(repositoryRoot, entry.sourceRoot ?? "src/main/resources/assets/create/models/block", entry.source);
		if (entry.converter === "girder_connected_proxy") {
			const directory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block/metal_girder");
			const models = await Promise.all([entry.base, ...entry.braces]
				.map(name => readFile(resolve(directory, name), "utf8").then(JSON.parse)));
			const model = {
				textures: Object.assign({}, ...models.map(part => part.textures ?? {})),
				elements: models.flatMap(part => part.elements ?? [])
			};
			const geometry = convertJavaModel({ identifier: `geometry.createbedrock.${entry.name}`, model });
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "encased_shaft_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const [baseSource, variantSource, shaftSource] = await Promise.all([
				readFile(resolve(modelDirectory, "encased_shaft/block.json"), "utf8"),
				readFile(resolve(modelDirectory, `encased_shaft/block_${entry.casing}.json`), "utf8"),
				readFile(resolve(modelDirectory, "shaft.json"), "utf8")
			]);
			const base = JSON.parse(baseSource);
			const variant = JSON.parse(variantSource);
			const geometry = convertEncasedShaftVisual({
				identifier: `geometry.createbedrock.${entry.name}`,
				casingModel: { ...base, textures: { ...(base.textures ?? {}), ...(variant.textures ?? {}) } },
				shaftModel: JSON.parse(shaftSource)
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			await writeKineticComponentAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "girder_encased_shaft_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const load = name => readFile(resolve(modelDirectory, "metal_girder_encased_shaft", name), "utf8").then(JSON.parse);
			const [casingModel, topModel, bottomModel, shaftModel] = await Promise.all([
				load("block.json"), load("block_top.json"), load("block_bottom.json"),
				readFile(resolve(modelDirectory, "shaft.json"), "utf8").then(JSON.parse)
			]);
			const converted = convertGirderEncasedShaftVisual({
				identifier: `geometry.createbedrock.${entry.name}`,
				casingModel,
				topModel,
				bottomModel,
				shaftModel
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, `${entry.name}_item.geo.json`), `${JSON.stringify(converted.item, null, 2)}\n`);
			await writeKineticComponentAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "encased_cogwheel_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const generatedDirectory = resolve(repositoryRoot, "src/generated/resources/assets/create/models");
			const family = entry.large ? "encased_large_cogwheel" : "encased_cogwheel";
			const blockName = `${entry.casing}_encased_${entry.large ? "large_" : ""}cogwheel`;
			const loadMerged = async suffix => {
				const base = JSON.parse(await readFile(resolve(modelDirectory, family, `block${suffix}.json`), "utf8"));
				const variant = JSON.parse(await readFile(resolve(generatedDirectory, "block", `${blockName}${suffix}.json`), "utf8"));
				return { ...base, textures: { ...(base.textures ?? {}), ...(variant.textures ?? {}) } };
			};
			const [none, top, bottom, topBottom, cogModel, shaftModel, itemBase, itemVariant] = await Promise.all([
				loadMerged(""), loadMerged("_top"), loadMerged("_bottom"), loadMerged("_top_bottom"),
				readFile(resolve(modelDirectory, entry.large ? "large_cogwheel_shaftless.json" : "cogwheel_shaftless.json"), "utf8").then(JSON.parse),
				readFile(resolve(modelDirectory, "shaft_half.json"), "utf8").then(JSON.parse),
				readFile(resolve(modelDirectory, family, "item.json"), "utf8").then(JSON.parse),
				readFile(resolve(generatedDirectory, "item", `${blockName}.json`), "utf8").then(JSON.parse)
			]);
			const converted = convertEncasedCogwheelVisual({
				identifier: `geometry.createbedrock.${entry.name}`,
				casingModels: { none, top, bottom, top_bottom: topBottom },
				cogModel,
				shaftModel,
				itemModel: { ...itemBase, textures: { ...(itemBase.textures ?? {}), ...(itemVariant.textures ?? {}) } }
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, `${entry.name}_item.geo.json`), `${JSON.stringify(converted.item, null, 2)}\n`);
			await writeKineticComponentAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "gearbox_visual_proxy") {
			const [casingModel, shaftModel] = await Promise.all([
				readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/gearbox/block.json"), "utf8").then(JSON.parse),
				readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/shaft_half.json"), "utf8").then(JSON.parse)
			]);
			const geometries = convertGearboxVisual({
				identifierPrefix: "geometry.createbedrock.gearbox_visual",
				casingModel,
				shaftModel
			});
			for (const [axis, geometry] of Object.entries(geometries))
				await writeFile(resolve(entityOutputDirectory, `gearbox_visual_${axis}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			await writeKineticComponentAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "speed_controller_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const load = relative => readFile(resolve(modelDirectory, relative), "utf8").then(JSON.parse);
			const converted = convertSpeedControllerVisual({
				casing: await load("rotation_speed_controller/block.json"),
				bracket: await load("rotation_speed_controller/bracket.json"),
				item: await load("rotation_speed_controller/item.json"), shaft: await load("shaft.json")
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, "rotation_speed_controller_item.geo.json"), `${JSON.stringify(converted.item, null, 2)}\n`);
			await writeControlledTransmissionAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "controlled_transmission_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const load = relative => readFile(resolve(modelDirectory, relative), "utf8").then(JSON.parse);
			if (entry.transmission === "sequenced_gearshift") {
				const idle = await load("sequenced_gearshift/idle.json");
				const stageModels = await Promise.all(Array.from({ length: 6 }, async (_, stage) => stage === 0 ? idle : ({
					...idle, textures: { ...idle.textures, ...(await load(`sequenced_gearshift/seq_${stage}.json`)).textures }
				})));
				const converted = convertControlledTransmissionVisual({
					identifier: `geometry.createbedrock.${entry.name}`,
					casingOffModel: idle, casingOnModel: idle, stageModels,
					itemModel: await load("sequenced_gearshift/item.json"), shaftModel: await load("shaft_half.json")
				});
				await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
				await writeFile(resolve(outputDirectory, `${entry.transmission}_item.geo.json`), `${JSON.stringify(converted.item, null, 2)}\n`);
				await writeControlledTransmissionAtlas(resourcePackRoot);
				continue;
			}
			const [gearshiftBase, baseVariant, poweredVariant, itemModel, shaftModel] = await Promise.all([
				load("gearshift/block.json"),
				load(`${entry.transmission}/block.json`),
				load(`${entry.transmission}/block_powered.json`),
				load(`${entry.transmission}/item.json`),
				load("shaft_half.json")
			]);
			const casingOffModel = {
				...gearshiftBase,
				textures: { ...(gearshiftBase.textures ?? {}), ...(baseVariant.textures ?? {}) }
			};
			const casingOnModel = {
				...casingOffModel,
				textures: { ...(casingOffModel.textures ?? {}), ...(poweredVariant.textures ?? {}) }
			};
			const converted = convertControlledTransmissionVisual({
				identifier: `geometry.createbedrock.${entry.name}`,
				casingOffModel,
				casingOnModel,
				itemModel,
				shaftModel
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, `${entry.transmission}_item.geo.json`), `${JSON.stringify(converted.item, null, 2)}\n`);
			await writeControlledTransmissionAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "chain_drive_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block/encased_chain_drive");
			const generatedDirectory = resolve(repositoryRoot, "src/generated/resources/assets/create/models");
			const baseModels = Object.fromEntries(await Promise.all(CHAIN_DRIVE_MODEL_VARIANTS.map(async variant => [
				variant,
				JSON.parse(await readFile(resolve(modelDirectory, `${variant}.json`), "utf8"))
			])));
			const adjustable = entry.transmission === "adjustable_chain_gearshift";
			const mergeVariant = async (variant, powered) => {
				if (!adjustable) return baseModels[variant];
				const overlay = JSON.parse(await readFile(resolve(generatedDirectory, "block",
					`adjustable_chain_gearshift_${variant}${powered ? "_powered" : ""}.json`), "utf8"));
				return { ...baseModels[variant], textures: { ...(baseModels[variant].textures ?? {}), ...(overlay.textures ?? {}) } };
			};
			const casingOffModels = Object.fromEntries(await Promise.all(CHAIN_DRIVE_MODEL_VARIANTS.map(async variant => [variant, await mergeVariant(variant, false)])));
			const casingOnModels = Object.fromEntries(await Promise.all(CHAIN_DRIVE_MODEL_VARIANTS.map(async variant => [variant, await mergeVariant(variant, true)])));
			const baseItem = JSON.parse(await readFile(resolve(modelDirectory, "item.json"), "utf8"));
			const itemOverlay = adjustable
				? JSON.parse(await readFile(resolve(generatedDirectory, "item/adjustable_chain_gearshift.json"), "utf8"))
				: {};
			const itemModel = { ...baseItem, textures: { ...(baseItem.textures ?? {}), ...(itemOverlay.textures ?? {}) } };
			const shaftModel = JSON.parse(await readFile(resolve(repositoryRoot, "src/main/resources/assets/create/models/block/shaft.json"), "utf8"));
			const converted = convertChainDriveVisual({
				identifier: `geometry.createbedrock.${entry.name}`,
				casingOffModels,
				casingOnModels,
				itemModel,
				shaftModel
			});
			await writeFile(resolve(entityOutputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(converted.visual, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, `${entry.transmission}_item.geo.json`), `${JSON.stringify(converted.item, null, 2)}\n`);
			await writeChainDriveAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "gauge_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block/gauge");
			const [base, dial, head] = await Promise.all([
				readFile(resolve(modelDirectory, "base_wall.json"), "utf8"),
				readFile(resolve(modelDirectory, "dial.json"), "utf8"),
				readFile(resolve(modelDirectory, entry.gauge, "head.json"), "utf8")
			]);
			const geometry = convertGaugeProxy({
				identifier: `geometry.createbedrock.${entry.name}`,
				base: JSON.parse(base),
				dial: JSON.parse(dial),
				head: JSON.parse(head),
				level: entry.level
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "crushing_wheel_proxy") {
			const geometry = convertCrushingWheelObj({
				identifier: `geometry.createbedrock.${entry.name}`,
				source: await readFile(source, "utf8")
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			const visual = convertCrushingWheelVisual({
				identifier: `geometry.createbedrock.${entry.name}_visual`,
				source: await readFile(source, "utf8")
			});
			await writeFile(resolve(outputDirectory, `${entry.name}_visual.geo.json`), `${JSON.stringify(visual, null, 2)}\n`);
			await writeCrushingWheelAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "crushing_wheel_controller_proxy") {
			const geometry = convertCrushingWheelControllerProxy(`geometry.createbedrock.${entry.name}`);
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "creative_motor_shaft_proxy") {
			const model = JSON.parse(await readFile(source, "utf8"));
			const geometry = convertCreativeMotorShaftProxy({ identifier: `geometry.createbedrock.${entry.name}`, model });
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "creative_motor_visual_proxy") {
			const modelDirectory = resolve(repositoryRoot, "src/main/resources/assets/create/models/block");
			const [horizontalSource, verticalSource, shaftSource] = await Promise.all([
				readFile(resolve(modelDirectory, "creative_motor/block.json"), "utf8"),
				readFile(resolve(modelDirectory, "creative_motor/block_vertical.json"), "utf8"),
				readFile(resolve(modelDirectory, "shaft_half.json"), "utf8")
			]);
			const shaftModel = JSON.parse(shaftSource);
			for (const [orientation, casingModel] of [["horizontal", JSON.parse(horizontalSource)], ["vertical", JSON.parse(verticalSource)]]) {
				const geometry = convertCreativeMotorVisual({
					identifier: `geometry.createbedrock.creative_motor_visual_${orientation}`,
					casingModel,
					orientation,
					shaftModel
				});
				await writeFile(resolve(entityOutputDirectory, `creative_motor_visual_${orientation}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			}
			await writeCreativeMotorAtlas(resourcePackRoot);
			const valueBoard = convertCreativeMotorValueBoard("geometry.createbedrock.creative_motor_value_board");
			const animationDirectory = resolve(resourcePackRoot, "animations");
			const textureDirectory = resolve(resourcePackRoot, "textures/createbedrock/kinetics");
			await mkdir(animationDirectory, { recursive: true });
			await mkdir(textureDirectory, { recursive: true });
			await writeFile(resolve(entityOutputDirectory, "creative_motor_value_board.geo.json"), `${JSON.stringify(valueBoard, null, 2)}\n`);
			await writeFile(resolve(animationDirectory, "creative_motor_value_board.animation.json"), `${JSON.stringify(creativeMotorValueBoardAnimation(), null, 2)}\n`);
			await writeFile(resolve(textureDirectory, "creative_motor_value_board.png"), encodePngRgba({
				width: 2,
				height: 1,
					rgba: Buffer.from([51, 51, 51, 255, 237, 237, 237, 255])
			}));
			continue;
		}
		if (entry.converter === "blaze_burner_proxy") {
			const geometry = convertBlazeBurnerObj({
				identifier: `geometry.createbedrock.${entry.name}`,
				source: await readFile(source, "utf8")
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "lectern_controller_proxy") {
			const geometry = convertLecternControllerProxy(`geometry.createbedrock.${entry.name}`);
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		const model = JSON.parse(await readFile(source, "utf8"));
		if (entry.converter === "kinetic_component_visual_proxy") {
			// Preserve the shared static geometry: encased shafts, gearshifts and
			// contraption projections also reference it with their own materials.
			const geometry = convertJavaModel({
				identifier: `geometry.createbedrock.${entry.name}`,
				model,
				materialName: entry.materialName,
				textureOverrides: entry.textureOverrides
			});
			const visual = convertKineticComponentVisual({
				identifier: `geometry.createbedrock.${entry.name}_visual`,
				model
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			await writeFile(resolve(outputDirectory, `${entry.name}_visual.geo.json`), `${JSON.stringify(visual, null, 2)}\n`);
			await writeKineticComponentAtlas(resourcePackRoot);
			continue;
		}
		if (entry.converter === "full_cube_proxy") {
			const geometry = convertFullCubeParent({
				identifier: `geometry.createbedrock.${entry.name}`,
				model
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		if (entry.converter === "cube_column_proxy") {
			const geometry = convertCubeColumnParent({
				identifier: `geometry.createbedrock.${entry.name}`,
				model
			});
			await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
			continue;
		}
		const geometry = convertJavaModel({
			identifier: `geometry.createbedrock.${entry.name}`,
			model,
			materialName: entry.materialName,
			textureOverrides: entry.textureOverrides
		});
		await writeFile(resolve(outputDirectory, `${entry.name}.geo.json`), `${JSON.stringify(geometry, null, 2)}\n`);
		if (entry.name.startsWith("fluid_tank")) {
			for (const filledGeometry of addTankFillLevels(geometry, entry.name)) {
				const identifier = filledGeometry["minecraft:geometry"][0].description.identifier.replace("geometry.createbedrock.", "");
				await writeFile(resolve(outputDirectory, `${identifier}.geo.json`), `${JSON.stringify(filledGeometry, null, 2)}\n`);
			}
		}
	}
	return JAVA_MODELS.length;
}
