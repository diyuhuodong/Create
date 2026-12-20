# Java 实体：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [车厢结构（carriage_contraption · 实体）](#object-entity-create-carriage-contraption)
- [动态结构（contraption · 实体）](#object-entity-create-contraption)
- [合成蓝图（crafting_blueprint · 实体）](#object-entity-create-crafting-blueprint)
- [起重机结构（gantry_contraption · 实体）](#object-entity-create-gantry-contraption)
- [包裹（package · 实体）](#object-entity-create-package)
- [被发射的蔬菜（potato_projectile · 实体）](#object-entity-create-potato-projectile)
- [坐垫（seat · 实体）](#object-entity-create-seat)
- [固定结构（stationary_contraption · 实体）](#object-entity-create-stationary-contraption)
- [强力胶（super_glue · 实体）](#object-entity-create-super-glue)

<a id="object-entity-create-carriage-contraption"></a>
## 车厢结构（carriage_contraption · 实体）

- 编号：`entity:create:carriage_contraption`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:carriage_contraption` → `createbedrock:carriage_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:carriage_contraption` / entity：[carriage_contraption.json](../../../bedrock/behavior_pack/entities/carriage_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[dynamic-assembly-world-port.js](../../../bedrock/behavior_pack/scripts/contraptions/dynamic-assembly-world-port.js)、[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：实体承载真实车厢组装块、转向架与乘员，不使用固定预制车厢替代。
3. 行为：关联列车图、车厢索引、座位和门户状态；客机显示只读服务器位置，恢复后不重建重复车厢。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-contraption"></a>
## 动态结构（contraption · 实体）

- 编号：`entity:create:contraption`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:contraption` → `createbedrock:contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:contraption` / entity：[contraption.json](../../../bedrock/behavior_pack/entities/contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[bedrock-world-port.js](../../../bedrock/behavior_pack/scripts/contraptions/bedrock-world-port.js)、[dynamic-assembly-world-port.js](../../../bedrock/behavior_pack/scripts/contraptions/dynamic-assembly-world-port.js)、[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从保存结构恢复每块局部模型、动态部件和材质。
3. 行为：核实该实体类型的实际使用场景及控制者，再实现装配、碰撞、执行器和存档；不视为全种类通用结论。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-crafting-blueprint"></a>
## 合成蓝图（crafting_blueprint · 实体）

- 编号：`entity:create:crafting_blueprint`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crafting_blueprint` → `createbedrock:crafting_blueprint`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:crafting_blueprint` / item：[crafting_blueprint.json](../../../bedrock/behavior_pack/items/crafting_blueprint.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:crafting_blueprint` / entity：[crafting_blueprint.json](../../../bedrock/behavior_pack/entities/crafting_blueprint.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crafting_blueprint.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/crafting_blueprint.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对 Java 实体渲染器与动态携带内容，不按同名方块模型替代；建立父结构、座位或投射物的局部坐标契约。
3. 行为：逐类核实生成、控制/骑乘、碰撞、交互、寿命、同步与存档；映射到脚本或组合实体时明确责任边界。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-gantry-contraption"></a>
## 起重机结构（gantry_contraption · 实体）

- 编号：`entity:create:gantry_contraption`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:gantry_contraption` → `createbedrock:gantry_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:gantry_contraption` / entity：[gantry_contraption.json](../../../bedrock/behavior_pack/entities/gantry_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[dynamic-assembly-world-port.js](../../../bedrock/behavior_pack/scripts/contraptions/dynamic-assembly-world-port.js)、[linear-actuator-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/linear-actuator-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：组装体模型相对小车运动，避免结构方块和代理实体重复显示。
3. 行为：核对龙门控制、附着、行程边界及重进后的宿主绑定。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-package"></a>
## 包裹（package · 实体）

- 编号：`entity:create:package`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:package` → `createbedrock:package`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:package` / item：[package.json](../../../bedrock/behavior_pack/items/package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:package` / entity：[package.json](../../../bedrock/behavior_pack/entities/package.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[package-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/package-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：从包裹样式/尺寸和内容状态取外观，不用默认箱子覆盖稀有样式。
3. 行为：核对拾取、搬运、抛掷、损坏与库存/地址持久化；物品与实体转换保存全部内容。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-potato-projectile"></a>
## 被发射的蔬菜（potato_projectile · 实体）

- 编号：`entity:create:potato_projectile`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:potato_projectile` → `createbedrock:potato_projectile`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:potato_projectile` / entity：[potato_projectile.json](../../../bedrock/behavior_pack/entities/potato_projectile.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[potato-projectile.js](../../../bedrock/behavior_pack/scripts/materials/potato-projectile.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：由实际弹药决定模型/纹理及飞行表现，不统一画成一种马铃薯。
3. 行为：迁移弹药属性、运动、碰撞、命中效果及寿命；多人命中只结算一次。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-seat"></a>
## 坐垫（seat · 实体）

- 编号：`entity:create:seat`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:seat` → `createbedrock:seat`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:seat` / entity：[seat.json](../../../bedrock/behavior_pack/entities/seat.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先核实 Java 座位实体是否仅承载乘员；座椅外观归方块/移动结构，不重复渲染。
3. 行为：核对乘坐者、下车位置、宿主破坏和卸载清理；避免幽灵座位。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-stationary-contraption"></a>
## 固定结构（stationary_contraption · 实体）

- 编号：`entity:create:stationary_contraption`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：实体方案待源码和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stationary_contraption` → `createbedrock:stationary_contraption`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:stationary_contraption` / entity：[stationary_contraption.json](../../../bedrock/behavior_pack/entities/stationary_contraption.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：由固定控制器维护运动结构局部原点和姿态。
3. 行为：核对轴承等控制器绑定、断链、拆解与卸载；控制器消失时不得留下可交互旧结构。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-entity-create-super-glue"></a>
## 强力胶（super_glue · 实体）

- 编号：`entity:create:super_glue`；阶段/优先级：随所属系统 / P1；总账：JP-027 至 JP-030、JP-037。
- 核实程度：同名 Java 物品和实体需分别处理；当前台账映射不能证明语义一致。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:super_glue` → `createbedrock:super_glue`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllEntityTypes.java](../../../src/main/java/com/simibubi/create/AllEntityTypes.java)。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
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

- 对象专项：生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
