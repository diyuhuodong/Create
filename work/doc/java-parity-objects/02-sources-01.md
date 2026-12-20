# 动力源与蒸汽：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [黑色风帆（black_sail · 方块）](#object-block-create-black-sail)
- [蓝色风帆（blue_sail · 方块）](#object-block-create-blue-sail)
- [棕色风帆（brown_sail · 方块）](#object-block-create-brown-sail)
- [创造马达（creative_motor · 方块）](#object-block-create-creative-motor)
- [青色风帆（cyan_sail · 方块）](#object-block-create-cyan-sail)
- [飞轮（flywheel · 方块）](#object-block-create-flywheel)
- [灰色风帆（gray_sail · 方块）](#object-block-create-gray-sail)
- [绿色风帆（green_sail · 方块）](#object-block-create-green-sail)
- [手摇曲柄（hand_crank · 方块）](#object-block-create-hand-crank)
- [大型水车（large_water_wheel · 方块）](#object-block-create-large-water-wheel)
- [淡蓝色风帆（light_blue_sail · 方块）](#object-block-create-light-blue-sail)
- [淡灰色风帆（light_gray_sail · 方块）](#object-block-create-light-gray-sail)
- [黄绿色风帆（lime_sail · 方块）](#object-block-create-lime-sail)
- [品红色风帆（magenta_sail · 方块）](#object-block-create-magenta-sail)
- [橙色风帆（orange_sail · 方块）](#object-block-create-orange-sail)
- [粉红色风帆（pink_sail · 方块）](#object-block-create-pink-sail)
- [紫色风帆（purple_sail · 方块）](#object-block-create-purple-sail)
- [红色风帆（red_sail · 方块）](#object-block-create-red-sail)
- [风帆框架（sail_frame · 方块）](#object-block-create-sail-frame)
- [蒸汽引擎（steam_engine · 方块）](#object-block-create-steam-engine)
- [蒸汽笛（steam_whistle · 方块）](#object-block-create-steam-whistle)
- [蒸汽笛加长段（steam_whistle_extension · 方块）](#object-block-create-steam-whistle-extension)
- [水车（water_wheel · 方块）](#object-block-create-water-wheel)
- [大型水车（water_wheel_structure · 方块）](#object-block-create-water-wheel-structure)

<a id="object-block-create-black-sail"></a>
## 黑色风帆（black_sail · 方块）

- 编号：`block:create:black_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_sail` → `createbedrock:black_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/black_sail.json)。
- Java 模型入口：[black_sail.json](../../../src/generated/resources/assets/create/models/block/black_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[black_sail.json](../../../src/generated/resources/assets/create/blockstates/black_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_sail` / block：[black_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_sail.json)；几何引用 `geometry.createbedrock.p7_1_black_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-blue-sail"></a>
## 蓝色风帆（blue_sail · 方块）

- 编号：`block:create:blue_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_sail` → `createbedrock:blue_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_sail.json)。
- Java 模型入口：[blue_sail.json](../../../src/generated/resources/assets/create/models/block/blue_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[blue_sail.json](../../../src/generated/resources/assets/create/blockstates/blue_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_sail` / block：[blue_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_sail.json)；几何引用 `geometry.createbedrock.p7_1_blue_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-brown-sail"></a>
## 棕色风帆（brown_sail · 方块）

- 编号：`block:create:brown_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_sail` → `createbedrock:brown_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_sail.json)。
- Java 模型入口：[brown_sail.json](../../../src/generated/resources/assets/create/models/block/brown_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[brown_sail.json](../../../src/generated/resources/assets/create/blockstates/brown_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_sail` / block：[brown_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_sail.json)；几何引用 `geometry.createbedrock.p7_1_brown_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-creative-motor"></a>
## 创造马达（creative_motor · 方块）

- 编号：`block:create:creative_motor`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：已有 0.1.81 专项记录，尚有交互/字体/多人差异。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_motor` → `createbedrock:creative_motor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[creative_motor.json](../../../src/generated/resources/data/create/.wiki/block_info/creative_motor.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CreativeMotorBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/motor/CreativeMotorBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_vertical.json](../../../src/main/resources/assets/create/models/block/creative_motor/block_vertical.json)、[block.json](../../../src/main/resources/assets/create/models/block/creative_motor/block.json)、[creative_motor.json](../../../src/generated/resources/assets/create/models/item/creative_motor.json)、[item.json](../../../src/main/resources/assets/create/models/block/creative_motor/item.json)。
- Java 状态：[creative_motor.json](../../../src/generated/resources/assets/create/blockstates/creative_motor.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:creative_motor` / block：[creative_motor.json](../../../bedrock/behavior_pack/blocks/creative_motor.json)；几何引用 `geometry.createbedrock.creative_motor`、`geometry.createbedrock.creative_motor_vertical`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 6。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[creative-motor-removal.js](../../../bedrock/behavior_pack/scripts/equipment/creative-motor-removal.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[creative-motor-value-board.js](../../../bedrock/behavior_pack/scripts/kinetics/creative-motor-value-board.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)（共 6 个字面标识/旧账入口，实施时继续追调用链）。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：保护已修正的输出端半轴和六向姿态；面板、壳体固定，只有输出轴旋转。
3. 行为：分别处理命中数字编辑与其他区域扳手转向；检查有符号 RPM、0 值、上下限、取消与保存、多人配置和剪贴板。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-sail"></a>
## 青色风帆（cyan_sail · 方块）

- 编号：`block:create:cyan_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_sail` → `createbedrock:cyan_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_sail.json)。
- Java 模型入口：[cyan_sail.json](../../../src/generated/resources/assets/create/models/block/cyan_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[cyan_sail.json](../../../src/generated/resources/assets/create/blockstates/cyan_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_sail` / block：[cyan_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_sail.json)；几何引用 `geometry.createbedrock.p7_1_cyan_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-flywheel"></a>
## 飞轮（flywheel · 方块）

- 编号：`block:create:flywheel`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：待对象级审核；不能凭名称认定具有储能。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:flywheel` → `createbedrock:flywheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[flywheel.json](../../../src/generated/resources/data/create/.wiki/block_info/flywheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FlywheelBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/flywheel/FlywheelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/flywheel/block.json)、[flywheel.json](../../../src/main/resources/assets/create/models/block/flywheel/flywheel.json)、[flywheel.json](../../../src/generated/resources/assets/create/models/item/flywheel.json)、[item.json](../../../src/main/resources/assets/create/models/block/flywheel/item.json)。
- Java 状态：[flywheel.json](../../../src/generated/resources/assets/create/blockstates/flywheel.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:flywheel` / block：[flywheel.json](../../../bedrock/behavior_pack/blocks/flywheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[flywheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/flywheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复轮辐、轮缘、轴及原版运动部件关系。
3. 行为：以基准 Java 代码确认其实际动力角色，再决定状态模型；不得自行加入惯性电池功能。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gray-sail"></a>
## 灰色风帆（gray_sail · 方块）

- 编号：`block:create:gray_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_sail` → `createbedrock:gray_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_sail.json)。
- Java 模型入口：[gray_sail.json](../../../src/generated/resources/assets/create/models/block/gray_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[gray_sail.json](../../../src/generated/resources/assets/create/blockstates/gray_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_sail` / block：[gray_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_sail.json)；几何引用 `geometry.createbedrock.p7_1_gray_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-green-sail"></a>
## 绿色风帆（green_sail · 方块）

- 编号：`block:create:green_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_sail` → `createbedrock:green_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/green_sail.json)。
- Java 模型入口：[green_sail.json](../../../src/generated/resources/assets/create/models/block/green_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[green_sail.json](../../../src/generated/resources/assets/create/blockstates/green_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_sail` / block：[green_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_sail.json)；几何引用 `geometry.createbedrock.p7_1_green_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-hand-crank"></a>
## 手摇曲柄（hand_crank · 方块）

- 编号：`block:create:hand_crank`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:hand_crank` → `createbedrock:hand_crank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[hand_crank.json](../../../src/generated/resources/data/create/.wiki/block_info/hand_crank.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[HandCrankBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/crank/HandCrankBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/hand_crank/block.json)、[hand_crank.json](../../../src/generated/resources/assets/create/models/item/hand_crank.json)、[item.json](../../../src/main/resources/assets/create/models/block/hand_crank/item.json)。
- Java 状态：[hand_crank.json](../../../src/generated/resources/assets/create/blockstates/hand_crank.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:hand_crank` / block：[hand_crank.json](../../../bedrock/behavior_pack/blocks/hand_crank.json)；几何引用 `geometry.createbedrock.hand_crank`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[hand_crank.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/hand_crank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复手柄偏心位置，手柄和轴作为同一转动总成。
3. 行为：核对普通/潜行使用产生的方向、持续时间与玩家消耗；没有使用者时不能无限供能。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-large-water-wheel"></a>
## 大型水车（large_water_wheel · 方块）

- 编号：`block:create:large_water_wheel`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：已确认 Bedrock 检测到水即正向 4 RPM；多格规则待核实。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:large_water_wheel` → `createbedrock:large_water_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[large_water_wheel.json](../../../src/generated/resources/data/create/.wiki/block_info/large_water_wheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[LargeWaterWheelBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/waterwheel/LargeWaterWheelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/large_water_wheel/block.json)、[textures.json](../../../src/main/resources/assets/create/models/block/large_water_wheel/textures.json)、[block_extension.json](../../../src/main/resources/assets/create/models/block/large_water_wheel/block_extension.json)、[large_water_wheel.json](../../../src/generated/resources/assets/create/models/item/large_water_wheel.json)、[item.json](../../../src/main/resources/assets/create/models/block/large_water_wheel/item.json)。
- Java 状态：[large_water_wheel.json](../../../src/generated/resources/assets/create/blockstates/large_water_wheel.json)；6 个 variants / 0 个 multipart 条件项；axis=x/y/z，extension=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:large_water_wheel` / block：[large_water_wheel.json](../../../bedrock/behavior_pack/blocks/large_water_wheel.json)；几何引用 `geometry.createbedrock.water_wheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[large_water_wheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/large_water_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原大型轮体真实尺度和木材分布，不能把小水车等比放大后忽略结构占位。
3. 行为：同流向规则外，核对放置空间、结构方块、材料替换及破坏任一部分后的清理。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-blue-sail"></a>
## 淡蓝色风帆（light_blue_sail · 方块）

- 编号：`block:create:light_blue_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_sail` → `createbedrock:light_blue_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_sail.json)。
- Java 模型入口：[light_blue_sail.json](../../../src/generated/resources/assets/create/models/block/light_blue_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[light_blue_sail.json](../../../src/generated/resources/assets/create/blockstates/light_blue_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_sail` / block：[light_blue_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_sail.json)；几何引用 `geometry.createbedrock.p7_1_light_blue_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-light-gray-sail"></a>
## 淡灰色风帆（light_gray_sail · 方块）

- 编号：`block:create:light_gray_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_sail` → `createbedrock:light_gray_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_sail.json)。
- Java 模型入口：[light_gray_sail.json](../../../src/generated/resources/assets/create/models/block/light_gray_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[light_gray_sail.json](../../../src/generated/resources/assets/create/blockstates/light_gray_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_sail` / block：[light_gray_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_sail.json)；几何引用 `geometry.createbedrock.p7_1_light_gray_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-lime-sail"></a>
## 黄绿色风帆（lime_sail · 方块）

- 编号：`block:create:lime_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_sail` → `createbedrock:lime_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_sail.json)。
- Java 模型入口：[lime_sail.json](../../../src/generated/resources/assets/create/models/block/lime_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[lime_sail.json](../../../src/generated/resources/assets/create/blockstates/lime_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_sail` / block：[lime_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_sail.json)；几何引用 `geometry.createbedrock.p7_1_lime_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-magenta-sail"></a>
## 品红色风帆（magenta_sail · 方块）

- 编号：`block:create:magenta_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_sail` → `createbedrock:magenta_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_sail.json)。
- Java 模型入口：[magenta_sail.json](../../../src/generated/resources/assets/create/models/block/magenta_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[magenta_sail.json](../../../src/generated/resources/assets/create/blockstates/magenta_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_sail` / block：[magenta_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_sail.json)；几何引用 `geometry.createbedrock.p7_1_magenta_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-orange-sail"></a>
## 橙色风帆（orange_sail · 方块）

- 编号：`block:create:orange_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_sail` → `createbedrock:orange_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_sail.json)。
- Java 模型入口：[orange_sail.json](../../../src/generated/resources/assets/create/models/block/orange_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[orange_sail.json](../../../src/generated/resources/assets/create/blockstates/orange_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_sail` / block：[orange_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_sail.json)；几何引用 `geometry.createbedrock.p7_1_orange_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-pink-sail"></a>
## 粉红色风帆（pink_sail · 方块）

- 编号：`block:create:pink_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_sail` → `createbedrock:pink_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_sail.json)。
- Java 模型入口：[pink_sail.json](../../../src/generated/resources/assets/create/models/block/pink_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[pink_sail.json](../../../src/generated/resources/assets/create/blockstates/pink_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_sail` / block：[pink_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_sail.json)；几何引用 `geometry.createbedrock.p7_1_pink_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-purple-sail"></a>
## 紫色风帆（purple_sail · 方块）

- 编号：`block:create:purple_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_sail` → `createbedrock:purple_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_sail.json)。
- Java 模型入口：[purple_sail.json](../../../src/generated/resources/assets/create/models/block/purple_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[purple_sail.json](../../../src/generated/resources/assets/create/blockstates/purple_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_sail` / block：[purple_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_sail.json)；几何引用 `geometry.createbedrock.p7_1_purple_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-red-sail"></a>
## 红色风帆（red_sail · 方块）

- 编号：`block:create:red_sail`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_sail` → `createbedrock:red_sail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_sail.json](../../../src/generated/resources/data/create/.wiki/block_info/red_sail.json)。
- Java 模型入口：[red_sail.json](../../../src/generated/resources/assets/create/models/block/red_sail.json)、[white_sail.json](../../../src/main/resources/assets/create/models/block/white_sail.json)。
- Java 状态：[red_sail.json](../../../src/generated/resources/assets/create/blockstates/red_sail.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_sail` / block：[red_sail.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_sail.json)；几何引用 `geometry.createbedrock.p7_1_red_sail`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-block-create-sail-frame"></a>
## 风帆框架（sail_frame · 方块）

- 编号：`block:create:sail_frame`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sail_frame` → `createbedrock:sail_frame`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[sail_frame.json](../../../src/generated/resources/data/create/.wiki/block_info/sail_frame.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[sail_frame.json](../../../src/main/resources/assets/create/models/block/sail_frame.json)、[sail_frame.json](../../../src/generated/resources/assets/create/models/item/sail_frame.json)。
- Java 状态：[sail_frame.json](../../../src/generated/resources/assets/create/blockstates/sail_frame.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:sail_frame` / block：[sail_frame.json](../../../bedrock/behavior_pack/blocks/sail_frame.json)；几何引用 `geometry.createbedrock.sail_frame`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[windmill-sails.js](../../../bedrock/behavior_pack/scripts/contraptions/windmill-sails.js)、[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sail_frame_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sail_frame_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。
3. 行为：核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-steam-engine"></a>
## 蒸汽引擎（steam_engine · 方块）

- 编号：`block:create:steam_engine`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：构建基础几何为 full_block 属审计候选，不单凭此判定最终外观。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:steam_engine` → `createbedrock:steam_engine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[steam_engine.json](../../../src/generated/resources/data/create/.wiki/block_info/steam_engine.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SteamEngineBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/steamEngine/SteamEngineBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/steam_engine/block.json)、[steam_engine.json](../../../src/generated/resources/assets/create/models/item/steam_engine.json)、[item.json](../../../src/main/resources/assets/create/models/block/steam_engine/item.json)。
- Java 状态：[steam_engine.json](../../../src/generated/resources/assets/create/blockstates/steam_engine.json)；24 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:steam_engine` / block：[steam_engine.json](../../../bedrock/behavior_pack/blocks/steam_engine.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[steam_engine.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/steam_engine.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对 Java 主体与活塞/连杆/轴的组合渲染；往复和旋转共享机械相位。
3. 行为：按锅炉供水/供热/结构等级取动力，核对活塞放置与输出连接，避免无锅炉凭空产能。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-steam-whistle"></a>
## 蒸汽笛（steam_whistle · 方块）

- 编号：`block:create:steam_whistle`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:steam_whistle` → `createbedrock:steam_whistle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[steam_whistle.json](../../../src/generated/resources/data/create/.wiki/block_info/steam_whistle.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WhistleBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/steamWhistle/WhistleBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_large_floor.json](../../../src/main/resources/assets/create/models/block/steam_whistle/block_large_floor.json)、[block_large_wall.json](../../../src/main/resources/assets/create/models/block/steam_whistle/block_large_wall.json)、[block_medium_floor.json](../../../src/main/resources/assets/create/models/block/steam_whistle/block_medium_floor.json)、[block_medium_wall.json](../../../src/main/resources/assets/create/models/block/steam_whistle/block_medium_wall.json)、[block_small_floor.json](../../../src/main/resources/assets/create/models/block/steam_whistle/block_small_floor.json)；共 14 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[steam_whistle.json](../../../src/generated/resources/assets/create/blockstates/steam_whistle.json)；48 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，size=large/medium/small，wall=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:steam_whistle` / block：[steam_whistle.json](../../../bedrock/behavior_pack/blocks/steam_whistle.json)；几何引用 `geometry.createbedrock.steam_whistle_medium_floor`、`geometry.createbedrock.steam_whistle_small_floor`、`geometry.createbedrock.steam_whistle_large_floor`；状态字段 `createbedrock:powered`、`createbedrock:size`、`createbedrock:pitch`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[steam-whistle.js](../../../bedrock/behavior_pack/scripts/materials/steam-whistle.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[steam_whistle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/steam_whistle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。
3. 行为：核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-steam-whistle-extension"></a>
## 蒸汽笛加长段（steam_whistle_extension · 方块）

- 编号：`block:create:steam_whistle_extension`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:steam_whistle_extension` → `createbedrock:steam_whistle_extension`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[steam_whistle_extension.json](../../../src/generated/resources/data/create/.wiki/block_info/steam_whistle_extension.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WhistleExtenderBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/steamWhistle/WhistleExtenderBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[small_top_rim.json](../../../src/main/resources/assets/create/models/block/steam_whistle/extension/small_top_rim.json)、[small_single.json](../../../src/main/resources/assets/create/models/block/steam_whistle/extension/small_single.json)、[small_double.json](../../../src/main/resources/assets/create/models/block/steam_whistle/extension/small_double.json)、[medium_top_rim.json](../../../src/main/resources/assets/create/models/block/steam_whistle/extension/medium_top_rim.json)、[medium_single.json](../../../src/main/resources/assets/create/models/block/steam_whistle/extension/medium_single.json)；共 9 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[steam_whistle_extension.json](../../../src/generated/resources/assets/create/blockstates/steam_whistle_extension.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:steam_whistle_extension` / block：[steam_whistle_extension.json](../../../bedrock/behavior_pack/blocks/steam_whistle_extension.json)；几何引用 `geometry.createbedrock.steam_whistle_extension_medium`、`geometry.createbedrock.steam_whistle_extension_small`、`geometry.createbedrock.steam_whistle_extension_large`；状态字段 `createbedrock:size`、`createbedrock:extension_shape`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[steam-whistle.js](../../../bedrock/behavior_pack/scripts/materials/steam-whistle.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。
3. 行为：核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-water-wheel"></a>
## 水车（water_wheel · 方块）

- 编号：`block:create:water_wheel`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：已确认 Bedrock 检测到水即正向 8 RPM，未按 Java 流向计分。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:water_wheel` → `createbedrock:water_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[water_wheel.json](../../../src/generated/resources/data/create/.wiki/block_info/water_wheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WaterWheelBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/waterwheel/WaterWheelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/water_wheel/block.json)、[water_wheel.json](../../../src/generated/resources/assets/create/models/item/water_wheel.json)、[item.json](../../../src/main/resources/assets/create/models/block/water_wheel/item.json)、[textures.json](../../../src/main/resources/assets/create/models/block/water_wheel/textures.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)。
- Java 状态：[water_wheel.json](../../../src/generated/resources/assets/create/blockstates/water_wheel.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:water_wheel` / block：[water_wheel.json](../../../bedrock/behavior_pack/blocks/water_wheel.json)；几何引用 `geometry.createbedrock.water_wheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[water_wheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/water_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原轮体、轮叶、轴与可替换木材的 Java 模型/材质；轮面和动力轴共用朝向。
3. 行为：按流动切向作用、抵消和原版支持介质确定符号；能力探针先覆盖静水、反向流水、气泡柱。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-water-wheel-structure"></a>
## 大型水车（water_wheel_structure · 方块）

- 编号：`block:create:water_wheel_structure`；阶段/优先级：C / P1；总账：JP-005、JP-014、JP-015。
- 核实程度：内部结构方块；不等于另一种玩家水车。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:water_wheel_structure` → `createbedrock:water_wheel_structure`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[water_wheel_structure.json](../../../src/generated/resources/data/create/.wiki/block_info/water_wheel_structure.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[WaterWheelStructuralBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/waterwheel/WaterWheelStructuralBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- Java 状态：[water_wheel_structure.json](../../../src/generated/resources/assets/create/blockstates/water_wheel_structure.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:water_wheel_structure` / block：[water_wheel_structure.json](../../../bedrock/behavior_pack/blocks/water_wheel_structure.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对 Java 是否不可见与其碰撞/选择用途，不给占位块附加轮体模型。
3. 行为：由主水车维护生命周期；宿主消失、旧世界升级或部分破坏时可恢复且无残留。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
