# 流体设备：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [移动式流体接口（portable_fluid_interface · 方块）](#object-block-create-portable-fluid-interface)
- [紫色阀门手轮（purple_valve_handle · 方块）](#object-block-create-purple-valve-handle)
- [红色阀门手轮（red_valve_handle · 方块）](#object-block-create-red-valve-handle)
- [智能流体管道（smart_fluid_pipe · 方块）](#object-block-create-smart-fluid-pipe)
- [注液器（spout · 方块）](#object-block-create-spout)
- [白色阀门手轮（white_valve_handle · 方块）](#object-block-create-white-valve-handle)
- [黄色阀门手轮（yellow_valve_handle · 方块）](#object-block-create-yellow-valve-handle)

<a id="object-block-create-portable-fluid-interface"></a>
## 移动式流体接口（portable_fluid_interface · 方块）

- 编号：`block:create:portable_fluid_interface`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:portable_fluid_interface` → `createbedrock:portable_fluid_interface`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[portable_fluid_interface.json](../../../src/generated/resources/data/create/.wiki/block_info/portable_fluid_interface.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/portable_fluid_interface/block.json)、[portable_fluid_interface.json](../../../src/generated/resources/assets/create/models/item/portable_fluid_interface.json)、[item.json](../../../src/main/resources/assets/create/models/block/portable_fluid_interface/item.json)。
- Java 状态：[portable_fluid_interface.json](../../../src/generated/resources/assets/create/blockstates/portable_fluid_interface.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:portable_fluid_interface` / block：[portable_fluid_interface.json](../../../bedrock/behavior_pack/blocks/portable_fluid_interface.json)；几何引用 `geometry.createbedrock.portable_fluid_interface`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[portable_fluid_interface.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/portable_fluid_interface.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-purple-valve-handle"></a>
## 紫色阀门手轮（purple_valve_handle · 方块）

- 编号：`block:create:purple_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_valve_handle` → `createbedrock:purple_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_valve_handle.json)。
- Java 模型入口：[purple_valve_handle.json](../../../src/generated/resources/assets/create/models/block/purple_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[purple_valve_handle.json](../../../src/generated/resources/assets/create/models/item/purple_valve_handle.json)。
- Java 状态：[purple_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/purple_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_valve_handle` / block：[purple_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[purple_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/purple_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-red-valve-handle"></a>
## 红色阀门手轮（red_valve_handle · 方块）

- 编号：`block:create:red_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_valve_handle` → `createbedrock:red_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/red_valve_handle.json)。
- Java 模型入口：[red_valve_handle.json](../../../src/generated/resources/assets/create/models/block/red_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[red_valve_handle.json](../../../src/generated/resources/assets/create/models/item/red_valve_handle.json)。
- Java 状态：[red_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/red_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_valve_handle` / block：[red_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[red_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/red_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-smart-fluid-pipe"></a>
## 智能流体管道（smart_fluid_pipe · 方块）

- 编号：`block:create:smart_fluid_pipe`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:smart_fluid_pipe` → `createbedrock:smart_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[smart_fluid_pipe.json](../../../src/generated/resources/data/create/.wiki/block_info/smart_fluid_pipe.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SmartFluidPipeBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/SmartFluidPipeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/smart_fluid_pipe/block.json)、[smart_fluid_pipe.json](../../../src/generated/resources/assets/create/models/item/smart_fluid_pipe.json)、[item.json](../../../src/main/resources/assets/create/models/block/smart_fluid_pipe/item.json)。
- Java 状态：[smart_fluid_pipe.json](../../../src/generated/resources/assets/create/blockstates/smart_fluid_pipe.json)；24 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:smart_fluid_pipe` / block：[smart_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/smart_fluid_pipe.json)；几何引用 `geometry.createbedrock.smart_fluid_pipe`；状态字段 `createbedrock:fluid_filter`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[smart_fluid_pipe.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/smart_fluid_pipe.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-spout"></a>
## 注液器（spout · 方块）

- 编号：`block:create:spout`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:spout` → `createbedrock:spout`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[spout.json](../../../src/generated/resources/data/create/.wiki/block_info/spout.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SpoutBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/spout/SpoutBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/spout/block.json)、[spout.json](../../../src/generated/resources/assets/create/models/item/spout.json)、[item.json](../../../src/main/resources/assets/create/models/block/spout/item.json)。
- Java 状态：[spout.json](../../../src/generated/resources/assets/create/blockstates/spout.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:spout` / block：[spout.json](../../../bedrock/behavior_pack/blocks/spout.json)；几何引用 `geometry.createbedrock.spout`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[interaction-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/interaction-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[spout.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/spout.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复储液/喷口和倾倒过程，流体颜色与当前内容一致。
3. 行为：核对灌装配方、单次液量、物品暂停和非物品目标交互；中断后不得双扣或双产。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-white-valve-handle"></a>
## 白色阀门手轮（white_valve_handle · 方块）

- 编号：`block:create:white_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_valve_handle` → `createbedrock:white_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/white_valve_handle.json)。
- Java 模型入口：[white_valve_handle.json](../../../src/generated/resources/assets/create/models/block/white_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[white_valve_handle.json](../../../src/generated/resources/assets/create/models/item/white_valve_handle.json)。
- Java 状态：[white_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/white_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_valve_handle` / block：[white_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[white_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/white_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-yellow-valve-handle"></a>
## 黄色阀门手轮（yellow_valve_handle · 方块）

- 编号：`block:create:yellow_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_valve_handle` → `createbedrock:yellow_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_valve_handle.json)。
- Java 模型入口：[yellow_valve_handle.json](../../../src/generated/resources/assets/create/models/block/yellow_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[yellow_valve_handle.json](../../../src/generated/resources/assets/create/models/item/yellow_valve_handle.json)。
- Java 状态：[yellow_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/yellow_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_valve_handle` / block：[yellow_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[yellow_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/yellow_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。
3. 行为：统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
