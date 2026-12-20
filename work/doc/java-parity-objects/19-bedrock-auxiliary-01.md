# Bedrock 扩展与辅助定义：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [容量升级（capacity_upgrade · Bedrock 补充定义）](#object-bedrock-item-createbedrock-capacity-upgrade)
- [Create 工程师指南（engineers_guide · Bedrock 补充定义）](#object-bedrock-item-createbedrock-engineers-guide)
- [包裹（package · Bedrock 补充定义）](#object-bedrock-item-createbedrock-package)
- [土豆回收升级（potato_recovery_upgrade · Bedrock 补充定义）](#object-bedrock-item-createbedrock-potato-recovery-upgrade)
- [cogwheel_visual（cogwheel_visual · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-cogwheel-visual)
- [contraption_part（contraption_part · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part)
- [contraption_part_analog_lever（contraption_part_analog_lever · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-analog-lever)
- [contraption_part_andesite_casing（contraption_part_andesite_casing · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-andesite-casing)
- [contraption_part_andesite_door（contraption_part_andesite_door · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-andesite-door)
- [contraption_part_belt（contraption_part_belt · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-belt)
- [contraption_part_black_nixie_tube（contraption_part_black_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-black-nixie-tube)
- [contraption_part_black_sail（contraption_part_black_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-black-sail)
- [contraption_part_blue_nixie_tube（contraption_part_blue_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-blue-nixie-tube)
- [contraption_part_blue_sail（contraption_part_blue_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-blue-sail)
- [contraption_part_brass_casing（contraption_part_brass_casing · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-brass-casing)
- [contraption_part_brass_door（contraption_part_brass_door · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-brass-door)
- [contraption_part_brown_nixie_tube（contraption_part_brown_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-brown-nixie-tube)
- [contraption_part_brown_sail（contraption_part_brown_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-brown-sail)
- [contraption_part_clutch（contraption_part_clutch · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-clutch)
- [contraption_part_cogwheel（contraption_part_cogwheel · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-cogwheel)
- [contraption_part_content_observer（contraption_part_content_observer · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-content-observer)
- [contraption_part_contraption_controls（contraption_part_contraption_controls · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-contraption-controls)
- [contraption_part_controls（contraption_part_controls · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-controls)
- [contraption_part_copper_casing（contraption_part_copper_casing · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-copper-casing)

<a id="object-bedrock-item-createbedrock-capacity-upgrade"></a>
## 容量升级（capacity_upgrade · Bedrock 补充定义）

- 编号：`bedrock_item:createbedrock:capacity_upgrade`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:capacity_upgrade`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:capacity_upgrade` / item：[capacity_upgrade.json](../../../bedrock/behavior_pack/items/capacity_upgrade.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-bedrock-item-createbedrock-engineers-guide"></a>
## Create 工程师指南（engineers_guide · Bedrock 补充定义）

- 编号：`bedrock_item:createbedrock:engineers_guide`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:engineers_guide`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:engineers_guide` / item：[engineers_guide.json](../../../bedrock/behavior_pack/items/engineers_guide.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-item-createbedrock-package"></a>
## 包裹（package · Bedrock 补充定义）

- 编号：`bedrock_item:createbedrock:package`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:package`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:package` / item：[package.json](../../../bedrock/behavior_pack/items/package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-bedrock-item-createbedrock-potato-recovery-upgrade"></a>
## 土豆回收升级（potato_recovery_upgrade · Bedrock 补充定义）

- 编号：`bedrock_item:createbedrock:potato_recovery_upgrade`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:potato_recovery_upgrade`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:potato_recovery_upgrade` / item：[potato_recovery_upgrade.json](../../../bedrock/behavior_pack/items/potato_recovery_upgrade.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-bedrock-entity-createbedrock-cogwheel-visual"></a>
## cogwheel_visual（cogwheel_visual · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:cogwheel_visual`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:cogwheel_visual`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:cogwheel_visual` / entity：[cogwheel_visual.json](../../../bedrock/behavior_pack/entities/cogwheel_visual.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 `createbedrock:axis`、`createbedrock:rpm`、`createbedrock:active`；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-bedrock-entity-createbedrock-contraption-part"></a>
## contraption_part（contraption_part · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part` / entity：[contraption_part.json](../../../bedrock/behavior_pack/entities/contraption_part.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[contraption-parts.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-parts.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-bedrock-entity-createbedrock-contraption-part-analog-lever"></a>
## contraption_part_analog_lever（contraption_part_analog_lever · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_analog_lever`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_analog_lever`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_analog_lever` / entity：[contraption_part_analog_lever.json](../../../bedrock/behavior_pack/entities/contraption_part_analog_lever.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-andesite-casing"></a>
## contraption_part_andesite_casing（contraption_part_andesite_casing · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_andesite_casing`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_andesite_casing`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_andesite_casing` / entity：[contraption_part_andesite_casing.json](../../../bedrock/behavior_pack/entities/contraption_part_andesite_casing.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-andesite-door"></a>
## contraption_part_andesite_door（contraption_part_andesite_door · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_andesite_door`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_andesite_door`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_andesite_door` / entity：[contraption_part_andesite_door.json](../../../bedrock/behavior_pack/entities/contraption_part_andesite_door.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-belt"></a>
## contraption_part_belt（contraption_part_belt · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_belt`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_belt`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_belt` / entity：[contraption_part_belt.json](../../../bedrock/behavior_pack/entities/contraption_part_belt.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-black-nixie-tube"></a>
## contraption_part_black_nixie_tube（contraption_part_black_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_black_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_black_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_black_nixie_tube` / entity：[contraption_part_black_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_black_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-black-sail"></a>
## contraption_part_black_sail（contraption_part_black_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_black_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_black_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_black_sail` / entity：[contraption_part_black_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_black_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-blue-nixie-tube"></a>
## contraption_part_blue_nixie_tube（contraption_part_blue_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_blue_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_blue_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_blue_nixie_tube` / entity：[contraption_part_blue_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_blue_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-blue-sail"></a>
## contraption_part_blue_sail（contraption_part_blue_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_blue_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_blue_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_blue_sail` / entity：[contraption_part_blue_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_blue_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-brass-casing"></a>
## contraption_part_brass_casing（contraption_part_brass_casing · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_brass_casing`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_brass_casing`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_brass_casing` / entity：[contraption_part_brass_casing.json](../../../bedrock/behavior_pack/entities/contraption_part_brass_casing.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-brass-door"></a>
## contraption_part_brass_door（contraption_part_brass_door · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_brass_door`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_brass_door`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_brass_door` / entity：[contraption_part_brass_door.json](../../../bedrock/behavior_pack/entities/contraption_part_brass_door.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。
3. 行为：追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。

**验收与依赖**

- 对象专项：宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。
- 自动测试入口：尚未由旧账定位专项测试，新增本对象有效/无效/重载场景。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-bedrock-entity-createbedrock-contraption-part-brown-nixie-tube"></a>
## contraption_part_brown_nixie_tube（contraption_part_brown_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_brown_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_brown_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_brown_nixie_tube` / entity：[contraption_part_brown_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_brown_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-brown-sail"></a>
## contraption_part_brown_sail（contraption_part_brown_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_brown_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_brown_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_brown_sail` / entity：[contraption_part_brown_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_brown_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-clutch"></a>
## contraption_part_clutch（contraption_part_clutch · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_clutch`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_clutch`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_clutch` / entity：[contraption_part_clutch.json](../../../bedrock/behavior_pack/entities/contraption_part_clutch.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-cogwheel"></a>
## contraption_part_cogwheel（contraption_part_cogwheel · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_cogwheel`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_cogwheel`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_cogwheel` / entity：[contraption_part_cogwheel.json](../../../bedrock/behavior_pack/entities/contraption_part_cogwheel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-content-observer"></a>
## contraption_part_content_observer（contraption_part_content_observer · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_content_observer`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_content_observer`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_content_observer` / entity：[contraption_part_content_observer.json](../../../bedrock/behavior_pack/entities/contraption_part_content_observer.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-contraption-controls"></a>
## contraption_part_contraption_controls（contraption_part_contraption_controls · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_contraption_controls`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_contraption_controls`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_contraption_controls` / entity：[contraption_part_contraption_controls.json](../../../bedrock/behavior_pack/entities/contraption_part_contraption_controls.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-controls"></a>
## contraption_part_controls（contraption_part_controls · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_controls`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_controls`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_controls` / entity：[contraption_part_controls.json](../../../bedrock/behavior_pack/entities/contraption_part_controls.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-copper-casing"></a>
## contraption_part_copper_casing（contraption_part_copper_casing · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_copper_casing`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_copper_casing`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_copper_casing` / entity：[contraption_part_copper_casing.json](../../../bedrock/behavior_pack/entities/contraption_part_copper_casing.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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
