# 蓝图与配置复制：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [剪贴板（clipboard · 方块）](#object-block-create-clipboard)
- [蓝图桌（schematic_table · 方块）](#object-block-create-schematic-table)
- [蓝图加农炮（schematicannon · 方块）](#object-block-create-schematicannon)
- [合成蓝图（crafting_blueprint · 物品）](#object-item-create-crafting-blueprint)
- [空白蓝图（empty_schematic · 物品）](#object-item-create-empty-schematic)
- [蓝图（schematic · 物品）](#object-item-create-schematic)
- [蓝图与笔（schematic_and_quill · 物品）](#object-item-create-schematic-and-quill)
- [对称之杖（wand_of_symmetry · 物品）](#object-item-create-wand-of-symmetry)

<a id="object-block-create-clipboard"></a>
## 剪贴板（clipboard · 方块）

- 编号：`block:create:clipboard`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:clipboard` → `createbedrock:clipboard`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[clipboard.json](../../../src/generated/resources/data/create/.wiki/block_info/clipboard.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[ClipboardBlock.java](../../../src/main/java/com/simibubi/create/content/equipment/clipboard/ClipboardBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block_empty.json](../../../src/main/resources/assets/create/models/block/clipboard/block_empty.json)、[block_written.json](../../../src/main/resources/assets/create/models/block/clipboard/block_written.json)、[clipboard.json](../../../src/generated/resources/assets/create/models/item/clipboard.json)。
- Java 状态：[clipboard.json](../../../src/generated/resources/assets/create/blockstates/clipboard.json)；48 个 variants / 0 个 multipart 条件项；face=ceiling/floor/wall，facing=east/north/south/west，waterlogged=false/true，written=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:clipboard` / block：[clipboard.json](../../../bedrock/behavior_pack/blocks/clipboard.json)；几何引用 `geometry.createbedrock.clipboard`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[creative-motor-value-board.js](../../../bedrock/behavior_pack/scripts/kinetics/creative-motor-value-board.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)、[clipboard-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/clipboard-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[clipboard.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/clipboard.json)、[clipboard_clear.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/clipboard_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-schematic-table"></a>
## 蓝图桌（schematic_table · 方块）

- 编号：`block:create:schematic_table`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematic_table` → `createbedrock:schematic_table`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[schematic_table.json](../../../src/generated/resources/data/create/.wiki/block_info/schematic_table.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SchematicTableBlock.java](../../../src/main/java/com/simibubi/create/content/schematics/table/SchematicTableBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[schematic_table.json](../../../src/main/resources/assets/create/models/block/schematic_table.json)、[schematic_table.json](../../../src/generated/resources/assets/create/models/item/schematic_table.json)。
- Java 状态：[schematic_table.json](../../../src/generated/resources/assets/create/blockstates/schematic_table.json)；4 个 variants / 0 个 multipart 条件项；facing=east/north/south/west。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:schematic_table` / block：[schematic_table.json](../../../bedrock/behavior_pack/blocks/schematic_table.json)；几何引用 `geometry.createbedrock.schematic_table`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schematic_table.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/schematic_table.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-schematicannon"></a>
## 蓝图加农炮（schematicannon · 方块）

- 编号：`block:create:schematicannon`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematicannon` → `createbedrock:schematicannon`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[schematicannon.json](../../../src/generated/resources/data/create/.wiki/block_info/schematicannon.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[SchematicannonBlock.java](../../../src/main/java/com/simibubi/create/content/schematics/cannon/SchematicannonBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[block.json](../../../src/main/resources/assets/create/models/block/schematicannon/block.json)、[schematicannon.json](../../../src/generated/resources/assets/create/models/item/schematicannon.json)、[item.json](../../../src/main/resources/assets/create/models/block/schematicannon/item.json)。
- Java 状态：[schematicannon.json](../../../src/generated/resources/assets/create/blockstates/schematicannon.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:schematicannon` / block：[schematicannon.json](../../../bedrock/behavior_pack/blocks/schematicannon.json)；几何引用 `geometry.createbedrock.schematicannon`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schematicannon.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/schematicannon.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-crafting-blueprint"></a>
## 合成蓝图（crafting_blueprint · 物品）

- 编号：`item:create:crafting_blueprint`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crafting_blueprint` → `createbedrock:crafting_blueprint`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[BlueprintItem.java](../../../src/main/java/com/simibubi/create/content/equipment/blueprint/BlueprintItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[crafting_blueprint.json](../../../src/generated/resources/assets/create/models/item/crafting_blueprint.json)。
- 当前 Bedrock：`createbedrock:crafting_blueprint` / item：[crafting_blueprint.json](../../../bedrock/behavior_pack/items/crafting_blueprint.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:crafting_blueprint` / entity：[crafting_blueprint.json](../../../bedrock/behavior_pack/entities/crafting_blueprint.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：此定义与源文件逐字段相同（不代表模型/行为等价）。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crafting_blueprint.json](../../../src/generated/resources/data/create/recipe/crafting/appliances/crafting_blueprint.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-empty-schematic"></a>
## 空白蓝图（empty_schematic · 物品）

- 编号：`item:create:empty_schematic`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:empty_schematic` → `createbedrock:empty_schematic`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)。
- Java 模型入口：[empty_schematic.json](../../../src/generated/resources/assets/create/models/item/empty_schematic.json)。
- 当前 Bedrock：`createbedrock:empty_schematic` / item：[empty_schematic.json](../../../bedrock/behavior_pack/items/empty_schematic.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[empty_schematic.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/empty_schematic.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-schematic"></a>
## 蓝图（schematic · 物品）

- 编号：`item:create:schematic`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematic` → `createbedrock:schematic`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SchematicItem.java](../../../src/main/java/com/simibubi/create/content/schematics/SchematicItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[schematic.json](../../../src/generated/resources/assets/create/models/item/schematic.json)。
- 当前 Bedrock：`createbedrock:schematic` / item：[schematic.json](../../../bedrock/behavior_pack/items/schematic.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-schematic-and-quill"></a>
## 蓝图与笔（schematic_and_quill · 物品）

- 编号：`item:create:schematic_and_quill`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:schematic_and_quill` → `createbedrock:schematic_and_quill`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SchematicAndQuillItem.java](../../../src/main/java/com/simibubi/create/content/schematics/SchematicAndQuillItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[schematic_and_quill.json](../../../src/generated/resources/assets/create/models/item/schematic_and_quill.json)。
- 当前 Bedrock：`createbedrock:schematic_and_quill` / item：[schematic_and_quill.json](../../../bedrock/behavior_pack/items/schematic_and_quill.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[schematic-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/schematic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[schematic_and_quill.json](../../../src/generated/resources/data/create/recipe/crafting/schematics/schematic_and_quill.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-item-create-wand-of-symmetry"></a>
## 对称之杖（wand_of_symmetry · 物品）

- 编号：`item:create:wand_of_symmetry`；阶段/优先级：G / P1；总账：JP-033。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:wand_of_symmetry` → `createbedrock:wand_of_symmetry`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllItems.java](../../../src/main/java/com/simibubi/create/AllItems.java)、[SymmetryWandItem.java](../../../src/main/java/com/simibubi/create/content/equipment/symmetryWand/SymmetryWandItem.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[wand_of_symmetry.json](../../../src/generated/resources/assets/create/models/item/wand_of_symmetry.json)、[item.json](../../../src/main/resources/assets/create/models/item/wand_of_symmetry/item.json)。
- 当前 Bedrock：`createbedrock:wand_of_symmetry` / item：[wand_of_symmetry.json](../../../bedrock/behavior_pack/items/wand_of_symmetry.json)；几何引用 未在此定义直接声明（不等于没有模型）；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[symmetry-runtime.js](../../../bedrock/behavior_pack/scripts/schematics/symmetry-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[wand_of_symmetry.json](../../../src/generated/resources/data/create/recipe/mechanical_crafting/wand_of_symmetry.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。
3. 行为：按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
