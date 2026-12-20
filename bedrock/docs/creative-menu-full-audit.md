# Java Create / Bedrock 创造物品栏全量核对

此文件由 `node tools/generate-creative-menu-policy.mjs` 生成。这里的可见/不可见只指创造物品栏和搜索，不是世界模型的显示开关。

## 核对范围与基准

本仓库 Java Create 源码；无附加兼容矿石模组，不代表所有第三方整合包。共核对 Java 881 个注册记录，逐项覆盖基岩 760 个方块/物品定义。方块、物品可能共用同名 ID，统计的是注册定义，不是背包中唯一图标数。

- 普通可见：582
- 仅搜索可见（基岩适配）：77
- 隐藏：86
- 条件显示（本包隐藏）：9
- 非物品栏注册：127

基岩：可见 660 个定义（含 77 个搜索适配项和专用指南），隐藏 100 个定义（含 9 个条件项）。

## 规则与边界

1. 读取 AllCreativeModeTabs 的明确排除名单、标签条件和搜索规则；解析实际注册 ID，避免 INCOMPLETE_REINFORCED_SHEET 实际叫 unprocessed_obsidian_sheet 的别名漏项。
2. 同时核实 AllBlocks 是否注册独立物品：粉碎轮控制器、动力曲轴、转向架、内部占位块、染色风帆/辉光管等不能因为有方块注册就对外展示。金属梁包住的传动杆也没有独立物品；纠正 0.1.85 的错误判断。
3. 条件项由 TagDependentIngredientItem.shouldHide 检查对应矿石物品标签；不是检查锭。当前基准不含这些兼容矿石，因此隐藏 9 项。若将来接入兼容矿石，需要重新生成条件策略。
4. Java 的 77 个 SEARCH_TAB_ONLY 条目不能直接等同于隐藏：基岩颜色变体保留搜索并分为 5 个可折叠组，以铜手轮、红坐垫、红桌布、白邮箱、棕工具箱为默认图标；烈焰蛋糕底座保留普通可见。这是平台适配，不宣称完全一致。
5. 所有隐藏条目保留 ID、方块状态、脚本、配方和世界数据；menu_category=none，is_hidden_in_commands=false。没有删除旧世界里的设备，未调整动力或渲染。
6. 基岩专用工程师指南保留可见；旧库存链接/通用邮箱/运行时包裹和两种附魔替代升级物品不冒充 Java 创造页物品，隐藏但保留功能及已有配方。
7. 本次是菜单全量修复，不是隐藏设备获取行为全部完成。原先暂留的 6 种传动杆/齿轮机壳、动力曲轴和电梯触点现已隐藏；它们的包壳/自动生成等正常获取链仍有待补全，不能将下表的 Java 入口解释为基岩已经实现。测试世界可用显式 /give 或 /setblock 访问已注册 ID，具体命令可见性及分组需实机验证。

依据：本地 `src/main/java/com/simibubi/create/AllCreativeModeTabs.java`、`AllBlocks.java`、`AllItems.java`、`content/logistics/box/PackageStyles.java`、`foundation/item/TagDependentIngredientItem.java`，以及 `src/{main,generated}/resources/assets/create/models/item` 交叉检查。

基岩分组依据：[官方 Crafting Item Catalog 文档](https://learn.microsoft.com/en-us/minecraft/creator/documents/craftingitemcatalogdocumentation?view=minecraft-bedrock-stable)。该机制没有 Java SEARCH_TAB_ONLY 的一一对应开关。

## 实机验收

- 启用新版本行为包和资源包，确认包版本一致。
- 搜索传动杆、齿轮、大齿轮、创造马达、扳手：仍应可见。
- 搜索粉碎轮控制器、动力曲轴、金属梁包住的传动杆、染色风帆：不应出现独立创造物品。白色风帆与基础辉光管应可见。
- 建造分类检查 5 个可折叠颜色组；搜索蓝色坐垫/黑色邮箱等仍应可取出。
- 重新进入旧世界：原有包壳传动杆、运行时方块等应保留且没有 missing identifier 报错。
- 检查内容日志，特别是 item_catalog 的分组冲突、未知物品和语言键警告。

## Java 全量清单

| 注册类型 | ID | 中文名 | Java 可见性 | 判定依据 / Java 获取入口 |
| --- | --- | --- | --- | --- |
| block | acacia_window | 金合欢木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | acacia_window_pane | 金合欢木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | adjustable_chain_gearshift | 可调节链式传动箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | analog_lever | 模拟拉杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_alloy_block | 安山合金块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_bars | 安山栏杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_belt_funnel | 安山传送带漏斗 | 隐藏 | 传送带上的安山漏斗状态；入口为 andesite_funnel |
| block | andesite_casing | 安山机壳 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_door | 安山门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_encased_cogwheel | 安山齿轮箱 | 隐藏 | Java 创造页明确排除 AllBlocks.ANDESITE_ENCASED_COGWHEEL |
| block | andesite_encased_large_cogwheel | 安山大齿轮箱 | 隐藏 | Java 创造页明确排除 AllBlocks.ANDESITE_ENCASED_LARGE_COGWHEEL |
| block | andesite_encased_shaft | 安山传动杆箱 | 隐藏 | Java 创造页明确排除 AllBlocks.ANDESITE_ENCASED_SHAFT |
| block | andesite_funnel | 安山漏斗 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_ladder | 安山梯子 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_pillar | 安山岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_scaffolding | 安山脚手架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_table_cloth | 安山桌面 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | andesite_tunnel | 安山隧道 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | asurine | 皓蓝石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | asurine_pillar | 皓蓝石柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | bamboo_window | 竹窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | bamboo_window_pane | 竹窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | basin | 工作盆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | belt | 传送带 | 隐藏 | 由 belt_connector 连接传动杆生成 |
| block | birch_window | 白桦木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | birch_window_pane | 白桦木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | black_nixie_tube | 黑色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | black_postbox | 黑色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | black_sail | 黑色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | black_seat | 黑色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | black_table_cloth | 黑色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | black_toolbox | 黑色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | black_valve_handle | 黑色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | blaze_burner | 烈焰人燃烧室 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | blue_nixie_tube | 蓝色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | blue_postbox | 蓝色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | blue_sail | 蓝色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | blue_seat | 蓝色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | blue_table_cloth | 蓝色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | blue_toolbox | 蓝色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | blue_valve_handle | 蓝色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | bound_cardboard_block | 捆装纸板块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_bars | 黄铜栏杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_belt_funnel | 黄铜传送带漏斗 | 隐藏 | 传送带上的黄铜漏斗状态；入口为 brass_funnel |
| block | brass_block | 黄铜块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_casing | 黄铜机壳 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_door | 黄铜门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_encased_cogwheel | 黄铜齿轮箱 | 隐藏 | Java 创造页明确排除 AllBlocks.BRASS_ENCASED_COGWHEEL |
| block | brass_encased_large_cogwheel | 黄铜大齿轮箱 | 隐藏 | Java 创造页明确排除 AllBlocks.BRASS_ENCASED_LARGE_COGWHEEL |
| block | brass_encased_shaft | 黄铜传动杆箱 | 隐藏 | Java 创造页明确排除 AllBlocks.BRASS_ENCASED_SHAFT |
| block | brass_funnel | 黄铜漏斗 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_ladder | 黄铜梯子 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_scaffolding | 黄铜脚手架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_table_cloth | 黄铜桌面 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brass_tunnel | 黄铜隧道 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brown_nixie_tube | 棕色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | brown_postbox | 棕色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | brown_sail | 棕色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | brown_seat | 棕色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | brown_table_cloth | 棕色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | brown_toolbox | 棕色工具箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | brown_valve_handle | 棕色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | calcite_pillar | 方解石柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cardboard_block | 纸板块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cart_assembler | 矿车装配站 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | chain_conveyor | 锁链传动轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cherry_window | 樱花木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cherry_window_pane | 樱花木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | chocolate | 巧克力 | 隐藏 | 巧克力流体方块；物品入口为 chocolate_bucket |
| block | chute | 溜槽 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | clipboard | 剪贴板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | clockwork_bearing | 时钟轴承 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | clutch | 离合器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cogwheel | 齿轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | content_observer | 智能侦测器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | contraption_controls | 动态结构控制器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | controller_rail | 控制铁轨 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | controls | 列车驾驶台 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_backtank | 铜背罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_bars | 铜栏杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_casing | 铜机壳 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_door | 铜门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_ladder | 铜梯子 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_scaffolding | 铜脚手架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_shingle_slab | 铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_shingle_stairs | 铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_shingles | 铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_table_cloth | 铜桌面 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_tile_slab | 铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_tile_stairs | 铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_tiles | 铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copper_valve_handle | 铜阀门手轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copycat_bars | 伪装栏杆 | 隐藏 | 复制方块的内部渲染模板 |
| block | copycat_base | 伪装基底 | 隐藏 | 复制方块的内部渲染模板 |
| block | copycat_panel | 伪装板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | copycat_step | 伪装半阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | creative_crate | 创造板条箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | creative_fluid_tank | 创造流体储罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | creative_motor | 创造马达 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crimsite | 绯红岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crimsite_pillar | 绯红岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crimson_window | 绯红木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crimson_window_pane | 绯红木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crushing_wheel | 粉碎轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | crushing_wheel_controller | 粉碎轮控制器 | 隐藏 | 粉碎轮对之间自动生成的控制方块 |
| block | cuckoo_clock | 布谷鸟闹钟 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite | 切制安山岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_brick_slab | 切制安山岩砖台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_brick_stairs | 切制安山岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_brick_wall | 切制安山岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_bricks | 切制安山岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_slab | 切制安山岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_stairs | 切制安山岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_andesite_wall | 切制安山岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine | 切制皓蓝石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_brick_slab | 切制皓蓝石砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_brick_stairs | 切制皓蓝石砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_brick_wall | 切制皓蓝石砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_bricks | 切制皓蓝石砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_slab | 切制皓蓝石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_stairs | 切制皓蓝石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_asurine_wall | 切制皓蓝石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite | 切制方解石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_brick_slab | 切制方解石砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_brick_stairs | 切制方解石砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_brick_wall | 切制方解石砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_bricks | 切制方解石砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_slab | 切制方解石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_stairs | 切制方解石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_calcite_wall | 切制方解石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite | 切制绯红岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_brick_slab | 切制绯红岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_brick_stairs | 切制绯红岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_brick_wall | 切制绯红岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_bricks | 切制绯红岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_slab | 切制绯红岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_stairs | 切制绯红岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_crimsite_wall | 切制绯红岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate | 切制深板岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_brick_slab | 切制深板岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_brick_stairs | 切制深板岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_brick_wall | 切制深板岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_bricks | 切制深板岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_slab | 切制深板岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_stairs | 切制深板岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_deepslate_wall | 切制深板岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite | 切制闪长岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_brick_slab | 切制闪长岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_brick_stairs | 切制闪长岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_brick_wall | 切制闪长岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_bricks | 切制闪长岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_slab | 切制闪长岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_stairs | 切制闪长岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_diorite_wall | 切制闪长岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone | 切制滴水石块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_brick_slab | 切制滴水石砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_brick_stairs | 切制滴水石砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_brick_wall | 切制滴水石砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_bricks | 切制滴水石砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_slab | 切制滴水石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_stairs | 切制滴水石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_dripstone_wall | 切制滴水石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite | 切制花岗岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_brick_slab | 切制花岗岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_brick_stairs | 切制花岗岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_brick_wall | 切制花岗岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_bricks | 切制花岗岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_slab | 切制花岗岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_stairs | 切制花岗岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_granite_wall | 切制花岗岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone | 切制石灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_brick_slab | 切制石灰岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_brick_stairs | 切制石灰岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_brick_wall | 切制石灰岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_bricks | 切制石灰岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_slab | 切制石灰岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_stairs | 切制石灰岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_limestone_wall | 切制石灰岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum | 切制赭金砂 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_brick_slab | 切制赭金砂砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_brick_stairs | 切制赭金砂砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_brick_wall | 切制赭金砂砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_bricks | 切制赭金砂砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_slab | 切制赭金砂台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_stairs | 切制赭金砂楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_ochrum_wall | 切制赭金砂墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia | 切制焦黑熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_brick_slab | 切制焦黑熔渣砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_brick_stairs | 切制焦黑熔渣砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_brick_wall | 切制焦黑熔渣砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_bricks | 切制焦黑熔渣砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_slab | 切制焦黑熔渣台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_stairs | 切制焦黑熔渣楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scorchia_wall | 切制焦黑熔渣墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria | 切制熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_brick_slab | 切制熔渣砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_brick_stairs | 切制熔渣砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_brick_wall | 切制熔渣砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_bricks | 切制熔渣砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_slab | 切制熔渣台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_stairs | 切制熔渣楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_scoria_wall | 切制熔渣墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff | 切制凝灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_brick_slab | 切制凝灰岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_brick_stairs | 切制凝灰岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_brick_wall | 切制凝灰岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_bricks | 切制凝灰岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_slab | 切制凝灰岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_stairs | 切制凝灰岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_tuff_wall | 切制凝灰岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium | 切制辉绿岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_brick_slab | 切制辉绿岩砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_brick_stairs | 切制辉绿岩砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_brick_wall | 切制辉绿岩砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_bricks | 切制辉绿岩砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_slab | 切制辉绿岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_stairs | 切制辉绿岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cut_veridium_wall | 切制辉绿岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | cyan_nixie_tube | 青色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | cyan_postbox | 青色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | cyan_sail | 青色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | cyan_seat | 青色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | cyan_table_cloth | 青色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | cyan_toolbox | 青色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | cyan_valve_handle | 青色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | dark_oak_window | 深色橡木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | dark_oak_window_pane | 深色橡木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | deepslate_pillar | 深板岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | deepslate_zinc_ore | 深层锌矿石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | deployer | 机械手 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | depot | 置物台 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | desk_bell | 呼唤铃 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | diorite_pillar | 闪长岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | display_board | 翻牌显示器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | display_link | 显示链接器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | dripstone_pillar | 滴水石柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | elevator_contact | 升降机锚点 | 隐藏 | Java 创造页明确排除 AllBlocks.ELEVATOR_CONTACT |
| block | elevator_pulley | 升降机滑轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | encased_chain_drive | 链式传动箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | encased_fan | 鼓风机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | encased_fluid_pipe | 流体管道箱 | 隐藏 | 流体管道的包壳状态；入口为 fluid_pipe 与铜机壳 |
| block | experience_block | 经验块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_shingle_slab | 斑驳的铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_shingle_stairs | 斑驳的铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_shingles | 斑驳的铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_tile_slab | 斑驳的铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_tile_stairs | 斑驳的铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | exposed_copper_tiles | 斑驳的铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | factory_gauge | 工厂仪表 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | fake_track | 用于地图上的轨道标记 | 隐藏 | 曲线轨道内部占位方块；入口为 track |
| block | fluid_pipe | 流体管道 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | fluid_tank | 流体储罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | fluid_valve | 流体阀门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | flywheel | 飞轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | framed_glass | 边框玻璃 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | framed_glass_door | 边框玻璃门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | framed_glass_pane | 边框玻璃板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | framed_glass_trapdoor | 边框玻璃活板门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | gantry_carriage | 起重机取物器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | gantry_shaft | 起重机杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | gearbox | 十字齿轮箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | gearshift | 反转齿轮箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | glass_fluid_pipe | 玻璃流体管道 | 隐藏 | 流体管道的玻璃状态；入口为 fluid_pipe |
| block | granite_pillar | 花岗岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | gray_nixie_tube | 灰色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | gray_postbox | 灰色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | gray_sail | 灰色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | gray_seat | 灰色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | gray_table_cloth | 灰色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | gray_toolbox | 灰色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | gray_valve_handle | 灰色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | green_nixie_tube | 绿色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | green_postbox | 绿色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | green_sail | 绿色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | green_seat | 绿色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | green_table_cloth | 绿色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | green_toolbox | 绿色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | green_valve_handle | 绿色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | hand_crank | 手摇曲柄 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | haunted_bell | 缠魂钟 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | honey | 蜂蜜 | 隐藏 | 蜂蜜流体方块；物品入口为 honey_bucket |
| block | horizontal_framed_glass | 水平边框玻璃 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | horizontal_framed_glass_pane | 水平边框玻璃板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | hose_pulley | 软管滑轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | industrial_iron_block | 工业铁块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | industrial_iron_window | 工业铁窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | industrial_iron_window_pane | 工业铁窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | item_drain | 分液池 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | item_hatch | 物品舱口 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | item_vault | 物品保险库 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | jungle_window | 丛林木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | jungle_window_pane | 丛林木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | large_bogey | 大转向架 | 隐藏 | 列车站组装时生成的大转向架 |
| block | large_cogwheel | 大齿轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | large_water_wheel | 大型水车 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_andesite | 层叠安山岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_asurine | 层叠皓蓝石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_calcite | 层叠方解石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_crimsite | 层叠绯红岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_deepslate | 层叠深板岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_diorite | 层叠闪长岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_dripstone | 层叠滴水石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_granite | 层叠花岗岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_limestone | 层叠石灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_ochrum | 层叠赭金砂 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_scorchia | 层叠焦黑熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_scoria | 层叠熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_tuff | 层叠凝灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | layered_veridium | 层叠辉绿岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | lectern_controller | 遥控器讲台 | 隐藏 | 放在讲台上的链接控制器；入口为 linked_controller |
| block | light_blue_nixie_tube | 淡蓝色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | light_blue_postbox | 淡蓝色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_blue_sail | 淡蓝色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | light_blue_seat | 淡蓝色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_blue_table_cloth | 淡蓝色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_blue_toolbox | 淡蓝色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_blue_valve_handle | 淡蓝色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_gray_nixie_tube | 淡灰色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | light_gray_postbox | 淡灰色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_gray_sail | 淡灰色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | light_gray_seat | 淡灰色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_gray_table_cloth | 淡灰色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_gray_toolbox | 淡灰色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | light_gray_valve_handle | 淡灰色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | lime_nixie_tube | 黄绿色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | lime_postbox | 黄绿色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | lime_sail | 黄绿色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | lime_seat | 黄绿色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | lime_table_cloth | 黄绿色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | lime_toolbox | 黄绿色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | lime_valve_handle | 黄绿色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | limestone | 石灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | limestone_pillar | 石灰岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | linear_chassis | 轴向底盘 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | lit_blaze_burner | 烈焰人燃烧室（已点燃） | 隐藏 | 烈焰人燃烧室内部点火状态 |
| block | magenta_nixie_tube | 品红色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | magenta_postbox | 品红色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | magenta_sail | 品红色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | magenta_seat | 品红色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | magenta_table_cloth | 品红色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | magenta_toolbox | 品红色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | magenta_valve_handle | 品红色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | mangrove_window | 红树木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mangrove_window_pane | 红树木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_arm | 动力臂 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_bearing | 动力轴承 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_crafter | 动力合成器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_drill | 动力钻头 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_harvester | 动力收割机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_mixer | 动力搅拌器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_piston | 动力活塞 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_piston_head | 动力活塞头 | 隐藏 | 机械活塞运动时生成的活塞头 |
| block | mechanical_plough | 动力犁 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_press | 动力冲压机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_pump | 动力泵 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_roller | 动力压路机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | mechanical_saw | 动力锯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | metal_bracket | 金属支架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | metal_girder | 金属梁 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | metal_girder_encased_shaft | 金属梁包住的传动杆 | 隐藏 | 金属梁包住的传动杆；入口为 metal_girder 与 shaft |
| block | millstone | 石磨 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | minecart_anchor | 矿车锚 | 隐藏 | 矿车结构内部锚点 |
| block | mysterious_cuckoo_clock | 布谷鸟闹钟 | 隐藏 | Java 创造页明确排除 AllBlocks.MYSTERIOUS_CUCKOO_CLOCK |
| block | netherite_backtank | 下界合金背罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | nixie_tube | 辉光管 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | nozzle | 分散网 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oak_window | 橡木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oak_window_pane | 橡木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | ochrum | 赭金砂 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | ochrum_pillar | 赭金砂柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | orange_postbox | 橙色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | orange_sail | 橙色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | orange_seat | 橙色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | orange_table_cloth | 橙色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | orange_toolbox | 橙色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | orange_valve_handle | 橙色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | ornate_iron_window | 华丽铁窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | ornate_iron_window_pane | 华丽铁窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_shingle_slab | 氧化的铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_shingle_stairs | 氧化的铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_shingles | 氧化的铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_tile_slab | 氧化的铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_tile_stairs | 氧化的铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | oxidized_copper_tiles | 氧化的铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | package_frogport | 货物蛙港 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | packager | 打包机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | peculiar_bell | 奇异钟 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | pink_nixie_tube | 粉红色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | pink_postbox | 粉红色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | pink_sail | 粉红色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | pink_seat | 粉红色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | pink_table_cloth | 粉红色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | pink_toolbox | 粉红色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | pink_valve_handle | 粉红色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | piston_extension_pole | 活塞杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | placard | 置物板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_andesite | 磨制切制安山岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_andesite_slab | 磨制切制安山岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_andesite_stairs | 磨制切制安山岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_andesite_wall | 磨制切制安山岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_asurine | 磨制切制皓蓝石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_asurine_slab | 磨制切制皓蓝石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_asurine_stairs | 磨制切制皓蓝石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_asurine_wall | 磨制切制皓蓝石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_calcite | 磨制切制方解石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_calcite_slab | 磨制切制方解石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_calcite_stairs | 磨制切制方解石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_calcite_wall | 磨制切制方解石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_crimsite | 磨制切制绯红岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_crimsite_slab | 磨制切制绯红岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_crimsite_stairs | 磨制切制绯红岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_crimsite_wall | 磨制切制绯红岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_deepslate | 磨制切制深板岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_deepslate_slab | 磨制切制深板岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_deepslate_stairs | 磨制切制深板岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_deepslate_wall | 磨制切制深板岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_diorite | 磨制切制闪长岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_diorite_slab | 磨制切制闪长岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_diorite_stairs | 磨制切制闪长岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_diorite_wall | 磨制切制闪长岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_dripstone | 磨制切制滴水石块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_dripstone_slab | 磨制切制滴水石台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_dripstone_stairs | 磨制切制滴水石楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_dripstone_wall | 磨制切制滴水石墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_granite | 磨制切制花岗岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_granite_slab | 磨制切制花岗岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_granite_stairs | 磨制切制花岗岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_granite_wall | 磨制切制花岗岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_limestone | 磨制切制石灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_limestone_slab | 磨制切制石灰岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_limestone_stairs | 磨制切制石灰岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_limestone_wall | 磨制切制石灰岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_ochrum | 磨制切制赭金砂 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_ochrum_slab | 磨制切制赭金砂台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_ochrum_stairs | 磨制切制赭金砂楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_ochrum_wall | 磨制切制赭金砂墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scorchia | 磨制切制焦黑熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scorchia_slab | 磨制切制焦黑熔渣台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scorchia_stairs | 磨制切制焦黑熔渣楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scorchia_wall | 磨制切制焦黑熔渣墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scoria | 磨制切制熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scoria_slab | 磨制切制熔渣台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scoria_stairs | 磨制切制熔渣楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_scoria_wall | 磨制切制熔渣墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_tuff | 磨制切制凝灰岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_tuff_slab | 磨制切制凝灰岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_tuff_stairs | 磨制切制凝灰岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_tuff_wall | 磨制切制凝灰岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_veridium | 磨制切制辉绿岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_veridium_slab | 磨制切制辉绿岩台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_veridium_stairs | 磨制切制辉绿岩楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | polished_cut_veridium_wall | 磨制切制辉绿岩墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | portable_fluid_interface | 移动式流体接口 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | portable_storage_interface | 移动式存储接口 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | powered_latch | 锁存器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | powered_shaft | 动力曲轴 | 隐藏 | 蒸汽机连接传动杆形成的动力曲轴；入口为 shaft 与 steam_engine |
| block | powered_toggle_latch | 转换锁存器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | pulley_magnet | 滑轮磁铁 | 隐藏 | 绳索滑轮生成的磁铁端点 |
| block | pulse_extender | 脉冲延长器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | pulse_repeater | 脉冲中继器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | pulse_timer | 脉冲计时器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | purple_nixie_tube | 紫色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | purple_postbox | 紫色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | purple_sail | 紫色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | purple_seat | 紫色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | purple_table_cloth | 紫色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | purple_toolbox | 紫色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | purple_valve_handle | 紫色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | radial_chassis | 径向底盘 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | railway_casing | 列车机壳 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | raw_zinc_block | 粗锌块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | red_nixie_tube | 红色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | red_postbox | 红色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | red_sail | 红色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | red_seat | 红色坐垫 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | red_table_cloth | 红色桌布 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | red_toolbox | 红色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | red_valve_handle | 红色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | redstone_contact | 接触式红石信号发生器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | redstone_link | 无线红石信号终端 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | redstone_requester | 红石请求器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | refined_radiance_casing | 光辉机壳 | 隐藏 | Java 创造页明确排除 AllBlocks.REFINED_RADIANCE_CASING |
| block | repackager | 理包机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | rope | 绳索 | 隐藏 | 绳索滑轮生成的绳索 |
| block | rope_pulley | 绳索滑轮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | rose_quartz_block | 玫瑰石英块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | rose_quartz_lamp | 玫瑰石英灯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | rose_quartz_tiles | 玫瑰石英瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | rotation_speed_controller | 转速控制器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | sail_frame | 风帆框架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | schematic_table | 蓝图桌 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | schematicannon | 蓝图加农炮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | scorchia | 焦黑熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | scorchia_pillar | 焦黑熔渣柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | scoria | 熔渣 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | scoria_pillar | 熔渣柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | secondary_linear_chassis | 轴向底盘二号 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | sequenced_gearshift | 可编程齿轮箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | shadow_steel_casing | 暗影机壳 | 隐藏 | Java 创造页明确排除 AllBlocks.SHADOW_STEEL_CASING |
| block | shaft | 传动杆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_andesite_brick_slab | 安山岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_andesite_brick_stairs | 安山岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_andesite_brick_wall | 安山岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_andesite_bricks | 安山岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_asurine_brick_slab | 皓蓝石小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_asurine_brick_stairs | 皓蓝石小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_asurine_brick_wall | 皓蓝石小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_asurine_bricks | 皓蓝石小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_bogey | 小转向架 | 隐藏 | 列车站组装时生成的小转向架 |
| block | small_calcite_brick_slab | 方解石小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_calcite_brick_stairs | 方解石小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_calcite_brick_wall | 方解石小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_calcite_bricks | 方解石小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_crimsite_brick_slab | 绯红岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_crimsite_brick_stairs | 绯红岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_crimsite_brick_wall | 绯红岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_crimsite_bricks | 绯红岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_deepslate_brick_slab | 深板岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_deepslate_brick_stairs | 深板岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_deepslate_brick_wall | 深板岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_deepslate_bricks | 深板岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_diorite_brick_slab | 闪长岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_diorite_brick_stairs | 闪长岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_diorite_brick_wall | 闪长岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_diorite_bricks | 闪长岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_dripstone_brick_slab | 滴水石小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_dripstone_brick_stairs | 滴水石小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_dripstone_brick_wall | 滴水石小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_dripstone_bricks | 滴水石小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_granite_brick_slab | 花岗岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_granite_brick_stairs | 花岗岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_granite_brick_wall | 花岗岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_granite_bricks | 花岗岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_limestone_brick_slab | 石灰岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_limestone_brick_stairs | 石灰岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_limestone_brick_wall | 石灰岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_limestone_bricks | 石灰岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_ochrum_brick_slab | 赭金砂小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_ochrum_brick_stairs | 赭金砂小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_ochrum_brick_wall | 赭金砂小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_ochrum_bricks | 赭金砂小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_rose_quartz_tiles | 玫瑰石英细瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scorchia_brick_slab | 焦黑熔渣小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scorchia_brick_stairs | 焦黑熔渣小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scorchia_brick_wall | 焦黑熔渣小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scorchia_bricks | 焦黑熔渣小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scoria_brick_slab | 熔渣小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scoria_brick_stairs | 熔渣小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scoria_brick_wall | 熔渣小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_scoria_bricks | 熔渣小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_tuff_brick_slab | 凝灰岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_tuff_brick_stairs | 凝灰岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_tuff_brick_wall | 凝灰岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_tuff_bricks | 凝灰岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_veridium_brick_slab | 辉绿岩小砖块台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_veridium_brick_stairs | 辉绿岩小砖块楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_veridium_brick_wall | 辉绿岩小砖块墙 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | small_veridium_bricks | 辉绿岩小砖块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | smart_chute | 智能溜槽 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | smart_fluid_pipe | 智能流体管道 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | speedometer | 转速表 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | spout | 注液器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | spruce_window | 云杉木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | spruce_window_pane | 云杉木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | steam_engine | 蒸汽引擎 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | steam_whistle | 蒸汽笛 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | steam_whistle_extension | 蒸汽笛加长段 | 隐藏 | 蒸汽笛的延长段 |
| block | sticker | 黏着器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | sticky_mechanical_piston | 黏性动力活塞 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | stock_link | 仓储链接站 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | stock_ticker | 仓储发报机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | stockpile_switch | 存量转信器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | stressometer | 应力表 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | tiled_glass | 十字玻璃 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | tiled_glass_pane | 十字玻璃板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | track | 列车轨道 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | track_observer | 列车侦测器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | track_signal | 列车信号机 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | track_station | 列车站点 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | train_door | 列车门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | train_trapdoor | 列车活板门 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | tuff_pillar | 凝灰岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | turntable | 转盘 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | veridium | 辉绿岩 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | veridium_pillar | 辉绿岩柱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | vertical_framed_glass | 竖直边框玻璃 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | vertical_framed_glass_pane | 竖直边框玻璃板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | warped_window | 诡异木窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | warped_window_pane | 诡异木窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | water_wheel | 水车 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | water_wheel_structure | 大型水车 | 隐藏 | 大水车多方块结构占位方块 |
| block | waxed_copper_shingle_slab | 涂蜡铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_copper_shingle_stairs | 涂蜡铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_copper_shingles | 涂蜡铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_copper_tile_slab | 涂蜡铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_copper_tile_stairs | 涂蜡铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_copper_tiles | 涂蜡铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_shingle_slab | 斑驳的涂蜡铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_shingle_stairs | 斑驳的涂蜡铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_shingles | 斑驳的涂蜡铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_tile_slab | 斑驳的涂蜡铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_tile_stairs | 斑驳的涂蜡铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_exposed_copper_tiles | 斑驳的涂蜡铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_shingle_slab | 氧化的涂蜡铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_shingle_stairs | 氧化的涂蜡铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_shingles | 氧化的涂蜡铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_tile_slab | 氧化的涂蜡铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_tile_stairs | 氧化的涂蜡铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_oxidized_copper_tiles | 氧化的涂蜡铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_shingle_slab | 锈蚀的涂蜡铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_shingle_stairs | 锈蚀的涂蜡铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_shingles | 锈蚀的涂蜡铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_tile_slab | 锈蚀的涂蜡铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_tile_stairs | 锈蚀的涂蜡铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | waxed_weathered_copper_tiles | 锈蚀的涂蜡铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_shingle_slab | 锈蚀的铜砖瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_shingle_stairs | 锈蚀的铜砖瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_shingles | 锈蚀的铜砖瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_tile_slab | 锈蚀的铜瓦台阶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_tile_stairs | 锈蚀的铜瓦楼梯 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_copper_tiles | 锈蚀的铜瓦 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_iron_block | 锈蚀的工业铁块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_iron_window | 锈蚀的工业铁窗户 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weathered_iron_window_pane | 锈蚀的工业铁窗户板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | weighted_ejector | 弹射置物台 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | white_nixie_tube | 白色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | white_postbox | 白色邮箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | white_sail | 风帆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | white_seat | 白色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | white_table_cloth | 白色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | white_toolbox | 白色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | white_valve_handle | 白色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | windmill_bearing | 风车轴承 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | wooden_bracket | 木质支架 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | yellow_nixie_tube | 黄色辉光管 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | yellow_postbox | 黄色邮箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | yellow_sail | 黄色风帆 | 隐藏 | 染色状态无独立物品注册；使用白色风帆或基础辉光管染色 |
| block | yellow_seat | 黄色坐垫 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | yellow_table_cloth | 黄色桌布 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | yellow_toolbox | 黄色工具箱 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | yellow_valve_handle | 黄色阀门手轮 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩保留搜索，颜色变体归入可折叠组（非完全等价） |
| block | zinc_block | 锌块 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| block | zinc_ore | 锌矿石 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | andesite_alloy | 安山合金 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | attribute_filter | 属性过滤器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | bar_of_chocolate | 巧克力棒 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | belt_connector | 传送带 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | blaze_cake | 烈焰蛋糕 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | blaze_cake_base | 烈焰蛋糕胚 | 仅搜索可见（基岩适配） | Java 仅搜索页显示；基岩没有等价开关，保留普通可见和搜索 |
| item | brass_hand | 黄铜手部零件 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | brass_ingot | 黄铜锭 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | brass_nugget | 黄铜粒 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | brass_sheet | 黄铜板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | builders_tea | 建筑工茶饮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard | 纸板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_boots | 纸板靴子 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_chestplate | 纸板胸甲 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_helmet | 纸板头盔 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_leggings | 纸板护腿 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_package_10x12 | cardboard_package_10x12（技术注册） | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_package_10x8 | cardboard_package_10x8（技术注册） | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_package_12x10 | cardboard_package_12x10（技术注册） | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_package_12x12 | cardboard_package_12x12（技术注册） | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | cardboard_sword | 纸棍 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | chest_minecart_contraption | 装配过的运输矿车 | 隐藏 | Java 创造页明确排除 AllItems.CHEST_MINECART_CONTRAPTION |
| item | chocolate_bucket | 巧克力桶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | chocolate_glazed_berries | 巧克力包层浆果 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | chromatic_compound | 异彩化合物 | 隐藏 | Java 创造页明确排除 AllItems.CHROMATIC_COMPOUND |
| item | cinder_flour | 余烬面粉 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | copper_backtank | 铜背罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | copper_backtank_placeable | 可放置的铜背罐 | 隐藏 | Java 创造页明确排除 AllItems.COPPER_BACKTANK_PLACEABLE |
| item | copper_diving_boots | 铜潜水靴 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | copper_diving_helmet | 铜潜水头盔 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | copper_nugget | 铜粒 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | copper_sheet | 铜板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crafter_slot_cover | 合成槽盖板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crafting_blueprint | 合成蓝图 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | creative_blaze_cake | 创造烈焰蛋糕 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crushed_raw_aluminum | 粉碎粗铝 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_copper | 粉碎粗铜 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crushed_raw_gold | 粉碎粗金 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crushed_raw_iron | 粉碎粗铁 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | crushed_raw_lead | 粉碎粗铅 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_nickel | 粉碎粗镍 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_osmium | 粉碎粗锇 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_platinum | 粉碎粗铂 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_quicksilver | 粉碎粗汞 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_silver | 粉碎粗银 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_tin | 粉碎粗锡 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_uranium | 粉碎粗铀 | 条件显示（本包隐藏） | Java 对应矿石物品标签非空才显示；当前无兼容矿石模组的基准包隐藏 |
| item | crushed_raw_zinc | 粉碎粗锌 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | dough | 面团 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | electron_tube | 电子管 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | empty_blaze_burner | 空的烈焰人燃烧室 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | empty_schematic | 空白蓝图 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | experience_nugget | 经验颗粒 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | extendo_grip | 伸缩机械手 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | filter | 列表过滤器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | furnace_minecart_contraption | 装配过的动力矿车 | 隐藏 | Java 创造页明确排除 AllItems.FURNACE_MINECART_CONTRAPTION |
| item | goggles | 工程师护目镜 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | golden_sheet | 金板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | handheld_worldshaper | 创造模式世界塑形器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | honey_bucket | 蜂蜜桶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | honeyed_apple | 蜜渍苹果 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | incomplete_precision_mechanism | 精密构件（半成品） | 隐藏 | Java 创造页明确排除 AllItems.INCOMPLETE_PRECISION_MECHANISM |
| item | incomplete_track | 列车轨道（半成品） | 隐藏 | Java 创造页明确排除 AllItems.INCOMPLETE_TRACK |
| item | iron_sheet | 铁板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | linked_controller | 无线红石遥控器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | minecart_contraption | 装配过的矿车 | 隐藏 | Java 创造页明确排除 AllItems.MINECART_CONTRAPTION |
| item | minecart_coupling | 矿车连轴器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | netherite_backtank | 下界合金背罐 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | netherite_backtank_placeable | 可放置的下界合金背罐 | 隐藏 | Java 创造页明确排除 AllItems.NETHERITE_BACKTANK_PLACEABLE |
| item | netherite_diving_boots | 下界合金潜水靴 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | netherite_diving_helmet | 下界合金潜水头盔 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | package_filter | 包裹过滤器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | polished_rose_quartz | 磨制玫瑰石英 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | potato_cannon | 土豆加农炮 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | powdered_obsidian | 黑曜石粉末 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | precision_mechanism | 精密构件 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | propeller | 扇叶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | pulp | 纸浆 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | rare_creeper_package | rare_creeper_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_darcy_package | rare_darcy_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_evan_package | rare_evan_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_jinx_package | rare_jinx_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_kryppers_package | rare_kryppers_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_simi_package | rare_simi_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_starlotte_package | rare_starlotte_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_thunder_package | rare_thunder_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_up_package | rare_up_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | rare_vector_package | rare_vector_package（技术注册） | 隐藏 | PackageStyles.RARE_BOXES 稀有包裹，Java 创造页排除 |
| item | raw_zinc | 粗锌 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | red_sand_paper | 红沙砂纸 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | refined_radiance | 光辉石 | 隐藏 | Java 创造页明确排除 AllItems.REFINED_RADIANCE |
| item | rose_quartz | 玫瑰石英 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | sand_paper | 砂纸 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | schedule | 列车时刻表 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | schematic | 蓝图 | 隐藏 | Java 创造页明确排除 AllItems.SCHEMATIC |
| item | schematic_and_quill | 蓝图与笔 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | shadow_steel | 暗影钢 | 隐藏 | Java 创造页明确排除 AllItems.SHADOW_STEEL |
| item | shopping_list | 采购清单 | 隐藏 | Java 创造页明确排除 AllItems.SHOPPING_LIST |
| item | sturdy_sheet | 坚固板 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | super_glue | 强力胶 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | sweet_roll | 甜甜卷 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | transmitter | 发信线圈 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | tree_fertilizer | 树木肥料 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | unprocessed_obsidian_sheet | 未加工的黑曜石板 | 隐藏 | Java 创造页明确排除 AllItems.INCOMPLETE_REINFORCED_SHEET |
| item | vertical_gearbox | 竖直十字齿轮箱 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | wand_of_symmetry | 对称之杖 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | wheat_flour | 小麦面粉 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | whisk | 搅拌器 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | wrench | 扳手 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | zinc_ingot | 锌锭 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| item | zinc_nugget | 锌粒 | 普通可见 | Java 注册独立物品，正常显示于所属创造页及搜索页 |
| fluid | chocolate | 巧克力 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| fluid | honey | 蜂蜜 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| fluid | potion | 药水 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| fluid | tea | 建筑工茶饮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | adjustable_chain_gearshift | 可调节链式传动箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | analog_lever | 模拟拉杆 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | andesite_tunnel | 安山隧道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | backtank | backtank（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | basin | 工作盆 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | belt | 传送带 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | blaze_heater | blaze_heater（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | bogey | bogey（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | brass_tunnel | 黄铜隧道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | cart_assembler | 矿车装配站 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | chain_conveyor | 锁链传动轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | chassis | chassis（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | chute | 溜槽 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | clipboard | 剪贴板 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | clockwork_bearing | 时钟轴承 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | clutch | 离合器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | content_observer | 智能侦测器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | contraption_controls | 动态结构控制器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | copycat | copycat（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | creative_crate | 创造板条箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | creative_fluid_tank | 创造流体储罐 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | crushing_wheel | 粉碎轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | crushing_wheel_controller | 粉碎轮控制器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | cuckoo_clock | 布谷鸟闹钟 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | cursed_bell | cursed_bell（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | deployer | 机械手 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | depot | 置物台 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | desk_bell | 呼唤铃 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | display_link | 显示链接器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | drill | drill（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | elevator_contact | 升降机锚点 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | elevator_pulley | 升降机滑轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | encased_cogwheel | encased_cogwheel（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | encased_fan | 鼓风机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | encased_fluid_pipe | 流体管道箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | encased_large_cogwheel | encased_large_cogwheel（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | encased_shaft | encased_shaft（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | factory_panel | factory_panel（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | fake_track | 用于地图上的轨道标记 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | flap_display | flap_display（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | fluid_pipe | 流体管道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | fluid_tank | 流体储罐 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | fluid_valve | 流体阀门 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | flywheel | 飞轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | funnel | funnel（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | gantry_pinion | gantry_pinion（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | gantry_shaft | 起重机杆 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | gearbox | 十字齿轮箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | gearshift | 反转齿轮箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | glass_fluid_pipe | 玻璃流体管道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | hand_crank | 手摇曲柄 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | harvester | harvester（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | hose_pulley | 软管滑轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | item_drain | 分液池 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | item_hatch | 物品舱口 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | item_vault | 物品保险库 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | large_water_wheel | 大型水车 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | lectern_controller | 遥控器讲台 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_arm | 动力臂 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_bearing | 动力轴承 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_crafter | 动力合成器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_mixer | 动力搅拌器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_piston | 动力活塞 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_press | 动力冲压机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_pump | 动力泵 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | mechanical_roller | 动力压路机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | millstone | 石磨 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | motor | motor（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | nixie_tube | 辉光管 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | nozzle | 分散网 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | package_frogport | 货物蛙港 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | package_postbox | package_postbox（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | packager | 打包机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | packager_link | packager_link（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | peculiar_bell | 奇异钟 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | placard | 置物板 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | portable_fluid_interface | 移动式流体接口 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | portable_storage_interface | 移动式存储接口 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | powered_shaft | 动力曲轴 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | pulse_extender | 脉冲延长器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | pulse_repeater | 脉冲中继器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | pulse_timer | 脉冲计时器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | redstone_link | 无线红石信号终端 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | redstone_requester | 红石请求器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | repackager | 理包机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | rope_pulley | 绳索滑轮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | rotation_speed_controller | 转速控制器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | saw | saw（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | schematic_table | 蓝图桌 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | schematicannon | 蓝图加农炮 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | sequenced_gearshift | 可编程齿轮箱 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | simple_kinetic | simple_kinetic（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | sliding_door | sliding_door（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | smart_chute | 智能溜槽 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | smart_fluid_pipe | 智能流体管道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | speedometer | 转速表 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | spout | 注液器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | steam_engine | 蒸汽引擎 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | steam_whistle | 蒸汽笛 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | sticker | 黏着器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | stock_ticker | 仓储发报机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | stockpile_switch | 存量转信器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | stressometer | 应力表 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | table_cloth | table_cloth（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | toolbox | toolbox（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | track | 列车轨道 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | track_observer | 列车侦测器 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | track_signal | 列车信号机 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | track_station | 列车站点 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | turntable | 转盘 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | valve_handle | valve_handle（技术注册） | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | water_wheel | 水车 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | weighted_ejector | 弹射置物台 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| block_entity | windmill_bearing | 风车轴承 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | carriage_contraption | 车厢结构 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | contraption | 动态结构 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | crafting_blueprint | 合成蓝图 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | gantry_contraption | 起重机结构 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | package | 包裹 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | potato_projectile | 被发射的蔬菜 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | seat | 坐垫 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | stationary_contraption | 固定结构 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |
| entity | super_glue | 强力胶 | 非物品栏注册 | 实体、方块实体或流体注册，不是创造物品栏条目 |

## 基岩逐文件执行清单

| 类型 / ID | 中文名 | 基岩菜单 | 对应 Java / 扩展理由 |
| --- | --- | --- | --- |
| block:adjustable_chain_gearshift | 可调链传动变速器 | 可见 | block:create:adjustable_chain_gearshift |
| block:analog_lever | 模拟拉杆 | 可见 | block:create:analog_lever |
| block:andesite_alloy_block | 安山合金块 | 可见 | block:create:andesite_alloy_block |
| block:andesite_belt_funnel | 安山传送带漏斗 | 隐藏 | block:create:andesite_belt_funnel |
| block:andesite_casing | 安山机壳 | 可见 | block:create:andesite_casing |
| block:andesite_door | 安山滑动门 | 可见 | block:create:andesite_door |
| block:andesite_encased_cogwheel | 安山齿轮箱 | 隐藏 | block:create:andesite_encased_cogwheel |
| block:andesite_encased_large_cogwheel | 安山大齿轮箱 | 隐藏 | block:create:andesite_encased_large_cogwheel |
| block:andesite_encased_shaft | 安山传动杆箱 | 隐藏 | block:create:andesite_encased_shaft |
| block:andesite_funnel | 安山漏斗 | 可见 | block:create:andesite_funnel |
| block:andesite_ladder | 安山梯子 | 可见 | block:create:andesite_ladder |
| block:andesite_scaffolding | 安山脚手架 | 可见 | block:create:andesite_scaffolding |
| block:andesite_table_cloth | 安山合金桌布 | 可见 | block:create:andesite_table_cloth |
| block:andesite_tunnel | 安山隧道 | 可见 | block:create:andesite_tunnel |
| block:basin | 工作盆 | 可见 | block:create:basin |
| block:belt | 机械传送带 | 隐藏 | block:create:belt |
| block:black_toolbox | 黑色工具箱 | createbedrock:creative_toolboxes | block:create:black_toolbox |
| block:blaze_burner | 烈焰人燃烧室 | 可见 | block:create:blaze_burner |
| block:blue_toolbox | 蓝色工具箱 | createbedrock:creative_toolboxes | block:create:blue_toolbox |
| block:bound_cardboard_block | 捆绑纸板块 | 可见 | block:create:bound_cardboard_block |
| block:brass_belt_funnel | 黄铜传送带漏斗 | 隐藏 | block:create:brass_belt_funnel |
| block:brass_block | 黄铜块 | 可见 | block:create:brass_block |
| block:brass_casing | 黄铜机壳 | 可见 | block:create:brass_casing |
| block:brass_door | 黄铜滑动门 | 可见 | block:create:brass_door |
| block:brass_encased_cogwheel | 黄铜齿轮箱 | 隐藏 | block:create:brass_encased_cogwheel |
| block:brass_encased_large_cogwheel | 黄铜大齿轮箱 | 隐藏 | block:create:brass_encased_large_cogwheel |
| block:brass_encased_shaft | 黄铜传动杆箱 | 隐藏 | block:create:brass_encased_shaft |
| block:brass_funnel | 黄铜漏斗 | 可见 | block:create:brass_funnel |
| block:brass_ladder | 黄铜梯子 | 可见 | block:create:brass_ladder |
| block:brass_scaffolding | 黄铜脚手架 | 可见 | block:create:brass_scaffolding |
| block:brass_table_cloth | 黄铜桌布 | 可见 | block:create:brass_table_cloth |
| block:brass_tunnel | 黄铜隧道 | 可见 | block:create:brass_tunnel |
| block:brown_toolbox | 棕色工具箱 | createbedrock:creative_toolboxes | block:create:brown_toolbox |
| block:cardboard_block | 纸板块 | 可见 | block:create:cardboard_block |
| block:cart_assembler | 矿车装配器 | 可见 | block:create:cart_assembler |
| block:chain_conveyor | 链式输送机 | 可见 | block:create:chain_conveyor |
| block:chocolate | 巧克力 | 隐藏 | block:create:chocolate |
| block:chute | 溜槽 | 可见 | block:create:chute |
| block:clipboard | 剪贴板 | 可见 | block:create:clipboard |
| block:clockwork_bearing | 时钟轴承 | 可见 | block:create:clockwork_bearing |
| block:clutch | 离合器 | 可见 | block:create:clutch |
| block:cogwheel | 齿轮 | 可见 | block:create:cogwheel |
| block:content_observer | 内容观察器 | 可见 | block:create:content_observer |
| block:contraption_controls | 动力结构控制器 | 可见 | block:create:contraption_controls |
| block:controller_rail | 控制轨 | 可见 | block:create:controller_rail |
| block:controls | 动力结构控制器 | 可见 | block:create:controls |
| block:copper_backtank | 铜制背罐 | 可见 | block:create:copper_backtank |
| block:copper_casing | 铜机壳 | 可见 | block:create:copper_casing |
| block:copper_door | 铜滑动门 | 可见 | block:create:copper_door |
| block:copper_ladder | 铜梯子 | 可见 | block:create:copper_ladder |
| block:copper_scaffolding | 铜脚手架 | 可见 | block:create:copper_scaffolding |
| block:copper_table_cloth | 铜桌布 | 可见 | block:create:copper_table_cloth |
| block:copper_valve_handle | 铜阀门手轮 | createbedrock:creative_valve_handles | block:create:copper_valve_handle |
| block:copycat_bars | 拟态栅栏 | 隐藏 | block:create:copycat_bars |
| block:copycat_base | 拟态基底 | 隐藏 | block:create:copycat_base |
| block:copycat_panel | 拟态面板 | 可见 | block:create:copycat_panel |
| block:copycat_step | 拟态台阶 | 可见 | block:create:copycat_step |
| block:creative_crate | 创造箱 | 可见 | block:create:creative_crate |
| block:creative_fluid_tank | 创造流体储罐 | 可见 | block:create:creative_fluid_tank |
| block:creative_motor | 创造马达 | 可见 | block:create:creative_motor |
| block:crushing_wheel | 粉碎轮 | 可见 | block:create:crushing_wheel |
| block:crushing_wheel_controller | 粉碎轮控制器 | 隐藏 | block:create:crushing_wheel_controller |
| block:cuckoo_clock | 布谷钟 | 可见 | block:create:cuckoo_clock |
| block:cyan_toolbox | 青色工具箱 | createbedrock:creative_toolboxes | block:create:cyan_toolbox |
| block:deepslate_zinc_ore | 深板岩锌矿石 | 可见 | block:create:deepslate_zinc_ore |
| block:deployer | 机械手 | 可见 | block:create:deployer |
| block:depot | 置物台 | 可见 | block:create:depot |
| block:desk_bell | 桌面铃 | 可见 | block:create:desk_bell |
| block:display_board | 展示板 | 可见 | block:create:display_board |
| block:display_link | 显示链接器 | 可见 | block:create:display_link |
| block:elevator_contact | 电梯触点 | 隐藏 | block:create:elevator_contact |
| block:elevator_pulley | 电梯滑轮 | 可见 | block:create:elevator_pulley |
| block:encased_chain_drive | 链传动箱 | 可见 | block:create:encased_chain_drive |
| block:encased_fan | 鼓风机 | 可见 | block:create:encased_fan |
| block:encased_fluid_pipe | 流体管道箱 | 隐藏 | block:create:encased_fluid_pipe |
| block:experience_block | 经验块 | 可见 | block:create:experience_block |
| block:factory_gauge | 工厂计量板 | 可见 | block:create:factory_gauge |
| block:fake_track | 虚拟轨道 | 隐藏 | block:create:fake_track |
| block:fluid_pipe | 流体管道 | 可见 | block:create:fluid_pipe |
| block:fluid_tank | 流体储罐 | 可见 | block:create:fluid_tank |
| block:fluid_valve | 流体阀门 | 可见 | block:create:fluid_valve |
| block:flywheel | 飞轮 | 可见 | block:create:flywheel |
| block:framed_glass_door | 玻璃滑动门 | 可见 | block:create:framed_glass_door |
| block:framed_glass_trapdoor | 玻璃活板门 | 可见 | block:create:framed_glass_trapdoor |
| block:gantry_carriage | 龙门小车 | 可见 | block:create:gantry_carriage |
| block:gantry_shaft | 起重机杆 | 可见 | block:create:gantry_shaft |
| block:gearbox | 十字齿轮箱 | 可见 | block:create:gearbox |
| block:gearshift | 变速器 | 可见 | block:create:gearshift |
| block:acacia_window | 金合欢木窗户 | 可见 | block:create:acacia_window |
| block:acacia_window_pane | 金合欢木窗户板 | 可见 | block:create:acacia_window_pane |
| block:andesite_bars | 安山栏杆 | 可见 | block:create:andesite_bars |
| block:andesite_pillar | 安山岩柱 | 可见 | block:create:andesite_pillar |
| block:asurine | 皓蓝石 | 可见 | block:create:asurine |
| block:asurine_pillar | 皓蓝石柱 | 可见 | block:create:asurine_pillar |
| block:bamboo_window | 竹窗户 | 可见 | block:create:bamboo_window |
| block:bamboo_window_pane | 竹窗户板 | 可见 | block:create:bamboo_window_pane |
| block:birch_window | 白桦木窗户 | 可见 | block:create:birch_window |
| block:birch_window_pane | 白桦木窗户板 | 可见 | block:create:birch_window_pane |
| block:black_nixie_tube | 黑色辉光管 | 隐藏 | block:create:black_nixie_tube |
| block:black_postbox | 黑色邮箱 | createbedrock:creative_postboxes | block:create:black_postbox |
| block:black_sail | 黑色风帆 | 隐藏 | block:create:black_sail |
| block:black_seat | 黑色坐垫 | createbedrock:creative_seats | block:create:black_seat |
| block:black_table_cloth | 黑色桌布 | createbedrock:creative_table_cloths | block:create:black_table_cloth |
| block:black_valve_handle | 黑色阀门手轮 | createbedrock:creative_valve_handles | block:create:black_valve_handle |
| block:blue_nixie_tube | 蓝色辉光管 | 隐藏 | block:create:blue_nixie_tube |
| block:blue_postbox | 蓝色邮箱 | createbedrock:creative_postboxes | block:create:blue_postbox |
| block:blue_sail | 蓝色风帆 | 隐藏 | block:create:blue_sail |
| block:blue_seat | 蓝色坐垫 | createbedrock:creative_seats | block:create:blue_seat |
| block:blue_table_cloth | 蓝色桌布 | createbedrock:creative_table_cloths | block:create:blue_table_cloth |
| block:blue_valve_handle | 蓝色阀门手轮 | createbedrock:creative_valve_handles | block:create:blue_valve_handle |
| block:brass_bars | 黄铜栏杆 | 可见 | block:create:brass_bars |
| block:brown_nixie_tube | 棕色辉光管 | 隐藏 | block:create:brown_nixie_tube |
| block:brown_postbox | 棕色邮箱 | createbedrock:creative_postboxes | block:create:brown_postbox |
| block:brown_sail | 棕色风帆 | 隐藏 | block:create:brown_sail |
| block:brown_seat | 棕色坐垫 | createbedrock:creative_seats | block:create:brown_seat |
| block:brown_table_cloth | 棕色桌布 | createbedrock:creative_table_cloths | block:create:brown_table_cloth |
| block:brown_valve_handle | 棕色阀门手轮 | createbedrock:creative_valve_handles | block:create:brown_valve_handle |
| block:calcite_pillar | 方解石柱 | 可见 | block:create:calcite_pillar |
| block:cherry_window | 樱花木窗户 | 可见 | block:create:cherry_window |
| block:cherry_window_pane | 樱花木窗户板 | 可见 | block:create:cherry_window_pane |
| block:copper_bars | 铜栏杆 | 可见 | block:create:copper_bars |
| block:copper_shingle_slab | 铜砖瓦台阶 | 可见 | block:create:copper_shingle_slab |
| block:copper_shingle_stairs | 铜砖瓦楼梯 | 可见 | block:create:copper_shingle_stairs |
| block:copper_shingles | 铜砖瓦 | 可见 | block:create:copper_shingles |
| block:copper_tile_slab | 铜瓦台阶 | 可见 | block:create:copper_tile_slab |
| block:copper_tile_stairs | 铜瓦楼梯 | 可见 | block:create:copper_tile_stairs |
| block:copper_tiles | 铜瓦 | 可见 | block:create:copper_tiles |
| block:crimsite | 绯红岩 | 可见 | block:create:crimsite |
| block:crimsite_pillar | 绯红岩柱 | 可见 | block:create:crimsite_pillar |
| block:crimson_window | 绯红木窗户 | 可见 | block:create:crimson_window |
| block:crimson_window_pane | 绯红木窗户板 | 可见 | block:create:crimson_window_pane |
| block:cut_andesite | 切制安山岩 | 可见 | block:create:cut_andesite |
| block:cut_andesite_brick_slab | 切制安山岩砖台阶 | 可见 | block:create:cut_andesite_brick_slab |
| block:cut_andesite_brick_stairs | 切制安山岩砖块楼梯 | 可见 | block:create:cut_andesite_brick_stairs |
| block:cut_andesite_brick_wall | 切制安山岩砖块墙 | 可见 | block:create:cut_andesite_brick_wall |
| block:cut_andesite_bricks | 切制安山岩砖块 | 可见 | block:create:cut_andesite_bricks |
| block:cut_andesite_slab | 切制安山岩台阶 | 可见 | block:create:cut_andesite_slab |
| block:cut_andesite_stairs | 切制安山岩楼梯 | 可见 | block:create:cut_andesite_stairs |
| block:cut_andesite_wall | 切制安山岩墙 | 可见 | block:create:cut_andesite_wall |
| block:cut_asurine | 切制皓蓝石 | 可见 | block:create:cut_asurine |
| block:cut_asurine_brick_slab | 切制皓蓝石砖块台阶 | 可见 | block:create:cut_asurine_brick_slab |
| block:cut_asurine_brick_stairs | 切制皓蓝石砖块楼梯 | 可见 | block:create:cut_asurine_brick_stairs |
| block:cut_asurine_brick_wall | 切制皓蓝石砖块墙 | 可见 | block:create:cut_asurine_brick_wall |
| block:cut_asurine_bricks | 切制皓蓝石砖块 | 可见 | block:create:cut_asurine_bricks |
| block:cut_asurine_slab | 切制皓蓝石台阶 | 可见 | block:create:cut_asurine_slab |
| block:cut_asurine_stairs | 切制皓蓝石楼梯 | 可见 | block:create:cut_asurine_stairs |
| block:cut_asurine_wall | 切制皓蓝石墙 | 可见 | block:create:cut_asurine_wall |
| block:cut_calcite | 切制方解石 | 可见 | block:create:cut_calcite |
| block:cut_calcite_brick_slab | 切制方解石砖块台阶 | 可见 | block:create:cut_calcite_brick_slab |
| block:cut_calcite_brick_stairs | 切制方解石砖块楼梯 | 可见 | block:create:cut_calcite_brick_stairs |
| block:cut_calcite_brick_wall | 切制方解石砖块墙 | 可见 | block:create:cut_calcite_brick_wall |
| block:cut_calcite_bricks | 切制方解石砖块 | 可见 | block:create:cut_calcite_bricks |
| block:cut_calcite_slab | 切制方解石台阶 | 可见 | block:create:cut_calcite_slab |
| block:cut_calcite_stairs | 切制方解石楼梯 | 可见 | block:create:cut_calcite_stairs |
| block:cut_calcite_wall | 切制方解石墙 | 可见 | block:create:cut_calcite_wall |
| block:cut_crimsite | 切制绯红岩 | 可见 | block:create:cut_crimsite |
| block:cut_crimsite_brick_slab | 切制绯红岩砖块台阶 | 可见 | block:create:cut_crimsite_brick_slab |
| block:cut_crimsite_brick_stairs | 切制绯红岩砖块楼梯 | 可见 | block:create:cut_crimsite_brick_stairs |
| block:cut_crimsite_brick_wall | 切制绯红岩砖块墙 | 可见 | block:create:cut_crimsite_brick_wall |
| block:cut_crimsite_bricks | 切制绯红岩砖块 | 可见 | block:create:cut_crimsite_bricks |
| block:cut_crimsite_slab | 切制绯红岩台阶 | 可见 | block:create:cut_crimsite_slab |
| block:cut_crimsite_stairs | 切制绯红岩楼梯 | 可见 | block:create:cut_crimsite_stairs |
| block:cut_crimsite_wall | 切制绯红岩墙 | 可见 | block:create:cut_crimsite_wall |
| block:cut_deepslate | 切制深板岩 | 可见 | block:create:cut_deepslate |
| block:cut_deepslate_brick_slab | 切制深板岩砖块台阶 | 可见 | block:create:cut_deepslate_brick_slab |
| block:cut_deepslate_brick_stairs | 切制深板岩砖块楼梯 | 可见 | block:create:cut_deepslate_brick_stairs |
| block:cut_deepslate_brick_wall | 切制深板岩砖块墙 | 可见 | block:create:cut_deepslate_brick_wall |
| block:cut_deepslate_bricks | 切制深板岩砖块 | 可见 | block:create:cut_deepslate_bricks |
| block:cut_deepslate_slab | 切制深板岩台阶 | 可见 | block:create:cut_deepslate_slab |
| block:cut_deepslate_stairs | 切制深板岩楼梯 | 可见 | block:create:cut_deepslate_stairs |
| block:cut_deepslate_wall | 切制深板岩墙 | 可见 | block:create:cut_deepslate_wall |
| block:cut_diorite | 切制闪长岩 | 可见 | block:create:cut_diorite |
| block:cut_diorite_brick_slab | 切制闪长岩砖块台阶 | 可见 | block:create:cut_diorite_brick_slab |
| block:cut_diorite_brick_stairs | 切制闪长岩砖块楼梯 | 可见 | block:create:cut_diorite_brick_stairs |
| block:cut_diorite_brick_wall | 切制闪长岩砖块墙 | 可见 | block:create:cut_diorite_brick_wall |
| block:cut_diorite_bricks | 切制闪长岩砖块 | 可见 | block:create:cut_diorite_bricks |
| block:cut_diorite_slab | 切制闪长岩台阶 | 可见 | block:create:cut_diorite_slab |
| block:cut_diorite_stairs | 切制闪长岩楼梯 | 可见 | block:create:cut_diorite_stairs |
| block:cut_diorite_wall | 切制闪长岩墙 | 可见 | block:create:cut_diorite_wall |
| block:cut_dripstone | 切制滴水石块 | 可见 | block:create:cut_dripstone |
| block:cut_dripstone_brick_slab | 切制滴水石砖块台阶 | 可见 | block:create:cut_dripstone_brick_slab |
| block:cut_dripstone_brick_stairs | 切制滴水石砖块楼梯 | 可见 | block:create:cut_dripstone_brick_stairs |
| block:cut_dripstone_brick_wall | 切制滴水石砖块墙 | 可见 | block:create:cut_dripstone_brick_wall |
| block:cut_dripstone_bricks | 切制滴水石砖块 | 可见 | block:create:cut_dripstone_bricks |
| block:cut_dripstone_slab | 切制滴水石台阶 | 可见 | block:create:cut_dripstone_slab |
| block:cut_dripstone_stairs | 切制滴水石楼梯 | 可见 | block:create:cut_dripstone_stairs |
| block:cut_dripstone_wall | 切制滴水石墙 | 可见 | block:create:cut_dripstone_wall |
| block:cut_granite | 切制花岗岩 | 可见 | block:create:cut_granite |
| block:cut_granite_brick_slab | 切制花岗岩砖块台阶 | 可见 | block:create:cut_granite_brick_slab |
| block:cut_granite_brick_stairs | 切制花岗岩砖块楼梯 | 可见 | block:create:cut_granite_brick_stairs |
| block:cut_granite_brick_wall | 切制花岗岩砖块墙 | 可见 | block:create:cut_granite_brick_wall |
| block:cut_granite_bricks | 切制花岗岩砖块 | 可见 | block:create:cut_granite_bricks |
| block:cut_granite_slab | 切制花岗岩台阶 | 可见 | block:create:cut_granite_slab |
| block:cut_granite_stairs | 切制花岗岩楼梯 | 可见 | block:create:cut_granite_stairs |
| block:cut_granite_wall | 切制花岗岩墙 | 可见 | block:create:cut_granite_wall |
| block:cut_limestone | 切制石灰岩 | 可见 | block:create:cut_limestone |
| block:cut_limestone_brick_slab | 切制石灰岩砖块台阶 | 可见 | block:create:cut_limestone_brick_slab |
| block:cut_limestone_brick_stairs | 切制石灰岩砖块楼梯 | 可见 | block:create:cut_limestone_brick_stairs |
| block:cut_limestone_brick_wall | 切制石灰岩砖块墙 | 可见 | block:create:cut_limestone_brick_wall |
| block:cut_limestone_bricks | 切制石灰岩砖块 | 可见 | block:create:cut_limestone_bricks |
| block:cut_limestone_slab | 切制石灰岩台阶 | 可见 | block:create:cut_limestone_slab |
| block:cut_limestone_stairs | 切制石灰岩楼梯 | 可见 | block:create:cut_limestone_stairs |
| block:cut_limestone_wall | 切制石灰岩墙 | 可见 | block:create:cut_limestone_wall |
| block:cut_ochrum | 切制赭金砂 | 可见 | block:create:cut_ochrum |
| block:cut_ochrum_brick_slab | 切制赭金砂砖块台阶 | 可见 | block:create:cut_ochrum_brick_slab |
| block:cut_ochrum_brick_stairs | 切制赭金砂砖块楼梯 | 可见 | block:create:cut_ochrum_brick_stairs |
| block:cut_ochrum_brick_wall | 切制赭金砂砖块墙 | 可见 | block:create:cut_ochrum_brick_wall |
| block:cut_ochrum_bricks | 切制赭金砂砖块 | 可见 | block:create:cut_ochrum_bricks |
| block:cut_ochrum_slab | 切制赭金砂台阶 | 可见 | block:create:cut_ochrum_slab |
| block:cut_ochrum_stairs | 切制赭金砂楼梯 | 可见 | block:create:cut_ochrum_stairs |
| block:cut_ochrum_wall | 切制赭金砂墙 | 可见 | block:create:cut_ochrum_wall |
| block:cut_scorchia | 切制焦黑熔渣 | 可见 | block:create:cut_scorchia |
| block:cut_scorchia_brick_slab | 切制焦黑熔渣砖块台阶 | 可见 | block:create:cut_scorchia_brick_slab |
| block:cut_scorchia_brick_stairs | 切制焦黑熔渣砖块楼梯 | 可见 | block:create:cut_scorchia_brick_stairs |
| block:cut_scorchia_brick_wall | 切制焦黑熔渣砖块墙 | 可见 | block:create:cut_scorchia_brick_wall |
| block:cut_scorchia_bricks | 切制焦黑熔渣砖块 | 可见 | block:create:cut_scorchia_bricks |
| block:cut_scorchia_slab | 切制焦黑熔渣台阶 | 可见 | block:create:cut_scorchia_slab |
| block:cut_scorchia_stairs | 切制焦黑熔渣楼梯 | 可见 | block:create:cut_scorchia_stairs |
| block:cut_scorchia_wall | 切制焦黑熔渣墙 | 可见 | block:create:cut_scorchia_wall |
| block:cut_scoria | 切制熔渣 | 可见 | block:create:cut_scoria |
| block:cut_scoria_brick_slab | 切制熔渣砖块台阶 | 可见 | block:create:cut_scoria_brick_slab |
| block:cut_scoria_brick_stairs | 切制熔渣砖块楼梯 | 可见 | block:create:cut_scoria_brick_stairs |
| block:cut_scoria_brick_wall | 切制熔渣砖块墙 | 可见 | block:create:cut_scoria_brick_wall |
| block:cut_scoria_bricks | 切制熔渣砖块 | 可见 | block:create:cut_scoria_bricks |
| block:cut_scoria_slab | 切制熔渣台阶 | 可见 | block:create:cut_scoria_slab |
| block:cut_scoria_stairs | 切制熔渣楼梯 | 可见 | block:create:cut_scoria_stairs |
| block:cut_scoria_wall | 切制熔渣墙 | 可见 | block:create:cut_scoria_wall |
| block:cut_tuff | 切制凝灰岩 | 可见 | block:create:cut_tuff |
| block:cut_tuff_brick_slab | 切制凝灰岩砖块台阶 | 可见 | block:create:cut_tuff_brick_slab |
| block:cut_tuff_brick_stairs | 切制凝灰岩砖块楼梯 | 可见 | block:create:cut_tuff_brick_stairs |
| block:cut_tuff_brick_wall | 切制凝灰岩砖块墙 | 可见 | block:create:cut_tuff_brick_wall |
| block:cut_tuff_bricks | 切制凝灰岩砖块 | 可见 | block:create:cut_tuff_bricks |
| block:cut_tuff_slab | 切制凝灰岩台阶 | 可见 | block:create:cut_tuff_slab |
| block:cut_tuff_stairs | 切制凝灰岩楼梯 | 可见 | block:create:cut_tuff_stairs |
| block:cut_tuff_wall | 切制凝灰岩墙 | 可见 | block:create:cut_tuff_wall |
| block:cut_veridium | 切制辉绿岩 | 可见 | block:create:cut_veridium |
| block:cut_veridium_brick_slab | 切制辉绿岩砖块台阶 | 可见 | block:create:cut_veridium_brick_slab |
| block:cut_veridium_brick_stairs | 切制辉绿岩砖块楼梯 | 可见 | block:create:cut_veridium_brick_stairs |
| block:cut_veridium_brick_wall | 切制辉绿岩砖块墙 | 可见 | block:create:cut_veridium_brick_wall |
| block:cut_veridium_bricks | 切制辉绿岩砖块 | 可见 | block:create:cut_veridium_bricks |
| block:cut_veridium_slab | 切制辉绿岩台阶 | 可见 | block:create:cut_veridium_slab |
| block:cut_veridium_stairs | 切制辉绿岩楼梯 | 可见 | block:create:cut_veridium_stairs |
| block:cut_veridium_wall | 切制辉绿岩墙 | 可见 | block:create:cut_veridium_wall |
| block:cyan_nixie_tube | 青色辉光管 | 隐藏 | block:create:cyan_nixie_tube |
| block:cyan_postbox | 青色邮箱 | createbedrock:creative_postboxes | block:create:cyan_postbox |
| block:cyan_sail | 青色风帆 | 隐藏 | block:create:cyan_sail |
| block:cyan_seat | 青色坐垫 | createbedrock:creative_seats | block:create:cyan_seat |
| block:cyan_table_cloth | 青色桌布 | createbedrock:creative_table_cloths | block:create:cyan_table_cloth |
| block:cyan_valve_handle | 青色阀门手轮 | createbedrock:creative_valve_handles | block:create:cyan_valve_handle |
| block:dark_oak_window | 深色橡木窗户 | 可见 | block:create:dark_oak_window |
| block:dark_oak_window_pane | 深色橡木窗户板 | 可见 | block:create:dark_oak_window_pane |
| block:deepslate_pillar | 深板岩柱 | 可见 | block:create:deepslate_pillar |
| block:diorite_pillar | 闪长岩柱 | 可见 | block:create:diorite_pillar |
| block:dripstone_pillar | 滴水石柱 | 可见 | block:create:dripstone_pillar |
| block:exposed_copper_shingle_slab | 斑驳的铜砖瓦台阶 | 可见 | block:create:exposed_copper_shingle_slab |
| block:exposed_copper_shingle_stairs | 斑驳的铜砖瓦楼梯 | 可见 | block:create:exposed_copper_shingle_stairs |
| block:exposed_copper_shingles | 斑驳的铜砖瓦 | 可见 | block:create:exposed_copper_shingles |
| block:exposed_copper_tile_slab | 斑驳的铜瓦台阶 | 可见 | block:create:exposed_copper_tile_slab |
| block:exposed_copper_tile_stairs | 斑驳的铜瓦楼梯 | 可见 | block:create:exposed_copper_tile_stairs |
| block:exposed_copper_tiles | 斑驳的铜瓦 | 可见 | block:create:exposed_copper_tiles |
| block:framed_glass | 边框玻璃 | 可见 | block:create:framed_glass |
| block:framed_glass_pane | 边框玻璃板 | 可见 | block:create:framed_glass_pane |
| block:granite_pillar | 花岗岩柱 | 可见 | block:create:granite_pillar |
| block:gray_nixie_tube | 灰色辉光管 | 隐藏 | block:create:gray_nixie_tube |
| block:gray_postbox | 灰色邮箱 | createbedrock:creative_postboxes | block:create:gray_postbox |
| block:gray_sail | 灰色风帆 | 隐藏 | block:create:gray_sail |
| block:gray_seat | 灰色坐垫 | createbedrock:creative_seats | block:create:gray_seat |
| block:gray_table_cloth | 灰色桌布 | createbedrock:creative_table_cloths | block:create:gray_table_cloth |
| block:gray_valve_handle | 灰色阀门手轮 | createbedrock:creative_valve_handles | block:create:gray_valve_handle |
| block:green_nixie_tube | 绿色辉光管 | 隐藏 | block:create:green_nixie_tube |
| block:green_postbox | 绿色邮箱 | createbedrock:creative_postboxes | block:create:green_postbox |
| block:green_sail | 绿色风帆 | 隐藏 | block:create:green_sail |
| block:green_seat | 绿色坐垫 | createbedrock:creative_seats | block:create:green_seat |
| block:green_table_cloth | 绿色桌布 | createbedrock:creative_table_cloths | block:create:green_table_cloth |
| block:green_valve_handle | 绿色阀门手轮 | createbedrock:creative_valve_handles | block:create:green_valve_handle |
| block:horizontal_framed_glass | 水平边框玻璃 | 可见 | block:create:horizontal_framed_glass |
| block:horizontal_framed_glass_pane | 水平边框玻璃板 | 可见 | block:create:horizontal_framed_glass_pane |
| block:industrial_iron_window | 工业铁窗户 | 可见 | block:create:industrial_iron_window |
| block:industrial_iron_window_pane | 工业铁窗户板 | 可见 | block:create:industrial_iron_window_pane |
| block:jungle_window | 丛林木窗户 | 可见 | block:create:jungle_window |
| block:jungle_window_pane | 丛林木窗户板 | 可见 | block:create:jungle_window_pane |
| block:layered_andesite | 层叠安山岩 | 可见 | block:create:layered_andesite |
| block:layered_asurine | 层叠皓蓝石 | 可见 | block:create:layered_asurine |
| block:layered_calcite | 层叠方解石 | 可见 | block:create:layered_calcite |
| block:layered_crimsite | 层叠绯红岩 | 可见 | block:create:layered_crimsite |
| block:layered_deepslate | 层叠深板岩 | 可见 | block:create:layered_deepslate |
| block:layered_diorite | 层叠闪长岩 | 可见 | block:create:layered_diorite |
| block:layered_dripstone | 层叠滴水石 | 可见 | block:create:layered_dripstone |
| block:layered_granite | 层叠花岗岩 | 可见 | block:create:layered_granite |
| block:layered_limestone | 层叠石灰岩 | 可见 | block:create:layered_limestone |
| block:layered_ochrum | 层叠赭金砂 | 可见 | block:create:layered_ochrum |
| block:layered_scorchia | 层叠焦黑熔渣 | 可见 | block:create:layered_scorchia |
| block:layered_scoria | 层叠熔渣 | 可见 | block:create:layered_scoria |
| block:layered_tuff | 层叠凝灰岩 | 可见 | block:create:layered_tuff |
| block:layered_veridium | 层叠辉绿岩 | 可见 | block:create:layered_veridium |
| block:light_blue_nixie_tube | 淡蓝色辉光管 | 隐藏 | block:create:light_blue_nixie_tube |
| block:light_blue_postbox | 淡蓝色邮箱 | createbedrock:creative_postboxes | block:create:light_blue_postbox |
| block:light_blue_sail | 淡蓝色风帆 | 隐藏 | block:create:light_blue_sail |
| block:light_blue_seat | 淡蓝色坐垫 | createbedrock:creative_seats | block:create:light_blue_seat |
| block:light_blue_table_cloth | 淡蓝色桌布 | createbedrock:creative_table_cloths | block:create:light_blue_table_cloth |
| block:light_blue_valve_handle | 淡蓝色阀门手轮 | createbedrock:creative_valve_handles | block:create:light_blue_valve_handle |
| block:light_gray_nixie_tube | 淡灰色辉光管 | 隐藏 | block:create:light_gray_nixie_tube |
| block:light_gray_postbox | 淡灰色邮箱 | createbedrock:creative_postboxes | block:create:light_gray_postbox |
| block:light_gray_sail | 淡灰色风帆 | 隐藏 | block:create:light_gray_sail |
| block:light_gray_seat | 淡灰色坐垫 | createbedrock:creative_seats | block:create:light_gray_seat |
| block:light_gray_table_cloth | 淡灰色桌布 | createbedrock:creative_table_cloths | block:create:light_gray_table_cloth |
| block:light_gray_valve_handle | 淡灰色阀门手轮 | createbedrock:creative_valve_handles | block:create:light_gray_valve_handle |
| block:lime_nixie_tube | 黄绿色辉光管 | 隐藏 | block:create:lime_nixie_tube |
| block:lime_postbox | 黄绿色邮箱 | createbedrock:creative_postboxes | block:create:lime_postbox |
| block:lime_sail | 黄绿色风帆 | 隐藏 | block:create:lime_sail |
| block:lime_seat | 黄绿色坐垫 | createbedrock:creative_seats | block:create:lime_seat |
| block:lime_table_cloth | 黄绿色桌布 | createbedrock:creative_table_cloths | block:create:lime_table_cloth |
| block:lime_valve_handle | 黄绿色阀门手轮 | createbedrock:creative_valve_handles | block:create:lime_valve_handle |
| block:limestone | 石灰岩 | 可见 | block:create:limestone |
| block:limestone_pillar | 石灰岩柱 | 可见 | block:create:limestone_pillar |
| block:magenta_nixie_tube | 品红色辉光管 | 隐藏 | block:create:magenta_nixie_tube |
| block:magenta_postbox | 品红色邮箱 | createbedrock:creative_postboxes | block:create:magenta_postbox |
| block:magenta_sail | 品红色风帆 | 隐藏 | block:create:magenta_sail |
| block:magenta_seat | 品红色坐垫 | createbedrock:creative_seats | block:create:magenta_seat |
| block:magenta_table_cloth | 品红色桌布 | createbedrock:creative_table_cloths | block:create:magenta_table_cloth |
| block:magenta_valve_handle | 品红色阀门手轮 | createbedrock:creative_valve_handles | block:create:magenta_valve_handle |
| block:mangrove_window | 红树木窗户 | 可见 | block:create:mangrove_window |
| block:mangrove_window_pane | 红树木窗户板 | 可见 | block:create:mangrove_window_pane |
| block:oak_window | 橡木窗户 | 可见 | block:create:oak_window |
| block:oak_window_pane | 橡木窗户板 | 可见 | block:create:oak_window_pane |
| block:ochrum | 赭金砂 | 可见 | block:create:ochrum |
| block:ochrum_pillar | 赭金砂柱 | 可见 | block:create:ochrum_pillar |
| block:orange_postbox | 橙色邮箱 | createbedrock:creative_postboxes | block:create:orange_postbox |
| block:orange_sail | 橙色风帆 | 隐藏 | block:create:orange_sail |
| block:orange_seat | 橙色坐垫 | createbedrock:creative_seats | block:create:orange_seat |
| block:orange_table_cloth | 橙色桌布 | createbedrock:creative_table_cloths | block:create:orange_table_cloth |
| block:orange_valve_handle | 橙色阀门手轮 | createbedrock:creative_valve_handles | block:create:orange_valve_handle |
| block:ornate_iron_window | 华丽铁窗户 | 可见 | block:create:ornate_iron_window |
| block:ornate_iron_window_pane | 华丽铁窗户板 | 可见 | block:create:ornate_iron_window_pane |
| block:oxidized_copper_shingle_slab | 氧化的铜砖瓦台阶 | 可见 | block:create:oxidized_copper_shingle_slab |
| block:oxidized_copper_shingle_stairs | 氧化的铜砖瓦楼梯 | 可见 | block:create:oxidized_copper_shingle_stairs |
| block:oxidized_copper_shingles | 氧化的铜砖瓦 | 可见 | block:create:oxidized_copper_shingles |
| block:oxidized_copper_tile_slab | 氧化的铜瓦台阶 | 可见 | block:create:oxidized_copper_tile_slab |
| block:oxidized_copper_tile_stairs | 氧化的铜瓦楼梯 | 可见 | block:create:oxidized_copper_tile_stairs |
| block:oxidized_copper_tiles | 氧化的铜瓦 | 可见 | block:create:oxidized_copper_tiles |
| block:pink_nixie_tube | 粉红色辉光管 | 隐藏 | block:create:pink_nixie_tube |
| block:pink_postbox | 粉红色邮箱 | createbedrock:creative_postboxes | block:create:pink_postbox |
| block:pink_sail | 粉红色风帆 | 隐藏 | block:create:pink_sail |
| block:pink_seat | 粉红色坐垫 | createbedrock:creative_seats | block:create:pink_seat |
| block:pink_table_cloth | 粉红色桌布 | createbedrock:creative_table_cloths | block:create:pink_table_cloth |
| block:pink_valve_handle | 粉红色阀门手轮 | createbedrock:creative_valve_handles | block:create:pink_valve_handle |
| block:polished_cut_andesite | 磨制切制安山岩 | 可见 | block:create:polished_cut_andesite |
| block:polished_cut_andesite_slab | 磨制切制安山岩台阶 | 可见 | block:create:polished_cut_andesite_slab |
| block:polished_cut_andesite_stairs | 磨制切制安山岩楼梯 | 可见 | block:create:polished_cut_andesite_stairs |
| block:polished_cut_andesite_wall | 磨制切制安山岩墙 | 可见 | block:create:polished_cut_andesite_wall |
| block:polished_cut_asurine | 磨制切制皓蓝石 | 可见 | block:create:polished_cut_asurine |
| block:polished_cut_asurine_slab | 磨制切制皓蓝石台阶 | 可见 | block:create:polished_cut_asurine_slab |
| block:polished_cut_asurine_stairs | 磨制切制皓蓝石楼梯 | 可见 | block:create:polished_cut_asurine_stairs |
| block:polished_cut_asurine_wall | 磨制切制皓蓝石墙 | 可见 | block:create:polished_cut_asurine_wall |
| block:polished_cut_calcite | 磨制切制方解石 | 可见 | block:create:polished_cut_calcite |
| block:polished_cut_calcite_slab | 磨制切制方解石台阶 | 可见 | block:create:polished_cut_calcite_slab |
| block:polished_cut_calcite_stairs | 磨制切制方解石楼梯 | 可见 | block:create:polished_cut_calcite_stairs |
| block:polished_cut_calcite_wall | 磨制切制方解石墙 | 可见 | block:create:polished_cut_calcite_wall |
| block:polished_cut_crimsite | 磨制切制绯红岩 | 可见 | block:create:polished_cut_crimsite |
| block:polished_cut_crimsite_slab | 磨制切制绯红岩台阶 | 可见 | block:create:polished_cut_crimsite_slab |
| block:polished_cut_crimsite_stairs | 磨制切制绯红岩楼梯 | 可见 | block:create:polished_cut_crimsite_stairs |
| block:polished_cut_crimsite_wall | 磨制切制绯红岩墙 | 可见 | block:create:polished_cut_crimsite_wall |
| block:polished_cut_deepslate | 磨制切制深板岩 | 可见 | block:create:polished_cut_deepslate |
| block:polished_cut_deepslate_slab | 磨制切制深板岩台阶 | 可见 | block:create:polished_cut_deepslate_slab |
| block:polished_cut_deepslate_stairs | 磨制切制深板岩楼梯 | 可见 | block:create:polished_cut_deepslate_stairs |
| block:polished_cut_deepslate_wall | 磨制切制深板岩墙 | 可见 | block:create:polished_cut_deepslate_wall |
| block:polished_cut_diorite | 磨制切制闪长岩 | 可见 | block:create:polished_cut_diorite |
| block:polished_cut_diorite_slab | 磨制切制闪长岩台阶 | 可见 | block:create:polished_cut_diorite_slab |
| block:polished_cut_diorite_stairs | 磨制切制闪长岩楼梯 | 可见 | block:create:polished_cut_diorite_stairs |
| block:polished_cut_diorite_wall | 磨制切制闪长岩墙 | 可见 | block:create:polished_cut_diorite_wall |
| block:polished_cut_dripstone | 磨制切制滴水石块 | 可见 | block:create:polished_cut_dripstone |
| block:polished_cut_dripstone_slab | 磨制切制滴水石台阶 | 可见 | block:create:polished_cut_dripstone_slab |
| block:polished_cut_dripstone_stairs | 磨制切制滴水石楼梯 | 可见 | block:create:polished_cut_dripstone_stairs |
| block:polished_cut_dripstone_wall | 磨制切制滴水石墙 | 可见 | block:create:polished_cut_dripstone_wall |
| block:polished_cut_granite | 磨制切制花岗岩 | 可见 | block:create:polished_cut_granite |
| block:polished_cut_granite_slab | 磨制切制花岗岩台阶 | 可见 | block:create:polished_cut_granite_slab |
| block:polished_cut_granite_stairs | 磨制切制花岗岩楼梯 | 可见 | block:create:polished_cut_granite_stairs |
| block:polished_cut_granite_wall | 磨制切制花岗岩墙 | 可见 | block:create:polished_cut_granite_wall |
| block:polished_cut_limestone | 磨制切制石灰岩 | 可见 | block:create:polished_cut_limestone |
| block:polished_cut_limestone_slab | 磨制切制石灰岩台阶 | 可见 | block:create:polished_cut_limestone_slab |
| block:polished_cut_limestone_stairs | 磨制切制石灰岩楼梯 | 可见 | block:create:polished_cut_limestone_stairs |
| block:polished_cut_limestone_wall | 磨制切制石灰岩墙 | 可见 | block:create:polished_cut_limestone_wall |
| block:polished_cut_ochrum | 磨制切制赭金砂 | 可见 | block:create:polished_cut_ochrum |
| block:polished_cut_ochrum_slab | 磨制切制赭金砂台阶 | 可见 | block:create:polished_cut_ochrum_slab |
| block:polished_cut_ochrum_stairs | 磨制切制赭金砂楼梯 | 可见 | block:create:polished_cut_ochrum_stairs |
| block:polished_cut_ochrum_wall | 磨制切制赭金砂墙 | 可见 | block:create:polished_cut_ochrum_wall |
| block:polished_cut_scorchia | 磨制切制焦黑熔渣 | 可见 | block:create:polished_cut_scorchia |
| block:polished_cut_scorchia_slab | 磨制切制焦黑熔渣台阶 | 可见 | block:create:polished_cut_scorchia_slab |
| block:polished_cut_scorchia_stairs | 磨制切制焦黑熔渣楼梯 | 可见 | block:create:polished_cut_scorchia_stairs |
| block:polished_cut_scorchia_wall | 磨制切制焦黑熔渣墙 | 可见 | block:create:polished_cut_scorchia_wall |
| block:polished_cut_scoria | 磨制切制熔渣 | 可见 | block:create:polished_cut_scoria |
| block:polished_cut_scoria_slab | 磨制切制熔渣台阶 | 可见 | block:create:polished_cut_scoria_slab |
| block:polished_cut_scoria_stairs | 磨制切制熔渣楼梯 | 可见 | block:create:polished_cut_scoria_stairs |
| block:polished_cut_scoria_wall | 磨制切制熔渣墙 | 可见 | block:create:polished_cut_scoria_wall |
| block:polished_cut_tuff | 磨制切制凝灰岩 | 可见 | block:create:polished_cut_tuff |
| block:polished_cut_tuff_slab | 磨制切制凝灰岩台阶 | 可见 | block:create:polished_cut_tuff_slab |
| block:polished_cut_tuff_stairs | 磨制切制凝灰岩楼梯 | 可见 | block:create:polished_cut_tuff_stairs |
| block:polished_cut_tuff_wall | 磨制切制凝灰岩墙 | 可见 | block:create:polished_cut_tuff_wall |
| block:polished_cut_veridium | 磨制切制辉绿岩 | 可见 | block:create:polished_cut_veridium |
| block:polished_cut_veridium_slab | 磨制切制辉绿岩台阶 | 可见 | block:create:polished_cut_veridium_slab |
| block:polished_cut_veridium_stairs | 磨制切制辉绿岩楼梯 | 可见 | block:create:polished_cut_veridium_stairs |
| block:polished_cut_veridium_wall | 磨制切制辉绿岩墙 | 可见 | block:create:polished_cut_veridium_wall |
| block:purple_nixie_tube | 紫色辉光管 | 隐藏 | block:create:purple_nixie_tube |
| block:purple_postbox | 紫色邮箱 | createbedrock:creative_postboxes | block:create:purple_postbox |
| block:purple_sail | 紫色风帆 | 隐藏 | block:create:purple_sail |
| block:purple_seat | 紫色坐垫 | createbedrock:creative_seats | block:create:purple_seat |
| block:purple_table_cloth | 紫色桌布 | createbedrock:creative_table_cloths | block:create:purple_table_cloth |
| block:purple_valve_handle | 紫色阀门手轮 | createbedrock:creative_valve_handles | block:create:purple_valve_handle |
| block:red_nixie_tube | 红色辉光管 | 隐藏 | block:create:red_nixie_tube |
| block:red_postbox | 红色邮箱 | createbedrock:creative_postboxes | block:create:red_postbox |
| block:red_sail | 红色风帆 | 隐藏 | block:create:red_sail |
| block:red_seat | 红色坐垫 | createbedrock:creative_seats | block:create:red_seat |
| block:red_table_cloth | 红色桌布 | createbedrock:creative_table_cloths | block:create:red_table_cloth |
| block:red_valve_handle | 红色阀门手轮 | createbedrock:creative_valve_handles | block:create:red_valve_handle |
| block:scorchia | 焦黑熔渣 | 可见 | block:create:scorchia |
| block:scorchia_pillar | 焦黑熔渣柱 | 可见 | block:create:scorchia_pillar |
| block:scoria | 熔渣 | 可见 | block:create:scoria |
| block:scoria_pillar | 熔渣柱 | 可见 | block:create:scoria_pillar |
| block:small_andesite_brick_slab | 安山岩小砖块台阶 | 可见 | block:create:small_andesite_brick_slab |
| block:small_andesite_brick_stairs | 安山岩小砖块楼梯 | 可见 | block:create:small_andesite_brick_stairs |
| block:small_andesite_brick_wall | 安山岩小砖块墙 | 可见 | block:create:small_andesite_brick_wall |
| block:small_andesite_bricks | 安山岩小砖块 | 可见 | block:create:small_andesite_bricks |
| block:small_asurine_brick_slab | 皓蓝石小砖块台阶 | 可见 | block:create:small_asurine_brick_slab |
| block:small_asurine_brick_stairs | 皓蓝石小砖块楼梯 | 可见 | block:create:small_asurine_brick_stairs |
| block:small_asurine_brick_wall | 皓蓝石小砖块墙 | 可见 | block:create:small_asurine_brick_wall |
| block:small_asurine_bricks | 皓蓝石小砖块 | 可见 | block:create:small_asurine_bricks |
| block:small_calcite_brick_slab | 方解石小砖块台阶 | 可见 | block:create:small_calcite_brick_slab |
| block:small_calcite_brick_stairs | 方解石小砖块楼梯 | 可见 | block:create:small_calcite_brick_stairs |
| block:small_calcite_brick_wall | 方解石小砖块墙 | 可见 | block:create:small_calcite_brick_wall |
| block:small_calcite_bricks | 方解石小砖块 | 可见 | block:create:small_calcite_bricks |
| block:small_crimsite_brick_slab | 绯红岩小砖块台阶 | 可见 | block:create:small_crimsite_brick_slab |
| block:small_crimsite_brick_stairs | 绯红岩小砖块楼梯 | 可见 | block:create:small_crimsite_brick_stairs |
| block:small_crimsite_brick_wall | 绯红岩小砖块墙 | 可见 | block:create:small_crimsite_brick_wall |
| block:small_crimsite_bricks | 绯红岩小砖块 | 可见 | block:create:small_crimsite_bricks |
| block:small_deepslate_brick_slab | 深板岩小砖块台阶 | 可见 | block:create:small_deepslate_brick_slab |
| block:small_deepslate_brick_stairs | 深板岩小砖块楼梯 | 可见 | block:create:small_deepslate_brick_stairs |
| block:small_deepslate_brick_wall | 深板岩小砖块墙 | 可见 | block:create:small_deepslate_brick_wall |
| block:small_deepslate_bricks | 深板岩小砖块 | 可见 | block:create:small_deepslate_bricks |
| block:small_diorite_brick_slab | 闪长岩小砖块台阶 | 可见 | block:create:small_diorite_brick_slab |
| block:small_diorite_brick_stairs | 闪长岩小砖块楼梯 | 可见 | block:create:small_diorite_brick_stairs |
| block:small_diorite_brick_wall | 闪长岩小砖块墙 | 可见 | block:create:small_diorite_brick_wall |
| block:small_diorite_bricks | 闪长岩小砖块 | 可见 | block:create:small_diorite_bricks |
| block:small_dripstone_brick_slab | 滴水石小砖块台阶 | 可见 | block:create:small_dripstone_brick_slab |
| block:small_dripstone_brick_stairs | 滴水石小砖块楼梯 | 可见 | block:create:small_dripstone_brick_stairs |
| block:small_dripstone_brick_wall | 滴水石小砖块墙 | 可见 | block:create:small_dripstone_brick_wall |
| block:small_dripstone_bricks | 滴水石小砖块 | 可见 | block:create:small_dripstone_bricks |
| block:small_granite_brick_slab | 花岗岩小砖块台阶 | 可见 | block:create:small_granite_brick_slab |
| block:small_granite_brick_stairs | 花岗岩小砖块楼梯 | 可见 | block:create:small_granite_brick_stairs |
| block:small_granite_brick_wall | 花岗岩小砖块墙 | 可见 | block:create:small_granite_brick_wall |
| block:small_granite_bricks | 花岗岩小砖块 | 可见 | block:create:small_granite_bricks |
| block:small_limestone_brick_slab | 石灰岩小砖块台阶 | 可见 | block:create:small_limestone_brick_slab |
| block:small_limestone_brick_stairs | 石灰岩小砖块楼梯 | 可见 | block:create:small_limestone_brick_stairs |
| block:small_limestone_brick_wall | 石灰岩小砖块墙 | 可见 | block:create:small_limestone_brick_wall |
| block:small_limestone_bricks | 石灰岩小砖块 | 可见 | block:create:small_limestone_bricks |
| block:small_ochrum_brick_slab | 赭金砂小砖块台阶 | 可见 | block:create:small_ochrum_brick_slab |
| block:small_ochrum_brick_stairs | 赭金砂小砖块楼梯 | 可见 | block:create:small_ochrum_brick_stairs |
| block:small_ochrum_brick_wall | 赭金砂小砖块墙 | 可见 | block:create:small_ochrum_brick_wall |
| block:small_ochrum_bricks | 赭金砂小砖块 | 可见 | block:create:small_ochrum_bricks |
| block:small_scorchia_brick_slab | 焦黑熔渣小砖块台阶 | 可见 | block:create:small_scorchia_brick_slab |
| block:small_scorchia_brick_stairs | 焦黑熔渣小砖块楼梯 | 可见 | block:create:small_scorchia_brick_stairs |
| block:small_scorchia_brick_wall | 焦黑熔渣小砖块墙 | 可见 | block:create:small_scorchia_brick_wall |
| block:small_scorchia_bricks | 焦黑熔渣小砖块 | 可见 | block:create:small_scorchia_bricks |
| block:small_scoria_brick_slab | 熔渣小砖块台阶 | 可见 | block:create:small_scoria_brick_slab |
| block:small_scoria_brick_stairs | 熔渣小砖块楼梯 | 可见 | block:create:small_scoria_brick_stairs |
| block:small_scoria_brick_wall | 熔渣小砖块墙 | 可见 | block:create:small_scoria_brick_wall |
| block:small_scoria_bricks | 熔渣小砖块 | 可见 | block:create:small_scoria_bricks |
| block:small_tuff_brick_slab | 凝灰岩小砖块台阶 | 可见 | block:create:small_tuff_brick_slab |
| block:small_tuff_brick_stairs | 凝灰岩小砖块楼梯 | 可见 | block:create:small_tuff_brick_stairs |
| block:small_tuff_brick_wall | 凝灰岩小砖块墙 | 可见 | block:create:small_tuff_brick_wall |
| block:small_tuff_bricks | 凝灰岩小砖块 | 可见 | block:create:small_tuff_bricks |
| block:small_veridium_brick_slab | 辉绿岩小砖块台阶 | 可见 | block:create:small_veridium_brick_slab |
| block:small_veridium_brick_stairs | 辉绿岩小砖块楼梯 | 可见 | block:create:small_veridium_brick_stairs |
| block:small_veridium_brick_wall | 辉绿岩小砖块墙 | 可见 | block:create:small_veridium_brick_wall |
| block:small_veridium_bricks | 辉绿岩小砖块 | 可见 | block:create:small_veridium_bricks |
| block:spruce_window | 云杉木窗户 | 可见 | block:create:spruce_window |
| block:spruce_window_pane | 云杉木窗户板 | 可见 | block:create:spruce_window_pane |
| block:tiled_glass | 十字玻璃 | 可见 | block:create:tiled_glass |
| block:tiled_glass_pane | 十字玻璃板 | 可见 | block:create:tiled_glass_pane |
| block:tuff_pillar | 凝灰岩柱 | 可见 | block:create:tuff_pillar |
| block:veridium | 辉绿岩 | 可见 | block:create:veridium |
| block:veridium_pillar | 辉绿岩柱 | 可见 | block:create:veridium_pillar |
| block:vertical_framed_glass | 竖直边框玻璃 | 可见 | block:create:vertical_framed_glass |
| block:vertical_framed_glass_pane | 竖直边框玻璃板 | 可见 | block:create:vertical_framed_glass_pane |
| block:vertical_gearbox | Vertical Gearbox | 可见 | item:create:vertical_gearbox |
| block:warped_window | 诡异木窗户 | 可见 | block:create:warped_window |
| block:warped_window_pane | 诡异木窗户板 | 可见 | block:create:warped_window_pane |
| block:waxed_copper_shingle_slab | 涂蜡铜砖瓦台阶 | 可见 | block:create:waxed_copper_shingle_slab |
| block:waxed_copper_shingle_stairs | 涂蜡铜砖瓦楼梯 | 可见 | block:create:waxed_copper_shingle_stairs |
| block:waxed_copper_shingles | 涂蜡铜砖瓦 | 可见 | block:create:waxed_copper_shingles |
| block:waxed_copper_tile_slab | 涂蜡铜瓦台阶 | 可见 | block:create:waxed_copper_tile_slab |
| block:waxed_copper_tile_stairs | 涂蜡铜瓦楼梯 | 可见 | block:create:waxed_copper_tile_stairs |
| block:waxed_copper_tiles | 涂蜡铜瓦 | 可见 | block:create:waxed_copper_tiles |
| block:waxed_exposed_copper_shingle_slab | 斑驳的涂蜡铜砖瓦台阶 | 可见 | block:create:waxed_exposed_copper_shingle_slab |
| block:waxed_exposed_copper_shingle_stairs | 斑驳的涂蜡铜砖瓦楼梯 | 可见 | block:create:waxed_exposed_copper_shingle_stairs |
| block:waxed_exposed_copper_shingles | 斑驳的涂蜡铜砖瓦 | 可见 | block:create:waxed_exposed_copper_shingles |
| block:waxed_exposed_copper_tile_slab | 斑驳的涂蜡铜瓦台阶 | 可见 | block:create:waxed_exposed_copper_tile_slab |
| block:waxed_exposed_copper_tile_stairs | 斑驳的涂蜡铜瓦楼梯 | 可见 | block:create:waxed_exposed_copper_tile_stairs |
| block:waxed_exposed_copper_tiles | 斑驳的涂蜡铜瓦 | 可见 | block:create:waxed_exposed_copper_tiles |
| block:waxed_oxidized_copper_shingle_slab | 氧化的涂蜡铜砖瓦台阶 | 可见 | block:create:waxed_oxidized_copper_shingle_slab |
| block:waxed_oxidized_copper_shingle_stairs | 氧化的涂蜡铜砖瓦楼梯 | 可见 | block:create:waxed_oxidized_copper_shingle_stairs |
| block:waxed_oxidized_copper_shingles | 氧化的涂蜡铜砖瓦 | 可见 | block:create:waxed_oxidized_copper_shingles |
| block:waxed_oxidized_copper_tile_slab | 氧化的涂蜡铜瓦台阶 | 可见 | block:create:waxed_oxidized_copper_tile_slab |
| block:waxed_oxidized_copper_tile_stairs | 氧化的涂蜡铜瓦楼梯 | 可见 | block:create:waxed_oxidized_copper_tile_stairs |
| block:waxed_oxidized_copper_tiles | 氧化的涂蜡铜瓦 | 可见 | block:create:waxed_oxidized_copper_tiles |
| block:waxed_weathered_copper_shingle_slab | 锈蚀的涂蜡铜砖瓦台阶 | 可见 | block:create:waxed_weathered_copper_shingle_slab |
| block:waxed_weathered_copper_shingle_stairs | 锈蚀的涂蜡铜砖瓦楼梯 | 可见 | block:create:waxed_weathered_copper_shingle_stairs |
| block:waxed_weathered_copper_shingles | 锈蚀的涂蜡铜砖瓦 | 可见 | block:create:waxed_weathered_copper_shingles |
| block:waxed_weathered_copper_tile_slab | 锈蚀的涂蜡铜瓦台阶 | 可见 | block:create:waxed_weathered_copper_tile_slab |
| block:waxed_weathered_copper_tile_stairs | 锈蚀的涂蜡铜瓦楼梯 | 可见 | block:create:waxed_weathered_copper_tile_stairs |
| block:waxed_weathered_copper_tiles | 锈蚀的涂蜡铜瓦 | 可见 | block:create:waxed_weathered_copper_tiles |
| block:weathered_copper_shingle_slab | 锈蚀的铜砖瓦台阶 | 可见 | block:create:weathered_copper_shingle_slab |
| block:weathered_copper_shingle_stairs | 锈蚀的铜砖瓦楼梯 | 可见 | block:create:weathered_copper_shingle_stairs |
| block:weathered_copper_shingles | 锈蚀的铜砖瓦 | 可见 | block:create:weathered_copper_shingles |
| block:weathered_copper_tile_slab | 锈蚀的铜瓦台阶 | 可见 | block:create:weathered_copper_tile_slab |
| block:weathered_copper_tile_stairs | 锈蚀的铜瓦楼梯 | 可见 | block:create:weathered_copper_tile_stairs |
| block:weathered_copper_tiles | 锈蚀的铜瓦 | 可见 | block:create:weathered_copper_tiles |
| block:weathered_iron_window | 锈蚀的工业铁窗户 | 可见 | block:create:weathered_iron_window |
| block:weathered_iron_window_pane | 锈蚀的工业铁窗户板 | 可见 | block:create:weathered_iron_window_pane |
| block:white_nixie_tube | 白色辉光管 | 隐藏 | block:create:white_nixie_tube |
| block:white_postbox | 白色邮箱 | createbedrock:creative_postboxes | block:create:white_postbox |
| block:white_seat | 白色坐垫 | createbedrock:creative_seats | block:create:white_seat |
| block:white_table_cloth | 白色桌布 | createbedrock:creative_table_cloths | block:create:white_table_cloth |
| block:white_valve_handle | 白色阀门手轮 | createbedrock:creative_valve_handles | block:create:white_valve_handle |
| block:yellow_nixie_tube | 黄色辉光管 | 隐藏 | block:create:yellow_nixie_tube |
| block:yellow_postbox | 黄色邮箱 | createbedrock:creative_postboxes | block:create:yellow_postbox |
| block:yellow_sail | 黄色风帆 | 隐藏 | block:create:yellow_sail |
| block:yellow_seat | 黄色坐垫 | createbedrock:creative_seats | block:create:yellow_seat |
| block:yellow_table_cloth | 黄色桌布 | createbedrock:creative_table_cloths | block:create:yellow_table_cloth |
| block:yellow_valve_handle | 黄色阀门手轮 | createbedrock:creative_valve_handles | block:create:yellow_valve_handle |
| block:glass_fluid_pipe | 玻璃流体管道 | 隐藏 | block:create:glass_fluid_pipe |
| block:gray_toolbox | 灰色工具箱 | createbedrock:creative_toolboxes | block:create:gray_toolbox |
| block:green_toolbox | 绿色工具箱 | createbedrock:creative_toolboxes | block:create:green_toolbox |
| block:hand_crank | 手摇曲柄 | 可见 | block:create:hand_crank |
| block:haunted_bell | 闹鬼铃 | 可见 | block:create:haunted_bell |
| block:honey | 蜂蜜 | 隐藏 | block:create:honey |
| block:hose_pulley | 软管滑轮 | 可见 | block:create:hose_pulley |
| block:industrial_iron_block | 工业铁块 | 可见 | block:create:industrial_iron_block |
| block:item_drain | 物品排液器 | 可见 | block:create:item_drain |
| block:item_hatch | 物品舱口 | 可见 | block:create:item_hatch |
| block:item_vault | 物品仓库 | 可见 | block:create:item_vault |
| block:large_bogey | 大转向架 | 隐藏 | block:create:large_bogey |
| block:large_cogwheel | 大齿轮 | 可见 | block:create:large_cogwheel |
| block:large_water_wheel | 大水车 | 可见 | block:create:large_water_wheel |
| block:lectern_controller | 讲台控制器 | 隐藏 | block:create:lectern_controller |
| block:light_blue_toolbox | 淡蓝色工具箱 | createbedrock:creative_toolboxes | block:create:light_blue_toolbox |
| block:light_gray_toolbox | 淡灰色工具箱 | createbedrock:creative_toolboxes | block:create:light_gray_toolbox |
| block:lime_toolbox | 黄绿色工具箱 | createbedrock:creative_toolboxes | block:create:lime_toolbox |
| block:linear_chassis | 线性底盘 | 可见 | block:create:linear_chassis |
| block:lit_blaze_burner | 点燃的烈焰人燃烧室 | 隐藏 | block:create:lit_blaze_burner |
| block:magenta_toolbox | 品红色工具箱 | createbedrock:creative_toolboxes | block:create:magenta_toolbox |
| block:mechanical_arm | 机械臂 | 可见 | block:create:mechanical_arm |
| block:mechanical_bearing | 机械轴承 | 可见 | block:create:mechanical_bearing |
| block:mechanical_crafter | 机械合成器 | 可见 | block:create:mechanical_crafter |
| block:mechanical_drill | 机械钻头 | 可见 | block:create:mechanical_drill |
| block:mechanical_harvester | 机械收割机 | 可见 | block:create:mechanical_harvester |
| block:mechanical_mixer | 机械搅拌器 | 可见 | block:create:mechanical_mixer |
| block:mechanical_piston | 机械活塞 | 可见 | block:create:mechanical_piston |
| block:mechanical_piston_head | 机械活塞头 | 隐藏 | block:create:mechanical_piston_head |
| block:mechanical_plough | 机械犁 | 可见 | block:create:mechanical_plough |
| block:mechanical_press | 机械压机 | 可见 | block:create:mechanical_press |
| block:mechanical_pump | 机械泵 | 可见 | block:create:mechanical_pump |
| block:mechanical_roller | 机械压路机 | 可见 | block:create:mechanical_roller |
| block:mechanical_saw | 机械锯 | 可见 | block:create:mechanical_saw |
| block:metal_bracket | 金属支架 | 可见 | block:create:metal_bracket |
| block:metal_girder | 金属梁 | 可见 | block:create:metal_girder |
| block:metal_girder_encased_shaft | 金属梁包住的传动杆 | 隐藏 | block:create:metal_girder_encased_shaft |
| block:millstone | 磨盘 | 可见 | block:create:millstone |
| block:minecart_anchor | 矿车锚点 | 隐藏 | block:create:minecart_anchor |
| block:mysterious_cuckoo_clock | 神秘布谷钟 | 隐藏 | block:create:mysterious_cuckoo_clock |
| block:netherite_backtank | 下界合金背罐 | 可见 | block:create:netherite_backtank |
| block:nixie_tube | 数码管 | 可见 | block:create:nixie_tube |
| block:nozzle | 喷嘴 | 可见 | block:create:nozzle |
| block:orange_toolbox | 橙色工具箱 | createbedrock:creative_toolboxes | block:create:orange_toolbox |
| block:package_frogport | 包裹蛙港 | 可见 | block:create:package_frogport |
| block:package_postbox | 包裹邮箱 | 隐藏 | 基岩旧通用邮箱；使用 white_postbox 等正式颜色入口 |
| block:packager | 打包机 | 可见 | block:create:packager |
| block:packager_link | 打包链路 | 隐藏 | 基岩旧库存链接别名；Java 正式入口为 stock_link |
| block:peculiar_bell | 奇异铃 | 可见 | block:create:peculiar_bell |
| block:pink_toolbox | 粉色工具箱 | createbedrock:creative_toolboxes | block:create:pink_toolbox |
| block:piston_extension_pole | 活塞延长杆 | 可见 | block:create:piston_extension_pole |
| block:placard | 展示牌 | 可见 | block:create:placard |
| block:portable_fluid_interface | 便携式流体接口 | 可见 | block:create:portable_fluid_interface |
| block:portable_storage_interface | 便携存储接口 | 可见 | block:create:portable_storage_interface |
| block:powered_latch | 通电锁存器 | 可见 | block:create:powered_latch |
| block:powered_shaft | 动力曲轴 | 隐藏 | block:create:powered_shaft |
| block:powered_toggle_latch | 通电切换锁存器 | 可见 | block:create:powered_toggle_latch |
| block:pulley_magnet | 滑轮磁铁 | 隐藏 | block:create:pulley_magnet |
| block:pulse_extender | 脉冲延长器 | 可见 | block:create:pulse_extender |
| block:pulse_repeater | 脉冲中继器 | 可见 | block:create:pulse_repeater |
| block:pulse_timer | 脉冲计时器 | 可见 | block:create:pulse_timer |
| block:purple_toolbox | 紫色工具箱 | createbedrock:creative_toolboxes | block:create:purple_toolbox |
| block:radial_chassis | 径向底盘 | 可见 | block:create:radial_chassis |
| block:railway_casing | 列车机壳 | 可见 | block:create:railway_casing |
| block:raw_zinc_block | 粗锌块 | 可见 | block:create:raw_zinc_block |
| block:red_toolbox | 红色工具箱 | createbedrock:creative_toolboxes | block:create:red_toolbox |
| block:redstone_contact | 红石触点 | 可见 | block:create:redstone_contact |
| block:redstone_link | 红石链接器 | 可见 | block:create:redstone_link |
| block:redstone_requester | 红石请求器 | 可见 | block:create:redstone_requester |
| block:refined_radiance_casing | 光辉机壳 | 隐藏 | block:create:refined_radiance_casing |
| block:repackager | 重新打包机 | 可见 | block:create:repackager |
| block:rope | 绳索 | 隐藏 | block:create:rope |
| block:rope_pulley | 绳索滑轮 | 可见 | block:create:rope_pulley |
| block:rose_quartz_block | 玫瑰石英块 | 可见 | block:create:rose_quartz_block |
| block:rose_quartz_lamp | 玫瑰石英灯 | 可见 | block:create:rose_quartz_lamp |
| block:rose_quartz_tiles | 玫瑰石英瓦 | 可见 | block:create:rose_quartz_tiles |
| block:rotation_speed_controller | 转速控制器 | 可见 | block:create:rotation_speed_controller |
| block:sail_frame | 风车帆框 | 可见 | block:create:sail_frame |
| block:schematic_table | 蓝图工作台 | 可见 | block:create:schematic_table |
| block:schematicannon | 蓝图加农炮 | 可见 | block:create:schematicannon |
| block:secondary_linear_chassis | 副线性底盘 | 可见 | block:create:secondary_linear_chassis |
| block:sequenced_gearshift | 序列变速器 | 可见 | block:create:sequenced_gearshift |
| block:shadow_steel_casing | 暗影机壳 | 隐藏 | block:create:shadow_steel_casing |
| block:shaft | 传动杆 | 可见 | block:create:shaft |
| block:small_bogey | 小转向架 | 隐藏 | block:create:small_bogey |
| block:small_rose_quartz_tiles | 玫瑰石英细瓦 | 可见 | block:create:small_rose_quartz_tiles |
| block:smart_chute | 智能溜槽 | 可见 | block:create:smart_chute |
| block:smart_fluid_pipe | 智能流体管道 | 可见 | block:create:smart_fluid_pipe |
| block:speedometer | 速度计 | 可见 | block:create:speedometer |
| block:spout | 注液器 | 可见 | block:create:spout |
| block:steam_engine | 蒸汽引擎 | 可见 | block:create:steam_engine |
| block:steam_whistle | 蒸汽汽笛 | 可见 | block:create:steam_whistle |
| block:steam_whistle_extension | 蒸汽汽笛延长段 | 隐藏 | block:create:steam_whistle_extension |
| block:sticker | 黏贴器 | 可见 | block:create:sticker |
| block:sticky_mechanical_piston | 黏性机械活塞 | 可见 | block:create:sticky_mechanical_piston |
| block:stock_link | 库存链接器 | 可见 | block:create:stock_link |
| block:stock_ticker | 库存报价机 | 可见 | block:create:stock_ticker |
| block:stockpile_switch | 存量开关 | 可见 | block:create:stockpile_switch |
| block:stressometer | 应力计 | 可见 | block:create:stressometer |
| block:track | 轨道 | 可见 | block:create:track |
| block:track_observer | 轨道观察器 | 可见 | block:create:track_observer |
| block:track_signal | 轨道信号机 | 可见 | block:create:track_signal |
| block:track_station | 轨道站台 | 可见 | block:create:track_station |
| block:train_door | 列车门 | 可见 | block:create:train_door |
| block:train_trapdoor | 列车活板门 | 可见 | block:create:train_trapdoor |
| block:turntable | 转盘 | 可见 | block:create:turntable |
| block:water_wheel | 水车 | 可见 | block:create:water_wheel |
| block:water_wheel_structure | 大型水车结构 | 隐藏 | block:create:water_wheel_structure |
| block:weathered_iron_block | 风化工业铁块 | 可见 | block:create:weathered_iron_block |
| block:weighted_ejector | 配重弹射器 | 可见 | block:create:weighted_ejector |
| block:white_sail | 白色风帆 | 可见 | block:create:white_sail |
| block:white_toolbox | 白色工具箱 | createbedrock:creative_toolboxes | block:create:white_toolbox |
| block:windmill_bearing | 风车轴承 | 可见 | block:create:windmill_bearing |
| block:wooden_bracket | 木制支架 | 可见 | block:create:wooden_bracket |
| block:yellow_toolbox | 黄色工具箱 | createbedrock:creative_toolboxes | block:create:yellow_toolbox |
| block:zinc_block | 锌块 | 可见 | block:create:zinc_block |
| block:zinc_ore | 锌矿石 | 可见 | block:create:zinc_ore |
| item:andesite_alloy | 安山合金 | 可见 | item:create:andesite_alloy |
| item:attribute_filter | 属性筛选器 | 可见 | item:create:attribute_filter |
| item:bar_of_chocolate | 巧克力棒 | 可见 | item:create:bar_of_chocolate |
| item:belt_connector | 传动带连接器 | 可见 | item:create:belt_connector |
| item:blaze_cake | 烈焰蛋糕 | 可见 | item:create:blaze_cake |
| item:blaze_cake_base | 烈焰蛋糕胚 | 可见 | item:create:blaze_cake_base |
| item:brass_hand | 黄铜手 | 可见 | item:create:brass_hand |
| item:brass_ingot | 黄铜锭 | 可见 | item:create:brass_ingot |
| item:brass_nugget | 黄铜粒 | 可见 | item:create:brass_nugget |
| item:brass_sheet | 黄铜板 | 可见 | item:create:brass_sheet |
| item:builders_tea | 建筑工茶饮 | 可见 | item:create:builders_tea |
| item:capacity_upgrade | 容量升级 | 隐藏 | 基岩容量附魔的物品替代；非 Java 独立物品，保留合成配方 |
| item:cardboard | 纸板 | 可见 | item:create:cardboard |
| item:cardboard_boots | 纸板靴子 | 可见 | item:create:cardboard_boots |
| item:cardboard_chestplate | 纸板胸甲 | 可见 | item:create:cardboard_chestplate |
| item:cardboard_helmet | 纸板头盔 | 可见 | item:create:cardboard_helmet |
| item:cardboard_leggings | 纸板护腿 | 可见 | item:create:cardboard_leggings |
| item:cardboard_sword | 纸棍 | 可见 | item:create:cardboard_sword |
| item:chest_minecart_contraption | 箱式矿车动力结构 | 隐藏 | item:create:chest_minecart_contraption |
| item:chocolate_bucket | 巧克力桶 | 可见 | item:create:chocolate_bucket |
| item:chocolate_glazed_berries | 巧克力包层浆果 | 可见 | item:create:chocolate_glazed_berries |
| item:chromatic_compound | 彩色化合物 | 隐藏 | item:create:chromatic_compound |
| item:cinder_flour | 煤渣粉 | 可见 | item:create:cinder_flour |
| item:copper_backtank | 铜制背罐 | 可见 | item:create:copper_backtank |
| item:copper_backtank_placeable | 可放置铜制背罐 | 隐藏 | item:create:copper_backtank_placeable |
| item:copper_diving_boots | 铜制潜水靴 | 可见 | item:create:copper_diving_boots |
| item:copper_diving_helmet | 铜制潜水头盔 | 可见 | item:create:copper_diving_helmet |
| item:copper_nugget | 铜粒 | 可见 | item:create:copper_nugget |
| item:copper_sheet | 铜板 | 可见 | item:create:copper_sheet |
| item:crafter_slot_cover | 机械合成器槽位盖 | 可见 | item:create:crafter_slot_cover |
| item:crafting_blueprint | 合成蓝图 | 可见 | item:create:crafting_blueprint |
| item:creative_blaze_cake | 创造烈焰蛋糕 | 可见 | item:create:creative_blaze_cake |
| item:crushed_raw_copper | 粉碎的生铜 | 可见 | item:create:crushed_raw_copper |
| item:crushed_raw_gold | 粉碎的生金 | 可见 | item:create:crushed_raw_gold |
| item:crushed_raw_iron | 粉碎的生铁 | 可见 | item:create:crushed_raw_iron |
| item:crushed_raw_zinc | 粉碎的生锌 | 可见 | item:create:crushed_raw_zinc |
| item:electron_tube | 电子管 | 可见 | item:create:electron_tube |
| item:empty_blaze_burner | 空烈焰人燃烧室 | 可见 | item:create:empty_blaze_burner |
| item:empty_schematic | 空蓝图 | 可见 | item:create:empty_schematic |
| item:engineers_guide | Create 工程师指南 | 可见 | 基岩专用工程师指南，保留帮助入口；不计作 Java 原生物品 |
| item:experience_nugget | 经验颗粒 | 可见 | item:create:experience_nugget |
| item:extendo_grip | 延展握把 | 可见 | item:create:extendo_grip |
| item:filter | 筛选器 | 可见 | item:create:filter |
| item:furnace_minecart_contraption | 熔炉矿车动力结构 | 隐藏 | item:create:furnace_minecart_contraption |
| item:cardboard_package_10x12 | Cardboard Package 10x12 | 可见 | item:create:cardboard_package_10x12 |
| item:cardboard_package_10x8 | Cardboard Package 10x8 | 可见 | item:create:cardboard_package_10x8 |
| item:cardboard_package_12x10 | Cardboard Package 12x10 | 可见 | item:create:cardboard_package_12x10 |
| item:cardboard_package_12x12 | Cardboard Package 12x12 | 可见 | item:create:cardboard_package_12x12 |
| item:crushed_raw_aluminum | 粉碎粗铝 | 隐藏 | item:create:crushed_raw_aluminum |
| item:crushed_raw_lead | 粉碎粗铅 | 隐藏 | item:create:crushed_raw_lead |
| item:crushed_raw_nickel | 粉碎粗镍 | 隐藏 | item:create:crushed_raw_nickel |
| item:crushed_raw_osmium | 粉碎粗锇 | 隐藏 | item:create:crushed_raw_osmium |
| item:crushed_raw_platinum | 粉碎粗铂 | 隐藏 | item:create:crushed_raw_platinum |
| item:crushed_raw_quicksilver | 粉碎粗汞 | 隐藏 | item:create:crushed_raw_quicksilver |
| item:crushed_raw_silver | 粉碎粗银 | 隐藏 | item:create:crushed_raw_silver |
| item:crushed_raw_tin | 粉碎粗锡 | 隐藏 | item:create:crushed_raw_tin |
| item:crushed_raw_uranium | 粉碎粗铀 | 隐藏 | item:create:crushed_raw_uranium |
| item:dough | 面团 | 可见 | item:create:dough |
| item:pulp | 纸浆 | 可见 | item:create:pulp |
| item:rare_creeper_package | Rare Creeper Package | 隐藏 | item:create:rare_creeper_package |
| item:rare_darcy_package | Rare Darcy Package | 隐藏 | item:create:rare_darcy_package |
| item:rare_evan_package | Rare Evan Package | 隐藏 | item:create:rare_evan_package |
| item:rare_jinx_package | Rare Jinx Package | 隐藏 | item:create:rare_jinx_package |
| item:rare_kryppers_package | Rare Kryppers Package | 隐藏 | item:create:rare_kryppers_package |
| item:rare_simi_package | Rare Simi Package | 隐藏 | item:create:rare_simi_package |
| item:rare_starlotte_package | Rare Starlotte Package | 隐藏 | item:create:rare_starlotte_package |
| item:rare_thunder_package | Rare Thunder Package | 隐藏 | item:create:rare_thunder_package |
| item:rare_up_package | Rare Up Package | 隐藏 | item:create:rare_up_package |
| item:rare_vector_package | Rare Vector Package | 隐藏 | item:create:rare_vector_package |
| item:goggles | 工程师护目镜 | 可见 | item:create:goggles |
| item:golden_sheet | 金板 | 可见 | item:create:golden_sheet |
| item:handheld_worldshaper | 创世塑形器 | 可见 | item:create:handheld_worldshaper |
| item:honey_bucket | 蜂蜜桶 | 可见 | item:create:honey_bucket |
| item:honeyed_apple | 蜜渍苹果 | 可见 | item:create:honeyed_apple |
| item:incomplete_precision_mechanism | 未完成的精密构件 | 隐藏 | item:create:incomplete_precision_mechanism |
| item:incomplete_track | 未完成的铁轨 | 隐藏 | item:create:incomplete_track |
| item:iron_sheet | 铁板 | 可见 | item:create:iron_sheet |
| item:linked_controller | 链接控制器 | 可见 | item:create:linked_controller |
| item:minecart_contraption | 矿车动力结构 | 隐藏 | item:create:minecart_contraption |
| item:minecart_coupling | 矿车连接器 | 可见 | item:create:minecart_coupling |
| item:netherite_backtank | 下界合金背罐 | 可见 | item:create:netherite_backtank |
| item:netherite_backtank_placeable | 可放置下界合金背罐 | 隐藏 | item:create:netherite_backtank_placeable |
| item:netherite_diving_boots | 下界合金潜水靴 | 可见 | item:create:netherite_diving_boots |
| item:netherite_diving_helmet | 下界合金潜水头盔 | 可见 | item:create:netherite_diving_helmet |
| item:package | 包裹 | 隐藏 | 基岩物流运行时包裹载体；Java 物品栏使用标准纸箱样式 |
| item:package_filter | 包裹筛选器 | 可见 | item:create:package_filter |
| item:polished_rose_quartz | 抛光玫瑰石英 | 可见 | item:create:polished_rose_quartz |
| item:potato_cannon | 土豆加农炮 | 可见 | item:create:potato_cannon |
| item:potato_recovery_upgrade | 土豆回收升级 | 隐藏 | 基岩马铃薯回收附魔的物品替代；非 Java 独立物品，保留合成配方 |
| item:powdered_obsidian | 黑曜石粉 | 可见 | item:create:powdered_obsidian |
| item:precision_mechanism | 精密构件 | 可见 | item:create:precision_mechanism |
| item:propeller | 螺旋桨 | 可见 | item:create:propeller |
| item:raw_zinc | 粗锌 | 可见 | item:create:raw_zinc |
| item:red_sand_paper | 红沙纸 | 可见 | item:create:red_sand_paper |
| item:refined_radiance | 精制光辉 | 隐藏 | item:create:refined_radiance |
| item:rose_quartz | 玫瑰石英 | 可见 | item:create:rose_quartz |
| item:sand_paper | 砂纸 | 可见 | item:create:sand_paper |
| item:schedule | 列车时刻表 | 可见 | item:create:schedule |
| item:schematic | 蓝图 | 隐藏 | item:create:schematic |
| item:schematic_and_quill | 蓝图与羽毛笔 | 可见 | item:create:schematic_and_quill |
| item:shadow_steel | 暗影钢 | 隐藏 | item:create:shadow_steel |
| item:shopping_list | 购物清单 | 隐藏 | item:create:shopping_list |
| item:sturdy_sheet | 坚固板 | 可见 | item:create:sturdy_sheet |
| item:super_glue | 超级胶水 | 可见 | item:create:super_glue |
| item:sweet_roll | 甜甜卷 | 可见 | item:create:sweet_roll |
| item:transmitter | 发射器 | 可见 | item:create:transmitter |
| item:tree_fertilizer | 树木肥料 | 可见 | item:create:tree_fertilizer |
| item:unprocessed_obsidian_sheet | 未加工的黑曜石板 | 隐藏 | item:create:unprocessed_obsidian_sheet |
| item:wand_of_symmetry | 对称之杖 | 可见 | item:create:wand_of_symmetry |
| item:wheat_flour | 小麦粉 | 可见 | item:create:wheat_flour |
| item:whisk | 机械搅拌桨 | 可见 | item:create:whisk |
| item:wrench | 扳手 | 可见 | item:create:wrench |
| item:zinc_ingot | 锌锭 | 可见 | item:create:zinc_ingot |
| item:zinc_nugget | 锌粒 | 可见 | item:create:zinc_nugget |
