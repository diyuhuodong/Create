# 铁路与列车：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [列车轨道（半成品）（incomplete_track · 物品）](#object-item-create-incomplete-track)
- [列车时刻表（schedule · 物品）](#object-item-create-schedule)

<a id="object-item-create-incomplete-track"></a>
## 列车轨道（半成品）（incomplete_track · 物品）

- 编号：`item:create:incomplete_track`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:incomplete_track` → `createbedrock:incomplete_track`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[incomplete_track.json](../../../src/generated/resources/assets/create/models/item/incomplete_track.json)。
- 当前 Bedrock：`createbedrock:incomplete_track` / item：[incomplete_track.json](../../../bedrock/behavior_pack/items/incomplete_track.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。
3. 行为：核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 中间物品专项：对照进度/剩余循环等元数据及有效后继配方，保存重进后不能变成普通材料。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-schedule"></a>
## 列车时刻表（schedule · 物品）

- 编号：`item:create:schedule`；阶段/优先级：F / P1；总账：JP-029、JP-030。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schedule` → `createbedrock:schedule`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ScheduleItem.java](../../../src/main/java/com/simibubi/create/content/trains/schedule/ScheduleItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[schedule.json](../../../src/generated/resources/assets/create/models/item/schedule.json)。
- 当前 Bedrock：`createbedrock:schedule` / item：[schedule.json](../../../bedrock/behavior_pack/items/schedule.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schedule-item-state.js](../../../bedrock/behavior_pack/scripts/trains/schedule-item-state.js)、[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schedule_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/schedule_clear.json)、[schedule.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/schedule.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：保留原物品持握与可读配置反馈。
3. 行为：逐种指令、条件、循环与恢复字段对照 Java；交给列车前校验，取消编辑不改原时刻表。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
