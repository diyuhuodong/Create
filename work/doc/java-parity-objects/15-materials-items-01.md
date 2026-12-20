# 材料、食品与中间物品：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [安山合金（andesite_alloy · 物品）](#object-item-create-andesite-alloy)
- [巧克力棒（bar_of_chocolate · 物品）](#object-item-create-bar-of-chocolate)
- [烈焰蛋糕（blaze_cake · 物品）](#object-item-create-blaze-cake)
- [烈焰蛋糕胚（blaze_cake_base · 物品）](#object-item-create-blaze-cake-base)
- [黄铜手部零件（brass_hand · 物品）](#object-item-create-brass-hand)
- [黄铜锭（brass_ingot · 物品）](#object-item-create-brass-ingot)
- [黄铜粒（brass_nugget · 物品）](#object-item-create-brass-nugget)
- [黄铜板（brass_sheet · 物品）](#object-item-create-brass-sheet)
- [建筑工茶饮（builders_tea · 物品）](#object-item-create-builders-tea)
- [纸板（cardboard · 物品）](#object-item-create-cardboard)
- [巧克力桶（chocolate_bucket · 物品）](#object-item-create-chocolate-bucket)
- [巧克力包层浆果（chocolate_glazed_berries · 物品）](#object-item-create-chocolate-glazed-berries)
- [异彩化合物（chromatic_compound · 物品）](#object-item-create-chromatic-compound)
- [余烬面粉（cinder_flour · 物品）](#object-item-create-cinder-flour)
- [铜粒（copper_nugget · 物品）](#object-item-create-copper-nugget)
- [铜板（copper_sheet · 物品）](#object-item-create-copper-sheet)
- [合成槽盖板（crafter_slot_cover · 物品）](#object-item-create-crafter-slot-cover)
- [创造烈焰蛋糕（creative_blaze_cake · 物品）](#object-item-create-creative-blaze-cake)
- [粉碎粗铝（crushed_raw_aluminum · 物品）](#object-item-create-crushed-raw-aluminum)
- [粉碎粗铜（crushed_raw_copper · 物品）](#object-item-create-crushed-raw-copper)
- [粉碎粗金（crushed_raw_gold · 物品）](#object-item-create-crushed-raw-gold)
- [粉碎粗铁（crushed_raw_iron · 物品）](#object-item-create-crushed-raw-iron)
- [粉碎粗铅（crushed_raw_lead · 物品）](#object-item-create-crushed-raw-lead)
- [粉碎粗镍（crushed_raw_nickel · 物品）](#object-item-create-crushed-raw-nickel)

<a id="object-item-create-andesite-alloy"></a>
## 安山合金（andesite_alloy · 物品）

- 编号：`item:create:andesite_alloy`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_alloy` → `createbedrock:andesite_alloy`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[andesite_alloy.json](../../../src/generated/resources/assets/create/models/item/andesite_alloy.json)。
- 当前 Bedrock：`createbedrock:andesite_alloy` / item：[andesite_alloy.json](../../../bedrock/behavior_pack/items/andesite_alloy.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[casing-application.js](../../../bedrock/behavior_pack/scripts/materials/casing-application.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_alloy.json](../../../src/generated/resources/data/create/recipe/crafting/materials/andesite_alloy.json)、[andesite_alloy_from_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/andesite_alloy_from_block.json)（共 6 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-bar-of-chocolate"></a>
## 巧克力棒（bar_of_chocolate · 物品）

- 编号：`item:create:bar_of_chocolate`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:bar_of_chocolate` → `createbedrock:bar_of_chocolate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[bar_of_chocolate.json](../../../src/generated/resources/assets/create/models/item/bar_of_chocolate.json)。
- 当前 Bedrock：`createbedrock:bar_of_chocolate` / item：[bar_of_chocolate.json](../../../bedrock/behavior_pack/items/bar_of_chocolate.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chocolate.json](../../../src/generated/resources/data/create/recipe/compacting/chocolate.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-blaze-cake"></a>
## 烈焰蛋糕（blaze_cake · 物品）

- 编号：`item:create:blaze_cake`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blaze_cake` → `createbedrock:blaze_cake`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[blaze_cake.json](../../../src/generated/resources/assets/create/models/item/blaze_cake.json)。
- 当前 Bedrock：`createbedrock:blaze_cake` / item：[blaze_cake.json](../../../bedrock/behavior_pack/items/blaze_cake.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)、[potato-projectile.js](../../../bedrock/behavior_pack/scripts/materials/potato-projectile.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blaze_cake.json](../../../src/generated/resources/data/create/recipe/filling/blaze_cake.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-blaze-cake-base"></a>
## 烈焰蛋糕胚（blaze_cake_base · 物品）

- 编号：`item:create:blaze_cake_base`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:blaze_cake_base` → `createbedrock:blaze_cake_base`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[blaze_cake_base.json](../../../src/generated/resources/assets/create/models/item/blaze_cake_base.json)。
- 当前 Bedrock：`createbedrock:blaze_cake_base` / item：[blaze_cake_base.json](../../../bedrock/behavior_pack/items/blaze_cake_base.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[blaze_cake.json](../../../src/generated/resources/data/create/recipe/compacting/blaze_cake.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-brass-hand"></a>
## 黄铜手部零件（brass_hand · 物品）

- 编号：`item:create:brass_hand`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_hand` → `createbedrock:brass_hand`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[brass_hand.json](../../../src/generated/resources/assets/create/models/item/brass_hand.json)。
- 当前 Bedrock：`createbedrock:brass_hand` / item：[brass_hand.json](../../../bedrock/behavior_pack/items/brass_hand.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_hand.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/brass_hand.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-brass-ingot"></a>
## 黄铜锭（brass_ingot · 物品）

- 编号：`item:create:brass_ingot`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_ingot` → `createbedrock:brass_ingot`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[brass_ingot.json](../../../src/generated/resources/assets/create/models/item/brass_ingot.json)。
- 当前 Bedrock：`createbedrock:brass_ingot` / item：[brass_ingot.json](../../../bedrock/behavior_pack/items/brass_ingot.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[casing-application.js](../../../bedrock/behavior_pack/scripts/materials/casing-application.js)、[mechanical-crafter.js](../../../bedrock/behavior_pack/scripts/processing/mechanical-crafter.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_ingot_from_compacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/brass_ingot_from_compacting.json)、[brass_ingot_from_decompacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/brass_ingot_from_decompacting.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-brass-nugget"></a>
## 黄铜粒（brass_nugget · 物品）

- 编号：`item:create:brass_nugget`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_nugget` → `createbedrock:brass_nugget`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[brass_nugget.json](../../../src/generated/resources/assets/create/models/item/brass_nugget.json)。
- 当前 Bedrock：`createbedrock:brass_nugget` / item：[brass_nugget.json](../../../bedrock/behavior_pack/items/brass_nugget.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_nugget_from_decompacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/brass_nugget_from_decompacting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-brass-sheet"></a>
## 黄铜板（brass_sheet · 物品）

- 编号：`item:create:brass_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_sheet` → `createbedrock:brass_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[brass_sheet.json](../../../src/generated/resources/assets/create/models/item/brass_sheet.json)。
- 当前 Bedrock：`createbedrock:brass_sheet` / item：[brass_sheet.json](../../../bedrock/behavior_pack/items/brass_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_ingot.json](../../../src/generated/resources/data/create/recipe/pressing/brass_ingot.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-builders-tea"></a>
## 建筑工茶饮（builders_tea · 物品）

- 编号：`item:create:builders_tea`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:builders_tea` → `createbedrock:builders_tea`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[BuildersTeaItem.java](../../../src/main/java/com/simibubi/create/content/equipment/BuildersTeaItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[builders_tea.json](../../../src/generated/resources/assets/create/models/item/builders_tea.json)。
- 当前 Bedrock：`createbedrock:builders_tea` / item：[builders_tea.json](../../../bedrock/behavior_pack/items/builders_tea.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)、[builders-tea.js](../../../bedrock/behavior_pack/scripts/materials/builders-tea.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[builders_tea.json](../../../src/generated/resources/data/create/recipe/filling/builders_tea.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cardboard"></a>
## 纸板（cardboard · 物品）

- 编号：`item:create:cardboard`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cardboard` → `createbedrock:cardboard`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cardboard.json](../../../src/generated/resources/assets/create/models/item/cardboard.json)。
- 当前 Bedrock：`createbedrock:cardboard` / item：[cardboard.json](../../../bedrock/behavior_pack/items/cardboard.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_from_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/cardboard_from_block.json)、[cardboard_from_bound_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/cardboard_from_bound_block.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-chocolate-bucket"></a>
## 巧克力桶（chocolate_bucket · 物品）

- 编号：`item:create:chocolate_bucket`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chocolate_bucket` → `createbedrock:chocolate_bucket`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：[chocolate_bucket.json](../../../src/generated/resources/assets/create/models/item/chocolate_bucket.json)。
- 当前 Bedrock：`createbedrock:chocolate_bucket` / item：[chocolate_bucket.json](../../../bedrock/behavior_pack/items/chocolate_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-registry.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-registry.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-chocolate-glazed-berries"></a>
## 巧克力包层浆果（chocolate_glazed_berries · 物品）

- 编号：`item:create:chocolate_glazed_berries`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chocolate_glazed_berries` → `createbedrock:chocolate_glazed_berries`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[chocolate_glazed_berries.json](../../../src/generated/resources/assets/create/models/item/chocolate_glazed_berries.json)。
- 当前 Bedrock：`createbedrock:chocolate_glazed_berries` / item：[chocolate_glazed_berries.json](../../../bedrock/behavior_pack/items/chocolate_glazed_berries.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[potato-projectile.js](../../../bedrock/behavior_pack/scripts/materials/potato-projectile.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[chocolate_glazed_berries.json](../../../src/generated/resources/data/create/recipe/filling/chocolate_glazed_berries.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-chromatic-compound"></a>
## 异彩化合物（chromatic_compound · 物品）

- 编号：`item:create:chromatic_compound`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:chromatic_compound` → `createbedrock:chromatic_compound`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ChromaticCompoundItem.java](../../../src/main/java/com/simibubi/create/content/legacy/ChromaticCompoundItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[chromatic_compound.json](../../../src/main/resources/assets/create/models/item/chromatic_compound.json)。
- 当前 Bedrock：`createbedrock:chromatic_compound` / item：[chromatic_compound.json](../../../bedrock/behavior_pack/items/chromatic_compound.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-cinder-flour"></a>
## 余烬面粉（cinder_flour · 物品）

- 编号：`item:create:cinder_flour`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cinder_flour` → `createbedrock:cinder_flour`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[cinder_flour.json](../../../src/generated/resources/assets/create/models/item/cinder_flour.json)。
- 当前 Bedrock：`createbedrock:cinder_flour` / item：[cinder_flour.json](../../../bedrock/behavior_pack/items/cinder_flour.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crushed_netherrack.json](../../../src/generated/resources/data/create/recipe/crushing/compat/exnihilosequentia/crushed_netherrack.json)、[netherrack.json](../../../src/generated/resources/data/create/recipe/crushing/netherrack.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-nugget"></a>
## 铜粒（copper_nugget · 物品）

- 编号：`item:create:copper_nugget`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_nugget` → `createbedrock:copper_nugget`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_nugget.json](../../../src/generated/resources/assets/create/models/item/copper_nugget.json)。
- 当前 Bedrock：`createbedrock:copper_nugget` / item：[copper_nugget.json](../../../bedrock/behavior_pack/items/copper_nugget.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_nugget.json](../../../src/generated/resources/data/create/recipe/crafting/materials/copper_nugget.json)、[tuff.json](../../../src/generated/resources/data/create/recipe/crushing/tuff.json)（共 6 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-copper-sheet"></a>
## 铜板（copper_sheet · 物品）

- 编号：`item:create:copper_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_sheet` → `createbedrock:copper_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[copper_sheet.json](../../../src/generated/resources/assets/create/models/item/copper_sheet.json)。
- 当前 Bedrock：`createbedrock:copper_sheet` / item：[copper_sheet.json](../../../bedrock/behavior_pack/items/copper_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_ingot.json](../../../src/generated/resources/data/create/recipe/pressing/copper_ingot.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crafter-slot-cover"></a>
## 合成槽盖板（crafter_slot_cover · 物品）

- 编号：`item:create:crafter_slot_cover`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crafter_slot_cover` → `createbedrock:crafter_slot_cover`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crafter_slot_cover.json](../../../src/generated/resources/assets/create/models/item/crafter_slot_cover.json)。
- 当前 Bedrock：`createbedrock:crafter_slot_cover` / item：[crafter_slot_cover.json](../../../bedrock/behavior_pack/items/crafter_slot_cover.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crafter_slot_cover.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/crafter_slot_cover.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-creative-blaze-cake"></a>
## 创造烈焰蛋糕（creative_blaze_cake · 物品）

- 编号：`item:create:creative_blaze_cake`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:creative_blaze_cake` → `createbedrock:creative_blaze_cake`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[creative_blaze_cake.json](../../../src/generated/resources/assets/create/models/item/creative_blaze_cake.json)。
- 当前 Bedrock：`createbedrock:creative_blaze_cake` / item：[creative_blaze_cake.json](../../../bedrock/behavior_pack/items/creative_blaze_cake.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-aluminum"></a>
## 粉碎粗铝（crushed_raw_aluminum · 物品）

- 编号：`item:create:crushed_raw_aluminum`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_aluminum` → `createbedrock:crushed_raw_aluminum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_aluminum.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_aluminum.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_aluminum` / item：[crushed_raw_aluminum.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_aluminum.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[aluminum_ore.json](../../../src/generated/resources/data/create/recipe/crushing/aluminum_ore.json)、[raw_aluminum.json](../../../src/generated/resources/data/create/recipe/crushing/raw_aluminum.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-copper"></a>
## 粉碎粗铜（crushed_raw_copper · 物品）

- 编号：`item:create:crushed_raw_copper`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_copper` → `createbedrock:crushed_raw_copper`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_copper.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_copper.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_copper` / item：[crushed_raw_copper.json](../../../bedrock/behavior_pack/items/crushed_raw_copper.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ore_copper_end.json](../../../src/generated/resources/data/create/recipe/crushing/compat/elementaryores/ore_copper_end.json)、[ore_copper_nether.json](../../../src/generated/resources/data/create/recipe/crushing/compat/elementaryores/ore_copper_nether.json)（共 8 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-gold"></a>
## 粉碎粗金（crushed_raw_gold · 物品）

- 编号：`item:create:crushed_raw_gold`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_gold` → `createbedrock:crushed_raw_gold`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_gold.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_gold.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_gold` / item：[crushed_raw_gold.json](../../../bedrock/behavior_pack/items/crushed_raw_gold.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[deepslate_gold_ore.json](../../../src/generated/resources/data/create/recipe/crushing/deepslate_gold_ore.json)、[gold_ore.json](../../../src/generated/resources/data/create/recipe/crushing/gold_ore.json)（共 7 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-iron"></a>
## 粉碎粗铁（crushed_raw_iron · 物品）

- 编号：`item:create:crushed_raw_iron`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_iron` → `createbedrock:crushed_raw_iron`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_iron.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_iron.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_iron` / item：[crushed_raw_iron.json](../../../bedrock/behavior_pack/items/crushed_raw_iron.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ore_iron_nether.json](../../../src/generated/resources/data/create/recipe/crushing/compat/elementaryores/ore_iron_nether.json)、[crimsite.json](../../../src/generated/resources/data/create/recipe/crushing/crimsite.json)（共 7 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-lead"></a>
## 粉碎粗铅（crushed_raw_lead · 物品）

- 编号：`item:create:crushed_raw_lead`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_lead` → `createbedrock:crushed_raw_lead`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_lead.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_lead.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_lead` / item：[crushed_raw_lead.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_lead.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[lead_ore.json](../../../src/generated/resources/data/create/recipe/crushing/lead_ore.json)、[raw_lead.json](../../../src/generated/resources/data/create/recipe/crushing/raw_lead.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crushed-raw-nickel"></a>
## 粉碎粗镍（crushed_raw_nickel · 物品）

- 编号：`item:create:crushed_raw_nickel`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_nickel` → `createbedrock:crushed_raw_nickel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_nickel.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_nickel.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_nickel` / item：[crushed_raw_nickel.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_nickel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[nickel_ore.json](../../../src/generated/resources/data/create/recipe/crushing/nickel_ore.json)、[raw_nickel.json](../../../src/generated/resources/data/create/recipe/crushing/raw_nickel.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
