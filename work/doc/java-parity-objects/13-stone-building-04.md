# 石材与建筑形状：逐对象改造方案 4

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [切制石灰岩砖块楼梯（cut_limestone_brick_stairs · 方块）](#object-block-create-cut-limestone-brick-stairs)
- [切制石灰岩砖块墙（cut_limestone_brick_wall · 方块）](#object-block-create-cut-limestone-brick-wall)
- [切制石灰岩砖块（cut_limestone_bricks · 方块）](#object-block-create-cut-limestone-bricks)
- [切制石灰岩台阶（cut_limestone_slab · 方块）](#object-block-create-cut-limestone-slab)
- [切制石灰岩楼梯（cut_limestone_stairs · 方块）](#object-block-create-cut-limestone-stairs)
- [切制石灰岩墙（cut_limestone_wall · 方块）](#object-block-create-cut-limestone-wall)
- [切制赭金砂（cut_ochrum · 方块）](#object-block-create-cut-ochrum)
- [切制赭金砂砖块台阶（cut_ochrum_brick_slab · 方块）](#object-block-create-cut-ochrum-brick-slab)
- [切制赭金砂砖块楼梯（cut_ochrum_brick_stairs · 方块）](#object-block-create-cut-ochrum-brick-stairs)
- [切制赭金砂砖块墙（cut_ochrum_brick_wall · 方块）](#object-block-create-cut-ochrum-brick-wall)
- [切制赭金砂砖块（cut_ochrum_bricks · 方块）](#object-block-create-cut-ochrum-bricks)
- [切制赭金砂台阶（cut_ochrum_slab · 方块）](#object-block-create-cut-ochrum-slab)
- [切制赭金砂楼梯（cut_ochrum_stairs · 方块）](#object-block-create-cut-ochrum-stairs)
- [切制赭金砂墙（cut_ochrum_wall · 方块）](#object-block-create-cut-ochrum-wall)
- [切制焦黑熔渣（cut_scorchia · 方块）](#object-block-create-cut-scorchia)
- [切制焦黑熔渣砖块台阶（cut_scorchia_brick_slab · 方块）](#object-block-create-cut-scorchia-brick-slab)
- [切制焦黑熔渣砖块楼梯（cut_scorchia_brick_stairs · 方块）](#object-block-create-cut-scorchia-brick-stairs)
- [切制焦黑熔渣砖块墙（cut_scorchia_brick_wall · 方块）](#object-block-create-cut-scorchia-brick-wall)
- [切制焦黑熔渣砖块（cut_scorchia_bricks · 方块）](#object-block-create-cut-scorchia-bricks)
- [切制焦黑熔渣台阶（cut_scorchia_slab · 方块）](#object-block-create-cut-scorchia-slab)
- [切制焦黑熔渣楼梯（cut_scorchia_stairs · 方块）](#object-block-create-cut-scorchia-stairs)
- [切制焦黑熔渣墙（cut_scorchia_wall · 方块）](#object-block-create-cut-scorchia-wall)
- [切制熔渣（cut_scoria · 方块）](#object-block-create-cut-scoria)
- [切制熔渣砖块台阶（cut_scoria_brick_slab · 方块）](#object-block-create-cut-scoria-brick-slab)

<a id="object-block-create-cut-limestone-brick-stairs"></a>
## 切制石灰岩砖块楼梯（cut_limestone_brick_stairs · 方块）

- 编号：`block:create:cut_limestone_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_brick_stairs` → `createbedrock:cut_limestone_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_brick_stairs.json)。
- Java 模型入口：[cut_limestone_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_brick_stairs_inner.json)、[cut_limestone_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_brick_stairs_outer.json)、[cut_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_brick_stairs.json)、[cut_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_brick_stairs.json)。
- Java 状态：[cut_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_brick_stairs` / block：[cut_limestone_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_stairs.json)、[cut_limestone_brick_stairs_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_stairs_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-brick-wall"></a>
## 切制石灰岩砖块墙（cut_limestone_brick_wall · 方块）

- 编号：`block:create:cut_limestone_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_brick_wall` → `createbedrock:cut_limestone_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_brick_wall.json)。
- Java 模型入口：[cut_limestone_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_bricks_wall_post.json)、[cut_limestone_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_bricks_wall_side.json)、[cut_limestone_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_bricks_wall_side_tall.json)、[cut_limestone_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_brick_wall.json)。
- Java 状态：[cut_limestone_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_brick_wall` / block：[cut_limestone_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_wall.json)、[cut_limestone_brick_wall_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_wall_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-bricks"></a>
## 切制石灰岩砖块（cut_limestone_bricks · 方块）

- 编号：`block:create:cut_limestone_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_bricks` → `createbedrock:cut_limestone_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_bricks.json)。
- Java 模型入口：[cut_limestone_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_bricks.json)、[cut_limestone_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_bricks.json)。
- Java 状态：[cut_limestone_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_bricks` / block：[cut_limestone_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_limestone_brick_slab_recycling.json)、[cut_limestone_bricks_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_bricks_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-slab"></a>
## 切制石灰岩台阶（cut_limestone_slab · 方块）

- 编号：`block:create:cut_limestone_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_slab` → `createbedrock:cut_limestone_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_slab.json)。
- Java 模型入口：[cut_limestone_slab.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_slab.json)、[cut_limestone.json](../../../src/generated/resources/assets/create/models/block/cut_limestone.json)、[cut_limestone_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_slab_top.json)、[cut_limestone_slab.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_slab.json)。
- Java 状态：[cut_limestone_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_slab` / block：[cut_limestone_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_slab.json](../../../src/generated/resources/data/create/recipe/cut_limestone_slab.json)、[cut_limestone_slab_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_slab_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-stairs"></a>
## 切制石灰岩楼梯（cut_limestone_stairs · 方块）

- 编号：`block:create:cut_limestone_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_stairs` → `createbedrock:cut_limestone_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_stairs.json)。
- Java 模型入口：[cut_limestone_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_stairs_inner.json)、[cut_limestone_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_stairs_outer.json)、[cut_limestone_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_stairs.json)、[cut_limestone_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_stairs.json)。
- Java 状态：[cut_limestone_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_stairs` / block：[cut_limestone_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_stairs.json](../../../src/generated/resources/data/create/recipe/cut_limestone_stairs.json)、[cut_limestone_stairs_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_stairs_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-limestone-wall"></a>
## 切制石灰岩墙（cut_limestone_wall · 方块）

- 编号：`block:create:cut_limestone_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_limestone_wall` → `createbedrock:cut_limestone_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_limestone_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_limestone_wall.json)。
- Java 模型入口：[cut_limestone_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_wall_post.json)、[cut_limestone_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_wall_side.json)、[cut_limestone_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_limestone_wall_side_tall.json)、[cut_limestone_wall.json](../../../src/generated/resources/assets/create/models/item/cut_limestone_wall.json)。
- Java 状态：[cut_limestone_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_limestone_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_limestone_wall` / block：[cut_limestone_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_limestone_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_limestone_wall.json](../../../src/generated/resources/data/create/recipe/cut_limestone_wall.json)、[cut_limestone_wall_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_limestone_wall_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum"></a>
## 切制赭金砂（cut_ochrum · 方块）

- 编号：`block:create:cut_ochrum`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum` → `createbedrock:cut_ochrum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum.json)。
- Java 模型入口：[cut_ochrum.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum.json)、[cut_ochrum.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum.json)。
- Java 状态：[cut_ochrum.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum` / block：[cut_ochrum.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_from_stone_types_ochrum_stonecutting.json)、[cut_ochrum_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-brick-slab"></a>
## 切制赭金砂砖块台阶（cut_ochrum_brick_slab · 方块）

- 编号：`block:create:cut_ochrum_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_brick_slab` → `createbedrock:cut_ochrum_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_brick_slab.json)。
- Java 模型入口：[cut_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_brick_slab.json)、[cut_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_bricks.json)、[cut_ochrum_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_brick_slab_top.json)、[cut_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_brick_slab.json)。
- Java 状态：[cut_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_brick_slab` / block：[cut_ochrum_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_slab.json)、[cut_ochrum_brick_slab_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_slab_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-brick-stairs"></a>
## 切制赭金砂砖块楼梯（cut_ochrum_brick_stairs · 方块）

- 编号：`block:create:cut_ochrum_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_brick_stairs` → `createbedrock:cut_ochrum_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_brick_stairs.json)。
- Java 模型入口：[cut_ochrum_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_brick_stairs_inner.json)、[cut_ochrum_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_brick_stairs_outer.json)、[cut_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_brick_stairs.json)、[cut_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_brick_stairs.json)。
- Java 状态：[cut_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_brick_stairs` / block：[cut_ochrum_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_stairs.json)、[cut_ochrum_brick_stairs_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_stairs_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-brick-wall"></a>
## 切制赭金砂砖块墙（cut_ochrum_brick_wall · 方块）

- 编号：`block:create:cut_ochrum_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_brick_wall` → `createbedrock:cut_ochrum_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_brick_wall.json)。
- Java 模型入口：[cut_ochrum_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_bricks_wall_post.json)、[cut_ochrum_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_bricks_wall_side.json)、[cut_ochrum_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_bricks_wall_side_tall.json)、[cut_ochrum_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_brick_wall.json)。
- Java 状态：[cut_ochrum_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_brick_wall` / block：[cut_ochrum_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_wall.json)、[cut_ochrum_brick_wall_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_wall_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-bricks"></a>
## 切制赭金砂砖块（cut_ochrum_bricks · 方块）

- 编号：`block:create:cut_ochrum_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_bricks` → `createbedrock:cut_ochrum_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_bricks.json)。
- Java 模型入口：[cut_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_bricks.json)、[cut_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_bricks.json)。
- Java 状态：[cut_ochrum_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_bricks` / block：[cut_ochrum_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_brick_slab_recycling.json)、[cut_ochrum_bricks_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_bricks_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-slab"></a>
## 切制赭金砂台阶（cut_ochrum_slab · 方块）

- 编号：`block:create:cut_ochrum_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_slab` → `createbedrock:cut_ochrum_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_slab.json)。
- Java 模型入口：[cut_ochrum_slab.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_slab.json)、[cut_ochrum.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum.json)、[cut_ochrum_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_slab_top.json)、[cut_ochrum_slab.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_slab.json)。
- Java 状态：[cut_ochrum_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_slab` / block：[cut_ochrum_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_slab.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_slab.json)、[cut_ochrum_slab_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_slab_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-stairs"></a>
## 切制赭金砂楼梯（cut_ochrum_stairs · 方块）

- 编号：`block:create:cut_ochrum_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_stairs` → `createbedrock:cut_ochrum_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_stairs.json)。
- Java 模型入口：[cut_ochrum_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_stairs_inner.json)、[cut_ochrum_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_stairs_outer.json)、[cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_stairs.json)、[cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_stairs.json)。
- Java 状态：[cut_ochrum_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_stairs` / block：[cut_ochrum_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_stairs.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_stairs.json)、[cut_ochrum_stairs_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_stairs_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-ochrum-wall"></a>
## 切制赭金砂墙（cut_ochrum_wall · 方块）

- 编号：`block:create:cut_ochrum_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_ochrum_wall` → `createbedrock:cut_ochrum_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_ochrum_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_ochrum_wall.json)。
- Java 模型入口：[cut_ochrum_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_wall_post.json)、[cut_ochrum_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_wall_side.json)、[cut_ochrum_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_ochrum_wall_side_tall.json)、[cut_ochrum_wall.json](../../../src/generated/resources/assets/create/models/item/cut_ochrum_wall.json)。
- Java 状态：[cut_ochrum_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_ochrum_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_ochrum_wall` / block：[cut_ochrum_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_ochrum_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_ochrum_wall.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_wall.json)、[cut_ochrum_wall_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_ochrum_wall_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia"></a>
## 切制焦黑熔渣（cut_scorchia · 方块）

- 编号：`block:create:cut_scorchia`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia` → `createbedrock:cut_scorchia`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia.json)。
- Java 模型入口：[cut_scorchia.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia.json)、[cut_scorchia.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia.json)。
- Java 状态：[cut_scorchia.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia` / block：[cut_scorchia.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_from_stone_types_scorchia_stonecutting.json)、[cut_scorchia_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-brick-slab"></a>
## 切制焦黑熔渣砖块台阶（cut_scorchia_brick_slab · 方块）

- 编号：`block:create:cut_scorchia_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_brick_slab` → `createbedrock:cut_scorchia_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_brick_slab.json)。
- Java 模型入口：[cut_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_brick_slab.json)、[cut_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_bricks.json)、[cut_scorchia_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_brick_slab_top.json)、[cut_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_brick_slab.json)。
- Java 状态：[cut_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_brick_slab` / block：[cut_scorchia_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_slab.json)、[cut_scorchia_brick_slab_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_slab_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-brick-stairs"></a>
## 切制焦黑熔渣砖块楼梯（cut_scorchia_brick_stairs · 方块）

- 编号：`block:create:cut_scorchia_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_brick_stairs` → `createbedrock:cut_scorchia_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_brick_stairs.json)。
- Java 模型入口：[cut_scorchia_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_brick_stairs_inner.json)、[cut_scorchia_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_brick_stairs_outer.json)、[cut_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_brick_stairs.json)、[cut_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_brick_stairs.json)。
- Java 状态：[cut_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_brick_stairs` / block：[cut_scorchia_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_stairs.json)、[cut_scorchia_brick_stairs_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_stairs_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-brick-wall"></a>
## 切制焦黑熔渣砖块墙（cut_scorchia_brick_wall · 方块）

- 编号：`block:create:cut_scorchia_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_brick_wall` → `createbedrock:cut_scorchia_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_brick_wall.json)。
- Java 模型入口：[cut_scorchia_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_bricks_wall_post.json)、[cut_scorchia_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_bricks_wall_side.json)、[cut_scorchia_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_bricks_wall_side_tall.json)、[cut_scorchia_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_brick_wall.json)。
- Java 状态：[cut_scorchia_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_brick_wall` / block：[cut_scorchia_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_wall.json)、[cut_scorchia_brick_wall_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_wall_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-bricks"></a>
## 切制焦黑熔渣砖块（cut_scorchia_bricks · 方块）

- 编号：`block:create:cut_scorchia_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_bricks` → `createbedrock:cut_scorchia_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_bricks.json)。
- Java 模型入口：[cut_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_bricks.json)、[cut_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_bricks.json)。
- Java 状态：[cut_scorchia_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_bricks` / block：[cut_scorchia_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_brick_slab_recycling.json)、[cut_scorchia_bricks_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_bricks_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-slab"></a>
## 切制焦黑熔渣台阶（cut_scorchia_slab · 方块）

- 编号：`block:create:cut_scorchia_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_slab` → `createbedrock:cut_scorchia_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_slab.json)。
- Java 模型入口：[cut_scorchia_slab.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_slab.json)、[cut_scorchia.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia.json)、[cut_scorchia_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_slab_top.json)、[cut_scorchia_slab.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_slab.json)。
- Java 状态：[cut_scorchia_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_slab` / block：[cut_scorchia_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_slab.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_slab.json)、[cut_scorchia_slab_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_slab_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-stairs"></a>
## 切制焦黑熔渣楼梯（cut_scorchia_stairs · 方块）

- 编号：`block:create:cut_scorchia_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_stairs` → `createbedrock:cut_scorchia_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_stairs.json)。
- Java 模型入口：[cut_scorchia_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_stairs_inner.json)、[cut_scorchia_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_stairs_outer.json)、[cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_stairs.json)、[cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_stairs.json)。
- Java 状态：[cut_scorchia_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_stairs` / block：[cut_scorchia_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_stairs.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_stairs.json)、[cut_scorchia_stairs_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_stairs_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scorchia-wall"></a>
## 切制焦黑熔渣墙（cut_scorchia_wall · 方块）

- 编号：`block:create:cut_scorchia_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scorchia_wall` → `createbedrock:cut_scorchia_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scorchia_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scorchia_wall.json)。
- Java 模型入口：[cut_scorchia_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_wall_post.json)、[cut_scorchia_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_wall_side.json)、[cut_scorchia_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_scorchia_wall_side_tall.json)、[cut_scorchia_wall.json](../../../src/generated/resources/assets/create/models/item/cut_scorchia_wall.json)。
- Java 状态：[cut_scorchia_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_scorchia_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scorchia_wall` / block：[cut_scorchia_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scorchia_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scorchia_wall.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_wall.json)、[cut_scorchia_wall_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scorchia_wall_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria"></a>
## 切制熔渣（cut_scoria · 方块）

- 编号：`block:create:cut_scoria`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria` → `createbedrock:cut_scoria`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria.json)。
- Java 模型入口：[cut_scoria.json](../../../src/generated/resources/assets/create/models/block/cut_scoria.json)、[cut_scoria.json](../../../src/generated/resources/assets/create/models/item/cut_scoria.json)。
- Java 状态：[cut_scoria.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria` / block：[cut_scoria.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_from_stone_types_scoria_stonecutting.json)、[cut_scoria_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_scoria_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-brick-slab"></a>
## 切制熔渣砖块台阶（cut_scoria_brick_slab · 方块）

- 编号：`block:create:cut_scoria_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_brick_slab` → `createbedrock:cut_scoria_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_brick_slab.json)。
- Java 模型入口：[cut_scoria_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_brick_slab.json)、[cut_scoria_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_bricks.json)、[cut_scoria_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_brick_slab_top.json)、[cut_scoria_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_brick_slab.json)。
- Java 状态：[cut_scoria_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_brick_slab` / block：[cut_scoria_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_slab.json)、[cut_scoria_brick_slab_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_slab_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
