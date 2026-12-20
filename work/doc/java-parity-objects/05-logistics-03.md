# 物流与仓储：逐对象改造方案 3

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [橙色桌布（orange_table_cloth · 方块）](#object-block-create-orange-table-cloth)
- [橙色工具箱（orange_toolbox · 方块）](#object-block-create-orange-toolbox)
- [货物蛙港（package_frogport · 方块）](#object-block-create-package-frogport)
- [打包机（packager · 方块）](#object-block-create-packager)
- [粉红色邮箱（pink_postbox · 方块）](#object-block-create-pink-postbox)
- [粉红色桌布（pink_table_cloth · 方块）](#object-block-create-pink-table-cloth)
- [粉红色工具箱（pink_toolbox · 方块）](#object-block-create-pink-toolbox)
- [移动式存储接口（portable_storage_interface · 方块）](#object-block-create-portable-storage-interface)
- [紫色邮箱（purple_postbox · 方块）](#object-block-create-purple-postbox)
- [紫色桌布（purple_table_cloth · 方块）](#object-block-create-purple-table-cloth)
- [紫色工具箱（purple_toolbox · 方块）](#object-block-create-purple-toolbox)
- [红色邮箱（red_postbox · 方块）](#object-block-create-red-postbox)
- [红色桌布（red_table_cloth · 方块）](#object-block-create-red-table-cloth)
- [红色工具箱（red_toolbox · 方块）](#object-block-create-red-toolbox)
- [红石请求器（redstone_requester · 方块）](#object-block-create-redstone-requester)
- [理包机（repackager · 方块）](#object-block-create-repackager)
- [智能溜槽（smart_chute · 方块）](#object-block-create-smart-chute)
- [仓储链接站（stock_link · 方块）](#object-block-create-stock-link)
- [仓储发报机（stock_ticker · 方块）](#object-block-create-stock-ticker)
- [弹射置物台（weighted_ejector · 方块）](#object-block-create-weighted-ejector)
- [白色邮箱（white_postbox · 方块）](#object-block-create-white-postbox)
- [白色桌布（white_table_cloth · 方块）](#object-block-create-white-table-cloth)
- [白色工具箱（white_toolbox · 方块）](#object-block-create-white-toolbox)
- [黄色邮箱（yellow_postbox · 方块）](#object-block-create-yellow-postbox)

<a id="object-block-create-orange-table-cloth"></a>
## 橙色桌布（orange_table_cloth · 方块）

- 编号：`block:create:orange_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_table_cloth` → `createbedrock:orange_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_table_cloth.json)。
- Java 模型入口：[orange_table_cloth.json](../../../src/generated/resources/assets/create/models/block/orange_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[orange_table_cloth.json](../../../src/generated/resources/assets/create/models/item/orange_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[orange_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/orange_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_table_cloth` / block：[orange_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_orange_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[orange_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/orange_table_cloth.json)、[orange_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/orange_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-orange-toolbox"></a>
## 橙色工具箱（orange_toolbox · 方块）

- 编号：`block:create:orange_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_toolbox` → `createbedrock:orange_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_toolbox.json)。
- Java 模型入口：[orange_toolbox.json](../../../src/generated/resources/assets/create/models/block/orange_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[orange_toolbox.json](../../../src/generated/resources/assets/create/models/item/orange_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[orange_toolbox.json](../../../src/generated/resources/assets/create/blockstates/orange_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_toolbox` / block：[orange_toolbox.json](../../../bedrock/behavior_pack/blocks/orange_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-package-frogport"></a>
## 货物蛙港（package_frogport · 方块）

- 编号：`block:create:package_frogport`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:package_frogport` → `createbedrock:package_frogport`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[package_frogport.json](../../../src/generated/resources/data/create/.wiki/block_info/package_frogport.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FrogportBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/packagePort/frogport/FrogportBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/package_frogport/block.json)、[package_frogport.json](../../../src/generated/resources/assets/create/models/item/package_frogport.json)、[item.json](../../../src/main/resources/assets/create/models/block/package_frogport/item.json)。
- Java 状态：[package_frogport.json](../../../src/generated/resources/assets/create/blockstates/package_frogport.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:package_frogport` / block：[package_frogport.json](../../../bedrock/behavior_pack/blocks/package_frogport.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[package_frogport.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/package_frogport.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-packager"></a>
## 打包机（packager · 方块）

- 编号：`block:create:packager`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:packager` → `createbedrock:packager`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[packager.json](../../../src/generated/resources/data/create/.wiki/block_info/packager.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PackagerBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/packager/PackagerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_vertical.json](../../../src/main/resources/assets/create/models/block/packager/block_vertical.json)、[block_vertical_powered.json](../../../src/main/resources/assets/create/models/block/packager/block_vertical_powered.json)、[block_vertical_linked.json](../../../src/main/resources/assets/create/models/block/packager/block_vertical_linked.json)、[block.json](../../../src/main/resources/assets/create/models/block/packager/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/packager/block_powered.json)；共 8 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[packager.json](../../../src/generated/resources/assets/create/blockstates/packager.json)；24 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，linked=false/true，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:packager` / block：[packager.json](../../../bedrock/behavior_pack/blocks/packager.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[packager.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/packager.json)、[packager_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/packager_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复机壳、开口和打包/拆包动作；物品变化由真实库存驱动。
3. 行为：核对打包内容、地址、请求合并、输出与退回；堵塞或重进不能重复生成包裹。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pink-postbox"></a>
## 粉红色邮箱（pink_postbox · 方块）

- 编号：`block:create:pink_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_postbox` → `createbedrock:pink_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_postbox.json)。
- Java 模型入口：[pink_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/pink_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[pink_postbox_open.json](../../../src/generated/resources/assets/create/models/block/pink_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[pink_postbox.json](../../../src/generated/resources/assets/create/models/item/pink_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[pink_postbox.json](../../../src/generated/resources/assets/create/blockstates/pink_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_postbox` / block：[pink_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_postbox.json)；几何引用 `geometry.createbedrock.p7_1_pink_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pink_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pink_postbox.json)、[pink_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pink_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-pink-table-cloth"></a>
## 粉红色桌布（pink_table_cloth · 方块）

- 编号：`block:create:pink_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_table_cloth` → `createbedrock:pink_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_table_cloth.json)。
- Java 模型入口：[pink_table_cloth.json](../../../src/generated/resources/assets/create/models/block/pink_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[pink_table_cloth.json](../../../src/generated/resources/assets/create/models/item/pink_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[pink_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/pink_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_table_cloth` / block：[pink_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_pink_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pink_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pink_table_cloth.json)、[pink_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pink_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-pink-toolbox"></a>
## 粉红色工具箱（pink_toolbox · 方块）

- 编号：`block:create:pink_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_toolbox` → `createbedrock:pink_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_toolbox.json)。
- Java 模型入口：[pink_toolbox.json](../../../src/generated/resources/assets/create/models/block/pink_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[pink_toolbox.json](../../../src/generated/resources/assets/create/models/item/pink_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[pink_toolbox.json](../../../src/generated/resources/assets/create/blockstates/pink_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_toolbox` / block：[pink_toolbox.json](../../../bedrock/behavior_pack/blocks/pink_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-portable-storage-interface"></a>
## 移动式存储接口（portable_storage_interface · 方块）

- 编号：`block:create:portable_storage_interface`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:portable_storage_interface` → `createbedrock:portable_storage_interface`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[portable_storage_interface.json](../../../src/generated/resources/data/create/.wiki/block_info/portable_storage_interface.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/portable_storage_interface/block.json)、[portable_storage_interface.json](../../../src/generated/resources/assets/create/models/item/portable_storage_interface.json)、[item.json](../../../src/main/resources/assets/create/models/block/portable_storage_interface/item.json)。
- Java 状态：[portable_storage_interface.json](../../../src/generated/resources/assets/create/blockstates/portable_storage_interface.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:portable_storage_interface` / block：[portable_storage_interface.json](../../../bedrock/behavior_pack/blocks/portable_storage_interface.json)；几何引用 `geometry.createbedrock.portable_storage_interface`；状态字段 `createbedrock:connected`、`minecraft:facing_direction`；permutation 6。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[portable_storage_interface.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/portable_storage_interface.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-purple-postbox"></a>
## 紫色邮箱（purple_postbox · 方块）

- 编号：`block:create:purple_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_postbox` → `createbedrock:purple_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_postbox.json)。
- Java 模型入口：[purple_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/purple_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[purple_postbox_open.json](../../../src/generated/resources/assets/create/models/block/purple_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[purple_postbox.json](../../../src/generated/resources/assets/create/models/item/purple_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[purple_postbox.json](../../../src/generated/resources/assets/create/blockstates/purple_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_postbox` / block：[purple_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_postbox.json)；几何引用 `geometry.createbedrock.p7_1_purple_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[purple_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/purple_postbox.json)、[purple_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/purple_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-purple-table-cloth"></a>
## 紫色桌布（purple_table_cloth · 方块）

- 编号：`block:create:purple_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_table_cloth` → `createbedrock:purple_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_table_cloth.json)。
- Java 模型入口：[purple_table_cloth.json](../../../src/generated/resources/assets/create/models/block/purple_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[purple_table_cloth.json](../../../src/generated/resources/assets/create/models/item/purple_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[purple_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/purple_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_table_cloth` / block：[purple_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_purple_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[purple_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/purple_table_cloth.json)、[purple_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/purple_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-purple-toolbox"></a>
## 紫色工具箱（purple_toolbox · 方块）

- 编号：`block:create:purple_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_toolbox` → `createbedrock:purple_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_toolbox.json)。
- Java 模型入口：[purple_toolbox.json](../../../src/generated/resources/assets/create/models/block/purple_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[purple_toolbox.json](../../../src/generated/resources/assets/create/models/item/purple_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[purple_toolbox.json](../../../src/generated/resources/assets/create/blockstates/purple_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_toolbox` / block：[purple_toolbox.json](../../../bedrock/behavior_pack/blocks/purple_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-red-postbox"></a>
## 红色邮箱（red_postbox · 方块）

- 编号：`block:create:red_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_postbox` → `createbedrock:red_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/red_postbox.json)。
- Java 模型入口：[red_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/red_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[red_postbox_open.json](../../../src/generated/resources/assets/create/models/block/red_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[red_postbox.json](../../../src/generated/resources/assets/create/models/item/red_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[red_postbox.json](../../../src/generated/resources/assets/create/blockstates/red_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_postbox` / block：[red_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_postbox.json)；几何引用 `geometry.createbedrock.p7_1_red_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[red_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/red_postbox.json)、[red_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/red_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-red-table-cloth"></a>
## 红色桌布（red_table_cloth · 方块）

- 编号：`block:create:red_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_table_cloth` → `createbedrock:red_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/red_table_cloth.json)。
- Java 模型入口：[red_table_cloth.json](../../../src/generated/resources/assets/create/models/block/red_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[red_table_cloth.json](../../../src/generated/resources/assets/create/models/item/red_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[red_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/red_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_table_cloth` / block：[red_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_red_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[red_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/red_table_cloth.json)、[red_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/red_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-red-toolbox"></a>
## 红色工具箱（red_toolbox · 方块）

- 编号：`block:create:red_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_toolbox` → `createbedrock:red_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/red_toolbox.json)。
- Java 模型入口：[red_toolbox.json](../../../src/generated/resources/assets/create/models/block/red_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[red_toolbox.json](../../../src/generated/resources/assets/create/models/item/red_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[red_toolbox.json](../../../src/generated/resources/assets/create/blockstates/red_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_toolbox` / block：[red_toolbox.json](../../../bedrock/behavior_pack/blocks/red_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-redstone-requester"></a>
## 红石请求器（redstone_requester · 方块）

- 编号：`block:create:redstone_requester`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:redstone_requester` → `createbedrock:redstone_requester`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[redstone_requester.json](../../../src/generated/resources/data/create/.wiki/block_info/redstone_requester.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RedstoneRequesterBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/redstoneRequester/RedstoneRequesterBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/redstone_requester/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/redstone_requester/block_powered.json)、[redstone_requester.json](../../../src/generated/resources/assets/create/models/item/redstone_requester.json)。
- Java 状态：[redstone_requester.json](../../../src/generated/resources/assets/create/blockstates/redstone_requester.json)；4 个 variants / 0 个 multipart 条件项；axis=x/z，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:redstone_requester` / block：[redstone_requester.json](../../../bedrock/behavior_pack/blocks/redstone_requester.json)；几何引用 `geometry.createbedrock.redstone_requester`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[redstone_requester.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_requester.json)、[redstone_requester_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_requester_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-repackager"></a>
## 理包机（repackager · 方块）

- 编号：`block:create:repackager`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:repackager` → `createbedrock:repackager`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[repackager.json](../../../src/generated/resources/data/create/.wiki/block_info/repackager.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RepackagerBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/packager/repackager/RepackagerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_vertical.json](../../../src/main/resources/assets/create/models/block/repackager/block_vertical.json)、[block_vertical_powered.json](../../../src/main/resources/assets/create/models/block/repackager/block_vertical_powered.json)、[block.json](../../../src/main/resources/assets/create/models/block/repackager/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/repackager/block_powered.json)、[repackager.json](../../../src/generated/resources/assets/create/models/item/repackager.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[repackager.json](../../../src/generated/resources/assets/create/blockstates/repackager.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:repackager` / block：[repackager.json](../../../bedrock/behavior_pack/blocks/repackager.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[repackager_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/repackager_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-smart-chute"></a>
## 智能溜槽（smart_chute · 方块）

- 编号：`block:create:smart_chute`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:smart_chute` → `createbedrock:smart_chute`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[smart_chute.json](../../../src/generated/resources/data/create/.wiki/block_info/smart_chute.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SmartChuteBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/chute/SmartChuteBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/smart_chute/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/smart_chute/block_powered.json)、[smart_chute.json](../../../src/generated/resources/assets/create/models/item/smart_chute.json)。
- Java 状态：[smart_chute.json](../../../src/generated/resources/assets/create/blockstates/smart_chute.json)；2 个 variants / 0 个 multipart 条件项；powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:smart_chute` / block：[smart_chute.json](../../../bedrock/behavior_pack/blocks/smart_chute.json)；几何引用 `geometry.createbedrock.chute`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[smart_chute.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/smart_chute.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-stock-link"></a>
## 仓储链接站（stock_link · 方块）

- 编号：`block:create:stock_link`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stock_link` → `createbedrock:stock_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[stock_link.json](../../../src/generated/resources/data/create/.wiki/block_info/stock_link.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PackagerLinkBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/packagerLink/PackagerLinkBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_vertical.json](../../../src/main/resources/assets/create/models/block/stock_link/block_vertical.json)、[block_vertical_powered.json](../../../src/main/resources/assets/create/models/block/stock_link/block_vertical_powered.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/stock_link/block_horizontal.json)、[block_horizontal_powered.json](../../../src/main/resources/assets/create/models/block/stock_link/block_horizontal_powered.json)、[stock_link.json](../../../src/generated/resources/assets/create/models/item/stock_link.json)。
- Java 状态：[stock_link.json](../../../src/generated/resources/assets/create/blockstates/stock_link.json)；48 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:stock_link` / block：[stock_link.json](../../../bedrock/behavior_pack/blocks/stock_link.json)；几何引用 `geometry.createbedrock.redstone_stock_link`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stock_link.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_link.json)、[stock_link_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_link_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-stock-ticker"></a>
## 仓储发报机（stock_ticker · 方块）

- 编号：`block:create:stock_ticker`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stock_ticker` → `createbedrock:stock_ticker`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[stock_ticker.json](../../../src/generated/resources/data/create/.wiki/block_info/stock_ticker.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[StockTickerBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/stockTicker/StockTickerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[stock_ticker.json](../../../src/main/resources/assets/create/models/block/stock_ticker.json)、[stock_ticker.json](../../../src/generated/resources/assets/create/models/item/stock_ticker.json)。
- Java 状态：[stock_ticker.json](../../../src/generated/resources/assets/create/blockstates/stock_ticker.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:stock_ticker` / block：[stock_ticker.json](../../../bedrock/behavior_pack/blocks/stock_ticker.json)；几何引用 `geometry.createbedrock.stock_ticker`；状态字段 `createbedrock:request_status`、`minecraft:facing_direction`；permutation 8。 构建快照：5 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[stock-ticker.js](../../../bedrock/behavior_pack/scripts/materials/stock-ticker.js)、[table-cloth-runtime.js](../../../bedrock/behavior_pack/scripts/materials/table-cloth-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stock_ticker.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_ticker.json)、[stock_ticker_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_ticker_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复可见终端和包裹/请求提示，文字大小及命中区对应布局。
3. 行为：区分查看库存与发出请求，验证绑定网络、配方请求、权限和重复提交。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-weighted-ejector"></a>
## 弹射置物台（weighted_ejector · 方块）

- 编号：`block:create:weighted_ejector`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weighted_ejector` → `createbedrock:weighted_ejector`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weighted_ejector.json](../../../src/generated/resources/data/create/.wiki/block_info/weighted_ejector.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[EjectorBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/depot/EjectorBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/weighted_ejector/block.json)、[weighted_ejector.json](../../../src/generated/resources/assets/create/models/item/weighted_ejector.json)、[item.json](../../../src/main/resources/assets/create/models/block/weighted_ejector/item.json)。
- Java 状态：[weighted_ejector.json](../../../src/generated/resources/assets/create/blockstates/weighted_ejector.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weighted_ejector` / block：[weighted_ejector.json](../../../bedrock/behavior_pack/blocks/weighted_ejector.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weighted_ejector.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/weighted_ejector.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-white-postbox"></a>
## 白色邮箱（white_postbox · 方块）

- 编号：`block:create:white_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_postbox` → `createbedrock:white_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/white_postbox.json)。
- Java 模型入口：[white_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/white_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[white_postbox_open.json](../../../src/generated/resources/assets/create/models/block/white_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[white_postbox.json](../../../src/generated/resources/assets/create/models/item/white_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[white_postbox.json](../../../src/generated/resources/assets/create/blockstates/white_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_postbox` / block：[white_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_postbox.json)；几何引用 `geometry.createbedrock.p7_1_white_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[white_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/white_postbox.json)、[white_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/white_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-white-table-cloth"></a>
## 白色桌布（white_table_cloth · 方块）

- 编号：`block:create:white_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_table_cloth` → `createbedrock:white_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/white_table_cloth.json)。
- Java 模型入口：[white_table_cloth.json](../../../src/generated/resources/assets/create/models/block/white_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[white_table_cloth.json](../../../src/generated/resources/assets/create/models/item/white_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[white_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/white_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_table_cloth` / block：[white_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_white_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[white_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/white_table_cloth.json)、[white_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/white_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-white-toolbox"></a>
## 白色工具箱（white_toolbox · 方块）

- 编号：`block:create:white_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_toolbox` → `createbedrock:white_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/white_toolbox.json)。
- Java 模型入口：[white_toolbox.json](../../../src/generated/resources/assets/create/models/block/white_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[white_toolbox.json](../../../src/generated/resources/assets/create/models/item/white_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[white_toolbox.json](../../../src/generated/resources/assets/create/blockstates/white_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_toolbox` / block：[white_toolbox.json](../../../bedrock/behavior_pack/blocks/white_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-yellow-postbox"></a>
## 黄色邮箱（yellow_postbox · 方块）

- 编号：`block:create:yellow_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_postbox` → `createbedrock:yellow_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_postbox.json)。
- Java 模型入口：[yellow_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/yellow_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[yellow_postbox_open.json](../../../src/generated/resources/assets/create/models/block/yellow_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[yellow_postbox.json](../../../src/generated/resources/assets/create/models/item/yellow_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[yellow_postbox.json](../../../src/generated/resources/assets/create/blockstates/yellow_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_postbox` / block：[yellow_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_postbox.json)；几何引用 `geometry.createbedrock.p7_1_yellow_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[yellow_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/yellow_postbox.json)、[yellow_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/yellow_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
