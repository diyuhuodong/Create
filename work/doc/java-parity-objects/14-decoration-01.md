# 其他建筑与装饰：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [安山合金块（andesite_alloy_block · 方块）](#object-block-create-andesite-alloy-block)
- [安山栏杆（andesite_bars · 方块）](#object-block-create-andesite-bars)
- [安山机壳（andesite_casing · 方块）](#object-block-create-andesite-casing)
- [安山梯子（andesite_ladder · 方块）](#object-block-create-andesite-ladder)
- [安山脚手架（andesite_scaffolding · 方块）](#object-block-create-andesite-scaffolding)
- [捆装纸板块（bound_cardboard_block · 方块）](#object-block-create-bound-cardboard-block)
- [黄铜栏杆（brass_bars · 方块）](#object-block-create-brass-bars)
- [黄铜块（brass_block · 方块）](#object-block-create-brass-block)
- [黄铜机壳（brass_casing · 方块）](#object-block-create-brass-casing)
- [黄铜梯子（brass_ladder · 方块）](#object-block-create-brass-ladder)
- [黄铜脚手架（brass_scaffolding · 方块）](#object-block-create-brass-scaffolding)
- [纸板块（cardboard_block · 方块）](#object-block-create-cardboard-block)
- [铜栏杆（copper_bars · 方块）](#object-block-create-copper-bars)
- [铜机壳（copper_casing · 方块）](#object-block-create-copper-casing)
- [铜梯子（copper_ladder · 方块）](#object-block-create-copper-ladder)
- [铜脚手架（copper_scaffolding · 方块）](#object-block-create-copper-scaffolding)
- [伪装栏杆（copycat_bars · 方块）](#object-block-create-copycat-bars)
- [伪装基底（copycat_base · 方块）](#object-block-create-copycat-base)
- [伪装板（copycat_panel · 方块）](#object-block-create-copycat-panel)
- [伪装半阶（copycat_step · 方块）](#object-block-create-copycat-step)
- [经验块（experience_block · 方块）](#object-block-create-experience-block)
- [工业铁块（industrial_iron_block · 方块）](#object-block-create-industrial-iron-block)
- [金属支架（metal_bracket · 方块）](#object-block-create-metal-bracket)
- [金属梁（metal_girder · 方块）](#object-block-create-metal-girder)

<a id="object-block-create-andesite-alloy-block"></a>
## 安山合金块（andesite_alloy_block · 方块）

- 编号：`block:create:andesite_alloy_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_alloy_block` → `createbedrock:andesite_alloy_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_alloy_block.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_alloy_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[andesite_alloy_block.json](../../../src/generated/resources/assets/create/models/block/andesite_alloy_block.json)、[andesite_alloy_block.json](../../../src/generated/resources/assets/create/models/item/andesite_alloy_block.json)。
- Java 状态：[andesite_alloy_block.json](../../../src/generated/resources/assets/create/blockstates/andesite_alloy_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_alloy_block` / block：[andesite_alloy_block.json](../../../bedrock/behavior_pack/blocks/andesite_alloy_block.json)；几何引用 `geometry.createbedrock.andesite_alloy_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_alloy_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/andesite_alloy_block.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-bars"></a>
## 安山栏杆（andesite_bars · 方块）

- 编号：`block:create:andesite_bars`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_bars` → `createbedrock:andesite_bars`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_bars.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_bars.json)。
- Java 模型入口：[andesite_post_ends.json](../../../src/generated/resources/assets/create/models/block/andesite_post_ends.json)、[post_ends.json](../../../src/main/resources/assets/create/models/block/bars/post_ends.json)、[andesite_post.json](../../../src/generated/resources/assets/create/models/block/andesite_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/bars/post.json)、[andesite_cap.json](../../../src/generated/resources/assets/create/models/block/andesite_cap.json)；共 13 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_bars.json](../../../src/generated/resources/assets/create/blockstates/andesite_bars.json)；0 个 variants / 10 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_bars` / block：[andesite_bars.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/andesite_bars.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_bars_from_andesite_alloy_stonecutting.json](../../../src/generated/resources/data/create/recipe/andesite_bars_from_andesite_alloy_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-casing"></a>
## 安山机壳（andesite_casing · 方块）

- 编号：`block:create:andesite_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_casing` → `createbedrock:andesite_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[andesite_casing.json](../../../src/generated/resources/assets/create/models/block/andesite_casing.json)、[andesite_casing.json](../../../src/generated/resources/assets/create/models/item/andesite_casing.json)。
- Java 状态：[andesite_casing.json](../../../src/generated/resources/assets/create/blockstates/andesite_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_casing` / block：[andesite_casing.json](../../../bedrock/behavior_pack/blocks/andesite_casing.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[casing-application.js](../../../bedrock/behavior_pack/scripts/materials/casing-application.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_casing_from_log.json](../../../src/generated/resources/data/create/recipe/item_application/andesite_casing_from_log.json)、[andesite_casing_from_wood.json](../../../src/generated/resources/data/create/recipe/item_application/andesite_casing_from_wood.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-ladder"></a>
## 安山梯子（andesite_ladder · 方块）

- 编号：`block:create:andesite_ladder`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_ladder` → `createbedrock:andesite_ladder`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_ladder.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_ladder.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalLadderBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalLadderBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[andesite_ladder.json](../../../src/generated/resources/assets/create/models/block/andesite_ladder.json)、[ladder.json](../../../src/main/resources/assets/create/models/block/ladder.json)、[andesite_ladder.json](../../../src/generated/resources/assets/create/models/item/andesite_ladder.json)。
- Java 状态：[andesite_ladder.json](../../../src/generated/resources/assets/create/blockstates/andesite_ladder.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_ladder` / block：[andesite_ladder.json](../../../bedrock/behavior_pack/blocks/andesite_ladder.json)；几何引用 `geometry.createbedrock.andesite_ladder`；状态字段 `minecraft:cardinal_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_ladder_from_andesite_alloy_stonecutting.json](../../../src/generated/resources/data/create/recipe/andesite_ladder_from_andesite_alloy_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-scaffolding"></a>
## 安山脚手架（andesite_scaffolding · 方块）

- 编号：`block:create:andesite_scaffolding`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_scaffolding` → `createbedrock:andesite_scaffolding`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_scaffolding.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_scaffolding.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalScaffoldingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalScaffoldingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[andesite_scaffolding.json](../../../src/generated/resources/assets/create/models/block/andesite_scaffolding.json)、[block.json](../../../src/main/resources/assets/create/models/block/scaffold/block.json)、[andesite_scaffolding_horizontal.json](../../../src/generated/resources/assets/create/models/block/andesite_scaffolding_horizontal.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/scaffold/block_horizontal.json)、[andesite_scaffolding.json](../../../src/generated/resources/assets/create/models/item/andesite_scaffolding.json)。
- Java 状态：[andesite_scaffolding.json](../../../src/generated/resources/assets/create/blockstates/andesite_scaffolding.json)；2 个 variants / 0 个 multipart 条件项；bottom=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_scaffolding` / block：[andesite_scaffolding.json](../../../bedrock/behavior_pack/blocks/andesite_scaffolding.json)；几何引用 `geometry.createbedrock.andesite_scaffolding`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_scaffolding_from_andesite_alloy_stonecutting.json](../../../src/generated/resources/data/create/recipe/andesite_scaffolding_from_andesite_alloy_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-bound-cardboard-block"></a>
## 捆装纸板块（bound_cardboard_block · 方块）

- 编号：`block:create:bound_cardboard_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:bound_cardboard_block` → `createbedrock:bound_cardboard_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[bound_cardboard_block.json](../../../src/generated/resources/data/create/.wiki/block_info/bound_cardboard_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CardboardBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/CardboardBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[bound_cardboard_block.json](../../../src/main/resources/assets/create/models/block/bound_cardboard_block.json)、[bound_cardboard_block.json](../../../src/generated/resources/assets/create/models/item/bound_cardboard_block.json)。
- Java 状态：[bound_cardboard_block.json](../../../src/generated/resources/assets/create/blockstates/bound_cardboard_block.json)；2 个 variants / 0 个 multipart 条件项；axis=x/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:bound_cardboard_block` / block：[bound_cardboard_block.json](../../../bedrock/behavior_pack/blocks/bound_cardboard_block.json)；几何引用 `geometry.createbedrock.bound_cardboard_block`；状态字段 `minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[bound-cardboard.js](../../../bedrock/behavior_pack/scripts/materials/bound-cardboard.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[bound_cardboard_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/bound_cardboard_block.json)、[bound_cardboard_inworld.json](../../../src/generated/resources/data/create/recipe/item_application/bound_cardboard_inworld.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-bars"></a>
## 黄铜栏杆（brass_bars · 方块）

- 编号：`block:create:brass_bars`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_bars` → `createbedrock:brass_bars`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_bars.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_bars.json)。
- Java 模型入口：[brass_post_ends.json](../../../src/generated/resources/assets/create/models/block/brass_post_ends.json)、[post_ends.json](../../../src/main/resources/assets/create/models/block/bars/post_ends.json)、[brass_post.json](../../../src/generated/resources/assets/create/models/block/brass_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/bars/post.json)、[brass_cap.json](../../../src/generated/resources/assets/create/models/block/brass_cap.json)；共 13 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_bars.json](../../../src/generated/resources/assets/create/blockstates/brass_bars.json)；0 个 variants / 10 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_bars` / block：[brass_bars.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brass_bars.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_bars_from_ingots_brass_stonecutting.json](../../../src/generated/resources/data/create/recipe/brass_bars_from_ingots_brass_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-block"></a>
## 黄铜块（brass_block · 方块）

- 编号：`block:create:brass_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_block` → `createbedrock:brass_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_block.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[brass_block.json](../../../src/generated/resources/assets/create/models/block/brass_block.json)、[brass_block.json](../../../src/generated/resources/assets/create/models/item/brass_block.json)。
- Java 状态：[brass_block.json](../../../src/generated/resources/assets/create/blockstates/brass_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_block` / block：[brass_block.json](../../../bedrock/behavior_pack/blocks/brass_block.json)；几何引用 `geometry.createbedrock.brass_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_block_from_compacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/brass_block_from_compacting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-casing"></a>
## 黄铜机壳（brass_casing · 方块）

- 编号：`block:create:brass_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_casing` → `createbedrock:brass_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[brass_casing.json](../../../src/generated/resources/assets/create/models/block/brass_casing.json)、[brass_casing.json](../../../src/generated/resources/assets/create/models/item/brass_casing.json)。
- Java 状态：[brass_casing.json](../../../src/generated/resources/assets/create/blockstates/brass_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_casing` / block：[brass_casing.json](../../../bedrock/behavior_pack/blocks/brass_casing.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[casing-application.js](../../../bedrock/behavior_pack/scripts/materials/casing-application.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_casing_from_log.json](../../../src/generated/resources/data/create/recipe/item_application/brass_casing_from_log.json)、[brass_casing_from_wood.json](../../../src/generated/resources/data/create/recipe/item_application/brass_casing_from_wood.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-ladder"></a>
## 黄铜梯子（brass_ladder · 方块）

- 编号：`block:create:brass_ladder`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_ladder` → `createbedrock:brass_ladder`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_ladder.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_ladder.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalLadderBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalLadderBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[brass_ladder.json](../../../src/generated/resources/assets/create/models/block/brass_ladder.json)、[ladder.json](../../../src/main/resources/assets/create/models/block/ladder.json)、[brass_ladder.json](../../../src/generated/resources/assets/create/models/item/brass_ladder.json)。
- Java 状态：[brass_ladder.json](../../../src/generated/resources/assets/create/blockstates/brass_ladder.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_ladder` / block：[brass_ladder.json](../../../bedrock/behavior_pack/blocks/brass_ladder.json)；几何引用 `geometry.createbedrock.brass_ladder`；状态字段 `minecraft:cardinal_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_ladder_from_ingots_brass_stonecutting.json](../../../src/generated/resources/data/create/recipe/brass_ladder_from_ingots_brass_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-scaffolding"></a>
## 黄铜脚手架（brass_scaffolding · 方块）

- 编号：`block:create:brass_scaffolding`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_scaffolding` → `createbedrock:brass_scaffolding`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_scaffolding.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_scaffolding.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalScaffoldingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalScaffoldingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[brass_scaffolding.json](../../../src/generated/resources/assets/create/models/block/brass_scaffolding.json)、[block.json](../../../src/main/resources/assets/create/models/block/scaffold/block.json)、[brass_scaffolding_horizontal.json](../../../src/generated/resources/assets/create/models/block/brass_scaffolding_horizontal.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/scaffold/block_horizontal.json)、[brass_scaffolding.json](../../../src/generated/resources/assets/create/models/item/brass_scaffolding.json)。
- Java 状态：[brass_scaffolding.json](../../../src/generated/resources/assets/create/blockstates/brass_scaffolding.json)；2 个 variants / 0 个 multipart 条件项；bottom=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_scaffolding` / block：[brass_scaffolding.json](../../../bedrock/behavior_pack/blocks/brass_scaffolding.json)；几何引用 `geometry.createbedrock.brass_scaffolding`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_scaffolding_from_ingots_brass_stonecutting.json](../../../src/generated/resources/data/create/recipe/brass_scaffolding_from_ingots_brass_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cardboard-block"></a>
## 纸板块（cardboard_block · 方块）

- 编号：`block:create:cardboard_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_block` → `createbedrock:cardboard_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cardboard_block.json](../../../src/generated/resources/data/create/.wiki/block_info/cardboard_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CardboardBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/CardboardBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[cardboard_block.json](../../../src/main/resources/assets/create/models/block/cardboard_block.json)、[cardboard_block.json](../../../src/generated/resources/assets/create/models/item/cardboard_block.json)。
- Java 状态：[cardboard_block.json](../../../src/generated/resources/assets/create/blockstates/cardboard_block.json)；2 个 variants / 0 个 multipart 条件项；axis=x/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cardboard_block` / block：[cardboard_block.json](../../../bedrock/behavior_pack/blocks/cardboard_block.json)；几何引用 `geometry.createbedrock.cardboard_block`；状态字段 `minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[bound-cardboard.js](../../../bedrock/behavior_pack/scripts/materials/bound-cardboard.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/cardboard_block.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-bars"></a>
## 铜栏杆（copper_bars · 方块）

- 编号：`block:create:copper_bars`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_bars` → `createbedrock:copper_bars`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_bars.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_bars.json)。
- Java 模型入口：[copper_post_ends.json](../../../src/generated/resources/assets/create/models/block/copper_post_ends.json)、[post_ends.json](../../../src/main/resources/assets/create/models/block/bars/post_ends.json)、[copper_post.json](../../../src/generated/resources/assets/create/models/block/copper_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/bars/post.json)、[copper_cap.json](../../../src/generated/resources/assets/create/models/block/copper_cap.json)；共 13 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[copper_bars.json](../../../src/generated/resources/assets/create/blockstates/copper_bars.json)；0 个 variants / 10 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_bars` / block：[copper_bars.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_bars.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_bars_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_bars_from_ingots_copper_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-casing"></a>
## 铜机壳（copper_casing · 方块）

- 编号：`block:create:copper_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_casing` → `createbedrock:copper_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[copper_casing.json](../../../src/generated/resources/assets/create/models/block/copper_casing.json)、[copper_casing.json](../../../src/generated/resources/assets/create/models/item/copper_casing.json)。
- Java 状态：[copper_casing.json](../../../src/generated/resources/assets/create/blockstates/copper_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_casing` / block：[copper_casing.json](../../../bedrock/behavior_pack/blocks/copper_casing.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[casing-application.js](../../../bedrock/behavior_pack/scripts/materials/casing-application.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_casing_from_log.json](../../../src/generated/resources/data/create/recipe/item_application/copper_casing_from_log.json)、[copper_casing_from_wood.json](../../../src/generated/resources/data/create/recipe/item_application/copper_casing_from_wood.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-ladder"></a>
## 铜梯子（copper_ladder · 方块）

- 编号：`block:create:copper_ladder`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_ladder` → `createbedrock:copper_ladder`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_ladder.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_ladder.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalLadderBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalLadderBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[copper_ladder.json](../../../src/generated/resources/assets/create/models/block/copper_ladder.json)、[ladder.json](../../../src/main/resources/assets/create/models/block/ladder.json)、[copper_ladder.json](../../../src/generated/resources/assets/create/models/item/copper_ladder.json)。
- Java 状态：[copper_ladder.json](../../../src/generated/resources/assets/create/blockstates/copper_ladder.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_ladder` / block：[copper_ladder.json](../../../bedrock/behavior_pack/blocks/copper_ladder.json)；几何引用 `geometry.createbedrock.copper_ladder`；状态字段 `minecraft:cardinal_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_ladder_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_ladder_from_ingots_copper_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-scaffolding"></a>
## 铜脚手架（copper_scaffolding · 方块）

- 编号：`block:create:copper_scaffolding`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_scaffolding` → `createbedrock:copper_scaffolding`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_scaffolding.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_scaffolding.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MetalScaffoldingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/MetalScaffoldingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[copper_scaffolding.json](../../../src/generated/resources/assets/create/models/block/copper_scaffolding.json)、[block.json](../../../src/main/resources/assets/create/models/block/scaffold/block.json)、[copper_scaffolding_horizontal.json](../../../src/generated/resources/assets/create/models/block/copper_scaffolding_horizontal.json)、[block_horizontal.json](../../../src/main/resources/assets/create/models/block/scaffold/block_horizontal.json)、[copper_scaffolding.json](../../../src/generated/resources/assets/create/models/item/copper_scaffolding.json)。
- Java 状态：[copper_scaffolding.json](../../../src/generated/resources/assets/create/blockstates/copper_scaffolding.json)；2 个 variants / 0 个 multipart 条件项；bottom=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_scaffolding` / block：[copper_scaffolding.json](../../../bedrock/behavior_pack/blocks/copper_scaffolding.json)；几何引用 `geometry.createbedrock.copper_scaffolding`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[vertical-mobility.js](../../../bedrock/behavior_pack/scripts/materials/vertical-mobility.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_scaffolding_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_scaffolding_from_ingots_copper_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copycat-bars"></a>
## 伪装栏杆（copycat_bars · 方块）

- 编号：`block:create:copycat_bars`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copycat_bars` → `createbedrock:copycat_bars`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copycat_bars.json](../../../src/generated/resources/data/create/.wiki/block_info/copycat_bars.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WrenchableDirectionalBlock.java](../../../src/main/java/com/simibubi/create/foundation/block/WrenchableDirectionalBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[bars_vertical.json](../../../src/main/resources/assets/create/models/block/copycat_panel/bars_vertical.json)、[bars.json](../../../src/main/resources/assets/create/models/block/copycat_panel/bars.json)。
- Java 状态：[copycat_bars.json](../../../src/generated/resources/assets/create/blockstates/copycat_bars.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copycat_bars` / block：[copycat_bars.json](../../../bedrock/behavior_pack/blocks/copycat_bars.json)；几何引用 `geometry.createbedrock.copycat_bars`、`geometry.createbedrock.copycat_bars_vertical`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copycat-base"></a>
## 伪装基底（copycat_base · 方块）

- 编号：`block:create:copycat_base`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copycat_base` → `createbedrock:copycat_base`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copycat_base.json](../../../src/generated/resources/data/create/.wiki/block_info/copycat_base.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/copycat_base/block.json)。
- Java 状态：[copycat_base.json](../../../src/generated/resources/assets/create/blockstates/copycat_base.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copycat_base` / block：[copycat_base.json](../../../bedrock/behavior_pack/blocks/copycat_base.json)；几何引用 `geometry.createbedrock.copycat_base`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复制材质应来自被选方块的对应面，保持 Java 自身几何与连接纹理规则。
3. 行为：核对材料插入、取回、掉落、含水和保存；不得复制整块行为到装饰模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copycat-panel"></a>
## 伪装板（copycat_panel · 方块）

- 编号：`block:create:copycat_panel`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copycat_panel` → `createbedrock:copycat_panel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copycat_panel.json](../../../src/generated/resources/data/create/.wiki/block_info/copycat_panel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CopycatPanelBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/copycat/CopycatPanelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[copycat_panel.json](../../../src/generated/resources/assets/create/models/item/copycat_panel.json)、[panel.json](../../../src/main/resources/assets/create/models/block/copycat_base/panel.json)。
- Java 状态：[copycat_panel.json](../../../src/generated/resources/assets/create/blockstates/copycat_panel.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copycat_panel` / block：[copycat_panel.json](../../../bedrock/behavior_pack/blocks/copycat_panel.json)；几何引用 `geometry.createbedrock.copycat_panel`；状态字段 `createbedrock:has_material`、`createbedrock:material_rotation`、`minecraft:facing_direction`；permutation 5。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[copycat.js](../../../bedrock/behavior_pack/scripts/materials/copycat.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copycat_panel_from_ingots_zinc_stonecutting.json](../../../src/generated/resources/data/create/recipe/copycat_panel_from_ingots_zinc_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copycat-step"></a>
## 伪装半阶（copycat_step · 方块）

- 编号：`block:create:copycat_step`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copycat_step` → `createbedrock:copycat_step`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copycat_step.json](../../../src/generated/resources/data/create/.wiki/block_info/copycat_step.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CopycatStepBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/copycat/CopycatStepBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[copycat_step.json](../../../src/generated/resources/assets/create/models/item/copycat_step.json)、[step.json](../../../src/main/resources/assets/create/models/block/copycat_base/step.json)。
- Java 状态：[copycat_step.json](../../../src/generated/resources/assets/create/blockstates/copycat_step.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copycat_step` / block：[copycat_step.json](../../../bedrock/behavior_pack/blocks/copycat_step.json)；几何引用 `geometry.createbedrock.copycat_step`；状态字段 `createbedrock:has_material`、`createbedrock:material_rotation`、`minecraft:cardinal_direction`、`minecraft:vertical_half`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[copycat.js](../../../bedrock/behavior_pack/scripts/materials/copycat.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copycat_step_from_ingots_zinc_stonecutting.json](../../../src/generated/resources/data/create/recipe/copycat_step_from_ingots_zinc_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-experience-block"></a>
## 经验块（experience_block · 方块）

- 编号：`block:create:experience_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:experience_block` → `createbedrock:experience_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[experience_block.json](../../../src/generated/resources/data/create/.wiki/block_info/experience_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ExperienceBlock.java](../../../src/main/java/com/simibubi/create/content/materials/ExperienceBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[experience_block.json](../../../src/main/resources/assets/create/models/block/experience_block.json)、[experience_block.json](../../../src/generated/resources/assets/create/models/item/experience_block.json)。
- Java 状态：[experience_block.json](../../../src/generated/resources/assets/create/blockstates/experience_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:experience_block` / block：[experience_block.json](../../../bedrock/behavior_pack/blocks/experience_block.json)；几何引用 `geometry.createbedrock.experience_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[experience-block-particle.js](../../../bedrock/behavior_pack/scripts/materials/experience-block-particle.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[experience_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/experience_block.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-industrial-iron-block"></a>
## 工业铁块（industrial_iron_block · 方块）

- 编号：`block:create:industrial_iron_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:industrial_iron_block` → `createbedrock:industrial_iron_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[industrial_iron_block.json](../../../src/generated/resources/data/create/.wiki/block_info/industrial_iron_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[industrial_iron_block.json](../../../src/generated/resources/assets/create/models/block/industrial_iron_block.json)、[industrial_iron_block.json](../../../src/generated/resources/assets/create/models/item/industrial_iron_block.json)。
- Java 状态：[industrial_iron_block.json](../../../src/generated/resources/assets/create/blockstates/industrial_iron_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:industrial_iron_block` / block：[industrial_iron_block.json](../../../bedrock/behavior_pack/blocks/industrial_iron_block.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_block_from_ingots_iron_stonecutting.json](../../../src/generated/resources/data/create/recipe/industrial_iron_block_from_ingots_iron_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-metal-bracket"></a>
## 金属支架（metal_bracket · 方块）

- 编号：`block:create:metal_bracket`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:metal_bracket` → `createbedrock:metal_bracket`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[metal_bracket.json](../../../src/generated/resources/data/create/.wiki/block_info/metal_bracket.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BracketBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/bracket/BracketBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[ground_metal.json](../../../src/generated/resources/assets/create/models/block/bracket/cog/ground_metal.json)、[ground.json](../../../src/main/resources/assets/create/models/block/bracket/cog/ground.json)、[ground_metal.json](../../../src/generated/resources/assets/create/models/block/bracket/pipe/ground_metal.json)、[ground.json](../../../src/main/resources/assets/create/models/block/bracket/pipe/ground.json)、[ground_metal.json](../../../src/generated/resources/assets/create/models/block/bracket/shaft/ground_metal.json)；共 14 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[metal_bracket.json](../../../src/generated/resources/assets/create/blockstates/metal_bracket.json)；36 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west，type=cog/pipe/shaft。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:metal_bracket` / block：[metal_bracket.json](../../../bedrock/behavior_pack/blocks/metal_bracket.json)；几何引用 `geometry.createbedrock.metal_bracket`；状态字段 `createbedrock:bracket_type`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[girder.js](../../../bedrock/behavior_pack/scripts/materials/girder.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[metal_bracket.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/metal_bracket.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-metal-girder"></a>
## 金属梁（metal_girder · 方块）

- 编号：`block:create:metal_girder`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:metal_girder` → `createbedrock:metal_girder`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[metal_girder.json](../../../src/generated/resources/data/create/.wiki/block_info/metal_girder.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GirderBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/girder/GirderBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_pole.json](../../../src/main/resources/assets/create/models/block/metal_girder/block_pole.json)、[block_x.json](../../../src/main/resources/assets/create/models/block/metal_girder/block_x.json)、[block_z.json](../../../src/main/resources/assets/create/models/block/metal_girder/block_z.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/metal_girder/block_top.json)、[block_bottom.json](../../../src/main/resources/assets/create/models/block/metal_girder/block_bottom.json)；共 8 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[metal_girder.json](../../../src/generated/resources/assets/create/blockstates/metal_girder.json)；0 个 variants / 8 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:metal_girder` / block：[metal_girder.json](../../../bedrock/behavior_pack/blocks/metal_girder.json)；几何引用 `geometry.createbedrock.metal_girder_pole`、`geometry.createbedrock.metal_girder`、`geometry.createbedrock.metal_girder_x`、`geometry.createbedrock.metal_girder_z`、`geometry.createbedrock.metal_girder_cross`；状态字段 `createbedrock:girder_shape`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[girder.js](../../../bedrock/behavior_pack/scripts/materials/girder.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[metal_girder.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/metal_girder.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
