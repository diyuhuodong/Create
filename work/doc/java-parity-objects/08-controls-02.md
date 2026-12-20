# 红石、控制与显示：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [锁存器（powered_latch · 方块）](#object-block-create-powered-latch)
- [转换锁存器（powered_toggle_latch · 方块）](#object-block-create-powered-toggle-latch)
- [脉冲延长器（pulse_extender · 方块）](#object-block-create-pulse-extender)
- [脉冲中继器（pulse_repeater · 方块）](#object-block-create-pulse-repeater)
- [脉冲计时器（pulse_timer · 方块）](#object-block-create-pulse-timer)
- [紫色辉光管（purple_nixie_tube · 方块）](#object-block-create-purple-nixie-tube)
- [红色辉光管（red_nixie_tube · 方块）](#object-block-create-red-nixie-tube)
- [接触式红石信号发生器（redstone_contact · 方块）](#object-block-create-redstone-contact)
- [无线红石信号终端（redstone_link · 方块）](#object-block-create-redstone-link)
- [玫瑰石英灯（rose_quartz_lamp · 方块）](#object-block-create-rose-quartz-lamp)
- [转速表（speedometer · 方块）](#object-block-create-speedometer)
- [存量转信器（stockpile_switch · 方块）](#object-block-create-stockpile-switch)
- [应力表（stressometer · 方块）](#object-block-create-stressometer)
- [白色辉光管（white_nixie_tube · 方块）](#object-block-create-white-nixie-tube)
- [黄色辉光管（yellow_nixie_tube · 方块）](#object-block-create-yellow-nixie-tube)
- [无线红石遥控器（linked_controller · 物品）](#object-item-create-linked-controller)

<a id="object-block-create-powered-latch"></a>
## 锁存器（powered_latch · 方块）

- 编号：`block:create:powered_latch`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:powered_latch` → `createbedrock:powered_latch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[powered_latch.json](../../../src/generated/resources/data/create/.wiki/block_info/powered_latch.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PoweredLatchBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/PoweredLatchBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[powered_latch.json](../../../src/generated/resources/assets/create/models/block/powered_latch.json)、[latch_off.json](../../../src/main/resources/assets/create/models/block/diodes/latch_off.json)、[powered_latch_powered.json](../../../src/generated/resources/assets/create/models/block/powered_latch_powered.json)、[latch_on.json](../../../src/main/resources/assets/create/models/block/diodes/latch_on.json)、[powered_latch.json](../../../src/generated/resources/assets/create/models/item/powered_latch.json)。
- Java 状态：[powered_latch.json](../../../src/generated/resources/assets/create/blockstates/powered_latch.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，powered_side=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:powered_latch` / block：[powered_latch.json](../../../bedrock/behavior_pack/blocks/powered_latch.json)；几何引用 `geometry.createbedrock.redstone_powered_latch`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[powered_latch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/powered_latch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-powered-toggle-latch"></a>
## 转换锁存器（powered_toggle_latch · 方块）

- 编号：`block:create:powered_toggle_latch`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:powered_toggle_latch` → `createbedrock:powered_toggle_latch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[powered_toggle_latch.json](../../../src/generated/resources/data/create/.wiki/block_info/powered_toggle_latch.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ToggleLatchBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/ToggleLatchBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[latch_off.json](../../../src/main/resources/assets/create/models/block/diodes/latch_off.json)、[latch_on.json](../../../src/main/resources/assets/create/models/block/diodes/latch_on.json)、[powered_toggle_latch_off_powered.json](../../../src/generated/resources/assets/create/models/block/powered_toggle_latch_off_powered.json)、[powered_toggle_latch_on_powered.json](../../../src/generated/resources/assets/create/models/block/powered_toggle_latch_on_powered.json)、[powered_toggle_latch.json](../../../src/generated/resources/assets/create/models/item/powered_toggle_latch.json)。
- Java 状态：[powered_toggle_latch.json](../../../src/generated/resources/assets/create/blockstates/powered_toggle_latch.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:powered_toggle_latch` / block：[powered_toggle_latch.json](../../../bedrock/behavior_pack/blocks/powered_toggle_latch.json)；几何引用 `geometry.createbedrock.redstone_powered_latch`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[powered_toggle_latch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/powered_toggle_latch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pulse-extender"></a>
## 脉冲延长器（pulse_extender · 方块）

- 编号：`block:create:pulse_extender`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_extender` → `createbedrock:pulse_extender`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pulse_extender.json](../../../src/generated/resources/data/create/.wiki/block_info/pulse_extender.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BrassDiodeBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/BrassDiodeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[pulse_extender.json](../../../src/main/resources/assets/create/models/block/diodes/pulse_extender.json)、[pulse_extender_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_extender_powering.json)、[pulse_extender_powered.json](../../../src/generated/resources/assets/create/models/block/pulse_extender_powered.json)、[pulse_extender_powered_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_extender_powered_powering.json)、[pulse_extender.json](../../../src/generated/resources/assets/create/models/item/pulse_extender.json)。
- Java 状态：[pulse_extender.json](../../../src/generated/resources/assets/create/blockstates/pulse_extender.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，inverted=false/true，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pulse_extender` / block：[pulse_extender.json](../../../bedrock/behavior_pack/blocks/pulse_extender.json)；几何引用 `geometry.createbedrock.redstone_pulse_extender`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_extender.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_extender.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pulse-repeater"></a>
## 脉冲中继器（pulse_repeater · 方块）

- 编号：`block:create:pulse_repeater`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_repeater` → `createbedrock:pulse_repeater`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pulse_repeater.json](../../../src/generated/resources/data/create/.wiki/block_info/pulse_repeater.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BrassDiodeBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/BrassDiodeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[pulse_repeater.json](../../../src/main/resources/assets/create/models/block/diodes/pulse_repeater.json)、[pulse_repeater_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_repeater_powering.json)、[pulse_repeater_powered.json](../../../src/generated/resources/assets/create/models/block/pulse_repeater_powered.json)、[pulse_repeater_powered_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_repeater_powered_powering.json)、[pulse_repeater.json](../../../src/generated/resources/assets/create/models/item/pulse_repeater.json)。
- Java 状态：[pulse_repeater.json](../../../src/generated/resources/assets/create/blockstates/pulse_repeater.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，inverted=false/true，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pulse_repeater` / block：[pulse_repeater.json](../../../bedrock/behavior_pack/blocks/pulse_repeater.json)；几何引用 `geometry.createbedrock.redstone_pulse_repeater`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_repeater.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_repeater.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-pulse-timer"></a>
## 脉冲计时器（pulse_timer · 方块）

- 编号：`block:create:pulse_timer`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulse_timer` → `createbedrock:pulse_timer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[pulse_timer.json](../../../src/generated/resources/data/create/.wiki/block_info/pulse_timer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BrassDiodeBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/diodes/BrassDiodeBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[pulse_timer.json](../../../src/main/resources/assets/create/models/block/diodes/pulse_timer.json)、[pulse_timer_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_timer_powering.json)、[pulse_timer_powered.json](../../../src/generated/resources/assets/create/models/block/pulse_timer_powered.json)、[pulse_timer_powered_powering.json](../../../src/generated/resources/assets/create/models/block/pulse_timer_powered_powering.json)、[pulse_timer.json](../../../src/generated/resources/assets/create/models/item/pulse_timer.json)。
- Java 状态：[pulse_timer.json](../../../src/generated/resources/assets/create/blockstates/pulse_timer.json)；32 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，inverted=false/true，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:pulse_timer` / block：[pulse_timer.json](../../../bedrock/behavior_pack/blocks/pulse_timer.json)；几何引用 `geometry.createbedrock.redstone_pulse_timer`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[pulse_timer.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/pulse_timer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-purple-nixie-tube"></a>
## 紫色辉光管（purple_nixie_tube · 方块）

- 编号：`block:create:purple_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:purple_nixie_tube` → `createbedrock:purple_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[purple_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/purple_nixie_tube.json)。
- Java 模型入口：[purple_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/purple_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[purple_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/purple_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:purple_nixie_tube` / block：[purple_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-red-nixie-tube"></a>
## 红色辉光管（red_nixie_tube · 方块）

- 编号：`block:create:red_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_nixie_tube` → `createbedrock:red_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[red_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/red_nixie_tube.json)。
- Java 模型入口：[red_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/red_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[red_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/red_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:red_nixie_tube` / block：[red_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-redstone-contact"></a>
## 接触式红石信号发生器（redstone_contact · 方块）

- 编号：`block:create:redstone_contact`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:redstone_contact` → `createbedrock:redstone_contact`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[redstone_contact.json](../../../src/generated/resources/data/create/.wiki/block_info/redstone_contact.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RedstoneContactBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/contact/RedstoneContactBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/redstone_contact/block.json)、[block_powered.json](../../../src/main/resources/assets/create/models/block/redstone_contact/block_powered.json)、[redstone_contact.json](../../../src/generated/resources/assets/create/models/item/redstone_contact.json)。
- Java 状态：[redstone_contact.json](../../../src/generated/resources/assets/create/blockstates/redstone_contact.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，powered=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:redstone_contact` / block：[redstone_contact.json](../../../bedrock/behavior_pack/blocks/redstone_contact.json)；几何引用 `geometry.createbedrock.redstone_contact`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[motion-contact.js](../../../bedrock/behavior_pack/scripts/contraptions/motion-contact.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[redstone_contact.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_contact.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-redstone-link"></a>
## 无线红石信号终端（redstone_link · 方块）

- 编号：`block:create:redstone_link`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:redstone_link` → `createbedrock:redstone_link`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[redstone_link.json](../../../src/generated/resources/data/create/.wiki/block_info/redstone_link.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RedstoneLinkBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/link/RedstoneLinkBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[transmitter.json](../../../src/main/resources/assets/create/models/block/redstone_link/transmitter.json)、[receiver.json](../../../src/main/resources/assets/create/models/block/redstone_link/receiver.json)、[transmitter_powered.json](../../../src/main/resources/assets/create/models/block/redstone_link/transmitter_powered.json)、[receiver_powered.json](../../../src/main/resources/assets/create/models/block/redstone_link/receiver_powered.json)、[transmitter_vertical.json](../../../src/main/resources/assets/create/models/block/redstone_link/transmitter_vertical.json)；共 9 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[redstone_link.json](../../../src/generated/resources/assets/create/blockstates/redstone_link.json)；24 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，powered=false/true，receiver=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:redstone_link` / block：[redstone_link.json](../../../bedrock/behavior_pack/blocks/redstone_link.json)；几何引用 `geometry.createbedrock.redstone_link`；状态字段 `createbedrock:signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[redstone_link.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/redstone_link.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rose-quartz-lamp"></a>
## 玫瑰石英灯（rose_quartz_lamp · 方块）

- 编号：`block:create:rose_quartz_lamp`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rose_quartz_lamp` → `createbedrock:rose_quartz_lamp`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rose_quartz_lamp.json](../../../src/generated/resources/data/create/.wiki/block_info/rose_quartz_lamp.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RoseQuartzLampBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/RoseQuartzLampBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[rose_quartz_lamp.json](../../../src/generated/resources/assets/create/models/block/rose_quartz_lamp.json)、[rose_quartz_lamp_powered.json](../../../src/generated/resources/assets/create/models/block/rose_quartz_lamp_powered.json)、[rose_quartz_lamp.json](../../../src/generated/resources/assets/create/models/item/rose_quartz_lamp.json)。
- Java 状态：[rose_quartz_lamp.json](../../../src/generated/resources/assets/create/blockstates/rose_quartz_lamp.json)；8 个 variants / 0 个 multipart 条件项；activate=false/true，powered=false/true，powering=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rose_quartz_lamp` / block：[rose_quartz_lamp.json](../../../bedrock/behavior_pack/blocks/rose_quartz_lamp.json)；几何引用 `geometry.createbedrock.rose_quartz_lamp`；状态字段 `createbedrock:activate`、`createbedrock:powered`、`createbedrock:powering`、`createbedrock:output_mask`；permutation 64。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)、[rose-quartz-lamp.js](../../../bedrock/behavior_pack/scripts/materials/rose-quartz-lamp.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rose_quartz_lamp.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/rose_quartz_lamp.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-speedometer"></a>
## 转速表（speedometer · 方块）

- 编号：`block:create:speedometer`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:speedometer` → `createbedrock:speedometer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[speedometer.json](../../../src/generated/resources/data/create/.wiki/block_info/speedometer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[base.json](../../../src/main/resources/assets/create/models/block/gauge/base.json)、[base_wall.json](../../../src/main/resources/assets/create/models/block/gauge/base_wall.json)、[speedometer.json](../../../src/generated/resources/assets/create/models/item/speedometer.json)、[item.json](../../../src/main/resources/assets/create/models/block/gauge/speedometer/item.json)。
- Java 状态：[speedometer.json](../../../src/generated/resources/assets/create/blockstates/speedometer.json)；12 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:speedometer` / block：[speedometer.json](../../../bedrock/behavior_pack/blocks/speedometer.json)；几何引用 `geometry.createbedrock.speedometer_gauge_0`、`geometry.createbedrock.speedometer_gauge_1`、`geometry.createbedrock.speedometer_gauge_2`、`geometry.createbedrock.speedometer_gauge_3`、`geometry.createbedrock.speedometer_gauge_4`、`geometry.createbedrock.speedometer_gauge_5`、`geometry.createbedrock.speedometer_gauge_6`、`geometry.createbedrock.speedometer_gauge_7`、`geometry.createbedrock.speedometer_gauge_8`、`geometry.createbedrock.speedometer_gauge_9`、`geometry.createbedrock.speedometer_gauge_10`、`geometry.createbedrock.speedometer_gauge_11`、`geometry.createbedrock.speedometer_gauge_12`、`geometry.createbedrock.speedometer_gauge_13`、`geometry.createbedrock.speedometer_gauge_14`、`geometry.createbedrock.speedometer_gauge_15`；状态字段 `createbedrock:axis`、`createbedrock:dial_level`、`createbedrock:gauge_color`、`createbedrock:signal`、`minecraft:facing_direction`；permutation 36。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[gauge.js](../../../bedrock/behavior_pack/scripts/materials/gauge.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[speedometer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/speedometer.json)、[speedometer_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/speedometer_from_conversion.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-stockpile-switch"></a>
## 存量转信器（stockpile_switch · 方块）

- 编号：`block:create:stockpile_switch`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stockpile_switch` → `createbedrock:stockpile_switch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[stockpile_switch.json](../../../src/generated/resources/data/create/.wiki/block_info/stockpile_switch.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ThresholdSwitchBlock.java](../../../src/main/java/com/simibubi/create/content/redstone/thresholdSwitch/ThresholdSwitchBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_ceiling_0.json](../../../src/generated/resources/assets/create/models/block/threshold_switch/block_ceiling_0.json)、[block_ceiling.json](../../../src/main/resources/assets/create/models/block/threshold_switch/block_ceiling.json)、[block_floor_0.json](../../../src/generated/resources/assets/create/models/block/threshold_switch/block_floor_0.json)、[block_floor.json](../../../src/main/resources/assets/create/models/block/threshold_switch/block_floor.json)、[block_wall_0.json](../../../src/generated/resources/assets/create/models/block/threshold_switch/block_wall_0.json)；共 22 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[stockpile_switch.json](../../../src/generated/resources/assets/create/blockstates/stockpile_switch.json)；72 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，level=0/1/2/3/4/5，target=ceiling/floor/wall。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:stockpile_switch` / block：[stockpile_switch.json](../../../bedrock/behavior_pack/blocks/stockpile_switch.json)；几何引用 `geometry.createbedrock.stockpile_switch_wall`、`geometry.createbedrock.stockpile_switch_floor`、`geometry.createbedrock.stockpile_switch_ceiling`；状态字段 `createbedrock:target_direction`、`createbedrock:display_level`、`createbedrock:powered`；permutation 18。 构建快照：11 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[stockpile-switch.js](../../../bedrock/behavior_pack/scripts/materials/stockpile-switch.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stockpile_switch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stockpile_switch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-stressometer"></a>
## 应力表（stressometer · 方块）

- 编号：`block:create:stressometer`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stressometer` → `createbedrock:stressometer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[stressometer.json](../../../src/generated/resources/data/create/.wiki/block_info/stressometer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[base.json](../../../src/main/resources/assets/create/models/block/gauge/base.json)、[base_wall.json](../../../src/main/resources/assets/create/models/block/gauge/base_wall.json)、[stressometer.json](../../../src/generated/resources/assets/create/models/item/stressometer.json)、[item.json](../../../src/main/resources/assets/create/models/block/gauge/stressometer/item.json)。
- Java 状态：[stressometer.json](../../../src/generated/resources/assets/create/blockstates/stressometer.json)；12 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:stressometer` / block：[stressometer.json](../../../bedrock/behavior_pack/blocks/stressometer.json)；几何引用 `geometry.createbedrock.stressometer_gauge_0`、`geometry.createbedrock.stressometer_gauge_1`、`geometry.createbedrock.stressometer_gauge_2`、`geometry.createbedrock.stressometer_gauge_3`、`geometry.createbedrock.stressometer_gauge_4`、`geometry.createbedrock.stressometer_gauge_5`、`geometry.createbedrock.stressometer_gauge_6`、`geometry.createbedrock.stressometer_gauge_7`、`geometry.createbedrock.stressometer_gauge_8`、`geometry.createbedrock.stressometer_gauge_9`、`geometry.createbedrock.stressometer_gauge_10`、`geometry.createbedrock.stressometer_gauge_11`、`geometry.createbedrock.stressometer_gauge_12`、`geometry.createbedrock.stressometer_gauge_13`、`geometry.createbedrock.stressometer_gauge_14`、`geometry.createbedrock.stressometer_gauge_15`；状态字段 `createbedrock:axis`、`createbedrock:dial_level`、`createbedrock:gauge_color`、`createbedrock:signal`、`minecraft:facing_direction`；permutation 36。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[gauge.js](../../../bedrock/behavior_pack/scripts/materials/gauge.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stressometer_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/stressometer_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-white-nixie-tube"></a>
## 白色辉光管（white_nixie_tube · 方块）

- 编号：`block:create:white_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:white_nixie_tube` → `createbedrock:white_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[white_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/white_nixie_tube.json)。
- Java 模型入口：[white_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/white_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[white_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/white_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:white_nixie_tube` / block：[white_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-yellow-nixie-tube"></a>
## 黄色辉光管（yellow_nixie_tube · 方块）

- 编号：`block:create:yellow_nixie_tube`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:yellow_nixie_tube` → `createbedrock:yellow_nixie_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[yellow_nixie_tube.json](../../../src/generated/resources/data/create/.wiki/block_info/yellow_nixie_tube.json)。
- Java 模型入口：[yellow_nixie_tube.json](../../../src/generated/resources/assets/create/models/block/yellow_nixie_tube.json)、[block.json](../../../src/main/resources/assets/create/models/block/nixie_tube/block.json)。
- Java 状态：[yellow_nixie_tube.json](../../../src/generated/resources/assets/create/blockstates/yellow_nixie_tube.json)；32 个 variants / 0 个 multipart 条件项；double_face=ceiling/floor/wall/wall_reversed，facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:yellow_nixie_tube` / block：[yellow_nixie_tube.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_nixie_tube.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `createbedrock:display_signal`、`minecraft:facing_direction`；permutation 16。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-linked-controller"></a>
## 无线红石遥控器（linked_controller · 物品）

- 编号：`item:create:linked_controller`；阶段/优先级：B–G / P1；总账：JP-031。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:linked_controller` → `createbedrock:linked_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[LinkedControllerItem.java](../../../src/main/java/com/simibubi/create/content/redstone/link/controller/LinkedControllerItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[linked_controller.json](../../../src/generated/resources/assets/create/models/item/linked_controller.json)、[item.json](../../../src/main/resources/assets/create/models/item/linked_controller/item.json)。
- 当前 Bedrock：`createbedrock:linked_controller` / item：[linked_controller.json](../../../bedrock/behavior_pack/items/linked_controller.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[linked-controller-item-state.js](../../../bedrock/behavior_pack/scripts/redstone/linked-controller-item-state.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[linked_controller.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/linked_controller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。
3. 行为：按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
