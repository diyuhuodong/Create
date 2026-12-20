# 红石、控制与显示：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [模拟拉杆（analog_lever · 方块）](#object-block-create-analog-lever)
- [黑色辉光管（black_nixie_tube · 方块）](#object-block-create-black-nixie-tube)
- [蓝色辉光管（blue_nixie_tube · 方块）](#object-block-create-blue-nixie-tube)
- [棕色辉光管（brown_nixie_tube · 方块）](#object-block-create-brown-nixie-tube)
- [智能侦测器（content_observer · 方块）](#object-block-create-content-observer)
- [控制铁轨（controller_rail · 方块）](#object-block-create-controller-rail)
- [布谷鸟闹钟（cuckoo_clock · 方块）](#object-block-create-cuckoo-clock)
- [青色辉光管（cyan_nixie_tube · 方块）](#object-block-create-cyan-nixie-tube)
- [呼唤铃（desk_bell · 方块）](#object-block-create-desk-bell)
- [翻牌显示器（display_board · 方块）](#object-block-create-display-board)
- [显示链接器（display_link · 方块）](#object-block-create-display-link)
- [灰色辉光管（gray_nixie_tube · 方块）](#object-block-create-gray-nixie-tube)
- [绿色辉光管（green_nixie_tube · 方块）](#object-block-create-green-nixie-tube)
- [缠魂钟（haunted_bell · 方块）](#object-block-create-haunted-bell)
- [遥控器讲台（lectern_controller · 方块）](#object-block-create-lectern-controller)
- [淡蓝色辉光管（light_blue_nixie_tube · 方块）](#object-block-create-light-blue-nixie-tube)
- [淡灰色辉光管（light_gray_nixie_tube · 方块）](#object-block-create-light-gray-nixie-tube)
- [黄绿色辉光管（lime_nixie_tube · 方块）](#object-block-create-lime-nixie-tube)
- [品红色辉光管（magenta_nixie_tube · 方块）](#object-block-create-magenta-nixie-tube)
- [布谷鸟闹钟（mysterious_cuckoo_clock · 方块）](#object-block-create-mysterious-cuckoo-clock)
- [辉光管（nixie_tube · 方块）](#object-block-create-nixie-tube)
- [奇异钟（peculiar_bell · 方块）](#object-block-create-peculiar-bell)
- [粉红色辉光管（pink_nixie_tube · 方块）](#object-block-create-pink-nixie-tube)
- [置物板（placard · 方块）](#object-block-create-placard)

<a id="object-block-create-analog-lever"></a>
## 模拟拉杆（analog_lever · 方块）

- 编号：`block:create:analog_lever`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:analog_lever` → `createbedrock:analog_lever`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[analog_lever.json](../../../src/generated/resources/data/create/.wiki/block_info/analog_lever.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[AnalogLeverBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/analogLever/AnalogLeverBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/analog_lever/block.json)、[analog_lever.json](../../../src/generated/resources/assets/create/models/item/analog_lever.json)、[item.json](../../../src/main/resources/assets/create/models/block/analog_lever/item.json)。
- Java 状态：[analog_lever.json](../../../src/generated/resources/assets/create/blockstates/analog_lever.json)；12 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:analog_lever` / block：[analog_lever.json](../../../bedrock/behavior_pack/blocks/analog_lever.json)；几何引用 `geometry.createbedrock.redstone_analog_lever`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[analog_lever.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/analog_lever.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-black-nixie-tube"></a>
## 黑色辉光管（black_nixie_tube · 方块）

- 编号：`block:create:black_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_nixie_tube` → `createbedrock:black_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/black_nixie_tube.json)。
- Java 模型入口：[black_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/black_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[black_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/black_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_nixie_tube` / block：[black_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blue-nixie-tube"></a>
## 蓝色辉光管（blue_nixie_tube · 方块）

- 编号：`block:create:blue_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_nixie_tube` → `createbedrock:blue_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_nixie_tube.json)。
- Java 模型入口：[blue_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/blue_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[blue_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/blue_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_nixie_tube` / block：[blue_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brown-nixie-tube"></a>
## 棕色辉光管（brown_nixie_tube · 方块）

- 编号：`block:create:brown_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_nixie_tube` → `createbedrock:brown_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_nixie_tube.json)。
- Java 模型入口：[brown_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/brown_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[brown_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/brown_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_nixie_tube` / block：[brown_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-content-observer"></a>
## 智能侦测器（content_observer · 方块）

- 编号：`block:create:content_observer`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:content_observer` → `createbedrock:content_observer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[content_observer.json](../../../src/generated/resources/data/create/.wiki/block_info/content_observer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SmartObserverBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/smartObserver/SmartObserverBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/content_observer/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/content_observer/block_powered.json)、[content_observer.json](../../../src/generated/resources/assets/create/models/item/content_observer.json)。
- Java 状态：[content_observer.json](../../../src/generated/resources/assets/create/blockstates/content_observer.json)；24 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，target=ceiling/floor/wall。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:content_observer` / block：[content_observer.json](../../../bedrock/behavior_pack/blocks/content_observer.json)；几何引用 `geometry.createbedrock.redstone_content_observer`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[content_observer.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/content_observer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-controller-rail"></a>
## 控制铁轨（controller_rail · 方块）

- 编号：`block:create:controller_rail`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:controller_rail` → `createbedrock:controller_rail`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[controller_rail.json](../../../src/generated/resources/data/create/.wiki/block_info/controller_rail.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ControllerRailBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/rail/ControllerRailBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_ascending_south.json](../../../src/main/resources/assets/create/models/block/controller_rail/block_ascending_south.json)、[block_ascending_north.json](../../../src/main/resources/assets/create/models/block/controller_rail/block_ascending_north.json)、[block_north_south.json](../../../src/main/resources/assets/create/models/block/controller_rail/block_north_south.json)、[controller_rail.json](../../../src/generated/resources/assets/create/models/item/controller_rail.json)。
- Java 状态：[controller_rail.json](../../../src/generated/resources/assets/create/blockstates/controller_rail.json)；24 个 variants / 0 个 multipart 条件项；backwards=false/true，shape=ascending_east/ascending_north/ascending_south/ascending_west/east_west/north_south，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:controller_rail` / block：[controller_rail.json](../../../bedrock/behavior_pack/blocks/controller_rail.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)、[train-runtime.js](../../../bedrock/behavior_pack/scripts/trains/train-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[controller_rail.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/controller_rail.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cuckoo-clock"></a>
## 布谷鸟闹钟（cuckoo_clock · 方块）

- 编号：`block:create:cuckoo_clock`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cuckoo_clock` → `createbedrock:cuckoo_clock`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cuckoo_clock.json](../../../src/generated/resources/data/create/.wiki/block_info/cuckoo_clock.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/cuckoo_clock/block.json)、[cuckoo_clock.json](../../../src/generated/resources/assets/create/models/item/cuckoo_clock.json)、[item.json](../../../src/main/resources/assets/create/models/block/cuckoo_clock/item.json)。
- Java 状态：[cuckoo_clock.json](../../../src/generated/resources/assets/create/blockstates/cuckoo_clock.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cuckoo_clock` / block：[cuckoo_clock.json](../../../bedrock/behavior_pack/blocks/cuckoo_clock.json)；几何引用 `geometry.createbedrock.cuckoo_clock`；状态字段 `createbedrock:animation`、`createbedrock:hour_hand`、`createbedrock:minute_hand`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[cuckoo-clock.js](../../../bedrock/behavior_pack/scripts/materials/cuckoo-clock.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cuckoo_clock.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cuckoo_clock.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-nixie-tube"></a>
## 青色辉光管（cyan_nixie_tube · 方块）

- 编号：`block:create:cyan_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_nixie_tube` → `createbedrock:cyan_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_nixie_tube.json)。
- Java 模型入口：[cyan_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/cyan_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[cyan_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/cyan_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_nixie_tube` / block：[cyan_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-desk-bell"></a>
## 呼唤铃（desk_bell · 方块）

- 编号：`block:create:desk_bell`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:desk_bell` → `createbedrock:desk_bell`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[desk_bell.json](../../../src/generated/resources/data/create/.wiki/block_info/desk_bell.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[DeskBellBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/deskBell/DeskBellBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/desk_bell/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/desk_bell/block_powered.json)、[desk_bell.json](../../../src/generated/resources/assets/create/models/item/desk_bell.json)。
- Java 状态：[desk_bell.json](../../../src/generated/resources/assets/create/blockstates/desk_bell.json)；24 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:desk_bell` / block：[desk_bell.json](../../../bedrock/behavior_pack/blocks/desk_bell.json)；几何引用 `geometry.createbedrock.desk_bell`、`geometry.createbedrock.desk_bell_powered`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 12。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[desk-bell.js](../../../bedrock/behavior_pack/scripts/materials/desk-bell.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[desk_bell.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/desk_bell.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-display-board"></a>
## 翻牌显示器（display_board · 方块）

- 编号：`block:create:display_board`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:display_board` → `createbedrock:display_board`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[display_board.json](../../../src/generated/resources/data/create/.wiki/block_info/display_board.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FlapDisplayBlock.java](../../../src/main/java/com/simibubi/create/content/trains/display/FlapDisplayBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/display_board/block.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)、[display_board.json](../../../src/generated/resources/assets/create/models/item/display_board.json)、[item.json](../../../src/main/resources/assets/create/models/block/display_board/item.json)。
- Java 状态：[display_board.json](../../../src/generated/resources/assets/create/blockstates/display_board.json)；32 个 variants / 0 个 multipart 条件项；down=false/true，facing=east/north/south/west，up=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:display_board` / block：[display_board.json](../../../bedrock/behavior_pack/blocks/display_board.json)；几何引用 `geometry.createbedrock.display_board`；状态字段 `createbedrock:active`、`createbedrock:glowing`、`minecraft:facing_direction`；permutation 6。 构建快照：5 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[display-board.js](../../../bedrock/behavior_pack/scripts/materials/display-board.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[display_board.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/display_board.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-display-link"></a>
## 显示链接器（display_link · 方块）

- 编号：`block:create:display_link`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:display_link` → `createbedrock:display_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[display_link.json](../../../src/generated/resources/data/create/.wiki/block_info/display_link.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[DisplayLinkBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/displayLink/DisplayLinkBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/display_link/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/display_link/block_powered.json)、[display_link.json](../../../src/generated/resources/assets/create/models/item/display_link.json)。
- Java 状态：[display_link.json](../../../src/generated/resources/assets/create/blockstates/display_link.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:display_link` / block：[display_link.json](../../../bedrock/behavior_pack/blocks/display_link.json)；几何引用 `geometry.createbedrock.redstone_display_link`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[display_link.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/display_link.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gray-nixie-tube"></a>
## 灰色辉光管（gray_nixie_tube · 方块）

- 编号：`block:create:gray_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_nixie_tube` → `createbedrock:gray_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_nixie_tube.json)。
- Java 模型入口：[gray_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/gray_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[gray_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/gray_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_nixie_tube` / block：[gray_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-green-nixie-tube"></a>
## 绿色辉光管（green_nixie_tube · 方块）

- 编号：`block:create:green_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_nixie_tube` → `createbedrock:green_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/green_nixie_tube.json)。
- Java 模型入口：[green_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/green_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[green_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/green_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_nixie_tube` / block：[green_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-haunted-bell"></a>
## 缠魂钟（haunted_bell · 方块）

- 编号：`block:create:haunted_bell`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:haunted_bell` → `createbedrock:haunted_bell`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[haunted_bell.json](../../../src/generated/resources/data/create/.wiki/block_info/haunted_bell.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[HauntedBellBlock.java](../../../src/main/java/com/simibubi/create/content/equipment/bell/HauntedBellBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[haunted_bell_ceiling.json](../../../src/generated/resources/assets/create/models/block/haunted_bell_ceiling.json)、[block_ceiling.json](../../../src/main/resources/assets/create/models/block/bell_base/block_ceiling.json)、[haunted_bell_double_wall.json](../../../src/generated/resources/assets/create/models/block/haunted_bell_double_wall.json)、[block_double_wall.json](../../../src/main/resources/assets/create/models/block/bell_base/block_double_wall.json)、[haunted_bell_floor.json](../../../src/generated/resources/assets/create/models/block/haunted_bell_floor.json)；共 10 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[haunted_bell.json](../../../src/generated/resources/assets/create/blockstates/haunted_bell.json)；32 个 variants / 0 个 multipart 条件项；attachment=ceiling/double_wall/floor/single_wall，facing=east/north/south/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:haunted_bell` / block：[haunted_bell.json](../../../bedrock/behavior_pack/blocks/haunted_bell.json)；几何引用 `geometry.createbedrock.haunted_bell`；状态字段 `createbedrock:powered`、`createbedrock:ringing_ticks`、`createbedrock:effect_ticks`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[bell.js](../../../bedrock/behavior_pack/scripts/materials/bell.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[haunted_bell.json](../../../src/generated/resources/data/create/recipe/haunting/haunted_bell.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-lectern-controller"></a>
## 遥控器讲台（lectern_controller · 方块）

- 编号：`block:create:lectern_controller`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lectern_controller` → `createbedrock:lectern_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lectern_controller.json](../../../src/generated/resources/data/create/.wiki/block_info/lectern_controller.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[LecternControllerBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/link/controller/LecternControllerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- Java 状态：[lectern_controller.json](../../../src/generated/resources/assets/create/blockstates/lectern_controller.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，has_book=false/true，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lectern_controller` / block：[lectern_controller.json](../../../bedrock/behavior_pack/blocks/lectern_controller.json)；几何引用 `geometry.createbedrock.redstone_lectern_controller`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-blue-nixie-tube"></a>
## 淡蓝色辉光管（light_blue_nixie_tube · 方块）

- 编号：`block:create:light_blue_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_nixie_tube` → `createbedrock:light_blue_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_nixie_tube.json)。
- Java 模型入口：[light_blue_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/light_blue_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[light_blue_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/light_blue_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_nixie_tube` / block：[light_blue_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-gray-nixie-tube"></a>
## 淡灰色辉光管（light_gray_nixie_tube · 方块）

- 编号：`block:create:light_gray_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_nixie_tube` → `createbedrock:light_gray_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_nixie_tube.json)。
- Java 模型入口：[light_gray_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/light_gray_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[light_gray_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/light_gray_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_nixie_tube` / block：[light_gray_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-lime-nixie-tube"></a>
## 黄绿色辉光管（lime_nixie_tube · 方块）

- 编号：`block:create:lime_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_nixie_tube` → `createbedrock:lime_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_nixie_tube.json)。
- Java 模型入口：[lime_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/lime_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[lime_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/lime_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_nixie_tube` / block：[lime_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-magenta-nixie-tube"></a>
## 品红色辉光管（magenta_nixie_tube · 方块）

- 编号：`block:create:magenta_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_nixie_tube` → `createbedrock:magenta_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_nixie_tube.json)。
- Java 模型入口：[magenta_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/magenta_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[magenta_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/magenta_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_nixie_tube` / block：[magenta_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mysterious-cuckoo-clock"></a>
## 布谷鸟闹钟（mysterious_cuckoo_clock · 方块）

- 编号：`block:create:mysterious_cuckoo_clock`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mysterious_cuckoo_clock` → `createbedrock:mysterious_cuckoo_clock`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mysterious_cuckoo_clock.json](../../../src/generated/resources/data/create/.wiki/block_info/mysterious_cuckoo_clock.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/cuckoo_clock/block.json)、[mysterious_cuckoo_clock.json](../../../src/generated/resources/assets/create/models/item/mysterious_cuckoo_clock.json)、[item.json](../../../src/main/resources/assets/create/models/block/cuckoo_clock/item.json)。
- Java 状态：[mysterious_cuckoo_clock.json](../../../src/generated/resources/assets/create/blockstates/mysterious_cuckoo_clock.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mysterious_cuckoo_clock` / block：[mysterious_cuckoo_clock.json](../../../bedrock/behavior_pack/blocks/mysterious_cuckoo_clock.json)；几何引用 `geometry.createbedrock.cuckoo_clock`；状态字段 `createbedrock:animation`、`createbedrock:hour_hand`、`createbedrock:minute_hand`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[cuckoo-clock.js](../../../bedrock/behavior_pack/scripts/materials/cuckoo-clock.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mysterious_cuckoo_clock.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mysterious_cuckoo_clock.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-nixie-tube"></a>
## 辉光管（nixie_tube · 方块）

- 编号：`block:create:nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:nixie_tube` → `createbedrock:nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/nixie_tube.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[nixie_tube.json](../../../src/generated/resources/assets/create/models/block/nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)、[nixie_tube.json](../../../src/generated/resources/assets/create/models/item/nixie_tube.json)、[item.json](../../../src/main/resources/assets/create/models/block/nixie_tube/item.json)。
- Java 状态：[nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:nixie_tube` / block：[nixie_tube.json](../../../bedrock/behavior_pack/blocks/nixie_tube.json)；几何引用 `geometry.createbedrock.redstone_nixie_tube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)、[nixie-display.js](../../../bedrock/behavior_pack/scripts/redstone/nixie-display.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[nixie_tube.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/nixie_tube.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-peculiar-bell"></a>
## 奇异钟（peculiar_bell · 方块）

- 编号：`block:create:peculiar_bell`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:peculiar_bell` → `createbedrock:peculiar_bell`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[peculiar_bell.json](../../../src/generated/resources/data/create/.wiki/block_info/peculiar_bell.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PeculiarBellBlock.java](../../../src/main/java/com/simibubi/create/content/equipment/bell/PeculiarBellBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[peculiar_bell_ceiling.json](../../../src/generated/resources/assets/create/models/block/peculiar_bell_ceiling.json)、[block_ceiling.json](../../../src/main/resources/assets/create/models/block/bell_base/block_ceiling.json)、[peculiar_bell_double_wall.json](../../../src/generated/resources/assets/create/models/block/peculiar_bell_double_wall.json)、[block_double_wall.json](../../../src/main/resources/assets/create/models/block/bell_base/block_double_wall.json)、[peculiar_bell_floor.json](../../../src/generated/resources/assets/create/models/block/peculiar_bell_floor.json)；共 10 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[peculiar_bell.json](../../../src/generated/resources/assets/create/blockstates/peculiar_bell.json)；32 个 variants / 0 个 multipart 条件项；attachment=ceiling/double_wall/floor/single_wall，facing=east/north/south/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:peculiar_bell` / block：[peculiar_bell.json](../../../bedrock/behavior_pack/blocks/peculiar_bell.json)；几何引用 `geometry.createbedrock.peculiar_bell`；状态字段 `createbedrock:powered`、`createbedrock:ringing_ticks`、`createbedrock:effect_ticks`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[bell.js](../../../bedrock/behavior_pack/scripts/materials/bell.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[peculiar_bell.json](../../../src/generated/resources/data/create/recipe/crafting/curiosities/peculiar_bell.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pink-nixie-tube"></a>
## 粉红色辉光管（pink_nixie_tube · 方块）

- 编号：`block:create:pink_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_nixie_tube` → `createbedrock:pink_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_nixie_tube.json)。
- Java 模型入口：[pink_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/pink_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[pink_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/pink_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_nixie_tube` / block：[pink_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-placard"></a>
## 置物板（placard · 方块）

- 编号：`block:create:placard`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:placard` → `createbedrock:placard`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[placard.json](../../../src/generated/resources/data/create/.wiki/block_info/placard.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PlacardBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/placard/PlacardBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[placard.json](../../../src/main/resources/assets/create/models/block/placard.json)、[placard.json](../../../src/generated/resources/assets/create/models/item/placard.json)。
- Java 状态：[placard.json](../../../src/generated/resources/assets/create/blockstates/placard.json)；48 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，powered=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:placard` / block：[placard.json](../../../bedrock/behavior_pack/blocks/placard.json)；几何引用 `geometry.createbedrock.placard`；状态字段 `createbedrock:has_item`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 11。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[placard.js](../../../bedrock/behavior_pack/scripts/materials/placard.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[placard.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/placard.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
