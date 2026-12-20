# Bedrock 扩展与辅助定义：逐对象改造方案 5

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [contraption_part_redstone_link（contraption_part_redstone_link · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-redstone-link)
- [contraption_part_redstone_requester（contraption_part_redstone_requester · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-redstone-requester)
- [contraption_part_rope（contraption_part_rope · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-rope)
- [contraption_part_rope_pulley（contraption_part_rope_pulley · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-rope-pulley)
- [contraption_part_rotation_speed_controller（contraption_part_rotation_speed_controller · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-rotation-speed-controller)
- [contraption_part_sail_frame（contraption_part_sail_frame · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-sail-frame)
- [contraption_part_secondary_linear_chassis（contraption_part_secondary_linear_chassis · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-secondary-linear-chassis)
- [contraption_part_shaft（contraption_part_shaft · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-shaft)
- [contraption_part_speedometer（contraption_part_speedometer · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-speedometer)
- [contraption_part_steam_whistle（contraption_part_steam_whistle · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-steam-whistle)
- [contraption_part_steam_whistle_extension（contraption_part_steam_whistle_extension · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-steam-whistle-extension)
- [contraption_part_sticker（contraption_part_sticker · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-sticker)
- [contraption_part_sticky_mechanical_piston（contraption_part_sticky_mechanical_piston · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-sticky-mechanical-piston)
- [contraption_part_stock_link（contraption_part_stock_link · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-stock-link)
- [contraption_part_stock_ticker（contraption_part_stock_ticker · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-stock-ticker)
- [contraption_part_stockpile_switch（contraption_part_stockpile_switch · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-stockpile-switch)
- [contraption_part_stressometer（contraption_part_stressometer · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-stressometer)
- [contraption_part_train_door（contraption_part_train_door · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-train-door)
- [contraption_part_water_wheel（contraption_part_water_wheel · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-water-wheel)
- [contraption_part_white_nixie_tube（contraption_part_white_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-white-nixie-tube)
- [contraption_part_white_sail（contraption_part_white_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-white-sail)
- [contraption_part_yellow_nixie_tube（contraption_part_yellow_nixie_tube · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-yellow-nixie-tube)
- [contraption_part_yellow_sail（contraption_part_yellow_sail · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-yellow-sail)
- [contraption_part_zinc_block（contraption_part_zinc_block · Bedrock 补充定义）](#object-bedrock-entity-createbedrock-contraption-part-zinc-block)

<a id="object-bedrock-entity-createbedrock-contraption-part-redstone-link"></a>
## contraption_part_redstone_link（contraption_part_redstone_link · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_redstone_link`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_redstone_link`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_redstone_link` / entity：[contraption_part_redstone_link.json](../../../bedrock/behavior_pack/entities/contraption_part_redstone_link.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-redstone-requester"></a>
## contraption_part_redstone_requester（contraption_part_redstone_requester · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_redstone_requester`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_redstone_requester`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_redstone_requester` / entity：[contraption_part_redstone_requester.json](../../../bedrock/behavior_pack/entities/contraption_part_redstone_requester.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-rope"></a>
## contraption_part_rope（contraption_part_rope · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_rope`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_rope`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_rope` / entity：[contraption_part_rope.json](../../../bedrock/behavior_pack/entities/contraption_part_rope.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-rope-pulley"></a>
## contraption_part_rope_pulley（contraption_part_rope_pulley · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_rope_pulley`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_rope_pulley`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_rope_pulley` / entity：[contraption_part_rope_pulley.json](../../../bedrock/behavior_pack/entities/contraption_part_rope_pulley.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-rotation-speed-controller"></a>
## contraption_part_rotation_speed_controller（contraption_part_rotation_speed_controller · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_rotation_speed_controller`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_rotation_speed_controller`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_rotation_speed_controller` / entity：[contraption_part_rotation_speed_controller.json](../../../bedrock/behavior_pack/entities/contraption_part_rotation_speed_controller.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-sail-frame"></a>
## contraption_part_sail_frame（contraption_part_sail_frame · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_sail_frame`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_sail_frame`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_sail_frame` / entity：[contraption_part_sail_frame.json](../../../bedrock/behavior_pack/entities/contraption_part_sail_frame.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-secondary-linear-chassis"></a>
## contraption_part_secondary_linear_chassis（contraption_part_secondary_linear_chassis · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_secondary_linear_chassis`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_secondary_linear_chassis`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_secondary_linear_chassis` / entity：[contraption_part_secondary_linear_chassis.json](../../../bedrock/behavior_pack/entities/contraption_part_secondary_linear_chassis.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-shaft"></a>
## contraption_part_shaft（contraption_part_shaft · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_shaft`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_shaft`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_shaft` / entity：[contraption_part_shaft.json](../../../bedrock/behavior_pack/entities/contraption_part_shaft.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-speedometer"></a>
## contraption_part_speedometer（contraption_part_speedometer · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_speedometer`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_speedometer`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_speedometer` / entity：[contraption_part_speedometer.json](../../../bedrock/behavior_pack/entities/contraption_part_speedometer.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-steam-whistle"></a>
## contraption_part_steam_whistle（contraption_part_steam_whistle · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_steam_whistle`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_steam_whistle`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_steam_whistle` / entity：[contraption_part_steam_whistle.json](../../../bedrock/behavior_pack/entities/contraption_part_steam_whistle.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-steam-whistle-extension"></a>
## contraption_part_steam_whistle_extension（contraption_part_steam_whistle_extension · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_steam_whistle_extension`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_steam_whistle_extension`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_steam_whistle_extension` / entity：[contraption_part_steam_whistle_extension.json](../../../bedrock/behavior_pack/entities/contraption_part_steam_whistle_extension.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-sticker"></a>
## contraption_part_sticker（contraption_part_sticker · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_sticker`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_sticker`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_sticker` / entity：[contraption_part_sticker.json](../../../bedrock/behavior_pack/entities/contraption_part_sticker.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-sticky-mechanical-piston"></a>
## contraption_part_sticky_mechanical_piston（contraption_part_sticky_mechanical_piston · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_sticky_mechanical_piston`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_sticky_mechanical_piston`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_sticky_mechanical_piston` / entity：[contraption_part_sticky_mechanical_piston.json](../../../bedrock/behavior_pack/entities/contraption_part_sticky_mechanical_piston.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-stock-link"></a>
## contraption_part_stock_link（contraption_part_stock_link · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_stock_link`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_stock_link`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_stock_link` / entity：[contraption_part_stock_link.json](../../../bedrock/behavior_pack/entities/contraption_part_stock_link.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-stock-ticker"></a>
## contraption_part_stock_ticker（contraption_part_stock_ticker · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_stock_ticker`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_stock_ticker`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_stock_ticker` / entity：[contraption_part_stock_ticker.json](../../../bedrock/behavior_pack/entities/contraption_part_stock_ticker.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-stockpile-switch"></a>
## contraption_part_stockpile_switch（contraption_part_stockpile_switch · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_stockpile_switch`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_stockpile_switch`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_stockpile_switch` / entity：[contraption_part_stockpile_switch.json](../../../bedrock/behavior_pack/entities/contraption_part_stockpile_switch.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-stressometer"></a>
## contraption_part_stressometer（contraption_part_stressometer · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_stressometer`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_stressometer`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_stressometer` / entity：[contraption_part_stressometer.json](../../../bedrock/behavior_pack/entities/contraption_part_stressometer.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-train-door"></a>
## contraption_part_train_door（contraption_part_train_door · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_train_door`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_train_door`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_train_door` / entity：[contraption_part_train_door.json](../../../bedrock/behavior_pack/entities/contraption_part_train_door.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-water-wheel"></a>
## contraption_part_water_wheel（contraption_part_water_wheel · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_water_wheel`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_water_wheel`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_water_wheel` / entity：[contraption_part_water_wheel.json](../../../bedrock/behavior_pack/entities/contraption_part_water_wheel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-white-nixie-tube"></a>
## contraption_part_white_nixie_tube（contraption_part_white_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_white_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_white_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_white_nixie_tube` / entity：[contraption_part_white_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_white_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-white-sail"></a>
## contraption_part_white_sail（contraption_part_white_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_white_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_white_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_white_sail` / entity：[contraption_part_white_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_white_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-yellow-nixie-tube"></a>
## contraption_part_yellow_nixie_tube（contraption_part_yellow_nixie_tube · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_yellow_nixie_tube`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_yellow_nixie_tube`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_yellow_nixie_tube` / entity：[contraption_part_yellow_nixie_tube.json](../../../bedrock/behavior_pack/entities/contraption_part_yellow_nixie_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-yellow-sail"></a>
## contraption_part_yellow_sail（contraption_part_yellow_sail · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_yellow_sail`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_yellow_sail`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_yellow_sail` / entity：[contraption_part_yellow_sail.json](../../../bedrock/behavior_pack/entities/contraption_part_yellow_sail.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-bedrock-entity-createbedrock-contraption-part-zinc-block"></a>
## contraption_part_zinc_block（contraption_part_zinc_block · Bedrock 补充定义）

- 编号：`bedrock_entity:createbedrock:contraption_part_zinc_block`；阶段/优先级：A/所属系统 / P1；总账：JP-010、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：Java 宿主待确认 → `createbedrock:contraption_part_zinc_block`。未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。
- Java 依据：不适用独立注册或尚未定位；从宿主生成入口回溯。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption_part_zinc_block` / entity：[contraption_part_zinc_block.json](../../../bedrock/behavior_pack/entities/contraption_part_zinc_block.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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
