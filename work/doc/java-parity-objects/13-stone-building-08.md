# 石材与建筑形状：逐对象改造方案 8

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [磨制切制滴水石墙（polished_cut_dripstone_wall · 方块）](#object-block-create-polished-cut-dripstone-wall)
- [磨制切制花岗岩（polished_cut_granite · 方块）](#object-block-create-polished-cut-granite)
- [磨制切制花岗岩台阶（polished_cut_granite_slab · 方块）](#object-block-create-polished-cut-granite-slab)
- [磨制切制花岗岩楼梯（polished_cut_granite_stairs · 方块）](#object-block-create-polished-cut-granite-stairs)
- [磨制切制花岗岩墙（polished_cut_granite_wall · 方块）](#object-block-create-polished-cut-granite-wall)
- [磨制切制石灰岩（polished_cut_limestone · 方块）](#object-block-create-polished-cut-limestone)
- [磨制切制石灰岩台阶（polished_cut_limestone_slab · 方块）](#object-block-create-polished-cut-limestone-slab)
- [磨制切制石灰岩楼梯（polished_cut_limestone_stairs · 方块）](#object-block-create-polished-cut-limestone-stairs)
- [磨制切制石灰岩墙（polished_cut_limestone_wall · 方块）](#object-block-create-polished-cut-limestone-wall)
- [磨制切制赭金砂（polished_cut_ochrum · 方块）](#object-block-create-polished-cut-ochrum)
- [磨制切制赭金砂台阶（polished_cut_ochrum_slab · 方块）](#object-block-create-polished-cut-ochrum-slab)
- [磨制切制赭金砂楼梯（polished_cut_ochrum_stairs · 方块）](#object-block-create-polished-cut-ochrum-stairs)
- [磨制切制赭金砂墙（polished_cut_ochrum_wall · 方块）](#object-block-create-polished-cut-ochrum-wall)
- [磨制切制焦黑熔渣（polished_cut_scorchia · 方块）](#object-block-create-polished-cut-scorchia)
- [磨制切制焦黑熔渣台阶（polished_cut_scorchia_slab · 方块）](#object-block-create-polished-cut-scorchia-slab)
- [磨制切制焦黑熔渣楼梯（polished_cut_scorchia_stairs · 方块）](#object-block-create-polished-cut-scorchia-stairs)
- [磨制切制焦黑熔渣墙（polished_cut_scorchia_wall · 方块）](#object-block-create-polished-cut-scorchia-wall)
- [磨制切制熔渣（polished_cut_scoria · 方块）](#object-block-create-polished-cut-scoria)
- [磨制切制熔渣台阶（polished_cut_scoria_slab · 方块）](#object-block-create-polished-cut-scoria-slab)
- [磨制切制熔渣楼梯（polished_cut_scoria_stairs · 方块）](#object-block-create-polished-cut-scoria-stairs)
- [磨制切制熔渣墙（polished_cut_scoria_wall · 方块）](#object-block-create-polished-cut-scoria-wall)
- [磨制切制凝灰岩（polished_cut_tuff · 方块）](#object-block-create-polished-cut-tuff)
- [磨制切制凝灰岩台阶（polished_cut_tuff_slab · 方块）](#object-block-create-polished-cut-tuff-slab)
- [磨制切制凝灰岩楼梯（polished_cut_tuff_stairs · 方块）](#object-block-create-polished-cut-tuff-stairs)

<a id="object-block-create-polished-cut-dripstone-wall"></a>
## 磨制切制滴水石墙（polished_cut_dripstone_wall · 方块）

- 编号：`block:create:polished_cut_dripstone_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_dripstone_wall` → `createbedrock:polished_cut_dripstone_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_dripstone_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_dripstone_wall.json)。
- Java 模型入口：[polished_cut_dripstone_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_wall_post.json)、[polished_cut_dripstone_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_wall_side.json)、[polished_cut_dripstone_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_dripstone_wall_side_tall.json)、[polished_cut_dripstone_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_dripstone_wall.json)。
- Java 状态：[polished_cut_dripstone_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_dripstone_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_dripstone_wall` / block：[polished_cut_dripstone_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_dripstone_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_dripstone_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_wall.json)、[polished_cut_dripstone_wall_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_dripstone_wall_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-granite"></a>
## 磨制切制花岗岩（polished_cut_granite · 方块）

- 编号：`block:create:polished_cut_granite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_granite` → `createbedrock:polished_cut_granite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_granite.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_granite.json)。
- Java 模型入口：[polished_cut_granite.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite.json)、[polished_cut_granite.json](../../../src/generated/resources/assets/create/models/item/polished_cut_granite.json)。
- Java 状态：[polished_cut_granite.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_granite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_granite` / block：[polished_cut_granite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_granite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_granite_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_from_stone_types_granite_stonecutting.json)、[polished_cut_granite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-granite-slab"></a>
## 磨制切制花岗岩台阶（polished_cut_granite_slab · 方块）

- 编号：`block:create:polished_cut_granite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_granite_slab` → `createbedrock:polished_cut_granite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_granite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_granite_slab.json)。
- Java 模型入口：[polished_cut_granite_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_slab.json)、[polished_cut_granite_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_slab_double.json)、[polished_cut_granite_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_slab_top.json)、[polished_cut_granite_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_granite_slab.json)。
- Java 状态：[polished_cut_granite_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_granite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_granite_slab` / block：[polished_cut_granite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_granite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_granite_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_slab.json)、[polished_cut_granite_slab_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_slab_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-granite-stairs"></a>
## 磨制切制花岗岩楼梯（polished_cut_granite_stairs · 方块）

- 编号：`block:create:polished_cut_granite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_granite_stairs` → `createbedrock:polished_cut_granite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_granite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_granite_stairs.json)。
- Java 模型入口：[polished_cut_granite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_stairs_inner.json)、[polished_cut_granite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_stairs_outer.json)、[polished_cut_granite_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_stairs.json)、[polished_cut_granite_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_granite_stairs.json)。
- Java 状态：[polished_cut_granite_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_granite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_granite_stairs` / block：[polished_cut_granite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_granite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_granite_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_stairs.json)、[polished_cut_granite_stairs_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_stairs_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-granite-wall"></a>
## 磨制切制花岗岩墙（polished_cut_granite_wall · 方块）

- 编号：`block:create:polished_cut_granite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_granite_wall` → `createbedrock:polished_cut_granite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_granite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_granite_wall.json)。
- Java 模型入口：[polished_cut_granite_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_wall_post.json)、[polished_cut_granite_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_wall_side.json)、[polished_cut_granite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_granite_wall_side_tall.json)、[polished_cut_granite_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_granite_wall.json)。
- Java 状态：[polished_cut_granite_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_granite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_granite_wall` / block：[polished_cut_granite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_granite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_granite_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_wall.json)、[polished_cut_granite_wall_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_granite_wall_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-limestone"></a>
## 磨制切制石灰岩（polished_cut_limestone · 方块）

- 编号：`block:create:polished_cut_limestone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_limestone` → `createbedrock:polished_cut_limestone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_limestone.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_limestone.json)。
- Java 模型入口：[polished_cut_limestone.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone.json)、[polished_cut_limestone.json](../../../src/generated/resources/assets/create/models/item/polished_cut_limestone.json)。
- Java 状态：[polished_cut_limestone.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_limestone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_limestone` / block：[polished_cut_limestone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_limestone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_limestone_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_from_stone_types_limestone_stonecutting.json)、[polished_cut_limestone_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-limestone-slab"></a>
## 磨制切制石灰岩台阶（polished_cut_limestone_slab · 方块）

- 编号：`block:create:polished_cut_limestone_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_limestone_slab` → `createbedrock:polished_cut_limestone_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_limestone_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_limestone_slab.json)。
- Java 模型入口：[polished_cut_limestone_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_slab.json)、[polished_cut_limestone_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_slab_double.json)、[polished_cut_limestone_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_slab_top.json)、[polished_cut_limestone_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_limestone_slab.json)。
- Java 状态：[polished_cut_limestone_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_limestone_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_limestone_slab` / block：[polished_cut_limestone_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_limestone_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_limestone_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_slab.json)、[polished_cut_limestone_slab_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_slab_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-limestone-stairs"></a>
## 磨制切制石灰岩楼梯（polished_cut_limestone_stairs · 方块）

- 编号：`block:create:polished_cut_limestone_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_limestone_stairs` → `createbedrock:polished_cut_limestone_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_limestone_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_limestone_stairs.json)。
- Java 模型入口：[polished_cut_limestone_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_stairs_inner.json)、[polished_cut_limestone_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_stairs_outer.json)、[polished_cut_limestone_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_stairs.json)、[polished_cut_limestone_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_limestone_stairs.json)。
- Java 状态：[polished_cut_limestone_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_limestone_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_limestone_stairs` / block：[polished_cut_limestone_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_limestone_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_limestone_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_stairs.json)、[polished_cut_limestone_stairs_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_stairs_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-limestone-wall"></a>
## 磨制切制石灰岩墙（polished_cut_limestone_wall · 方块）

- 编号：`block:create:polished_cut_limestone_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_limestone_wall` → `createbedrock:polished_cut_limestone_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_limestone_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_limestone_wall.json)。
- Java 模型入口：[polished_cut_limestone_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_wall_post.json)、[polished_cut_limestone_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_wall_side.json)、[polished_cut_limestone_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_limestone_wall_side_tall.json)、[polished_cut_limestone_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_limestone_wall.json)。
- Java 状态：[polished_cut_limestone_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_limestone_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_limestone_wall` / block：[polished_cut_limestone_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_limestone_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_limestone_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_wall.json)、[polished_cut_limestone_wall_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_limestone_wall_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-ochrum"></a>
## 磨制切制赭金砂（polished_cut_ochrum · 方块）

- 编号：`block:create:polished_cut_ochrum`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_ochrum` → `createbedrock:polished_cut_ochrum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_ochrum.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_ochrum.json)。
- Java 模型入口：[polished_cut_ochrum.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum.json)、[polished_cut_ochrum.json](../../../src/generated/resources/assets/create/models/item/polished_cut_ochrum.json)。
- Java 状态：[polished_cut_ochrum.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_ochrum.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_ochrum` / block：[polished_cut_ochrum.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_ochrum.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_ochrum_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_from_stone_types_ochrum_stonecutting.json)、[polished_cut_ochrum_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-ochrum-slab"></a>
## 磨制切制赭金砂台阶（polished_cut_ochrum_slab · 方块）

- 编号：`block:create:polished_cut_ochrum_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_ochrum_slab` → `createbedrock:polished_cut_ochrum_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_ochrum_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_ochrum_slab.json)。
- Java 模型入口：[polished_cut_ochrum_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_slab.json)、[polished_cut_ochrum_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_slab_double.json)、[polished_cut_ochrum_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_slab_top.json)、[polished_cut_ochrum_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_ochrum_slab.json)。
- Java 状态：[polished_cut_ochrum_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_ochrum_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_ochrum_slab` / block：[polished_cut_ochrum_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_ochrum_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_ochrum_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_slab.json)、[polished_cut_ochrum_slab_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_slab_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-ochrum-stairs"></a>
## 磨制切制赭金砂楼梯（polished_cut_ochrum_stairs · 方块）

- 编号：`block:create:polished_cut_ochrum_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_ochrum_stairs` → `createbedrock:polished_cut_ochrum_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_ochrum_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_ochrum_stairs.json)。
- Java 模型入口：[polished_cut_ochrum_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_stairs_inner.json)、[polished_cut_ochrum_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_stairs_outer.json)、[polished_cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_stairs.json)、[polished_cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_ochrum_stairs.json)。
- Java 状态：[polished_cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_ochrum_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_ochrum_stairs` / block：[polished_cut_ochrum_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_ochrum_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_ochrum_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_stairs.json)、[polished_cut_ochrum_stairs_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_stairs_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-ochrum-wall"></a>
## 磨制切制赭金砂墙（polished_cut_ochrum_wall · 方块）

- 编号：`block:create:polished_cut_ochrum_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_ochrum_wall` → `createbedrock:polished_cut_ochrum_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_ochrum_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_ochrum_wall.json)。
- Java 模型入口：[polished_cut_ochrum_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_wall_post.json)、[polished_cut_ochrum_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_wall_side.json)、[polished_cut_ochrum_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_ochrum_wall_side_tall.json)、[polished_cut_ochrum_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_ochrum_wall.json)。
- Java 状态：[polished_cut_ochrum_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_ochrum_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_ochrum_wall` / block：[polished_cut_ochrum_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_ochrum_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_ochrum_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_wall.json)、[polished_cut_ochrum_wall_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_ochrum_wall_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scorchia"></a>
## 磨制切制焦黑熔渣（polished_cut_scorchia · 方块）

- 编号：`block:create:polished_cut_scorchia`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scorchia` → `createbedrock:polished_cut_scorchia`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scorchia.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scorchia.json)。
- Java 模型入口：[polished_cut_scorchia.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia.json)、[polished_cut_scorchia.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scorchia.json)。
- Java 状态：[polished_cut_scorchia.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scorchia.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scorchia` / block：[polished_cut_scorchia.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scorchia.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scorchia_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_from_stone_types_scorchia_stonecutting.json)、[polished_cut_scorchia_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scorchia-slab"></a>
## 磨制切制焦黑熔渣台阶（polished_cut_scorchia_slab · 方块）

- 编号：`block:create:polished_cut_scorchia_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scorchia_slab` → `createbedrock:polished_cut_scorchia_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scorchia_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scorchia_slab.json)。
- Java 模型入口：[polished_cut_scorchia_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_slab.json)、[polished_cut_scorchia_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_slab_double.json)、[polished_cut_scorchia_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_slab_top.json)、[polished_cut_scorchia_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scorchia_slab.json)。
- Java 状态：[polished_cut_scorchia_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scorchia_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scorchia_slab` / block：[polished_cut_scorchia_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scorchia_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scorchia_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_slab.json)、[polished_cut_scorchia_slab_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_slab_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scorchia-stairs"></a>
## 磨制切制焦黑熔渣楼梯（polished_cut_scorchia_stairs · 方块）

- 编号：`block:create:polished_cut_scorchia_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scorchia_stairs` → `createbedrock:polished_cut_scorchia_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scorchia_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scorchia_stairs.json)。
- Java 模型入口：[polished_cut_scorchia_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_stairs_inner.json)、[polished_cut_scorchia_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_stairs_outer.json)、[polished_cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_stairs.json)、[polished_cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scorchia_stairs.json)。
- Java 状态：[polished_cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scorchia_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scorchia_stairs` / block：[polished_cut_scorchia_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scorchia_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scorchia_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_stairs.json)、[polished_cut_scorchia_stairs_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_stairs_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scorchia-wall"></a>
## 磨制切制焦黑熔渣墙（polished_cut_scorchia_wall · 方块）

- 编号：`block:create:polished_cut_scorchia_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scorchia_wall` → `createbedrock:polished_cut_scorchia_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scorchia_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scorchia_wall.json)。
- Java 模型入口：[polished_cut_scorchia_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_wall_post.json)、[polished_cut_scorchia_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_wall_side.json)、[polished_cut_scorchia_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scorchia_wall_side_tall.json)、[polished_cut_scorchia_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scorchia_wall.json)。
- Java 状态：[polished_cut_scorchia_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scorchia_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scorchia_wall` / block：[polished_cut_scorchia_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scorchia_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scorchia_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_wall.json)、[polished_cut_scorchia_wall_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scorchia_wall_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scoria"></a>
## 磨制切制熔渣（polished_cut_scoria · 方块）

- 编号：`block:create:polished_cut_scoria`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scoria` → `createbedrock:polished_cut_scoria`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scoria.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scoria.json)。
- Java 模型入口：[polished_cut_scoria.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria.json)、[polished_cut_scoria.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scoria.json)。
- Java 状态：[polished_cut_scoria.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scoria.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scoria` / block：[polished_cut_scoria.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scoria.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scoria_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_from_stone_types_scoria_stonecutting.json)、[polished_cut_scoria_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scoria-slab"></a>
## 磨制切制熔渣台阶（polished_cut_scoria_slab · 方块）

- 编号：`block:create:polished_cut_scoria_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scoria_slab` → `createbedrock:polished_cut_scoria_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scoria_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scoria_slab.json)。
- Java 模型入口：[polished_cut_scoria_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_slab.json)、[polished_cut_scoria_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_slab_double.json)、[polished_cut_scoria_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_slab_top.json)、[polished_cut_scoria_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scoria_slab.json)。
- Java 状态：[polished_cut_scoria_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scoria_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scoria_slab` / block：[polished_cut_scoria_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scoria_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scoria_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_slab.json)、[polished_cut_scoria_slab_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_slab_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scoria-stairs"></a>
## 磨制切制熔渣楼梯（polished_cut_scoria_stairs · 方块）

- 编号：`block:create:polished_cut_scoria_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scoria_stairs` → `createbedrock:polished_cut_scoria_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scoria_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scoria_stairs.json)。
- Java 模型入口：[polished_cut_scoria_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_stairs_inner.json)、[polished_cut_scoria_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_stairs_outer.json)、[polished_cut_scoria_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_stairs.json)、[polished_cut_scoria_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scoria_stairs.json)。
- Java 状态：[polished_cut_scoria_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scoria_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scoria_stairs` / block：[polished_cut_scoria_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scoria_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scoria_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_stairs.json)、[polished_cut_scoria_stairs_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_stairs_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-scoria-wall"></a>
## 磨制切制熔渣墙（polished_cut_scoria_wall · 方块）

- 编号：`block:create:polished_cut_scoria_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_scoria_wall` → `createbedrock:polished_cut_scoria_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_scoria_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_scoria_wall.json)。
- Java 模型入口：[polished_cut_scoria_wall_post.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_wall_post.json)、[polished_cut_scoria_wall_side.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_wall_side.json)、[polished_cut_scoria_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/polished_cut_scoria_wall_side_tall.json)、[polished_cut_scoria_wall.json](../../../src/generated/resources/assets/create/models/item/polished_cut_scoria_wall.json)。
- Java 状态：[polished_cut_scoria_wall.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_scoria_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_scoria_wall` / block：[polished_cut_scoria_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_scoria_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_scoria_wall.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_wall.json)、[polished_cut_scoria_wall_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_scoria_wall_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-tuff"></a>
## 磨制切制凝灰岩（polished_cut_tuff · 方块）

- 编号：`block:create:polished_cut_tuff`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_tuff` → `createbedrock:polished_cut_tuff`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_tuff.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_tuff.json)。
- Java 模型入口：[polished_cut_tuff.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff.json)、[polished_cut_tuff.json](../../../src/generated/resources/assets/create/models/item/polished_cut_tuff.json)。
- Java 状态：[polished_cut_tuff.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_tuff.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_tuff` / block：[polished_cut_tuff.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_tuff.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_tuff_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_from_stone_types_tuff_stonecutting.json)、[polished_cut_tuff_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-tuff-slab"></a>
## 磨制切制凝灰岩台阶（polished_cut_tuff_slab · 方块）

- 编号：`block:create:polished_cut_tuff_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_tuff_slab` → `createbedrock:polished_cut_tuff_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_tuff_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_tuff_slab.json)。
- Java 模型入口：[polished_cut_tuff_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_slab.json)、[polished_cut_tuff_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_slab_double.json)、[polished_cut_tuff_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_slab_top.json)、[polished_cut_tuff_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_tuff_slab.json)。
- Java 状态：[polished_cut_tuff_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_tuff_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_tuff_slab` / block：[polished_cut_tuff_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_tuff_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_tuff_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_slab.json)、[polished_cut_tuff_slab_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_slab_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-tuff-stairs"></a>
## 磨制切制凝灰岩楼梯（polished_cut_tuff_stairs · 方块）

- 编号：`block:create:polished_cut_tuff_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_tuff_stairs` → `createbedrock:polished_cut_tuff_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_tuff_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_tuff_stairs.json)。
- Java 模型入口：[polished_cut_tuff_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_stairs_inner.json)、[polished_cut_tuff_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_stairs_outer.json)、[polished_cut_tuff_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_tuff_stairs.json)、[polished_cut_tuff_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_tuff_stairs.json)。
- Java 状态：[polished_cut_tuff_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_tuff_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_tuff_stairs` / block：[polished_cut_tuff_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_tuff_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_tuff_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_stairs.json)、[polished_cut_tuff_stairs_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_tuff_stairs_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
