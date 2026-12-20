# 石材与建筑形状：逐对象改造方案 7

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [磨制切制安山岩墙（polished_cut_andesite_wall · 方块）](#object-block-create-polished-cut-andesite-wall)
- [磨制切制皓蓝石（polished_cut_asurine · 方块）](#object-block-create-polished-cut-asurine)
- [磨制切制皓蓝石台阶（polished_cut_asurine_slab · 方块）](#object-block-create-polished-cut-asurine-slab)
- [磨制切制皓蓝石楼梯（polished_cut_asurine_stairs · 方块）](#object-block-create-polished-cut-asurine-stairs)
- [磨制切制皓蓝石墙（polished_cut_asurine_wall · 方块）](#object-block-create-polished-cut-asurine-wall)
- [磨制切制方解石（polished_cut_calcite · 方块）](#object-block-create-polished-cut-calcite)
- [磨制切制方解石台阶（polished_cut_calcite_slab · 方块）](#object-block-create-polished-cut-calcite-slab)
- [磨制切制方解石楼梯（polished_cut_calcite_stairs · 方块）](#object-block-create-polished-cut-calcite-stairs)
- [磨制切制方解石墙（polished_cut_calcite_wall · 方块）](#object-block-create-polished-cut-calcite-wall)
- [磨制切制绯红岩（polished_cut_crimsite · 方块）](#object-block-create-polished-cut-crimsite)
- [磨制切制绯红岩台阶（polished_cut_crimsite_slab · 方块）](#object-block-create-polished-cut-crimsite-slab)
- [磨制切制绯红岩楼梯（polished_cut_crimsite_stairs · 方块）](#object-block-create-polished-cut-crimsite-stairs)
- [磨制切制绯红岩墙（polished_cut_crimsite_wall · 方块）](#object-block-create-polished-cut-crimsite-wall)
- [磨制切制深板岩（polished_cut_deepslate · 方块）](#object-block-create-polished-cut-deepslate)
- [磨制切制深板岩台阶（polished_cut_deepslate_slab · 方块）](#object-block-create-polished-cut-deepslate-slab)
- [磨制切制深板岩楼梯（polished_cut_deepslate_stairs · 方块）](#object-block-create-polished-cut-deepslate-stairs)
- [磨制切制深板岩墙（polished_cut_deepslate_wall · 方块）](#object-block-create-polished-cut-deepslate-wall)
- [磨制切制闪长岩（polished_cut_diorite · 方块）](#object-block-create-polished-cut-diorite)
- [磨制切制闪长岩台阶（polished_cut_diorite_slab · 方块）](#object-block-create-polished-cut-diorite-slab)
- [磨制切制闪长岩楼梯（polished_cut_diorite_stairs · 方块）](#object-block-create-polished-cut-diorite-stairs)
- [磨制切制闪长岩墙（polished_cut_diorite_wall · 方块）](#object-block-create-polished-cut-diorite-wall)
- [磨制切制滴水石块（polished_cut_dripstone · 方块）](#object-block-create-polished-cut-dripstone)
- [磨制切制滴水石台阶（polished_cut_dripstone_slab · 方块）](#object-block-create-polished-cut-dripstone-slab)
- [磨制切制滴水石楼梯（polished_cut_dripstone_stairs · 方块）](#object-block-create-polished-cut-dripstone-stairs)

<a id="object-block-create-polished-cut-andesite-wall"></a>
## 磨制切制安山岩墙（polished_cut_andesite_wall · 方块）

- 编号：`block:create:polished_cut_andesite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_andesite_wall` → `createbedrock:polished_cut_andesite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_andesite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_andesite_wall.json)。
- Java 模型入口：[polished_cut_andesite_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_wall_post.json)、[polished_cut_andesite_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_wall_side.json)、[polished_cut_andesite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_wall_side_tall.json)、[polished_cut_andesite_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_andesite_wall.json)。
- Java 状态：[polished_cut_andesite_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_andesite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_andesite_wall` / block：[polished_cut_andesite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_andesite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_andesite_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_wall.json)、[polished_cut_andesite_wall_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_wall_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-asurine"></a>
## 磨制切制皓蓝石（polished_cut_asurine · 方块）

- 编号：`block:create:polished_cut_asurine`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_asurine` → `createbedrock:polished_cut_asurine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_asurine.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_asurine.json)。
- Java 模型入口：[polished_cut_asurine.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine.json)、[polished_cut_asurine.json](../../../src/generated/resources/assets/create/models/item/polished_cut_asurine.json)。
- Java 状态：[polished_cut_asurine.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_asurine.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_asurine` / block：[polished_cut_asurine.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_asurine.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_asurine_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_from_stone_types_asurine_stonecutting.json)、[polished_cut_asurine_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-asurine-slab"></a>
## 磨制切制皓蓝石台阶（polished_cut_asurine_slab · 方块）

- 编号：`block:create:polished_cut_asurine_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_asurine_slab` → `createbedrock:polished_cut_asurine_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_asurine_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_asurine_slab.json)。
- Java 模型入口：[polished_cut_asurine_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_slab.json)、[polished_cut_asurine_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_slab_double.json)、[polished_cut_asurine_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_slab_top.json)、[polished_cut_asurine_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_asurine_slab.json)。
- Java 状态：[polished_cut_asurine_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_asurine_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_asurine_slab` / block：[polished_cut_asurine_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_asurine_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_asurine_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_slab.json)、[polished_cut_asurine_slab_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_slab_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-asurine-stairs"></a>
## 磨制切制皓蓝石楼梯（polished_cut_asurine_stairs · 方块）

- 编号：`block:create:polished_cut_asurine_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_asurine_stairs` → `createbedrock:polished_cut_asurine_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_asurine_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_asurine_stairs.json)。
- Java 模型入口：[polished_cut_asurine_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_stairs_inner.json)、[polished_cut_asurine_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_stairs_outer.json)、[polished_cut_asurine_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_stairs.json)、[polished_cut_asurine_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_asurine_stairs.json)。
- Java 状态：[polished_cut_asurine_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_asurine_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_asurine_stairs` / block：[polished_cut_asurine_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_asurine_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_asurine_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_stairs.json)、[polished_cut_asurine_stairs_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_stairs_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-asurine-wall"></a>
## 磨制切制皓蓝石墙（polished_cut_asurine_wall · 方块）

- 编号：`block:create:polished_cut_asurine_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_asurine_wall` → `createbedrock:polished_cut_asurine_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_asurine_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_asurine_wall.json)。
- Java 模型入口：[polished_cut_asurine_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_wall_post.json)、[polished_cut_asurine_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_wall_side.json)、[polished_cut_asurine_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_asurine_wall_side_tall.json)、[polished_cut_asurine_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_asurine_wall.json)。
- Java 状态：[polished_cut_asurine_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_asurine_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_asurine_wall` / block：[polished_cut_asurine_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_asurine_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_asurine_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_wall.json)、[polished_cut_asurine_wall_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_asurine_wall_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-calcite"></a>
## 磨制切制方解石（polished_cut_calcite · 方块）

- 编号：`block:create:polished_cut_calcite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_calcite` → `createbedrock:polished_cut_calcite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_calcite.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_calcite.json)。
- Java 模型入口：[polished_cut_calcite.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite.json)、[polished_cut_calcite.json](../../../src/generated/resources/assets/create/models/item/polished_cut_calcite.json)。
- Java 状态：[polished_cut_calcite.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_calcite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_calcite` / block：[polished_cut_calcite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_calcite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_calcite_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_from_stone_types_calcite_stonecutting.json)、[polished_cut_calcite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-calcite-slab"></a>
## 磨制切制方解石台阶（polished_cut_calcite_slab · 方块）

- 编号：`block:create:polished_cut_calcite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_calcite_slab` → `createbedrock:polished_cut_calcite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_calcite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_calcite_slab.json)。
- Java 模型入口：[polished_cut_calcite_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_slab.json)、[polished_cut_calcite_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_slab_double.json)、[polished_cut_calcite_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_slab_top.json)、[polished_cut_calcite_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_calcite_slab.json)。
- Java 状态：[polished_cut_calcite_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_calcite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_calcite_slab` / block：[polished_cut_calcite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_calcite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_calcite_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_slab.json)、[polished_cut_calcite_slab_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_slab_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-calcite-stairs"></a>
## 磨制切制方解石楼梯（polished_cut_calcite_stairs · 方块）

- 编号：`block:create:polished_cut_calcite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_calcite_stairs` → `createbedrock:polished_cut_calcite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_calcite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_calcite_stairs.json)。
- Java 模型入口：[polished_cut_calcite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_stairs_inner.json)、[polished_cut_calcite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_stairs_outer.json)、[polished_cut_calcite_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_stairs.json)、[polished_cut_calcite_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_calcite_stairs.json)。
- Java 状态：[polished_cut_calcite_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_calcite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_calcite_stairs` / block：[polished_cut_calcite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_calcite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_calcite_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_stairs.json)、[polished_cut_calcite_stairs_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_stairs_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-calcite-wall"></a>
## 磨制切制方解石墙（polished_cut_calcite_wall · 方块）

- 编号：`block:create:polished_cut_calcite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_calcite_wall` → `createbedrock:polished_cut_calcite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_calcite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_calcite_wall.json)。
- Java 模型入口：[polished_cut_calcite_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_wall_post.json)、[polished_cut_calcite_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_wall_side.json)、[polished_cut_calcite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_calcite_wall_side_tall.json)、[polished_cut_calcite_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_calcite_wall.json)。
- Java 状态：[polished_cut_calcite_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_calcite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_calcite_wall` / block：[polished_cut_calcite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_calcite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_calcite_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_wall.json)、[polished_cut_calcite_wall_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_calcite_wall_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-crimsite"></a>
## 磨制切制绯红岩（polished_cut_crimsite · 方块）

- 编号：`block:create:polished_cut_crimsite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_crimsite` → `createbedrock:polished_cut_crimsite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_crimsite.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_crimsite.json)。
- Java 模型入口：[polished_cut_crimsite.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite.json)、[polished_cut_crimsite.json](../../../src/generated/resources/assets/create/models/item/polished_cut_crimsite.json)。
- Java 状态：[polished_cut_crimsite.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_crimsite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_crimsite` / block：[polished_cut_crimsite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_crimsite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_crimsite_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_from_stone_types_crimsite_stonecutting.json)、[polished_cut_crimsite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-crimsite-slab"></a>
## 磨制切制绯红岩台阶（polished_cut_crimsite_slab · 方块）

- 编号：`block:create:polished_cut_crimsite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_crimsite_slab` → `createbedrock:polished_cut_crimsite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_crimsite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_crimsite_slab.json)。
- Java 模型入口：[polished_cut_crimsite_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_slab.json)、[polished_cut_crimsite_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_slab_double.json)、[polished_cut_crimsite_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_slab_top.json)、[polished_cut_crimsite_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_crimsite_slab.json)。
- Java 状态：[polished_cut_crimsite_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_crimsite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_crimsite_slab` / block：[polished_cut_crimsite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_crimsite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_crimsite_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_slab.json)、[polished_cut_crimsite_slab_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_slab_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-crimsite-stairs"></a>
## 磨制切制绯红岩楼梯（polished_cut_crimsite_stairs · 方块）

- 编号：`block:create:polished_cut_crimsite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_crimsite_stairs` → `createbedrock:polished_cut_crimsite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_crimsite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_crimsite_stairs.json)。
- Java 模型入口：[polished_cut_crimsite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_stairs_inner.json)、[polished_cut_crimsite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_stairs_outer.json)、[polished_cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_stairs.json)、[polished_cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_crimsite_stairs.json)。
- Java 状态：[polished_cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_crimsite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_crimsite_stairs` / block：[polished_cut_crimsite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_crimsite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_crimsite_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_stairs.json)、[polished_cut_crimsite_stairs_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_stairs_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-crimsite-wall"></a>
## 磨制切制绯红岩墙（polished_cut_crimsite_wall · 方块）

- 编号：`block:create:polished_cut_crimsite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_crimsite_wall` → `createbedrock:polished_cut_crimsite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_crimsite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_crimsite_wall.json)。
- Java 模型入口：[polished_cut_crimsite_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_wall_post.json)、[polished_cut_crimsite_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_wall_side.json)、[polished_cut_crimsite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_crimsite_wall_side_tall.json)、[polished_cut_crimsite_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_crimsite_wall.json)。
- Java 状态：[polished_cut_crimsite_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_crimsite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_crimsite_wall` / block：[polished_cut_crimsite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_crimsite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_crimsite_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_wall.json)、[polished_cut_crimsite_wall_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_crimsite_wall_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-deepslate"></a>
## 磨制切制深板岩（polished_cut_deepslate · 方块）

- 编号：`block:create:polished_cut_deepslate`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_deepslate` → `createbedrock:polished_cut_deepslate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_deepslate.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_deepslate.json)。
- Java 模型入口：[polished_cut_deepslate.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate.json)、[polished_cut_deepslate.json](../../../src/generated/resources/assets/create/models/item/polished_cut_deepslate.json)。
- Java 状态：[polished_cut_deepslate.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_deepslate.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_deepslate` / block：[polished_cut_deepslate.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_deepslate.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_deepslate_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_from_stone_types_deepslate_stonecutting.json)、[polished_cut_deepslate_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-deepslate-slab"></a>
## 磨制切制深板岩台阶（polished_cut_deepslate_slab · 方块）

- 编号：`block:create:polished_cut_deepslate_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_deepslate_slab` → `createbedrock:polished_cut_deepslate_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_deepslate_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_deepslate_slab.json)。
- Java 模型入口：[polished_cut_deepslate_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_slab.json)、[polished_cut_deepslate_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_slab_double.json)、[polished_cut_deepslate_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_slab_top.json)、[polished_cut_deepslate_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_deepslate_slab.json)。
- Java 状态：[polished_cut_deepslate_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_deepslate_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_deepslate_slab` / block：[polished_cut_deepslate_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_deepslate_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_deepslate_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_slab.json)、[polished_cut_deepslate_slab_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_slab_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-deepslate-stairs"></a>
## 磨制切制深板岩楼梯（polished_cut_deepslate_stairs · 方块）

- 编号：`block:create:polished_cut_deepslate_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_deepslate_stairs` → `createbedrock:polished_cut_deepslate_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_deepslate_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_deepslate_stairs.json)。
- Java 模型入口：[polished_cut_deepslate_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_stairs_inner.json)、[polished_cut_deepslate_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_stairs_outer.json)、[polished_cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_stairs.json)、[polished_cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_deepslate_stairs.json)。
- Java 状态：[polished_cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_deepslate_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_deepslate_stairs` / block：[polished_cut_deepslate_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_deepslate_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_deepslate_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_stairs.json)、[polished_cut_deepslate_stairs_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_stairs_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-deepslate-wall"></a>
## 磨制切制深板岩墙（polished_cut_deepslate_wall · 方块）

- 编号：`block:create:polished_cut_deepslate_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_deepslate_wall` → `createbedrock:polished_cut_deepslate_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_deepslate_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_deepslate_wall.json)。
- Java 模型入口：[polished_cut_deepslate_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_wall_post.json)、[polished_cut_deepslate_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_wall_side.json)、[polished_cut_deepslate_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_deepslate_wall_side_tall.json)、[polished_cut_deepslate_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_deepslate_wall.json)。
- Java 状态：[polished_cut_deepslate_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_deepslate_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_deepslate_wall` / block：[polished_cut_deepslate_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_deepslate_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_deepslate_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_wall.json)、[polished_cut_deepslate_wall_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_deepslate_wall_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-diorite"></a>
## 磨制切制闪长岩（polished_cut_diorite · 方块）

- 编号：`block:create:polished_cut_diorite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_diorite` → `createbedrock:polished_cut_diorite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_diorite.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_diorite.json)。
- Java 模型入口：[polished_cut_diorite.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite.json)、[polished_cut_diorite.json](../../../src/generated/resources/assets/create/models/item/polished_cut_diorite.json)。
- Java 状态：[polished_cut_diorite.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_diorite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_diorite` / block：[polished_cut_diorite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_diorite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_diorite_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_from_stone_types_diorite_stonecutting.json)、[polished_cut_diorite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-diorite-slab"></a>
## 磨制切制闪长岩台阶（polished_cut_diorite_slab · 方块）

- 编号：`block:create:polished_cut_diorite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_diorite_slab` → `createbedrock:polished_cut_diorite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_diorite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_diorite_slab.json)。
- Java 模型入口：[polished_cut_diorite_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_slab.json)、[polished_cut_diorite_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_slab_double.json)、[polished_cut_diorite_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_slab_top.json)、[polished_cut_diorite_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_diorite_slab.json)。
- Java 状态：[polished_cut_diorite_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_diorite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_diorite_slab` / block：[polished_cut_diorite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_diorite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_diorite_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_slab.json)、[polished_cut_diorite_slab_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_slab_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-diorite-stairs"></a>
## 磨制切制闪长岩楼梯（polished_cut_diorite_stairs · 方块）

- 编号：`block:create:polished_cut_diorite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_diorite_stairs` → `createbedrock:polished_cut_diorite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_diorite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_diorite_stairs.json)。
- Java 模型入口：[polished_cut_diorite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_stairs_inner.json)、[polished_cut_diorite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_stairs_outer.json)、[polished_cut_diorite_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_stairs.json)、[polished_cut_diorite_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_diorite_stairs.json)。
- Java 状态：[polished_cut_diorite_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_diorite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_diorite_stairs` / block：[polished_cut_diorite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_diorite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_diorite_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_stairs.json)、[polished_cut_diorite_stairs_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_stairs_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-diorite-wall"></a>
## 磨制切制闪长岩墙（polished_cut_diorite_wall · 方块）

- 编号：`block:create:polished_cut_diorite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_diorite_wall` → `createbedrock:polished_cut_diorite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_diorite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_diorite_wall.json)。
- Java 模型入口：[polished_cut_diorite_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_wall_post.json)、[polished_cut_diorite_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_wall_side.json)、[polished_cut_diorite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_diorite_wall_side_tall.json)、[polished_cut_diorite_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_diorite_wall.json)。
- Java 状态：[polished_cut_diorite_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_diorite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_diorite_wall` / block：[polished_cut_diorite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_diorite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_diorite_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_wall.json)、[polished_cut_diorite_wall_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_diorite_wall_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-dripstone"></a>
## 磨制切制滴水石块（polished_cut_dripstone · 方块）

- 编号：`block:create:polished_cut_dripstone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_dripstone` → `createbedrock:polished_cut_dripstone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_dripstone.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_dripstone.json)。
- Java 模型入口：[polished_cut_dripstone.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone.json)、[polished_cut_dripstone.json](../../../src/generated/resources/assets/create/models/item/polished_cut_dripstone.json)。
- Java 状态：[polished_cut_dripstone.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_dripstone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_dripstone` / block：[polished_cut_dripstone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_dripstone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_dripstone_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_from_stone_types_dripstone_stonecutting.json)、[polished_cut_dripstone_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-dripstone-slab"></a>
## 磨制切制滴水石台阶（polished_cut_dripstone_slab · 方块）

- 编号：`block:create:polished_cut_dripstone_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_dripstone_slab` → `createbedrock:polished_cut_dripstone_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_dripstone_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_dripstone_slab.json)。
- Java 模型入口：[polished_cut_dripstone_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_slab.json)、[polished_cut_dripstone_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_slab_double.json)、[polished_cut_dripstone_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_slab_top.json)、[polished_cut_dripstone_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_dripstone_slab.json)。
- Java 状态：[polished_cut_dripstone_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_dripstone_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_dripstone_slab` / block：[polished_cut_dripstone_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_dripstone_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_dripstone_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_slab.json)、[polished_cut_dripstone_slab_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_slab_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-polished-cut-dripstone-stairs"></a>
## 磨制切制滴水石楼梯（polished_cut_dripstone_stairs · 方块）

- 编号：`block:create:polished_cut_dripstone_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_dripstone_stairs` → `createbedrock:polished_cut_dripstone_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_dripstone_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_dripstone_stairs.json)。
- Java 模型入口：[polished_cut_dripstone_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_stairs_inner.json)、[polished_cut_dripstone_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_stairs_outer.json)、[polished_cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_stairs.json)、[polished_cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_dripstone_stairs.json)。
- Java 状态：[polished_cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_dripstone_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_dripstone_stairs` / block：[polished_cut_dripstone_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_dripstone_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_dripstone_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_stairs.json)、[polished_cut_dripstone_stairs_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_stairs_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
