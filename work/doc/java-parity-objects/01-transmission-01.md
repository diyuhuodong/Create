# 基础传动：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

齿轮箱实施更新：0.1.90 补齐上下/南北半轴坐标、负方向旋转及相位、旧记录轴向同步和扳手失败回滚；0.1.92 改为整体视觉实体，并通过本轮 Windows 外观样板。参见 [复查记录](../../../bedrock/docs/gearbox-audit-0.1.90.md) 和 [B 阶段实施方案](../create-bedrock-stage-b-transmission-plan.md)。Realm/PS 仍需独立验收。

包覆传动杆实施更新：0.1.93 已将安山/黄铜传动杆箱改为“固定 Java 机壳 + 旋转 Java 传动杆”的整体实体，并接通机壳包覆、潜行扳手拆壳、轴向保留和失败回滚；自动测试、构建与包校验通过，Windows 实机待验。参见 [0.1.93 实施记录](../../../bedrock/docs/encased-shaft-java-parity-0.1.93.md)。

包覆齿轮与金属梁实施更新：`0.1.95` 已把四种包覆大小齿轮和金属梁包住的传动杆接入 Java 原模型整体骨架、原位形成入口、扳手行为、分离掉落及动力端口；777 项测试、构建和包校验通过，Windows/Realm/PS 均仍待实机。参见 [0.1.95 实施记录](../../../bedrock/docs/encased-transmission-java-parity-0.1.95.md)。

## 本册目录

- [可调节链式传动箱（adjustable_chain_gearshift · 方块）](#object-block-create-adjustable-chain-gearshift)
- [安山齿轮箱（andesite_encased_cogwheel · 方块）](#object-block-create-andesite-encased-cogwheel)
- [安山大齿轮箱（andesite_encased_large_cogwheel · 方块）](#object-block-create-andesite-encased-large-cogwheel)
- [安山传动杆箱（andesite_encased_shaft · 方块）](#object-block-create-andesite-encased-shaft)
- [传送带（belt · 方块）](#object-block-create-belt)
- [黄铜齿轮箱（brass_encased_cogwheel · 方块）](#object-block-create-brass-encased-cogwheel)
- [黄铜大齿轮箱（brass_encased_large_cogwheel · 方块）](#object-block-create-brass-encased-large-cogwheel)
- [黄铜传动杆箱（brass_encased_shaft · 方块）](#object-block-create-brass-encased-shaft)
- [离合器（clutch · 方块）](#object-block-create-clutch)
- [齿轮（cogwheel · 方块）](#object-block-create-cogwheel)
- [链式传动箱（encased_chain_drive · 方块）](#object-block-create-encased-chain-drive)
- [十字齿轮箱（gearbox · 方块）](#object-block-create-gearbox)
- [反转齿轮箱（gearshift · 方块）](#object-block-create-gearshift)
- [大齿轮（large_cogwheel · 方块）](#object-block-create-large-cogwheel)
- [金属梁包住的传动杆（metal_girder_encased_shaft · 方块）](#object-block-create-metal-girder-encased-shaft)
- [动力曲轴（powered_shaft · 方块）](#object-block-create-powered-shaft)
- [转速控制器（rotation_speed_controller · 方块）](#object-block-create-rotation-speed-controller)
- [可编程齿轮箱（sequenced_gearshift · 方块）](#object-block-create-sequenced-gearshift)
- [传动杆（shaft · 方块）](#object-block-create-shaft)
- [传送带（belt_connector · 物品）](#object-item-create-belt-connector)
- [竖直十字齿轮箱（vertical_gearbox · 物品）](#object-item-create-vertical-gearbox)

<a id="object-block-create-adjustable-chain-gearshift"></a>
## 可调节链式传动箱（adjustable_chain_gearshift · 方块）

- 编号：`block:create:adjustable_chain_gearshift`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：定义已扫描；精确差异待审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:adjustable_chain_gearshift` → `createbedrock:adjustable_chain_gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[adjustable_chain_gearshift.json](../../../src/generated/resources/data/create/.wiki/block_info/adjustable_chain_gearshift.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ChainGearshiftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/chainDrive/ChainGearshiftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[adjustable_chain_gearshift_end_horizontal.json](../../../src/generated/resources/assets/create/models/block/adjustable_chain_gearshift_end_horizontal.json)、[end_horizontal.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/end_horizontal.json)、[adjustable_chain_gearshift_end_horizontal_powered.json](../../../src/generated/resources/assets/create/models/block/adjustable_chain_gearshift_end_horizontal_powered.json)、[adjustable_chain_gearshift_middle_horizontal.json](../../../src/generated/resources/assets/create/models/block/adjustable_chain_gearshift_middle_horizontal.json)、[middle_horizontal.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/middle_horizontal.json)；共 17 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[adjustable_chain_gearshift.json](../../../src/generated/resources/assets/create/blockstates/adjustable_chain_gearshift.json)；48 个 variants / 0 个 multipart 条件项；axis=x/y/z，axis_along_first=false/true，part=end/middle/none/start，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:adjustable_chain_gearshift` / block：[adjustable_chain_gearshift.json](../../../bedrock/behavior_pack/blocks/adjustable_chain_gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[adjustable_chain_gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/adjustable_chain_gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按 Java end/middle/start、轴及 powered 状态恢复壳体和连接，不能只显示轴模型。
3. 行为：对照模拟信号到倍率的映射、链中传播和可输入端口；边界信号与多段链逐项验证。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-encased-cogwheel"></a>
## 安山齿轮箱（andesite_encased_cogwheel · 方块）

- 编号：`block:create:andesite_encased_cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_encased_cogwheel` → `createbedrock:andesite_encased_cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_encased_cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_encased_cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[andesite_encased_cogwheel.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_cogwheel.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_cogwheel/block.json)、[andesite_encased_cogwheel_top.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_cogwheel_top.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/encased_cogwheel/block_top.json)、[andesite_encased_cogwheel_bottom.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_cogwheel_bottom.json)；共 10 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_encased_cogwheel.json](../../../src/generated/resources/assets/create/blockstates/andesite_encased_cogwheel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，bottom_shaft=false/true，top_shaft=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_encased_cogwheel` 已使用 Java 固定机壳、旋转无轴齿轮和两端可选半轴的整体视觉；状态为轴向、`top_shaft`、`bottom_shaft` 与视觉就绪。通过安山机壳原位包覆普通小齿轮获得，破坏掉落普通小齿轮。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-encased-large-cogwheel"></a>
## 安山大齿轮箱（andesite_encased_large_cogwheel · 方块）

- 编号：`block:create:andesite_encased_large_cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_encased_large_cogwheel` → `createbedrock:andesite_encased_large_cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_encased_large_cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_encased_large_cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[andesite_encased_large_cogwheel.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_large_cogwheel.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_large_cogwheel/block.json)、[andesite_encased_large_cogwheel_top.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_large_cogwheel_top.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/encased_large_cogwheel/block_top.json)、[andesite_encased_large_cogwheel_bottom.json](../../../src/generated/resources/assets/create/models/block/andesite_encased_large_cogwheel_bottom.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[andesite_encased_large_cogwheel.json](../../../src/generated/resources/assets/create/blockstates/andesite_encased_large_cogwheel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，bottom_shaft=false/true，top_shaft=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_encased_large_cogwheel` 已使用 Java 固定机壳、旋转无轴大齿轮和两端可选半轴的整体视觉；保留大齿轮 11.25° 相位与 2:1 传动规则，通过安山机壳原位包覆普通大齿轮获得。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-andesite-encased-shaft"></a>
## 安山传动杆箱（andesite_encased_shaft · 方块）

- 编号：`block:create:andesite_encased_shaft`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_encased_shaft` → `createbedrock:andesite_encased_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_encased_shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_encased_shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_andesite.json](../../../src/main/resources/assets/create/models/block/encased_shaft/block_andesite.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_shaft/block.json)、[andesite_encased_shaft.json](../../../src/generated/resources/assets/create/models/item/andesite_encased_shaft.json)、[item_andesite.json](../../../src/main/resources/assets/create/models/block/encased_shaft/item_andesite.json)、[item.json](../../../src/main/resources/assets/create/models/block/encased_shaft/item.json)。
- Java 状态：[andesite_encased_shaft.json](../../../src/generated/resources/assets/create/blockstates/andesite_encased_shaft.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_encased_shaft` / block：[andesite_encased_shaft.json](../../../bedrock/behavior_pack/blocks/andesite_encased_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-belt"></a>
## 传送带（belt · 方块）

- 编号：`block:create:belt`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:belt` → `createbedrock:belt`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[belt.json](../../../src/generated/resources/data/create/.wiki/block_info/belt.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BeltBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/belt/BeltBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[particle.json](../../../src/main/resources/assets/create/models/block/belt/particle.json)、[diagonal_start.json](../../../src/main/resources/assets/create/models/block/belt_casing/diagonal_start.json)、[horizontal_end.json](../../../src/main/resources/assets/create/models/block/belt_casing/horizontal_end.json)、[sideways_end.json](../../../src/main/resources/assets/create/models/block/belt_casing/sideways_end.json)、[diagonal_end.json](../../../src/main/resources/assets/create/models/block/belt_casing/diagonal_end.json)；共 13 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[belt.json](../../../src/generated/resources/assets/create/blockstates/belt.json)；320 个 variants / 0 个 multipart 条件项；casing=false/true，facing=east/north/south/west，part=end/middle/pulley/start，slope=downward/horizontal/sideways/upward/vertical，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:belt` / block：[belt.json](../../../bedrock/behavior_pack/blocks/belt.json)；几何引用 `geometry.createbedrock.belt`、`geometry.createbedrock.belt_start`、`geometry.createbedrock.belt_end`；状态字段 `createbedrock:belt_segment`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：分离端部/中段、辊轴、带面和物品层；坡度、壳体与方向来自相同状态。
3. 行为：对照连接长度/坡度规则、传输方向、物品间距、堵塞、分流以及加工暂停/恢复。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-encased-cogwheel"></a>
## 黄铜齿轮箱（brass_encased_cogwheel · 方块）

- 编号：`block:create:brass_encased_cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_encased_cogwheel` → `createbedrock:brass_encased_cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_encased_cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_encased_cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[brass_encased_cogwheel.json](../../../src/generated/resources/assets/create/models/block/brass_encased_cogwheel.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_cogwheel/block.json)、[brass_encased_cogwheel_top.json](../../../src/generated/resources/assets/create/models/block/brass_encased_cogwheel_top.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/encased_cogwheel/block_top.json)、[brass_encased_cogwheel_bottom.json](../../../src/generated/resources/assets/create/models/block/brass_encased_cogwheel_bottom.json)；共 10 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_encased_cogwheel.json](../../../src/generated/resources/assets/create/blockstates/brass_encased_cogwheel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，bottom_shaft=false/true，top_shaft=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_encased_cogwheel` 已使用 Java 黄铜固定机壳、旋转无轴齿轮和两端可选半轴的整体视觉；通过黄铜机壳原位包覆普通小齿轮获得，轴端和扳手规则与安山变体共用同一契约。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-encased-large-cogwheel"></a>
## 黄铜大齿轮箱（brass_encased_large_cogwheel · 方块）

- 编号：`block:create:brass_encased_large_cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_encased_large_cogwheel` → `createbedrock:brass_encased_large_cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_encased_large_cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_encased_large_cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[brass_encased_large_cogwheel.json](../../../src/generated/resources/assets/create/models/block/brass_encased_large_cogwheel.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_large_cogwheel/block.json)、[brass_encased_large_cogwheel_top.json](../../../src/generated/resources/assets/create/models/block/brass_encased_large_cogwheel_top.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/encased_large_cogwheel/block_top.json)、[brass_encased_large_cogwheel_bottom.json](../../../src/generated/resources/assets/create/models/block/brass_encased_large_cogwheel_bottom.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[brass_encased_large_cogwheel.json](../../../src/generated/resources/assets/create/blockstates/brass_encased_large_cogwheel.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，bottom_shaft=false/true，top_shaft=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_encased_large_cogwheel` 已使用 Java 黄铜固定机壳、旋转无轴大齿轮和两端可选半轴的整体视觉；保留大齿轮相位、倍率、轴端门控和原位拆壳规则。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-brass-encased-shaft"></a>
## 黄铜传动杆箱（brass_encased_shaft · 方块）

- 编号：`block:create:brass_encased_shaft`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_encased_shaft` → `createbedrock:brass_encased_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_encased_shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_encased_shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_brass.json](../../../src/main/resources/assets/create/models/block/encased_shaft/block_brass.json)、[block.json](../../../src/main/resources/assets/create/models/block/encased_shaft/block.json)、[brass_encased_shaft.json](../../../src/generated/resources/assets/create/models/item/brass_encased_shaft.json)、[item_brass.json](../../../src/main/resources/assets/create/models/block/encased_shaft/item_brass.json)、[item.json](../../../src/main/resources/assets/create/models/block/encased_shaft/item.json)。
- Java 状态：[brass_encased_shaft.json](../../../src/generated/resources/assets/create/blockstates/brass_encased_shaft.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_encased_shaft` / block：[brass_encased_shaft.json](../../../bedrock/behavior_pack/blocks/brass_encased_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-clutch"></a>
## 离合器（clutch · 方块）

- 编号：`block:create:clutch`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clutch` → `createbedrock:clutch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[clutch.json](../../../src/generated/resources/data/create/.wiki/block_info/clutch.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ClutchBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/ClutchBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/clutch/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/gearshift/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/clutch/block_powered.json)、[clutch.json](../../../src/generated/resources/assets/create/models/item/clutch.json)、[item.json](../../../src/main/resources/assets/create/models/block/clutch/item.json)。
- Java 状态：[clutch.json](../../../src/generated/resources/assets/create/blockstates/clutch.json)；6 个 variants / 0 个 multipart 条件项；axis=x/y/z，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:clutch` / block：[clutch.json](../../../bedrock/behavior_pack/blocks/clutch.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:enabled`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clutch.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/clutch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：壳体固定，两端轴分别取实际网络相位；断开时不能用一个骨骼强迫两端同转。
3. 行为：按 Java 红石状态接通/断开传动边；验证输入仍转但输出停止及再次接通后的网络恢复。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-cogwheel"></a>
## 齿轮（cogwheel · 方块）

- 编号：`block:create:cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：已确认使用旧通用动画；模型精确差异尚待对照。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cogwheel` → `createbedrock:cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[cogwheel.json](../../../src/main/resources/assets/create/models/block/cogwheel.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)、[cogwheel.json](../../../src/generated/resources/assets/create/models/item/cogwheel.json)。
- Java 状态：[cogwheel.json](../../../src/generated/resources/assets/create/blockstates/cogwheel.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cogwheel` / block：[cogwheel.json](../../../bedrock/behavior_pack/blocks/cogwheel.json)；几何引用 `geometry.createbedrock.cogwheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cogwheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cogwheel.json)、[cogwheel.json](../../../src/generated/resources/data/create/recipe/deploying/cogwheel.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对原版小齿轮轮廓、齿数、轴心和固定相位偏移；消除重面，禁止让壳/轴分别漂移。
3. 行为：同轴与平行小齿轮啮合分别比对，邻接方向不凭外观推断；检查与大齿轮的比例和符号。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-encased-chain-drive"></a>
## 链式传动箱（encased_chain_drive · 方块）

- 编号：`block:create:encased_chain_drive`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：定义已扫描；精确差异待审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_chain_drive` → `createbedrock:encased_chain_drive`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[encased_chain_drive.json](../../../src/generated/resources/data/create/.wiki/block_info/encased_chain_drive.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ChainDriveBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/chainDrive/ChainDriveBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[end_horizontal.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/end_horizontal.json)、[middle_horizontal.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/middle_horizontal.json)、[single.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/single.json)、[end_vertical.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/end_vertical.json)、[middle_vertical.json](../../../src/main/resources/assets/create/models/block/encased_chain_drive/middle_vertical.json)；共 7 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[encased_chain_drive.json](../../../src/generated/resources/assets/create/blockstates/encased_chain_drive.json)；24 个 variants / 0 个 multipart 条件项；axis=x/y/z，axis_along_first=false/true，part=end/middle/none/start。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:encased_chain_drive` / block：[encased_chain_drive.json](../../../bedrock/behavior_pack/blocks/encased_chain_drive.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[encased_chain_drive.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/encased_chain_drive.json)、[encased_chain_drive_from_zinc.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/encased_chain_drive_from_zinc.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 链式传动端/中段模型构造连接壳体，朝向与链所在平面一致。
3. 行为：核对相邻链箱连接条件、方向和切断后的网络拆分。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gearbox"></a>
## 十字齿轮箱（gearbox · 方块）

- 编号：`block:create:gearbox`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：0.1.89 已按 Java 实现壳体、物品模型、四根动态半轴、四端口符号和扳手变轴；专项自动测试通过，Windows/Realm/PS 待验。
- 映射：`create:gearbox` → `createbedrock:gearbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gearbox.json](../../../src/generated/resources/data/create/.wiki/block_info/gearbox.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GearboxBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/gearbox/GearboxBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/gearbox/block.json)、[gearbox.json](../../../src/generated/resources/assets/create/models/item/gearbox.json)、[item.json](../../../src/main/resources/assets/create/models/block/gearbox/item.json)。
- Java 状态：[gearbox.json](../../../src/generated/resources/assets/create/blockstates/gearbox.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gearbox` / block：[gearbox.json](../../../bedrock/behavior_pack/blocks/gearbox.json)；世界几何 `geometry.createbedrock.gearbox`，物品几何 `geometry.createbedrock.gearbox_item`；四端口由整体动态实体渲染，专项见 `tests/gearbox-parity.test.mjs`。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gearbox.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearbox.json)、[gearbox_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearbox_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复上下盖、内缩中段、逐面纹理及各有效输出面的半轴；壳体不随动力转。
3. 行为：按 Java AXIS 排除两面、保留四面端口；追踪每个输入面的输出符号及转向/拾取行为。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gearshift"></a>
## 反转齿轮箱（gearshift · 方块）

- 编号：`block:create:gearshift`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gearshift` → `createbedrock:gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gearshift.json](../../../src/generated/resources/data/create/.wiki/block_info/gearshift.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GearshiftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/GearshiftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/gearshift/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/gearshift/block_powered.json)、[gearshift.json](../../../src/generated/resources/assets/create/models/item/gearshift.json)、[item.json](../../../src/main/resources/assets/create/models/block/gearshift/item.json)。
- Java 状态：[gearshift.json](../../../src/generated/resources/assets/create/blockstates/gearshift.json)；6 个 variants / 0 个 multipart 条件项；axis=x/y/z，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gearshift` / block：[gearshift.json](../../../bedrock/behavior_pack/blocks/gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对两端轴与壳体，输出端旋转方向由传动符号决定。
3. 行为：红石翻转时重算传动方向，不能只把动画倒播；核对过载和相邻多源。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-large-cogwheel"></a>
## 大齿轮（large_cogwheel · 方块）

- 编号：`block:create:large_cogwheel`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：已确认使用旧通用动画；需单独审核大齿轮。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:large_cogwheel` → `createbedrock:large_cogwheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[large_cogwheel.json](../../../src/generated/resources/data/create/.wiki/block_info/large_cogwheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[large_cogwheel.json](../../../src/main/resources/assets/create/models/block/large_cogwheel.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)、[large_cogwheel.json](../../../src/generated/resources/assets/create/models/item/large_cogwheel.json)。
- Java 状态：[large_cogwheel.json](../../../src/generated/resources/assets/create/blockstates/large_cogwheel.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:large_cogwheel` / block：[large_cogwheel.json](../../../bedrock/behavior_pack/blocks/large_cogwheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[large_cogwheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/large_cogwheel.json)、[large_cogwheel_from_little.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/large_cogwheel_from_little.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：直接解析 Java 大齿轮模型和 partial；保持跨格比例，不套放大小齿轮模型。
3. 行为：核对大小啮合与原版支持的轴间连接；测试相位、调速器接口和包覆后端口。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-metal-girder-encased-shaft"></a>
## 金属梁包住的传动杆（metal_girder_encased_shaft · 方块）

- 编号：`block:create:metal_girder_encased_shaft`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:metal_girder_encased_shaft` → `createbedrock:metal_girder_encased_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[metal_girder_encased_shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/metal_girder_encased_shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GirderEncasedShaftBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/girder/GirderEncasedShaftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/metal_girder_encased_shaft/block.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/metal_girder_encased_shaft/block_top.json)、[block_bottom.json](../../../src/main/resources/assets/create/models/block/metal_girder_encased_shaft/block_bottom.json)。
- Java 状态：[metal_girder_encased_shaft.json](../../../src/generated/resources/assets/create/blockstates/metal_girder_encased_shaft.json)；0 个 variants / 4 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:metal_girder_encased_shaft` 已使用 Java `block/block_top/block_bottom` 金属梁模型与旋转传动杆的整体视觉；只允许水平轴，通过在金属梁上使用传动杆形成，普通扳手恢复垂直于轴的金属梁并返还传动杆，潜行扳手或破坏分别回收金属梁与传动杆。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-powered-shaft"></a>
## 动力曲轴（powered_shaft · 方块）

- 编号：`block:create:powered_shaft`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:powered_shaft` → `createbedrock:powered_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[powered_shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/powered_shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PoweredShaftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/steamEngine/PoweredShaftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[powered_shaft.json](../../../src/main/resources/assets/create/models/block/powered_shaft.json)。
- Java 状态：[powered_shaft.json](../../../src/generated/resources/assets/create/blockstates/powered_shaft.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:powered_shaft` / block：[powered_shaft.json](../../../bedrock/behavior_pack/blocks/powered_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。
3. 行为：从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rotation-speed-controller"></a>
## 转速控制器（rotation_speed_controller · 方块）

- 编号：`block:create:rotation_speed_controller`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：现有定义包含轴向输入和上方大齿轮输出；仍需原版场景对照。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rotation_speed_controller` → `createbedrock:rotation_speed_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rotation_speed_controller.json](../../../src/generated/resources/data/create/.wiki/block_info/rotation_speed_controller.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SpeedControllerBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/speedController/SpeedControllerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/rotation_speed_controller/block.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)、[rotation_speed_controller.json](../../../src/generated/resources/assets/create/models/item/rotation_speed_controller.json)、[item.json](../../../src/main/resources/assets/create/models/block/rotation_speed_controller/item.json)、[block.json](../../../src/main/resources/assets/create/models/block/block.json)。
- Java 状态：[rotation_speed_controller.json](../../../src/generated/resources/assets/create/blockstates/rotation_speed_controller.json)；2 个 variants / 0 个 multipart 条件项；axis=x/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rotation_speed_controller` / block：[rotation_speed_controller.json](../../../bedrock/behavior_pack/blocks/rotation_speed_controller.json)；几何引用 `geometry.createbedrock.redstone_rotation_speed_controller`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rotation_speed_controller.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/rotation_speed_controller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原壳体、接口和数值区域；上方大齿轮不是任意装饰实体。
3. 行为：保持其为传动设备而非独立动力源，验证设定速度、转向、应力来源、多源连接和拆除上方齿轮。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-sequenced-gearshift"></a>
## 可编程齿轮箱（sequenced_gearshift · 方块）

- 编号：`block:create:sequenced_gearshift`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sequenced_gearshift` → `createbedrock:sequenced_gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[sequenced_gearshift.json](../../../src/generated/resources/data/create/.wiki/block_info/sequenced_gearshift.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SequencedGearshiftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/sequencer/SequencedGearshiftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[idle.json](../../../src/main/resources/assets/create/models/block/sequenced_gearshift/idle.json)、[seq_1.json](../../../src/main/resources/assets/create/models/block/sequenced_gearshift/seq_1.json)、[seq_2.json](../../../src/main/resources/assets/create/models/block/sequenced_gearshift/seq_2.json)、[seq_3.json](../../../src/main/resources/assets/create/models/block/sequenced_gearshift/seq_3.json)、[seq_4.json](../../../src/main/resources/assets/create/models/block/sequenced_gearshift/seq_4.json)；共 8 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[sequenced_gearshift.json](../../../src/generated/resources/assets/create/blockstates/sequenced_gearshift.json)；24 个 variants / 0 个 multipart 条件项；axis=x/z，state=0/1/2/3/4/5，vertical=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:sequenced_gearshift` / block：[sequenced_gearshift.json](../../../bedrock/behavior_pack/blocks/sequenced_gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sequenced_gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sequenced_gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复状态显示和各传动端，旋转/位移指示对应实际执行步骤。
3. 行为：解析序列的转角、距离、速度与等待条件；断电/重载后从合法步骤恢复，不能整段重复。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-shaft"></a>
## 传动杆（shaft · 方块）

- 编号：`block:create:shaft`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：已确认仍接通用动画而未使用 usesPhase 路径；跳变表现待复现。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:shaft` → `createbedrock:shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ShaftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/simpleRelays/ShaftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[shaft.json](../../../src/main/resources/assets/create/models/block/shaft.json)、[shaft.json](../../../src/generated/resources/assets/create/models/item/shaft.json)。
- Java 状态：[shaft.json](../../../src/generated/resources/assets/create/blockstates/shaft.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:shaft` / block：[shaft.json](../../../bedrock/behavior_pack/blocks/shaft.json)；几何引用 `geometry.createbedrock.shaft`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[shaft.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/shaft.json)、[andesite_alloy.json](../../../src/generated/resources/data/create/recipe/cutting/andesite_alloy.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 轴端纹理与侧纹理、轴心和完整轴长度为准；转向根与旋转骨骼分层。
3. 行为：仅允许沿轴连接；核对支架和包覆交互；不能把六个朝向当成六个不同传动轴。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-belt-connector"></a>
## 传送带（belt_connector · 物品）

- 编号：`item:create:belt_connector`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：Java 为传送带连接物品，不能按普通放置方块处理。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:belt_connector` → `createbedrock:belt_connector`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[BeltConnectorItem.java](../../../src/main/java/com/simibubi/create/content/kinetics/belt/item/BeltConnectorItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[belt_connector.json](../../../src/generated/resources/assets/create/models/item/belt_connector.json)。
- 当前 Bedrock：`createbedrock:belt_connector` / item：[belt_connector.json](../../../bedrock/behavior_pack/items/belt_connector.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[belt_connector.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/belt_connector.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：物品展示与选择起点/终点的提示按 Java 分别核实。
3. 行为：实现两次选择的合法轴、距离、坡度及取消；生存扣料和失败不扣料需单测。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-vertical-gearbox"></a>
## 竖直十字齿轮箱（vertical_gearbox · 物品）

- 编号：`item:create:vertical_gearbox`；阶段/优先级：B / P1；总账：JP-004、JP-011、JP-012。
- 核实程度：0.1.89 已保留 Bedrock 可放置标识并映射为 Java 同一齿轮箱的水平轴状态；full_block 回退已移除，专项自动测试通过，Windows/Realm/PS 待验。
- 映射：`create:vertical_gearbox` → `createbedrock:vertical_gearbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[VerticalGearboxItem.java](../../../src/main/java/com/simibubi/create/content/kinetics/gearbox/VerticalGearboxItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[vertical_gearbox.json](../../../src/generated/resources/assets/create/models/item/vertical_gearbox.json)、[item_vertical.json](../../../src/main/resources/assets/create/models/block/gearbox/item_vertical.json)。
- 当前 Bedrock：`createbedrock:vertical_gearbox` / block：[vertical_gearbox.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/vertical_gearbox.json)；世界使用 Java 壳体，物品使用 `geometry.createbedrock.vertical_gearbox_item`；放置会参考唯一水平邻轴或玩家朝向选轴，扳手可在三轴间转换。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[vertical_gearbox.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/vertical_gearbox.json)、[vertical_gearbox_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/vertical_gearbox_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用 Java gearbox/item_vertical 的物品姿态，世界外观按实际齿轮箱状态组合，不当作另一个无关机器。
3. 行为：核实放置结果、扳手变轴和掉落/拾取在普通与竖直物品之间的规则；明确两个 Bedrock 标识如何迁移。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
