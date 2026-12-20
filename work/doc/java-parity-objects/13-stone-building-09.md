# 石材与建筑形状：逐对象改造方案 9

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [磨制切制凝灰岩墙（polished_cut_tuff_wall · 方块）](#object-block-create-polished-cut-tuff-wall)
- [磨制切制辉绿岩（polished_cut_veridium · 方块）](#object-block-create-polished-cut-veridium)
- [磨制切制辉绿岩台阶（polished_cut_veridium_slab · 方块）](#object-block-create-polished-cut-veridium-slab)
- [磨制切制辉绿岩楼梯（polished_cut_veridium_stairs · 方块）](#object-block-create-polished-cut-veridium-stairs)
- [磨制切制辉绿岩墙（polished_cut_veridium_wall · 方块）](#object-block-create-polished-cut-veridium-wall)
- [焦黑熔渣（scorchia · 方块）](#object-block-create-scorchia)
- [焦黑熔渣柱（scorchia_pillar · 方块）](#object-block-create-scorchia-pillar)
- [熔渣（scoria · 方块）](#object-block-create-scoria)
- [熔渣柱（scoria_pillar · 方块）](#object-block-create-scoria-pillar)
- [安山岩小砖块台阶（small_andesite_brick_slab · 方块）](#object-block-create-small-andesite-brick-slab)
- [安山岩小砖块楼梯（small_andesite_brick_stairs · 方块）](#object-block-create-small-andesite-brick-stairs)
- [安山岩小砖块墙（small_andesite_brick_wall · 方块）](#object-block-create-small-andesite-brick-wall)
- [安山岩小砖块（small_andesite_bricks · 方块）](#object-block-create-small-andesite-bricks)
- [皓蓝石小砖块台阶（small_asurine_brick_slab · 方块）](#object-block-create-small-asurine-brick-slab)
- [皓蓝石小砖块楼梯（small_asurine_brick_stairs · 方块）](#object-block-create-small-asurine-brick-stairs)
- [皓蓝石小砖块墙（small_asurine_brick_wall · 方块）](#object-block-create-small-asurine-brick-wall)
- [皓蓝石小砖块（small_asurine_bricks · 方块）](#object-block-create-small-asurine-bricks)
- [方解石小砖块台阶（small_calcite_brick_slab · 方块）](#object-block-create-small-calcite-brick-slab)
- [方解石小砖块楼梯（small_calcite_brick_stairs · 方块）](#object-block-create-small-calcite-brick-stairs)
- [方解石小砖块墙（small_calcite_brick_wall · 方块）](#object-block-create-small-calcite-brick-wall)
- [方解石小砖块（small_calcite_bricks · 方块）](#object-block-create-small-calcite-bricks)
- [绯红岩小砖块台阶（small_crimsite_brick_slab · 方块）](#object-block-create-small-crimsite-brick-slab)
- [绯红岩小砖块楼梯（small_crimsite_brick_stairs · 方块）](#object-block-create-small-crimsite-brick-stairs)
- [绯红岩小砖块墙（small_crimsite_brick_wall · 方块）](#object-block-create-small-crimsite-brick-wall)

<a id="object-block-create-polished-cut-tuff-wall"></a>
## 磨制切制凝灰岩墙（polished_cut_tuff_wall · 方块）

- 编号：`block:create:polished_cut_tuff_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_tuff_wall` → `createbedrock:polished_cut_tuff_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_tuff_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_tuff_wall.json)。
- Java 模型入口：[polished_cut_tuff_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_wall_post.json)、[polished_cut_tuff_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_wall_side.json)、[polished_cut_tuff_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_wall_side_tall.json)、[polished_cut_tuff_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_tuff_wall.json)。
- Java 状态：[polished_cut_tuff_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_tuff_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_tuff_wall` / block：[polished_cut_tuff_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_tuff_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_tuff_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_wall.json)、[polished_cut_tuff_wall_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_wall_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-veridium"></a>
## 磨制切制辉绿岩（polished_cut_veridium · 方块）

- 编号：`block:create:polished_cut_veridium`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_veridium` → `createbedrock:polished_cut_veridium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_veridium.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_veridium.json)。
- Java 模型入口：[polished_cut_veridium.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium.json)、[polished_cut_veridium.json](../../../src/generated/resources/assets/create/models/item/polished_cut_veridium.json)。
- Java 状态：[polished_cut_veridium.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_veridium.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_veridium` / block：[polished_cut_veridium.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_veridium.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_veridium_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_from_stone_types_veridium_stonecutting.json)、[polished_cut_veridium_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-veridium-slab"></a>
## 磨制切制辉绿岩台阶（polished_cut_veridium_slab · 方块）

- 编号：`block:create:polished_cut_veridium_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_veridium_slab` → `createbedrock:polished_cut_veridium_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_veridium_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_veridium_slab.json)。
- Java 模型入口：[polished_cut_veridium_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_slab.json)、[polished_cut_veridium_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_slab_double.json)、[polished_cut_veridium_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_slab_top.json)、[polished_cut_veridium_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_veridium_slab.json)。
- Java 状态：[polished_cut_veridium_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_veridium_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_veridium_slab` / block：[polished_cut_veridium_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_veridium_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_veridium_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_slab.json)、[polished_cut_veridium_slab_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_slab_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-veridium-stairs"></a>
## 磨制切制辉绿岩楼梯（polished_cut_veridium_stairs · 方块）

- 编号：`block:create:polished_cut_veridium_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_veridium_stairs` → `createbedrock:polished_cut_veridium_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_veridium_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_veridium_stairs.json)。
- Java 模型入口：[polished_cut_veridium_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_stairs_inner.json)、[polished_cut_veridium_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_stairs_outer.json)、[polished_cut_veridium_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_stairs.json)、[polished_cut_veridium_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_veridium_stairs.json)。
- Java 状态：[polished_cut_veridium_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_veridium_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_veridium_stairs` / block：[polished_cut_veridium_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_veridium_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_veridium_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_stairs.json)、[polished_cut_veridium_stairs_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_stairs_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-veridium-wall"></a>
## 磨制切制辉绿岩墙（polished_cut_veridium_wall · 方块）

- 编号：`block:create:polished_cut_veridium_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_veridium_wall` → `createbedrock:polished_cut_veridium_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_veridium_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_veridium_wall.json)。
- Java 模型入口：[polished_cut_veridium_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_wall_post.json)、[polished_cut_veridium_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_wall_side.json)、[polished_cut_veridium_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_veridium_wall_side_tall.json)、[polished_cut_veridium_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_veridium_wall.json)。
- Java 状态：[polished_cut_veridium_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_veridium_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_veridium_wall` / block：[polished_cut_veridium_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_veridium_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_veridium_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_wall.json)、[polished_cut_veridium_wall_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_veridium_wall_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-scorchia"></a>
## 焦黑熔渣（scorchia · 方块）

- 编号：`block:create:scorchia`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:scorchia` → `createbedrock:scorchia`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[scorchia.json](../../../src/generated/resources/data/create/.wiki/block_info/scorchia.json)。
- Java 模型入口：[scorchia.json](../../../src/generated/resources/assets/create/models/block/scorchia.json)、[scorchia.json](../../../src/generated/resources/assets/create/models/item/scorchia.json)。
- Java 状态：[scorchia.json](../../../src/generated/resources/assets/create/blockstates/scorchia.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:scorchia` / block：[scorchia.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/scorchia.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[scorchia.json](../../../src/generated/resources/data/create/recipe/crafting/palettes/scorchia.json)、[scorchia_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/scorchia_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-scorchia-pillar"></a>
## 焦黑熔渣柱（scorchia_pillar · 方块）

- 编号：`block:create:scorchia_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:scorchia_pillar` → `createbedrock:scorchia_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[scorchia_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/scorchia_pillar.json)。
- Java 模型入口：[scorchia_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/scorchia_pillar_horizontal.json)、[scorchia_pillar.json](../../../src/generated/resources/assets/create/models/block/scorchia_pillar.json)、[scorchia_pillar.json](../../../src/generated/resources/assets/create/models/item/scorchia_pillar.json)。
- Java 状态：[scorchia_pillar.json](../../../src/generated/resources/assets/create/blockstates/scorchia_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:scorchia_pillar` / block：[scorchia_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/scorchia_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[scorchia_pillar_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/scorchia_pillar_from_stone_types_scorchia_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 柱体专项：三轴的端面与侧纹理分别验证，转轴不能旋转错纹理面。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-scoria"></a>
## 熔渣（scoria · 方块）

- 编号：`block:create:scoria`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:scoria` → `createbedrock:scoria`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[scoria.json](../../../src/generated/resources/data/create/.wiki/block_info/scoria.json)。
- Java 模型入口：[scoria.json](../../../src/generated/resources/assets/create/models/block/scoria.json)、[scoria.json](../../../src/generated/resources/assets/create/models/item/scoria.json)。
- Java 状态：[scoria.json](../../../src/generated/resources/assets/create/blockstates/scoria.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:scoria` / block：[scoria.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/scoria.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[scoria_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/scoria_from_stone_types_scoria_stonecutting.json)、[scoria.json](../../../src/generated/resources/data/create/recipe/smelting/scoria.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-scoria-pillar"></a>
## 熔渣柱（scoria_pillar · 方块）

- 编号：`block:create:scoria_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:scoria_pillar` → `createbedrock:scoria_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[scoria_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/scoria_pillar.json)。
- Java 模型入口：[scoria_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/scoria_pillar_horizontal.json)、[scoria_pillar.json](../../../src/generated/resources/assets/create/models/block/scoria_pillar.json)、[scoria_pillar.json](../../../src/generated/resources/assets/create/models/item/scoria_pillar.json)。
- Java 状态：[scoria_pillar.json](../../../src/generated/resources/assets/create/blockstates/scoria_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:scoria_pillar` / block：[scoria_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/scoria_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[scoria_pillar_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/scoria_pillar_from_stone_types_scoria_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。
3. 行为：对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 柱体专项：三轴的端面与侧纹理分别验证，转轴不能旋转错纹理面。

**验收与依赖**

- 对象专项：全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-small-andesite-brick-slab"></a>
## 安山岩小砖块台阶（small_andesite_brick_slab · 方块）

- 编号：`block:create:small_andesite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_andesite_brick_slab` → `createbedrock:small_andesite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_andesite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_andesite_brick_slab.json)。
- Java 模型入口：[small_andesite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_andesite_brick_slab.json)、[small_andesite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_andesite_bricks.json)、[small_andesite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_andesite_brick_slab_top.json)、[small_andesite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_andesite_brick_slab.json)。
- Java 状态：[small_andesite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_andesite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_andesite_brick_slab` / block：[small_andesite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_andesite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_andesite_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_slab.json)、[small_andesite_brick_slab_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_slab_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-andesite-brick-stairs"></a>
## 安山岩小砖块楼梯（small_andesite_brick_stairs · 方块）

- 编号：`block:create:small_andesite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_andesite_brick_stairs` → `createbedrock:small_andesite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_andesite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_andesite_brick_stairs.json)。
- Java 模型入口：[small_andesite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_andesite_brick_stairs_inner.json)、[small_andesite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_andesite_brick_stairs_outer.json)、[small_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_andesite_brick_stairs.json)、[small_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_andesite_brick_stairs.json)。
- Java 状态：[small_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_andesite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_andesite_brick_stairs` / block：[small_andesite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_andesite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_andesite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_stairs.json)、[small_andesite_brick_stairs_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_stairs_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-andesite-brick-wall"></a>
## 安山岩小砖块墙（small_andesite_brick_wall · 方块）

- 编号：`block:create:small_andesite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_andesite_brick_wall` → `createbedrock:small_andesite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_andesite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_andesite_brick_wall.json)。
- Java 模型入口：[small_andesite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_andesite_bricks_wall_post.json)、[small_andesite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_andesite_bricks_wall_side.json)、[small_andesite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_andesite_bricks_wall_side_tall.json)、[small_andesite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_andesite_brick_wall.json)。
- Java 状态：[small_andesite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_andesite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_andesite_brick_wall` / block：[small_andesite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_andesite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_andesite_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_wall.json)、[small_andesite_brick_wall_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_wall_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-andesite-bricks"></a>
## 安山岩小砖块（small_andesite_bricks · 方块）

- 编号：`block:create:small_andesite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_andesite_bricks` → `createbedrock:small_andesite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_andesite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_andesite_bricks.json)。
- Java 模型入口：[small_andesite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_andesite_bricks.json)、[small_andesite_bricks.json](../../../src/generated/resources/assets/create/models/item/small_andesite_bricks.json)。
- Java 状态：[small_andesite_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_andesite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_andesite_bricks` / block：[small_andesite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_andesite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_andesite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_andesite_brick_slab_recycling.json)、[small_andesite_bricks_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_andesite_bricks_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-asurine-brick-slab"></a>
## 皓蓝石小砖块台阶（small_asurine_brick_slab · 方块）

- 编号：`block:create:small_asurine_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_asurine_brick_slab` → `createbedrock:small_asurine_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_asurine_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_asurine_brick_slab.json)。
- Java 模型入口：[small_asurine_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_asurine_brick_slab.json)、[small_asurine_bricks.json](../../../src/generated/resources/assets/create/models/block/small_asurine_bricks.json)、[small_asurine_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_asurine_brick_slab_top.json)、[small_asurine_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_asurine_brick_slab.json)。
- Java 状态：[small_asurine_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_asurine_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_asurine_brick_slab` / block：[small_asurine_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_asurine_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_asurine_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_slab.json)、[small_asurine_brick_slab_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_slab_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-asurine-brick-stairs"></a>
## 皓蓝石小砖块楼梯（small_asurine_brick_stairs · 方块）

- 编号：`block:create:small_asurine_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_asurine_brick_stairs` → `createbedrock:small_asurine_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_asurine_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_asurine_brick_stairs.json)。
- Java 模型入口：[small_asurine_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_asurine_brick_stairs_inner.json)、[small_asurine_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_asurine_brick_stairs_outer.json)、[small_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_asurine_brick_stairs.json)、[small_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_asurine_brick_stairs.json)。
- Java 状态：[small_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_asurine_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_asurine_brick_stairs` / block：[small_asurine_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_asurine_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_asurine_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_stairs.json)、[small_asurine_brick_stairs_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_stairs_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-asurine-brick-wall"></a>
## 皓蓝石小砖块墙（small_asurine_brick_wall · 方块）

- 编号：`block:create:small_asurine_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_asurine_brick_wall` → `createbedrock:small_asurine_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_asurine_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_asurine_brick_wall.json)。
- Java 模型入口：[small_asurine_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_asurine_bricks_wall_post.json)、[small_asurine_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_asurine_bricks_wall_side.json)、[small_asurine_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_asurine_bricks_wall_side_tall.json)、[small_asurine_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_asurine_brick_wall.json)。
- Java 状态：[small_asurine_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_asurine_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_asurine_brick_wall` / block：[small_asurine_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_asurine_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_asurine_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_wall.json)、[small_asurine_brick_wall_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_wall_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-asurine-bricks"></a>
## 皓蓝石小砖块（small_asurine_bricks · 方块）

- 编号：`block:create:small_asurine_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_asurine_bricks` → `createbedrock:small_asurine_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_asurine_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_asurine_bricks.json)。
- Java 模型入口：[small_asurine_bricks.json](../../../src/generated/resources/assets/create/models/block/small_asurine_bricks.json)、[small_asurine_bricks.json](../../../src/generated/resources/assets/create/models/item/small_asurine_bricks.json)。
- Java 状态：[small_asurine_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_asurine_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_asurine_bricks` / block：[small_asurine_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_asurine_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_asurine_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_asurine_brick_slab_recycling.json)、[small_asurine_bricks_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_asurine_bricks_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-calcite-brick-slab"></a>
## 方解石小砖块台阶（small_calcite_brick_slab · 方块）

- 编号：`block:create:small_calcite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_calcite_brick_slab` → `createbedrock:small_calcite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_calcite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_calcite_brick_slab.json)。
- Java 模型入口：[small_calcite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_calcite_brick_slab.json)、[small_calcite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_calcite_bricks.json)、[small_calcite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_calcite_brick_slab_top.json)、[small_calcite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_calcite_brick_slab.json)。
- Java 状态：[small_calcite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_calcite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_calcite_brick_slab` / block：[small_calcite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_calcite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_calcite_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_slab.json)、[small_calcite_brick_slab_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_slab_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-calcite-brick-stairs"></a>
## 方解石小砖块楼梯（small_calcite_brick_stairs · 方块）

- 编号：`block:create:small_calcite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_calcite_brick_stairs` → `createbedrock:small_calcite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_calcite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_calcite_brick_stairs.json)。
- Java 模型入口：[small_calcite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_calcite_brick_stairs_inner.json)、[small_calcite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_calcite_brick_stairs_outer.json)、[small_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_calcite_brick_stairs.json)、[small_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_calcite_brick_stairs.json)。
- Java 状态：[small_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_calcite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_calcite_brick_stairs` / block：[small_calcite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_calcite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_calcite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_stairs.json)、[small_calcite_brick_stairs_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_stairs_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-calcite-brick-wall"></a>
## 方解石小砖块墙（small_calcite_brick_wall · 方块）

- 编号：`block:create:small_calcite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_calcite_brick_wall` → `createbedrock:small_calcite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_calcite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_calcite_brick_wall.json)。
- Java 模型入口：[small_calcite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_calcite_bricks_wall_post.json)、[small_calcite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_calcite_bricks_wall_side.json)、[small_calcite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_calcite_bricks_wall_side_tall.json)、[small_calcite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_calcite_brick_wall.json)。
- Java 状态：[small_calcite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_calcite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_calcite_brick_wall` / block：[small_calcite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_calcite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_calcite_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_wall.json)、[small_calcite_brick_wall_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_wall_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-calcite-bricks"></a>
## 方解石小砖块（small_calcite_bricks · 方块）

- 编号：`block:create:small_calcite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_calcite_bricks` → `createbedrock:small_calcite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_calcite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_calcite_bricks.json)。
- Java 模型入口：[small_calcite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_calcite_bricks.json)、[small_calcite_bricks.json](../../../src/generated/resources/assets/create/models/item/small_calcite_bricks.json)。
- Java 状态：[small_calcite_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_calcite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_calcite_bricks` / block：[small_calcite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_calcite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_calcite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_calcite_brick_slab_recycling.json)、[small_calcite_bricks_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_calcite_bricks_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-crimsite-brick-slab"></a>
## 绯红岩小砖块台阶（small_crimsite_brick_slab · 方块）

- 编号：`block:create:small_crimsite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_crimsite_brick_slab` → `createbedrock:small_crimsite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_crimsite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_crimsite_brick_slab.json)。
- Java 模型入口：[small_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_brick_slab.json)、[small_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_bricks.json)、[small_crimsite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_brick_slab_top.json)、[small_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_crimsite_brick_slab.json)。
- Java 状态：[small_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_crimsite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_crimsite_brick_slab` / block：[small_crimsite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_crimsite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_crimsite_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_slab.json)、[small_crimsite_brick_slab_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_slab_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-crimsite-brick-stairs"></a>
## 绯红岩小砖块楼梯（small_crimsite_brick_stairs · 方块）

- 编号：`block:create:small_crimsite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_crimsite_brick_stairs` → `createbedrock:small_crimsite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_crimsite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_crimsite_brick_stairs.json)。
- Java 模型入口：[small_crimsite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_brick_stairs_inner.json)、[small_crimsite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_brick_stairs_outer.json)、[small_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_brick_stairs.json)、[small_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_crimsite_brick_stairs.json)。
- Java 状态：[small_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_crimsite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_crimsite_brick_stairs` / block：[small_crimsite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_crimsite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_crimsite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_stairs.json)、[small_crimsite_brick_stairs_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_stairs_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-crimsite-brick-wall"></a>
## 绯红岩小砖块墙（small_crimsite_brick_wall · 方块）

- 编号：`block:create:small_crimsite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_crimsite_brick_wall` → `createbedrock:small_crimsite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_crimsite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_crimsite_brick_wall.json)。
- Java 模型入口：[small_crimsite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_bricks_wall_post.json)、[small_crimsite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_bricks_wall_side.json)、[small_crimsite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_bricks_wall_side_tall.json)、[small_crimsite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_crimsite_brick_wall.json)。
- Java 状态：[small_crimsite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_crimsite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_crimsite_brick_wall` / block：[small_crimsite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_crimsite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_crimsite_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_wall.json)、[small_crimsite_brick_wall_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_wall_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
