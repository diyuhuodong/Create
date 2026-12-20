# 流体设备：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [黑色阀门手轮（black_valve_handle · 方块）](#object-block-create-black-valve-handle)
- [蓝色阀门手轮（blue_valve_handle · 方块）](#object-block-create-blue-valve-handle)
- [棕色阀门手轮（brown_valve_handle · 方块）](#object-block-create-brown-valve-handle)
- [巧克力（chocolate · 方块）](#object-block-create-chocolate)
- [铜阀门手轮（copper_valve_handle · 方块）](#object-block-create-copper-valve-handle)
- [创造流体储罐（creative_fluid_tank · 方块）](#object-block-create-creative-fluid-tank)
- [青色阀门手轮（cyan_valve_handle · 方块）](#object-block-create-cyan-valve-handle)
- [流体管道箱（encased_fluid_pipe · 方块）](#object-block-create-encased-fluid-pipe)
- [流体管道（fluid_pipe · 方块）](#object-block-create-fluid-pipe)
- [流体储罐（fluid_tank · 方块）](#object-block-create-fluid-tank)
- [流体阀门（fluid_valve · 方块）](#object-block-create-fluid-valve)
- [玻璃流体管道（glass_fluid_pipe · 方块）](#object-block-create-glass-fluid-pipe)
- [灰色阀门手轮（gray_valve_handle · 方块）](#object-block-create-gray-valve-handle)
- [绿色阀门手轮（green_valve_handle · 方块）](#object-block-create-green-valve-handle)
- [蜂蜜（honey · 方块）](#object-block-create-honey)
- [软管滑轮（hose_pulley · 方块）](#object-block-create-hose-pulley)
- [分液池（item_drain · 方块）](#object-block-create-item-drain)
- [淡蓝色阀门手轮（light_blue_valve_handle · 方块）](#object-block-create-light-blue-valve-handle)
- [淡灰色阀门手轮（light_gray_valve_handle · 方块）](#object-block-create-light-gray-valve-handle)
- [黄绿色阀门手轮（lime_valve_handle · 方块）](#object-block-create-lime-valve-handle)
- [品红色阀门手轮（magenta_valve_handle · 方块）](#object-block-create-magenta-valve-handle)
- [动力泵（mechanical_pump · 方块）](#object-block-create-mechanical-pump)
- [橙色阀门手轮（orange_valve_handle · 方块）](#object-block-create-orange-valve-handle)
- [粉红色阀门手轮（pink_valve_handle · 方块）](#object-block-create-pink-valve-handle)

<a id="object-block-create-black-valve-handle"></a>
## 黑色阀门手轮（black_valve_handle · 方块）

- 编号：`block:create:black_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:black_valve_handle` → `createbedrock:black_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[black_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/black_valve_handle.json)。
- Java 模型入口：[black_valve_handle.json](../../../src/generated/resources/assets/create/models/block/black_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[black_valve_handle.json](../../../src/generated/resources/assets/create/models/item/black_valve_handle.json)。
- Java 状态：[black_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/black_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:black_valve_handle` / block：[black_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[black_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/black_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-blue-valve-handle"></a>
## 蓝色阀门手轮（blue_valve_handle · 方块）

- 编号：`block:create:blue_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blue_valve_handle` → `createbedrock:blue_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blue_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/blue_valve_handle.json)。
- Java 模型入口：[blue_valve_handle.json](../../../src/generated/resources/assets/create/models/block/blue_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[blue_valve_handle.json](../../../src/generated/resources/assets/create/models/item/blue_valve_handle.json)。
- Java 状态：[blue_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/blue_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blue_valve_handle` / block：[blue_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blue_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/blue_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-brown-valve-handle"></a>
## 棕色阀门手轮（brown_valve_handle · 方块）

- 编号：`block:create:brown_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brown_valve_handle` → `createbedrock:brown_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brown_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/brown_valve_handle.json)。
- Java 模型入口：[brown_valve_handle.json](../../../src/generated/resources/assets/create/models/block/brown_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[brown_valve_handle.json](../../../src/generated/resources/assets/create/models/item/brown_valve_handle.json)。
- Java 状态：[brown_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/brown_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brown_valve_handle` / block：[brown_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brown_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/brown_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-chocolate"></a>
## 巧克力（chocolate · 方块）

- 编号：`block:create:chocolate`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chocolate` → `createbedrock:chocolate`、`createbedrock:chocolate_bucket`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[chocolate.json](../../../src/generated/resources/data/create/.wiki/block_info/chocolate.json)、[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：[chocolate.json](../../../src/generated/resources/assets/create/models/block/chocolate.json)。
- Java 状态：[chocolate.json](../../../src/generated/resources/assets/create/blockstates/chocolate.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:chocolate` / block：[chocolate.json](../../../bedrock/behavior_pack/blocks/chocolate.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:material_instances/*/render_method`、`/components/minecraft:geometry`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:chocolate_bucket` / item：[chocolate_bucket.json](../../../bedrock/behavior_pack/items/chocolate_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[fluid-tank-visuals.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-tank-visuals.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chocolate.json](../../../src/generated/resources/data/create/recipe/mixing/chocolate.json)、[chocolate_melting.json](../../../src/generated/resources/data/create/recipe/mixing/chocolate_melting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-copper-valve-handle"></a>
## 铜阀门手轮（copper_valve_handle · 方块）

- 编号：`block:create:copper_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_valve_handle` → `createbedrock:copper_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_valve_handle.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[copper_valve_handle.json](../../../src/generated/resources/assets/create/models/block/copper_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[copper_valve_handle.json](../../../src/generated/resources/assets/create/models/item/copper_valve_handle.json)。
- Java 状态：[copper_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/copper_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_valve_handle` / block：[copper_valve_handle.json](../../../bedrock/behavior_pack/blocks/copper_valve_handle.json)；几何引用 `geometry.createbedrock.hand_crank`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/copper_valve_handle.json)、[copper_valve_handle_from_others.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/copper_valve_handle_from_others.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-creative-fluid-tank"></a>
## 创造流体储罐（creative_fluid_tank · 方块）

- 编号：`block:create:creative_fluid_tank`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_fluid_tank` → `createbedrock:creative_fluid_tank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[creative_fluid_tank.json](../../../src/generated/resources/data/create/.wiki/block_info/creative_fluid_tank.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[creative_middle.json](../../../src/generated/resources/assets/create/models/block/creative_middle.json)、[block_middle.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_middle.json)、[creative_top.json](../../../src/generated/resources/assets/create/models/block/creative_top.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_top.json)、[creative_middle_window.json](../../../src/generated/resources/assets/create/models/block/creative_middle_window.json)；共 49 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[creative_fluid_tank.json](../../../src/generated/resources/assets/create/blockstates/creative_fluid_tank.json)；24 个 variants / 0 个 multipart 条件项；bottom=false/true，shape=plain/window/window_ne/window_nw/window_se/window_sw，top=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:creative_fluid_tank` / block：[creative_fluid_tank.json](../../../bedrock/behavior_pack/blocks/creative_fluid_tank.json)；几何引用 `geometry.createbedrock.fluid_tank`；状态字段 `createbedrock:fluid_type`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对创造水箱自身外壳与选择液体显示，不套普通水箱全部状态。
3. 行为：先核实原版无限供给/消纳及配置权限规则，与普通有限库存分开实现。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cyan-valve-handle"></a>
## 青色阀门手轮（cyan_valve_handle · 方块）

- 编号：`block:create:cyan_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cyan_valve_handle` → `createbedrock:cyan_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cyan_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/cyan_valve_handle.json)。
- Java 模型入口：[cyan_valve_handle.json](../../../src/generated/resources/assets/create/models/block/cyan_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[cyan_valve_handle.json](../../../src/generated/resources/assets/create/models/item/cyan_valve_handle.json)。
- Java 状态：[cyan_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/cyan_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cyan_valve_handle` / block：[cyan_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cyan_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cyan_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-encased-fluid-pipe"></a>
## 流体管道箱（encased_fluid_pipe · 方块）

- 编号：`block:create:encased_fluid_pipe`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_fluid_pipe` → `createbedrock:encased_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[encased_fluid_pipe.json](../../../src/generated/resources/data/create/.wiki/block_info/encased_fluid_pipe.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_flat.json](../../../src/main/resources/assets/create/models/block/encased_fluid_pipe/block_flat.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/encased_fluid_pipe/block_open.json)。
- Java 状态：[encased_fluid_pipe.json](../../../src/generated/resources/assets/create/blockstates/encased_fluid_pipe.json)；0 个 variants / 12 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:encased_fluid_pipe` / block：[encased_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/encased_fluid_pipe.json)；几何引用 `geometry.createbedrock.encased_fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-block-create-fluid-pipe"></a>
## 流体管道（fluid_pipe · 方块）

- 编号：`block:create:fluid_pipe`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_pipe` → `createbedrock:fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[fluid_pipe.json](../../../src/generated/resources/data/create/.wiki/block_info/fluid_pipe.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FluidPipeBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/FluidPipeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[lu_x.json](../../../src/generated/resources/assets/create/models/block/fluid_pipe/lu_x.json)、[core_x.json](../../../src/main/resources/assets/create/models/block/fluid_pipe/core_x.json)、[ru_x.json](../../../src/generated/resources/assets/create/models/block/fluid_pipe/ru_x.json)、[ld_x.json](../../../src/generated/resources/assets/create/models/block/fluid_pipe/ld_x.json)、[rd_x.json](../../../src/generated/resources/assets/create/models/block/fluid_pipe/rd_x.json)；共 35 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[fluid_pipe.json](../../../src/generated/resources/assets/create/blockstates/fluid_pipe.json)；0 个 variants / 30 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:fluid_pipe` / block：[fluid_pipe.json](../../../bedrock/behavior_pack/blocks/fluid_pipe.json)；几何引用 `geometry.createbedrock.fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_pipe.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_pipe.json)、[fluid_pipe_vertical.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_pipe_vertical.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-fluid-tank"></a>
## 流体储罐（fluid_tank · 方块）

- 编号：`block:create:fluid_tank`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_tank` → `createbedrock:fluid_tank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[fluid_tank.json](../../../src/generated/resources/data/create/.wiki/block_info/fluid_tank.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_middle.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_middle.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_top.json)、[block_middle_window.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_middle_window.json)、[block_top_window.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_top_window.json)、[block_middle_window_ne.json](../../../src/main/resources/assets/create/models/block/fluid_tank/block_middle_window_ne.json)；共 25 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[fluid_tank.json](../../../src/generated/resources/assets/create/blockstates/fluid_tank.json)；24 个 variants / 0 个 multipart 条件项；bottom=false/true，shape=plain/window/window_ne/window_nw/window_se/window_sw，top=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:fluid_tank` / block：[fluid_tank.json](../../../bedrock/behavior_pack/blocks/fluid_tank.json)；几何引用 `geometry.createbedrock.fluid_tank`、`geometry.createbedrock.fluid_tank_bottom`、`geometry.createbedrock.fluid_tank_middle`、`geometry.createbedrock.fluid_tank_top`、`geometry.createbedrock.fluid_tank_level_1`、`geometry.createbedrock.fluid_tank_level_2`、`geometry.createbedrock.fluid_tank_level_3`、`geometry.createbedrock.fluid_tank_level_4`、`geometry.createbedrock.fluid_tank_bottom_level_4`、`geometry.createbedrock.fluid_tank_middle_level_4`、`geometry.createbedrock.fluid_tank_top_level_1`、`geometry.createbedrock.fluid_tank_top_level_2`、`geometry.createbedrock.fluid_tank_top_level_3`、`geometry.createbedrock.fluid_tank_top_level_4`；状态字段 `createbedrock:tank_segment`、`createbedrock:fluid_level`、`createbedrock:fluid_kind`；permutation 17。 构建快照：25 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_tank.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_tank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：依据多格边角/中段模型恢复外壳和连续液面，视窗开关与材质独立。
3. 行为：统一多格结构主控、容量、合并/拆分及锅炉状态，拆分前后流体总量不丢不增。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-fluid-valve"></a>
## 流体阀门（fluid_valve · 方块）

- 编号：`block:create:fluid_valve`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_valve` → `createbedrock:fluid_valve`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[fluid_valve.json](../../../src/generated/resources/data/create/.wiki/block_info/fluid_valve.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[FluidValveBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/valve/FluidValveBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_horizontal_closed.json](../../../src/main/resources/assets/create/models/block/fluid_valve/block_horizontal_closed.json)、[block_vertical_closed.json](../../../src/main/resources/assets/create/models/block/fluid_valve/block_vertical_closed.json)、[block_horizontal_open.json](../../../src/main/resources/assets/create/models/block/fluid_valve/block_horizontal_open.json)、[block_vertical_open.json](../../../src/main/resources/assets/create/models/block/fluid_valve/block_vertical_open.json)、[fluid_valve.json](../../../src/generated/resources/assets/create/models/item/fluid_valve.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[fluid_valve.json](../../../src/generated/resources/assets/create/blockstates/fluid_valve.json)；48 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，enabled=false/true，facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:fluid_valve` / block：[fluid_valve.json](../../../bedrock/behavior_pack/blocks/fluid_valve.json)；几何引用 `geometry.createbedrock.fluid_valve`；状态字段 `createbedrock:open`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_valve.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_valve.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-glass-fluid-pipe"></a>
## 玻璃流体管道（glass_fluid_pipe · 方块）

- 编号：`block:create:glass_fluid_pipe`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:glass_fluid_pipe` → `createbedrock:glass_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[glass_fluid_pipe.json](../../../src/generated/resources/data/create/.wiki/block_info/glass_fluid_pipe.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GlassFluidPipeBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/GlassFluidPipeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[window.json](../../../src/main/resources/assets/create/models/block/fluid_pipe/window.json)。
- Java 状态：[glass_fluid_pipe.json](../../../src/generated/resources/assets/create/blockstates/glass_fluid_pipe.json)；6 个 variants / 0 个 multipart 条件项；alt=false/true，axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:glass_fluid_pipe` / block：[glass_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/glass_fluid_pipe.json)；几何引用 `geometry.createbedrock.glass_fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-block-create-gray-valve-handle"></a>
## 灰色阀门手轮（gray_valve_handle · 方块）

- 编号：`block:create:gray_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gray_valve_handle` → `createbedrock:gray_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gray_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/gray_valve_handle.json)。
- Java 模型入口：[gray_valve_handle.json](../../../src/generated/resources/assets/create/models/block/gray_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[gray_valve_handle.json](../../../src/generated/resources/assets/create/models/item/gray_valve_handle.json)。
- Java 状态：[gray_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/gray_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gray_valve_handle` / block：[gray_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gray_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gray_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-green-valve-handle"></a>
## 绿色阀门手轮（green_valve_handle · 方块）

- 编号：`block:create:green_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:green_valve_handle` → `createbedrock:green_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[green_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/green_valve_handle.json)。
- Java 模型入口：[green_valve_handle.json](../../../src/generated/resources/assets/create/models/block/green_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[green_valve_handle.json](../../../src/generated/resources/assets/create/models/item/green_valve_handle.json)。
- Java 状态：[green_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/green_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:green_valve_handle` / block：[green_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[green_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/green_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-honey"></a>
## 蜂蜜（honey · 方块）

- 编号：`block:create:honey`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:honey` → `createbedrock:honey`、`createbedrock:honey_bucket`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[honey.json](../../../src/generated/resources/data/create/.wiki/block_info/honey.json)、[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：[honey.json](../../../src/generated/resources/assets/create/models/block/honey.json)。
- Java 状态：[honey.json](../../../src/generated/resources/assets/create/blockstates/honey.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:honey` / block：[honey.json](../../../bedrock/behavior_pack/blocks/honey.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:material_instances/*/render_method`、`/components/minecraft:geometry`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:honey_bucket` / item：[honey_bucket.json](../../../bedrock/behavior_pack/items/honey_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[fluid-tank-visuals.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-tank-visuals.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[honey_bottle.json](../../../src/generated/resources/data/create/recipe/emptying/honey_bottle.json)、[honey.json](../../../src/generated/resources/data/create/recipe/mixing/honey.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-hose-pulley"></a>
## 软管滑轮（hose_pulley · 方块）

- 编号：`block:create:hose_pulley`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:hose_pulley` → `createbedrock:hose_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[hose_pulley.json](../../../src/generated/resources/data/create/.wiki/block_info/hose_pulley.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[HosePulleyBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/hosePulley/HosePulleyBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/hose_pulley/block.json)、[hose_pulley.json](../../../src/generated/resources/assets/create/models/item/hose_pulley.json)、[item.json](../../../src/main/resources/assets/create/models/block/hose_pulley/item.json)。
- Java 状态：[hose_pulley.json](../../../src/generated/resources/assets/create/blockstates/hose_pulley.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:hose_pulley` / block：[hose_pulley.json](../../../bedrock/behavior_pack/blocks/hose_pulley.json)；几何引用 `geometry.createbedrock.hose_pulley`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[hose_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/hose_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对卷筒、绳索、末端与液面位置，深度显示和实际取液坐标一致。
3. 行为：验证世界流体搜索/灌排边界与原版无限源判定；世界修改能力和性能先小场景验证。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-item-drain"></a>
## 分液池（item_drain · 方块）

- 编号：`block:create:item_drain`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_drain` → `createbedrock:item_drain`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[item_drain.json](../../../src/generated/resources/data/create/.wiki/block_info/item_drain.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ItemDrainBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/drain/ItemDrainBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[item_drain.json](../../../src/main/resources/assets/create/models/block/item_drain.json)、[item_drain.json](../../../src/generated/resources/assets/create/models/item/item_drain.json)。
- Java 状态：[item_drain.json](../../../src/generated/resources/assets/create/blockstates/item_drain.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:item_drain` / block：[item_drain.json](../../../bedrock/behavior_pack/blocks/item_drain.json)；几何引用 `geometry.createbedrock.item_drain`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_drain.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/item_drain.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对平台、排液过程与物品滑动位置；液体动画不代表数据已经提交。
3. 行为：对齐容器抽取、返回空容器、缓存容量、输出方向及堵塞恢复。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-light-blue-valve-handle"></a>
## 淡蓝色阀门手轮（light_blue_valve_handle · 方块）

- 编号：`block:create:light_blue_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_blue_valve_handle` → `createbedrock:light_blue_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_blue_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/light_blue_valve_handle.json)。
- Java 模型入口：[light_blue_valve_handle.json](../../../src/generated/resources/assets/create/models/block/light_blue_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[light_blue_valve_handle.json](../../../src/generated/resources/assets/create/models/item/light_blue_valve_handle.json)。
- Java 状态：[light_blue_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/light_blue_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_blue_valve_handle` / block：[light_blue_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_blue_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_blue_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-light-gray-valve-handle"></a>
## 淡灰色阀门手轮（light_gray_valve_handle · 方块）

- 编号：`block:create:light_gray_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:light_gray_valve_handle` → `createbedrock:light_gray_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[light_gray_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/light_gray_valve_handle.json)。
- Java 模型入口：[light_gray_valve_handle.json](../../../src/generated/resources/assets/create/models/block/light_gray_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[light_gray_valve_handle.json](../../../src/generated/resources/assets/create/models/item/light_gray_valve_handle.json)。
- Java 状态：[light_gray_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/light_gray_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:light_gray_valve_handle` / block：[light_gray_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[light_gray_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/light_gray_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-lime-valve-handle"></a>
## 黄绿色阀门手轮（lime_valve_handle · 方块）

- 编号：`block:create:lime_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lime_valve_handle` → `createbedrock:lime_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lime_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/lime_valve_handle.json)。
- Java 模型入口：[lime_valve_handle.json](../../../src/generated/resources/assets/create/models/block/lime_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[lime_valve_handle.json](../../../src/generated/resources/assets/create/models/item/lime_valve_handle.json)。
- Java 状态：[lime_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/lime_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lime_valve_handle` / block：[lime_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[lime_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/lime_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-magenta-valve-handle"></a>
## 品红色阀门手轮（magenta_valve_handle · 方块）

- 编号：`block:create:magenta_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:magenta_valve_handle` → `createbedrock:magenta_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[magenta_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/magenta_valve_handle.json)。
- Java 模型入口：[magenta_valve_handle.json](../../../src/generated/resources/assets/create/models/block/magenta_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[magenta_valve_handle.json](../../../src/generated/resources/assets/create/models/item/magenta_valve_handle.json)。
- Java 状态：[magenta_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/magenta_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:magenta_valve_handle` / block：[magenta_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[magenta_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/magenta_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-mechanical-pump"></a>
## 动力泵（mechanical_pump · 方块）

- 编号：`block:create:mechanical_pump`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_pump` → `createbedrock:mechanical_pump`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_pump.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_pump.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PumpBlock.java](../../../src/main/java/com/simibubi/create/content/fluids/pump/PumpBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_pump/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/block.json)、[mechanical_pump.json](../../../src/generated/resources/assets/create/models/item/mechanical_pump.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_pump/item.json)。
- Java 状态：[mechanical_pump.json](../../../src/generated/resources/assets/create/blockstates/mechanical_pump.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_pump` / block：[mechanical_pump.json](../../../bedrock/behavior_pack/blocks/mechanical_pump.json)；几何引用 `geometry.createbedrock.mechanical_pump`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_pump.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_pump.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：固定泵壳与转子分层，进出口和转轴方向明确。
3. 行为：对照正反转流向、作用范围、管网分支和断管，统一转速与实际输送能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-orange-valve-handle"></a>
## 橙色阀门手轮（orange_valve_handle · 方块）

- 编号：`block:create:orange_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:orange_valve_handle` → `createbedrock:orange_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[orange_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/orange_valve_handle.json)。
- Java 模型入口：[orange_valve_handle.json](../../../src/generated/resources/assets/create/models/block/orange_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[orange_valve_handle.json](../../../src/generated/resources/assets/create/models/item/orange_valve_handle.json)。
- Java 状态：[orange_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/orange_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:orange_valve_handle` / block：[orange_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[orange_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/orange_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-pink-valve-handle"></a>
## 粉红色阀门手轮（pink_valve_handle · 方块）

- 编号：`block:create:pink_valve_handle`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pink_valve_handle` → `createbedrock:pink_valve_handle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pink_valve_handle.json](../../../src/generated/resources/data/create/.wiki/block_info/pink_valve_handle.json)。
- Java 模型入口：[pink_valve_handle.json](../../../src/generated/resources/assets/create/models/block/pink_valve_handle.json)、[valve_handle.json](../../../src/main/resources/assets/create/models/block/valve_handle.json)、[pink_valve_handle.json](../../../src/generated/resources/assets/create/models/item/pink_valve_handle.json)。
- Java 状态：[pink_valve_handle.json](../../../src/generated/resources/assets/create/blockstates/pink_valve_handle.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pink_valve_handle` / block：[pink_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pink_valve_handle_from_other_valve_handle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/pink_valve_handle_from_other_valve_handle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
