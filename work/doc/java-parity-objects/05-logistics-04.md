# 物流与仓储：逐对象改造方案 4

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [黄色桌布（yellow_table_cloth · 方块）](#object-block-create-yellow-table-cloth)
- [黄色工具箱（yellow_toolbox · 方块）](#object-block-create-yellow-toolbox)
- [属性过滤器（attribute_filter · 物品）](#object-item-create-attribute-filter)
- [Cardboard Package 10x12（cardboard_package_10x12 · 物品）](#object-item-create-cardboard-package-10x12)
- [Cardboard Package 10x8（cardboard_package_10x8 · 物品）](#object-item-create-cardboard-package-10x8)
- [Cardboard Package 12x10（cardboard_package_12x10 · 物品）](#object-item-create-cardboard-package-12x10)
- [Cardboard Package 12x12（cardboard_package_12x12 · 物品）](#object-item-create-cardboard-package-12x12)
- [列表过滤器（filter · 物品）](#object-item-create-filter)
- [包裹过滤器（package_filter · 物品）](#object-item-create-package-filter)
- [Rare Creeper Package（rare_creeper_package · 物品）](#object-item-create-rare-creeper-package)
- [Rare Darcy Package（rare_darcy_package · 物品）](#object-item-create-rare-darcy-package)
- [Rare Evan Package（rare_evan_package · 物品）](#object-item-create-rare-evan-package)
- [Rare Jinx Package（rare_jinx_package · 物品）](#object-item-create-rare-jinx-package)
- [Rare Kryppers Package（rare_kryppers_package · 物品）](#object-item-create-rare-kryppers-package)
- [Rare Simi Package（rare_simi_package · 物品）](#object-item-create-rare-simi-package)
- [Rare Starlotte Package（rare_starlotte_package · 物品）](#object-item-create-rare-starlotte-package)
- [Rare Thunder Package（rare_thunder_package · 物品）](#object-item-create-rare-thunder-package)
- [Rare Up Package（rare_up_package · 物品）](#object-item-create-rare-up-package)
- [Rare Vector Package（rare_vector_package · 物品）](#object-item-create-rare-vector-package)
- [采购清单（shopping_list · 物品）](#object-item-create-shopping-list)

<a id="object-block-create-yellow-table-cloth"></a>
## 黄色桌布（yellow_table_cloth · 方块）

- 编号：`block:create:yellow_table_cloth`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_table_cloth` → `createbedrock:yellow_table_cloth`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_table_cloth.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_table_cloth.json)。
- Java 模型入口：[yellow_table_cloth.json](../../../src/generated/resources/assets/create/models/block/yellow_table_cloth.json)、[block.json](../../../src/main/resources/assets/create/models/block/table_cloth/block.json)、[yellow_table_cloth.json](../../../src/generated/resources/assets/create/models/item/yellow_table_cloth.json)、[item.json](../../../src/main/resources/assets/create/models/block/table_cloth/item.json)。
- Java 状态：[yellow_table_cloth.json](../../../src/generated/resources/assets/create/blockstates/yellow_table_cloth.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_table_cloth` / block：[yellow_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_yellow_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[yellow_table_cloth.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/yellow_table_cloth.json)、[yellow_table_cloth_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/yellow_table_cloth_clear.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-yellow-toolbox"></a>
## 黄色工具箱（yellow_toolbox · 方块）

- 编号：`block:create:yellow_toolbox`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_toolbox` → `createbedrock:yellow_toolbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_toolbox.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_toolbox.json)。
- Java 模型入口：[yellow_toolbox.json](../../../src/generated/resources/assets/create/models/block/yellow_toolbox.json)、[block.json](../../../src/main/resources/assets/create/models/block/toolbox/block.json)、[yellow_toolbox.json](../../../src/generated/resources/assets/create/models/item/yellow_toolbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/toolbox/item.json)。
- Java 状态：[yellow_toolbox.json](../../../src/generated/resources/assets/create/blockstates/yellow_toolbox.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_toolbox` / block：[yellow_toolbox.json](../../../bedrock/behavior_pack/blocks/yellow_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-item-create-attribute-filter"></a>
## 属性过滤器（attribute_filter · 物品）

- 编号：`item:create:attribute_filter`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:attribute_filter` → `createbedrock:attribute_filter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[attribute_filter.json](../../../src/generated/resources/assets/create/models/item/attribute_filter.json)。
- 当前 Bedrock：`createbedrock:attribute_filter` / item：[attribute_filter.json](../../../bedrock/behavior_pack/items/attribute_filter.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[attribute_filter_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/attribute_filter_clear.json)、[attribute_filter.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/attribute_filter.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：沿用自身物品视觉，显示属性组合而不是普通物品槽替代。
3. 行为：逐项确认支持属性及 AND/OR/取反规则；不支持的条件应提示，不能默认为匹配。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-package-10x12"></a>
## Cardboard Package 10x12（cardboard_package_10x12 · 物品）

- 编号：`item:create:cardboard_package_10x12`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_package_10x12` → `createbedrock:cardboard_package_10x12`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[cardboard_package_10x12.json](../../../src/generated/resources/assets/create/models/item/cardboard_package_10x12.json)、[cardboard_10x12.json](../../../src/main/resources/assets/create/models/item/package/cardboard_10x12.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:cardboard_package_10x12` / item：[cardboard_package_10x12.json](../../../bedrock/behavior_pack/items/generated/p7_1/cardboard_package_10x12.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-cardboard-package-10x8"></a>
## Cardboard Package 10x8（cardboard_package_10x8 · 物品）

- 编号：`item:create:cardboard_package_10x8`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_package_10x8` → `createbedrock:cardboard_package_10x8`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[cardboard_package_10x8.json](../../../src/generated/resources/assets/create/models/item/cardboard_package_10x8.json)、[cardboard_10x8.json](../../../src/main/resources/assets/create/models/item/package/cardboard_10x8.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:cardboard_package_10x8` / item：[cardboard_package_10x8.json](../../../bedrock/behavior_pack/items/generated/p7_1/cardboard_package_10x8.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-cardboard-package-12x10"></a>
## Cardboard Package 12x10（cardboard_package_12x10 · 物品）

- 编号：`item:create:cardboard_package_12x10`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_package_12x10` → `createbedrock:cardboard_package_12x10`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[cardboard_package_12x10.json](../../../src/generated/resources/assets/create/models/item/cardboard_package_12x10.json)、[cardboard_12x10.json](../../../src/main/resources/assets/create/models/item/package/cardboard_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:cardboard_package_12x10` / item：[cardboard_package_12x10.json](../../../bedrock/behavior_pack/items/generated/p7_1/cardboard_package_12x10.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-cardboard-package-12x12"></a>
## Cardboard Package 12x12（cardboard_package_12x12 · 物品）

- 编号：`item:create:cardboard_package_12x12`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_package_12x12` → `createbedrock:cardboard_package_12x12`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[cardboard_package_12x12.json](../../../src/generated/resources/assets/create/models/item/cardboard_package_12x12.json)、[cardboard_12x12.json](../../../src/main/resources/assets/create/models/item/package/cardboard_12x12.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:cardboard_package_12x12` / item：[cardboard_package_12x12.json](../../../bedrock/behavior_pack/items/generated/p7_1/cardboard_package_12x12.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-filter"></a>
## 列表过滤器（filter · 物品）

- 编号：`item:create:filter`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:filter` → `createbedrock:filter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[filter.json](../../../src/generated/resources/assets/create/models/item/filter.json)。
- 当前 Bedrock：`createbedrock:filter` / item：[filter.json](../../../bedrock/behavior_pack/items/filter.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[filter_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/filter_clear.json)、[filter.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/filter.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：保持物品模型并对齐槽位、白/黑名单与数量反馈。
3. 行为：核对精确物品/组件匹配、嵌套规则及保存，过滤失败不得吞物。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-package-filter"></a>
## 包裹过滤器（package_filter · 物品）

- 编号：`item:create:package_filter`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:package_filter` → `createbedrock:package_filter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[package_filter.json](../../../src/generated/resources/assets/create/models/item/package_filter.json)。
- 当前 Bedrock：`createbedrock:package_filter` / item：[package_filter.json](../../../bedrock/behavior_pack/items/package_filter.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[package_filter_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/package_filter_clear.json)、[package_filter.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/package_filter.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-rare-creeper-package"></a>
## Rare Creeper Package（rare_creeper_package · 物品）

- 编号：`item:create:rare_creeper_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_creeper_package` → `createbedrock:rare_creeper_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_creeper_package.json](../../../src/generated/resources/assets/create/models/item/rare_creeper_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_creeper_package` / item：[rare_creeper_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_creeper_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-darcy-package"></a>
## Rare Darcy Package（rare_darcy_package · 物品）

- 编号：`item:create:rare_darcy_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_darcy_package` → `createbedrock:rare_darcy_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_darcy_package.json](../../../src/generated/resources/assets/create/models/item/rare_darcy_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_darcy_package` / item：[rare_darcy_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_darcy_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-evan-package"></a>
## Rare Evan Package（rare_evan_package · 物品）

- 编号：`item:create:rare_evan_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_evan_package` → `createbedrock:rare_evan_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_evan_package.json](../../../src/generated/resources/assets/create/models/item/rare_evan_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_evan_package` / item：[rare_evan_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_evan_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-jinx-package"></a>
## Rare Jinx Package（rare_jinx_package · 物品）

- 编号：`item:create:rare_jinx_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_jinx_package` → `createbedrock:rare_jinx_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_jinx_package.json](../../../src/generated/resources/assets/create/models/item/rare_jinx_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_jinx_package` / item：[rare_jinx_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_jinx_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-kryppers-package"></a>
## Rare Kryppers Package（rare_kryppers_package · 物品）

- 编号：`item:create:rare_kryppers_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_kryppers_package` → `createbedrock:rare_kryppers_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_kryppers_package.json](../../../src/generated/resources/assets/create/models/item/rare_kryppers_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_kryppers_package` / item：[rare_kryppers_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_kryppers_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-simi-package"></a>
## Rare Simi Package（rare_simi_package · 物品）

- 编号：`item:create:rare_simi_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_simi_package` → `createbedrock:rare_simi_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_simi_package.json](../../../src/generated/resources/assets/create/models/item/rare_simi_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_simi_package` / item：[rare_simi_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_simi_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-starlotte-package"></a>
## Rare Starlotte Package（rare_starlotte_package · 物品）

- 编号：`item:create:rare_starlotte_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_starlotte_package` → `createbedrock:rare_starlotte_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_starlotte_package.json](../../../src/generated/resources/assets/create/models/item/rare_starlotte_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_starlotte_package` / item：[rare_starlotte_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_starlotte_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-thunder-package"></a>
## Rare Thunder Package（rare_thunder_package · 物品）

- 编号：`item:create:rare_thunder_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_thunder_package` → `createbedrock:rare_thunder_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_thunder_package.json](../../../src/generated/resources/assets/create/models/item/rare_thunder_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_thunder_package` / item：[rare_thunder_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_thunder_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-up-package"></a>
## Rare Up Package（rare_up_package · 物品）

- 编号：`item:create:rare_up_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_up_package` → `createbedrock:rare_up_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_up_package.json](../../../src/generated/resources/assets/create/models/item/rare_up_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_up_package` / item：[rare_up_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_up_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rare-vector-package"></a>
## Rare Vector Package（rare_vector_package · 物品）

- 编号：`item:create:rare_vector_package`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rare_vector_package` → `createbedrock:rare_vector_package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[PackageStyles.java](../../../src/main/java/com/simibubi/create/content/logistics/box/PackageStyles.java)。
- Java 模型入口：[rare_vector_package.json](../../../src/generated/resources/assets/create/models/item/rare_vector_package.json)、[custom_12x10.json](../../../src/main/resources/assets/create/models/item/package/custom_12x10.json)、[package_transforms.json](../../../src/main/resources/assets/create/models/item/package_transforms.json)。
- 当前 Bedrock：`createbedrock:rare_vector_package` / item：[rare_vector_package.json](../../../bedrock/behavior_pack/items/generated/p7_1/rare_vector_package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-styles.js](../../../bedrock/behavior_pack/scripts/logistics/package-styles.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-shopping-list"></a>
## 采购清单（shopping_list · 物品）

- 编号：`item:create:shopping_list`；阶段/优先级：D / P1；总账：JP-023 至 JP-025。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:shopping_list` → `createbedrock:shopping_list`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ShoppingListItem.java](../../../src/main/java/com/simibubi/create/content/logistics/tableCloth/ShoppingListItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[shopping_list.json](../../../src/generated/resources/assets/create/models/item/shopping_list.json)。
- 当前 Bedrock：`createbedrock:shopping_list` / item：[shopping_list.json](../../../bedrock/behavior_pack/items/shopping_list.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[table-cloth.js](../../../bedrock/behavior_pack/scripts/materials/table-cloth.js)。链接或同名字符串不证明动作已接通。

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
