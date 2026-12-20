# 物流与仓储：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [置物台（depot · 方块）](#object-block-create-depot)
- [工厂仪表（factory_gauge · 方块）](#object-block-create-factory-gauge)
- [灰色邮箱（gray_postbox · 方块）](#object-block-create-gray-postbox)
- [灰色桌布（gray_table_cloth · 方块）](#object-block-create-gray-table-cloth)
- [灰色工具箱（gray_toolbox · 方块）](#object-block-create-gray-toolbox)
- [绿色邮箱（green_postbox · 方块）](#object-block-create-green-postbox)
- [绿色桌布（green_table_cloth · 方块）](#object-block-create-green-table-cloth)
- [绿色工具箱（green_toolbox · 方块）](#object-block-create-green-toolbox)
- [物品舱口（item_hatch · 方块）](#object-block-create-item-hatch)
- [物品保险库（item_vault · 方块）](#object-block-create-item-vault)
- [淡蓝色邮箱（light_blue_postbox · 方块）](#object-block-create-light-blue-postbox)
- [淡蓝色桌布（light_blue_table_cloth · 方块）](#object-block-create-light-blue-table-cloth)
- [淡蓝色工具箱（light_blue_toolbox · 方块）](#object-block-create-light-blue-toolbox)
- [淡灰色邮箱（light_gray_postbox · 方块）](#object-block-create-light-gray-postbox)
- [淡灰色桌布（light_gray_table_cloth · 方块）](#object-block-create-light-gray-table-cloth)
- [淡灰色工具箱（light_gray_toolbox · 方块）](#object-block-create-light-gray-toolbox)
- [黄绿色邮箱（lime_postbox · 方块）](#object-block-create-lime-postbox)
- [黄绿色桌布（lime_table_cloth · 方块）](#object-block-create-lime-table-cloth)
- [黄绿色工具箱（lime_toolbox · 方块）](#object-block-create-lime-toolbox)
- [品红色邮箱（magenta_postbox · 方块）](#object-block-create-magenta-postbox)
- [品红色桌布（magenta_table_cloth · 方块）](#object-block-create-magenta-table-cloth)
- [品红色工具箱（magenta_toolbox · 方块）](#object-block-create-magenta-toolbox)
- [动力臂（mechanical_arm · 方块）](#object-block-create-mechanical-arm)
- [橙色邮箱（orange_postbox · 方块）](#object-block-create-orange-postbox)

<a id="object-block-create-depot"></a>
## 置物台（depot · 方块）

- 编号：`block:create:depot`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:depot` → `createbedrock:depot`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[depot.json](../../../src/generated/resources/data/create/.wiki/block_info/depot.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[DepotBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/depot/DepotBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/depot/block.json)、[depot.json](../../../src/generated/resources/assets/create/models/item/depot.json)。
- Java 状态：[depot.json](../../../src/generated/resources/assets/create/blockstates/depot.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:depot` / block：[depot.json](../../../bedrock/behavior_pack/blocks/depot.json)；几何引用 `geometry.createbedrock.depot`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[depot.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/depot.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-factory-gauge"></a>
## 工厂仪表（factory_gauge · 方块）

- 编号：`block:create:factory_gauge`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:factory_gauge` → `createbedrock:factory_gauge`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[factory_gauge.json](../../../src/generated/resources/data/create/.wiki/block_info/factory_gauge.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FactoryPanelBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/factoryBoard/FactoryPanelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/factory_gauge/block.json)、[factory_gauge.json](../../../src/generated/resources/assets/create/models/item/factory_gauge.json)、[item.json](../../../src/main/resources/assets/create/models/block/factory_gauge/item.json)。
- Java 状态：[factory_gauge.json](../../../src/generated/resources/assets/create/blockstates/factory_gauge.json)；48 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:factory_gauge` / block：[factory_gauge.json](../../../bedrock/behavior_pack/blocks/factory_gauge.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:signal`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[factory_gauge.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/factory_gauge.json)、[factory_gauge_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/factory_gauge_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-gray-postbox"></a>
## 灰色邮箱（gray_postbox · 方块）

- 编号：`block:create:gray_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_postbox` → `createbedrock:gray_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_postbox.json)。
- Java 模型入口：[gray_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/gray_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[gray_postbox_open.json](../../../src/generated/resources/assets/create/models/block/gray_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[gray_postbox.json](../../../src/generated/resources/assets/create/models/item/gray_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[gray_postbox.json](../../../src/generated/resources/assets/create/blockstates/gray_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_postbox` / block：[gray_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_postbox.json)；几何引用 `geometry.createbedrock.p7_1_gray_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gray_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/gray_postbox.json)、[gray_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/gray_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-gray-table-cloth"></a>
## 灰色桌布（gray_table_cloth · 方块）

- 编号：`block:create:gray_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_table_cloth` → `createbedrock:gray_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_table_cloth.json)。
- Java 模型入口：[gray_table_cloth.json](../../../src/generated/resources/assets/create/models/block/gray_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[gray_table_cloth.json](../../../src/generated/resources/assets/create/models/item/gray_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[gray_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/gray_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_table_cloth` / block：[gray_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_gray_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gray_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/gray_table_cloth.json)、[gray_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/gray_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-gray-toolbox"></a>
## 灰色工具箱（gray_toolbox · 方块）

- 编号：`block:create:gray_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_toolbox` → `createbedrock:gray_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_toolbox.json)。
- Java 模型入口：[gray_toolbox.json](../../../src/generated/resources/assets/create/models/block/gray_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[gray_toolbox.json](../../../src/generated/resources/assets/create/models/item/gray_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[gray_toolbox.json](../../../src/generated/resources/assets/create/blockstates/gray_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_toolbox` / block：[gray_toolbox.json](../../../bedrock/behavior_pack/blocks/gray_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-green-postbox"></a>
## 绿色邮箱（green_postbox · 方块）

- 编号：`block:create:green_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_postbox` → `createbedrock:green_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/green_postbox.json)。
- Java 模型入口：[green_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/green_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[green_postbox_open.json](../../../src/generated/resources/assets/create/models/block/green_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[green_postbox.json](../../../src/generated/resources/assets/create/models/item/green_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[green_postbox.json](../../../src/generated/resources/assets/create/blockstates/green_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_postbox` / block：[green_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_postbox.json)；几何引用 `geometry.createbedrock.p7_1_green_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[green_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/green_postbox.json)、[green_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/green_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-green-table-cloth"></a>
## 绿色桌布（green_table_cloth · 方块）

- 编号：`block:create:green_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_table_cloth` → `createbedrock:green_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/green_table_cloth.json)。
- Java 模型入口：[green_table_cloth.json](../../../src/generated/resources/assets/create/models/block/green_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[green_table_cloth.json](../../../src/generated/resources/assets/create/models/item/green_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[green_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/green_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_table_cloth` / block：[green_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_green_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[green_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/green_table_cloth.json)、[green_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/green_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-green-toolbox"></a>
## 绿色工具箱（green_toolbox · 方块）

- 编号：`block:create:green_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_toolbox` → `createbedrock:green_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/green_toolbox.json)。
- Java 模型入口：[green_toolbox.json](../../../src/generated/resources/assets/create/models/block/green_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[green_toolbox.json](../../../src/generated/resources/assets/create/models/item/green_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[green_toolbox.json](../../../src/generated/resources/assets/create/blockstates/green_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_toolbox` / block：[green_toolbox.json](../../../bedrock/behavior_pack/blocks/green_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-item-hatch"></a>
## 物品舱口（item_hatch · 方块）

- 编号：`block:create:item_hatch`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_hatch` → `createbedrock:item_hatch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[item_hatch.json](../../../src/generated/resources/data/create/.wiki/block_info/item_hatch.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ItemHatchBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/itemHatch/ItemHatchBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_closed.json](../../../src/main/resources/assets/create/models/block/item_hatch/block_closed.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/item_hatch/block_open.json)、[item_hatch.json](../../../src/generated/resources/assets/create/models/item/item_hatch.json)。
- Java 状态：[item_hatch.json](../../../src/generated/resources/assets/create/blockstates/item_hatch.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:item_hatch` / block：[item_hatch.json](../../../bedrock/behavior_pack/blocks/item_hatch.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_hatch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/item_hatch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-item-vault"></a>
## 物品保险库（item_vault · 方块）

- 编号：`block:create:item_vault`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_vault` → `createbedrock:item_vault`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[item_vault.json](../../../src/generated/resources/data/create/.wiki/block_info/item_vault.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ItemVaultBlock.java](../../../src/main/java/com/simibubi/create/content/logistics/vault/ItemVaultBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[item_vault.json](../../../src/main/resources/assets/create/models/block/item_vault.json)、[item_vault.json](../../../src/generated/resources/assets/create/models/item/item_vault.json)。
- Java 状态：[item_vault.json](../../../src/generated/resources/assets/create/blockstates/item_vault.json)；4 个 variants / 0 个 multipart 条件项；axis=x/z，large=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:item_vault` / block：[item_vault.json](../../../bedrock/behavior_pack/blocks/item_vault.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_vault.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/item_vault.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-blue-postbox"></a>
## 淡蓝色邮箱（light_blue_postbox · 方块）

- 编号：`block:create:light_blue_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_postbox` → `createbedrock:light_blue_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_postbox.json)。
- Java 模型入口：[light_blue_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/light_blue_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[light_blue_postbox_open.json](../../../src/generated/resources/assets/create/models/block/light_blue_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[light_blue_postbox.json](../../../src/generated/resources/assets/create/models/item/light_blue_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[light_blue_postbox.json](../../../src/generated/resources/assets/create/blockstates/light_blue_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_postbox` / block：[light_blue_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_postbox.json)；几何引用 `geometry.createbedrock.p7_1_light_blue_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_blue_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_blue_postbox.json)、[light_blue_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_blue_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-blue-table-cloth"></a>
## 淡蓝色桌布（light_blue_table_cloth · 方块）

- 编号：`block:create:light_blue_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_table_cloth` → `createbedrock:light_blue_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_table_cloth.json)。
- Java 模型入口：[light_blue_table_cloth.json](../../../src/generated/resources/assets/create/models/block/light_blue_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[light_blue_table_cloth.json](../../../src/generated/resources/assets/create/models/item/light_blue_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[light_blue_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/light_blue_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_table_cloth` / block：[light_blue_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_light_blue_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_blue_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_blue_table_cloth.json)、[light_blue_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_blue_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-blue-toolbox"></a>
## 淡蓝色工具箱（light_blue_toolbox · 方块）

- 编号：`block:create:light_blue_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_toolbox` → `createbedrock:light_blue_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_toolbox.json)。
- Java 模型入口：[light_blue_toolbox.json](../../../src/generated/resources/assets/create/models/block/light_blue_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[light_blue_toolbox.json](../../../src/generated/resources/assets/create/models/item/light_blue_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[light_blue_toolbox.json](../../../src/generated/resources/assets/create/blockstates/light_blue_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_toolbox` / block：[light_blue_toolbox.json](../../../bedrock/behavior_pack/blocks/light_blue_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-light-gray-postbox"></a>
## 淡灰色邮箱（light_gray_postbox · 方块）

- 编号：`block:create:light_gray_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_postbox` → `createbedrock:light_gray_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_postbox.json)。
- Java 模型入口：[light_gray_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/light_gray_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[light_gray_postbox_open.json](../../../src/generated/resources/assets/create/models/block/light_gray_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[light_gray_postbox.json](../../../src/generated/resources/assets/create/models/item/light_gray_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[light_gray_postbox.json](../../../src/generated/resources/assets/create/blockstates/light_gray_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_postbox` / block：[light_gray_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_postbox.json)；几何引用 `geometry.createbedrock.p7_1_light_gray_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_gray_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_gray_postbox.json)、[light_gray_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_gray_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-gray-table-cloth"></a>
## 淡灰色桌布（light_gray_table_cloth · 方块）

- 编号：`block:create:light_gray_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_table_cloth` → `createbedrock:light_gray_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_table_cloth.json)。
- Java 模型入口：[light_gray_table_cloth.json](../../../src/generated/resources/assets/create/models/block/light_gray_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[light_gray_table_cloth.json](../../../src/generated/resources/assets/create/models/item/light_gray_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[light_gray_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/light_gray_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_table_cloth` / block：[light_gray_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_light_gray_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_gray_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_gray_table_cloth.json)、[light_gray_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/light_gray_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-gray-toolbox"></a>
## 淡灰色工具箱（light_gray_toolbox · 方块）

- 编号：`block:create:light_gray_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_toolbox` → `createbedrock:light_gray_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_toolbox.json)。
- Java 模型入口：[light_gray_toolbox.json](../../../src/generated/resources/assets/create/models/block/light_gray_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[light_gray_toolbox.json](../../../src/generated/resources/assets/create/models/item/light_gray_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[light_gray_toolbox.json](../../../src/generated/resources/assets/create/blockstates/light_gray_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_toolbox` / block：[light_gray_toolbox.json](../../../bedrock/behavior_pack/blocks/light_gray_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-lime-postbox"></a>
## 黄绿色邮箱（lime_postbox · 方块）

- 编号：`block:create:lime_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_postbox` → `createbedrock:lime_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_postbox.json)。
- Java 模型入口：[lime_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/lime_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[lime_postbox_open.json](../../../src/generated/resources/assets/create/models/block/lime_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[lime_postbox.json](../../../src/generated/resources/assets/create/models/item/lime_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[lime_postbox.json](../../../src/generated/resources/assets/create/blockstates/lime_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_postbox` / block：[lime_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_postbox.json)；几何引用 `geometry.createbedrock.p7_1_lime_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[lime_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/lime_postbox.json)、[lime_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/lime_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-lime-table-cloth"></a>
## 黄绿色桌布（lime_table_cloth · 方块）

- 编号：`block:create:lime_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_table_cloth` → `createbedrock:lime_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_table_cloth.json)。
- Java 模型入口：[lime_table_cloth.json](../../../src/generated/resources/assets/create/models/block/lime_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[lime_table_cloth.json](../../../src/generated/resources/assets/create/models/item/lime_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[lime_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/lime_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_table_cloth` / block：[lime_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_lime_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[lime_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/lime_table_cloth.json)、[lime_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/lime_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-lime-toolbox"></a>
## 黄绿色工具箱（lime_toolbox · 方块）

- 编号：`block:create:lime_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_toolbox` → `createbedrock:lime_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_toolbox.json)。
- Java 模型入口：[lime_toolbox.json](../../../src/generated/resources/assets/create/models/block/lime_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[lime_toolbox.json](../../../src/generated/resources/assets/create/models/item/lime_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[lime_toolbox.json](../../../src/generated/resources/assets/create/blockstates/lime_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_toolbox` / block：[lime_toolbox.json](../../../bedrock/behavior_pack/blocks/lime_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-magenta-postbox"></a>
## 品红色邮箱（magenta_postbox · 方块）

- 编号：`block:create:magenta_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_postbox` → `createbedrock:magenta_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_postbox.json)。
- Java 模型入口：[magenta_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/magenta_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[magenta_postbox_open.json](../../../src/generated/resources/assets/create/models/block/magenta_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[magenta_postbox.json](../../../src/generated/resources/assets/create/models/item/magenta_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[magenta_postbox.json](../../../src/generated/resources/assets/create/blockstates/magenta_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_postbox` / block：[magenta_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_postbox.json)；几何引用 `geometry.createbedrock.p7_1_magenta_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[magenta_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/magenta_postbox.json)、[magenta_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/magenta_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-magenta-table-cloth"></a>
## 品红色桌布（magenta_table_cloth · 方块）

- 编号：`block:create:magenta_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_table_cloth` → `createbedrock:magenta_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_table_cloth.json)。
- Java 模型入口：[magenta_table_cloth.json](../../../src/generated/resources/assets/create/models/block/magenta_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[magenta_table_cloth.json](../../../src/generated/resources/assets/create/models/item/magenta_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[magenta_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/magenta_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_table_cloth` / block：[magenta_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_magenta_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[magenta_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/magenta_table_cloth.json)、[magenta_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/magenta_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-magenta-toolbox"></a>
## 品红色工具箱（magenta_toolbox · 方块）

- 编号：`block:create:magenta_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_toolbox` → `createbedrock:magenta_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_toolbox.json)。
- Java 模型入口：[magenta_toolbox.json](../../../src/generated/resources/assets/create/models/block/magenta_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[magenta_toolbox.json](../../../src/generated/resources/assets/create/models/item/magenta_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[magenta_toolbox.json](../../../src/generated/resources/assets/create/blockstates/magenta_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_toolbox` / block：[magenta_toolbox.json](../../../bedrock/behavior_pack/blocks/magenta_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-mechanical-arm"></a>
## 动力臂（mechanical_arm · 方块）

- 编号：`block:create:mechanical_arm`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_arm` → `createbedrock:mechanical_arm`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_arm.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_arm.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ArmBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/mechanicalArm/ArmBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_arm/block.json)、[mechanical_arm.json](../../../src/generated/resources/assets/create/models/item/mechanical_arm.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_arm/item.json)。
- Java 状态：[mechanical_arm.json](../../../src/generated/resources/assets/create/blockstates/mechanical_arm.json)；2 个 variants / 0 个 multipart 条件项；ceiling=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_arm` / block：[mechanical_arm.json](../../../bedrock/behavior_pack/blocks/mechanical_arm.json)；几何引用 `geometry.createbedrock.mechanical_arm`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_arm.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_arm.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 肩/肘/夹具 pivot 做完整关节链，物品跟随夹具而非独立插值漂移。
3. 行为：核对选取输入/输出、分配模式、抓取/放下时刻与目标失效；路径动画不能先于库存提交。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-orange-postbox"></a>
## 橙色邮箱（orange_postbox · 方块）

- 编号：`block:create:orange_postbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_postbox` → `createbedrock:orange_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_postbox.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_postbox.json)。
- Java 模型入口：[orange_postbox_closed.json](../../../src/generated/resources/assets/create/models/block/orange_postbox_closed.json)、[block_closed.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_closed.json)、[orange_postbox_open.json](../../../src/generated/resources/assets/create/models/block/orange_postbox_open.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/package_postbox/block_open.json)、[orange_postbox.json](../../../src/generated/resources/assets/create/models/item/orange_postbox.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[orange_postbox.json](../../../src/generated/resources/assets/create/blockstates/orange_postbox.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_postbox` / block：[orange_postbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_postbox.json)；几何引用 `geometry.createbedrock.p7_1_orange_postbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[orange_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/orange_postbox.json)、[orange_postbox_from_other_postbox.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/orange_postbox_from_other_postbox.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
