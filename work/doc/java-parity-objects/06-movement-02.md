# 运动结构：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [矿车连轴器（minecart_coupling · 物品）](#object-item-create-minecart-coupling)
- [强力胶（super_glue · 物品）](#object-item-create-super-glue)

<a id="object-item-create-minecart-coupling"></a>
## 矿车连轴器（minecart_coupling · 物品）

- 编号：`item:create:minecart_coupling`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:minecart_coupling` → `createbedrock:minecart_coupling`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[MinecartCouplingItem.java](../../../src/main/java/com/simibubi/create/content/contraptions/minecart/MinecartCouplingItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[minecart_coupling.json](../../../src/generated/resources/assets/create/models/item/minecart_coupling.json)。
- 当前 Bedrock：`createbedrock:minecart_coupling` / item：[minecart_coupling.json](../../../bedrock/behavior_pack/items/minecart_coupling.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[minecart_coupling.json](../../../src/generated/resources/data/create/recipe/crafting/curiosities/minecart_coupling.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。
3. 行为：对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-super-glue"></a>
## 强力胶（super_glue · 物品）

- 编号：`item:create:super_glue`；阶段/优先级：E / P1；总账：JP-026 至 JP-028。
- 核实程度：同名 Java 物品和实体需分别处理；当前台账映射不能证明语义一致。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:super_glue` → `createbedrock:super_glue`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SuperGlueItem.java](../../../src/main/java/com/simibubi/create/content/contraptions/glue/SuperGlueItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[super_glue.json](../../../src/generated/resources/assets/create/models/item/super_glue.json)。
- 当前 Bedrock：`createbedrock:super_glue` / item：[super_glue.json](../../../bedrock/behavior_pack/items/super_glue.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:super_glue` / entity：[super_glue.json](../../../bedrock/behavior_pack/entities/super_glue.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[super-glue.js](../../../bedrock/behavior_pack/scripts/contraptions/super-glue.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[super_glue.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/super_glue.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：物品保持原持握外观；实体表现按 Java 粘连选区/可见条件，不常驻渲染一件胶水。
3. 行为：区分选择、确认、取消、耐久和附着结构；删除实体不得影响不属于该选区的方块。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
