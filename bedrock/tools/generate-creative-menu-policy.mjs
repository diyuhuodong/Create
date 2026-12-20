import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { COLORS, COLOR_GROUPS, createJavaCreativePolicy, readCreativeDefinitions, resolveCreativeRule, validateCreativeMenuPolicy } from "./creative-menu-policy.mjs";

const bedrockRoot = resolve(import.meta.dirname, "..");
const labels = { visible: "普通可见", search_only: "仅搜索可见（基岩适配）", hidden: "隐藏", conditional: "条件显示（本包隐藏）", not_inventory: "非物品栏注册" };

export async function generateCreativeMenuPolicy() {
	const packRoot = resolve(bedrockRoot, "behavior_pack");
	const javaRows = await createJavaCreativePolicy(), definitions = await readCreativeDefinitions(packRoot);
	const language = new Map((await readFile(resolve(bedrockRoot, "resource_pack/texts/zh_CN.lang"), "utf8"))
		.split(/\r?\n/).filter(line => line.includes("=")).map(line => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]));
	const bedrockRows = [];
	let changed = 0;
	for (const definition of definitions) {
		const rule = resolveCreativeRule(definition, javaRows);
		let menu = definition.description.menu_category;
		if (!rule.visible) menu = { category: "none", is_hidden_in_commands: false };
		else if (rule.group) menu = { category: "construction", group: rule.group };
		else if (!menu?.category || menu.category === "none") menu = { category: definition.kind === "block" ? "construction" : "items" };
		if (JSON.stringify(menu) !== JSON.stringify(definition.description.menu_category)) {
			const path = resolve(packRoot, definition.path), text = await readFile(path, "utf8");
			// Only mechanically rewrite this flat description object; preserve all gameplay data and formatting.
			const menuPattern = /"menu_category"\s*:\s*\{[^}]*\}/;
			const result = menuPattern.test(text) ? text.replace(menuPattern, `"menu_category": ${JSON.stringify(menu)}`)
				: text.replace(/("identifier"\s*:\s*"createbedrock:[^"]+")/, `$1,\n      "menu_category": ${JSON.stringify(menu)}`);
			if (result === text) throw new Error(`Cannot normalize menu object: ${path}`);
			await writeFile(path, result);
			changed++;
		}
		bedrockRows.push({ kind: definition.kind, id: definition.id, path: definition.path,
			nameZh: language.get(`${definition.kind === "block" ? "tile" : "item"}.createbedrock:${definition.id}.name`) ?? definition.id,
			...rule, menu });
	}
	const groups = COLOR_GROUPS.map(group => ({
		group_identifier: { icon: `createbedrock:${group.anchor}`, name: `createbedrock:creative_${group.name}` },
		items: [...new Set([group.anchor, ...COLORS.map(color => `${color}_${group.suffix}`)])].map(id => `createbedrock:${id}`)
	}));
	await mkdir(resolve(packRoot, "item_catalog"), { recursive: true });
	await writeFile(resolve(packRoot, "item_catalog/crafting_item_catalog.json"), `${JSON.stringify({ format_version: "1.21.60",
		"minecraft:crafting_items_catalog": { categories: [{ category_name: "construction", groups }] } }, null, 2)}\n`);
	for (const [locale, key] of [["zh_CN", "zh"], ["en_US", "en"]]) {
		const path = resolve(bedrockRoot, `resource_pack/texts/${locale}.lang`);
		let text = (await readFile(path, "utf8")).replace(/^createbedrock:creative_[^\r\n]*\r?\n/gm, "").trimEnd();
		text += `\n${COLOR_GROUPS.map(group => `createbedrock:creative_${group.name}=${group[key]}`).join("\n")}\n`;
		await writeFile(path, text);
	}
	const summary = await validateCreativeMenuPolicy(packRoot);
	const javaSummary = Object.fromEntries(Object.keys(labels).map(key => [key, javaRows.filter(row => row.visibility === key).length]));
	const report = { schemaVersion: 1, baseline: "本仓库 Java Create 源码；无附加兼容矿石模组，不代表所有第三方整合包",
		javaSummary, bedrockSummary: summary, javaEntries: javaRows, bedrockDefinitions: bedrockRows };
	await writeFile(resolve(bedrockRoot, "data/creative-menu-audit.json"), `${JSON.stringify(report, null, "\t")}\n`);
	const md = ["# Java Create / Bedrock 创造物品栏全量核对", "", "此文件由 `node tools/generate-creative-menu-policy.mjs` 生成。这里的可见/不可见只指创造物品栏和搜索，不是世界模型的显示开关。", "",
		"## 核对范围与基准", "", `${report.baseline}。共核对 Java ${javaRows.length} 个注册记录，逐项覆盖基岩 ${bedrockRows.length} 个方块/物品定义。方块、物品可能共用同名 ID，统计的是注册定义，不是背包中唯一图标数。`, "",
		...Object.entries(javaSummary).map(([key, count]) => `- ${labels[key]}：${count}`), "",
		`基岩：可见 ${summary.visible} 个定义（含 ${summary.searchOnlyAdapted} 个搜索适配项和专用指南），隐藏 ${summary.hidden} 个定义（含 ${summary.conditionalHidden} 个条件项）。`, "",
		"## 规则与边界", "",
		"1. 读取 AllCreativeModeTabs 的明确排除名单、标签条件和搜索规则；解析实际注册 ID，避免 INCOMPLETE_REINFORCED_SHEET 实际叫 unprocessed_obsidian_sheet 的别名漏项。",
		"2. 同时核实 AllBlocks 是否注册独立物品：粉碎轮控制器、动力曲轴、转向架、内部占位块、染色风帆/辉光管等不能因为有方块注册就对外展示。金属梁包住的传动杆也没有独立物品；纠正 0.1.85 的错误判断。",
		"3. 条件项由 TagDependentIngredientItem.shouldHide 检查对应矿石物品标签；不是检查锭。当前基准不含这些兼容矿石，因此隐藏 9 项。若将来接入兼容矿石，需要重新生成条件策略。",
		"4. Java 的 77 个 SEARCH_TAB_ONLY 条目不能直接等同于隐藏：基岩颜色变体保留搜索并分为 5 个可折叠组，以铜手轮、红坐垫、红桌布、白邮箱、棕工具箱为默认图标；烈焰蛋糕底座保留普通可见。这是平台适配，不宣称完全一致。",
		"5. 所有隐藏条目保留 ID、方块状态、脚本、配方和世界数据；menu_category=none，is_hidden_in_commands=false。没有删除旧世界里的设备，未调整动力或渲染。",
		"6. 基岩专用工程师指南保留可见；旧库存链接/通用邮箱/运行时包裹和两种附魔替代升级物品不冒充 Java 创造页物品，隐藏但保留功能及已有配方。",
		"7. 本次是菜单全量修复，不是隐藏设备获取行为全部完成。原先暂留的 6 种传动杆/齿轮机壳、动力曲轴和电梯触点现已隐藏；它们的包壳/自动生成等正常获取链仍有待补全，不能将下表的 Java 入口解释为基岩已经实现。测试世界可用显式 /give 或 /setblock 访问已注册 ID，具体命令可见性及分组需实机验证。", "",
		"依据：本地 `src/main/java/com/simibubi/create/AllCreativeModeTabs.java`、`AllBlocks.java`、`AllItems.java`、`content/logistics/box/PackageStyles.java`、`foundation/item/TagDependentIngredientItem.java`，以及 `src/{main,generated}/resources/assets/create/models/item` 交叉检查。", "",
		"基岩分组依据：[官方 Crafting Item Catalog 文档](https://learn.microsoft.com/en-us/minecraft/creator/documents/craftingitemcatalogdocumentation?view=minecraft-bedrock-stable)。该机制没有 Java SEARCH_TAB_ONLY 的一一对应开关。", "",
		"## 实机验收", "", "- 启用新版本行为包和资源包，确认包版本一致。",
		"- 搜索传动杆、齿轮、大齿轮、创造马达、扳手：仍应可见。",
		"- 搜索粉碎轮控制器、动力曲轴、金属梁包住的传动杆、染色风帆：不应出现独立创造物品。白色风帆与基础辉光管应可见。",
		"- 建造分类检查 5 个可折叠颜色组；搜索蓝色坐垫/黑色邮箱等仍应可取出。",
		"- 重新进入旧世界：原有包壳传动杆、运行时方块等应保留且没有 missing identifier 报错。",
		"- 检查内容日志，特别是 item_catalog 的分组冲突、未知物品和语言键警告。", "",
		"## Java 全量清单", "", "| 注册类型 | ID | 中文名 | Java 可见性 | 判定依据 / Java 获取入口 |", "| --- | --- | --- | --- | --- |",
		...javaRows.map(row => `| ${row.kind} | ${row.id} | ${row.nameZh.replaceAll("|", "/")} | ${labels[row.visibility]} | ${row.reason} |`), "",
		"## 基岩逐文件执行清单", "", "| 类型 / ID | 中文名 | 基岩菜单 | 对应 Java / 扩展理由 |", "| --- | --- | --- | --- |",
		...bedrockRows.map(row => `| ${row.kind}:${row.id} | ${row.nameZh.replaceAll("|", "/")} | ${row.visible ? row.group ?? "可见" : "隐藏"} | ${row.javaSourceKey ?? row.reason} |`), ""
	].join("\n");
	await writeFile(resolve(bedrockRoot, "docs/creative-menu-full-audit.md"), md);
	console.log(`Creative menu audit: ${JSON.stringify(summary)}; changed ${changed} definitions.`);
	return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await generateCreativeMenuPolicy();
