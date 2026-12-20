# 方块内部状态组件：逐对象改造方案 4

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [打包机（packager · 方块状态组件）](#object-block-entity-create-packager)
- [打包链路（packager_link · 方块状态组件）](#object-block-entity-create-packager-link)
- [奇异钟（peculiar_bell · 方块状态组件）](#object-block-entity-create-peculiar-bell)
- [置物板（placard · 方块状态组件）](#object-block-entity-create-placard)
- [移动式流体接口（portable_fluid_interface · 方块状态组件）](#object-block-entity-create-portable-fluid-interface)
- [移动式存储接口（portable_storage_interface · 方块状态组件）](#object-block-entity-create-portable-storage-interface)
- [动力曲轴（powered_shaft · 方块状态组件）](#object-block-entity-create-powered-shaft)
- [脉冲延长器（pulse_extender · 方块状态组件）](#object-block-entity-create-pulse-extender)
- [脉冲中继器（pulse_repeater · 方块状态组件）](#object-block-entity-create-pulse-repeater)
- [脉冲计时器（pulse_timer · 方块状态组件）](#object-block-entity-create-pulse-timer)
- [无线红石信号终端（redstone_link · 方块状态组件）](#object-block-entity-create-redstone-link)
- [红石请求器（redstone_requester · 方块状态组件）](#object-block-entity-create-redstone-requester)
- [理包机（repackager · 方块状态组件）](#object-block-entity-create-repackager)
- [绳索滑轮（rope_pulley · 方块状态组件）](#object-block-entity-create-rope-pulley)
- [转速控制器（rotation_speed_controller · 方块状态组件）](#object-block-entity-create-rotation-speed-controller)
- [机械锯（saw · 方块状态组件）](#object-block-entity-create-saw)
- [蓝图桌（schematic_table · 方块状态组件）](#object-block-entity-create-schematic-table)
- [蓝图加农炮（schematicannon · 方块状态组件）](#object-block-entity-create-schematicannon)
- [可编程齿轮箱（sequenced_gearshift · 方块状态组件）](#object-block-entity-create-sequenced-gearshift)
- [动力轴（simple_kinetic · 方块状态组件）](#object-block-entity-create-simple-kinetic)
- [安山滑动门（sliding_door · 方块状态组件）](#object-block-entity-create-sliding-door)
- [智能溜槽（smart_chute · 方块状态组件）](#object-block-entity-create-smart-chute)
- [智能流体管道（smart_fluid_pipe · 方块状态组件）](#object-block-entity-create-smart-fluid-pipe)
- [转速表（speedometer · 方块状态组件）](#object-block-entity-create-speedometer)

<a id="object-block-entity-create-packager"></a>
## 打包机（packager · 方块状态组件）

- 编号：`block_entity:create:packager`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:packager` → `createbedrock:packager`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PackagerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/packager/PackagerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:packager` / block：[packager.json](../../../bedrock/behavior_pack/blocks/packager.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[packager.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/packager.json)、[packager_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/packager_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[packager](05-logistics-03.md#object-block-create-packager)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-packager-link"></a>
## 打包链路（packager_link · 方块状态组件）

- 编号：`block_entity:create:packager_link`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:packager_link` → `createbedrock:packager_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PackagerLinkBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/packagerLink/PackagerLinkBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:packager_link` / block：[packager_link.json](../../../bedrock/behavior_pack/blocks/packager_link.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-block-entity-create-peculiar-bell"></a>
## 奇异钟（peculiar_bell · 方块状态组件）

- 编号：`block_entity:create:peculiar_bell`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:peculiar_bell` → `createbedrock:peculiar_bell`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PeculiarBellBlockEntity.java](../../../src/main/java/com/simibubi/create/content/equipment/bell/PeculiarBellBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:peculiar_bell` / block：[peculiar_bell.json](../../../bedrock/behavior_pack/blocks/peculiar_bell.json)；几何引用 `geometry.createbedrock.peculiar_bell`；状态字段 `createbedrock:powered`、`createbedrock:ringing_ticks`、`createbedrock:effect_ticks`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[bell.js](../../../bedrock/behavior_pack/scripts/materials/bell.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[peculiar_bell.json](../../../src/generated/resources/data/create/recipe/crafting/curiosities/peculiar_bell.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[peculiar_bell](08-controls-01.md#object-block-create-peculiar-bell)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-placard"></a>
## 置物板（placard · 方块状态组件）

- 编号：`block_entity:create:placard`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:placard` → `createbedrock:placard`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PlacardBlockEntity.java](../../../src/main/java/com/simibubi/create/content/decoration/placard/PlacardBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:placard` / block：[placard.json](../../../bedrock/behavior_pack/blocks/placard.json)；几何引用 `geometry.createbedrock.placard`；状态字段 `createbedrock:has_item`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 11。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[placard.js](../../../bedrock/behavior_pack/scripts/materials/placard.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[placard.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/placard.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[placard](08-controls-01.md#object-block-create-placard)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-portable-fluid-interface"></a>
## 移动式流体接口（portable_fluid_interface · 方块状态组件）

- 编号：`block_entity:create:portable_fluid_interface`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:portable_fluid_interface` → `createbedrock:portable_fluid_interface`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PortableFluidInterfaceBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/psi/PortableFluidInterfaceBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:portable_fluid_interface` / block：[portable_fluid_interface.json](../../../bedrock/behavior_pack/blocks/portable_fluid_interface.json)；几何引用 `geometry.createbedrock.portable_fluid_interface`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[portable_fluid_interface.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/portable_fluid_interface.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[portable_fluid_interface](04-fluid-devices-02.md#object-block-create-portable-fluid-interface)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-portable-storage-interface"></a>
## 移动式存储接口（portable_storage_interface · 方块状态组件）

- 编号：`block_entity:create:portable_storage_interface`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:portable_storage_interface` → `createbedrock:portable_storage_interface`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PortableItemInterfaceBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/psi/PortableItemInterfaceBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:portable_storage_interface` / block：[portable_storage_interface.json](../../../bedrock/behavior_pack/blocks/portable_storage_interface.json)；几何引用 `geometry.createbedrock.portable_storage_interface`；状态字段 `createbedrock:connected`、`minecraft:facing_direction`；permutation 6。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[portable_storage_interface.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/portable_storage_interface.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[portable_storage_interface](05-logistics-03.md#object-block-create-portable-storage-interface)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-powered-shaft"></a>
## 动力曲轴（powered_shaft · 方块状态组件）

- 编号：`block_entity:create:powered_shaft`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:powered_shaft` → `createbedrock:powered_shaft`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PoweredShaftBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/steamEngine/PoweredShaftBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:powered_shaft` / block：[powered_shaft.json](../../../bedrock/behavior_pack/blocks/powered_shaft.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[powered_shaft](01-transmission-01.md#object-block-create-powered-shaft)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-pulse-extender"></a>
## 脉冲延长器（pulse_extender · 方块状态组件）

- 编号：`block_entity:create:pulse_extender`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_extender` → `createbedrock:pulse_extender`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PulseExtenderBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/PulseExtenderBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:pulse_extender` / block：[pulse_extender.json](../../../bedrock/behavior_pack/blocks/pulse_extender.json)；几何引用 `geometry.createbedrock.redstone_pulse_extender`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_extender.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_extender.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[pulse_extender](08-controls-02.md#object-block-create-pulse-extender)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-pulse-repeater"></a>
## 脉冲中继器（pulse_repeater · 方块状态组件）

- 编号：`block_entity:create:pulse_repeater`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_repeater` → `createbedrock:pulse_repeater`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PulseRepeaterBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/PulseRepeaterBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:pulse_repeater` / block：[pulse_repeater.json](../../../bedrock/behavior_pack/blocks/pulse_repeater.json)；几何引用 `geometry.createbedrock.redstone_pulse_repeater`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_repeater.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_repeater.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[pulse_repeater](08-controls-02.md#object-block-create-pulse-repeater)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-pulse-timer"></a>
## 脉冲计时器（pulse_timer · 方块状态组件）

- 编号：`block_entity:create:pulse_timer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_timer` → `createbedrock:pulse_timer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PulseTimerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/PulseTimerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:pulse_timer` / block：[pulse_timer.json](../../../bedrock/behavior_pack/blocks/pulse_timer.json)；几何引用 `geometry.createbedrock.redstone_pulse_timer`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_timer.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_timer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[pulse_timer](08-controls-02.md#object-block-create-pulse-timer)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-redstone-link"></a>
## 无线红石信号终端（redstone_link · 方块状态组件）

- 编号：`block_entity:create:redstone_link`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:redstone_link` → `createbedrock:redstone_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[RedstoneLinkBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/link/RedstoneLinkBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:redstone_link` / block：[redstone_link.json](../../../bedrock/behavior_pack/blocks/redstone_link.json)；几何引用 `geometry.createbedrock.redstone_link`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[redstone_link.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_link.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[redstone_link](08-controls-02.md#object-block-create-redstone-link)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-redstone-requester"></a>
## 红石请求器（redstone_requester · 方块状态组件）

- 编号：`block_entity:create:redstone_requester`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:redstone_requester` → `createbedrock:redstone_requester`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[RedstoneRequesterBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/redstoneRequester/RedstoneRequesterBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:redstone_requester` / block：[redstone_requester.json](../../../bedrock/behavior_pack/blocks/redstone_requester.json)；几何引用 `geometry.createbedrock.redstone_requester`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[redstone_requester.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_requester.json)、[redstone_requester_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_requester_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[redstone_requester](05-logistics-03.md#object-block-create-redstone-requester)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-repackager"></a>
## 理包机（repackager · 方块状态组件）

- 编号：`block_entity:create:repackager`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:repackager` → `createbedrock:repackager`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[RepackagerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/packager/repackager/RepackagerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:repackager` / block：[repackager.json](../../../bedrock/behavior_pack/blocks/repackager.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[repackager_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/repackager_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[repackager](05-logistics-03.md#object-block-create-repackager)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-rope-pulley"></a>
## 绳索滑轮（rope_pulley · 方块状态组件）

- 编号：`block_entity:create:rope_pulley`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rope_pulley` → `createbedrock:rope_pulley`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[PulleyBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/pulley/PulleyBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:rope_pulley` / block：[rope_pulley.json](../../../bedrock/behavior_pack/blocks/rope_pulley.json)；几何引用 `geometry.createbedrock.rope_pulley`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rope_pulley.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/rope_pulley.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[rope_pulley](06-movement-01.md#object-block-create-rope-pulley)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-rotation-speed-controller"></a>
## 转速控制器（rotation_speed_controller · 方块状态组件）

- 编号：`block_entity:create:rotation_speed_controller`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rotation_speed_controller` → `createbedrock:rotation_speed_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SpeedControllerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/speedController/SpeedControllerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:rotation_speed_controller` / block：[rotation_speed_controller.json](../../../bedrock/behavior_pack/blocks/rotation_speed_controller.json)；几何引用 `geometry.createbedrock.redstone_rotation_speed_controller`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rotation_speed_controller.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/rotation_speed_controller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[rotation_speed_controller](01-transmission-01.md#object-block-create-rotation-speed-controller)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-saw"></a>
## 机械锯（saw · 方块状态组件）

- 编号：`block_entity:create:saw`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:saw` → `createbedrock:mechanical_saw`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SawBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/saw/SawBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:mechanical_saw` / block：[mechanical_saw.json](../../../bedrock/behavior_pack/blocks/mechanical_saw.json)；几何引用 `geometry.createbedrock.mechanical_saw`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[mechanical_saw](03-processing-01.md#object-block-create-mechanical-saw)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-schematic-table"></a>
## 蓝图桌（schematic_table · 方块状态组件）

- 编号：`block_entity:create:schematic_table`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematic_table` → `createbedrock:schematic_table`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SchematicTableBlockEntity.java](../../../src/main/java/com/simibubi/create/content/schematics/table/SchematicTableBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:schematic_table` / block：[schematic_table.json](../../../bedrock/behavior_pack/blocks/schematic_table.json)；几何引用 `geometry.createbedrock.schematic_table`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schematic_table.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/schematic_table.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[schematic_table](10-schematics-01.md#object-block-create-schematic-table)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-schematicannon"></a>
## 蓝图加农炮（schematicannon · 方块状态组件）

- 编号：`block_entity:create:schematicannon`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematicannon` → `createbedrock:schematicannon`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SchematicannonBlockEntity.java](../../../src/main/java/com/simibubi/create/content/schematics/cannon/SchematicannonBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:schematicannon` / block：[schematicannon.json](../../../bedrock/behavior_pack/blocks/schematicannon.json)；几何引用 `geometry.createbedrock.schematicannon`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schematicannon.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/schematicannon.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[schematicannon](10-schematics-01.md#object-block-create-schematicannon)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-sequenced-gearshift"></a>
## 可编程齿轮箱（sequenced_gearshift · 方块状态组件）

- 编号：`block_entity:create:sequenced_gearshift`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sequenced_gearshift` → `createbedrock:sequenced_gearshift`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SequencedGearshiftBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/transmission/sequencer/SequencedGearshiftBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:sequenced_gearshift` / block：[sequenced_gearshift.json](../../../bedrock/behavior_pack/blocks/sequenced_gearshift.json)；几何引用 `geometry.createbedrock.shaft`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[redstone-target.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-target.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sequenced_gearshift.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sequenced_gearshift.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[sequenced_gearshift](01-transmission-01.md#object-block-create-sequenced-gearshift)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-simple-kinetic"></a>
## 动力轴（simple_kinetic · 方块状态组件）

- 编号：`block_entity:create:simple_kinetic`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:simple_kinetic` → `createbedrock:shaft`、`createbedrock:cogwheel`、`createbedrock:large_cogwheel`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[BracketedKineticBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/simpleRelays/BracketedKineticBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:shaft` / block：[shaft.json](../../../bedrock/behavior_pack/blocks/shaft.json)；几何引用 `geometry.createbedrock.shaft`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:cogwheel` / block：[cogwheel.json](../../../bedrock/behavior_pack/blocks/cogwheel.json)；几何引用 `geometry.createbedrock.cogwheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:large_cogwheel` / block：[large_cogwheel.json](../../../bedrock/behavior_pack/blocks/large_cogwheel.json)；几何引用 `geometry.createbedrock.large_cogwheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[cogwheel](01-transmission-01.md#object-block-create-cogwheel)、[large_cogwheel](01-transmission-01.md#object-block-create-large-cogwheel)、[shaft](01-transmission-01.md#object-block-create-shaft)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-sliding-door"></a>
## 安山滑动门（sliding_door · 方块状态组件）

- 编号：`block_entity:create:sliding_door`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sliding_door` → `createbedrock:andesite_door`、`createbedrock:brass_door`、`createbedrock:copper_door`、`createbedrock:framed_glass_door`、`createbedrock:train_door`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SlidingDoorBlockEntity.java](../../../src/main/java/com/simibubi/create/content/decoration/slidingDoor/SlidingDoorBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_door` / block：[andesite_door.json](../../../bedrock/behavior_pack/blocks/andesite_door.json)；几何引用 `geometry.createbedrock.andesite_door_bottom`、`geometry.createbedrock.andesite_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_door` / block：[brass_door.json](../../../bedrock/behavior_pack/blocks/brass_door.json)；几何引用 `geometry.createbedrock.brass_door_bottom`、`geometry.createbedrock.brass_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copper_door` / block：[copper_door.json](../../../bedrock/behavior_pack/blocks/copper_door.json)；几何引用 `geometry.createbedrock.copper_door_bottom`、`geometry.createbedrock.copper_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:framed_glass_door` / block：[framed_glass_door.json](../../../bedrock/behavior_pack/blocks/framed_glass_door.json)；几何引用 `geometry.createbedrock.framed_glass_door_bottom`、`geometry.createbedrock.framed_glass_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:train_door` / block：[train_door.json](../../../bedrock/behavior_pack/blocks/train_door.json)；几何引用 `geometry.createbedrock.train_door_bottom`、`geometry.createbedrock.train_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)、[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_door](11-doors-windows-01.md#object-block-create-andesite-door)、[brass_door](11-doors-windows-01.md#object-block-create-brass-door)、[copper_door](11-doors-windows-01.md#object-block-create-copper-door)、[framed_glass_door](11-doors-windows-01.md#object-block-create-framed-glass-door)、[train_door](11-doors-windows-02.md#object-block-create-train-door)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。
5. 门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-smart-chute"></a>
## 智能溜槽（smart_chute · 方块状态组件）

- 编号：`block_entity:create:smart_chute`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:smart_chute` → `createbedrock:smart_chute`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SmartChuteBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/chute/SmartChuteBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:smart_chute` / block：[smart_chute.json](../../../bedrock/behavior_pack/blocks/smart_chute.json)；几何引用 `geometry.createbedrock.chute`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[smart_chute.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/smart_chute.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[smart_chute](05-logistics-03.md#object-block-create-smart-chute)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-smart-fluid-pipe"></a>
## 智能流体管道（smart_fluid_pipe · 方块状态组件）

- 编号：`block_entity:create:smart_fluid_pipe`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:smart_fluid_pipe` → `createbedrock:smart_fluid_pipe`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SmartFluidPipeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/pipes/SmartFluidPipeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:smart_fluid_pipe` / block：[smart_fluid_pipe.json](../../../bedrock/behavior_pack/blocks/smart_fluid_pipe.json)；几何引用 `geometry.createbedrock.smart_fluid_pipe`；状态字段 `createbedrock:fluid_filter`、`minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[smart_fluid_pipe.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/smart_fluid_pipe.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[smart_fluid_pipe](04-fluid-devices-02.md#object-block-create-smart-fluid-pipe)；此组件不要另做一件可摆放物品。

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

<a id="object-block-entity-create-speedometer"></a>
## 转速表（speedometer · 方块状态组件）

- 编号：`block_entity:create:speedometer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:speedometer` → `createbedrock:speedometer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SpeedGaugeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/gauge/SpeedGaugeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:speedometer` / block：[speedometer.json](../../../bedrock/behavior_pack/blocks/speedometer.json)；几何引用 `geometry.createbedrock.speedometer_gauge_0`、`geometry.createbedrock.speedometer_gauge_1`、`geometry.createbedrock.speedometer_gauge_2`、`geometry.createbedrock.speedometer_gauge_3`、`geometry.createbedrock.speedometer_gauge_4`、`geometry.createbedrock.speedometer_gauge_5`、`geometry.createbedrock.speedometer_gauge_6`、`geometry.createbedrock.speedometer_gauge_7`、`geometry.createbedrock.speedometer_gauge_8`、`geometry.createbedrock.speedometer_gauge_9`、`geometry.createbedrock.speedometer_gauge_10`、`geometry.createbedrock.speedometer_gauge_11`、`geometry.createbedrock.speedometer_gauge_12`、`geometry.createbedrock.speedometer_gauge_13`、`geometry.createbedrock.speedometer_gauge_14`、`geometry.createbedrock.speedometer_gauge_15`；状态字段 `createbedrock:axis`、`createbedrock:dial_level`、`createbedrock:gauge_color`、`createbedrock:signal`、`minecraft:facing_direction`；permutation 36。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[gauge.js](../../../bedrock/behavior_pack/scripts/materials/gauge.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[speedometer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/speedometer.json)、[speedometer_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/speedometer_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[speedometer](08-controls-02.md#object-block-create-speedometer)；此组件不要另做一件可摆放物品。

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
