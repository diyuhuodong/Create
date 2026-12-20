# 铁路与列车：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [黑色坐垫（black_seat · 方块）](#object-block-create-black-seat)
- [蓝色坐垫（blue_seat · 方块）](#object-block-create-blue-seat)
- [棕色坐垫（brown_seat · 方块）](#object-block-create-brown-seat)
- [列车驾驶台（controls · 方块）](#object-block-create-controls)
- [青色坐垫（cyan_seat · 方块）](#object-block-create-cyan-seat)
- [用于地图上的轨道标记（fake_track · 方块）](#object-block-create-fake-track)
- [灰色坐垫（gray_seat · 方块）](#object-block-create-gray-seat)
- [绿色坐垫（green_seat · 方块）](#object-block-create-green-seat)
- [大转向架（large_bogey · 方块）](#object-block-create-large-bogey)
- [淡蓝色坐垫（light_blue_seat · 方块）](#object-block-create-light-blue-seat)
- [淡灰色坐垫（light_gray_seat · 方块）](#object-block-create-light-gray-seat)
- [黄绿色坐垫（lime_seat · 方块）](#object-block-create-lime-seat)
- [品红色坐垫（magenta_seat · 方块）](#object-block-create-magenta-seat)
- [橙色坐垫（orange_seat · 方块）](#object-block-create-orange-seat)
- [粉红色坐垫（pink_seat · 方块）](#object-block-create-pink-seat)
- [紫色坐垫（purple_seat · 方块）](#object-block-create-purple-seat)
- [红色坐垫（red_seat · 方块）](#object-block-create-red-seat)
- [小转向架（small_bogey · 方块）](#object-block-create-small-bogey)
- [列车轨道（track · 方块）](#object-block-create-track)
- [列车侦测器（track_observer · 方块）](#object-block-create-track-observer)
- [列车信号机（track_signal · 方块）](#object-block-create-track-signal)
- [列车站点（track_station · 方块）](#object-block-create-track-station)
- [白色坐垫（white_seat · 方块）](#object-block-create-white-seat)
- [黄色坐垫（yellow_seat · 方块）](#object-block-create-yellow-seat)

<a id="object-block-create-black-seat"></a>
## 黑色坐垫（black_seat · 方块）

- 编号：`block:create:black_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_seat` → `createbedrock:black_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/black_seat.json)。
- Java 模型入口：[black_seat.json](../../../src/generated/resources/assets/create/models/block/black_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[black_seat.json](../../../src/generated/resources/assets/create/models/item/black_seat.json)。
- Java 状态：[black_seat.json](../../../src/generated/resources/assets/create/blockstates/black_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_seat` / block：[black_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_seat.json)；几何引用 `geometry.createbedrock.p7_1_black_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[black_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/black_seat.json)、[black_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/black_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blue-seat"></a>
## 蓝色坐垫（blue_seat · 方块）

- 编号：`block:create:blue_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_seat` → `createbedrock:blue_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_seat.json)。
- Java 模型入口：[blue_seat.json](../../../src/generated/resources/assets/create/models/block/blue_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[blue_seat.json](../../../src/generated/resources/assets/create/models/item/blue_seat.json)。
- Java 状态：[blue_seat.json](../../../src/generated/resources/assets/create/blockstates/blue_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_seat` / block：[blue_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_seat.json)；几何引用 `geometry.createbedrock.p7_1_blue_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blue_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/blue_seat.json)、[blue_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/blue_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brown-seat"></a>
## 棕色坐垫（brown_seat · 方块）

- 编号：`block:create:brown_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_seat` → `createbedrock:brown_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_seat.json)。
- Java 模型入口：[brown_seat.json](../../../src/generated/resources/assets/create/models/block/brown_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[brown_seat.json](../../../src/generated/resources/assets/create/models/item/brown_seat.json)。
- Java 状态：[brown_seat.json](../../../src/generated/resources/assets/create/blockstates/brown_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_seat` / block：[brown_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_seat.json)；几何引用 `geometry.createbedrock.p7_1_brown_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brown_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/brown_seat.json)、[brown_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/brown_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-controls"></a>
## 列车驾驶台（controls · 方块）

- 编号：`block:create:controls`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:controls` → `createbedrock:controls`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[controls.json](../../../src/generated/resources/data/create/.wiki/block_info/controls.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ControlsBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/trainControls/ControlsBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_closed.json](../../../src/main/resources/assets/create/models/block/controls/block_closed.json)、[block_virtual.json](../../../src/main/resources/assets/create/models/block/controls/block_virtual.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/controls/block_open.json)、[controls.json](../../../src/generated/resources/assets/create/models/item/controls.json)、[item.json](../../../src/main/resources/assets/create/models/block/controls/item.json)。
- Java 状态：[controls.json](../../../src/generated/resources/assets/create/blockstates/controls.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，virtual=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:controls` / block：[controls.json](../../../bedrock/behavior_pack/blocks/controls.json)；几何引用 `geometry.createbedrock.controls`；状态字段 `createbedrock:disabled`、`minecraft:facing_direction`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[controls.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/controls.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-seat"></a>
## 青色坐垫（cyan_seat · 方块）

- 编号：`block:create:cyan_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_seat` → `createbedrock:cyan_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_seat.json)。
- Java 模型入口：[cyan_seat.json](../../../src/generated/resources/assets/create/models/block/cyan_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[cyan_seat.json](../../../src/generated/resources/assets/create/models/item/cyan_seat.json)。
- Java 状态：[cyan_seat.json](../../../src/generated/resources/assets/create/blockstates/cyan_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_seat` / block：[cyan_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_seat.json)；几何引用 `geometry.createbedrock.p7_1_cyan_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cyan_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cyan_seat.json)、[cyan_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cyan_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-fake-track"></a>
## 用于地图上的轨道标记（fake_track · 方块）

- 编号：`block:create:fake_track`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fake_track` → `createbedrock:fake_track`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[fake_track.json](../../../src/generated/resources/data/create/.wiki/block_info/fake_track.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FakeTrackBlock.java](../../../src/main/java/com/simibubi/create/content/trains/track/FakeTrackBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[fake_track.json](../../../src/generated/resources/assets/create/models/block/fake_track.json)。
- Java 状态：[fake_track.json](../../../src/generated/resources/assets/create/blockstates/fake_track.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:fake_track` / block：[fake_track.json](../../../bedrock/behavior_pack/blocks/fake_track.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gray-seat"></a>
## 灰色坐垫（gray_seat · 方块）

- 编号：`block:create:gray_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_seat` → `createbedrock:gray_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_seat.json)。
- Java 模型入口：[gray_seat.json](../../../src/generated/resources/assets/create/models/block/gray_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[gray_seat.json](../../../src/generated/resources/assets/create/models/item/gray_seat.json)。
- Java 状态：[gray_seat.json](../../../src/generated/resources/assets/create/blockstates/gray_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_seat` / block：[gray_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_seat.json)；几何引用 `geometry.createbedrock.p7_1_gray_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gray_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gray_seat.json)、[gray_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gray_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-green-seat"></a>
## 绿色坐垫（green_seat · 方块）

- 编号：`block:create:green_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_seat` → `createbedrock:green_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/green_seat.json)。
- Java 模型入口：[green_seat.json](../../../src/generated/resources/assets/create/models/block/green_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[green_seat.json](../../../src/generated/resources/assets/create/models/item/green_seat.json)。
- Java 状态：[green_seat.json](../../../src/generated/resources/assets/create/blockstates/green_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_seat` / block：[green_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_seat.json)；几何引用 `geometry.createbedrock.p7_1_green_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[green_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/green_seat.json)、[green_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/green_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-large-bogey"></a>
## 大转向架（large_bogey · 方块）

- 编号：`block:create:large_bogey`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:large_bogey` → `createbedrock:large_bogey`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[large_bogey.json](../../../src/generated/resources/data/create/.wiki/block_info/large_bogey.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[top.json](../../../src/main/resources/assets/create/models/block/track/bogey/top.json)。
- Java 状态：[large_bogey.json](../../../src/generated/resources/assets/create/blockstates/large_bogey.json)；4 个 variants / 0 个 multipart 条件项；axis=x/z，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:large_bogey` / block：[large_bogey.json](../../../bedrock/behavior_pack/blocks/large_bogey.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java 大转向架分别还原轮组/连杆，不能单纯放大小转向架。
3. 行为：检查适用轨道、车体连接、样式和转弯姿态；连杆相位与车轮角度一致。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-blue-seat"></a>
## 淡蓝色坐垫（light_blue_seat · 方块）

- 编号：`block:create:light_blue_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_seat` → `createbedrock:light_blue_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_seat.json)。
- Java 模型入口：[light_blue_seat.json](../../../src/generated/resources/assets/create/models/block/light_blue_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[light_blue_seat.json](../../../src/generated/resources/assets/create/models/item/light_blue_seat.json)。
- Java 状态：[light_blue_seat.json](../../../src/generated/resources/assets/create/blockstates/light_blue_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_seat` / block：[light_blue_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_seat.json)；几何引用 `geometry.createbedrock.p7_1_light_blue_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_blue_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_blue_seat.json)、[light_blue_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_blue_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-gray-seat"></a>
## 淡灰色坐垫（light_gray_seat · 方块）

- 编号：`block:create:light_gray_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_seat` → `createbedrock:light_gray_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_seat.json)。
- Java 模型入口：[light_gray_seat.json](../../../src/generated/resources/assets/create/models/block/light_gray_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[light_gray_seat.json](../../../src/generated/resources/assets/create/models/item/light_gray_seat.json)。
- Java 状态：[light_gray_seat.json](../../../src/generated/resources/assets/create/blockstates/light_gray_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_seat` / block：[light_gray_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_seat.json)；几何引用 `geometry.createbedrock.p7_1_light_gray_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_gray_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_gray_seat.json)、[light_gray_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_gray_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-lime-seat"></a>
## 黄绿色坐垫（lime_seat · 方块）

- 编号：`block:create:lime_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_seat` → `createbedrock:lime_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_seat.json)。
- Java 模型入口：[lime_seat.json](../../../src/generated/resources/assets/create/models/block/lime_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[lime_seat.json](../../../src/generated/resources/assets/create/models/item/lime_seat.json)。
- Java 状态：[lime_seat.json](../../../src/generated/resources/assets/create/blockstates/lime_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_seat` / block：[lime_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_seat.json)；几何引用 `geometry.createbedrock.p7_1_lime_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[lime_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/lime_seat.json)、[lime_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/lime_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-magenta-seat"></a>
## 品红色坐垫（magenta_seat · 方块）

- 编号：`block:create:magenta_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_seat` → `createbedrock:magenta_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_seat.json)。
- Java 模型入口：[magenta_seat.json](../../../src/generated/resources/assets/create/models/block/magenta_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[magenta_seat.json](../../../src/generated/resources/assets/create/models/item/magenta_seat.json)。
- Java 状态：[magenta_seat.json](../../../src/generated/resources/assets/create/blockstates/magenta_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_seat` / block：[magenta_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_seat.json)；几何引用 `geometry.createbedrock.p7_1_magenta_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[magenta_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/magenta_seat.json)、[magenta_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/magenta_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-orange-seat"></a>
## 橙色坐垫（orange_seat · 方块）

- 编号：`block:create:orange_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_seat` → `createbedrock:orange_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_seat.json)。
- Java 模型入口：[orange_seat.json](../../../src/generated/resources/assets/create/models/block/orange_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[orange_seat.json](../../../src/generated/resources/assets/create/models/item/orange_seat.json)。
- Java 状态：[orange_seat.json](../../../src/generated/resources/assets/create/blockstates/orange_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_seat` / block：[orange_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_seat.json)；几何引用 `geometry.createbedrock.p7_1_orange_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[orange_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/orange_seat.json)、[orange_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/orange_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pink-seat"></a>
## 粉红色坐垫（pink_seat · 方块）

- 编号：`block:create:pink_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_seat` → `createbedrock:pink_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_seat.json)。
- Java 模型入口：[pink_seat.json](../../../src/generated/resources/assets/create/models/block/pink_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[pink_seat.json](../../../src/generated/resources/assets/create/models/item/pink_seat.json)。
- Java 状态：[pink_seat.json](../../../src/generated/resources/assets/create/blockstates/pink_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_seat` / block：[pink_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_seat.json)；几何引用 `geometry.createbedrock.p7_1_pink_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pink_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/pink_seat.json)、[pink_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/pink_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-purple-seat"></a>
## 紫色坐垫（purple_seat · 方块）

- 编号：`block:create:purple_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_seat` → `createbedrock:purple_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_seat.json)。
- Java 模型入口：[purple_seat.json](../../../src/generated/resources/assets/create/models/block/purple_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[purple_seat.json](../../../src/generated/resources/assets/create/models/item/purple_seat.json)。
- Java 状态：[purple_seat.json](../../../src/generated/resources/assets/create/blockstates/purple_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_seat` / block：[purple_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_seat.json)；几何引用 `geometry.createbedrock.p7_1_purple_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[purple_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/purple_seat.json)、[purple_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/purple_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-red-seat"></a>
## 红色坐垫（red_seat · 方块）

- 编号：`block:create:red_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_seat` → `createbedrock:red_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/red_seat.json)。
- Java 模型入口：[red_seat.json](../../../src/generated/resources/assets/create/models/block/red_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[red_seat.json](../../../src/generated/resources/assets/create/models/item/red_seat.json)。
- Java 状态：[red_seat.json](../../../src/generated/resources/assets/create/blockstates/red_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_seat` / block：[red_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_seat.json)；几何引用 `geometry.createbedrock.p7_1_red_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[red_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/red_seat.json)、[red_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/red_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-small-bogey"></a>
## 小转向架（small_bogey · 方块）

- 编号：`block:create:small_bogey`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_bogey` → `createbedrock:small_bogey`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_bogey.json](../../../src/generated/resources/data/create/.wiki/block_info/small_bogey.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[top.json](../../../src/main/resources/assets/create/models/block/track/bogey/top.json)。
- Java 状态：[small_bogey.json](../../../src/generated/resources/assets/create/blockstates/small_bogey.json)；4 个 variants / 0 个 multipart 条件项；axis=x/z，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_bogey` / block：[small_bogey.json](../../../bedrock/behavior_pack/blocks/small_bogey.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对原版小转向架样式、轮径、轴距及车体连接点；轮转速来源于路径位移。
3. 行为：检查组装方向、轨距约束、转向/样式切换和拆卸存档。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-track"></a>
## 列车轨道（track · 方块）

- 编号：`block:create:track`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track` → `createbedrock:track`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[track.json](../../../src/generated/resources/data/create/.wiki/block_info/track.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[ascending.json](../../../src/main/resources/assets/create/models/block/track/ascending.json)、[cross_diag.json](../../../src/main/resources/assets/create/models/block/track/cross_diag.json)、[obj_track.json](../../../src/main/resources/assets/create/models/block/track/obj_track.json)、[cross_d2_xo.json](../../../src/main/resources/assets/create/models/block/track/cross_d2_xo.json)、[cross_d2_zo.json](../../../src/main/resources/assets/create/models/block/track/cross_d2_zo.json)；共 14 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[track.json](../../../src/generated/resources/assets/create/blockstates/track.json)；76 个 variants / 0 个 multipart 条件项；shape=ae/an/as/aw/cr_d/cr_ndx/cr_ndz/cr_o/cr_pdx/cr_pdz/nd/none/pd/te/tn/ts/tw/xo/zo，turn=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:track` / block：[track.json](../../../bedrock/behavior_pack/blocks/track.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)、[train-runtime.js](../../../bedrock/behavior_pack/scripts/trains/train-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track.json](../../../src/generated/resources/data/create/recipe/sequenced_assembly/track.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用 Java 直线/坡道/曲线轨形与枕木比例；路径和视觉共用曲线定义。
3. 行为：核对连接、铺轨消耗、拆轨拓扑更新及车站/信号挂接；曲线不只是视觉圆弧。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-track-observer"></a>
## 列车侦测器（track_observer · 方块）

- 编号：`block:create:track_observer`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_observer` → `createbedrock:track_observer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[track_observer.json](../../../src/generated/resources/data/create/.wiki/block_info/track_observer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[TrackObserverBlock.java](../../../src/main/java/com/simibubi/create/content/trains/observer/TrackObserverBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/track_observer/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/track_observer/block_powered.json)、[track_observer.json](../../../src/generated/resources/assets/create/models/item/track_observer.json)。
- Java 状态：[track_observer.json](../../../src/generated/resources/assets/create/blockstates/track_observer.json)；2 个 variants / 0 个 multipart 条件项；powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:track_observer` / block：[track_observer.json](../../../bedrock/behavior_pack/blocks/track_observer.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:powered`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_observer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_observer.json)、[track_observer_from_other_plates.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_observer_from_other_plates.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-track-signal"></a>
## 列车信号机（track_signal · 方块）

- 编号：`block:create:track_signal`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_signal` → `createbedrock:track_signal`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[track_signal.json](../../../src/generated/resources/data/create/.wiki/block_info/track_signal.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SignalBlock.java](../../../src/main/java/com/simibubi/create/content/trains/signal/SignalBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_cross_signal.json](../../../src/main/resources/assets/create/models/block/track_signal/block_cross_signal.json)、[block_entry_signal.json](../../../src/main/resources/assets/create/models/block/track_signal/block_entry_signal.json)、[track_signal.json](../../../src/generated/resources/assets/create/models/item/track_signal.json)、[item.json](../../../src/main/resources/assets/create/models/block/track_signal/item.json)。
- Java 状态：[track_signal.json](../../../src/generated/resources/assets/create/blockstates/track_signal.json)；4 个 variants / 0 个 multipart 条件项；powered=false/true，type=cross_signal/entry_signal。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:track_signal` / block：[track_signal.json](../../../bedrock/behavior_pack/blocks/track_signal.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:signal_state`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_signal.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_signal.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复信号灯几何与各灯色，绑定方向显示对应实际区段。
3. 行为：从轨道图分区及列车占用决定信号，而非距离近就红灯；站内外和冲突路径分测。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-track-station"></a>
## 列车站点（track_station · 方块）

- 编号：`block:create:track_station`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_station` → `createbedrock:track_station`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[track_station.json](../../../src/generated/resources/data/create/.wiki/block_info/track_station.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[StationBlock.java](../../../src/main/java/com/simibubi/create/content/trains/station/StationBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/track_station/block.json)、[track_station.json](../../../src/generated/resources/assets/create/models/item/track_station.json)、[item.json](../../../src/main/resources/assets/create/models/block/track_station/item.json)。
- Java 状态：[track_station.json](../../../src/generated/resources/assets/create/blockstates/track_station.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:track_station` / block：[track_station.json](../../../bedrock/behavior_pack/blocks/track_station.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[train-runtime.js](../../../bedrock/behavior_pack/scripts/trains/train-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_station.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_station.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对站牌/旗帜和绑定轨道位置，站名与方向提示可读。
3. 行为：对照列车组装、站名绑定、到站判定及时刻表等待，不以靠近站牌替代停站条件。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-white-seat"></a>
## 白色坐垫（white_seat · 方块）

- 编号：`block:create:white_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_seat` → `createbedrock:white_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/white_seat.json)。
- Java 模型入口：[white_seat.json](../../../src/generated/resources/assets/create/models/block/white_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[white_seat.json](../../../src/generated/resources/assets/create/models/item/white_seat.json)。
- Java 状态：[white_seat.json](../../../src/generated/resources/assets/create/blockstates/white_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_seat` / block：[white_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_seat.json)；几何引用 `geometry.createbedrock.p7_1_white_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[white_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/white_seat.json)、[white_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/white_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-yellow-seat"></a>
## 黄色坐垫（yellow_seat · 方块）

- 编号：`block:create:yellow_seat`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_seat` → `createbedrock:yellow_seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_seat.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_seat.json)。
- Java 模型入口：[yellow_seat.json](../../../src/generated/resources/assets/create/models/block/yellow_seat.json)、[seat.json](../../../src/main/resources/assets/create/models/block/seat.json)、[yellow_seat.json](../../../src/generated/resources/assets/create/models/item/yellow_seat.json)。
- Java 状态：[yellow_seat.json](../../../src/generated/resources/assets/create/blockstates/yellow_seat.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_seat` / block：[yellow_seat.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_seat.json)；几何引用 `geometry.createbedrock.p7_1_yellow_seat`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[yellow_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/yellow_seat.json)、[yellow_seat_from_other_seat.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/yellow_seat_from_other_seat.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
