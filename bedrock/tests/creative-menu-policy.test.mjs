import assert from "node:assert/strict";
import { readFile, mkdtemp, writeFile, rm, cp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import test from "node:test";
import { createJavaCreativePolicy, validateCreativeMenuPolicy, readCreativeDefinitions, resolveCreativeRule, COLOR_GROUPS, COLORS } from "../tools/creative-menu-policy.mjs";

const root = resolve(import.meta.dirname, "..");
const pack = resolve(root, "behavior_pack");
const expected = { hidden: 100, visible: 660, searchOnlyAdapted: 77, conditionalHidden: 9, javaEntries: 881 };

test("creative inventory exhaustively covers every Java and Bedrock registration", async () => {
	assert.deepEqual(await validateCreativeMenuPolicy(pack), expected);
	const rows = await createJavaCreativePolicy();
	assert.equal(rows.filter(row => row.visibility === "visible").length, 582);
	assert.equal(rows.filter(row => row.visibility === "hidden").length, 86);
	assert.equal(rows.filter(row => row.visibility === "not_inventory").length, 127);
	const report = JSON.parse(await readFile(resolve(root, "data/creative-menu-audit.json"), "utf8"));
	assert.deepEqual(report.javaEntries, rows, "regenerate the complete audit when Java changes");
	assert.deepEqual(report.bedrockSummary, expected);
	const definitions = await readCreativeDefinitions(pack);
	assert.equal(report.bedrockDefinitions.length, definitions.length);
	for (const definition of definitions) {
		const actual = report.bedrockDefinitions.find(row => row.path === definition.path);
		assert.ok(actual, definition.path);
		assert.deepEqual(actual.menu, definition.description.menu_category, definition.path);
		assert.equal(actual.visible, resolveCreativeRule(definition, rows).visible);
	}
});

test("Java field aliases, non-item blocks, rare boxes and ore-conditional items are not exposed", async () => {
	const rows = await createJavaCreativePolicy();
	const find = (kind, id) => rows.find(row => row.kind === kind && row.id === id);
	assert.equal(find("item", "unprocessed_obsidian_sheet").visibility, "hidden");
	assert.match(find("item", "unprocessed_obsidian_sheet").reason, /INCOMPLETE_REINFORCED_SHEET/);
	assert.equal(find("item", "crushed_raw_aluminum").visibility, "conditional");
	for (const id of ["metal_girder_encased_shaft", "powered_shaft", "crushing_wheel_controller", "fake_track",
		"mechanical_piston_head", "small_bogey", "large_bogey", "rope", "belt", "elevator_contact",
		"andesite_encased_shaft", "brass_encased_large_cogwheel"]) assert.equal(find("block", id).visibility, "hidden", id);
	for (const color of COLORS) {
		if (color !== "white") assert.equal(find("block", `${color}_sail`).visibility, "hidden");
		if (color !== "orange") assert.equal(find("block", `${color}_nixie_tube`).visibility, "hidden");
	}
	for (const id of ["shaft", "cogwheel", "large_cogwheel", "creative_motor", "white_sail", "nixie_tube"])
		assert.equal(find("block", id).visibility, "visible", id);
	const packages = await readFile(resolve(root, "../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java"), "utf8");
	const rareIds = [...packages.matchAll(/rare\("([^"]+)"\)/g)].map(match => `rare_${match[1]}_package`);
	assert.equal(rareIds.length, 10);
	for (const id of rareIds) assert.equal(find("item", id).visibility, "hidden", id);
	assert.equal(find("item", "cardboard_package_12x12").visibility, "visible");
});

test("all 77 Java search-only entries remain searchable and colored variants use complete localized groups", async () => {
	const rows = await createJavaCreativePolicy(), definitions = await readCreativeDefinitions(pack);
	const javaTabs = await readFile(resolve(root, "../src/main/java/com/simibubi/create/AllCreativeModeTabs.java"), "utf8");
	const visibilityBody = javaTabs.split("makeVisibilityFunc() {")[1].split("return item ->")[0];
	assert.match(visibilityBody, /AllItems.BLAZE_CAKE_BASE, TabVisibility.SEARCH_TAB_ONLY/);
	const collections = ["DYED_VALVE_HANDLES", "SEATS", "TABLE_CLOTHS", "PACKAGE_POSTBOXES", "TOOLBOXES"];
	for (const [index, collection] of collections.entries()) {
		const body = visibilityBody.split(`AllBlocks.${collection}) {`)[1]?.split("for (BlockEntry")[0];
		assert.ok(body, `Java search-only family changed: ${collection}`);
		assert.ok(body.includes("TabVisibility.SEARCH_TAB_ONLY"));
		if (index === 0) assert.ok(!body.includes("DyeColor."), "All dyed valve handles are search-only");
		else assert.ok(body.includes(`DyeColor.${[null, "RED", "RED", "WHITE", "BROWN"][index]}`), "Java default color changed");
	}
	assert.equal(rows.filter(row => row.visibility === "search_only").length, 77);
	for (const group of COLOR_GROUPS) {
		for (const color of COLORS) {
			const id = `${color}_${group.suffix}`;
			assert.equal(rows.find(row => row.kind === "block" && row.id === id).visibility, id === group.anchor ? "visible" : "search_only", id);
			const rule = resolveCreativeRule(definitions.find(row => row.kind === "block" && row.id === id), rows);
			assert.equal(rule.visible, true);
			assert.equal(rule.group, `createbedrock:creative_${group.name}`);
		}
		for (const locale of ["en_US", "zh_CN"]) {
			const language = await readFile(resolve(root, `resource_pack/texts/${locale}.lang`), "utf8");
			assert.equal(language.split(/\r?\n/).filter(line => line.startsWith(`createbedrock:creative_${group.name}=`)).length, 1);
		}
	}
	const blaze = resolveCreativeRule(definitions.find(row => row.id === "blaze_cake_base"), rows);
	assert.equal(blaze.visible, true);
	assert.equal(blaze.group, null);
});

test("transmission names match Java Chinese translations", async () => {
	const java = JSON.parse(await readFile(resolve(root, "../src/main/resources/assets/create/lang/zh_cn.json"), "utf8"));
	const language = await readFile(resolve(root, "resource_pack/texts/zh_CN.lang"), "utf8");
	for (const id of ["shaft", "powered_shaft", "gantry_shaft", "metal_girder_encased_shaft",
		"andesite_encased_shaft", "brass_encased_shaft", "andesite_encased_cogwheel",
		"brass_encased_cogwheel", "andesite_encased_large_cogwheel", "brass_encased_large_cogwheel"])
		assert.ok(language.split(/\r?\n/).includes(`tile.createbedrock:${id}.name=${java[`block.create.${id}`]}`), id);
});

test("full inventory gate rejects re-exposure, unknown entries and incomplete color catalogs", async () => {
	const temporary = await mkdtemp(resolve(tmpdir(), "create-menu-test-"));
	try {
		for (const dir of ["items", "blocks", "item_catalog"]) await cp(resolve(pack, dir), resolve(temporary, dir), { recursive: true });
		assert.deepEqual(await validateCreativeMenuPolicy(temporary), expected);
		const hiddenPath = resolve(temporary, "blocks/powered_shaft.json"), original = await readFile(hiddenPath, "utf8");
		const modified = JSON.parse(original);
		modified["minecraft:block"].description.menu_category = { category: "items" };
		await writeFile(hiddenPath, JSON.stringify(modified));
		await assert.rejects(validateCreativeMenuPolicy(temporary), /powered_shaft.*expected hidden/);
		await writeFile(hiddenPath, original);
		modified["minecraft:block"].description.identifier = "createbedrock:unaudited_future_block";
		await writeFile(hiddenPath, JSON.stringify(modified));
		await assert.rejects(validateCreativeMenuPolicy(temporary), /Unaudited Bedrock/);
		await writeFile(hiddenPath, original);
		const catalogPath = resolve(temporary, "item_catalog/crafting_item_catalog.json");
		const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
		catalog["minecraft:crafting_items_catalog"].categories[0].groups[0].items.pop();
		await writeFile(catalogPath, JSON.stringify(catalog));
		await assert.rejects(validateCreativeMenuPolicy(temporary), /catalog group mismatch/);
	} finally {
		await rm(temporary, { recursive: true, force: true });
	}
});
