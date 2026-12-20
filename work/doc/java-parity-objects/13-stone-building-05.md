# 石材与建筑形状：逐对象改造方案 5

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [切制熔渣砖块楼梯（cut_scoria_brick_stairs · 方块）](#object-block-create-cut-scoria-brick-stairs)
- [切制熔渣砖块墙（cut_scoria_brick_wall · 方块）](#object-block-create-cut-scoria-brick-wall)
- [切制熔渣砖块（cut_scoria_bricks · 方块）](#object-block-create-cut-scoria-bricks)
- [切制熔渣台阶（cut_scoria_slab · 方块）](#object-block-create-cut-scoria-slab)
- [切制熔渣楼梯（cut_scoria_stairs · 方块）](#object-block-create-cut-scoria-stairs)
- [切制熔渣墙（cut_scoria_wall · 方块）](#object-block-create-cut-scoria-wall)
- [切制凝灰岩（cut_tuff · 方块）](#object-block-create-cut-tuff)
- [切制凝灰岩砖块台阶（cut_tuff_brick_slab · 方块）](#object-block-create-cut-tuff-brick-slab)
- [切制凝灰岩砖块楼梯（cut_tuff_brick_stairs · 方块）](#object-block-create-cut-tuff-brick-stairs)
- [切制凝灰岩砖块墙（cut_tuff_brick_wall · 方块）](#object-block-create-cut-tuff-brick-wall)
- [切制凝灰岩砖块（cut_tuff_bricks · 方块）](#object-block-create-cut-tuff-bricks)
- [切制凝灰岩台阶（cut_tuff_slab · 方块）](#object-block-create-cut-tuff-slab)
- [切制凝灰岩楼梯（cut_tuff_stairs · 方块）](#object-block-create-cut-tuff-stairs)
- [切制凝灰岩墙（cut_tuff_wall · 方块）](#object-block-create-cut-tuff-wall)
- [切制辉绿岩（cut_veridium · 方块）](#object-block-create-cut-veridium)
- [切制辉绿岩砖块台阶（cut_veridium_brick_slab · 方块）](#object-block-create-cut-veridium-brick-slab)
- [切制辉绿岩砖块楼梯（cut_veridium_brick_stairs · 方块）](#object-block-create-cut-veridium-brick-stairs)
- [切制辉绿岩砖块墙（cut_veridium_brick_wall · 方块）](#object-block-create-cut-veridium-brick-wall)
- [切制辉绿岩砖块（cut_veridium_bricks · 方块）](#object-block-create-cut-veridium-bricks)
- [切制辉绿岩台阶（cut_veridium_slab · 方块）](#object-block-create-cut-veridium-slab)
- [切制辉绿岩楼梯（cut_veridium_stairs · 方块）](#object-block-create-cut-veridium-stairs)
- [切制辉绿岩墙（cut_veridium_wall · 方块）](#object-block-create-cut-veridium-wall)
- [深板岩柱（deepslate_pillar · 方块）](#object-block-create-deepslate-pillar)
- [深层锌矿石（deepslate_zinc_ore · 方块）](#object-block-create-deepslate-zinc-ore)

<a id="object-block-create-cut-scoria-brick-stairs"></a>
## 切制熔渣砖块楼梯（cut_scoria_brick_stairs · 方块）

- 编号：`block:create:cut_scoria_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_brick_stairs` → `createbedrock:cut_scoria_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_brick_stairs.json)。
- Java 模型入口：[cut_scoria_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_brick_stairs_inner.json)、[cut_scoria_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_brick_stairs_outer.json)、[cut_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_brick_stairs.json)、[cut_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_brick_stairs.json)。
- Java 状态：[cut_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_brick_stairs` / block：[cut_scoria_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_stairs.json)、[cut_scoria_brick_stairs_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_stairs_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-brick-wall"></a>
## 切制熔渣砖块墙（cut_scoria_brick_wall · 方块）

- 编号：`block:create:cut_scoria_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_brick_wall` → `createbedrock:cut_scoria_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_brick_wall.json)。
- Java 模型入口：[cut_scoria_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_bricks_wall_post.json)、[cut_scoria_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_bricks_wall_side.json)、[cut_scoria_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_bricks_wall_side_tall.json)、[cut_scoria_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_brick_wall.json)。
- Java 状态：[cut_scoria_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_brick_wall` / block：[cut_scoria_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_wall.json)、[cut_scoria_brick_wall_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_wall_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-bricks"></a>
## 切制熔渣砖块（cut_scoria_bricks · 方块）

- 编号：`block:create:cut_scoria_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_bricks` → `createbedrock:cut_scoria_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_bricks.json)。
- Java 模型入口：[cut_scoria_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_bricks.json)、[cut_scoria_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_bricks.json)。
- Java 状态：[cut_scoria_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_bricks` / block：[cut_scoria_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_scoria_brick_slab_recycling.json)、[cut_scoria_bricks_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_bricks_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-slab"></a>
## 切制熔渣台阶（cut_scoria_slab · 方块）

- 编号：`block:create:cut_scoria_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_slab` → `createbedrock:cut_scoria_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_slab.json)。
- Java 模型入口：[cut_scoria_slab.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_slab.json)、[cut_scoria.json](../../../src/generated/resources/assets/create/models/block/cut_scoria.json)、[cut_scoria_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_slab_top.json)、[cut_scoria_slab.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_slab.json)。
- Java 状态：[cut_scoria_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_slab` / block：[cut_scoria_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_slab.json](../../../src/generated/resources/data/create/recipe/cut_scoria_slab.json)、[cut_scoria_slab_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_slab_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-stairs"></a>
## 切制熔渣楼梯（cut_scoria_stairs · 方块）

- 编号：`block:create:cut_scoria_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_stairs` → `createbedrock:cut_scoria_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_stairs.json)。
- Java 模型入口：[cut_scoria_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_stairs_inner.json)、[cut_scoria_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_stairs_outer.json)、[cut_scoria_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_stairs.json)、[cut_scoria_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_stairs.json)。
- Java 状态：[cut_scoria_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_stairs` / block：[cut_scoria_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_stairs.json](../../../src/generated/resources/data/create/recipe/cut_scoria_stairs.json)、[cut_scoria_stairs_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_stairs_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-scoria-wall"></a>
## 切制熔渣墙（cut_scoria_wall · 方块）

- 编号：`block:create:cut_scoria_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_scoria_wall` → `createbedrock:cut_scoria_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_scoria_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_scoria_wall.json)。
- Java 模型入口：[cut_scoria_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_wall_post.json)、[cut_scoria_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_wall_side.json)、[cut_scoria_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_scoria_wall_side_tall.json)、[cut_scoria_wall.json](../../../src/generated/resources/assets/create/models/item/cut_scoria_wall.json)。
- Java 状态：[cut_scoria_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_scoria_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_scoria_wall` / block：[cut_scoria_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_scoria_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_scoria_wall.json](../../../src/generated/resources/data/create/recipe/cut_scoria_wall.json)、[cut_scoria_wall_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_scoria_wall_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff"></a>
## 切制凝灰岩（cut_tuff · 方块）

- 编号：`block:create:cut_tuff`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff` → `createbedrock:cut_tuff`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff.json)。
- Java 模型入口：[cut_tuff.json](../../../src/generated/resources/assets/create/models/block/cut_tuff.json)、[cut_tuff.json](../../../src/generated/resources/assets/create/models/item/cut_tuff.json)。
- Java 状态：[cut_tuff.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff` / block：[cut_tuff.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_from_stone_types_tuff_stonecutting.json)、[cut_tuff_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_tuff_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-brick-slab"></a>
## 切制凝灰岩砖块台阶（cut_tuff_brick_slab · 方块）

- 编号：`block:create:cut_tuff_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_brick_slab` → `createbedrock:cut_tuff_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_brick_slab.json)。
- Java 模型入口：[cut_tuff_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_brick_slab.json)、[cut_tuff_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_bricks.json)、[cut_tuff_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_brick_slab_top.json)、[cut_tuff_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_brick_slab.json)。
- Java 状态：[cut_tuff_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_brick_slab` / block：[cut_tuff_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_slab.json)、[cut_tuff_brick_slab_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_slab_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-brick-stairs"></a>
## 切制凝灰岩砖块楼梯（cut_tuff_brick_stairs · 方块）

- 编号：`block:create:cut_tuff_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_brick_stairs` → `createbedrock:cut_tuff_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_brick_stairs.json)。
- Java 模型入口：[cut_tuff_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_brick_stairs_inner.json)、[cut_tuff_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_brick_stairs_outer.json)、[cut_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_brick_stairs.json)、[cut_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_brick_stairs.json)。
- Java 状态：[cut_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_brick_stairs` / block：[cut_tuff_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_stairs.json)、[cut_tuff_brick_stairs_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_stairs_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-brick-wall"></a>
## 切制凝灰岩砖块墙（cut_tuff_brick_wall · 方块）

- 编号：`block:create:cut_tuff_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_brick_wall` → `createbedrock:cut_tuff_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_brick_wall.json)。
- Java 模型入口：[cut_tuff_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_bricks_wall_post.json)、[cut_tuff_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_bricks_wall_side.json)、[cut_tuff_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_bricks_wall_side_tall.json)、[cut_tuff_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_brick_wall.json)。
- Java 状态：[cut_tuff_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_brick_wall` / block：[cut_tuff_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_wall.json)、[cut_tuff_brick_wall_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_wall_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-bricks"></a>
## 切制凝灰岩砖块（cut_tuff_bricks · 方块）

- 编号：`block:create:cut_tuff_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_bricks` → `createbedrock:cut_tuff_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_bricks.json)。
- Java 模型入口：[cut_tuff_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_bricks.json)、[cut_tuff_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_bricks.json)。
- Java 状态：[cut_tuff_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_bricks` / block：[cut_tuff_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_tuff_brick_slab_recycling.json)、[cut_tuff_bricks_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_bricks_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-slab"></a>
## 切制凝灰岩台阶（cut_tuff_slab · 方块）

- 编号：`block:create:cut_tuff_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_slab` → `createbedrock:cut_tuff_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_slab.json)。
- Java 模型入口：[cut_tuff_slab.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_slab.json)、[cut_tuff.json](../../../src/generated/resources/assets/create/models/block/cut_tuff.json)、[cut_tuff_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_slab_top.json)、[cut_tuff_slab.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_slab.json)。
- Java 状态：[cut_tuff_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_slab` / block：[cut_tuff_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_slab.json](../../../src/generated/resources/data/create/recipe/cut_tuff_slab.json)、[cut_tuff_slab_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_slab_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-stairs"></a>
## 切制凝灰岩楼梯（cut_tuff_stairs · 方块）

- 编号：`block:create:cut_tuff_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_stairs` → `createbedrock:cut_tuff_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_stairs.json)。
- Java 模型入口：[cut_tuff_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_stairs_inner.json)、[cut_tuff_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_stairs_outer.json)、[cut_tuff_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_stairs.json)、[cut_tuff_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_stairs.json)。
- Java 状态：[cut_tuff_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_stairs` / block：[cut_tuff_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_stairs.json](../../../src/generated/resources/data/create/recipe/cut_tuff_stairs.json)、[cut_tuff_stairs_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_stairs_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-tuff-wall"></a>
## 切制凝灰岩墙（cut_tuff_wall · 方块）

- 编号：`block:create:cut_tuff_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_tuff_wall` → `createbedrock:cut_tuff_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_tuff_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_tuff_wall.json)。
- Java 模型入口：[cut_tuff_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_wall_post.json)、[cut_tuff_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_wall_side.json)、[cut_tuff_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_tuff_wall_side_tall.json)、[cut_tuff_wall.json](../../../src/generated/resources/assets/create/models/item/cut_tuff_wall.json)。
- Java 状态：[cut_tuff_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_tuff_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_tuff_wall` / block：[cut_tuff_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_tuff_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_tuff_wall.json](../../../src/generated/resources/data/create/recipe/cut_tuff_wall.json)、[cut_tuff_wall_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_tuff_wall_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium"></a>
## 切制辉绿岩（cut_veridium · 方块）

- 编号：`block:create:cut_veridium`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium` → `createbedrock:cut_veridium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium.json)。
- Java 模型入口：[cut_veridium.json](../../../src/generated/resources/assets/create/models/block/cut_veridium.json)、[cut_veridium.json](../../../src/generated/resources/assets/create/models/item/cut_veridium.json)。
- Java 状态：[cut_veridium.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium` / block：[cut_veridium.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_from_stone_types_veridium_stonecutting.json)、[cut_veridium_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_veridium_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-brick-slab"></a>
## 切制辉绿岩砖块台阶（cut_veridium_brick_slab · 方块）

- 编号：`block:create:cut_veridium_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_brick_slab` → `createbedrock:cut_veridium_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_brick_slab.json)。
- Java 模型入口：[cut_veridium_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_brick_slab.json)、[cut_veridium_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_bricks.json)、[cut_veridium_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_brick_slab_top.json)、[cut_veridium_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_brick_slab.json)。
- Java 状态：[cut_veridium_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_brick_slab` / block：[cut_veridium_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_slab.json)、[cut_veridium_brick_slab_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_slab_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-brick-stairs"></a>
## 切制辉绿岩砖块楼梯（cut_veridium_brick_stairs · 方块）

- 编号：`block:create:cut_veridium_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_brick_stairs` → `createbedrock:cut_veridium_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_brick_stairs.json)。
- Java 模型入口：[cut_veridium_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_brick_stairs_inner.json)、[cut_veridium_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_brick_stairs_outer.json)、[cut_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_brick_stairs.json)、[cut_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_brick_stairs.json)。
- Java 状态：[cut_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_brick_stairs` / block：[cut_veridium_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_stairs.json)、[cut_veridium_brick_stairs_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_stairs_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-brick-wall"></a>
## 切制辉绿岩砖块墙（cut_veridium_brick_wall · 方块）

- 编号：`block:create:cut_veridium_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_brick_wall` → `createbedrock:cut_veridium_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_brick_wall.json)。
- Java 模型入口：[cut_veridium_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_bricks_wall_post.json)、[cut_veridium_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_bricks_wall_side.json)、[cut_veridium_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_bricks_wall_side_tall.json)、[cut_veridium_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_brick_wall.json)。
- Java 状态：[cut_veridium_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_brick_wall` / block：[cut_veridium_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_wall.json)、[cut_veridium_brick_wall_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_wall_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-bricks"></a>
## 切制辉绿岩砖块（cut_veridium_bricks · 方块）

- 编号：`block:create:cut_veridium_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_bricks` → `createbedrock:cut_veridium_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_bricks.json)。
- Java 模型入口：[cut_veridium_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_bricks.json)、[cut_veridium_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_bricks.json)。
- Java 状态：[cut_veridium_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_bricks` / block：[cut_veridium_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_veridium_brick_slab_recycling.json)、[cut_veridium_bricks_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_bricks_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-slab"></a>
## 切制辉绿岩台阶（cut_veridium_slab · 方块）

- 编号：`block:create:cut_veridium_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_slab` → `createbedrock:cut_veridium_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_slab.json)。
- Java 模型入口：[cut_veridium_slab.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_slab.json)、[cut_veridium.json](../../../src/generated/resources/assets/create/models/block/cut_veridium.json)、[cut_veridium_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_slab_top.json)、[cut_veridium_slab.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_slab.json)。
- Java 状态：[cut_veridium_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_slab` / block：[cut_veridium_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_slab.json](../../../src/generated/resources/data/create/recipe/cut_veridium_slab.json)、[cut_veridium_slab_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_slab_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-stairs"></a>
## 切制辉绿岩楼梯（cut_veridium_stairs · 方块）

- 编号：`block:create:cut_veridium_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_stairs` → `createbedrock:cut_veridium_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_stairs.json)。
- Java 模型入口：[cut_veridium_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_stairs_inner.json)、[cut_veridium_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_stairs_outer.json)、[cut_veridium_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_stairs.json)、[cut_veridium_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_stairs.json)。
- Java 状态：[cut_veridium_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_stairs` / block：[cut_veridium_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_stairs.json](../../../src/generated/resources/data/create/recipe/cut_veridium_stairs.json)、[cut_veridium_stairs_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_stairs_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-veridium-wall"></a>
## 切制辉绿岩墙（cut_veridium_wall · 方块）

- 编号：`block:create:cut_veridium_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_veridium_wall` → `createbedrock:cut_veridium_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_veridium_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_veridium_wall.json)。
- Java 模型入口：[cut_veridium_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_wall_post.json)、[cut_veridium_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_wall_side.json)、[cut_veridium_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_veridium_wall_side_tall.json)、[cut_veridium_wall.json](../../../src/generated/resources/assets/create/models/item/cut_veridium_wall.json)。
- Java 状态：[cut_veridium_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_veridium_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_veridium_wall` / block：[cut_veridium_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_veridium_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_veridium_wall.json](../../../src/generated/resources/data/create/recipe/cut_veridium_wall.json)、[cut_veridium_wall_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_veridium_wall_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-deepslate-pillar"></a>
## 深板岩柱（deepslate_pillar · 方块）

- 编号：`block:create:deepslate_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:deepslate_pillar` → `createbedrock:deepslate_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[deepslate_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/deepslate_pillar.json)。
- Java 模型入口：[deepslate_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/deepslate_pillar_horizontal.json)、[deepslate_pillar.json](../../../src/generated/resources/assets/create/models/block/deepslate_pillar.json)、[deepslate_pillar.json](../../../src/generated/resources/assets/create/models/item/deepslate_pillar.json)。
- Java 状态：[deepslate_pillar.json](../../../src/generated/resources/assets/create/blockstates/deepslate_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:deepslate_pillar` / block：[deepslate_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/deepslate_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[deepslate_pillar_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/deepslate_pillar_from_stone_types_deepslate_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-deepslate-zinc-ore"></a>
## 深层锌矿石（deepslate_zinc_ore · 方块）

- 编号：`block:create:deepslate_zinc_ore`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:deepslate_zinc_ore` → `createbedrock:deepslate_zinc_ore`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[deepslate_zinc_ore.json](../../../src/generated/resources/data/create/.wiki/block_info/deepslate_zinc_ore.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[deepslate_zinc_ore.json](../../../src/generated/resources/assets/create/models/block/deepslate_zinc_ore.json)、[deepslate_zinc_ore.json](../../../src/generated/resources/assets/create/models/item/deepslate_zinc_ore.json)。
- Java 状态：[deepslate_zinc_ore.json](../../../src/generated/resources/assets/create/blockstates/deepslate_zinc_ore.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:deepslate_zinc_ore` / block：[deepslate_zinc_ore.json](../../../bedrock/behavior_pack/blocks/deepslate_zinc_ore.json)；几何引用 `geometry.createbedrock.deepslate_zinc_ore`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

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
