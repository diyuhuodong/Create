# 工具与装备：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [铜背罐（copper_backtank · 方块）](#object-block-create-copper-backtank)
- [下界合金背罐（netherite_backtank · 方块）](#object-block-create-netherite-backtank)
- [纸板靴子（cardboard_boots · 物品）](#object-item-create-cardboard-boots)
- [纸板胸甲（cardboard_chestplate · 物品）](#object-item-create-cardboard-chestplate)
- [纸板头盔（cardboard_helmet · 物品）](#object-item-create-cardboard-helmet)
- [纸板护腿（cardboard_leggings · 物品）](#object-item-create-cardboard-leggings)
- [纸棍（cardboard_sword · 物品）](#object-item-create-cardboard-sword)
- [铜背罐（copper_backtank · 物品）](#object-item-create-copper-backtank)
- [可放置的铜背罐（copper_backtank_placeable · 物品）](#object-item-create-copper-backtank-placeable)
- [铜潜水靴（copper_diving_boots · 物品）](#object-item-create-copper-diving-boots)
- [铜潜水头盔（copper_diving_helmet · 物品）](#object-item-create-copper-diving-helmet)
- [伸缩机械手（extendo_grip · 物品）](#object-item-create-extendo-grip)
- [工程师护目镜（goggles · 物品）](#object-item-create-goggles)
- [创造模式世界塑形器（handheld_worldshaper · 物品）](#object-item-create-handheld-worldshaper)
- [下界合金背罐（netherite_backtank · 物品）](#object-item-create-netherite-backtank)
- [可放置的下界合金背罐（netherite_backtank_placeable · 物品）](#object-item-create-netherite-backtank-placeable)
- [下界合金潜水靴（netherite_diving_boots · 物品）](#object-item-create-netherite-diving-boots)
- [下界合金潜水头盔（netherite_diving_helmet · 物品）](#object-item-create-netherite-diving-helmet)
- [土豆加农炮（potato_cannon · 物品）](#object-item-create-potato-cannon)
- [红沙砂纸（red_sand_paper · 物品）](#object-item-create-red-sand-paper)
- [砂纸（sand_paper · 物品）](#object-item-create-sand-paper)
- [树木肥料（tree_fertilizer · 物品）](#object-item-create-tree-fertilizer)
- [扳手（wrench · 物品）](#object-item-create-wrench)

<a id="object-block-create-copper-backtank"></a>
## 铜背罐（copper_backtank · 方块）

- 编号：`block:create:copper_backtank`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_backtank` → `createbedrock:copper_backtank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_backtank.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_backtank.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BacktankBlock.java](../../../src/main/java/com/simibubi/create/content/equipment/armor/BacktankBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/copper_backtank/block.json)、[copper_backtank.json](../../../src/generated/resources/assets/create/models/item/copper_backtank.json)、[item.json](../../../src/main/resources/assets/create/models/block/copper_backtank/item.json)。
- Java 状态：[copper_backtank.json](../../../src/generated/resources/assets/create/blockstates/copper_backtank.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_backtank` / block：[copper_backtank.json](../../../bedrock/behavior_pack/blocks/copper_backtank.json)；几何引用 `geometry.createbedrock.copper_backtank`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copper_backtank` / item：[copper_backtank.json](../../../bedrock/behavior_pack/items/copper_backtank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-state.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_backtank.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/copper_backtank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-netherite-backtank"></a>
## 下界合金背罐（netherite_backtank · 方块）

- 编号：`block:create:netherite_backtank`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:netherite_backtank` → `createbedrock:netherite_backtank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[netherite_backtank.json](../../../src/generated/resources/data/create/.wiki/block_info/netherite_backtank.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BacktankBlock.java](../../../src/main/java/com/simibubi/create/content/equipment/armor/BacktankBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/netherite_backtank/block.json)、[netherite_backtank.json](../../../src/generated/resources/assets/create/models/item/netherite_backtank.json)、[item.json](../../../src/main/resources/assets/create/models/block/netherite_backtank/item.json)。
- Java 状态：[netherite_backtank.json](../../../src/generated/resources/assets/create/blockstates/netherite_backtank.json)；8 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，waterlogged=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:netherite_backtank` / block：[netherite_backtank.json](../../../bedrock/behavior_pack/blocks/netherite_backtank.json)；几何引用 `geometry.createbedrock.netherite_backtank`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:netherite_backtank` / item：[netherite_backtank.json](../../../bedrock/behavior_pack/items/netherite_backtank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-state.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[netherite_backtank.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_backtank.json)、[netherite_backtank_from_netherite.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_backtank_from_netherite.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-boots"></a>
## 纸板靴子（cardboard_boots · 物品）

- 编号：`item:create:cardboard_boots`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_boots` → `createbedrock:cardboard_boots`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cardboard_boots.json](../../../src/generated/resources/assets/create/models/item/cardboard_boots.json)。
- 当前 Bedrock：`createbedrock:cardboard_boots` / item：[cardboard_boots.json](../../../bedrock/behavior_pack/items/cardboard_boots.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[cardboard-equipment.js](../../../bedrock/behavior_pack/scripts/materials/cardboard-equipment.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_boots.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/cardboard_boots.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-chestplate"></a>
## 纸板胸甲（cardboard_chestplate · 物品）

- 编号：`item:create:cardboard_chestplate`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_chestplate` → `createbedrock:cardboard_chestplate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cardboard_chestplate.json](../../../src/generated/resources/assets/create/models/item/cardboard_chestplate.json)。
- 当前 Bedrock：`createbedrock:cardboard_chestplate` / item：[cardboard_chestplate.json](../../../bedrock/behavior_pack/items/cardboard_chestplate.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[cardboard-equipment.js](../../../bedrock/behavior_pack/scripts/materials/cardboard-equipment.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_chestplate.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/cardboard_chestplate.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-helmet"></a>
## 纸板头盔（cardboard_helmet · 物品）

- 编号：`item:create:cardboard_helmet`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_helmet` → `createbedrock:cardboard_helmet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cardboard_helmet.json](../../../src/generated/resources/assets/create/models/item/cardboard_helmet.json)。
- 当前 Bedrock：`createbedrock:cardboard_helmet` / item：[cardboard_helmet.json](../../../bedrock/behavior_pack/items/cardboard_helmet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[cardboard-equipment.js](../../../bedrock/behavior_pack/scripts/materials/cardboard-equipment.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_helmet.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/cardboard_helmet.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-leggings"></a>
## 纸板护腿（cardboard_leggings · 物品）

- 编号：`item:create:cardboard_leggings`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_leggings` → `createbedrock:cardboard_leggings`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cardboard_leggings.json](../../../src/generated/resources/assets/create/models/item/cardboard_leggings.json)。
- 当前 Bedrock：`createbedrock:cardboard_leggings` / item：[cardboard_leggings.json](../../../bedrock/behavior_pack/items/cardboard_leggings.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[cardboard-equipment.js](../../../bedrock/behavior_pack/scripts/materials/cardboard-equipment.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_leggings.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/cardboard_leggings.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard-sword"></a>
## 纸棍（cardboard_sword · 物品）

- 编号：`item:create:cardboard_sword`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard_sword` → `createbedrock:cardboard_sword`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[CardboardSwordItem.java](../../../src/main/java/com/simibubi/create/content/equipment/tool/CardboardSwordItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[cardboard_sword.json](../../../src/generated/resources/assets/create/models/item/cardboard_sword.json)、[item.json](../../../src/main/resources/assets/create/models/item/cardboard_sword/item.json)。
- 当前 Bedrock：`createbedrock:cardboard_sword` / item：[cardboard_sword.json](../../../bedrock/behavior_pack/items/cardboard_sword.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[cardboard-equipment.js](../../../bedrock/behavior_pack/scripts/materials/cardboard-equipment.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_sword.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/cardboard_sword.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-backtank"></a>
## 铜背罐（copper_backtank · 物品）

- 编号：`item:create:copper_backtank`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_backtank` → `createbedrock:copper_backtank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_backtank.json](../../../src/generated/resources/assets/create/models/item/copper_backtank.json)、[item.json](../../../src/main/resources/assets/create/models/block/copper_backtank/item.json)。
- 当前 Bedrock：`createbedrock:copper_backtank` / block：[copper_backtank.json](../../../bedrock/behavior_pack/blocks/copper_backtank.json)；几何引用 `geometry.createbedrock.copper_backtank`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copper_backtank` / item：[copper_backtank.json](../../../bedrock/behavior_pack/items/copper_backtank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-state.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_backtank.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/copper_backtank.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-backtank-placeable"></a>
## 可放置的铜背罐（copper_backtank_placeable · 物品）

- 编号：`item:create:copper_backtank_placeable`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_backtank_placeable` → `createbedrock:copper_backtank_placeable`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_backtank_placeable.json](../../../src/generated/resources/assets/create/models/item/copper_backtank_placeable.json)。
- 当前 Bedrock：`createbedrock:copper_backtank_placeable` / item：[copper_backtank_placeable.json](../../../bedrock/behavior_pack/items/copper_backtank_placeable.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-diving-boots"></a>
## 铜潜水靴（copper_diving_boots · 物品）

- 编号：`item:create:copper_diving_boots`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_diving_boots` → `createbedrock:copper_diving_boots`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_diving_boots.json](../../../src/generated/resources/assets/create/models/item/copper_diving_boots.json)。
- 当前 Bedrock：`createbedrock:copper_diving_boots` / item：[copper_diving_boots.json](../../../bedrock/behavior_pack/items/copper_diving_boots.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_diving_boots.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/copper_diving_boots.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-diving-helmet"></a>
## 铜潜水头盔（copper_diving_helmet · 物品）

- 编号：`item:create:copper_diving_helmet`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_diving_helmet` → `createbedrock:copper_diving_helmet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_diving_helmet.json](../../../src/generated/resources/assets/create/models/item/copper_diving_helmet.json)。
- 当前 Bedrock：`createbedrock:copper_diving_helmet` / item：[copper_diving_helmet.json](../../../bedrock/behavior_pack/items/copper_diving_helmet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_diving_helmet.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/copper_diving_helmet.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-extendo-grip"></a>
## 伸缩机械手（extendo_grip · 物品）

- 编号：`item:create:extendo_grip`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:extendo_grip` → `createbedrock:extendo_grip`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ExtendoGripItem.java](../../../src/main/java/com/simibubi/create/content/equipment/extendoGrip/ExtendoGripItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[extendo_grip.json](../../../src/generated/resources/assets/create/models/item/extendo_grip.json)、[item.json](../../../src/main/resources/assets/create/models/item/extendo_grip/item.json)。
- 当前 Bedrock：`createbedrock:extendo_grip` / item：[extendo_grip.json](../../../bedrock/behavior_pack/items/extendo_grip.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[extendo_grip.json](../../../src/generated/resources/data/create/recipe/mechanical_crafting/extendo_grip.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-goggles"></a>
## 工程师护目镜（goggles · 物品）

- 编号：`item:create:goggles`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：待对象级审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:goggles` → `createbedrock:goggles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[GogglesItem.java](../../../src/main/java/com/simibubi/create/content/equipment/goggles/GogglesItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[goggles.json](../../../src/generated/resources/assets/create/models/item/goggles.json)。
- 当前 Bedrock：`createbedrock:goggles` / item：[goggles.json](../../../bedrock/behavior_pack/items/goggles.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[goggles.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/goggles.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：核对穿戴与物品模型，诊断覆盖层不能遮挡正常交互。
3. 行为：各类机器提供准确转速/应力/流体等原版对应信息，来源是实际状态而非常量文案。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-handheld-worldshaper"></a>
## 创造模式世界塑形器（handheld_worldshaper · 物品）

- 编号：`item:create:handheld_worldshaper`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:handheld_worldshaper` → `createbedrock:handheld_worldshaper`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[WorldshaperItem.java](../../../src/main/java/com/simibubi/create/content/equipment/zapper/terrainzapper/WorldshaperItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[handheld_worldshaper.json](../../../src/generated/resources/assets/create/models/item/handheld_worldshaper.json)、[item.json](../../../src/main/resources/assets/create/models/item/handheld_worldshaper/item.json)。
- 当前 Bedrock：`createbedrock:handheld_worldshaper` / item：[handheld_worldshaper.json](../../../bedrock/behavior_pack/items/handheld_worldshaper.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[worldshaper.js](../../../bedrock/behavior_pack/scripts/materials/worldshaper.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-netherite-backtank"></a>
## 下界合金背罐（netherite_backtank · 物品）

- 编号：`item:create:netherite_backtank`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:netherite_backtank` → `createbedrock:netherite_backtank`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[netherite_backtank.json](../../../src/generated/resources/assets/create/models/item/netherite_backtank.json)、[item.json](../../../src/main/resources/assets/create/models/block/netherite_backtank/item.json)。
- 当前 Bedrock：`createbedrock:netherite_backtank` / block：[netherite_backtank.json](../../../bedrock/behavior_pack/blocks/netherite_backtank.json)；几何引用 `geometry.createbedrock.netherite_backtank`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:netherite_backtank` / item：[netherite_backtank.json](../../../bedrock/behavior_pack/items/netherite_backtank.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-state.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[netherite_backtank.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_backtank.json)、[netherite_backtank_from_netherite.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_backtank_from_netherite.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-netherite-backtank-placeable"></a>
## 可放置的下界合金背罐（netherite_backtank_placeable · 物品）

- 编号：`item:create:netherite_backtank_placeable`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:netherite_backtank_placeable` → `createbedrock:netherite_backtank_placeable`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[netherite_backtank_placeable.json](../../../src/generated/resources/assets/create/models/item/netherite_backtank_placeable.json)。
- 当前 Bedrock：`createbedrock:netherite_backtank_placeable` / item：[netherite_backtank_placeable.json](../../../bedrock/behavior_pack/items/netherite_backtank_placeable.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-netherite-diving-boots"></a>
## 下界合金潜水靴（netherite_diving_boots · 物品）

- 编号：`item:create:netherite_diving_boots`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:netherite_diving_boots` → `createbedrock:netherite_diving_boots`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[netherite_diving_boots.json](../../../src/generated/resources/assets/create/models/item/netherite_diving_boots.json)。
- 当前 Bedrock：`createbedrock:netherite_diving_boots` / item：[netherite_diving_boots.json](../../../bedrock/behavior_pack/items/netherite_diving_boots.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[netherite_diving_boots.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_diving_boots.json)、[netherite_diving_boots_from_netherite.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_diving_boots_from_netherite.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-netherite-diving-helmet"></a>
## 下界合金潜水头盔（netherite_diving_helmet · 物品）

- 编号：`item:create:netherite_diving_helmet`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:netherite_diving_helmet` → `createbedrock:netherite_diving_helmet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[netherite_diving_helmet.json](../../../src/generated/resources/assets/create/models/item/netherite_diving_helmet.json)。
- 当前 Bedrock：`createbedrock:netherite_diving_helmet` / item：[netherite_diving_helmet.json](../../../bedrock/behavior_pack/items/netherite_diving_helmet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[netherite_diving_helmet.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_diving_helmet.json)、[netherite_diving_helmet_from_netherite.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/netherite_diving_helmet_from_netherite.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-potato-cannon"></a>
## 土豆加农炮（potato_cannon · 物品）

- 编号：`item:create:potato_cannon`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：本轮未逐方法审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:potato_cannon` → `createbedrock:potato_cannon`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[PotatoCannonItem.java](../../../src/main/java/com/simibubi/create/content/equipment/potatoCannon/PotatoCannonItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[potato_cannon.json](../../../src/generated/resources/assets/create/models/item/potato_cannon.json)、[item.json](../../../src/main/resources/assets/create/models/item/potato_cannon/item.json)。
- 当前 Bedrock：`createbedrock:potato_cannon` / item：[potato_cannon.json](../../../bedrock/behavior_pack/items/potato_cannon.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[equipment-upgrade-state.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-upgrade-state.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[potato_cannon.json](../../../src/generated/resources/data/create/recipe/mechanical_crafting/potato_cannon.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原持握模型、装弹部位和发射反馈，核对左右手 display。
3. 行为：逐类核对弹药、速度、冷却、命中效果及背罐依赖；不能用单一伤害覆盖不同弹药。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-red-sand-paper"></a>
## 红沙砂纸（red_sand_paper · 物品）

- 编号：`item:create:red_sand_paper`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:red_sand_paper` → `createbedrock:red_sand_paper`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SandPaperItem.java](../../../src/main/java/com/simibubi/create/content/equipment/sandPaper/SandPaperItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[red_sand_paper.json](../../../src/generated/resources/assets/create/models/item/red_sand_paper.json)。
- 当前 Bedrock：`createbedrock:red_sand_paper` / item：[red_sand_paper.json](../../../bedrock/behavior_pack/items/red_sand_paper.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sandpaper.js](../../../bedrock/behavior_pack/scripts/materials/sandpaper.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[red_sand_paper.json](../../../src/generated/resources/data/create/recipe/crafting/materials/red_sand_paper.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-sand-paper"></a>
## 砂纸（sand_paper · 物品）

- 编号：`item:create:sand_paper`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sand_paper` → `createbedrock:sand_paper`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SandPaperItem.java](../../../src/main/java/com/simibubi/create/content/equipment/sandPaper/SandPaperItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[sand_paper.json](../../../src/generated/resources/assets/create/models/item/sand_paper.json)。
- 当前 Bedrock：`createbedrock:sand_paper` / item：[sand_paper.json](../../../bedrock/behavior_pack/items/sand_paper.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sandpaper.js](../../../bedrock/behavior_pack/scripts/materials/sandpaper.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sand_paper.json](../../../src/generated/resources/data/create/recipe/crafting/materials/sand_paper.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-tree-fertilizer"></a>
## 树木肥料（tree_fertilizer · 物品）

- 编号：`item:create:tree_fertilizer`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:tree_fertilizer` → `createbedrock:tree_fertilizer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[TreeFertilizerItem.java](../../../src/main/java/com/simibubi/create/content/equipment/TreeFertilizerItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[tree_fertilizer.json](../../../src/generated/resources/assets/create/models/item/tree_fertilizer.json)。
- 当前 Bedrock：`createbedrock:tree_fertilizer` / item：[tree_fertilizer.json](../../../bedrock/behavior_pack/items/tree_fertilizer.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[tree-fertilizer.js](../../../bedrock/behavior_pack/scripts/materials/tree-fertilizer.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[tree_fertilizer.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/tree_fertilizer.json)、[tree_fertilizer.json](../../../src/generated/resources/data/create/recipe/crafting/tree_fertilizer.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。
3. 行为：追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-wrench"></a>
## 扳手（wrench · 物品）

- 编号：`item:create:wrench`；阶段/优先级：G / P1；总账：JP-009、JP-032。
- 核实程度：已有三维模型及行为专项；不能认为所有机器已适配。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:wrench` → `createbedrock:wrench`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[WrenchItem.java](../../../src/main/java/com/simibubi/create/content/equipment/wrench/WrenchItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[wrench.json](../../../src/generated/resources/assets/create/models/item/wrench.json)、[item.json](../../../src/main/resources/assets/create/models/item/wrench/item.json)。
- 当前 Bedrock：`createbedrock:wrench` / item：[wrench.json](../../../bedrock/behavior_pack/items/wrench.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[wrench.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/wrench.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：保持三维持握，单独核对物品栏图标与 Java display，不回退成任意工具图标。
3. 行为：按 Java 每种目标的 IWrenchable/工具处理器列出动作；普通使用、潜行拆卸、无效目标及数值编辑分区分别测试。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
