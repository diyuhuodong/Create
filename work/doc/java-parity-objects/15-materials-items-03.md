# 材料、食品与中间物品：逐对象改造方案 3

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [暗影钢（shadow_steel · 物品）](#object-item-create-shadow-steel)
- [坚固板（sturdy_sheet · 物品）](#object-item-create-sturdy-sheet)
- [甜甜卷（sweet_roll · 物品）](#object-item-create-sweet-roll)
- [发信线圈（transmitter · 物品）](#object-item-create-transmitter)
- [未加工的黑曜石板（unprocessed_obsidian_sheet · 物品）](#object-item-create-unprocessed-obsidian-sheet)
- [小麦面粉（wheat_flour · 物品）](#object-item-create-wheat-flour)
- [搅拌器（whisk · 物品）](#object-item-create-whisk)
- [锌锭（zinc_ingot · 物品）](#object-item-create-zinc-ingot)
- [锌粒（zinc_nugget · 物品）](#object-item-create-zinc-nugget)

<a id="object-item-create-shadow-steel"></a>
## 暗影钢（shadow_steel · 物品）

- 编号：`item:create:shadow_steel`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:shadow_steel` → `createbedrock:shadow_steel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[ShadowSteelItem.java](../../../src/main/java/com/simibubi/create/content/legacy/ShadowSteelItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[shadow_steel.json](../../../src/generated/resources/assets/create/models/item/shadow_steel.json)。
- 当前 Bedrock：`createbedrock:shadow_steel` / item：[shadow_steel.json](../../../bedrock/behavior_pack/items/shadow_steel.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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

<a id="object-item-create-sturdy-sheet"></a>
## 坚固板（sturdy_sheet · 物品）

- 编号：`item:create:sturdy_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sturdy_sheet` → `createbedrock:sturdy_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[sturdy_sheet.json](../../../src/generated/resources/assets/create/models/item/sturdy_sheet.json)。
- 当前 Bedrock：`createbedrock:sturdy_sheet` / item：[sturdy_sheet.json](../../../bedrock/behavior_pack/items/sturdy_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sturdy_sheet.json](../../../src/generated/resources/data/create/recipe/sequenced_assembly/sturdy_sheet.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-sweet-roll"></a>
## 甜甜卷（sweet_roll · 物品）

- 编号：`item:create:sweet_roll`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sweet_roll` → `createbedrock:sweet_roll`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[sweet_roll.json](../../../src/generated/resources/assets/create/models/item/sweet_roll.json)。
- 当前 Bedrock：`createbedrock:sweet_roll` / item：[sweet_roll.json](../../../bedrock/behavior_pack/items/sweet_roll.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sweet_roll.json](../../../src/generated/resources/data/create/recipe/filling/sweet_roll.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-transmitter"></a>
## 发信线圈（transmitter · 物品）

- 编号：`item:create:transmitter`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:transmitter` → `createbedrock:transmitter`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[transmitter.json](../../../src/generated/resources/assets/create/models/item/transmitter.json)。
- 当前 Bedrock：`createbedrock:transmitter` / item：[transmitter.json](../../../bedrock/behavior_pack/items/transmitter.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[transmitter.json](../../../src/generated/resources/data/create/recipe/crafting/materials/transmitter.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-unprocessed-obsidian-sheet"></a>
## 未加工的黑曜石板（unprocessed_obsidian_sheet · 物品）

- 编号：`item:create:unprocessed_obsidian_sheet`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:unprocessed_obsidian_sheet` → `createbedrock:unprocessed_obsidian_sheet`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[unprocessed_obsidian_sheet.json](../../../src/generated/resources/assets/create/models/item/unprocessed_obsidian_sheet.json)。
- 当前 Bedrock：`createbedrock:unprocessed_obsidian_sheet` / item：[unprocessed_obsidian_sheet.json](../../../bedrock/behavior_pack/items/unprocessed_obsidian_sheet.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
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

<a id="object-item-create-wheat-flour"></a>
## 小麦面粉（wheat_flour · 物品）

- 编号：`item:create:wheat_flour`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:wheat_flour` → `createbedrock:wheat_flour`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[wheat_flour.json](../../../src/generated/resources/assets/create/models/item/wheat_flour.json)。
- 当前 Bedrock：`createbedrock:wheat_flour` / item：[wheat_flour.json](../../../bedrock/behavior_pack/items/wheat_flour.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[basin-item-tags.js](../../../bedrock/behavior_pack/scripts/processing/basin-item-tags.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[barley.json](../../../src/generated/resources/data/create/recipe/crushing/compat/simplefarming/barley.json)、[oat.json](../../../src/generated/resources/data/create/recipe/crushing/compat/simplefarming/oat.json)（共 5 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-whisk"></a>
## 搅拌器（whisk · 物品）

- 编号：`item:create:whisk`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:whisk` → `createbedrock:whisk`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[whisk.json](../../../src/generated/resources/assets/create/models/item/whisk.json)。
- 当前 Bedrock：`createbedrock:whisk` / item：[whisk.json](../../../bedrock/behavior_pack/items/whisk.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[whisk.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/whisk.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-zinc-ingot"></a>
## 锌锭（zinc_ingot · 物品）

- 编号：`item:create:zinc_ingot`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:zinc_ingot` → `createbedrock:zinc_ingot`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[zinc_ingot.json](../../../src/generated/resources/assets/create/models/item/zinc_ingot.json)。
- 当前 Bedrock：`createbedrock:zinc_ingot` / item：[zinc_ingot.json](../../../bedrock/behavior_pack/items/zinc_ingot.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[basin-item-tags.js](../../../bedrock/behavior_pack/scripts/processing/basin-item-tags.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[zinc_ingot_from_crushed.json](../../../src/generated/resources/data/create/recipe/blasting/zinc_ingot_from_crushed.json)、[zinc_ingot_from_ore.json](../../../src/generated/resources/data/create/recipe/blasting/zinc_ingot_from_ore.json)（共 8 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-item-create-zinc-nugget"></a>
## 锌粒（zinc_nugget · 物品）

- 编号：`item:create:zinc_nugget`；阶段/优先级：G / P2；总账：JP-035、JP-036。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:zinc_nugget` → `createbedrock:zinc_nugget`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[zinc_nugget.json](../../../src/generated/resources/assets/create/models/item/zinc_nugget.json)。
- 当前 Bedrock：`createbedrock:zinc_nugget` / item：[zinc_nugget.json](../../../bedrock/behavior_pack/items/zinc_nugget.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[basin-item-tags.js](../../../bedrock/behavior_pack/scripts/processing/basin-item-tags.js)、[sequenced-assembly-tags.js](../../../bedrock/behavior_pack/scripts/processing/sequenced-assembly-tags.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[zinc_nugget_from_decompacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/zinc_nugget_from_decompacting.json)、[asurine.json](../../../src/generated/resources/data/create/recipe/crushing/asurine.json)（共 6 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
