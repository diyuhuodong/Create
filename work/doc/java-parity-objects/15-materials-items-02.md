# 材料、食品与中间物品：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [粉碎粗锇（crushed_raw_osmium · 物品）](#object-item-create-crushed-raw-osmium)
- [粉碎粗铂（crushed_raw_platinum · 物品）](#object-item-create-crushed-raw-platinum)
- [粉碎粗汞（crushed_raw_quicksilver · 物品）](#object-item-create-crushed-raw-quicksilver)
- [粉碎粗银（crushed_raw_silver · 物品）](#object-item-create-crushed-raw-silver)
- [粉碎粗锡（crushed_raw_tin · 物品）](#object-item-create-crushed-raw-tin)
- [粉碎粗铀（crushed_raw_uranium · 物品）](#object-item-create-crushed-raw-uranium)
- [粉碎粗锌（crushed_raw_zinc · 物品）](#object-item-create-crushed-raw-zinc)
- [面团（dough · 物品）](#object-item-create-dough)
- [电子管（electron_tube · 物品）](#object-item-create-electron-tube)
- [空的烈焰人燃烧室（empty_blaze_burner · 物品）](#object-item-create-empty-blaze-burner)
- [经验颗粒（experience_nugget · 物品）](#object-item-create-experience-nugget)
- [金板（golden_sheet · 物品）](#object-item-create-golden-sheet)
- [蜂蜜桶（honey_bucket · 物品）](#object-item-create-honey-bucket)
- [蜜渍苹果（honeyed_apple · 物品）](#object-item-create-honeyed-apple)
- [精密构件（半成品）（incomplete_precision_mechanism · 物品）](#object-item-create-incomplete-precision-mechanism)
- [铁板（iron_sheet · 物品）](#object-item-create-iron-sheet)
- [磨制玫瑰石英（polished_rose_quartz · 物品）](#object-item-create-polished-rose-quartz)
- [黑曜石粉末（powdered_obsidian · 物品）](#object-item-create-powdered-obsidian)
- [精密构件（precision_mechanism · 物品）](#object-item-create-precision-mechanism)
- [扇叶（propeller · 物品）](#object-item-create-propeller)
- [纸浆（pulp · 物品）](#object-item-create-pulp)
- [粗锌（raw_zinc · 物品）](#object-item-create-raw-zinc)
- [光辉石（refined_radiance · 物品）](#object-item-create-refined-radiance)
- [玫瑰石英（rose_quartz · 物品）](#object-item-create-rose-quartz)

<a id="object-item-create-crushed-raw-osmium"></a>
## 粉碎粗锇（crushed_raw_osmium · 物品）

- 编号：`item:create:crushed_raw_osmium`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_osmium` → `createbedrock:crushed_raw_osmium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_osmium.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_osmium.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_osmium` / item：[crushed_raw_osmium.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_osmium.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[osmium_ore.json](../../../src/generated/resources/data/create/recipe/crushing/osmium_ore.json)、[raw_osmium.json](../../../src/generated/resources/data/create/recipe/crushing/raw_osmium.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-platinum"></a>
## 粉碎粗铂（crushed_raw_platinum · 物品）

- 编号：`item:create:crushed_raw_platinum`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_platinum` → `createbedrock:crushed_raw_platinum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_platinum.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_platinum.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_platinum` / item：[crushed_raw_platinum.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_platinum.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[platinum_ore.json](../../../src/generated/resources/data/create/recipe/crushing/platinum_ore.json)、[raw_platinum.json](../../../src/generated/resources/data/create/recipe/crushing/raw_platinum.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-quicksilver"></a>
## 粉碎粗汞（crushed_raw_quicksilver · 物品）

- 编号：`item:create:crushed_raw_quicksilver`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_quicksilver` → `createbedrock:crushed_raw_quicksilver`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_quicksilver.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_quicksilver.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_quicksilver` / item：[crushed_raw_quicksilver.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_quicksilver.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[quicksilver_ore.json](../../../src/generated/resources/data/create/recipe/crushing/quicksilver_ore.json)、[raw_quicksilver.json](../../../src/generated/resources/data/create/recipe/crushing/raw_quicksilver.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-silver"></a>
## 粉碎粗银（crushed_raw_silver · 物品）

- 编号：`item:create:crushed_raw_silver`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_silver` → `createbedrock:crushed_raw_silver`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_silver.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_silver.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_silver` / item：[crushed_raw_silver.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_silver.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[raw_silver.json](../../../src/generated/resources/data/create/recipe/crushing/raw_silver.json)、[raw_silver_block.json](../../../src/generated/resources/data/create/recipe/crushing/raw_silver_block.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-tin"></a>
## 粉碎粗锡（crushed_raw_tin · 物品）

- 编号：`item:create:crushed_raw_tin`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_tin` → `createbedrock:crushed_raw_tin`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_tin.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_tin.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_tin` / item：[crushed_raw_tin.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_tin.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[raw_tin.json](../../../src/generated/resources/data/create/recipe/crushing/raw_tin.json)、[raw_tin_block.json](../../../src/generated/resources/data/create/recipe/crushing/raw_tin_block.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-uranium"></a>
## 粉碎粗铀（crushed_raw_uranium · 物品）

- 编号：`item:create:crushed_raw_uranium`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_uranium` → `createbedrock:crushed_raw_uranium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_uranium.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_uranium.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_uranium` / item：[crushed_raw_uranium.json](../../../bedrock/behavior_pack/items/generated/p7_1/crushed_raw_uranium.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[raw_uranium.json](../../../src/generated/resources/data/create/recipe/crushing/raw_uranium.json)、[raw_uranium_block.json](../../../src/generated/resources/data/create/recipe/crushing/raw_uranium_block.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-crushed-raw-zinc"></a>
## 粉碎粗锌（crushed_raw_zinc · 物品）

- 编号：`item:create:crushed_raw_zinc`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crushed_raw_zinc` → `createbedrock:crushed_raw_zinc`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[crushed_raw_zinc.json](../../../src/generated/resources/assets/create/models/item/crushed_raw_zinc.json)。
- 当前 Bedrock：`createbedrock:crushed_raw_zinc` / item：[crushed_raw_zinc.json](../../../bedrock/behavior_pack/items/crushed_raw_zinc.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[asurine.json](../../../src/generated/resources/data/create/recipe/crushing/asurine.json)、[asurine_recycling.json](../../../src/generated/resources/data/create/recipe/crushing/asurine_recycling.json)（共 6 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-dough"></a>
## 面团（dough · 物品）

- 编号：`item:create:dough`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:dough` → `createbedrock:dough`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[dough.json](../../../src/generated/resources/assets/create/models/item/dough.json)。
- 当前 Bedrock：`createbedrock:dough` / item：[dough.json](../../../bedrock/behavior_pack/items/generated/p7_1/dough.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[dough.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/dough.json)、[dough_by_mixing.json](../../../src/generated/resources/data/create/recipe/mixing/dough_by_mixing.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-electron-tube"></a>
## 电子管（electron_tube · 物品）

- 编号：`item:create:electron_tube`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:electron_tube` → `createbedrock:electron_tube`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[electron_tube.json](../../../src/generated/resources/assets/create/models/item/electron_tube.json)。
- 当前 Bedrock：`createbedrock:electron_tube` / item：[electron_tube.json](../../../bedrock/behavior_pack/items/electron_tube.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[electron_tube.json](../../../src/generated/resources/data/create/recipe/crafting/materials/electron_tube.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-empty-blaze-burner"></a>
## 空的烈焰人燃烧室（empty_blaze_burner · 物品）

- 编号：`item:create:empty_blaze_burner`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:empty_blaze_burner` → `createbedrock:empty_blaze_burner`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[empty_blaze_burner.json](../../../src/generated/resources/assets/create/models/item/empty_blaze_burner.json)、[block.json](../../../src/main/resources/assets/create/models/block/blaze_burner/block.json)。
- 当前 Bedrock：`createbedrock:empty_blaze_burner` / item：[empty_blaze_burner.json](../../../bedrock/behavior_pack/items/empty_blaze_burner.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[blaze-burner.js](../../../bedrock/behavior_pack/scripts/materials/blaze-burner.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[empty_blaze_burner.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/empty_blaze_burner.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-experience-nugget"></a>
## 经验颗粒（experience_nugget · 物品）

- 编号：`item:create:experience_nugget`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:experience_nugget` → `createbedrock:experience_nugget`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ExperienceNuggetItem.java](../../../src/main/java/com/simibubi/create/content/materials/ExperienceNuggetItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[experience_nugget.json](../../../src/generated/resources/assets/create/models/item/experience_nugget.json)。
- 当前 Bedrock：`createbedrock:experience_nugget` / item：[experience_nugget.json](../../../bedrock/behavior_pack/items/experience_nugget.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[experience-nugget.js](../../../bedrock/behavior_pack/scripts/materials/experience-nugget.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[experience_nugget_from_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/experience_nugget_from_block.json)、[aluminum_ore.json](../../../src/generated/resources/data/create/recipe/crushing/aluminum_ore.json)（共 161 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-golden-sheet"></a>
## 金板（golden_sheet · 物品）

- 编号：`item:create:golden_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:golden_sheet` → `createbedrock:golden_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[golden_sheet.json](../../../src/generated/resources/assets/create/models/item/golden_sheet.json)。
- 当前 Bedrock：`createbedrock:golden_sheet` / item：[golden_sheet.json](../../../bedrock/behavior_pack/items/golden_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sequenced-assembly-tags.js](../../../bedrock/behavior_pack/scripts/processing/sequenced-assembly-tags.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[gold_ingot.json](../../../src/generated/resources/data/create/recipe/pressing/gold_ingot.json)、[precision_mechanism.json](../../../src/generated/resources/data/create/recipe/sequenced_assembly/precision_mechanism.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-honey-bucket"></a>
## 蜂蜜桶（honey_bucket · 物品）

- 编号：`item:create:honey_bucket`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:honey_bucket` → `createbedrock:honey_bucket`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllFluids.java](../../../src/main/java/com/simibubi/create/AllFluids.java)。
- Java 模型入口：[honey_bucket.json](../../../src/generated/resources/assets/create/models/item/honey_bucket.json)。
- 当前 Bedrock：`createbedrock:honey_bucket` / item：[honey_bucket.json](../../../bedrock/behavior_pack/items/honey_bucket.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-item-create-honeyed-apple"></a>
## 蜜渍苹果（honeyed_apple · 物品）

- 编号：`item:create:honeyed_apple`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:honeyed_apple` → `createbedrock:honeyed_apple`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[honeyed_apple.json](../../../src/generated/resources/assets/create/models/item/honeyed_apple.json)。
- 当前 Bedrock：`createbedrock:honeyed_apple` / item：[honeyed_apple.json](../../../bedrock/behavior_pack/items/honeyed_apple.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[potato-projectile.js](../../../bedrock/behavior_pack/scripts/materials/potato-projectile.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[honeyed_apple.json](../../../src/generated/resources/data/create/recipe/filling/honeyed_apple.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-incomplete-precision-mechanism"></a>
## 精密构件（半成品）（incomplete_precision_mechanism · 物品）

- 编号：`item:create:incomplete_precision_mechanism`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:incomplete_precision_mechanism` → `createbedrock:incomplete_precision_mechanism`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[incomplete_precision_mechanism.json](../../../src/generated/resources/assets/create/models/item/incomplete_precision_mechanism.json)。
- 当前 Bedrock：`createbedrock:incomplete_precision_mechanism` / item：[incomplete_precision_mechanism.json](../../../bedrock/behavior_pack/items/incomplete_precision_mechanism.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。
3. 行为：对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 中间物品专项：对照进度/剩余循环等元数据及有效后继配方，保存重进后不能变成普通材料。

**验收与依赖**

- 对象专项：创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-iron-sheet"></a>
## 铁板（iron_sheet · 物品）

- 编号：`item:create:iron_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:iron_sheet` → `createbedrock:iron_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[iron_sheet.json](../../../src/generated/resources/assets/create/models/item/iron_sheet.json)。
- 当前 Bedrock：`createbedrock:iron_sheet` / item：[iron_sheet.json](../../../bedrock/behavior_pack/items/iron_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[iron_ingot.json](../../../src/generated/resources/data/create/recipe/pressing/iron_ingot.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-polished-rose-quartz"></a>
## 磨制玫瑰石英（polished_rose_quartz · 物品）

- 编号：`item:create:polished_rose_quartz`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_rose_quartz` → `createbedrock:polished_rose_quartz`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[polished_rose_quartz.json](../../../src/generated/resources/assets/create/models/item/polished_rose_quartz.json)。
- 当前 Bedrock：`createbedrock:polished_rose_quartz` / item：[polished_rose_quartz.json](../../../bedrock/behavior_pack/items/polished_rose_quartz.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sandpaper.js](../../../bedrock/behavior_pack/scripts/materials/sandpaper.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rose_quartz.json](../../../src/generated/resources/data/create/recipe/sandpaper_polishing/rose_quartz.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-powdered-obsidian"></a>
## 黑曜石粉末（powdered_obsidian · 物品）

- 编号：`item:create:powdered_obsidian`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:powdered_obsidian` → `createbedrock:powdered_obsidian`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[powdered_obsidian.json](../../../src/generated/resources/assets/create/models/item/powdered_obsidian.json)。
- 当前 Bedrock：`createbedrock:powdered_obsidian` / item：[powdered_obsidian.json](../../../bedrock/behavior_pack/items/powdered_obsidian.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sequenced-assembly-tags.js](../../../bedrock/behavior_pack/scripts/processing/sequenced-assembly-tags.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[obsidian.json](../../../src/generated/resources/data/create/recipe/crushing/obsidian.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-precision-mechanism"></a>
## 精密构件（precision_mechanism · 物品）

- 编号：`item:create:precision_mechanism`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:precision_mechanism` → `createbedrock:precision_mechanism`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[precision_mechanism.json](../../../src/generated/resources/assets/create/models/item/precision_mechanism.json)。
- 当前 Bedrock：`createbedrock:precision_mechanism` / item：[precision_mechanism.json](../../../bedrock/behavior_pack/items/precision_mechanism.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[precision_mechanism.json](../../../src/generated/resources/data/create/recipe/sequenced_assembly/precision_mechanism.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-propeller"></a>
## 扇叶（propeller · 物品）

- 编号：`item:create:propeller`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:propeller` → `createbedrock:propeller`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[propeller.json](../../../src/generated/resources/assets/create/models/item/propeller.json)。
- 当前 Bedrock：`createbedrock:propeller` / item：[propeller.json](../../../bedrock/behavior_pack/items/propeller.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[propeller.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/propeller.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-pulp"></a>
## 纸浆（pulp · 物品）

- 编号：`item:create:pulp`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:pulp` → `createbedrock:pulp`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[pulp.json](../../../src/generated/resources/assets/create/models/item/pulp.json)。
- 当前 Bedrock：`createbedrock:pulp` / item：[pulp.json](../../../bedrock/behavior_pack/items/generated/p7_1/pulp.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cardboard_pulp.json](../../../src/generated/resources/data/create/recipe/mixing/cardboard_pulp.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-raw-zinc"></a>
## 粗锌（raw_zinc · 物品）

- 编号：`item:create:raw_zinc`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:raw_zinc` → `createbedrock:raw_zinc`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[raw_zinc.json](../../../src/generated/resources/assets/create/models/item/raw_zinc.json)。
- 当前 Bedrock：`createbedrock:raw_zinc` / item：[raw_zinc.json](../../../bedrock/behavior_pack/items/raw_zinc.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[raw_zinc.json](../../../src/generated/resources/data/create/recipe/crafting/materials/raw_zinc.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-refined-radiance"></a>
## 光辉石（refined_radiance · 物品）

- 编号：`item:create:refined_radiance`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:refined_radiance` → `createbedrock:refined_radiance`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[RefinedRadianceItem.java](../../../src/main/java/com/simibubi/create/content/legacy/RefinedRadianceItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[refined_radiance.json](../../../src/generated/resources/assets/create/models/item/refined_radiance.json)。
- 当前 Bedrock：`createbedrock:refined_radiance` / item：[refined_radiance.json](../../../bedrock/behavior_pack/items/refined_radiance.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[legacy-materials-runtime.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials-runtime.js)、[legacy-materials.js](../../../bedrock/behavior_pack/scripts/materials/legacy-materials.js)。链接或同名字符串不证明动作已接通。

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

<a id="object-item-create-rose-quartz"></a>
## 玫瑰石英（rose_quartz · 物品）

- 编号：`item:create:rose_quartz`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rose_quartz` → `createbedrock:rose_quartz`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[rose_quartz.json](../../../src/generated/resources/assets/create/models/item/rose_quartz.json)。
- 当前 Bedrock：`createbedrock:rose_quartz` / item：[rose_quartz.json](../../../bedrock/behavior_pack/items/rose_quartz.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[sandpaper.js](../../../bedrock/behavior_pack/scripts/materials/sandpaper.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rose_quartz.json](../../../src/generated/resources/data/create/recipe/crafting/materials/rose_quartz.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
