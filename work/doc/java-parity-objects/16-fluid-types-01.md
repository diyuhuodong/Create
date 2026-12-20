# 流体类型：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [巧克力（chocolate · 流体）](#object-fluid-create-chocolate)
- [蜂蜜（honey · 流体）](#object-fluid-create-honey)
- [药水（potion · 流体）](#object-fluid-create-potion)
- [建筑工茶饮（tea · 流体）](#object-fluid-create-tea)

<a id="object-fluid-create-chocolate"></a>
## 巧克力（chocolate · 流体）

- 编号：`fluid:create:chocolate`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chocolate` → `createbedrock:chocolate`、`createbedrock:chocolate_bucket`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:chocolate` / block：[chocolate.json](../../../bedrock/behavior_pack/blocks/chocolate.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:material_instances/*/render_method`、`/components/minecraft:geometry`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:chocolate_bucket` / item：[chocolate_bucket.json](../../../bedrock/behavior_pack/items/chocolate_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[fluid-tank-visuals.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-tank-visuals.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chocolate.json](../../../src/generated/resources/data/create/recipe/mixing/chocolate.json)、[chocolate_melting.json](../../../src/generated/resources/data/create/recipe/mixing/chocolate_melting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：区分 Java 可放置流体和虚拟流体；核实静止/流动、水箱液面、颜色及容器展示，不强行为虚拟流体造世界方块。
3. 行为：建立类型、标签、量和容器转换契约；药水等携带附加数据的流体不能简化为无属性普通液体。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：容器灌排、水箱/管道流转、混合禁止规则、配方数量和保存恢复；按 Java 是否可放置分别验收。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-fluid-create-honey"></a>
## 蜂蜜（honey · 流体）

- 编号：`fluid:create:honey`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:honey` → `createbedrock:honey`、`createbedrock:honey_bucket`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:honey` / block：[honey.json](../../../bedrock/behavior_pack/blocks/honey.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:material_instances/*/render_method`、`/components/minecraft:geometry`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:honey_bucket` / item：[honey_bucket.json](../../../bedrock/behavior_pack/items/honey_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[fluid-tank-visuals.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-tank-visuals.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[honey_bottle.json](../../../src/generated/resources/data/create/recipe/emptying/honey_bottle.json)、[honey.json](../../../src/generated/resources/data/create/recipe/mixing/honey.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：区分 Java 可放置流体和虚拟流体；核实静止/流动、水箱液面、颜色及容器展示，不强行为虚拟流体造世界方块。
3. 行为：建立类型、标签、量和容器转换契约；药水等携带附加数据的流体不能简化为无属性普通液体。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：容器灌排、水箱/管道流转、混合禁止规则、配方数量和保存恢复；按 Java 是否可放置分别验收。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-fluid-create-potion"></a>
## 药水（potion · 流体）

- 编号：`fluid:create:potion`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:potion` → `minecraft:potion`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：映射目标没有本地 BP 定义；如为原版 ID/虚拟表示先确认实际适配路径，不能自动新增同名方块。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：区分 Java 可放置流体和虚拟流体；核实静止/流动、水箱液面、颜色及容器展示，不强行为虚拟流体造世界方块。
3. 行为：建立类型、标签、量和容器转换契约；药水等携带附加数据的流体不能简化为无属性普通液体。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：容器灌排、水箱/管道流转、混合禁止规则、配方数量和保存恢复；按 Java 是否可放置分别验收。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-fluid-create-tea"></a>
## 建筑工茶饮（tea · 流体）

- 编号：`fluid:create:tea`；阶段/优先级：D / P1；总账：JP-021、JP-022。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:tea` → `createbedrock:builders_tea`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:builders_tea` / item：[builders_tea.json](../../../bedrock/behavior_pack/items/builders_tea.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[builders-tea.js](../../../bedrock/behavior_pack/scripts/materials/builders-tea.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[builders_tea.json](../../../src/generated/resources/data/create/recipe/emptying/builders_tea.json)、[tea.json](../../../src/generated/resources/data/create/recipe/mixing/tea.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：区分 Java 可放置流体和虚拟流体；核实静止/流动、水箱液面、颜色及容器展示，不强行为虚拟流体造世界方块。
3. 行为：建立类型、标签、量和容器转换契约；药水等携带附加数据的流体不能简化为无属性普通液体。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：容器灌排、水箱/管道流转、混合禁止规则、配方数量和保存恢复；按 Java 是否可放置分别验收。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
