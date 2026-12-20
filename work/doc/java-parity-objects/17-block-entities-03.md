# 方块内部状态组件：逐对象改造方案 3

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [反转齿轮箱（gearshift · 方块状态组件）](#object-block-entity-create-gearshift)
- [玻璃流体管道（glass_fluid_pipe · 方块状态组件）](#object-block-entity-create-glass-fluid-pipe)
- [手摇曲柄（hand_crank · 方块状态组件）](#object-block-entity-create-hand-crank)
- [机械收割机（harvester · 方块状态组件）](#object-block-entity-create-harvester)
- [软管滑轮（hose_pulley · 方块状态组件）](#object-block-entity-create-hose-pulley)
- [分液池（item_drain · 方块状态组件）](#object-block-entity-create-item-drain)
- [物品舱口（item_hatch · 方块状态组件）](#object-block-entity-create-item-hatch)
- [物品保险库（item_vault · 方块状态组件）](#object-block-entity-create-item-vault)
- [大型水车（large_water_wheel · 方块状态组件）](#object-block-entity-create-large-water-wheel)
- [遥控器讲台（lectern_controller · 方块状态组件）](#object-block-entity-create-lectern-controller)
- [动力臂（mechanical_arm · 方块状态组件）](#object-block-entity-create-mechanical-arm)
- [动力轴承（mechanical_bearing · 方块状态组件）](#object-block-entity-create-mechanical-bearing)
- [动力合成器（mechanical_crafter · 方块状态组件）](#object-block-entity-create-mechanical-crafter)
- [动力搅拌器（mechanical_mixer · 方块状态组件）](#object-block-entity-create-mechanical-mixer)
- [动力活塞（mechanical_piston · 方块状态组件）](#object-block-entity-create-mechanical-piston)
- [动力冲压机（mechanical_press · 方块状态组件）](#object-block-entity-create-mechanical-press)
- [动力泵（mechanical_pump · 方块状态组件）](#object-block-entity-create-mechanical-pump)
- [动力压路机（mechanical_roller · 方块状态组件）](#object-block-entity-create-mechanical-roller)
- [石磨（millstone · 方块状态组件）](#object-block-entity-create-millstone)
- [创造马达（motor · 方块状态组件）](#object-block-entity-create-motor)
- [辉光管（nixie_tube · 方块状态组件）](#object-block-entity-create-nixie-tube)
- [分散网（nozzle · 方块状态组件）](#object-block-entity-create-nozzle)
- [货物蛙港（package_frogport · 方块状态组件）](#object-block-entity-create-package-frogport)
- [包裹邮箱（package_postbox · 方块状态组件）](#object-block-entity-create-package-postbox)

<a id="object-block-entity-create-gearshift"></a>
## 反转齿轮箱（gearshift · 方块状态组件）

- 编号：`block_entity:create:gearshift`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gearshift` → `createbedrock:gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[GearshiftBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/GearshiftBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:gearshift` / block：[gearshift.json](../../../bedrock/behavior_pack/blocks/gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[gearshift](01-transmission-01.md#object-block-create-gearshift)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-glass-fluid-pipe"></a>
## 玻璃流体管道（glass_fluid_pipe · 方块状态组件）

- 编号：`block_entity:create:glass_fluid_pipe`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:glass_fluid_pipe` → `createbedrock:glass_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StraightPipeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/StraightPipeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:glass_fluid_pipe` / block：[glass_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/glass_fluid_pipe.json)；几何引用 `geometry.createbedrock.glass_fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[glass_fluid_pipe](04-fluid-devices-01.md#object-block-create-glass-fluid-pipe)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-hand-crank"></a>
## 手摇曲柄（hand_crank · 方块状态组件）

- 编号：`block_entity:create:hand_crank`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:hand_crank` → `createbedrock:hand_crank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[HandCrankBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/crank/HandCrankBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:hand_crank` / block：[hand_crank.json](../../../bedrock/behavior_pack/blocks/hand_crank.json)；几何引用 `geometry.createbedrock.hand_crank`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[hand_crank.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/hand_crank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[hand_crank](02-sources-01.md#object-block-create-hand-crank)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-harvester"></a>
## 机械收割机（harvester · 方块状态组件）

- 编号：`block_entity:create:harvester`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:harvester` → `createbedrock:mechanical_harvester`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[HarvesterBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/harvester/HarvesterBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_harvester` / block：[mechanical_harvester.json](../../../bedrock/behavior_pack/blocks/mechanical_harvester.json)；几何引用 `geometry.createbedrock.mechanical_harvester`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[mechanical_harvester](03-processing-01.md#object-block-create-mechanical-harvester)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-hose-pulley"></a>
## 软管滑轮（hose_pulley · 方块状态组件）

- 编号：`block_entity:create:hose_pulley`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:hose_pulley` → `createbedrock:hose_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[HosePulleyBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/hosePulley/HosePulleyBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:hose_pulley` / block：[hose_pulley.json](../../../bedrock/behavior_pack/blocks/hose_pulley.json)；几何引用 `geometry.createbedrock.hose_pulley`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[hose_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/hose_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[hose_pulley](04-fluid-devices-01.md#object-block-create-hose-pulley)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-item-drain"></a>
## 分液池（item_drain · 方块状态组件）

- 编号：`block_entity:create:item_drain`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_drain` → `createbedrock:item_drain`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ItemDrainBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/drain/ItemDrainBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:item_drain` / block：[item_drain.json](../../../bedrock/behavior_pack/blocks/item_drain.json)；几何引用 `geometry.createbedrock.item_drain`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_drain.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/item_drain.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[item_drain](04-fluid-devices-01.md#object-block-create-item-drain)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-item-hatch"></a>
## 物品舱口（item_hatch · 方块状态组件）

- 编号：`block_entity:create:item_hatch`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_hatch` → `createbedrock:item_hatch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ItemHatchBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/itemHatch/ItemHatchBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:item_hatch` / block：[item_hatch.json](../../../bedrock/behavior_pack/blocks/item_hatch.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_hatch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/item_hatch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[item_hatch](05-logistics-02.md#object-block-create-item-hatch)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-item-vault"></a>
## 物品保险库（item_vault · 方块状态组件）

- 编号：`block_entity:create:item_vault`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:item_vault` → `createbedrock:item_vault`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ItemVaultBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/vault/ItemVaultBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:item_vault` / block：[item_vault.json](../../../bedrock/behavior_pack/blocks/item_vault.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[item_vault.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/item_vault.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[item_vault](05-logistics-02.md#object-block-create-item-vault)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-large-water-wheel"></a>
## 大型水车（large_water_wheel · 方块状态组件）

- 编号：`block_entity:create:large_water_wheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:large_water_wheel` → `createbedrock:large_water_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[LargeWaterWheelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/waterwheel/LargeWaterWheelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:large_water_wheel` / block：[large_water_wheel.json](../../../bedrock/behavior_pack/blocks/large_water_wheel.json)；几何引用 `geometry.createbedrock.water_wheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[large_water_wheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/large_water_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[large_water_wheel](02-sources-01.md#object-block-create-large-water-wheel)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-lectern-controller"></a>
## 遥控器讲台（lectern_controller · 方块状态组件）

- 编号：`block_entity:create:lectern_controller`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lectern_controller` → `createbedrock:lectern_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[LecternControllerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/link/controller/LecternControllerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:lectern_controller` / block：[lectern_controller.json](../../../bedrock/behavior_pack/blocks/lectern_controller.json)；几何引用 `geometry.createbedrock.redstone_lectern_controller`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[lectern_controller](08-controls-01.md#object-block-create-lectern-controller)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-arm"></a>
## 动力臂（mechanical_arm · 方块状态组件）

- 编号：`block_entity:create:mechanical_arm`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_arm` → `createbedrock:mechanical_arm`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ArmBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/mechanicalArm/ArmBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_arm` / block：[mechanical_arm.json](../../../bedrock/behavior_pack/blocks/mechanical_arm.json)；几何引用 `geometry.createbedrock.mechanical_arm`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_arm.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_arm.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_arm](05-logistics-02.md#object-block-create-mechanical-arm)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-bearing"></a>
## 动力轴承（mechanical_bearing · 方块状态组件）

- 编号：`block_entity:create:mechanical_bearing`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_bearing` → `createbedrock:mechanical_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MechanicalBearingBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/MechanicalBearingBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_bearing` / block：[mechanical_bearing.json](../../../bedrock/behavior_pack/blocks/mechanical_bearing.json)；几何引用 `geometry.createbedrock.mechanical_bearing`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_bearing](06-movement-01.md#object-block-create-mechanical-bearing)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-crafter"></a>
## 动力合成器（mechanical_crafter · 方块状态组件）

- 编号：`block_entity:create:mechanical_crafter`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_crafter` → `createbedrock:mechanical_crafter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MechanicalCrafterBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/crafter/MechanicalCrafterBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_crafter` / block：[mechanical_crafter.json](../../../bedrock/behavior_pack/blocks/mechanical_crafter.json)；几何引用 `geometry.createbedrock.mechanical_crafter`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[mechanical-crafter.js](../../../bedrock/behavior_pack/scripts/processing/mechanical-crafter.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_crafter.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_crafter.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_crafter](03-processing-01.md#object-block-create-mechanical-crafter)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-mixer"></a>
## 动力搅拌器（mechanical_mixer · 方块状态组件）

- 编号：`block_entity:create:mechanical_mixer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_mixer` → `createbedrock:mechanical_mixer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MechanicalMixerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/mixer/MechanicalMixerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_mixer` / block：[mechanical_mixer.json](../../../bedrock/behavior_pack/blocks/mechanical_mixer.json)；几何引用 `geometry.createbedrock.mechanical_mixer`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_mixer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_mixer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_mixer](03-processing-01.md#object-block-create-mechanical-mixer)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-piston"></a>
## 动力活塞（mechanical_piston · 方块状态组件）

- 编号：`block_entity:create:mechanical_piston`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_piston` → `createbedrock:mechanical_piston`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MechanicalPistonBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/piston/MechanicalPistonBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_piston` / block：[mechanical_piston.json](../../../bedrock/behavior_pack/blocks/mechanical_piston.json)；几何引用 `geometry.createbedrock.mechanical_piston`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_piston.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_piston.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_piston](06-movement-01.md#object-block-create-mechanical-piston)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-press"></a>
## 动力冲压机（mechanical_press · 方块状态组件）

- 编号：`block_entity:create:mechanical_press`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_press` → `createbedrock:mechanical_press`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MechanicalPressBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/press/MechanicalPressBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_press` / block：[mechanical_press.json](../../../bedrock/behavior_pack/blocks/mechanical_press.json)；几何引用 `geometry.createbedrock.mechanical_press`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[mechanical-press-runtime.js](../../../bedrock/behavior_pack/scripts/processing/mechanical-press-runtime.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_press.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_press.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_press](03-processing-01.md#object-block-create-mechanical-press)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-pump"></a>
## 动力泵（mechanical_pump · 方块状态组件）

- 编号：`block_entity:create:mechanical_pump`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_pump` → `createbedrock:mechanical_pump`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PumpBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pump/PumpBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_pump` / block：[mechanical_pump.json](../../../bedrock/behavior_pack/blocks/mechanical_pump.json)；几何引用 `geometry.createbedrock.mechanical_pump`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_pump.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_pump.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_pump](04-fluid-devices-01.md#object-block-create-mechanical-pump)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-mechanical-roller"></a>
## 动力压路机（mechanical_roller · 方块状态组件）

- 编号：`block_entity:create:mechanical_roller`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_roller` → `createbedrock:mechanical_roller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[RollerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/roller/RollerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_roller` / block：[mechanical_roller.json](../../../bedrock/behavior_pack/blocks/mechanical_roller.json)；几何引用 `geometry.createbedrock.mechanical_roller`；状态字段 `createbedrock:mode`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_roller.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_roller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[mechanical_roller](03-processing-01.md#object-block-create-mechanical-roller)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-millstone"></a>
## 石磨（millstone · 方块状态组件）

- 编号：`block_entity:create:millstone`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:millstone` → `createbedrock:millstone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[MillstoneBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/millstone/MillstoneBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:millstone` / block：[millstone.json](../../../bedrock/behavior_pack/blocks/millstone.json)；几何引用 `geometry.createbedrock.millstone`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[millstone-runtime.js](../../../bedrock/behavior_pack/scripts/processing/millstone-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[millstone.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/millstone.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[millstone](03-processing-01.md#object-block-create-millstone)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-motor"></a>
## 创造马达（motor · 方块状态组件）

- 编号：`block_entity:create:motor`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:motor` → `createbedrock:creative_motor`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[CreativeMotorBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/motor/CreativeMotorBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:creative_motor` / block：[creative_motor.json](../../../bedrock/behavior_pack/blocks/creative_motor.json)；几何引用 `geometry.createbedrock.creative_motor`、`geometry.createbedrock.creative_motor_vertical`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 6。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[creative-motor-removal.js](../../../bedrock/behavior_pack/scripts/equipment/creative-motor-removal.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[creative-motor-value-board.js](../../../bedrock/behavior_pack/scripts/kinetics/creative-motor-value-board.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)（共 6 个字面标识/旧账入口，实施时继续追调用链）。链接或同名字符串不证明动作已接通。
- 宿主方案：[creative_motor](02-sources-01.md#object-block-create-creative-motor)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-nixie-tube"></a>
## 辉光管（nixie_tube · 方块状态组件）

- 编号：`block_entity:create:nixie_tube`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:nixie_tube` → `createbedrock:nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[NixieTubeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/nixieTube/NixieTubeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:nixie_tube` / block：[nixie_tube.json](../../../bedrock/behavior_pack/blocks/nixie_tube.json)；几何引用 `geometry.createbedrock.redstone_nixie_tube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)、[nixie-display.js](../../../bedrock/behavior_pack/scripts/redstone/nixie-display.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[nixie_tube.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/nixie_tube.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[nixie_tube](08-controls-01.md#object-block-create-nixie-tube)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-nozzle"></a>
## 分散网（nozzle · 方块状态组件）

- 编号：`block_entity:create:nozzle`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:nozzle` → `createbedrock:nozzle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[NozzleBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/fan/NozzleBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:nozzle` / block：[nozzle.json](../../../bedrock/behavior_pack/blocks/nozzle.json)；几何引用 `geometry.createbedrock.nozzle`；状态字段 `createbedrock:active`、`minecraft:facing_direction`；permutation 6。 构建快照：7 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[nozzle.js](../../../bedrock/behavior_pack/scripts/materials/nozzle.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[nozzle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/nozzle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[nozzle](03-processing-01.md#object-block-create-nozzle)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-package-frogport"></a>
## 货物蛙港（package_frogport · 方块状态组件）

- 编号：`block_entity:create:package_frogport`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:package_frogport` → `createbedrock:package_frogport`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FrogportBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/packagePort/frogport/FrogportBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:package_frogport` / block：[package_frogport.json](../../../bedrock/behavior_pack/blocks/package_frogport.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[package_frogport.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/package_frogport.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[package_frogport](05-logistics-03.md#object-block-create-package-frogport)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-package-postbox"></a>
## 包裹邮箱（package_postbox · 方块状态组件）

- 编号：`block_entity:create:package_postbox`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:package_postbox` → `createbedrock:package_postbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PostboxBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/packagePort/postbox/PostboxBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:package_postbox` / block：[package_postbox.json](../../../bedrock/behavior_pack/blocks/package_postbox.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:color`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)、[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。
5. 邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
