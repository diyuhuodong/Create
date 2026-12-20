# 方块内部状态组件：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [奇异铃（cursed_bell · 方块状态组件）](#object-block-entity-create-cursed-bell)
- [机械手（deployer · 方块状态组件）](#object-block-entity-create-deployer)
- [置物台（depot · 方块状态组件）](#object-block-entity-create-depot)
- [呼唤铃（desk_bell · 方块状态组件）](#object-block-entity-create-desk-bell)
- [显示链接器（display_link · 方块状态组件）](#object-block-entity-create-display-link)
- [机械钻头（drill · 方块状态组件）](#object-block-entity-create-drill)
- [升降机锚点（elevator_contact · 方块状态组件）](#object-block-entity-create-elevator-contact)
- [升降机滑轮（elevator_pulley · 方块状态组件）](#object-block-entity-create-elevator-pulley)
- [安山机壳齿轮（encased_cogwheel · 方块状态组件）](#object-block-entity-create-encased-cogwheel)
- [鼓风机（encased_fan · 方块状态组件）](#object-block-entity-create-encased-fan)
- [流体管道箱（encased_fluid_pipe · 方块状态组件）](#object-block-entity-create-encased-fluid-pipe)
- [安山机壳大齿轮（encased_large_cogwheel · 方块状态组件）](#object-block-entity-create-encased-large-cogwheel)
- [安山机壳动力轴（encased_shaft · 方块状态组件）](#object-block-entity-create-encased-shaft)
- [工厂计量板（factory_panel · 方块状态组件）](#object-block-entity-create-factory-panel)
- [用于地图上的轨道标记（fake_track · 方块状态组件）](#object-block-entity-create-fake-track)
- [展示板（flap_display · 方块状态组件）](#object-block-entity-create-flap-display)
- [流体管道（fluid_pipe · 方块状态组件）](#object-block-entity-create-fluid-pipe)
- [流体储罐（fluid_tank · 方块状态组件）](#object-block-entity-create-fluid-tank)
- [流体阀门（fluid_valve · 方块状态组件）](#object-block-entity-create-fluid-valve)
- [飞轮（flywheel · 方块状态组件）](#object-block-entity-create-flywheel)
- [安山漏斗（funnel · 方块状态组件）](#object-block-entity-create-funnel)
- [龙门小车（gantry_pinion · 方块状态组件）](#object-block-entity-create-gantry-pinion)
- [起重机杆（gantry_shaft · 方块状态组件）](#object-block-entity-create-gantry-shaft)
- [十字齿轮箱（gearbox · 方块状态组件）](#object-block-entity-create-gearbox)

<a id="object-block-entity-create-cursed-bell"></a>
## 奇异铃（cursed_bell · 方块状态组件）

- 编号：`block_entity:create:cursed_bell`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cursed_bell` → `createbedrock:peculiar_bell`、`createbedrock:haunted_bell`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[HauntedBellBlockEntity.java](../../../src/main/java/com/simibubi/create/content/equipment/bell/HauntedBellBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:peculiar_bell` / block：[peculiar_bell.json](../../../bedrock/behavior_pack/blocks/peculiar_bell.json)；几何引用 `geometry.createbedrock.peculiar_bell`；状态字段 `createbedrock:powered`、`createbedrock:ringing_ticks`、`createbedrock:effect_ticks`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:haunted_bell` / block：[haunted_bell.json](../../../bedrock/behavior_pack/blocks/haunted_bell.json)；几何引用 `geometry.createbedrock.haunted_bell`；状态字段 `createbedrock:powered`、`createbedrock:ringing_ticks`、`createbedrock:effect_ticks`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[bell.js](../../../bedrock/behavior_pack/scripts/materials/bell.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[haunted_bell](08-controls-01.md#object-block-create-haunted-bell)、[peculiar_bell](08-controls-01.md#object-block-create-peculiar-bell)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-deployer"></a>
## 机械手（deployer · 方块状态组件）

- 编号：`block_entity:create:deployer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:deployer` → `createbedrock:deployer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[DeployerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/deployer/DeployerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:deployer` / block：[deployer.json](../../../bedrock/behavior_pack/blocks/deployer.json)；几何引用 `geometry.createbedrock.deployer`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:geometry`、`/components/minecraft:item_visual/geometry/identifier`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[interaction-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/interaction-processing-runtime.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[deployer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/deployer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[deployer](03-processing-01.md#object-block-create-deployer)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-depot"></a>
## 置物台（depot · 方块状态组件）

- 编号：`block_entity:create:depot`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:depot` → `createbedrock:depot`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[DepotBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/depot/DepotBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:depot` / block：[depot.json](../../../bedrock/behavior_pack/blocks/depot.json)；几何引用 `geometry.createbedrock.depot`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[depot.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/depot.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[depot](05-logistics-02.md#object-block-create-depot)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-desk-bell"></a>
## 呼唤铃（desk_bell · 方块状态组件）

- 编号：`block_entity:create:desk_bell`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:desk_bell` → `createbedrock:desk_bell`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[DeskBellBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/deskBell/DeskBellBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:desk_bell` / block：[desk_bell.json](../../../bedrock/behavior_pack/blocks/desk_bell.json)；几何引用 `geometry.createbedrock.desk_bell`、`geometry.createbedrock.desk_bell_powered`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 12。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[desk-bell.js](../../../bedrock/behavior_pack/scripts/materials/desk-bell.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[desk_bell.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/desk_bell.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[desk_bell](08-controls-01.md#object-block-create-desk-bell)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-display-link"></a>
## 显示链接器（display_link · 方块状态组件）

- 编号：`block_entity:create:display_link`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:display_link` → `createbedrock:display_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[DisplayLinkBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/displayLink/DisplayLinkBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:display_link` / block：[display_link.json](../../../bedrock/behavior_pack/blocks/display_link.json)；几何引用 `geometry.createbedrock.redstone_display_link`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[display_link.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/display_link.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[display_link](08-controls-01.md#object-block-create-display-link)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-drill"></a>
## 机械钻头（drill · 方块状态组件）

- 编号：`block_entity:create:drill`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:drill` → `createbedrock:mechanical_drill`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[DrillBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/drill/DrillBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_drill` / block：[mechanical_drill.json](../../../bedrock/behavior_pack/blocks/mechanical_drill.json)；几何引用 `geometry.createbedrock.mechanical_drill`；状态字段 `minecraft:facing_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[mechanical_drill](03-processing-01.md#object-block-create-mechanical-drill)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-elevator-contact"></a>
## 升降机锚点（elevator_contact · 方块状态组件）

- 编号：`block_entity:create:elevator_contact`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:elevator_contact` → `createbedrock:elevator_contact`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ElevatorContactBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/elevator/ElevatorContactBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:elevator_contact` / block：[elevator_contact.json](../../../bedrock/behavior_pack/blocks/elevator_contact.json)；几何引用 `geometry.createbedrock.elevator_contact`；状态字段 `createbedrock:calling`、`createbedrock:powering`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[elevator-contact-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/elevator-contact-runtime.js)、[motion-contact.js](../../../bedrock/behavior_pack/scripts/contraptions/motion-contact.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[elevator_contact](06-movement-01.md#object-block-create-elevator-contact)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-elevator-pulley"></a>
## 升降机滑轮（elevator_pulley · 方块状态组件）

- 编号：`block_entity:create:elevator_pulley`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:elevator_pulley` → `createbedrock:elevator_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ElevatorPulleyBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/elevator/ElevatorPulleyBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:elevator_pulley` / block：[elevator_pulley.json](../../../bedrock/behavior_pack/blocks/elevator_pulley.json)；几何引用 `geometry.createbedrock.elevator_pulley`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[elevator_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/elevator_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[elevator_pulley](06-movement-01.md#object-block-create-elevator-pulley)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-encased-cogwheel"></a>
## 安山机壳齿轮（encased_cogwheel · 方块状态组件）

- 编号：`block_entity:create:encased_cogwheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_cogwheel` → `createbedrock:andesite_encased_cogwheel`、`createbedrock:brass_encased_cogwheel`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SimpleKineticBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/simpleRelays/SimpleKineticBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_encased_cogwheel` / block：[andesite_encased_cogwheel.json](../../../bedrock/behavior_pack/blocks/andesite_encased_cogwheel.json)；几何引用 `geometry.createbedrock.cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_encased_cogwheel` / block：[brass_encased_cogwheel.json](../../../bedrock/behavior_pack/blocks/brass_encased_cogwheel.json)；几何引用 `geometry.createbedrock.cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_encased_cogwheel](01-transmission-01.md#object-block-create-andesite-encased-cogwheel)、[brass_encased_cogwheel](01-transmission-01.md#object-block-create-brass-encased-cogwheel)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-encased-fan"></a>
## 鼓风机（encased_fan · 方块状态组件）

- 编号：`block_entity:create:encased_fan`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_fan` → `createbedrock:encased_fan`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[EncasedFanBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/fan/EncasedFanBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:encased_fan` / block：[encased_fan.json](../../../bedrock/behavior_pack/blocks/encased_fan.json)；几何引用 `geometry.createbedrock.encased_fan`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[nozzle.js](../../../bedrock/behavior_pack/scripts/materials/nozzle.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[encased_fan.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/encased_fan.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[encased_fan](03-processing-01.md#object-block-create-encased-fan)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-encased-fluid-pipe"></a>
## 流体管道箱（encased_fluid_pipe · 方块状态组件）

- 编号：`block_entity:create:encased_fluid_pipe`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_fluid_pipe` → `createbedrock:encased_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FluidPipeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/FluidPipeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:encased_fluid_pipe` / block：[encased_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/encased_fluid_pipe.json)；几何引用 `geometry.createbedrock.encased_fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[encased_fluid_pipe](04-fluid-devices-01.md#object-block-create-encased-fluid-pipe)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-encased-large-cogwheel"></a>
## 安山机壳大齿轮（encased_large_cogwheel · 方块状态组件）

- 编号：`block_entity:create:encased_large_cogwheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_large_cogwheel` → `createbedrock:andesite_encased_large_cogwheel`、`createbedrock:brass_encased_large_cogwheel`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SimpleKineticBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/simpleRelays/SimpleKineticBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_encased_large_cogwheel` / block：[andesite_encased_large_cogwheel.json](../../../bedrock/behavior_pack/blocks/andesite_encased_large_cogwheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_encased_large_cogwheel` / block：[brass_encased_large_cogwheel.json](../../../bedrock/behavior_pack/blocks/brass_encased_large_cogwheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_encased_large_cogwheel](01-transmission-01.md#object-block-create-andesite-encased-large-cogwheel)、[brass_encased_large_cogwheel](01-transmission-01.md#object-block-create-brass-encased-large-cogwheel)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-encased-shaft"></a>
## 安山机壳动力轴（encased_shaft · 方块状态组件）

- 编号：`block_entity:create:encased_shaft`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_shaft` → `createbedrock:andesite_encased_shaft`、`createbedrock:brass_encased_shaft`、`createbedrock:metal_girder_encased_shaft`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[KineticBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/base/KineticBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_encased_shaft` / block：[andesite_encased_shaft.json](../../../bedrock/behavior_pack/blocks/andesite_encased_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_encased_shaft` / block：[brass_encased_shaft.json](../../../bedrock/behavior_pack/blocks/brass_encased_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:metal_girder_encased_shaft` / block：[metal_girder_encased_shaft.json](../../../bedrock/behavior_pack/blocks/metal_girder_encased_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_encased_shaft](01-transmission-01.md#object-block-create-andesite-encased-shaft)、[brass_encased_shaft](01-transmission-01.md#object-block-create-brass-encased-shaft)、[metal_girder_encased_shaft](01-transmission-01.md#object-block-create-metal-girder-encased-shaft)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-factory-panel"></a>
## 工厂计量板（factory_panel · 方块状态组件）

- 编号：`block_entity:create:factory_panel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:factory_panel` → `createbedrock:factory_gauge`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FactoryPanelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/factoryBoard/FactoryPanelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:factory_gauge` / block：[factory_gauge.json](../../../bedrock/behavior_pack/blocks/factory_gauge.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:signal`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[factory_gauge](05-logistics-02.md#object-block-create-factory-gauge)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-fake-track"></a>
## 用于地图上的轨道标记（fake_track · 方块状态组件）

- 编号：`block_entity:create:fake_track`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fake_track` → `createbedrock:fake_track`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FakeTrackBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/track/FakeTrackBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:fake_track` / block：[fake_track.json](../../../bedrock/behavior_pack/blocks/fake_track.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[fake_track](07-trains-01.md#object-block-create-fake-track)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-flap-display"></a>
## 展示板（flap_display · 方块状态组件）

- 编号：`block_entity:create:flap_display`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:flap_display` → `createbedrock:display_board`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FlapDisplayBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/display/FlapDisplayBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:display_board` / block：[display_board.json](../../../bedrock/behavior_pack/blocks/display_board.json)；几何引用 `geometry.createbedrock.display_board`；状态字段 `createbedrock:active`、`createbedrock:glowing`、`minecraft:facing_direction`；permutation 6。 构建快照：5 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[display-board.js](../../../bedrock/behavior_pack/scripts/materials/display-board.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[display_board](08-controls-01.md#object-block-create-display-board)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-fluid-pipe"></a>
## 流体管道（fluid_pipe · 方块状态组件）

- 编号：`block_entity:create:fluid_pipe`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_pipe` → `createbedrock:fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FluidPipeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/FluidPipeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:fluid_pipe` / block：[fluid_pipe.json](../../../bedrock/behavior_pack/blocks/fluid_pipe.json)；几何引用 `geometry.createbedrock.fluid_pipe`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_pipe.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_pipe.json)、[fluid_pipe_vertical.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_pipe_vertical.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[fluid_pipe](04-fluid-devices-01.md#object-block-create-fluid-pipe)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-fluid-tank"></a>
## 流体储罐（fluid_tank · 方块状态组件）

- 编号：`block_entity:create:fluid_tank`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_tank` → `createbedrock:fluid_tank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FluidTankBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/tank/FluidTankBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:fluid_tank` / block：[fluid_tank.json](../../../bedrock/behavior_pack/blocks/fluid_tank.json)；几何引用 `geometry.createbedrock.fluid_tank`、`geometry.createbedrock.fluid_tank_bottom`、`geometry.createbedrock.fluid_tank_middle`、`geometry.createbedrock.fluid_tank_top`、`geometry.createbedrock.fluid_tank_level_1`、`geometry.createbedrock.fluid_tank_level_2`、`geometry.createbedrock.fluid_tank_level_3`、`geometry.createbedrock.fluid_tank_level_4`、`geometry.createbedrock.fluid_tank_bottom_level_4`、`geometry.createbedrock.fluid_tank_middle_level_4`、`geometry.createbedrock.fluid_tank_top_level_1`、`geometry.createbedrock.fluid_tank_top_level_2`、`geometry.createbedrock.fluid_tank_top_level_3`、`geometry.createbedrock.fluid_tank_top_level_4`；状态字段 `createbedrock:tank_segment`、`createbedrock:fluid_level`、`createbedrock:fluid_kind`；permutation 17。 构建快照：25 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_tank.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_tank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[fluid_tank](04-fluid-devices-01.md#object-block-create-fluid-tank)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-fluid-valve"></a>
## 流体阀门（fluid_valve · 方块状态组件）

- 编号：`block_entity:create:fluid_valve`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:fluid_valve` → `createbedrock:fluid_valve`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FluidValveBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/valve/FluidValveBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:fluid_valve` / block：[fluid_valve.json](../../../bedrock/behavior_pack/blocks/fluid_valve.json)；几何引用 `geometry.createbedrock.fluid_valve`；状态字段 `createbedrock:open`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[fluid_valve.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/fluid_valve.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[fluid_valve](04-fluid-devices-01.md#object-block-create-fluid-valve)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-flywheel"></a>
## 飞轮（flywheel · 方块状态组件）

- 编号：`block_entity:create:flywheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:flywheel` → `createbedrock:flywheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FlywheelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/flywheel/FlywheelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:flywheel` / block：[flywheel.json](../../../bedrock/behavior_pack/blocks/flywheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[flywheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/flywheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[flywheel](02-sources-01.md#object-block-create-flywheel)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-funnel"></a>
## 安山漏斗（funnel · 方块状态组件）

- 编号：`block_entity:create:funnel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:funnel` → `createbedrock:andesite_funnel`、`createbedrock:brass_funnel`、`createbedrock:andesite_belt_funnel`、`createbedrock:brass_belt_funnel`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[FunnelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/funnel/FunnelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_funnel` / block：[andesite_funnel.json](../../../bedrock/behavior_pack/blocks/andesite_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_funnel` / block：[brass_funnel.json](../../../bedrock/behavior_pack/blocks/brass_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:andesite_belt_funnel` / block：[andesite_belt_funnel.json](../../../bedrock/behavior_pack/blocks/andesite_belt_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_belt_funnel` / block：[brass_belt_funnel.json](../../../bedrock/behavior_pack/blocks/brass_belt_funnel.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_belt_funnel](05-logistics-01.md#object-block-create-andesite-belt-funnel)、[andesite_funnel](05-logistics-01.md#object-block-create-andesite-funnel)、[brass_belt_funnel](05-logistics-01.md#object-block-create-brass-belt-funnel)、[brass_funnel](05-logistics-01.md#object-block-create-brass-funnel)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-gantry-pinion"></a>
## 龙门小车（gantry_pinion · 方块状态组件）

- 编号：`block_entity:create:gantry_pinion`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gantry_pinion` → `createbedrock:gantry_carriage`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[GantryCarriageBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/gantry/GantryCarriageBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:gantry_carriage` / block：[gantry_carriage.json](../../../bedrock/behavior_pack/blocks/gantry_carriage.json)；几何引用 `geometry.createbedrock.gantry_carriage`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[gantry_carriage](06-movement-01.md#object-block-create-gantry-carriage)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-gantry-shaft"></a>
## 起重机杆（gantry_shaft · 方块状态组件）

- 编号：`block_entity:create:gantry_shaft`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gantry_shaft` → `createbedrock:gantry_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[GantryShaftBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/gantry/GantryShaftBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:gantry_shaft` / block：[gantry_shaft.json](../../../bedrock/behavior_pack/blocks/gantry_shaft.json)；几何引用 `geometry.createbedrock.gantry_shaft`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gantry_shaft.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gantry_shaft.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[gantry_shaft](06-movement-01.md#object-block-create-gantry-shaft)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-gearbox"></a>
## 十字齿轮箱（gearbox · 方块状态组件）

- 编号：`block_entity:create:gearbox`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gearbox` → `createbedrock:gearbox`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[GearboxBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/gearbox/GearboxBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:gearbox` / block：[gearbox.json](../../../bedrock/behavior_pack/blocks/gearbox.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gearbox.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearbox.json)、[gearbox_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/gearbox_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[gearbox](01-transmission-01.md#object-block-create-gearbox)；此组件不要另做一件可摆放物品。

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
