# 石材与建筑形状：逐对象改造方案 10

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [绯红岩小砖块（small_crimsite_bricks · 方块）](#object-block-create-small-crimsite-bricks)
- [深板岩小砖块台阶（small_deepslate_brick_slab · 方块）](#object-block-create-small-deepslate-brick-slab)
- [深板岩小砖块楼梯（small_deepslate_brick_stairs · 方块）](#object-block-create-small-deepslate-brick-stairs)
- [深板岩小砖块墙（small_deepslate_brick_wall · 方块）](#object-block-create-small-deepslate-brick-wall)
- [深板岩小砖块（small_deepslate_bricks · 方块）](#object-block-create-small-deepslate-bricks)
- [闪长岩小砖块台阶（small_diorite_brick_slab · 方块）](#object-block-create-small-diorite-brick-slab)
- [闪长岩小砖块楼梯（small_diorite_brick_stairs · 方块）](#object-block-create-small-diorite-brick-stairs)
- [闪长岩小砖块墙（small_diorite_brick_wall · 方块）](#object-block-create-small-diorite-brick-wall)
- [闪长岩小砖块（small_diorite_bricks · 方块）](#object-block-create-small-diorite-bricks)
- [滴水石小砖块台阶（small_dripstone_brick_slab · 方块）](#object-block-create-small-dripstone-brick-slab)
- [滴水石小砖块楼梯（small_dripstone_brick_stairs · 方块）](#object-block-create-small-dripstone-brick-stairs)
- [滴水石小砖块墙（small_dripstone_brick_wall · 方块）](#object-block-create-small-dripstone-brick-wall)
- [滴水石小砖块（small_dripstone_bricks · 方块）](#object-block-create-small-dripstone-bricks)
- [花岗岩小砖块台阶（small_granite_brick_slab · 方块）](#object-block-create-small-granite-brick-slab)
- [花岗岩小砖块楼梯（small_granite_brick_stairs · 方块）](#object-block-create-small-granite-brick-stairs)
- [花岗岩小砖块墙（small_granite_brick_wall · 方块）](#object-block-create-small-granite-brick-wall)
- [花岗岩小砖块（small_granite_bricks · 方块）](#object-block-create-small-granite-bricks)
- [石灰岩小砖块台阶（small_limestone_brick_slab · 方块）](#object-block-create-small-limestone-brick-slab)
- [石灰岩小砖块楼梯（small_limestone_brick_stairs · 方块）](#object-block-create-small-limestone-brick-stairs)
- [石灰岩小砖块墙（small_limestone_brick_wall · 方块）](#object-block-create-small-limestone-brick-wall)
- [石灰岩小砖块（small_limestone_bricks · 方块）](#object-block-create-small-limestone-bricks)
- [赭金砂小砖块台阶（small_ochrum_brick_slab · 方块）](#object-block-create-small-ochrum-brick-slab)
- [赭金砂小砖块楼梯（small_ochrum_brick_stairs · 方块）](#object-block-create-small-ochrum-brick-stairs)
- [赭金砂小砖块墙（small_ochrum_brick_wall · 方块）](#object-block-create-small-ochrum-brick-wall)

<a id="object-block-create-small-crimsite-bricks"></a>
## 绯红岩小砖块（small_crimsite_bricks · 方块）

- 编号：`block:create:small_crimsite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_crimsite_bricks` → `createbedrock:small_crimsite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_crimsite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_crimsite_bricks.json)。
- Java 模型入口：[small_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_crimsite_bricks.json)、[small_crimsite_bricks.json](../../../src/generated/resources/assets/create/models/item/small_crimsite_bricks.json)。
- Java 状态：[small_crimsite_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_crimsite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_crimsite_bricks` / block：[small_crimsite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_crimsite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_crimsite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_crimsite_brick_slab_recycling.json)、[small_crimsite_bricks_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_crimsite_bricks_from_stone_types_crimsite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-deepslate-brick-slab"></a>
## 深板岩小砖块台阶（small_deepslate_brick_slab · 方块）

- 编号：`block:create:small_deepslate_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_deepslate_brick_slab` → `createbedrock:small_deepslate_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_deepslate_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_deepslate_brick_slab.json)。
- Java 模型入口：[small_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_brick_slab.json)、[small_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_bricks.json)、[small_deepslate_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_brick_slab_top.json)、[small_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_deepslate_brick_slab.json)。
- Java 状态：[small_deepslate_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_deepslate_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_deepslate_brick_slab` / block：[small_deepslate_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_deepslate_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_deepslate_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_slab.json)、[small_deepslate_brick_slab_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_slab_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-deepslate-brick-stairs"></a>
## 深板岩小砖块楼梯（small_deepslate_brick_stairs · 方块）

- 编号：`block:create:small_deepslate_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_deepslate_brick_stairs` → `createbedrock:small_deepslate_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_deepslate_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_deepslate_brick_stairs.json)。
- Java 模型入口：[small_deepslate_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_brick_stairs_inner.json)、[small_deepslate_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_brick_stairs_outer.json)、[small_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_brick_stairs.json)、[small_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_deepslate_brick_stairs.json)。
- Java 状态：[small_deepslate_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_deepslate_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_deepslate_brick_stairs` / block：[small_deepslate_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_deepslate_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_deepslate_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_stairs.json)、[small_deepslate_brick_stairs_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_stairs_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-deepslate-brick-wall"></a>
## 深板岩小砖块墙（small_deepslate_brick_wall · 方块）

- 编号：`block:create:small_deepslate_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_deepslate_brick_wall` → `createbedrock:small_deepslate_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_deepslate_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_deepslate_brick_wall.json)。
- Java 模型入口：[small_deepslate_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_bricks_wall_post.json)、[small_deepslate_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_bricks_wall_side.json)、[small_deepslate_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_bricks_wall_side_tall.json)、[small_deepslate_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_deepslate_brick_wall.json)。
- Java 状态：[small_deepslate_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_deepslate_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_deepslate_brick_wall` / block：[small_deepslate_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_deepslate_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_deepslate_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_wall.json)、[small_deepslate_brick_wall_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_wall_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-deepslate-bricks"></a>
## 深板岩小砖块（small_deepslate_bricks · 方块）

- 编号：`block:create:small_deepslate_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_deepslate_bricks` → `createbedrock:small_deepslate_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_deepslate_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_deepslate_bricks.json)。
- Java 模型入口：[small_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/block/small_deepslate_bricks.json)、[small_deepslate_bricks.json](../../../src/generated/resources/assets/create/models/item/small_deepslate_bricks.json)。
- Java 状态：[small_deepslate_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_deepslate_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_deepslate_bricks` / block：[small_deepslate_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_deepslate_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_deepslate_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_deepslate_brick_slab_recycling.json)、[small_deepslate_bricks_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_deepslate_bricks_from_stone_types_deepslate_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-diorite-brick-slab"></a>
## 闪长岩小砖块台阶（small_diorite_brick_slab · 方块）

- 编号：`block:create:small_diorite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_diorite_brick_slab` → `createbedrock:small_diorite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_diorite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_diorite_brick_slab.json)。
- Java 模型入口：[small_diorite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_diorite_brick_slab.json)、[small_diorite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_diorite_bricks.json)、[small_diorite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_diorite_brick_slab_top.json)、[small_diorite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_diorite_brick_slab.json)。
- Java 状态：[small_diorite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_diorite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_diorite_brick_slab` / block：[small_diorite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_diorite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_diorite_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_slab.json)、[small_diorite_brick_slab_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_slab_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-diorite-brick-stairs"></a>
## 闪长岩小砖块楼梯（small_diorite_brick_stairs · 方块）

- 编号：`block:create:small_diorite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_diorite_brick_stairs` → `createbedrock:small_diorite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_diorite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_diorite_brick_stairs.json)。
- Java 模型入口：[small_diorite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_diorite_brick_stairs_inner.json)、[small_diorite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_diorite_brick_stairs_outer.json)、[small_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_diorite_brick_stairs.json)、[small_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_diorite_brick_stairs.json)。
- Java 状态：[small_diorite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_diorite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_diorite_brick_stairs` / block：[small_diorite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_diorite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_diorite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_stairs.json)、[small_diorite_brick_stairs_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_stairs_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-diorite-brick-wall"></a>
## 闪长岩小砖块墙（small_diorite_brick_wall · 方块）

- 编号：`block:create:small_diorite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_diorite_brick_wall` → `createbedrock:small_diorite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_diorite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_diorite_brick_wall.json)。
- Java 模型入口：[small_diorite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_diorite_bricks_wall_post.json)、[small_diorite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_diorite_bricks_wall_side.json)、[small_diorite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_diorite_bricks_wall_side_tall.json)、[small_diorite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_diorite_brick_wall.json)。
- Java 状态：[small_diorite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_diorite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_diorite_brick_wall` / block：[small_diorite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_diorite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_diorite_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_wall.json)、[small_diorite_brick_wall_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_wall_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-diorite-bricks"></a>
## 闪长岩小砖块（small_diorite_bricks · 方块）

- 编号：`block:create:small_diorite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_diorite_bricks` → `createbedrock:small_diorite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_diorite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_diorite_bricks.json)。
- Java 模型入口：[small_diorite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_diorite_bricks.json)、[small_diorite_bricks.json](../../../src/generated/resources/assets/create/models/item/small_diorite_bricks.json)。
- Java 状态：[small_diorite_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_diorite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_diorite_bricks` / block：[small_diorite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_diorite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_diorite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_diorite_brick_slab_recycling.json)、[small_diorite_bricks_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_diorite_bricks_from_stone_types_diorite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-dripstone-brick-slab"></a>
## 滴水石小砖块台阶（small_dripstone_brick_slab · 方块）

- 编号：`block:create:small_dripstone_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_dripstone_brick_slab` → `createbedrock:small_dripstone_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_dripstone_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_dripstone_brick_slab.json)。
- Java 模型入口：[small_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_brick_slab.json)、[small_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_bricks.json)、[small_dripstone_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_brick_slab_top.json)、[small_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_dripstone_brick_slab.json)。
- Java 状态：[small_dripstone_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_dripstone_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_dripstone_brick_slab` / block：[small_dripstone_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_dripstone_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_dripstone_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_slab.json)、[small_dripstone_brick_slab_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_slab_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-dripstone-brick-stairs"></a>
## 滴水石小砖块楼梯（small_dripstone_brick_stairs · 方块）

- 编号：`block:create:small_dripstone_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_dripstone_brick_stairs` → `createbedrock:small_dripstone_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_dripstone_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_dripstone_brick_stairs.json)。
- Java 模型入口：[small_dripstone_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_brick_stairs_inner.json)、[small_dripstone_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_brick_stairs_outer.json)、[small_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_brick_stairs.json)、[small_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_dripstone_brick_stairs.json)。
- Java 状态：[small_dripstone_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_dripstone_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_dripstone_brick_stairs` / block：[small_dripstone_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_dripstone_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_dripstone_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_stairs.json)、[small_dripstone_brick_stairs_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_stairs_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-dripstone-brick-wall"></a>
## 滴水石小砖块墙（small_dripstone_brick_wall · 方块）

- 编号：`block:create:small_dripstone_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_dripstone_brick_wall` → `createbedrock:small_dripstone_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_dripstone_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_dripstone_brick_wall.json)。
- Java 模型入口：[small_dripstone_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_bricks_wall_post.json)、[small_dripstone_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_bricks_wall_side.json)、[small_dripstone_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_bricks_wall_side_tall.json)、[small_dripstone_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_dripstone_brick_wall.json)。
- Java 状态：[small_dripstone_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_dripstone_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_dripstone_brick_wall` / block：[small_dripstone_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_dripstone_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_dripstone_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_wall.json)、[small_dripstone_brick_wall_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_wall_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-dripstone-bricks"></a>
## 滴水石小砖块（small_dripstone_bricks · 方块）

- 编号：`block:create:small_dripstone_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_dripstone_bricks` → `createbedrock:small_dripstone_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_dripstone_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_dripstone_bricks.json)。
- Java 模型入口：[small_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/block/small_dripstone_bricks.json)、[small_dripstone_bricks.json](../../../src/generated/resources/assets/create/models/item/small_dripstone_bricks.json)。
- Java 状态：[small_dripstone_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_dripstone_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_dripstone_bricks` / block：[small_dripstone_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_dripstone_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_dripstone_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_dripstone_brick_slab_recycling.json)、[small_dripstone_bricks_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_dripstone_bricks_from_stone_types_dripstone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-granite-brick-slab"></a>
## 花岗岩小砖块台阶（small_granite_brick_slab · 方块）

- 编号：`block:create:small_granite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_granite_brick_slab` → `createbedrock:small_granite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_granite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_granite_brick_slab.json)。
- Java 模型入口：[small_granite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_granite_brick_slab.json)、[small_granite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_granite_bricks.json)、[small_granite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_granite_brick_slab_top.json)、[small_granite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_granite_brick_slab.json)。
- Java 状态：[small_granite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_granite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_granite_brick_slab` / block：[small_granite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_granite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_granite_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_slab.json)、[small_granite_brick_slab_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_slab_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-granite-brick-stairs"></a>
## 花岗岩小砖块楼梯（small_granite_brick_stairs · 方块）

- 编号：`block:create:small_granite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_granite_brick_stairs` → `createbedrock:small_granite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_granite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_granite_brick_stairs.json)。
- Java 模型入口：[small_granite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_granite_brick_stairs_inner.json)、[small_granite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_granite_brick_stairs_outer.json)、[small_granite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_granite_brick_stairs.json)、[small_granite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_granite_brick_stairs.json)。
- Java 状态：[small_granite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_granite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_granite_brick_stairs` / block：[small_granite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_granite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_granite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_stairs.json)、[small_granite_brick_stairs_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_stairs_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-granite-brick-wall"></a>
## 花岗岩小砖块墙（small_granite_brick_wall · 方块）

- 编号：`block:create:small_granite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_granite_brick_wall` → `createbedrock:small_granite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_granite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_granite_brick_wall.json)。
- Java 模型入口：[small_granite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_granite_bricks_wall_post.json)、[small_granite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_granite_bricks_wall_side.json)、[small_granite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_granite_bricks_wall_side_tall.json)、[small_granite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_granite_brick_wall.json)。
- Java 状态：[small_granite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_granite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_granite_brick_wall` / block：[small_granite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_granite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_granite_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_wall.json)、[small_granite_brick_wall_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_wall_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-granite-bricks"></a>
## 花岗岩小砖块（small_granite_bricks · 方块）

- 编号：`block:create:small_granite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_granite_bricks` → `createbedrock:small_granite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_granite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_granite_bricks.json)。
- Java 模型入口：[small_granite_bricks.json](../../../src/generated/resources/assets/create/models/block/small_granite_bricks.json)、[small_granite_bricks.json](../../../src/generated/resources/assets/create/models/item/small_granite_bricks.json)。
- Java 状态：[small_granite_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_granite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_granite_bricks` / block：[small_granite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_granite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_granite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_granite_brick_slab_recycling.json)、[small_granite_bricks_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_granite_bricks_from_stone_types_granite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-limestone-brick-slab"></a>
## 石灰岩小砖块台阶（small_limestone_brick_slab · 方块）

- 编号：`block:create:small_limestone_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_limestone_brick_slab` → `createbedrock:small_limestone_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_limestone_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_limestone_brick_slab.json)。
- Java 模型入口：[small_limestone_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_limestone_brick_slab.json)、[small_limestone_bricks.json](../../../src/generated/resources/assets/create/models/block/small_limestone_bricks.json)、[small_limestone_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_limestone_brick_slab_top.json)、[small_limestone_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_limestone_brick_slab.json)。
- Java 状态：[small_limestone_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_limestone_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_limestone_brick_slab` / block：[small_limestone_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_limestone_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_limestone_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_slab.json)、[small_limestone_brick_slab_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_slab_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-limestone-brick-stairs"></a>
## 石灰岩小砖块楼梯（small_limestone_brick_stairs · 方块）

- 编号：`block:create:small_limestone_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_limestone_brick_stairs` → `createbedrock:small_limestone_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_limestone_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_limestone_brick_stairs.json)。
- Java 模型入口：[small_limestone_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_limestone_brick_stairs_inner.json)、[small_limestone_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_limestone_brick_stairs_outer.json)、[small_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_limestone_brick_stairs.json)、[small_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_limestone_brick_stairs.json)。
- Java 状态：[small_limestone_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_limestone_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_limestone_brick_stairs` / block：[small_limestone_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_limestone_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_limestone_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_stairs.json)、[small_limestone_brick_stairs_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_stairs_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-limestone-brick-wall"></a>
## 石灰岩小砖块墙（small_limestone_brick_wall · 方块）

- 编号：`block:create:small_limestone_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_limestone_brick_wall` → `createbedrock:small_limestone_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_limestone_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_limestone_brick_wall.json)。
- Java 模型入口：[small_limestone_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_limestone_bricks_wall_post.json)、[small_limestone_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_limestone_bricks_wall_side.json)、[small_limestone_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_limestone_bricks_wall_side_tall.json)、[small_limestone_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_limestone_brick_wall.json)。
- Java 状态：[small_limestone_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_limestone_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_limestone_brick_wall` / block：[small_limestone_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_limestone_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_limestone_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_wall.json)、[small_limestone_brick_wall_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_wall_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-limestone-bricks"></a>
## 石灰岩小砖块（small_limestone_bricks · 方块）

- 编号：`block:create:small_limestone_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_limestone_bricks` → `createbedrock:small_limestone_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_limestone_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_limestone_bricks.json)。
- Java 模型入口：[small_limestone_bricks.json](../../../src/generated/resources/assets/create/models/block/small_limestone_bricks.json)、[small_limestone_bricks.json](../../../src/generated/resources/assets/create/models/item/small_limestone_bricks.json)。
- Java 状态：[small_limestone_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_limestone_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_limestone_bricks` / block：[small_limestone_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_limestone_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_limestone_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_limestone_brick_slab_recycling.json)、[small_limestone_bricks_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_limestone_bricks_from_stone_types_limestone_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-ochrum-brick-slab"></a>
## 赭金砂小砖块台阶（small_ochrum_brick_slab · 方块）

- 编号：`block:create:small_ochrum_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_ochrum_brick_slab` → `createbedrock:small_ochrum_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_ochrum_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_ochrum_brick_slab.json)。
- Java 模型入口：[small_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_brick_slab.json)、[small_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_bricks.json)、[small_ochrum_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_brick_slab_top.json)、[small_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_ochrum_brick_slab.json)。
- Java 状态：[small_ochrum_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_ochrum_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_ochrum_brick_slab` / block：[small_ochrum_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_ochrum_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_ochrum_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_slab.json)、[small_ochrum_brick_slab_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_slab_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-ochrum-brick-stairs"></a>
## 赭金砂小砖块楼梯（small_ochrum_brick_stairs · 方块）

- 编号：`block:create:small_ochrum_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_ochrum_brick_stairs` → `createbedrock:small_ochrum_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_ochrum_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_ochrum_brick_stairs.json)。
- Java 模型入口：[small_ochrum_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_brick_stairs_inner.json)、[small_ochrum_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_brick_stairs_outer.json)、[small_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_brick_stairs.json)、[small_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_ochrum_brick_stairs.json)。
- Java 状态：[small_ochrum_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_ochrum_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_ochrum_brick_stairs` / block：[small_ochrum_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_ochrum_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_ochrum_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_stairs.json)、[small_ochrum_brick_stairs_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_stairs_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-ochrum-brick-wall"></a>
## 赭金砂小砖块墙（small_ochrum_brick_wall · 方块）

- 编号：`block:create:small_ochrum_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_ochrum_brick_wall` → `createbedrock:small_ochrum_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_ochrum_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_ochrum_brick_wall.json)。
- Java 模型入口：[small_ochrum_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_bricks_wall_post.json)、[small_ochrum_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_bricks_wall_side.json)、[small_ochrum_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_bricks_wall_side_tall.json)、[small_ochrum_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_ochrum_brick_wall.json)。
- Java 状态：[small_ochrum_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_ochrum_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_ochrum_brick_wall` / block：[small_ochrum_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_ochrum_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_ochrum_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_wall.json)、[small_ochrum_brick_wall_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_wall_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
