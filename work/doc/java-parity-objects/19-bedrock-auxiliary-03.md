# Bedrock 扩展与辅助定义：逐对象改造方案 3

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [contraption_part_haunted_bell（contraption_part_haunted_bell · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-haunted-bell)
- [contraption_part_hose_pulley（contraption_part_hose_pulley · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-hose-pulley)
- [contraption_part_industrial_iron_block（contraption_part_industrial_iron_block · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-industrial-iron-block)
- [contraption_part_item_hatch（contraption_part_item_hatch · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-item-hatch)
- [contraption_part_item_vault（contraption_part_item_vault · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-item-vault)
- [contraption_part_large_cogwheel（contraption_part_large_cogwheel · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-large-cogwheel)
- [contraption_part_lectern_controller（contraption_part_lectern_controller · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-lectern-controller)
- [contraption_part_light_blue_nixie_tube（contraption_part_light_blue_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-light-blue-nixie-tube)
- [contraption_part_light_blue_sail（contraption_part_light_blue_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-light-blue-sail)
- [contraption_part_light_gray_nixie_tube（contraption_part_light_gray_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-light-gray-nixie-tube)
- [contraption_part_light_gray_sail（contraption_part_light_gray_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-light-gray-sail)
- [contraption_part_lime_nixie_tube（contraption_part_lime_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-lime-nixie-tube)
- [contraption_part_lime_sail（contraption_part_lime_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-lime-sail)
- [contraption_part_linear_chassis（contraption_part_linear_chassis · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-linear-chassis)
- [contraption_part_magenta_nixie_tube（contraption_part_magenta_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-magenta-nixie-tube)
- [contraption_part_magenta_sail（contraption_part_magenta_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-magenta-sail)
- [contraption_part_mechanical_arm（contraption_part_mechanical_arm · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-arm)
- [contraption_part_mechanical_crafter（contraption_part_mechanical_crafter · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-crafter)
- [contraption_part_mechanical_drill（contraption_part_mechanical_drill · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-drill)
- [contraption_part_mechanical_harvester（contraption_part_mechanical_harvester · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-harvester)
- [contraption_part_mechanical_piston（contraption_part_mechanical_piston · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-piston)
- [contraption_part_mechanical_piston_head（contraption_part_mechanical_piston_head · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-piston-head)
- [contraption_part_mechanical_plough（contraption_part_mechanical_plough · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-plough)
- [contraption_part_mechanical_press（contraption_part_mechanical_press · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-mechanical-press)

<a id="object-bedrock-entity-createbedrock-contraption-part-haunted-bell"></a>
## contraption_part_haunted_bell（contraption_part_haunted_bell · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_haunted_bell`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_haunted_bell`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_haunted_bell` / entity：[contraption_part_haunted_bell.json](../../../bedrock/behavior_pack/entities/contraption_part_haunted_bell.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-hose-pulley"></a>
## contraption_part_hose_pulley（contraption_part_hose_pulley · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_hose_pulley`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_hose_pulley`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_hose_pulley` / entity：[contraption_part_hose_pulley.json](../../../bedrock/behavior_pack/entities/contraption_part_hose_pulley.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-industrial-iron-block"></a>
## contraption_part_industrial_iron_block（contraption_part_industrial_iron_block · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_industrial_iron_block`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_industrial_iron_block`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_industrial_iron_block` / entity：[contraption_part_industrial_iron_block.json](../../../bedrock/behavior_pack/entities/contraption_part_industrial_iron_block.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-item-hatch"></a>
## contraption_part_item_hatch（contraption_part_item_hatch · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_item_hatch`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_item_hatch`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_item_hatch` / entity：[contraption_part_item_hatch.json](../../../bedrock/behavior_pack/entities/contraption_part_item_hatch.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-item-vault"></a>
## contraption_part_item_vault（contraption_part_item_vault · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_item_vault`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_item_vault`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_item_vault` / entity：[contraption_part_item_vault.json](../../../bedrock/behavior_pack/entities/contraption_part_item_vault.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-large-cogwheel"></a>
## contraption_part_large_cogwheel（contraption_part_large_cogwheel · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_large_cogwheel`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_large_cogwheel`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_large_cogwheel` / entity：[contraption_part_large_cogwheel.json](../../../bedrock/behavior_pack/entities/contraption_part_large_cogwheel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-lectern-controller"></a>
## contraption_part_lectern_controller（contraption_part_lectern_controller · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_lectern_controller`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_lectern_controller`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_lectern_controller` / entity：[contraption_part_lectern_controller.json](../../../bedrock/behavior_pack/entities/contraption_part_lectern_controller.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-light-blue-nixie-tube"></a>
## contraption_part_light_blue_nixie_tube（contraption_part_light_blue_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_light_blue_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_light_blue_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_light_blue_nixie_tube` / entity：[contraption_part_light_blue_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_light_blue_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-light-blue-sail"></a>
## contraption_part_light_blue_sail（contraption_part_light_blue_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_light_blue_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_light_blue_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_light_blue_sail` / entity：[contraption_part_light_blue_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_light_blue_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-light-gray-nixie-tube"></a>
## contraption_part_light_gray_nixie_tube（contraption_part_light_gray_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_light_gray_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_light_gray_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_light_gray_nixie_tube` / entity：[contraption_part_light_gray_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_light_gray_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-light-gray-sail"></a>
## contraption_part_light_gray_sail（contraption_part_light_gray_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_light_gray_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_light_gray_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_light_gray_sail` / entity：[contraption_part_light_gray_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_light_gray_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-lime-nixie-tube"></a>
## contraption_part_lime_nixie_tube（contraption_part_lime_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_lime_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_lime_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_lime_nixie_tube` / entity：[contraption_part_lime_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_lime_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-lime-sail"></a>
## contraption_part_lime_sail（contraption_part_lime_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_lime_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_lime_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_lime_sail` / entity：[contraption_part_lime_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_lime_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-linear-chassis"></a>
## contraption_part_linear_chassis（contraption_part_linear_chassis · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_linear_chassis`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_linear_chassis`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_linear_chassis` / entity：[contraption_part_linear_chassis.json](../../../bedrock/behavior_pack/entities/contraption_part_linear_chassis.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-magenta-nixie-tube"></a>
## contraption_part_magenta_nixie_tube（contraption_part_magenta_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_magenta_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_magenta_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_magenta_nixie_tube` / entity：[contraption_part_magenta_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_magenta_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-magenta-sail"></a>
## contraption_part_magenta_sail（contraption_part_magenta_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_magenta_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_magenta_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_magenta_sail` / entity：[contraption_part_magenta_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_magenta_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-arm"></a>
## contraption_part_mechanical_arm（contraption_part_mechanical_arm · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_arm`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_arm`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_arm` / entity：[contraption_part_mechanical_arm.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_arm.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-crafter"></a>
## contraption_part_mechanical_crafter（contraption_part_mechanical_crafter · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_crafter`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_crafter`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_crafter` / entity：[contraption_part_mechanical_crafter.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_crafter.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-drill"></a>
## contraption_part_mechanical_drill（contraption_part_mechanical_drill · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_drill`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_drill`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_drill` / entity：[contraption_part_mechanical_drill.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_drill.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-harvester"></a>
## contraption_part_mechanical_harvester（contraption_part_mechanical_harvester · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_harvester`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_harvester`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_harvester` / entity：[contraption_part_mechanical_harvester.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_harvester.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-piston"></a>
## contraption_part_mechanical_piston（contraption_part_mechanical_piston · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_piston`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_piston`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_piston` / entity：[contraption_part_mechanical_piston.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_piston.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-piston-head"></a>
## contraption_part_mechanical_piston_head（contraption_part_mechanical_piston_head · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_piston_head`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_piston_head`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_piston_head` / entity：[contraption_part_mechanical_piston_head.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_piston_head.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-plough"></a>
## contraption_part_mechanical_plough（contraption_part_mechanical_plough · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_plough`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_plough`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_plough` / entity：[contraption_part_mechanical_plough.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_plough.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-mechanical-press"></a>
## contraption_part_mechanical_press（contraption_part_mechanical_press · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_mechanical_press`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_mechanical_press`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_mechanical_press` / entity：[contraption_part_mechanical_press.json](../../../bedrock/behavior_pack/entities/contraption_part_mechanical_press.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
