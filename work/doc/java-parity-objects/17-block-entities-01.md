# 方块内部状态组件：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [可调节链式传动箱（adjustable_chain_gearshift · 方块状态组件）](#object-block-entity-create-adjustable-chain-gearshift)
- [模拟拉杆（analog_lever · 方块状态组件）](#object-block-entity-create-analog-lever)
- [安山隧道（andesite_tunnel · 方块状态组件）](#object-block-entity-create-andesite-tunnel)
- [铜制背罐（backtank · 方块状态组件）](#object-block-entity-create-backtank)
- [工作盆（basin · 方块状态组件）](#object-block-entity-create-basin)
- [传送带（belt · 方块状态组件）](#object-block-entity-create-belt)
- [烈焰人燃烧室（blaze_heater · 方块状态组件）](#object-block-entity-create-blaze-heater)
- [小转向架（bogey · 方块状态组件）](#object-block-entity-create-bogey)
- [黄铜隧道（brass_tunnel · 方块状态组件）](#object-block-entity-create-brass-tunnel)
- [矿车装配站（cart_assembler · 方块状态组件）](#object-block-entity-create-cart-assembler)
- [锁链传动轮（chain_conveyor · 方块状态组件）](#object-block-entity-create-chain-conveyor)
- [线性底盘（chassis · 方块状态组件）](#object-block-entity-create-chassis)
- [溜槽（chute · 方块状态组件）](#object-block-entity-create-chute)
- [剪贴板（clipboard · 方块状态组件）](#object-block-entity-create-clipboard)
- [时钟轴承（clockwork_bearing · 方块状态组件）](#object-block-entity-create-clockwork-bearing)
- [离合器（clutch · 方块状态组件）](#object-block-entity-create-clutch)
- [智能侦测器（content_observer · 方块状态组件）](#object-block-entity-create-content-observer)
- [动态结构控制器（contraption_controls · 方块状态组件）](#object-block-entity-create-contraption-controls)
- [拟态面板（copycat · 方块状态组件）](#object-block-entity-create-copycat)
- [创造板条箱（creative_crate · 方块状态组件）](#object-block-entity-create-creative-crate)
- [创造流体储罐（creative_fluid_tank · 方块状态组件）](#object-block-entity-create-creative-fluid-tank)
- [粉碎轮（crushing_wheel · 方块状态组件）](#object-block-entity-create-crushing-wheel)
- [粉碎轮控制器（crushing_wheel_controller · 方块状态组件）](#object-block-entity-create-crushing-wheel-controller)
- [布谷鸟闹钟（cuckoo_clock · 方块状态组件）](#object-block-entity-create-cuckoo-clock)

<a id="object-block-entity-create-adjustable-chain-gearshift"></a>
## 可调节链式传动箱（adjustable_chain_gearshift · 方块状态组件）

- 编号：`block_entity:create:adjustable_chain_gearshift`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:adjustable_chain_gearshift` → `createbedrock:adjustable_chain_gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ChainGearshiftBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/chainDrive/ChainGearshiftBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:adjustable_chain_gearshift` / block：[adjustable_chain_gearshift.json](../../../bedrock/behavior_pack/blocks/adjustable_chain_gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[adjustable_chain_gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/adjustable_chain_gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[adjustable_chain_gearshift](01-transmission-01.md#object-block-create-adjustable-chain-gearshift)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-analog-lever"></a>
## 模拟拉杆（analog_lever · 方块状态组件）

- 编号：`block_entity:create:analog_lever`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:analog_lever` → `createbedrock:analog_lever`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[AnalogLeverBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/analogLever/AnalogLeverBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:analog_lever` / block：[analog_lever.json](../../../bedrock/behavior_pack/blocks/analog_lever.json)；几何引用 `geometry.createbedrock.redstone_analog_lever`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[analog_lever.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/analog_lever.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[analog_lever](08-controls-01.md#object-block-create-analog-lever)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-andesite-tunnel"></a>
## 安山隧道（andesite_tunnel · 方块状态组件）

- 编号：`block_entity:create:andesite_tunnel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_tunnel` → `createbedrock:andesite_tunnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BeltTunnelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/tunnel/BeltTunnelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_tunnel` / block：[andesite_tunnel.json](../../../bedrock/behavior_pack/blocks/andesite_tunnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_tunnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/andesite_tunnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[andesite_tunnel](05-logistics-01.md#object-block-create-andesite-tunnel)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-backtank"></a>
## 铜制背罐（backtank · 方块状态组件）

- 编号：`block_entity:create:backtank`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:backtank` → `createbedrock:copper_backtank`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BacktankBlockEntity.java](../../../src/main/java/com/simibubi/create/content/equipment/armor/BacktankBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:copper_backtank` / block：[copper_backtank.json](../../../bedrock/behavior_pack/blocks/copper_backtank.json)；几何引用 `geometry.createbedrock.copper_backtank`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copper_backtank` / item：[copper_backtank.json](../../../bedrock/behavior_pack/items/copper_backtank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-state.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[copper_backtank](09-equipment-01.md#object-block-create-copper-backtank)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-basin"></a>
## 工作盆（basin · 方块状态组件）

- 编号：`block_entity:create:basin`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:basin` → `createbedrock:basin`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BasinBlockEntity.java](../../../src/main/java/com/simibubi/create/content/processing/basin/BasinBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:basin` / block：[basin.json](../../../bedrock/behavior_pack/blocks/basin.json)；几何引用 `geometry.createbedrock.basin`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[basin.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/basin.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[basin](03-processing-01.md#object-block-create-basin)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-belt"></a>
## 传送带（belt · 方块状态组件）

- 编号：`block_entity:create:belt`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:belt` → `createbedrock:belt`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BeltBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/belt/BeltBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:belt` / block：[belt.json](../../../bedrock/behavior_pack/blocks/belt.json)；几何引用 `geometry.createbedrock.belt`、`geometry.createbedrock.belt_start`、`geometry.createbedrock.belt_end`；状态字段 `createbedrock:belt_segment`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[belt](01-transmission-01.md#object-block-create-belt)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-blaze-heater"></a>
## 烈焰人燃烧室（blaze_heater · 方块状态组件）

- 编号：`block_entity:create:blaze_heater`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blaze_heater` → `createbedrock:blaze_burner`、`createbedrock:lit_blaze_burner`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BlazeBurnerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/processing/burner/BlazeBurnerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:blaze_burner` / block：[blaze_burner.json](../../../bedrock/behavior_pack/blocks/blaze_burner.json)；几何引用 `geometry.createbedrock.blaze_burner`；状态字段 `createbedrock:heat_level`、`minecraft:cardinal_direction`；permutation 4。 构建快照：7 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:lit_blaze_burner` / block：[lit_blaze_burner.json](../../../bedrock/behavior_pack/blocks/lit_blaze_burner.json)；几何引用 `geometry.createbedrock.blaze_burner`；状态字段 `createbedrock:flame_type`；permutation 1。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)、[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[blaze_burner](03-processing-01.md#object-block-create-blaze-burner)、[lit_blaze_burner](03-processing-01.md#object-block-create-lit-blaze-burner)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-bogey"></a>
## 小转向架（bogey · 方块状态组件）

- 编号：`block_entity:create:bogey`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:bogey` → `createbedrock:small_bogey`、`createbedrock:large_bogey`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StandardBogeyBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/bogey/StandardBogeyBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:small_bogey` / block：[small_bogey.json](../../../bedrock/behavior_pack/blocks/small_bogey.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:large_bogey` / block：[large_bogey.json](../../../bedrock/behavior_pack/blocks/large_bogey.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[large_bogey](07-trains-01.md#object-block-create-large-bogey)、[small_bogey](07-trains-01.md#object-block-create-small-bogey)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-brass-tunnel"></a>
## 黄铜隧道（brass_tunnel · 方块状态组件）

- 编号：`block_entity:create:brass_tunnel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_tunnel` → `createbedrock:brass_tunnel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BrassTunnelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/tunnel/BrassTunnelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:brass_tunnel` / block：[brass_tunnel.json](../../../bedrock/behavior_pack/blocks/brass_tunnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_tunnel.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/brass_tunnel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[brass_tunnel](05-logistics-01.md#object-block-create-brass-tunnel)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-cart-assembler"></a>
## 矿车装配站（cart_assembler · 方块状态组件）

- 编号：`block_entity:create:cart_assembler`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cart_assembler` → `createbedrock:cart_assembler`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CartAssemblerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/mounted/CartAssemblerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:cart_assembler` / block：[cart_assembler.json](../../../bedrock/behavior_pack/blocks/cart_assembler.json)；几何引用 `geometry.createbedrock.cart_assembler`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cart_assembler.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cart_assembler.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[cart_assembler](06-movement-01.md#object-block-create-cart-assembler)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-chain-conveyor"></a>
## 锁链传动轮（chain_conveyor · 方块状态组件）

- 编号：`block_entity:create:chain_conveyor`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chain_conveyor` → `createbedrock:chain_conveyor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ChainConveyorBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/chainConveyor/ChainConveyorBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:chain_conveyor` / block：[chain_conveyor.json](../../../bedrock/behavior_pack/blocks/chain_conveyor.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chain_conveyor.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/chain_conveyor.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[chain_conveyor](05-logistics-01.md#object-block-create-chain-conveyor)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-chassis"></a>
## 线性底盘（chassis · 方块状态组件）

- 编号：`block_entity:create:chassis`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chassis` → `createbedrock:linear_chassis`、`createbedrock:secondary_linear_chassis`、`createbedrock:radial_chassis`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ChassisBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/ChassisBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:linear_chassis` / block：[linear_chassis.json](../../../bedrock/behavior_pack/blocks/linear_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_positive`、`createbedrock:sticky_negative`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:secondary_linear_chassis` / block：[secondary_linear_chassis.json](../../../bedrock/behavior_pack/blocks/secondary_linear_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_positive`、`createbedrock:sticky_negative`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:radial_chassis` / block：[radial_chassis.json](../../../bedrock/behavior_pack/blocks/radial_chassis.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:range`、`createbedrock:sticky_north`、`createbedrock:sticky_south`、`createbedrock:sticky_west`、`createbedrock:sticky_east`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[chassis.js](../../../bedrock/behavior_pack/scripts/contraptions/chassis.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[linear_chassis](06-movement-01.md#object-block-create-linear-chassis)、[radial_chassis](06-movement-01.md#object-block-create-radial-chassis)、[secondary_linear_chassis](06-movement-01.md#object-block-create-secondary-linear-chassis)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-chute"></a>
## 溜槽（chute · 方块状态组件）

- 编号：`block_entity:create:chute`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chute` → `createbedrock:chute`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ChuteBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/chute/ChuteBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:chute` / block：[chute.json](../../../bedrock/behavior_pack/blocks/chute.json)；几何引用 `geometry.createbedrock.chute`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chute.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/chute.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[chute](05-logistics-01.md#object-block-create-chute)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-clipboard"></a>
## 剪贴板（clipboard · 方块状态组件）

- 编号：`block_entity:create:clipboard`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clipboard` → `createbedrock:clipboard`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ClipboardBlockEntity.java](../../../src/main/java/com/simibubi/create/content/equipment/clipboard/ClipboardBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:clipboard` / block：[clipboard.json](../../../bedrock/behavior_pack/blocks/clipboard.json)；几何引用 `geometry.createbedrock.clipboard`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[creative-motor-value-board.js](../../../bedrock/behavior_pack/scripts/kinetics/creative-motor-value-board.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[clipboard-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/clipboard-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clipboard.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/clipboard.json)、[clipboard_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/clipboard_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[clipboard](10-schematics-01.md#object-block-create-clipboard)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-clockwork-bearing"></a>
## 时钟轴承（clockwork_bearing · 方块状态组件）

- 编号：`block_entity:create:clockwork_bearing`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clockwork_bearing` → `createbedrock:clockwork_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ClockworkBearingBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/ClockworkBearingBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:clockwork_bearing` / block：[clockwork_bearing.json](../../../bedrock/behavior_pack/blocks/clockwork_bearing.json)；几何引用 `geometry.createbedrock.clockwork_bearing`；状态字段 `createbedrock:clock_mode`、`minecraft:facing_direction`；permutation 7。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[clockwork-bearing.js](../../../bedrock/behavior_pack/scripts/contraptions/clockwork-bearing.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clockwork_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/clockwork_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[clockwork_bearing](06-movement-01.md#object-block-create-clockwork-bearing)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-clutch"></a>
## 离合器（clutch · 方块状态组件）

- 编号：`block_entity:create:clutch`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clutch` → `createbedrock:clutch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ClutchBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/ClutchBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:clutch` / block：[clutch.json](../../../bedrock/behavior_pack/blocks/clutch.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:enabled`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clutch.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/clutch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[clutch](01-transmission-01.md#object-block-create-clutch)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-content-observer"></a>
## 智能侦测器（content_observer · 方块状态组件）

- 编号：`block_entity:create:content_observer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:content_observer` → `createbedrock:content_observer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SmartObserverBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/smartObserver/SmartObserverBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:content_observer` / block：[content_observer.json](../../../bedrock/behavior_pack/blocks/content_observer.json)；几何引用 `geometry.createbedrock.redstone_content_observer`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[content_observer.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/content_observer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[content_observer](08-controls-01.md#object-block-create-content-observer)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-contraption-controls"></a>
## 动态结构控制器（contraption_controls · 方块状态组件）

- 编号：`block_entity:create:contraption_controls`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:contraption_controls` → `createbedrock:contraption_controls`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ContraptionControlsBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/contraptionControls/ContraptionControlsBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_controls` / block：[contraption_controls.json](../../../bedrock/behavior_pack/blocks/contraption_controls.json)；几何引用 `geometry.createbedrock.contraption_controls`；状态字段 `createbedrock:disabled`、`minecraft:facing_direction`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[contraption_controls.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/contraption_controls.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[contraption_controls](06-movement-01.md#object-block-create-contraption-controls)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-copycat"></a>
## 拟态面板（copycat · 方块状态组件）

- 编号：`block_entity:create:copycat`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copycat` → `createbedrock:copycat_panel`、`createbedrock:copycat_step`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CopycatBlockEntity.java](../../../src/main/java/com/simibubi/create/content/decoration/copycat/CopycatBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:copycat_panel` / block：[copycat_panel.json](../../../bedrock/behavior_pack/blocks/copycat_panel.json)；几何引用 `geometry.createbedrock.copycat_panel`；状态字段 `createbedrock:has_material`、`createbedrock:material_rotation`、`minecraft:facing_direction`；permutation 5。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copycat_step` / block：[copycat_step.json](../../../bedrock/behavior_pack/blocks/copycat_step.json)；几何引用 `geometry.createbedrock.copycat_step`；状态字段 `createbedrock:has_material`、`createbedrock:material_rotation`、`minecraft:cardinal_direction`、`minecraft:vertical_half`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[copycat.js](../../../bedrock/behavior_pack/scripts/materials/copycat.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[copycat_panel](14-decoration-01.md#object-block-create-copycat-panel)、[copycat_step](14-decoration-01.md#object-block-create-copycat-step)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-creative-crate"></a>
## 创造板条箱（creative_crate · 方块状态组件）

- 编号：`block_entity:create:creative_crate`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_crate` → `createbedrock:creative_crate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CreativeCrateBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/crate/CreativeCrateBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:creative_crate` / block：[creative_crate.json](../../../bedrock/behavior_pack/blocks/creative_crate.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[creative_crate](05-logistics-01.md#object-block-create-creative-crate)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-creative-fluid-tank"></a>
## 创造流体储罐（creative_fluid_tank · 方块状态组件）

- 编号：`block_entity:create:creative_fluid_tank`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_fluid_tank` → `createbedrock:creative_fluid_tank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CreativeFluidTankBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/tank/CreativeFluidTankBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:creative_fluid_tank` / block：[creative_fluid_tank.json](../../../bedrock/behavior_pack/blocks/creative_fluid_tank.json)；几何引用 `geometry.createbedrock.fluid_tank`；状态字段 `createbedrock:fluid_type`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[creative_fluid_tank](04-fluid-devices-01.md#object-block-create-creative-fluid-tank)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-crushing-wheel"></a>
## 粉碎轮（crushing_wheel · 方块状态组件）

- 编号：`block_entity:create:crushing_wheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushing_wheel` → `createbedrock:crushing_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CrushingWheelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/crusher/CrushingWheelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:crushing_wheel` / block：[crushing_wheel.json](../../../bedrock/behavior_pack/blocks/crushing_wheel.json)；几何引用 `geometry.createbedrock.crushing_wheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：13 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crushing_wheel.json](../../../src/generated/resources/data/create/recipe/mechanical_crafting/crushing_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[crushing_wheel](03-processing-01.md#object-block-create-crushing-wheel)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-crushing-wheel-controller"></a>
## 粉碎轮控制器（crushing_wheel_controller · 方块状态组件）

- 编号：`block_entity:create:crushing_wheel_controller`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushing_wheel_controller` → `createbedrock:crushing_wheel_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CrushingWheelControllerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/crusher/CrushingWheelControllerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:crushing_wheel_controller` / block：[crushing_wheel_controller.json](../../../bedrock/behavior_pack/blocks/crushing_wheel_controller.json)；几何引用 `geometry.createbedrock.crushing_wheel_controller`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：2 处字段值差异，例 `/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[crushing_wheel_controller](03-processing-01.md#object-block-create-crushing-wheel-controller)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-cuckoo-clock"></a>
## 布谷鸟闹钟（cuckoo_clock · 方块状态组件）

- 编号：`block_entity:create:cuckoo_clock`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cuckoo_clock` → `createbedrock:cuckoo_clock`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CuckooClockBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/clock/CuckooClockBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:cuckoo_clock` / block：[cuckoo_clock.json](../../../bedrock/behavior_pack/blocks/cuckoo_clock.json)；几何引用 `geometry.createbedrock.cuckoo_clock`；状态字段 `createbedrock:animation`、`createbedrock:hour_hand`、`createbedrock:minute_hand`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[cuckoo-clock.js](../../../bedrock/behavior_pack/scripts/materials/cuckoo-clock.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cuckoo_clock.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/cuckoo_clock.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[cuckoo_clock](08-controls-01.md#object-block-create-cuckoo-clock)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
