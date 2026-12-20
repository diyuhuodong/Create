# 运动结构：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [矿车装配站（cart_assembler · 方块）](#object-block-create-cart-assembler)
- [时钟轴承（clockwork_bearing · 方块）](#object-block-create-clockwork-bearing)
- [动态结构控制器（contraption_controls · 方块）](#object-block-create-contraption-controls)
- [升降机锚点（elevator_contact · 方块）](#object-block-create-elevator-contact)
- [升降机滑轮（elevator_pulley · 方块）](#object-block-create-elevator-pulley)
- [起重机取物器（gantry_carriage · 方块）](#object-block-create-gantry-carriage)
- [起重机杆（gantry_shaft · 方块）](#object-block-create-gantry-shaft)
- [轴向底盘（linear_chassis · 方块）](#object-block-create-linear-chassis)
- [动力轴承（mechanical_bearing · 方块）](#object-block-create-mechanical-bearing)
- [动力活塞（mechanical_piston · 方块）](#object-block-create-mechanical-piston)
- [动力活塞头（mechanical_piston_head · 方块）](#object-block-create-mechanical-piston-head)
- [矿车锚（minecart_anchor · 方块）](#object-block-create-minecart-anchor)
- [活塞杆（piston_extension_pole · 方块）](#object-block-create-piston-extension-pole)
- [滑轮磁铁（pulley_magnet · 方块）](#object-block-create-pulley-magnet)
- [径向底盘（radial_chassis · 方块）](#object-block-create-radial-chassis)
- [绳索（rope · 方块）](#object-block-create-rope)
- [绳索滑轮（rope_pulley · 方块）](#object-block-create-rope-pulley)
- [轴向底盘二号（secondary_linear_chassis · 方块）](#object-block-create-secondary-linear-chassis)
- [黏着器（sticker · 方块）](#object-block-create-sticker)
- [黏性动力活塞（sticky_mechanical_piston · 方块）](#object-block-create-sticky-mechanical-piston)
- [转盘（turntable · 方块）](#object-block-create-turntable)
- [装配过的运输矿车（chest_minecart_contraption · 物品）](#object-item-create-chest-minecart-contraption)
- [装配过的动力矿车（furnace_minecart_contraption · 物品）](#object-item-create-furnace-minecart-contraption)
- [装配过的矿车（minecart_contraption · 物品）](#object-item-create-minecart-contraption)

<a id="object-block-create-cart-assembler"></a>
## 矿车装配站（cart_assembler · 方块）

- 编号：`block:create:cart_assembler`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cart_assembler` → `createbedrock:cart_assembler`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cart_assembler.json](../../../src/generated/resources/data/create/.wiki/block_info/cart_assembler.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CartAssemblerBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/mounted/CartAssemblerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_activator_rail.json](../../../src/main/resources/assets/create/models/block/cart_assembler/block_activator_rail.json)、[block.json](../../../src/main/resources/assets/create/models/block/cart_assembler/block.json)、[block_controller_rail.json](../../../src/main/resources/assets/create/models/block/cart_assembler/block_controller_rail.json)、[block_detector_rail.json](../../../src/main/resources/assets/create/models/block/cart_assembler/block_detector_rail.json)、[block_powered_rail.json](../../../src/main/resources/assets/create/models/block/cart_assembler/block_powered_rail.json)；共 13 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[cart_assembler.json](../../../src/generated/resources/assets/create/blockstates/cart_assembler.json)；80 个 variants / 0 个 multipart 条件项；backwards=false/true，powered=false/true，rail_type=activator_rail/controller_rail/detector_rail/powered_rail/regular，shape=east_west/north_south，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cart_assembler` / block：[cart_assembler.json](../../../bedrock/behavior_pack/blocks/cart_assembler.json)；几何引用 `geometry.createbedrock.cart_assembler`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cart_assembler.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cart_assembler.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-clockwork-bearing"></a>
## 时钟轴承（clockwork_bearing · 方块）

- 编号：`block:create:clockwork_bearing`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clockwork_bearing` → `createbedrock:clockwork_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[clockwork_bearing.json](../../../src/generated/resources/data/create/.wiki/block_info/clockwork_bearing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ClockworkBearingBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/ClockworkBearingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[clockwork_bearing.json](../../../src/generated/resources/assets/create/models/block/clockwork_bearing.json)、[block.json](../../../src/main/resources/assets/create/models/block/bearing/block.json)、[clockwork_bearing.json](../../../src/generated/resources/assets/create/models/item/clockwork_bearing.json)、[item.json](../../../src/main/resources/assets/create/models/block/bearing/item.json)。
- Java 状态：[clockwork_bearing.json](../../../src/generated/resources/assets/create/blockstates/clockwork_bearing.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:clockwork_bearing` / block：[clockwork_bearing.json](../../../bedrock/behavior_pack/blocks/clockwork_bearing.json)；几何引用 `geometry.createbedrock.clockwork_bearing`；状态字段 `createbedrock:clock_mode`、`minecraft:facing_direction`；permutation 7。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[clockwork-bearing.js](../../../bedrock/behavior_pack/scripts/contraptions/clockwork-bearing.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clockwork_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/clockwork_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-contraption-controls"></a>
## 动态结构控制器（contraption_controls · 方块）

- 编号：`block:create:contraption_controls`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:contraption_controls` → `createbedrock:contraption_controls`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[contraption_controls.json](../../../src/generated/resources/data/create/.wiki/block_info/contraption_controls.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ContraptionControlsBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/contraptionControls/ContraptionControlsBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/contraption_controls/block.json)、[contraption_controls.json](../../../src/generated/resources/assets/create/models/item/contraption_controls.json)、[item.json](../../../src/main/resources/assets/create/models/block/contraption_controls/item.json)。
- Java 状态：[contraption_controls.json](../../../src/generated/resources/assets/create/blockstates/contraption_controls.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，open=false/true，virtual=false/true，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:contraption_controls` / block：[contraption_controls.json](../../../bedrock/behavior_pack/blocks/contraption_controls.json)；几何引用 `geometry.createbedrock.contraption_controls`；状态字段 `createbedrock:disabled`、`minecraft:facing_direction`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[contraption_controls.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/contraption_controls.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-elevator-contact"></a>
## 升降机锚点（elevator_contact · 方块）

- 编号：`block:create:elevator_contact`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:elevator_contact` → `createbedrock:elevator_contact`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[elevator_contact.json](../../../src/generated/resources/data/create/.wiki/block_info/elevator_contact.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ElevatorContactBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/elevator/ElevatorContactBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/elevator_contact/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/elevator_contact/block_powered.json)、[block_dim.json](../../../src/main/resources/assets/create/models/block/elevator_contact/block_dim.json)、[elevator_contact.json](../../../src/generated/resources/assets/create/models/item/elevator_contact.json)。
- Java 状态：[elevator_contact.json](../../../src/generated/resources/assets/create/blockstates/elevator_contact.json)；48 个 variants / 0 个 multipart 条件项；calling=false/true，facing=down/east/north/south/up/west，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:elevator_contact` / block：[elevator_contact.json](../../../bedrock/behavior_pack/blocks/elevator_contact.json)；几何引用 `geometry.createbedrock.elevator_contact`；状态字段 `createbedrock:calling`、`createbedrock:powering`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[elevator-contact-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/elevator-contact-runtime.js)、[motion-contact.js](../../../bedrock/behavior_pack/scripts/contraptions/motion-contact.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-elevator-pulley"></a>
## 升降机滑轮（elevator_pulley · 方块）

- 编号：`block:create:elevator_pulley`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:elevator_pulley` → `createbedrock:elevator_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[elevator_pulley.json](../../../src/generated/resources/data/create/.wiki/block_info/elevator_pulley.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ElevatorPulleyBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/elevator/ElevatorPulleyBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/elevator_pulley/block.json)、[elevator_pulley.json](../../../src/generated/resources/assets/create/models/item/elevator_pulley.json)、[item.json](../../../src/main/resources/assets/create/models/block/elevator_pulley/item.json)。
- Java 状态：[elevator_pulley.json](../../../src/generated/resources/assets/create/blockstates/elevator_pulley.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:elevator_pulley` / block：[elevator_pulley.json](../../../bedrock/behavior_pack/blocks/elevator_pulley.json)；几何引用 `geometry.createbedrock.elevator_pulley`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[elevator_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/elevator_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gantry-carriage"></a>
## 起重机取物器（gantry_carriage · 方块）

- 编号：`block:create:gantry_carriage`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gantry_carriage` → `createbedrock:gantry_carriage`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gantry_carriage.json](../../../src/generated/resources/data/create/.wiki/block_info/gantry_carriage.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GantryCarriageBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/gantry/GantryCarriageBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[horizontal.json](../../../src/main/resources/assets/create/models/block/gantry_carriage/horizontal.json)、[vertical.json](../../../src/main/resources/assets/create/models/block/gantry_carriage/vertical.json)、[gantry_carriage.json](../../../src/generated/resources/assets/create/models/item/gantry_carriage.json)、[item.json](../../../src/main/resources/assets/create/models/block/gantry_carriage/item.json)。
- Java 状态：[gantry_carriage.json](../../../src/generated/resources/assets/create/blockstates/gantry_carriage.json)；12 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gantry_carriage` / block：[gantry_carriage.json](../../../bedrock/behavior_pack/blocks/gantry_carriage.json)；几何引用 `geometry.createbedrock.gantry_carriage`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gantry_carriage.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gantry_carriage.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：小车与龙门轴/轨道的安装面共用局部坐标，运动总成保持一体。
3. 行为：核对小车移动和传动模式切换、方向、端部及组装体更新。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-gantry-shaft"></a>
## 起重机杆（gantry_shaft · 方块）

- 编号：`block:create:gantry_shaft`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gantry_shaft` → `createbedrock:gantry_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[gantry_shaft.json](../../../src/generated/resources/data/create/.wiki/block_info/gantry_shaft.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[GantryShaftBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/gantry/GantryShaftBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[gantry_shaft_end_flipped.json](../../../src/generated/resources/assets/create/models/block/gantry_shaft_end_flipped.json)、[block_end.json](../../../src/main/resources/assets/create/models/block/gantry_shaft/block_end.json)、[gantry_shaft_end_powered_flipped.json](../../../src/generated/resources/assets/create/models/block/gantry_shaft_end_powered_flipped.json)、[gantry_shaft_middle_flipped.json](../../../src/generated/resources/assets/create/models/block/gantry_shaft_middle_flipped.json)、[block_middle.json](../../../src/main/resources/assets/create/models/block/gantry_shaft/block_middle.json)；共 17 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[gantry_shaft.json](../../../src/generated/resources/assets/create/blockstates/gantry_shaft.json)；48 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，part=end/middle/single/start，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:gantry_shaft` / block：[gantry_shaft.json](../../../bedrock/behavior_pack/blocks/gantry_shaft.json)；几何引用 `geometry.createbedrock.gantry_shaft`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gantry_shaft.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gantry_shaft.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-linear-chassis"></a>
## 轴向底盘（linear_chassis · 方块）

- 编号：`block:create:linear_chassis`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:linear_chassis` → `createbedrock:linear_chassis`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[linear_chassis.json](../../../src/generated/resources/data/create/.wiki/block_info/linear_chassis.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[LinearChassisBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/LinearChassisBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[linear_chassis.json](../../../src/generated/resources/assets/create/models/block/linear_chassis.json)、[linear_chassis_top.json](../../../src/generated/resources/assets/create/models/block/linear_chassis_top.json)、[linear_chassis_bottom.json](../../../src/generated/resources/assets/create/models/block/linear_chassis_bottom.json)、[linear_chassis_top_bottom.json](../../../src/generated/resources/assets/create/models/block/linear_chassis_top_bottom.json)、[linear_chassis.json](../../../src/generated/resources/assets/create/models/item/linear_chassis.json)。
- Java 状态：[linear_chassis.json](../../../src/generated/resources/assets/create/blockstates/linear_chassis.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，sticky_bottom=false/true，sticky_top=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:linear_chassis` / block：[linear_chassis.json](../../../bedrock/behavior_pack/blocks/linear_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_positive`、`createbedrock:sticky_negative`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[chassis.js](../../../bedrock/behavior_pack/scripts/contraptions/chassis.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[linear_chassis.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/linear_chassis.json)、[linear_chassis_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/linear_chassis_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-bearing"></a>
## 动力轴承（mechanical_bearing · 方块）

- 编号：`block:create:mechanical_bearing`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_bearing` → `createbedrock:mechanical_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_bearing.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_bearing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MechanicalBearingBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/MechanicalBearingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[mechanical_bearing.json](../../../src/generated/resources/assets/create/models/block/mechanical_bearing.json)、[block.json](../../../src/main/resources/assets/create/models/block/bearing/block.json)、[mechanical_bearing.json](../../../src/generated/resources/assets/create/models/item/mechanical_bearing.json)、[item.json](../../../src/main/resources/assets/create/models/block/bearing/item.json)。
- Java 状态：[mechanical_bearing.json](../../../src/generated/resources/assets/create/blockstates/mechanical_bearing.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_bearing` / block：[mechanical_bearing.json](../../../bedrock/behavior_pack/blocks/mechanical_bearing.json)；几何引用 `geometry.createbedrock.mechanical_bearing`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：固定轴承座与组装体局部原点一致；接缝处无重复旋转头。
3. 行为：核对旋转结构选取、供能和放置模式；旋转中拆解需按原版合法位置处理。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-piston"></a>
## 动力活塞（mechanical_piston · 方块）

- 编号：`block:create:mechanical_piston`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_piston` → `createbedrock:mechanical_piston`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_piston.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_piston.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/extended/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/moving/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/normal/block.json)、[block_rotated.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/extended/block_rotated.json)、[block_rotated.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/moving/block_rotated.json)；共 8 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[mechanical_piston.json](../../../src/generated/resources/assets/create/blockstates/mechanical_piston.json)；36 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west，state=extended/moving/retracted。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_piston` / block：[mechanical_piston.json](../../../bedrock/behavior_pack/blocks/mechanical_piston.json)；几何引用 `geometry.createbedrock.mechanical_piston`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_piston.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_piston.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：统一机身、延长杆和活塞头，按实际伸出长度显示，不独立生成游离活塞头。
3. 行为：对照推移范围、杆长限制、连接结构、停止/回收和拆卸；粘性变体另验拉回规则。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-piston-head"></a>
## 动力活塞头（mechanical_piston_head · 方块）

- 编号：`block:create:mechanical_piston_head`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_piston_head` → `createbedrock:mechanical_piston_head`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_piston_head.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_piston_head.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MechanicalPistonHeadBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/piston/MechanicalPistonHeadBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[head.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/normal/head.json)、[head.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/sticky/head.json)。
- Java 状态：[mechanical_piston_head.json](../../../src/generated/resources/assets/create/blockstates/mechanical_piston_head.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，type=normal/sticky。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_piston_head` / block：[mechanical_piston_head.json](../../../bedrock/behavior_pack/blocks/mechanical_piston_head.json)；几何引用 `geometry.createbedrock.mechanical_piston_head`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-minecart-anchor"></a>
## 矿车锚（minecart_anchor · 方块）

- 编号：`block:create:minecart_anchor`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:minecart_anchor` → `createbedrock:minecart_anchor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[minecart_anchor.json](../../../src/generated/resources/data/create/.wiki/block_info/minecart_anchor.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[minecart_anchor.json](../../../src/main/resources/assets/create/models/block/cart_assembler/minecart_anchor.json)。
- Java 状态：[minecart_anchor.json](../../../src/generated/resources/assets/create/blockstates/minecart_anchor.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:minecart_anchor` / block：[minecart_anchor.json](../../../bedrock/behavior_pack/blocks/minecart_anchor.json)；几何引用 `geometry.createbedrock.minecart_anchor`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-piston-extension-pole"></a>
## 活塞杆（piston_extension_pole · 方块）

- 编号：`block:create:piston_extension_pole`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:piston_extension_pole` → `createbedrock:piston_extension_pole`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[piston_extension_pole.json](../../../src/generated/resources/data/create/.wiki/block_info/piston_extension_pole.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PistonExtensionPoleBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/piston/PistonExtensionPoleBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[piston_extension_pole.json](../../../src/main/resources/assets/create/models/block/piston_extension_pole.json)、[piston_extension_pole.json](../../../src/generated/resources/assets/create/models/item/piston_extension_pole.json)。
- Java 状态：[piston_extension_pole.json](../../../src/generated/resources/assets/create/blockstates/piston_extension_pole.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:piston_extension_pole` / block：[piston_extension_pole.json](../../../bedrock/behavior_pack/blocks/piston_extension_pole.json)；几何引用 `geometry.createbedrock.piston_extension_pole`；状态字段 `minecraft:facing_direction`；permutation 4。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[piston_extension_pole.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/piston_extension_pole.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pulley-magnet"></a>
## 滑轮磁铁（pulley_magnet · 方块）

- 编号：`block:create:pulley_magnet`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulley_magnet` → `createbedrock:pulley_magnet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pulley_magnet.json](../../../src/generated/resources/data/create/.wiki/block_info/pulley_magnet.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[pulley_magnet.json](../../../src/main/resources/assets/create/models/block/rope_pulley/pulley_magnet.json)。
- Java 状态：[pulley_magnet.json](../../../src/generated/resources/assets/create/blockstates/pulley_magnet.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pulley_magnet` / block：[pulley_magnet.json](../../../bedrock/behavior_pack/blocks/pulley_magnet.json)；几何引用 `geometry.createbedrock.pulley_magnet`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-radial-chassis"></a>
## 径向底盘（radial_chassis · 方块）

- 编号：`block:create:radial_chassis`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:radial_chassis` → `createbedrock:radial_chassis`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[radial_chassis.json](../../../src/generated/resources/data/create/.wiki/block_info/radial_chassis.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RadialChassisBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/RadialChassisBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[base.json](../../../src/main/resources/assets/create/models/block/radial_chassis/base.json)、[radial_chassis_side_x_sticky.json](../../../src/generated/resources/assets/create/models/block/radial_chassis_side_x_sticky.json)、[side_x.json](../../../src/main/resources/assets/create/models/block/radial_chassis/side_x.json)、[radial_chassis_side_y_sticky.json](../../../src/generated/resources/assets/create/models/block/radial_chassis_side_y_sticky.json)、[side_y.json](../../../src/main/resources/assets/create/models/block/radial_chassis/side_y.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[radial_chassis.json](../../../src/generated/resources/assets/create/blockstates/radial_chassis.json)；0 个 variants / 27 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:radial_chassis` / block：[radial_chassis.json](../../../bedrock/behavior_pack/blocks/radial_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_north`、`createbedrock:sticky_south`、`createbedrock:sticky_west`、`createbedrock:sticky_east`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[chassis.js](../../../bedrock/behavior_pack/scripts/contraptions/chassis.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[radial_chassis.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/radial_chassis.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rope"></a>
## 绳索（rope · 方块）

- 编号：`block:create:rope`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rope` → `createbedrock:rope`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rope.json](../../../src/generated/resources/data/create/.wiki/block_info/rope.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[rope.json](../../../src/main/resources/assets/create/models/block/rope_pulley/rope.json)。
- Java 状态：[rope.json](../../../src/generated/resources/assets/create/blockstates/rope.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rope` / block：[rope.json](../../../bedrock/behavior_pack/blocks/rope.json)；几何引用 `geometry.createbedrock.rope`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rope-pulley"></a>
## 绳索滑轮（rope_pulley · 方块）

- 编号：`block:create:rope_pulley`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rope_pulley` → `createbedrock:rope_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rope_pulley.json](../../../src/generated/resources/data/create/.wiki/block_info/rope_pulley.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PulleyBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/pulley/PulleyBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/rope_pulley/block.json)、[rope_pulley.json](../../../src/generated/resources/assets/create/models/item/rope_pulley.json)、[item.json](../../../src/main/resources/assets/create/models/block/rope_pulley/item.json)。
- Java 状态：[rope_pulley.json](../../../src/generated/resources/assets/create/blockstates/rope_pulley.json)；2 个 variants / 0 个 multipart 条件项；axis=x/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rope_pulley` / block：[rope_pulley.json](../../../bedrock/behavior_pack/blocks/rope_pulley.json)；几何引用 `geometry.createbedrock.rope_pulley`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rope_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/rope_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原卷筒、绳和磁铁/末端的相对位置，绳长取实际行程。
3. 行为：对照下放结构扫描、行程限位、碰撞停止、上收和重载，不凭视觉绳长推断结构位置。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-secondary-linear-chassis"></a>
## 轴向底盘二号（secondary_linear_chassis · 方块）

- 编号：`block:create:secondary_linear_chassis`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:secondary_linear_chassis` → `createbedrock:secondary_linear_chassis`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[secondary_linear_chassis.json](../../../src/generated/resources/data/create/.wiki/block_info/secondary_linear_chassis.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[LinearChassisBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/LinearChassisBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[secondary_linear_chassis.json](../../../src/generated/resources/assets/create/models/block/secondary_linear_chassis.json)、[secondary_linear_chassis_top.json](../../../src/generated/resources/assets/create/models/block/secondary_linear_chassis_top.json)、[secondary_linear_chassis_bottom.json](../../../src/generated/resources/assets/create/models/block/secondary_linear_chassis_bottom.json)、[secondary_linear_chassis_top_bottom.json](../../../src/generated/resources/assets/create/models/block/secondary_linear_chassis_top_bottom.json)、[secondary_linear_chassis.json](../../../src/generated/resources/assets/create/models/item/secondary_linear_chassis.json)。
- Java 状态：[secondary_linear_chassis.json](../../../src/generated/resources/assets/create/blockstates/secondary_linear_chassis.json)；12 个 variants / 0 个 multipart 条件项；axis=x/y/z，sticky_bottom=false/true，sticky_top=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:secondary_linear_chassis` / block：[secondary_linear_chassis.json](../../../bedrock/behavior_pack/blocks/secondary_linear_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_positive`、`createbedrock:sticky_negative`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[chassis.js](../../../bedrock/behavior_pack/scripts/contraptions/chassis.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[secondary_linear_chassis_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/secondary_linear_chassis_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-sticker"></a>
## 黏着器（sticker · 方块）

- 编号：`block:create:sticker`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sticker` → `createbedrock:sticker`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[sticker.json](../../../src/generated/resources/data/create/.wiki/block_info/sticker.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[StickerBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/StickerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/sticker/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/sticker/block_powered.json)、[sticker.json](../../../src/generated/resources/assets/create/models/item/sticker.json)、[item.json](../../../src/main/resources/assets/create/models/block/sticker/item.json)。
- Java 状态：[sticker.json](../../../src/generated/resources/assets/create/blockstates/sticker.json)；24 个 variants / 0 个 multipart 条件项；extended=false/true，facing=down/east/north/south/up/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:sticker` / block：[sticker.json](../../../bedrock/behavior_pack/blocks/sticker.json)；几何引用 `geometry.createbedrock.sticker`；状态字段 `createbedrock:active`、`minecraft:facing_direction`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sticker-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/sticker-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sticker.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sticker.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-sticky-mechanical-piston"></a>
## 黏性动力活塞（sticky_mechanical_piston · 方块）

- 编号：`block:create:sticky_mechanical_piston`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sticky_mechanical_piston` → `createbedrock:sticky_mechanical_piston`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[sticky_mechanical_piston.json](../../../src/generated/resources/data/create/.wiki/block_info/sticky_mechanical_piston.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/extended/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/moving/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/sticky/block.json)、[block.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/normal/block.json)、[block_rotated.json](../../../src/main/resources/assets/create/models/block/mechanical_piston/extended/block_rotated.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[sticky_mechanical_piston.json](../../../src/generated/resources/assets/create/blockstates/sticky_mechanical_piston.json)；36 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west，state=extended/moving/retracted。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:sticky_mechanical_piston` / block：[sticky_mechanical_piston.json](../../../bedrock/behavior_pack/blocks/sticky_mechanical_piston.json)；几何引用 `geometry.createbedrock.mechanical_piston`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sticky_mechanical_piston.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sticky_mechanical_piston.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-turntable"></a>
## 转盘（turntable · 方块）

- 编号：`block:create:turntable`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:turntable` → `createbedrock:turntable`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[turntable.json](../../../src/generated/resources/data/create/.wiki/block_info/turntable.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[TurntableBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/turntable/TurntableBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[turntable.json](../../../src/main/resources/assets/create/models/block/turntable.json)、[turntable.json](../../../src/generated/resources/assets/create/models/item/turntable.json)。
- Java 状态：[turntable.json](../../../src/generated/resources/assets/create/blockstates/turntable.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:turntable` / block：[turntable.json](../../../bedrock/behavior_pack/blocks/turntable.json)；几何引用 `geometry.createbedrock.turntable`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[turntable.js](../../../bedrock/behavior_pack/scripts/materials/turntable.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[turntable.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/turntable.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-chest-minecart-contraption"></a>
## 装配过的运输矿车（chest_minecart_contraption · 物品）

- 编号：`item:create:chest_minecart_contraption`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chest_minecart_contraption` → `createbedrock:chest_minecart_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[chest_minecart_contraption.json](../../../src/generated/resources/assets/create/models/item/chest_minecart_contraption.json)。
- 当前 Bedrock：`createbedrock:chest_minecart_contraption` / item：[chest_minecart_contraption.json](../../../bedrock/behavior_pack/items/chest_minecart_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-furnace-minecart-contraption"></a>
## 装配过的动力矿车（furnace_minecart_contraption · 物品）

- 编号：`item:create:furnace_minecart_contraption`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:furnace_minecart_contraption` → `createbedrock:furnace_minecart_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[furnace_minecart_contraption.json](../../../src/generated/resources/assets/create/models/item/furnace_minecart_contraption.json)。
- 当前 Bedrock：`createbedrock:furnace_minecart_contraption` / item：[furnace_minecart_contraption.json](../../../bedrock/behavior_pack/items/furnace_minecart_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-minecart-contraption"></a>
## 装配过的矿车（minecart_contraption · 物品）

- 编号：`item:create:minecart_contraption`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:minecart_contraption` → `createbedrock:minecart_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[minecart_contraption.json](../../../src/generated/resources/assets/create/models/item/minecart_contraption.json)。
- 当前 Bedrock：`createbedrock:minecart_contraption` / item：[minecart_contraption.json](../../../bedrock/behavior_pack/items/minecart_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
