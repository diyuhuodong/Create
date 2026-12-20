# 加工机械：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [工作盆（basin · 方块）](#object-block-create-basin)
- [烈焰人燃烧室（blaze_burner · 方块）](#object-block-create-blaze-burner)
- [粉碎轮（crushing_wheel · 方块）](#object-block-create-crushing-wheel)
- [粉碎轮控制器（crushing_wheel_controller · 方块）](#object-block-create-crushing-wheel-controller)
- [机械手（deployer · 方块）](#object-block-create-deployer)
- [鼓风机（encased_fan · 方块）](#object-block-create-encased-fan)
- [烈焰人燃烧室（已点燃）（lit_blaze_burner · 方块）](#object-block-create-lit-blaze-burner)
- [动力合成器（mechanical_crafter · 方块）](#object-block-create-mechanical-crafter)
- [动力钻头（mechanical_drill · 方块）](#object-block-create-mechanical-drill)
- [动力收割机（mechanical_harvester · 方块）](#object-block-create-mechanical-harvester)
- [动力搅拌器（mechanical_mixer · 方块）](#object-block-create-mechanical-mixer)
- [动力犁（mechanical_plough · 方块）](#object-block-create-mechanical-plough)
- [动力冲压机（mechanical_press · 方块）](#object-block-create-mechanical-press)
- [动力压路机（mechanical_roller · 方块）](#object-block-create-mechanical-roller)
- [动力锯（mechanical_saw · 方块）](#object-block-create-mechanical-saw)
- [石磨（millstone · 方块）](#object-block-create-millstone)
- [分散网（nozzle · 方块）](#object-block-create-nozzle)

<a id="object-block-create-basin"></a>
## 工作盆（basin · 方块）

- 编号：`block:create:basin`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:basin` → `createbedrock:basin`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[basin.json](../../../src/generated/resources/data/create/.wiki/block_info/basin.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BasinBlock.java](../../../src/main/java/com/simibubi/create/content/processing/basin/BasinBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/basin/block.json)、[block_directional.json](../../../src/main/resources/assets/create/models/block/basin/block_directional.json)、[basin.json](../../../src/generated/resources/assets/create/models/item/basin.json)。
- Java 状态：[basin.json](../../../src/generated/resources/assets/create/blockstates/basin.json)；5 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:basin` / block：[basin.json](../../../bedrock/behavior_pack/blocks/basin.json)；几何引用 `geometry.createbedrock.basin`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[basin.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/basin.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复盆壁、内部液面和输入物品展示，满液时不穿过盆沿。
3. 行为：以盆为库存和配方匹配所有者，统一搅拌/压制消费；多设备争用时一次提交。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-blaze-burner"></a>
## 烈焰人燃烧室（blaze_burner · 方块）

- 编号：`block:create:blaze_burner`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blaze_burner` → `createbedrock:blaze_burner`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[blaze_burner.json](../../../src/generated/resources/data/create/.wiki/block_info/blaze_burner.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BlazeBurnerBlock.java](../../../src/main/java/com/simibubi/create/content/processing/burner/BlazeBurnerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/blaze_burner/block.json)、[blaze_burner.json](../../../src/generated/resources/assets/create/models/item/blaze_burner.json)、[block_with_blaze.json](../../../src/main/resources/assets/create/models/block/blaze_burner/block_with_blaze.json)。
- Java 状态：[blaze_burner.json](../../../src/generated/resources/assets/create/blockstates/blaze_burner.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:blaze_burner` / block：[blaze_burner.json](../../../bedrock/behavior_pack/blocks/blaze_burner.json)；几何引用 `geometry.createbedrock.blaze_burner`；状态字段 `createbedrock:heat_level`、`minecraft:cardinal_direction`；permutation 4。 构建快照：7 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)、[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-crushing-wheel"></a>
## 粉碎轮（crushing_wheel · 方块）

- 编号：`block:create:crushing_wheel`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：已有 0.1.76/0.1.77 专项；维持当前改善并继续实机回归。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushing_wheel` → `createbedrock:crushing_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crushing_wheel.json](../../../src/generated/resources/data/create/.wiki/block_info/crushing_wheel.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CrushingWheelBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/crusher/CrushingWheelBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/crushing_wheel/block.json)、[textures.json](../../../src/main/resources/assets/create/models/block/crushing_wheel/textures.json)、[crushing_wheel.json](../../../src/generated/resources/assets/create/models/item/crushing_wheel.json)、[item.json](../../../src/main/resources/assets/create/models/block/crushing_wheel/item.json)。
- Java 状态：[crushing_wheel.json](../../../src/generated/resources/assets/create/blockstates/crushing_wheel.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crushing_wheel` / block：[crushing_wheel.json](../../../bedrock/behavior_pack/blocks/crushing_wheel.json)；几何引用 `geometry.createbedrock.crushing_wheel`、`geometry.createbedrock.kinetic_visual_anchor`；状态字段 `createbedrock:kinetic_visual`、`minecraft:facing_direction`；permutation 3。 构建快照：13 处字段值差异，例 `/description/properties`、`/description/menu_category/group`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-visual-contract.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-visual-contract.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crushing_wheel.json](../../../src/generated/resources/data/create/recipe/mechanical_crafting/crushing_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以原版模型为准保护圆形石轮、中央木芯、倾斜齿与整体骨骼；不重复覆盖旧静态轮造成闪烁。
3. 行为：核对两轮朝向/间距/反向内转、控制器、吸入/伤害/加工和破坏清理，不只验证能转。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-crushing-wheel-controller"></a>
## 粉碎轮控制器（crushing_wheel_controller · 方块）

- 编号：`block:create:crushing_wheel_controller`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：内部控制器，不应仿造为另一只粉碎轮。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushing_wheel_controller` → `createbedrock:crushing_wheel_controller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crushing_wheel_controller.json](../../../src/generated/resources/data/create/.wiki/block_info/crushing_wheel_controller.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CrushingWheelControllerBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/crusher/CrushingWheelControllerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- Java 状态：[crushing_wheel_controller.json](../../../src/generated/resources/assets/create/blockstates/crushing_wheel_controller.json)；2 个 variants / 0 个 multipart 条件项；valid=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crushing_wheel_controller` / block：[crushing_wheel_controller.json](../../../bedrock/behavior_pack/blocks/crushing_wheel_controller.json)；几何引用 `geometry.createbedrock.crushing_wheel_controller`；状态字段 `createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：2 处字段值差异，例 `/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[crushing-wheel-runtime.js](../../../bedrock/behavior_pack/scripts/processing/crushing-wheel-runtime.js)、[redstone-device-runtime.js](../../../bedrock/behavior_pack/scripts/redstone/redstone-device-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：查 Java 控制器的可见性/选择/碰撞；隐藏工作控制体，不复用可见轮体。
3. 行为：由合格成对粉碎轮生成并驱动；任何轮移除、停机或转向后重算，阻止独立获得控制器导致异常。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-deployer"></a>
## 机械手（deployer · 方块）

- 编号：`block:create:deployer`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：已确认构建将自定义物品/方块几何引用替换为 full_block。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:deployer` → `createbedrock:deployer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[deployer.json](../../../src/generated/resources/data/create/.wiki/block_info/deployer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[DeployerBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/deployer/DeployerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[horizontal.json](../../../src/main/resources/assets/create/models/block/deployer/horizontal.json)、[vertical.json](../../../src/main/resources/assets/create/models/block/deployer/vertical.json)、[deployer.json](../../../src/generated/resources/assets/create/models/item/deployer.json)、[item.json](../../../src/main/resources/assets/create/models/block/deployer/item.json)。
- Java 状态：[deployer.json](../../../src/generated/resources/assets/create/blockstates/deployer.json)；12 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:deployer` / block：[deployer.json](../../../bedrock/behavior_pack/blocks/deployer.json)；几何引用 `geometry.createbedrock.deployer`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/components/minecraft:geometry`、`/components/minecraft:item_visual/geometry/identifier`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[interaction-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/interaction-processing-runtime.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[deployer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/deployer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：先定位边界报错原因，再恢复壳体、伸缩杆、手掌、持有物和动作 pivot；核对使用/攻击姿态。
3. 行为：分别实现右键使用/攻击模式、过滤、工具耐久与移动结构分支；失败动作不得消耗或复制物品。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-encased-fan"></a>
## 鼓风机（encased_fan · 方块）

- 编号：`block:create:encased_fan`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:encased_fan` → `createbedrock:encased_fan`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[encased_fan.json](../../../src/generated/resources/data/create/.wiki/block_info/encased_fan.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[EncasedFanBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/fan/EncasedFanBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/encased_fan/block.json)、[encased_fan.json](../../../src/generated/resources/assets/create/models/item/encased_fan.json)、[item.json](../../../src/main/resources/assets/create/models/block/encased_fan/item.json)。
- Java 状态：[encased_fan.json](../../../src/generated/resources/assets/create/blockstates/encased_fan.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:encased_fan` / block：[encased_fan.json](../../../bedrock/behavior_pack/blocks/encased_fan.json)；几何引用 `geometry.createbedrock.encased_fan`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[nozzle.js](../../../bedrock/behavior_pack/scripts/materials/nozzle.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[encased_fan.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/encased_fan.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：固定机壳与内部扇叶分骨骼；护罩透明/遮挡单独验证。
3. 行为：正反转决定气流方向，核对距离、遮挡与气流经过介质后形成的加工类型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-lit-blaze-burner"></a>
## 烈焰人燃烧室（已点燃）（lit_blaze_burner · 方块）

- 编号：`block:create:lit_blaze_burner`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:lit_blaze_burner` → `createbedrock:lit_blaze_burner`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[lit_blaze_burner.json](../../../src/generated/resources/data/create/.wiki/block_info/lit_blaze_burner.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[LitBlazeBurnerBlock.java](../../../src/main/java/com/simibubi/create/content/processing/burner/LitBlazeBurnerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_with_fire.json](../../../src/main/resources/assets/create/models/block/blaze_burner/block_with_fire.json)、[block_with_soul_fire.json](../../../src/main/resources/assets/create/models/block/blaze_burner/block_with_soul_fire.json)。
- Java 状态：[lit_blaze_burner.json](../../../src/generated/resources/assets/create/blockstates/lit_blaze_burner.json)；2 个 variants / 0 个 multipart 条件项；flame_type=regular/soul。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:lit_blaze_burner` / block：[lit_blaze_burner.json](../../../bedrock/behavior_pack/blocks/lit_blaze_burner.json)；几何引用 `geometry.createbedrock.blaze_burner`；状态字段 `createbedrock:flame_type`；permutation 1。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)、[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-crafter"></a>
## 动力合成器（mechanical_crafter · 方块）

- 编号：`block:create:mechanical_crafter`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_crafter` → `createbedrock:mechanical_crafter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_crafter.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_crafter.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MechanicalCrafterBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/crafter/MechanicalCrafterBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_crafter/block.json)、[mechanical_crafter.json](../../../src/generated/resources/assets/create/models/item/mechanical_crafter.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_crafter/item.json)。
- Java 状态：[mechanical_crafter.json](../../../src/generated/resources/assets/create/blockstates/mechanical_crafter.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，pointing=down/left/right/up。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_crafter` / block：[mechanical_crafter.json](../../../bedrock/behavior_pack/blocks/mechanical_crafter.json)；几何引用 `geometry.createbedrock.mechanical_crafter`；状态字段 `minecraft:facing_direction`；permutation 5。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[mechanical-crafter.js](../../../bedrock/behavior_pack/scripts/processing/mechanical-crafter.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_crafter.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_crafter.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：恢复槽口、指向和连接部件；投料/输送/完成动作对应工序状态。
3. 行为：构建有向合成布局并核对空格盖板、输入合并、触发和失败返回，禁止只按邻近库存随意合成。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-drill"></a>
## 动力钻头（mechanical_drill · 方块）

- 编号：`block:create:mechanical_drill`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_drill` → `createbedrock:mechanical_drill`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_drill.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_drill.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[DrillBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/drill/DrillBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_drill/block.json)、[mechanical_drill.json](../../../src/generated/resources/assets/create/models/item/mechanical_drill.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_drill/item.json)、[block.json](../../../src/main/resources/assets/create/models/block/block.json)。
- Java 状态：[mechanical_drill.json](../../../src/generated/resources/assets/create/blockstates/mechanical_drill.json)；12 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_drill` / block：[mechanical_drill.json](../../../bedrock/behavior_pack/blocks/mechanical_drill.json)；几何引用 `geometry.createbedrock.mechanical_drill`；状态字段 `minecraft:facing_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_drill.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_drill.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：固定连接结构和钻头分层，转轴与朝向一致。
3. 行为：分别对照静置破坏与移动结构执行；硬度、不可破坏方块、掉落及权限要有边界测试。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-harvester"></a>
## 动力收割机（mechanical_harvester · 方块）

- 编号：`block:create:mechanical_harvester`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_harvester` → `createbedrock:mechanical_harvester`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_harvester.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_harvester.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[HarvesterBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/harvester/HarvesterBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_harvester/block.json)、[mechanical_harvester.json](../../../src/generated/resources/assets/create/models/item/mechanical_harvester.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_harvester/item.json)、[block.json](../../../src/main/resources/assets/create/models/block/block.json)。
- Java 状态：[mechanical_harvester.json](../../../src/generated/resources/assets/create/blockstates/mechanical_harvester.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_harvester` / block：[mechanical_harvester.json](../../../bedrock/behavior_pack/blocks/mechanical_harvester.json)；几何引用 `geometry.createbedrock.mechanical_harvester`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[contraption-actors-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_harvester.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_harvester.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-mixer"></a>
## 动力搅拌器（mechanical_mixer · 方块）

- 编号：`block:create:mechanical_mixer`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_mixer` → `createbedrock:mechanical_mixer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_mixer.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_mixer.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MechanicalMixerBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/mixer/MechanicalMixerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_mixer/block.json)、[mechanical_mixer.json](../../../src/generated/resources/assets/create/models/item/mechanical_mixer.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_mixer/item.json)、[large_wheels.json](../../../src/main/resources/assets/create/models/block/large_wheels.json)。
- Java 状态：[mechanical_mixer.json](../../../src/generated/resources/assets/create/blockstates/mechanical_mixer.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_mixer` / block：[mechanical_mixer.json](../../../bedrock/behavior_pack/blocks/mechanical_mixer.json)；几何引用 `geometry.createbedrock.mechanical_mixer`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_mixer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_mixer.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：区分旋转搅拌头与升降支架，核对进入工作盆深度及原版动画阶段。
3. 行为：对齐盆配方匹配、温度、最低工作条件、并行输入和输出堵塞，不能只定时清空盆。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-plough"></a>
## 动力犁（mechanical_plough · 方块）

- 编号：`block:create:mechanical_plough`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_plough` → `createbedrock:mechanical_plough`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_plough.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_plough.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[PloughBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/plough/PloughBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[mechanical_plough.json](../../../src/main/resources/assets/create/models/block/mechanical_plough.json)、[mechanical_plough.json](../../../src/generated/resources/assets/create/models/item/mechanical_plough.json)。
- Java 状态：[mechanical_plough.json](../../../src/generated/resources/assets/create/blockstates/mechanical_plough.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_plough` / block：[mechanical_plough.json](../../../bedrock/behavior_pack/blocks/mechanical_plough.json)；几何引用 `geometry.createbedrock.mechanical_plough`；状态字段 `minecraft:facing_direction`；permutation 3。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_plough.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_plough.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-press"></a>
## 动力冲压机（mechanical_press · 方块）

- 编号：`block:create:mechanical_press`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：本轮未逐方法审核；此处为对象级拟定方案。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_press` → `createbedrock:mechanical_press`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_press.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_press.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MechanicalPressBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/press/MechanicalPressBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_press/block.json)、[mechanical_press.json](../../../src/generated/resources/assets/create/models/item/mechanical_press.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_press/item.json)。
- Java 状态：[mechanical_press.json](../../../src/generated/resources/assets/create/blockstates/mechanical_press.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_press` / block：[mechanical_press.json](../../../bedrock/behavior_pack/blocks/mechanical_press.json)；几何引用 `geometry.createbedrock.mechanical_press`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[mechanical-press-runtime.js](../../../bedrock/behavior_pack/scripts/processing/mechanical-press-runtime.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_press.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_press.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：固定机架与上下工作头分层；以 Java 行程曲线对齐下压、接触与回程。
3. 行为：分别覆盖置物台/传送带/工作盆路径，压片与压块配方不得混用；工作头接触对应实际处理时刻。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-roller"></a>
## 动力压路机（mechanical_roller · 方块）

- 编号：`block:create:mechanical_roller`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_roller` → `createbedrock:mechanical_roller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_roller.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_roller.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[RollerBlock.java](../../../src/main/java/com/simibubi/create/content/contraptions/actors/roller/RollerBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/mechanical_roller/block.json)、[mechanical_roller.json](../../../src/generated/resources/assets/create/models/item/mechanical_roller.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_roller/item.json)。
- Java 状态：[mechanical_roller.json](../../../src/generated/resources/assets/create/blockstates/mechanical_roller.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_roller` / block：[mechanical_roller.json](../../../bedrock/behavior_pack/blocks/mechanical_roller.json)；几何引用 `geometry.createbedrock.mechanical_roller`；状态字段 `createbedrock:mode`、`minecraft:facing_direction`；permutation 3。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-actors.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-actors.js)、[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_roller.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_roller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mechanical-saw"></a>
## 动力锯（mechanical_saw · 方块）

- 编号：`block:create:mechanical_saw`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mechanical_saw` → `createbedrock:mechanical_saw`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mechanical_saw.json](../../../src/generated/resources/data/create/.wiki/block_info/mechanical_saw.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SawBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/saw/SawBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[vertical.json](../../../src/main/resources/assets/create/models/block/mechanical_saw/vertical.json)、[horizontal.json](../../../src/main/resources/assets/create/models/block/mechanical_saw/horizontal.json)、[block.json](../../../src/main/resources/assets/create/models/block/block.json)、[mechanical_saw.json](../../../src/generated/resources/assets/create/models/item/mechanical_saw.json)、[item.json](../../../src/main/resources/assets/create/models/block/mechanical_saw/item.json)。
- Java 状态：[mechanical_saw.json](../../../src/generated/resources/assets/create/blockstates/mechanical_saw.json)；24 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west，flipped=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mechanical_saw` / block：[mechanical_saw.json](../../../bedrock/behavior_pack/blocks/mechanical_saw.json)；几何引用 `geometry.createbedrock.mechanical_saw`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[stage3-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/stage3-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mechanical_saw.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/mechanical_saw.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对锯片、护罩和输入面；倾向/朝向保持原版比例。
3. 行为：区分方块切割、树木处理、物品切割配方和移动执行分支，不用一个定时函数包办。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-millstone"></a>
## 石磨（millstone · 方块）

- 编号：`block:create:millstone`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:millstone` → `createbedrock:millstone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[millstone.json](../../../src/generated/resources/data/create/.wiki/block_info/millstone.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[MillstoneBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/millstone/MillstoneBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/millstone/block.json)、[millstone.json](../../../src/generated/resources/assets/create/models/item/millstone.json)、[item.json](../../../src/main/resources/assets/create/models/block/millstone/item.json)。
- Java 状态：[millstone.json](../../../src/generated/resources/assets/create/blockstates/millstone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:millstone` / block：[millstone.json](../../../bedrock/behavior_pack/blocks/millstone.json)；几何引用 `geometry.createbedrock.millstone`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[millstone-runtime.js](../../../bedrock/behavior_pack/scripts/processing/millstone-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[millstone.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/millstone.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对石体、顶部开口与工作部分，不能套粉碎轮外观。
3. 行为：对照单机磨粉输入、处理时长、输出/堵塞和应力；粉碎配方不能自动当磨粉配方。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-nozzle"></a>
## 分散网（nozzle · 方块）

- 编号：`block:create:nozzle`；阶段/优先级：C / P1；总账：JP-016 至 JP-020。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:nozzle` → `createbedrock:nozzle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[nozzle.json](../../../src/generated/resources/data/create/.wiki/block_info/nozzle.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[NozzleBlock.java](../../../src/main/java/com/simibubi/create/content/kinetics/fan/NozzleBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/nozzle/block.json)、[nozzle.json](../../../src/generated/resources/assets/create/models/item/nozzle.json)、[item.json](../../../src/main/resources/assets/create/models/block/nozzle/item.json)。
- Java 状态：[nozzle.json](../../../src/generated/resources/assets/create/blockstates/nozzle.json)；6 个 variants / 0 个 multipart 条件项；facing=down/east/north/south/up/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:nozzle` / block：[nozzle.json](../../../bedrock/behavior_pack/blocks/nozzle.json)；几何引用 `geometry.createbedrock.nozzle`；状态字段 `createbedrock:active`、`minecraft:facing_direction`；permutation 6。 构建快照：7 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[nozzle.js](../../../bedrock/behavior_pack/scripts/materials/nozzle.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[nozzle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/nozzle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。
3. 行为：建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
