# 动力源与蒸汽：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [风帆（white_sail · 方块）](#object-block-create-white-sail)
- [风车轴承（windmill_bearing · 方块）](#object-block-create-windmill-bearing)
- [黄色风帆（yellow_sail · 方块）](#object-block-create-yellow-sail)

<a id="object-block-create-white-sail"></a>
## 风帆（white_sail · 方块）

- 编号：`block:create:white_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_sail` → `createbedrock:white_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/white_sail.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)、[white_sail.json](../../../src/generated/resources/assets/create/models/item/white_sail.json)。
- Java 状态：[white_sail.json](../../../src/generated/resources/assets/create/blockstates/white_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_sail` / block：[white_sail.json](../../../bedrock/behavior_pack/blocks/white_sail.json)；几何引用 `geometry.createbedrock.white_sail`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:item_visual/material_instances/frame/render_method`、`/components/minecraft:material_instances/frame/render_method`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[windmill-sails.js](../../../bedrock/behavior_pack/scripts/contraptions/windmill-sails.js)、[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[white_sail.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/white_sail.json)、[white_sail_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/white_sail_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。
3. 行为：核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-windmill-bearing"></a>
## 风车轴承（windmill_bearing · 方块）

- 编号：`block:create:windmill_bearing`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:windmill_bearing` → `createbedrock:windmill_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[windmill_bearing.json](../../../src/generated/resources/data/create/.wiki/block_info/windmill_bearing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WindmillBearingBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/WindmillBearingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[windmill_bearing.json](../../../src/generated/resources/assets/create/models/block/windmill_bearing.json)、[block.json](../../../src/main/resources/assets/create/models/block/bearing/block.json)、[windmill_bearing.json](../../../src/generated/resources/assets/create/models/item/windmill_bearing.json)、[item.json](../../../src/main/resources/assets/create/models/block/bearing/item.json)。
- Java 状态：[windmill_bearing.json](../../../src/generated/resources/assets/create/blockstates/windmill_bearing.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:windmill_bearing` / block：[windmill_bearing.json](../../../bedrock/behavior_pack/blocks/windmill_bearing.json)；几何引用 `geometry.createbedrock.mechanical_bearing`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[windmill_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/windmill_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：轴承固定部分与组装风车分开，轮叶位置由真实结构决定，不固定画一台预制风车。
3. 行为：核对可组装结构、有效风帆数、转向/容量、拆解条件和结构恢复。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-yellow-sail"></a>
## 黄色风帆（yellow_sail · 方块）

- 编号：`block:create:yellow_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_sail` → `createbedrock:yellow_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_sail.json)。
- Java 模型入口：[yellow_sail.json](../../../src/generated/resources/assets/create/models/block/yellow_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[yellow_sail.json](../../../src/generated/resources/assets/create/blockstates/yellow_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_sail` / block：[yellow_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_sail.json)；几何引用 `geometry.createbedrock.p7_1_yellow_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。
3. 行为：核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
