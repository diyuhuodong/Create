# 石材与建筑形状：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [切制方解石砖块楼梯（cut_calcite_brick_stairs · 方块）](#object-block-create-cut-calcite-brick-stairs)
- [切制方解石砖块墙（cut_calcite_brick_wall · 方块）](#object-block-create-cut-calcite-brick-wall)
- [切制方解石砖块（cut_calcite_bricks · 方块）](#object-block-create-cut-calcite-bricks)
- [切制方解石台阶（cut_calcite_slab · 方块）](#object-block-create-cut-calcite-slab)
- [切制方解石楼梯（cut_calcite_stairs · 方块）](#object-block-create-cut-calcite-stairs)
- [切制方解石墙（cut_calcite_wall · 方块）](#object-block-create-cut-calcite-wall)
- [切制绯红岩（cut_crimsite · 方块）](#object-block-create-cut-crimsite)
- [切制绯红岩砖块台阶（cut_crimsite_brick_slab · 方块）](#object-block-create-cut-crimsite-brick-slab)
- [切制绯红岩砖块楼梯（cut_crimsite_brick_stairs · 方块）](#object-block-create-cut-crimsite-brick-stairs)
- [切制绯红岩砖块墙（cut_crimsite_brick_wall · 方块）](#object-block-create-cut-crimsite-brick-wall)
- [切制绯红岩砖块（cut_crimsite_bricks · 方块）](#object-block-create-cut-crimsite-bricks)
- [切制绯红岩台阶（cut_crimsite_slab · 方块）](#object-block-create-cut-crimsite-slab)
- [切制绯红岩楼梯（cut_crimsite_stairs · 方块）](#object-block-create-cut-crimsite-stairs)
- [切制绯红岩墙（cut_crimsite_wall · 方块）](#object-block-create-cut-crimsite-wall)
- [切制深板岩（cut_deepslate · 方块）](#object-block-create-cut-deepslate)
- [切制深板岩砖块台阶（cut_deepslate_brick_slab · 方块）](#object-block-create-cut-deepslate-brick-slab)
- [切制深板岩砖块楼梯（cut_deepslate_brick_stairs · 方块）](#object-block-create-cut-deepslate-brick-stairs)
- [切制深板岩砖块墙（cut_deepslate_brick_wall · 方块）](#object-block-create-cut-deepslate-brick-wall)
- [切制深板岩砖块（cut_deepslate_bricks · 方块）](#object-block-create-cut-deepslate-bricks)
- [切制深板岩台阶（cut_deepslate_slab · 方块）](#object-block-create-cut-deepslate-slab)
- [切制深板岩楼梯（cut_deepslate_stairs · 方块）](#object-block-create-cut-deepslate-stairs)
- [切制深板岩墙（cut_deepslate_wall · 方块）](#object-block-create-cut-deepslate-wall)
- [切制闪长岩（cut_diorite · 方块）](#object-block-create-cut-diorite)
- [切制闪长岩砖块台阶（cut_diorite_brick_slab · 方块）](#object-block-create-cut-diorite-brick-slab)

<a id="object-block-create-cut-calcite-brick-stairs"></a>
## 切制方解石砖块楼梯（cut_calcite_brick_stairs · 方块）

- 编号：`block:create:cut_calcite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_brick_stairs` → `createbedrock:cut_calcite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_brick_stairs.json)。
- Java 模型入口：[cut_calcite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_brick_stairs_inner.json)、[cut_calcite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_brick_stairs_outer.json)、[cut_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_brick_stairs.json)、[cut_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_brick_stairs.json)。
- Java 状态：[cut_calcite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_brick_stairs` / block：[cut_calcite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_stairs.json)、[cut_calcite_brick_stairs_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_stairs_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-brick-wall"></a>
## 切制方解石砖块墙（cut_calcite_brick_wall · 方块）

- 编号：`block:create:cut_calcite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_brick_wall` → `createbedrock:cut_calcite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_brick_wall.json)。
- Java 模型入口：[cut_calcite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_bricks_wall_post.json)、[cut_calcite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_bricks_wall_side.json)、[cut_calcite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_bricks_wall_side_tall.json)、[cut_calcite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_brick_wall.json)。
- Java 状态：[cut_calcite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_brick_wall` / block：[cut_calcite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_wall.json)、[cut_calcite_brick_wall_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_wall_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-bricks"></a>
## 切制方解石砖块（cut_calcite_bricks · 方块）

- 编号：`block:create:cut_calcite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_bricks` → `createbedrock:cut_calcite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_bricks.json)。
- Java 模型入口：[cut_calcite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_bricks.json)、[cut_calcite_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_bricks.json)。
- Java 状态：[cut_calcite_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_bricks` / block：[cut_calcite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_slab_recycling.json)、[cut_calcite_bricks_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_bricks_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-slab"></a>
## 切制方解石台阶（cut_calcite_slab · 方块）

- 编号：`block:create:cut_calcite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_slab` → `createbedrock:cut_calcite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_slab.json)。
- Java 模型入口：[cut_calcite_slab.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_slab.json)、[cut_calcite.json](../../../src/generated/resources/assets/create/models/block/cut_calcite.json)、[cut_calcite_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_slab_top.json)、[cut_calcite_slab.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_slab.json)。
- Java 状态：[cut_calcite_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_slab` / block：[cut_calcite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_slab.json](../../../src/generated/resources/data/create/recipe/cut_calcite_slab.json)、[cut_calcite_slab_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_slab_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-stairs"></a>
## 切制方解石楼梯（cut_calcite_stairs · 方块）

- 编号：`block:create:cut_calcite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_stairs` → `createbedrock:cut_calcite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_stairs.json)。
- Java 模型入口：[cut_calcite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_stairs_inner.json)、[cut_calcite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_stairs_outer.json)、[cut_calcite_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_stairs.json)、[cut_calcite_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_stairs.json)。
- Java 状态：[cut_calcite_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_stairs` / block：[cut_calcite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_stairs.json](../../../src/generated/resources/data/create/recipe/cut_calcite_stairs.json)、[cut_calcite_stairs_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_stairs_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-wall"></a>
## 切制方解石墙（cut_calcite_wall · 方块）

- 编号：`block:create:cut_calcite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_wall` → `createbedrock:cut_calcite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_wall.json)。
- Java 模型入口：[cut_calcite_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_wall_post.json)、[cut_calcite_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_wall_side.json)、[cut_calcite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_wall_side_tall.json)、[cut_calcite_wall.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_wall.json)。
- Java 状态：[cut_calcite_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_wall` / block：[cut_calcite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_wall.json](../../../src/generated/resources/data/create/recipe/cut_calcite_wall.json)、[cut_calcite_wall_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_wall_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite"></a>
## 切制绯红岩（cut_crimsite · 方块）

- 编号：`block:create:cut_crimsite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite` → `createbedrock:cut_crimsite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite.json)。
- Java 模型入口：[cut_crimsite.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite.json)、[cut_crimsite.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite.json)。
- Java 状态：[cut_crimsite.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite` / block：[cut_crimsite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_from_stone_types_crimsite_stonecutting.json)、[cut_crimsite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-brick-slab"></a>
## 切制绯红岩砖块台阶（cut_crimsite_brick_slab · 方块）

- 编号：`block:create:cut_crimsite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_brick_slab` → `createbedrock:cut_crimsite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_brick_slab.json)。
- Java 模型入口：[cut_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_brick_slab.json)、[cut_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_bricks.json)、[cut_crimsite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_brick_slab_top.json)、[cut_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_brick_slab.json)。
- Java 状态：[cut_crimsite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_brick_slab` / block：[cut_crimsite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_slab.json)、[cut_crimsite_brick_slab_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_slab_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-brick-stairs"></a>
## 切制绯红岩砖块楼梯（cut_crimsite_brick_stairs · 方块）

- 编号：`block:create:cut_crimsite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_brick_stairs` → `createbedrock:cut_crimsite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_brick_stairs.json)。
- Java 模型入口：[cut_crimsite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_brick_stairs_inner.json)、[cut_crimsite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_brick_stairs_outer.json)、[cut_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_brick_stairs.json)、[cut_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_brick_stairs.json)。
- Java 状态：[cut_crimsite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_brick_stairs` / block：[cut_crimsite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_stairs.json)、[cut_crimsite_brick_stairs_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_stairs_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-brick-wall"></a>
## 切制绯红岩砖块墙（cut_crimsite_brick_wall · 方块）

- 编号：`block:create:cut_crimsite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_brick_wall` → `createbedrock:cut_crimsite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_brick_wall.json)。
- Java 模型入口：[cut_crimsite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_bricks_wall_post.json)、[cut_crimsite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_bricks_wall_side.json)、[cut_crimsite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_bricks_wall_side_tall.json)、[cut_crimsite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_brick_wall.json)。
- Java 状态：[cut_crimsite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_brick_wall` / block：[cut_crimsite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_wall.json)、[cut_crimsite_brick_wall_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_wall_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-bricks"></a>
## 切制绯红岩砖块（cut_crimsite_bricks · 方块）

- 编号：`block:create:cut_crimsite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_bricks` → `createbedrock:cut_crimsite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_bricks.json)。
- Java 模型入口：[cut_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_bricks.json)、[cut_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_bricks.json)。
- Java 状态：[cut_crimsite_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_bricks` / block：[cut_crimsite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_brick_slab_recycling.json)、[cut_crimsite_bricks_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_bricks_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-slab"></a>
## 切制绯红岩台阶（cut_crimsite_slab · 方块）

- 编号：`block:create:cut_crimsite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_slab` → `createbedrock:cut_crimsite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_slab.json)。
- Java 模型入口：[cut_crimsite_slab.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_slab.json)、[cut_crimsite.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite.json)、[cut_crimsite_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_slab_top.json)、[cut_crimsite_slab.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_slab.json)。
- Java 状态：[cut_crimsite_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_slab` / block：[cut_crimsite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_slab.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_slab.json)、[cut_crimsite_slab_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_slab_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-stairs"></a>
## 切制绯红岩楼梯（cut_crimsite_stairs · 方块）

- 编号：`block:create:cut_crimsite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_stairs` → `createbedrock:cut_crimsite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_stairs.json)。
- Java 模型入口：[cut_crimsite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_stairs_inner.json)、[cut_crimsite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_stairs_outer.json)、[cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_stairs.json)、[cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_stairs.json)。
- Java 状态：[cut_crimsite_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_stairs` / block：[cut_crimsite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_stairs.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_stairs.json)、[cut_crimsite_stairs_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_stairs_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-crimsite-wall"></a>
## 切制绯红岩墙（cut_crimsite_wall · 方块）

- 编号：`block:create:cut_crimsite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_crimsite_wall` → `createbedrock:cut_crimsite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_crimsite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_crimsite_wall.json)。
- Java 模型入口：[cut_crimsite_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_wall_post.json)、[cut_crimsite_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_wall_side.json)、[cut_crimsite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_crimsite_wall_side_tall.json)、[cut_crimsite_wall.json](../../../src/generated/resources/assets/create/models/item/cut_crimsite_wall.json)。
- Java 状态：[cut_crimsite_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_crimsite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_crimsite_wall` / block：[cut_crimsite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_crimsite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_crimsite_wall.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_wall.json)、[cut_crimsite_wall_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_crimsite_wall_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate"></a>
## 切制深板岩（cut_deepslate · 方块）

- 编号：`block:create:cut_deepslate`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate` → `createbedrock:cut_deepslate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate.json)。
- Java 模型入口：[cut_deepslate.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate.json)、[cut_deepslate.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate.json)。
- Java 状态：[cut_deepslate.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate` / block：[cut_deepslate.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_from_stone_types_deepslate_stonecutting.json)、[cut_deepslate_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-brick-slab"></a>
## 切制深板岩砖块台阶（cut_deepslate_brick_slab · 方块）

- 编号：`block:create:cut_deepslate_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_brick_slab` → `createbedrock:cut_deepslate_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_brick_slab.json)。
- Java 模型入口：[cut_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_brick_slab.json)、[cut_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_bricks.json)、[cut_deepslate_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_brick_slab_top.json)、[cut_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_brick_slab.json)。
- Java 状态：[cut_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_brick_slab` / block：[cut_deepslate_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_slab.json)、[cut_deepslate_brick_slab_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_slab_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-brick-stairs"></a>
## 切制深板岩砖块楼梯（cut_deepslate_brick_stairs · 方块）

- 编号：`block:create:cut_deepslate_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_brick_stairs` → `createbedrock:cut_deepslate_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_brick_stairs.json)。
- Java 模型入口：[cut_deepslate_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_brick_stairs_inner.json)、[cut_deepslate_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_brick_stairs_outer.json)、[cut_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_brick_stairs.json)、[cut_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_brick_stairs.json)。
- Java 状态：[cut_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_brick_stairs` / block：[cut_deepslate_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_stairs.json)、[cut_deepslate_brick_stairs_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_stairs_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-brick-wall"></a>
## 切制深板岩砖块墙（cut_deepslate_brick_wall · 方块）

- 编号：`block:create:cut_deepslate_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_brick_wall` → `createbedrock:cut_deepslate_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_brick_wall.json)。
- Java 模型入口：[cut_deepslate_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_bricks_wall_post.json)、[cut_deepslate_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_bricks_wall_side.json)、[cut_deepslate_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_bricks_wall_side_tall.json)、[cut_deepslate_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_brick_wall.json)。
- Java 状态：[cut_deepslate_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_brick_wall` / block：[cut_deepslate_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_wall.json)、[cut_deepslate_brick_wall_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_wall_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-bricks"></a>
## 切制深板岩砖块（cut_deepslate_bricks · 方块）

- 编号：`block:create:cut_deepslate_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_bricks` → `createbedrock:cut_deepslate_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_bricks.json)。
- Java 模型入口：[cut_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_bricks.json)、[cut_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_bricks.json)。
- Java 状态：[cut_deepslate_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_bricks` / block：[cut_deepslate_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_brick_slab_recycling.json)、[cut_deepslate_bricks_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_bricks_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-slab"></a>
## 切制深板岩台阶（cut_deepslate_slab · 方块）

- 编号：`block:create:cut_deepslate_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_slab` → `createbedrock:cut_deepslate_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_slab.json)。
- Java 模型入口：[cut_deepslate_slab.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_slab.json)、[cut_deepslate.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate.json)、[cut_deepslate_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_slab_top.json)、[cut_deepslate_slab.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_slab.json)。
- Java 状态：[cut_deepslate_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_slab` / block：[cut_deepslate_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_slab.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_slab.json)、[cut_deepslate_slab_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_slab_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-stairs"></a>
## 切制深板岩楼梯（cut_deepslate_stairs · 方块）

- 编号：`block:create:cut_deepslate_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_stairs` → `createbedrock:cut_deepslate_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_stairs.json)。
- Java 模型入口：[cut_deepslate_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_stairs_inner.json)、[cut_deepslate_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_stairs_outer.json)、[cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_stairs.json)、[cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_stairs.json)。
- Java 状态：[cut_deepslate_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_stairs` / block：[cut_deepslate_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_stairs.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_stairs.json)、[cut_deepslate_stairs_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_stairs_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-deepslate-wall"></a>
## 切制深板岩墙（cut_deepslate_wall · 方块）

- 编号：`block:create:cut_deepslate_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_deepslate_wall` → `createbedrock:cut_deepslate_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_deepslate_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_deepslate_wall.json)。
- Java 模型入口：[cut_deepslate_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_wall_post.json)、[cut_deepslate_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_wall_side.json)、[cut_deepslate_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_deepslate_wall_side_tall.json)、[cut_deepslate_wall.json](../../../src/generated/resources/assets/create/models/item/cut_deepslate_wall.json)。
- Java 状态：[cut_deepslate_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_deepslate_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_deepslate_wall` / block：[cut_deepslate_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_deepslate_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_deepslate_wall.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_wall.json)、[cut_deepslate_wall_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_deepslate_wall_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite"></a>
## 切制闪长岩（cut_diorite · 方块）

- 编号：`block:create:cut_diorite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite` → `createbedrock:cut_diorite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite.json)。
- Java 模型入口：[cut_diorite.json](../../../src/generated/resources/assets/create/models/block/cut_diorite.json)、[cut_diorite.json](../../../src/generated/resources/assets/create/models/item/cut_diorite.json)。
- Java 状态：[cut_diorite.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite` / block：[cut_diorite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_from_stone_types_diorite_stonecutting.json)、[cut_diorite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_diorite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-brick-slab"></a>
## 切制闪长岩砖块台阶（cut_diorite_brick_slab · 方块）

- 编号：`block:create:cut_diorite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_brick_slab` → `createbedrock:cut_diorite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_brick_slab.json)。
- Java 模型入口：[cut_diorite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_brick_slab.json)、[cut_diorite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_bricks.json)、[cut_diorite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_brick_slab_top.json)、[cut_diorite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_brick_slab.json)。
- Java 状态：[cut_diorite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_brick_slab` / block：[cut_diorite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_slab.json)、[cut_diorite_brick_slab_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_slab_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
