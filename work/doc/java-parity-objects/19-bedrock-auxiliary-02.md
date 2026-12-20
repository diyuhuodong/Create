# Bedrock 扩展与辅助定义：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [contraption_part_copper_door（contraption_part_copper_door · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-copper-door)
- [contraption_part_copycat_panel（contraption_part_copycat_panel · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-copycat-panel)
- [contraption_part_copycat_step（contraption_part_copycat_step · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-copycat-step)
- [contraption_part_creative_crate（contraption_part_creative_crate · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-creative-crate)
- [contraption_part_crushing_wheel（contraption_part_crushing_wheel · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-crushing-wheel)
- [contraption_part_crushing_wheel_controller（contraption_part_crushing_wheel_controller · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-crushing-wheel-controller)
- [contraption_part_cuckoo_clock（contraption_part_cuckoo_clock · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-cuckoo-clock)
- [contraption_part_cyan_nixie_tube（contraption_part_cyan_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-cyan-nixie-tube)
- [contraption_part_cyan_sail（contraption_part_cyan_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-cyan-sail)
- [contraption_part_deployer（contraption_part_deployer · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-deployer)
- [contraption_part_depot（contraption_part_depot · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-depot)
- [contraption_part_display_board（contraption_part_display_board · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-display-board)
- [contraption_part_display_link（contraption_part_display_link · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-display-link)
- [contraption_part_elevator_contact（contraption_part_elevator_contact · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-elevator-contact)
- [contraption_part_encased_chain_drive（contraption_part_encased_chain_drive · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-encased-chain-drive)
- [contraption_part_framed_glass_door（contraption_part_framed_glass_door · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-framed-glass-door)
- [contraption_part_gantry_carriage（contraption_part_gantry_carriage · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-gantry-carriage)
- [contraption_part_gantry_shaft（contraption_part_gantry_shaft · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-gantry-shaft)
- [contraption_part_gearbox（contraption_part_gearbox · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-gearbox)
- [contraption_part_gray_nixie_tube（contraption_part_gray_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-gray-nixie-tube)
- [contraption_part_gray_sail（contraption_part_gray_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-gray-sail)
- [contraption_part_green_nixie_tube（contraption_part_green_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-green-nixie-tube)
- [contraption_part_green_sail（contraption_part_green_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-green-sail)
- [contraption_part_hand_crank（contraption_part_hand_crank · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-hand-crank)

<a id="object-bedrock-entity-createbedrock-contraption-part-copper-door"></a>
## contraption_part_copper_door（contraption_part_copper_door · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_copper_door`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_copper_door`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_copper_door` / entity：[contraption_part_copper_door.json](../../../bedrock/behavior_pack/entities/contraption_part_copper_door.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-copycat-panel"></a>
## contraption_part_copycat_panel（contraption_part_copycat_panel · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_copycat_panel`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_copycat_panel`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_copycat_panel` / entity：[contraption_part_copycat_panel.json](../../../bedrock/behavior_pack/entities/contraption_part_copycat_panel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-copycat-step"></a>
## contraption_part_copycat_step（contraption_part_copycat_step · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_copycat_step`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_copycat_step`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_copycat_step` / entity：[contraption_part_copycat_step.json](../../../bedrock/behavior_pack/entities/contraption_part_copycat_step.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-creative-crate"></a>
## contraption_part_creative_crate（contraption_part_creative_crate · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_creative_crate`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_creative_crate`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_creative_crate` / entity：[contraption_part_creative_crate.json](../../../bedrock/behavior_pack/entities/contraption_part_creative_crate.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-crushing-wheel"></a>
## contraption_part_crushing_wheel（contraption_part_crushing_wheel · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_crushing_wheel`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_crushing_wheel`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_crushing_wheel` / entity：[contraption_part_crushing_wheel.json](../../../bedrock/behavior_pack/entities/contraption_part_crushing_wheel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-crushing-wheel-controller"></a>
## contraption_part_crushing_wheel_controller（contraption_part_crushing_wheel_controller · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_crushing_wheel_controller`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_crushing_wheel_controller`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_crushing_wheel_controller` / entity：[contraption_part_crushing_wheel_controller.json](../../../bedrock/behavior_pack/entities/contraption_part_crushing_wheel_controller.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-cuckoo-clock"></a>
## contraption_part_cuckoo_clock（contraption_part_cuckoo_clock · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_cuckoo_clock`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_cuckoo_clock`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_cuckoo_clock` / entity：[contraption_part_cuckoo_clock.json](../../../bedrock/behavior_pack/entities/contraption_part_cuckoo_clock.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-cyan-nixie-tube"></a>
## contraption_part_cyan_nixie_tube（contraption_part_cyan_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_cyan_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_cyan_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_cyan_nixie_tube` / entity：[contraption_part_cyan_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_cyan_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-cyan-sail"></a>
## contraption_part_cyan_sail（contraption_part_cyan_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_cyan_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_cyan_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_cyan_sail` / entity：[contraption_part_cyan_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_cyan_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-deployer"></a>
## contraption_part_deployer（contraption_part_deployer · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_deployer`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_deployer`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_deployer` / entity：[contraption_part_deployer.json](../../../bedrock/behavior_pack/entities/contraption_part_deployer.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-depot"></a>
## contraption_part_depot（contraption_part_depot · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_depot`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_depot`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_depot` / entity：[contraption_part_depot.json](../../../bedrock/behavior_pack/entities/contraption_part_depot.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-display-board"></a>
## contraption_part_display_board（contraption_part_display_board · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_display_board`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_display_board`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_display_board` / entity：[contraption_part_display_board.json](../../../bedrock/behavior_pack/entities/contraption_part_display_board.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-display-link"></a>
## contraption_part_display_link（contraption_part_display_link · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_display_link`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_display_link`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_display_link` / entity：[contraption_part_display_link.json](../../../bedrock/behavior_pack/entities/contraption_part_display_link.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-elevator-contact"></a>
## contraption_part_elevator_contact（contraption_part_elevator_contact · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_elevator_contact`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_elevator_contact`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_elevator_contact` / entity：[contraption_part_elevator_contact.json](../../../bedrock/behavior_pack/entities/contraption_part_elevator_contact.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-encased-chain-drive"></a>
## contraption_part_encased_chain_drive（contraption_part_encased_chain_drive · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_encased_chain_drive`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_encased_chain_drive`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_encased_chain_drive` / entity：[contraption_part_encased_chain_drive.json](../../../bedrock/behavior_pack/entities/contraption_part_encased_chain_drive.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-framed-glass-door"></a>
## contraption_part_framed_glass_door（contraption_part_framed_glass_door · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_framed_glass_door`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_framed_glass_door`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_framed_glass_door` / entity：[contraption_part_framed_glass_door.json](../../../bedrock/behavior_pack/entities/contraption_part_framed_glass_door.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-gantry-carriage"></a>
## contraption_part_gantry_carriage（contraption_part_gantry_carriage · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_gantry_carriage`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_gantry_carriage`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_gantry_carriage` / entity：[contraption_part_gantry_carriage.json](../../../bedrock/behavior_pack/entities/contraption_part_gantry_carriage.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-gantry-shaft"></a>
## contraption_part_gantry_shaft（contraption_part_gantry_shaft · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_gantry_shaft`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_gantry_shaft`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_gantry_shaft` / entity：[contraption_part_gantry_shaft.json](../../../bedrock/behavior_pack/entities/contraption_part_gantry_shaft.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-gearbox"></a>
## contraption_part_gearbox（contraption_part_gearbox · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_gearbox`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_gearbox`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_gearbox` / entity：[contraption_part_gearbox.json](../../../bedrock/behavior_pack/entities/contraption_part_gearbox.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-gray-nixie-tube"></a>
## contraption_part_gray_nixie_tube（contraption_part_gray_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_gray_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_gray_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_gray_nixie_tube` / entity：[contraption_part_gray_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_gray_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-gray-sail"></a>
## contraption_part_gray_sail（contraption_part_gray_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_gray_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_gray_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_gray_sail` / entity：[contraption_part_gray_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_gray_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-green-nixie-tube"></a>
## contraption_part_green_nixie_tube（contraption_part_green_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_green_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_green_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_green_nixie_tube` / entity：[contraption_part_green_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_green_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-green-sail"></a>
## contraption_part_green_sail（contraption_part_green_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_green_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_green_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_green_sail` / entity：[contraption_part_green_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_green_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-hand-crank"></a>
## contraption_part_hand_crank（contraption_part_hand_crank · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_hand_crank`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_hand_crank`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_hand_crank` / entity：[contraption_part_hand_crank.json](../../../bedrock/behavior_pack/entities/contraption_part_hand_crank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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
