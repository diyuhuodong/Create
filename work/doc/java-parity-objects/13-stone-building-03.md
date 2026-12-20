# 石材与建筑形状：逐对象改造方案 3

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [切制闪长岩砖块楼梯（cut_diorite_brick_stairs · 方块）](#object-block-create-cut-diorite-brick-stairs)
- [切制闪长岩砖块墙（cut_diorite_brick_wall · 方块）](#object-block-create-cut-diorite-brick-wall)
- [切制闪长岩砖块（cut_diorite_bricks · 方块）](#object-block-create-cut-diorite-bricks)
- [切制闪长岩台阶（cut_diorite_slab · 方块）](#object-block-create-cut-diorite-slab)
- [切制闪长岩楼梯（cut_diorite_stairs · 方块）](#object-block-create-cut-diorite-stairs)
- [切制闪长岩墙（cut_diorite_wall · 方块）](#object-block-create-cut-diorite-wall)
- [切制滴水石块（cut_dripstone · 方块）](#object-block-create-cut-dripstone)
- [切制滴水石砖块台阶（cut_dripstone_brick_slab · 方块）](#object-block-create-cut-dripstone-brick-slab)
- [切制滴水石砖块楼梯（cut_dripstone_brick_stairs · 方块）](#object-block-create-cut-dripstone-brick-stairs)
- [切制滴水石砖块墙（cut_dripstone_brick_wall · 方块）](#object-block-create-cut-dripstone-brick-wall)
- [切制滴水石砖块（cut_dripstone_bricks · 方块）](#object-block-create-cut-dripstone-bricks)
- [切制滴水石台阶（cut_dripstone_slab · 方块）](#object-block-create-cut-dripstone-slab)
- [切制滴水石楼梯（cut_dripstone_stairs · 方块）](#object-block-create-cut-dripstone-stairs)
- [切制滴水石墙（cut_dripstone_wall · 方块）](#object-block-create-cut-dripstone-wall)
- [切制花岗岩（cut_granite · 方块）](#object-block-create-cut-granite)
- [切制花岗岩砖块台阶（cut_granite_brick_slab · 方块）](#object-block-create-cut-granite-brick-slab)
- [切制花岗岩砖块楼梯（cut_granite_brick_stairs · 方块）](#object-block-create-cut-granite-brick-stairs)
- [切制花岗岩砖块墙（cut_granite_brick_wall · 方块）](#object-block-create-cut-granite-brick-wall)
- [切制花岗岩砖块（cut_granite_bricks · 方块）](#object-block-create-cut-granite-bricks)
- [切制花岗岩台阶（cut_granite_slab · 方块）](#object-block-create-cut-granite-slab)
- [切制花岗岩楼梯（cut_granite_stairs · 方块）](#object-block-create-cut-granite-stairs)
- [切制花岗岩墙（cut_granite_wall · 方块）](#object-block-create-cut-granite-wall)
- [切制石灰岩（cut_limestone · 方块）](#object-block-create-cut-limestone)
- [切制石灰岩砖块台阶（cut_limestone_brick_slab · 方块）](#object-block-create-cut-limestone-brick-slab)

<a id="object-block-create-cut-diorite-brick-stairs"></a>
## 切制闪长岩砖块楼梯（cut_diorite_brick_stairs · 方块）

- 编号：`block:create:cut_diorite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_brick_stairs` → `createbedrock:cut_diorite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_brick_stairs.json)。
- Java 模型入口：[cut_diorite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_brick_stairs_inner.json)、[cut_diorite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_brick_stairs_outer.json)、[cut_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_brick_stairs.json)、[cut_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_brick_stairs.json)。
- Java 状态：[cut_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_brick_stairs` / block：[cut_diorite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_stairs.json)、[cut_diorite_brick_stairs_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_stairs_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-brick-wall"></a>
## 切制闪长岩砖块墙（cut_diorite_brick_wall · 方块）

- 编号：`block:create:cut_diorite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_brick_wall` → `createbedrock:cut_diorite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_brick_wall.json)。
- Java 模型入口：[cut_diorite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_bricks_wall_post.json)、[cut_diorite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_bricks_wall_side.json)、[cut_diorite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_bricks_wall_side_tall.json)、[cut_diorite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_brick_wall.json)。
- Java 状态：[cut_diorite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_brick_wall` / block：[cut_diorite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_wall.json)、[cut_diorite_brick_wall_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_wall_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-bricks"></a>
## 切制闪长岩砖块（cut_diorite_bricks · 方块）

- 编号：`block:create:cut_diorite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_bricks` → `createbedrock:cut_diorite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_bricks.json)。
- Java 模型入口：[cut_diorite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_bricks.json)、[cut_diorite_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_bricks.json)。
- Java 状态：[cut_diorite_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_bricks` / block：[cut_diorite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_diorite_brick_slab_recycling.json)、[cut_diorite_bricks_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_bricks_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-slab"></a>
## 切制闪长岩台阶（cut_diorite_slab · 方块）

- 编号：`block:create:cut_diorite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_slab` → `createbedrock:cut_diorite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_slab.json)。
- Java 模型入口：[cut_diorite_slab.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_slab.json)、[cut_diorite.json](../../../src/generated/resources/assets/create/models/block/cut_diorite.json)、[cut_diorite_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_slab_top.json)、[cut_diorite_slab.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_slab.json)。
- Java 状态：[cut_diorite_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_slab` / block：[cut_diorite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_slab.json](../../../src/generated/resources/data/create/recipe/cut_diorite_slab.json)、[cut_diorite_slab_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_slab_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-stairs"></a>
## 切制闪长岩楼梯（cut_diorite_stairs · 方块）

- 编号：`block:create:cut_diorite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_stairs` → `createbedrock:cut_diorite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_stairs.json)。
- Java 模型入口：[cut_diorite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_stairs_inner.json)、[cut_diorite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_stairs_outer.json)、[cut_diorite_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_stairs.json)、[cut_diorite_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_stairs.json)。
- Java 状态：[cut_diorite_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_stairs` / block：[cut_diorite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_stairs.json](../../../src/generated/resources/data/create/recipe/cut_diorite_stairs.json)、[cut_diorite_stairs_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_stairs_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-diorite-wall"></a>
## 切制闪长岩墙（cut_diorite_wall · 方块）

- 编号：`block:create:cut_diorite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_diorite_wall` → `createbedrock:cut_diorite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_diorite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_diorite_wall.json)。
- Java 模型入口：[cut_diorite_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_wall_post.json)、[cut_diorite_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_wall_side.json)、[cut_diorite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_diorite_wall_side_tall.json)、[cut_diorite_wall.json](../../../src/generated/resources/assets/create/models/item/cut_diorite_wall.json)。
- Java 状态：[cut_diorite_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_diorite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_diorite_wall` / block：[cut_diorite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_diorite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_diorite_wall.json](../../../src/generated/resources/data/create/recipe/cut_diorite_wall.json)、[cut_diorite_wall_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_diorite_wall_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone"></a>
## 切制滴水石块（cut_dripstone · 方块）

- 编号：`block:create:cut_dripstone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone` → `createbedrock:cut_dripstone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone.json)。
- Java 模型入口：[cut_dripstone.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone.json)、[cut_dripstone.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone.json)。
- Java 状态：[cut_dripstone.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone` / block：[cut_dripstone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_from_stone_types_dripstone_stonecutting.json)、[cut_dripstone_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-brick-slab"></a>
## 切制滴水石砖块台阶（cut_dripstone_brick_slab · 方块）

- 编号：`block:create:cut_dripstone_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_brick_slab` → `createbedrock:cut_dripstone_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_brick_slab.json)。
- Java 模型入口：[cut_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_brick_slab.json)、[cut_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_bricks.json)、[cut_dripstone_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_brick_slab_top.json)、[cut_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_brick_slab.json)。
- Java 状态：[cut_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_brick_slab` / block：[cut_dripstone_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_slab.json)、[cut_dripstone_brick_slab_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_slab_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-brick-stairs"></a>
## 切制滴水石砖块楼梯（cut_dripstone_brick_stairs · 方块）

- 编号：`block:create:cut_dripstone_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_brick_stairs` → `createbedrock:cut_dripstone_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_brick_stairs.json)。
- Java 模型入口：[cut_dripstone_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_brick_stairs_inner.json)、[cut_dripstone_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_brick_stairs_outer.json)、[cut_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_brick_stairs.json)、[cut_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_brick_stairs.json)。
- Java 状态：[cut_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_brick_stairs` / block：[cut_dripstone_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_stairs.json)、[cut_dripstone_brick_stairs_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_stairs_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-brick-wall"></a>
## 切制滴水石砖块墙（cut_dripstone_brick_wall · 方块）

- 编号：`block:create:cut_dripstone_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_brick_wall` → `createbedrock:cut_dripstone_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_brick_wall.json)。
- Java 模型入口：[cut_dripstone_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_bricks_wall_post.json)、[cut_dripstone_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_bricks_wall_side.json)、[cut_dripstone_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_bricks_wall_side_tall.json)、[cut_dripstone_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_brick_wall.json)。
- Java 状态：[cut_dripstone_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_brick_wall` / block：[cut_dripstone_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_wall.json)、[cut_dripstone_brick_wall_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_wall_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-bricks"></a>
## 切制滴水石砖块（cut_dripstone_bricks · 方块）

- 编号：`block:create:cut_dripstone_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_bricks` → `createbedrock:cut_dripstone_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_bricks.json)。
- Java 模型入口：[cut_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_bricks.json)、[cut_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_bricks.json)。
- Java 状态：[cut_dripstone_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_bricks` / block：[cut_dripstone_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_brick_slab_recycling.json)、[cut_dripstone_bricks_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_bricks_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-slab"></a>
## 切制滴水石台阶（cut_dripstone_slab · 方块）

- 编号：`block:create:cut_dripstone_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_slab` → `createbedrock:cut_dripstone_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_slab.json)。
- Java 模型入口：[cut_dripstone_slab.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_slab.json)、[cut_dripstone.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone.json)、[cut_dripstone_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_slab_top.json)、[cut_dripstone_slab.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_slab.json)。
- Java 状态：[cut_dripstone_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_slab` / block：[cut_dripstone_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_slab.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_slab.json)、[cut_dripstone_slab_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_slab_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-stairs"></a>
## 切制滴水石楼梯（cut_dripstone_stairs · 方块）

- 编号：`block:create:cut_dripstone_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_stairs` → `createbedrock:cut_dripstone_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_stairs.json)。
- Java 模型入口：[cut_dripstone_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_stairs_inner.json)、[cut_dripstone_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_stairs_outer.json)、[cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_stairs.json)、[cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_stairs.json)。
- Java 状态：[cut_dripstone_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_stairs` / block：[cut_dripstone_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_stairs.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_stairs.json)、[cut_dripstone_stairs_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_stairs_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-dripstone-wall"></a>
## 切制滴水石墙（cut_dripstone_wall · 方块）

- 编号：`block:create:cut_dripstone_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_dripstone_wall` → `createbedrock:cut_dripstone_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_dripstone_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_dripstone_wall.json)。
- Java 模型入口：[cut_dripstone_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_wall_post.json)、[cut_dripstone_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_wall_side.json)、[cut_dripstone_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_dripstone_wall_side_tall.json)、[cut_dripstone_wall.json](../../../src/generated/resources/assets/create/models/item/cut_dripstone_wall.json)。
- Java 状态：[cut_dripstone_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_dripstone_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_dripstone_wall` / block：[cut_dripstone_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_dripstone_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_dripstone_wall.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_wall.json)、[cut_dripstone_wall_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_dripstone_wall_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite"></a>
## 切制花岗岩（cut_granite · 方块）

- 编号：`block:create:cut_granite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite` → `createbedrock:cut_granite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite.json)。
- Java 模型入口：[cut_granite.json](../../../src/generated/resources/assets/create/models/block/cut_granite.json)、[cut_granite.json](../../../src/generated/resources/assets/create/models/item/cut_granite.json)。
- Java 状态：[cut_granite.json](../../../src/generated/resources/assets/create/blockstates/cut_granite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite` / block：[cut_granite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_from_stone_types_granite_stonecutting.json)、[cut_granite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_granite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-brick-slab"></a>
## 切制花岗岩砖块台阶（cut_granite_brick_slab · 方块）

- 编号：`block:create:cut_granite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_brick_slab` → `createbedrock:cut_granite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_brick_slab.json)。
- Java 模型入口：[cut_granite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_granite_brick_slab.json)、[cut_granite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_granite_bricks.json)、[cut_granite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_granite_brick_slab_top.json)、[cut_granite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_granite_brick_slab.json)。
- Java 状态：[cut_granite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_brick_slab` / block：[cut_granite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_slab.json)、[cut_granite_brick_slab_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_slab_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-brick-stairs"></a>
## 切制花岗岩砖块楼梯（cut_granite_brick_stairs · 方块）

- 编号：`block:create:cut_granite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_brick_stairs` → `createbedrock:cut_granite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_brick_stairs.json)。
- Java 模型入口：[cut_granite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_granite_brick_stairs_inner.json)、[cut_granite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_granite_brick_stairs_outer.json)、[cut_granite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_granite_brick_stairs.json)、[cut_granite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_granite_brick_stairs.json)。
- Java 状态：[cut_granite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_brick_stairs` / block：[cut_granite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_stairs.json)、[cut_granite_brick_stairs_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_stairs_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-brick-wall"></a>
## 切制花岗岩砖块墙（cut_granite_brick_wall · 方块）

- 编号：`block:create:cut_granite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_brick_wall` → `createbedrock:cut_granite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_brick_wall.json)。
- Java 模型入口：[cut_granite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_granite_bricks_wall_post.json)、[cut_granite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_granite_bricks_wall_side.json)、[cut_granite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_granite_bricks_wall_side_tall.json)、[cut_granite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_granite_brick_wall.json)。
- Java 状态：[cut_granite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_brick_wall` / block：[cut_granite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_wall.json)、[cut_granite_brick_wall_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_wall_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-bricks"></a>
## 切制花岗岩砖块（cut_granite_bricks · 方块）

- 编号：`block:create:cut_granite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_bricks` → `createbedrock:cut_granite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_bricks.json)。
- Java 模型入口：[cut_granite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_granite_bricks.json)、[cut_granite_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_granite_bricks.json)。
- Java 状态：[cut_granite_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_bricks` / block：[cut_granite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_granite_brick_slab_recycling.json)、[cut_granite_bricks_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_bricks_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-slab"></a>
## 切制花岗岩台阶（cut_granite_slab · 方块）

- 编号：`block:create:cut_granite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_slab` → `createbedrock:cut_granite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_slab.json)。
- Java 模型入口：[cut_granite_slab.json](../../../src/generated/resources/assets/create/models/block/cut_granite_slab.json)、[cut_granite.json](../../../src/generated/resources/assets/create/models/block/cut_granite.json)、[cut_granite_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_granite_slab_top.json)、[cut_granite_slab.json](../../../src/generated/resources/assets/create/models/item/cut_granite_slab.json)。
- Java 状态：[cut_granite_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_slab` / block：[cut_granite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_slab.json](../../../src/generated/resources/data/create/recipe/cut_granite_slab.json)、[cut_granite_slab_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_slab_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-stairs"></a>
## 切制花岗岩楼梯（cut_granite_stairs · 方块）

- 编号：`block:create:cut_granite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_stairs` → `createbedrock:cut_granite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_stairs.json)。
- Java 模型入口：[cut_granite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_granite_stairs_inner.json)、[cut_granite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_granite_stairs_outer.json)、[cut_granite_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_granite_stairs.json)、[cut_granite_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_granite_stairs.json)。
- Java 状态：[cut_granite_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_stairs` / block：[cut_granite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_stairs.json](../../../src/generated/resources/data/create/recipe/cut_granite_stairs.json)、[cut_granite_stairs_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_stairs_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-granite-wall"></a>
## 切制花岗岩墙（cut_granite_wall · 方块）

- 编号：`block:create:cut_granite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_granite_wall` → `createbedrock:cut_granite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_granite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_granite_wall.json)。
- Java 模型入口：[cut_granite_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_granite_wall_post.json)、[cut_granite_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_granite_wall_side.json)、[cut_granite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_granite_wall_side_tall.json)、[cut_granite_wall.json](../../../src/generated/resources/assets/create/models/item/cut_granite_wall.json)。
- Java 状态：[cut_granite_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_granite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_granite_wall` / block：[cut_granite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_granite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_granite_wall.json](../../../src/generated/resources/data/create/recipe/cut_granite_wall.json)、[cut_granite_wall_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_granite_wall_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone"></a>
## 切制石灰岩（cut_limestone · 方块）

- 编号：`block:create:cut_limestone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone` → `createbedrock:cut_limestone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone.json)。
- Java 模型入口：[cut_limestone.json](../../../src/generated/resources/assets/create/models/block/cut_limestone.json)、[cut_limestone.json](../../../src/generated/resources/assets/create/models/item/cut_limestone.json)。
- Java 状态：[cut_limestone.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone` / block：[cut_limestone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_from_stone_types_limestone_stonecutting.json)、[cut_limestone_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_limestone_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-brick-slab"></a>
## 切制石灰岩砖块台阶（cut_limestone_brick_slab · 方块）

- 编号：`block:create:cut_limestone_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_brick_slab` → `createbedrock:cut_limestone_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_brick_slab.json)。
- Java 模型入口：[cut_limestone_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_brick_slab.json)、[cut_limestone_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_bricks.json)、[cut_limestone_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_brick_slab_top.json)、[cut_limestone_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_brick_slab.json)。
- Java 状态：[cut_limestone_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_brick_slab` / block：[cut_limestone_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_slab.json)、[cut_limestone_brick_slab_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_slab_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
