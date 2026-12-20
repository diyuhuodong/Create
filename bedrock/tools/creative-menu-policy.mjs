import { readFile, readdir, access } from "node:fs/promises";
import { resolve } from "node:path";

const bedrockRoot = resolve(import.meta.dirname, "..");
const repositoryRoot = resolve(bedrockRoot, "..");
const javaRoot = "src/main/java/com/simibubi/create";
export const COLORS = Object.freeze(["white", "orange", "magenta", "light_blue", "yellow", "lime", "pink", "gray",
	"light_gray", "cyan", "purple", "blue", "brown", "green", "red", "black"]);

// Audited against AllBlocks registrations, NOT inferred only from the exclusion list.
export const INTERNAL_BLOCKS = Object.freeze({
	andesite_belt_funnel: "传送带上的安山漏斗状态；入口为 andesite_funnel",
	brass_belt_funnel: "传送带上的黄铜漏斗状态；入口为 brass_funnel",
	belt: "由 belt_connector 连接传动杆生成",
	chocolate: "巧克力流体方块；物品入口为 chocolate_bucket",
	honey: "蜂蜜流体方块；物品入口为 honey_bucket",
	copycat_bars: "复制方块的内部渲染模板",
	copycat_base: "复制方块的内部渲染模板",
	crushing_wheel_controller: "粉碎轮对之间自动生成的控制方块",
	encased_fluid_pipe: "流体管道的包壳状态；入口为 fluid_pipe 与铜机壳",
	fake_track: "曲线轨道内部占位方块；入口为 track",
	glass_fluid_pipe: "流体管道的玻璃状态；入口为 fluid_pipe",
	large_bogey: "列车站组装时生成的大转向架",
	small_bogey: "列车站组装时生成的小转向架",
	lectern_controller: "放在讲台上的链接控制器；入口为 linked_controller",
	lit_blaze_burner: "烈焰人燃烧室内部点火状态",
	mechanical_piston_head: "机械活塞运动时生成的活塞头",
	metal_girder_encased_shaft: "金属梁包住的传动杆；入口为 metal_girder 与 shaft",
	minecart_anchor: "矿车结构内部锚点",
	powered_shaft: "蒸汽机连接传动杆形成的动力曲轴；入口为 shaft 与 steam_engine",
	pulley_magnet: "绳索滑轮生成的磁铁端点",
	rope: "绳索滑轮生成的绳索",
	steam_whistle_extension: "蒸汽笛的延长段",
	water_wheel_structure: "大水车多方块结构占位方块"
});

export const COLOR_GROUPS = Object.freeze([
	{ suffix: "valve_handle", anchor: "copper_valve_handle", name: "valve_handles", zh: "阀门手轮", en: "Valve Handles" },
	{ suffix: "seat", anchor: "red_seat", name: "seats", zh: "坐垫", en: "Seats" },
	{ suffix: "table_cloth", anchor: "red_table_cloth", name: "table_cloths", zh: "桌布", en: "Table Cloths" },
	{ suffix: "postbox", anchor: "white_postbox", name: "postboxes", zh: "包裹邮箱", en: "Package Postboxes" },
	{ suffix: "toolbox", anchor: "brown_toolbox", name: "toolboxes", zh: "工具箱", en: "Toolboxes" }
]);

const extraRules = {
	"block:packager_link": { visibility: "hidden", reason: "基岩旧库存链接别名；Java 正式入口为 stock_link" },
	"block:package_postbox": { visibility: "hidden", reason: "基岩旧通用邮箱；使用 white_postbox 等正式颜色入口" },
	"item:package": { visibility: "hidden", reason: "基岩物流运行时包裹载体；Java 物品栏使用标准纸箱样式" },
	"item:capacity_upgrade": { visibility: "hidden", reason: "基岩容量附魔的物品替代；非 Java 独立物品，保留合成配方" },
	"item:potato_recovery_upgrade": { visibility: "hidden", reason: "基岩马铃薯回收附魔的物品替代；非 Java 独立物品，保留合成配方" },
	"item:engineers_guide": { visibility: "visible", reason: "基岩专用工程师指南，保留帮助入口；不计作 Java 原生物品" }
};
async function json(path) { return JSON.parse(await readFile(path, "utf8")); }
async function exists(path) { try { await access(path); return true; } catch { return false; } }

function fieldId(source, field, conditional = false) {
	const expression = conditional
		? new RegExp(`\\b${field}\\s*=\\s*compatCrushedOre\\((\\w+)\\)`)
		: new RegExp(`\\b${field}\\s*=\\s*(?:REGISTRATE\\s*\\.\\s*)?(?:block|item|ingredient|sequencedIngredient)\\(\\s*"([^"]+)"`);
	const value = source.match(expression)?.[1];
	if (!value) throw new Error(`Unresolved Java creative field ${field}; audit its registration explicitly`);
	return conditional ? `crushed_raw_${value.toLowerCase()}` : value;
}

export async function createJavaCreativePolicy() {
	const [catalog, tabs, blocks, items, translations] = await Promise.all([
		json(resolve(bedrockRoot, "data/java-registration-catalog.json")),
		readFile(resolve(repositoryRoot, javaRoot, "AllCreativeModeTabs.java"), "utf8"),
		readFile(resolve(repositoryRoot, javaRoot, "AllBlocks.java"), "utf8"),
		readFile(resolve(repositoryRoot, javaRoot, "AllItems.java"), "utf8"),
		json(resolve(repositoryRoot, "src/main/resources/assets/create/lang/zh_cn.json"))
	]);
	const explicit = new Map();
	const exclusionSource = tabs.split("simpleExclusions = List.of(")[1]?.split(");")[0];
	if (!exclusionSource) throw new Error("Java creative exclusion declaration changed");
	for (const match of exclusionSource.matchAll(/All(Items|Blocks)\.(\w+)/g)) {
		const kind = match[1] === "Items" ? "item" : "block";
		explicit.set(`${kind}:${fieldId(kind === "item" ? items : blocks, match[2])}`, match[0]);
	}
	const conditional = new Set();
	const conditionalSource = tabs.split("tagDependentExclusions = List.of(")[1]?.split(");")[0];
	if (!conditionalSource) throw new Error("Java conditional exclusion declaration changed");
	for (const match of conditionalSource.matchAll(/AllItems\.(\w+)/g)) conditional.add(fieldId(items, match[1], true));
	const rows = [];
	for (const entry of catalog.entries) {
		const id = entry.javaIdentifier.split(":")[1], key = `${entry.kind}:${id}`;
		let visibility = "visible", reason = "Java 注册独立物品，正常显示于所属创造页及搜索页";
		if (!["item", "block"].includes(entry.kind)) {
			visibility = "not_inventory"; reason = "实体、方块实体或流体注册，不是创造物品栏条目";
		} else if (explicit.has(key)) {
			visibility = "hidden"; reason = `Java 创造页明确排除 ${explicit.get(key)}`;
		} else if (entry.kind === "item" && conditional.has(id)) {
			visibility = "conditional"; reason = "Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏";
		} else if (entry.kind === "item" && /^rare_.+_package$/.test(id)) {
			visibility = "hidden"; reason = "PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除";
		} else if (entry.kind === "block" && (INTERNAL_BLOCKS[id]
			|| COLORS.some(color => color !== "white" && id === `${color}_sail`)
			|| COLORS.some(color => color !== "orange" && id === `${color}_nixie_tube`))) {
			visibility = "hidden"; reason = INTERNAL_BLOCKS[id] ?? "染色状态无独立物品注册；使用白色风帆或基础辉光管染色";
		} else if (id === "blaze_cake_base" || COLOR_GROUPS.some(group =>
			id !== group.anchor && COLORS.some(color => id === `${color}_${group.suffix}`))) {
			visibility = "search_only";
			reason = id === "blaze_cake_base" ? "Java 仅搜索页显示；基岩没有等价开关，保留普通可见和搜索"
				: "Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价）";
		}
		// Missing item models are a cross-check, not the sole source of policy.
		if (entry.kind === "block") {
			const hasItemModel = (await Promise.all(["main", "generated"].map(tree => exists(resolve(repositoryRoot,
				`src/${tree}/resources/assets/create/models/item/${id}.json`))))).some(Boolean);
			if (!hasItemModel && visibility !== "hidden") throw new Error(`Unaudited Java block without item model: ${id}`);
			if (hasItemModel && (INTERNAL_BLOCKS[id] || /_(sail|nixie_tube)$/.test(id) && id !== "white_sail"))
				throw new Error(`Previously internal Java block now has an item model; re-audit ${id}`);
		}
		rows.push({ sourceKey: entry.sourceKey, kind: entry.kind, id,
			nameZh: translations[`${entry.kind}.create.${id}`] ?? translations[`item.create.${id}`] ?? translations[`block.create.${id}`] ?? `${id}（技术注册）`,
			visibility, reason, sources: entry.sources });
	}
	for (const key of explicit.keys()) if (!rows.some(row => `${row.kind}:${row.id}` === key)) throw new Error(`Java exclusion missing from catalog: ${key}`);
	return rows;
}

export async function readCreativeDefinitions(behaviorPackRoot) {
	const definitions = [], registered = new Set();
	for (const kind of ["block", "item"]) {
		for (const file of (await readdir(resolve(behaviorPackRoot, `${kind}s`), { recursive: true })).filter(file => file.endsWith(".json")).sort()) {
			const path = `${kind}s/${file.replaceAll("\\", "/")}`;
			const data = await json(resolve(behaviorPackRoot, path));
			const description = data[`minecraft:${kind}`]?.description;
			if (!description?.identifier?.startsWith("createbedrock:")) throw new Error(`Unknown inventory registration: ${path}`);
			const key = `${kind}:${description.identifier}`;
			if (registered.has(key)) throw new Error(`Duplicate inventory registration: ${key}`);
			registered.add(key);
			definitions.push({ kind, id: description.identifier.split(":")[1], path, data, description });
		}
	}
	return definitions;
}

export function resolveCreativeRule(definition, javaRows) {
	const key = `${definition.kind}:${definition.id}`;
	const row = javaRows.find(row => `${row.kind}:${row.id}` === key)
		// Bedrock uses a block projection for Java's vertical gearbox item.
		?? (key === "block:vertical_gearbox" ? javaRows.find(row => row.kind === "item" && row.id === "vertical_gearbox") : undefined);
	const rule = row ?? extraRules[key];
	if (!rule) throw new Error(`Unaudited Bedrock inventory entry: ${key}`);
	const visible = ["visible", "search_only"].includes(rule.visibility);
	const group = visible ? COLOR_GROUPS.find(group => definition.id === group.anchor
		|| COLORS.some(color => definition.id === `${color}_${group.suffix}`)) : undefined;
	return { javaSourceKey: row?.sourceKey ?? null, visibility: rule.visibility, visible,
		reason: rule.reason, group: group ? `createbedrock:creative_${group.name}` : null };
}

export async function validateCreativeMenuPolicy(behaviorPackRoot) {
	const rows = await createJavaCreativePolicy(), definitions = await readCreativeDefinitions(behaviorPackRoot);
	const covered = new Set(), counts = { hidden: 0, visible: 0, searchOnlyAdapted: 0, conditionalHidden: 0, javaEntries: rows.length };
	for (const definition of definitions) {
		const rule = resolveCreativeRule(definition, rows);
		if (rule.javaSourceKey) covered.add(rule.javaSourceKey);
		const menu = definition.description.menu_category;
		if (Boolean(menu?.category && menu.category !== "none") !== rule.visible)
			throw new Error(`${definition.path}: expected ${rule.visible ? "visible" : "hidden"} creative entry`);
		if (menu?.is_hidden_in_commands === true) throw new Error(`${definition.path}: diagnostic command access must remain enabled`);
		if (rule.group && (menu?.group !== rule.group || menu?.category !== "construction"))
			throw new Error(`${definition.path}: expected creative color group ${rule.group}`);
		counts[rule.visible ? "visible" : "hidden"]++;
		if (rule.visibility === "search_only") counts.searchOnlyAdapted++;
		if (rule.visibility === "conditional") counts.conditionalHidden++;
	}
	for (const row of rows.filter(row => row.kind === "block" || row.kind === "item"))
		if (!covered.has(row.sourceKey)) throw new Error(`Missing Bedrock creative classification: ${row.sourceKey}`);
	const catalog = await json(resolve(behaviorPackRoot, "item_catalog/crafting_item_catalog.json"));
	const groups = catalog["minecraft:crafting_items_catalog"]?.categories?.find(category => category.category_name === "construction")?.groups;
	for (const group of COLOR_GROUPS) {
		const actual = groups?.find(entry => entry.group_identifier?.name === `createbedrock:creative_${group.name}`);
		const expected = new Set([group.anchor, ...COLORS.map(color => `${color}_${group.suffix}`)].map(id => `createbedrock:${id}`));
		if (actual?.group_identifier?.icon !== `createbedrock:${group.anchor}` || actual.items.length !== expected.size
			|| new Set(actual.items).size !== expected.size || actual.items.some(id => !expected.has(id)))
			throw new Error(`Creative color catalog group mismatch: ${group.name}`);
	}
	return counts;
}
