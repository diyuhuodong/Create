# 物流与仓储：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [安山传送带漏斗（andesite_belt_funnel · 方块）](#object-block-create-andesite-belt-funnel)
- [安山漏斗（andesite_funnel · 方块）](#object-block-create-andesite-funnel)
- [安山桌面（andesite_table_cloth · 方块）](#object-block-create-andesite-table-cloth)
- [安山隧道（andesite_tunnel · 方块）](#object-block-create-andesite-tunnel)
- [黑色邮箱（black_postbox · 方块）](#object-block-create-black-postbox)
- [黑色桌布（black_table_cloth · 方块）](#object-block-create-black-table-cloth)
- [黑色工具箱（black_toolbox · 方块）](#object-block-create-black-toolbox)
- [蓝色邮箱（blue_postbox · 方块）](#object-block-create-blue-postbox)
- [蓝色桌布（blue_table_cloth · 方块）](#object-block-create-blue-table-cloth)
- [蓝色工具箱（blue_toolbox · 方块）](#object-block-create-blue-toolbox)
- [黄铜传送带漏斗（brass_belt_funnel · 方块）](#object-block-create-brass-belt-funnel)
- [黄铜漏斗（brass_funnel · 方块）](#object-block-create-brass-funnel)
- [黄铜桌面（brass_table_cloth · 方块）](#object-block-create-brass-table-cloth)
- [黄铜隧道（brass_tunnel · 方块）](#object-block-create-brass-tunnel)
- [棕色邮箱（brown_postbox · 方块）](#object-block-create-brown-postbox)
- [棕色桌布（brown_table_cloth · 方块）](#object-block-create-brown-table-cloth)
- [棕色工具箱（brown_toolbox · 方块）](#object-block-create-brown-toolbox)
- [锁链传动轮（chain_conveyor · 方块）](#object-block-create-chain-conveyor)
- [溜槽（chute · 方块）](#object-block-create-chute)
- [铜桌面（copper_table_cloth · 方块）](#object-block-create-copper-table-cloth)
- [创造板条箱（creative_crate · 方块）](#object-block-create-creative-crate)
- [青色邮箱（cyan_postbox · 方块）](#object-block-create-cyan-postbox)
- [青色桌布（cyan_table_cloth · 方块）](#object-block-create-cyan-table-cloth)
- [青色工具箱（cyan_toolbox · 方块）](#object-block-create-cyan-toolbox)

<a id="object-block-create-andesite-belt-funnel"></a>
## 安山传送带漏斗（andesite_belt_funnel · 方块）

- 编号：`block:create:andesite_belt_funnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_belt_funnel` → `createbedrock:andesite_belt_funnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_belt_funnel.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_belt_funnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[andesite_belt_funnel_extended_unpowered.json](../../../src/generated/resources/assets/create/models/block/andesite_belt_funnel_extended_unpowered.json)、[block_extended.json](../../../src/main/resources/assets/create/models/block/belt_funnel/block_extended.json)、[andesite_belt_funnel_pulling_unpowered.json](../../../src/generated/resources/assets/create/models/block/andesite_belt_funnel_pulling_unpowered.json)、[block_pulling.json](../../../src/main/resources/assets/create/models/block/belt_funnel/block_pulling.json)、[andesite_belt_funnel_pushing_unpowered.json](../../../src/generated/resources/assets/create/models/block/andesite_belt_funnel_pushing_unpowered.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_belt_funnel.json](../../../src/generated/resources/assets/create/blockstates/andesite_belt_funnel.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，shape=extended/pulling/pushing/retracted，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_belt_funnel` / block：[andesite_belt_funnel.json](../../../bedrock/behavior_pack/blocks/andesite_belt_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-funnel"></a>
## 安山漏斗（andesite_funnel · 方块）

- 编号：`block:create:andesite_funnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_funnel` → `createbedrock:andesite_funnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_funnel.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_funnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[AndesiteFunnelBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/funnel/AndesiteFunnelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[andesite_funnel_vertical_filterless_pull_unpowered.json](../../../src/generated/resources/assets/create/models/block/andesite_funnel_vertical_filterless_pull_unpowered.json)、[block_vertical_filterless.json](../../../src/main/resources/assets/create/models/block/funnel/block_vertical_filterless.json)、[andesite_funnel_vertical_filterless_pull_powered.json](../../../src/generated/resources/assets/create/models/block/andesite_funnel_vertical_filterless_pull_powered.json)、[andesite_funnel_horizontal_pull_unpowered.json](../../../src/generated/resources/assets/create/models/block/andesite_funnel_horizontal_pull_unpowered.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/funnel/block_horizontal.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_funnel.json](../../../src/generated/resources/assets/create/blockstates/andesite_funnel.json)；48 个 variants / 0 个 multipart 条件项；extracting=false/true，facing=down/east/north/south/up/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_funnel` / block：[andesite_funnel.json](../../../bedrock/behavior_pack/blocks/andesite_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_funnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/andesite_funnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-table-cloth"></a>
## 安山桌面（andesite_table_cloth · 方块）

- 编号：`block:create:andesite_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_table_cloth` → `createbedrock:andesite_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_table_cloth.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[andesite_table_cloth.json](../../../src/generated/resources/assets/create/models/block/andesite_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[andesite_table_cloth.json](../../../src/generated/resources/assets/create/models/item/andesite_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[andesite_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/andesite_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_table_cloth` / block：[andesite_table_cloth.json](../../../bedrock/behavior_pack/blocks/andesite_table_cloth.json)；几何引用 `geometry.createbedrock.andesite_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_table_cloth_from_andesite_alloy_stonecutting.json](../../../src/generated/resources/data/create/recipe/andesite_table_cloth_from_andesite_alloy_stonecutting.json)、[andesite_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/andesite_table_cloth_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-tunnel"></a>
## 安山隧道（andesite_tunnel · 方块）

- 编号：`block:create:andesite_tunnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_tunnel` → `createbedrock:andesite_tunnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_tunnel.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_tunnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BeltTunnelBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/tunnel/BeltTunnelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[straight.json](../../../src/generated/resources/assets/create/models/block/tunnel/andesite_tunnel/straight.json)、[straight.json](../../../src/main/resources/assets/create/models/block/belt_tunnel/straight.json)、[cross.json](../../../src/generated/resources/assets/create/models/block/tunnel/andesite_tunnel/cross.json)、[cross.json](../../../src/main/resources/assets/create/models/block/belt_tunnel/cross.json)、[t_left.json](../../../src/generated/resources/assets/create/models/block/tunnel/andesite_tunnel/t_left.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_tunnel.json](../../../src/generated/resources/assets/create/blockstates/andesite_tunnel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/z，shape=closed/cross/straight/t_left/t_right/window。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_tunnel` / block：[andesite_tunnel.json](../../../bedrock/behavior_pack/blocks/andesite_tunnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_tunnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/andesite_tunnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-black-postbox"></a>
## 黑色邮箱（black_postbox · 方块）

- 编号：`block:create:black_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_postbox` → `createbedrock:black_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/black_postbox.json)。
- Java 模型入口：[black_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/black_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[black_postbox_open.json](../../../src/generated/resources/assets/create/models/block/black_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[black_postbox.json](../../../src/generated/resources/assets/create/models/item/black_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[black_postbox.json](../../../src/generated/resources/assets/create/blockstates/black_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_postbox` / block：[black_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_postbox.json)；几何引用 `geometry.createbedrock.p7_1_black_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[black_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/black_postbox.json)、[black_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/black_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-black-table-cloth"></a>
## 黑色桌布（black_table_cloth · 方块）

- 编号：`block:create:black_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_table_cloth` → `createbedrock:black_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/black_table_cloth.json)。
- Java 模型入口：[black_table_cloth.json](../../../src/generated/resources/assets/create/models/block/black_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[black_table_cloth.json](../../../src/generated/resources/assets/create/models/item/black_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[black_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/black_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_table_cloth` / block：[black_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_black_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[black_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/black_table_cloth.json)、[black_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/black_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-black-toolbox"></a>
## 黑色工具箱（black_toolbox · 方块）

- 编号：`block:create:black_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_toolbox` → `createbedrock:black_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/black_toolbox.json)。
- Java 模型入口：[black_toolbox.json](../../../src/generated/resources/assets/create/models/block/black_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[black_toolbox.json](../../../src/generated/resources/assets/create/models/item/black_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[black_toolbox.json](../../../src/generated/resources/assets/create/blockstates/black_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_toolbox` / block：[black_toolbox.json](../../../bedrock/behavior_pack/blocks/black_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 工具箱专项：本颜色独立保留；逐槽核对绑定、补给范围、开启与拆除归还，不跨颜色共享库存。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blue-postbox"></a>
## 蓝色邮箱（blue_postbox · 方块）

- 编号：`block:create:blue_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_postbox` → `createbedrock:blue_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_postbox.json)。
- Java 模型入口：[blue_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/blue_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[blue_postbox_open.json](../../../src/generated/resources/assets/create/models/block/blue_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[blue_postbox.json](../../../src/generated/resources/assets/create/models/item/blue_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[blue_postbox.json](../../../src/generated/resources/assets/create/blockstates/blue_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_postbox` / block：[blue_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_postbox.json)；几何引用 `geometry.createbedrock.p7_1_blue_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blue_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/blue_postbox.json)、[blue_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/blue_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blue-table-cloth"></a>
## 蓝色桌布（blue_table_cloth · 方块）

- 编号：`block:create:blue_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_table_cloth` → `createbedrock:blue_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_table_cloth.json)。
- Java 模型入口：[blue_table_cloth.json](../../../src/generated/resources/assets/create/models/block/blue_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[blue_table_cloth.json](../../../src/generated/resources/assets/create/models/item/blue_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[blue_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/blue_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_table_cloth` / block：[blue_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_blue_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blue_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/blue_table_cloth.json)、[blue_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/blue_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blue-toolbox"></a>
## 蓝色工具箱（blue_toolbox · 方块）

- 编号：`block:create:blue_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_toolbox` → `createbedrock:blue_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_toolbox.json)。
- Java 模型入口：[blue_toolbox.json](../../../src/generated/resources/assets/create/models/block/blue_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[blue_toolbox.json](../../../src/generated/resources/assets/create/models/item/blue_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[blue_toolbox.json](../../../src/generated/resources/assets/create/blockstates/blue_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_toolbox` / block：[blue_toolbox.json](../../../bedrock/behavior_pack/blocks/blue_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 工具箱专项：本颜色独立保留；逐槽核对绑定、补给范围、开启与拆除归还，不跨颜色共享库存。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-belt-funnel"></a>
## 黄铜传送带漏斗（brass_belt_funnel · 方块）

- 编号：`block:create:brass_belt_funnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_belt_funnel` → `createbedrock:brass_belt_funnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_belt_funnel.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_belt_funnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[brass_belt_funnel_extended_unpowered.json](../../../src/generated/resources/assets/create/models/block/brass_belt_funnel_extended_unpowered.json)、[block_extended.json](../../../src/main/resources/assets/create/models/block/belt_funnel/block_extended.json)、[brass_belt_funnel_pulling_unpowered.json](../../../src/generated/resources/assets/create/models/block/brass_belt_funnel_pulling_unpowered.json)、[block_pulling.json](../../../src/main/resources/assets/create/models/block/belt_funnel/block_pulling.json)、[brass_belt_funnel_pushing_unpowered.json](../../../src/generated/resources/assets/create/models/block/brass_belt_funnel_pushing_unpowered.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_belt_funnel.json](../../../src/generated/resources/assets/create/blockstates/brass_belt_funnel.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，shape=extended/pulling/pushing/retracted，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_belt_funnel` / block：[brass_belt_funnel.json](../../../bedrock/behavior_pack/blocks/brass_belt_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-funnel"></a>
## 黄铜漏斗（brass_funnel · 方块）

- 编号：`block:create:brass_funnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_funnel` → `createbedrock:brass_funnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_funnel.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_funnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BrassFunnelBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/funnel/BrassFunnelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[brass_funnel_vertical_pull_unpowered.json](../../../src/generated/resources/assets/create/models/block/brass_funnel_vertical_pull_unpowered.json)、[block_vertical.json](../../../src/main/resources/assets/create/models/block/funnel/block_vertical.json)、[brass_funnel_vertical_pull_powered.json](../../../src/generated/resources/assets/create/models/block/brass_funnel_vertical_pull_powered.json)、[brass_funnel_horizontal_pull_unpowered.json](../../../src/generated/resources/assets/create/models/block/brass_funnel_horizontal_pull_unpowered.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/funnel/block_horizontal.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_funnel.json](../../../src/generated/resources/assets/create/blockstates/brass_funnel.json)；48 个 variants / 0 个 multipart 条件项；extracting=false/true，facing=down/east/north/south/up/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_funnel` / block：[brass_funnel.json](../../../bedrock/behavior_pack/blocks/brass_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_funnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brass_funnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-table-cloth"></a>
## 黄铜桌面（brass_table_cloth · 方块）

- 编号：`block:create:brass_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_table_cloth` → `createbedrock:brass_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_table_cloth.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[brass_table_cloth.json](../../../src/generated/resources/assets/create/models/block/brass_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[brass_table_cloth.json](../../../src/generated/resources/assets/create/models/item/brass_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[brass_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/brass_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_table_cloth` / block：[brass_table_cloth.json](../../../bedrock/behavior_pack/blocks/brass_table_cloth.json)；几何引用 `geometry.createbedrock.brass_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_table_cloth_from_ingots_brass_stonecutting.json](../../../src/generated/resources/data/create/recipe/brass_table_cloth_from_ingots_brass_stonecutting.json)、[brass_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brass_table_cloth_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-tunnel"></a>
## 黄铜隧道（brass_tunnel · 方块）

- 编号：`block:create:brass_tunnel`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_tunnel` → `createbedrock:brass_tunnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_tunnel.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_tunnel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BrassTunnelBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/tunnel/BrassTunnelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[straight.json](../../../src/generated/resources/assets/create/models/block/tunnel/brass_tunnel/straight.json)、[straight.json](../../../src/main/resources/assets/create/models/block/belt_tunnel/straight.json)、[cross.json](../../../src/generated/resources/assets/create/models/block/tunnel/brass_tunnel/cross.json)、[cross.json](../../../src/main/resources/assets/create/models/block/belt_tunnel/cross.json)、[t_left.json](../../../src/generated/resources/assets/create/models/block/tunnel/brass_tunnel/t_left.json)；共 12 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_tunnel.json](../../../src/generated/resources/assets/create/blockstates/brass_tunnel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/z，shape=closed/cross/straight/t_left/t_right/window。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_tunnel` / block：[brass_tunnel.json](../../../bedrock/behavior_pack/blocks/brass_tunnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_tunnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brass_tunnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brown-postbox"></a>
## 棕色邮箱（brown_postbox · 方块）

- 编号：`block:create:brown_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_postbox` → `createbedrock:brown_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_postbox.json)。
- Java 模型入口：[brown_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/brown_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[brown_postbox_open.json](../../../src/generated/resources/assets/create/models/block/brown_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[brown_postbox.json](../../../src/generated/resources/assets/create/models/item/brown_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brown_postbox.json](../../../src/generated/resources/assets/create/blockstates/brown_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_postbox` / block：[brown_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_postbox.json)；几何引用 `geometry.createbedrock.p7_1_brown_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brown_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brown_postbox.json)、[brown_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brown_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brown-table-cloth"></a>
## 棕色桌布（brown_table_cloth · 方块）

- 编号：`block:create:brown_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_table_cloth` → `createbedrock:brown_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_table_cloth.json)。
- Java 模型入口：[brown_table_cloth.json](../../../src/generated/resources/assets/create/models/block/brown_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[brown_table_cloth.json](../../../src/generated/resources/assets/create/models/item/brown_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[brown_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/brown_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_table_cloth` / block：[brown_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_brown_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brown_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brown_table_cloth.json)、[brown_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brown_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brown-toolbox"></a>
## 棕色工具箱（brown_toolbox · 方块）

- 编号：`block:create:brown_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_toolbox` → `createbedrock:brown_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_toolbox.json)。
- Java 模型入口：[brown_toolbox.json](../../../src/generated/resources/assets/create/models/block/brown_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[brown_toolbox.json](../../../src/generated/resources/assets/create/models/item/brown_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[brown_toolbox.json](../../../src/generated/resources/assets/create/blockstates/brown_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_toolbox` / block：[brown_toolbox.json](../../../bedrock/behavior_pack/blocks/brown_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brown_toolbox.json](../../../src/generated/resources/data/create/recipe/crafting/curiosities/brown_toolbox.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 工具箱专项：本颜色独立保留；逐槽核对绑定、补给范围、开启与拆除归还，不跨颜色共享库存。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-chain-conveyor"></a>
## 锁链传动轮（chain_conveyor · 方块）

- 编号：`block:create:chain_conveyor`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chain_conveyor` → `createbedrock:chain_conveyor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[chain_conveyor.json](../../../src/generated/resources/data/create/.wiki/block_info/chain_conveyor.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ChainConveyorBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/chainConveyor/ChainConveyorBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/chain_conveyor/block.json)、[chain_conveyor.json](../../../src/generated/resources/assets/create/models/item/chain_conveyor.json)、[item.json](../../../src/main/resources/assets/create/models/block/chain_conveyor/item.json)、[textures.json](../../../src/main/resources/assets/create/models/block/chain_conveyor/textures.json)。
- Java 状态：[chain_conveyor.json](../../../src/generated/resources/assets/create/blockstates/chain_conveyor.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:chain_conveyor` / block：[chain_conveyor.json](../../../bedrock/behavior_pack/blocks/chain_conveyor.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chain_conveyor.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/chain_conveyor.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-chute"></a>
## 溜槽（chute · 方块）

- 编号：`block:create:chute`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chute` → `createbedrock:chute`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[chute.json](../../../src/generated/resources/data/create/.wiki/block_info/chute.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ChuteBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/chute/ChuteBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_intersection.json](../../../src/main/resources/assets/create/models/block/chute/block_intersection.json)、[block.json](../../../src/main/resources/assets/create/models/block/chute/block.json)、[block_windowed.json](../../../src/main/resources/assets/create/models/block/chute/block_windowed.json)、[block_diagonal_encased.json](../../../src/main/resources/assets/create/models/block/chute/block_diagonal_encased.json)、[block_diagonal_intersection.json](../../../src/main/resources/assets/create/models/block/chute/block_diagonal_intersection.json)；共 7 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[chute.json](../../../src/generated/resources/assets/create/blockstates/chute.json)；40 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/west，shape=encased/intersection/normal/window，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:chute` / block：[chute.json](../../../bedrock/behavior_pack/blocks/chute.json)；几何引用 `geometry.createbedrock.chute`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chute.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/chute.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-table-cloth"></a>
## 铜桌面（copper_table_cloth · 方块）

- 编号：`block:create:copper_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_table_cloth` → `createbedrock:copper_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_table_cloth.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[copper_table_cloth.json](../../../src/generated/resources/assets/create/models/block/copper_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[copper_table_cloth.json](../../../src/generated/resources/assets/create/models/item/copper_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[copper_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/copper_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_table_cloth` / block：[copper_table_cloth.json](../../../bedrock/behavior_pack/blocks/copper_table_cloth.json)；几何引用 `geometry.createbedrock.copper_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_table_cloth_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_table_cloth_from_ingots_copper_stonecutting.json)、[copper_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/copper_table_cloth_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-creative-crate"></a>
## 创造板条箱（creative_crate · 方块）

- 编号：`block:create:creative_crate`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_crate` → `createbedrock:creative_crate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[creative_crate.json](../../../src/generated/resources/data/create/.wiki/block_info/creative_crate.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CreativeCrateBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/crate/CreativeCrateBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[single.json](../../../src/generated/resources/assets/create/models/block/crate/creative/single.json)、[single.json](../../../src/main/resources/assets/create/models/block/crate/single.json)、[creative_crate.json](../../../src/generated/resources/assets/create/models/item/creative_crate.json)。
- Java 状态：[creative_crate.json](../../../src/generated/resources/assets/create/blockstates/creative_crate.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:creative_crate` / block：[creative_crate.json](../../../bedrock/behavior_pack/blocks/creative_crate.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-postbox"></a>
## 青色邮箱（cyan_postbox · 方块）

- 编号：`block:create:cyan_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_postbox` → `createbedrock:cyan_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_postbox.json)。
- Java 模型入口：[cyan_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/cyan_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[cyan_postbox_open.json](../../../src/generated/resources/assets/create/models/block/cyan_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[cyan_postbox.json](../../../src/generated/resources/assets/create/models/item/cyan_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[cyan_postbox.json](../../../src/generated/resources/assets/create/blockstates/cyan_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_postbox` / block：[cyan_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_postbox.json)；几何引用 `geometry.createbedrock.p7_1_cyan_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cyan_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/cyan_postbox.json)、[cyan_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/cyan_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-table-cloth"></a>
## 青色桌布（cyan_table_cloth · 方块）

- 编号：`block:create:cyan_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_table_cloth` → `createbedrock:cyan_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_table_cloth.json)。
- Java 模型入口：[cyan_table_cloth.json](../../../src/generated/resources/assets/create/models/block/cyan_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[cyan_table_cloth.json](../../../src/generated/resources/assets/create/models/item/cyan_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[cyan_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/cyan_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_table_cloth` / block：[cyan_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_cyan_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cyan_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/cyan_table_cloth.json)、[cyan_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/cyan_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-toolbox"></a>
## 青色工具箱（cyan_toolbox · 方块）

- 编号：`block:create:cyan_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_toolbox` → `createbedrock:cyan_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_toolbox.json)。
- Java 模型入口：[cyan_toolbox.json](../../../src/generated/resources/assets/create/models/block/cyan_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[cyan_toolbox.json](../../../src/generated/resources/assets/create/models/item/cyan_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[cyan_toolbox.json](../../../src/generated/resources/assets/create/blockstates/cyan_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_toolbox` / block：[cyan_toolbox.json](../../../bedrock/behavior_pack/blocks/cyan_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。
3. 行为：对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 工具箱专项：本颜色独立保留；逐槽核对绑定、补给范围、开启与拆除归还，不跨颜色共享库存。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
