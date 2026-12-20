# 石材与建筑形状：逐对象改造方案 11

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [赭金砂小砖块（small_ochrum_bricks · 方块）](#object-block-create-small-ochrum-bricks)
- [焦黑熔渣小砖块台阶（small_scorchia_brick_slab · 方块）](#object-block-create-small-scorchia-brick-slab)
- [焦黑熔渣小砖块楼梯（small_scorchia_brick_stairs · 方块）](#object-block-create-small-scorchia-brick-stairs)
- [焦黑熔渣小砖块墙（small_scorchia_brick_wall · 方块）](#object-block-create-small-scorchia-brick-wall)
- [焦黑熔渣小砖块（small_scorchia_bricks · 方块）](#object-block-create-small-scorchia-bricks)
- [熔渣小砖块台阶（small_scoria_brick_slab · 方块）](#object-block-create-small-scoria-brick-slab)
- [熔渣小砖块楼梯（small_scoria_brick_stairs · 方块）](#object-block-create-small-scoria-brick-stairs)
- [熔渣小砖块墙（small_scoria_brick_wall · 方块）](#object-block-create-small-scoria-brick-wall)
- [熔渣小砖块（small_scoria_bricks · 方块）](#object-block-create-small-scoria-bricks)
- [凝灰岩小砖块台阶（small_tuff_brick_slab · 方块）](#object-block-create-small-tuff-brick-slab)
- [凝灰岩小砖块楼梯（small_tuff_brick_stairs · 方块）](#object-block-create-small-tuff-brick-stairs)
- [凝灰岩小砖块墙（small_tuff_brick_wall · 方块）](#object-block-create-small-tuff-brick-wall)
- [凝灰岩小砖块（small_tuff_bricks · 方块）](#object-block-create-small-tuff-bricks)
- [辉绿岩小砖块台阶（small_veridium_brick_slab · 方块）](#object-block-create-small-veridium-brick-slab)
- [辉绿岩小砖块楼梯（small_veridium_brick_stairs · 方块）](#object-block-create-small-veridium-brick-stairs)
- [辉绿岩小砖块墙（small_veridium_brick_wall · 方块）](#object-block-create-small-veridium-brick-wall)
- [辉绿岩小砖块（small_veridium_bricks · 方块）](#object-block-create-small-veridium-bricks)
- [凝灰岩柱（tuff_pillar · 方块）](#object-block-create-tuff-pillar)
- [辉绿岩（veridium · 方块）](#object-block-create-veridium)
- [辉绿岩柱（veridium_pillar · 方块）](#object-block-create-veridium-pillar)
- [锌矿石（zinc_ore · 方块）](#object-block-create-zinc-ore)

<a id="object-block-create-small-ochrum-bricks"></a>
## 赭金砂小砖块（small_ochrum_bricks · 方块）

- 编号：`block:create:small_ochrum_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_ochrum_bricks` → `createbedrock:small_ochrum_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_ochrum_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_ochrum_bricks.json)。
- Java 模型入口：[small_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/block/small_ochrum_bricks.json)、[small_ochrum_bricks.json](../../../src/generated/resources/assets/create/models/item/small_ochrum_bricks.json)。
- Java 状态：[small_ochrum_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_ochrum_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_ochrum_bricks` / block：[small_ochrum_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_ochrum_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_ochrum_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_ochrum_brick_slab_recycling.json)、[small_ochrum_bricks_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_ochrum_bricks_from_stone_types_ochrum_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scorchia-brick-slab"></a>
## 焦黑熔渣小砖块台阶（small_scorchia_brick_slab · 方块）

- 编号：`block:create:small_scorchia_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scorchia_brick_slab` → `createbedrock:small_scorchia_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scorchia_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scorchia_brick_slab.json)。
- Java 模型入口：[small_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_brick_slab.json)、[small_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_bricks.json)、[small_scorchia_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_brick_slab_top.json)、[small_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_scorchia_brick_slab.json)。
- Java 状态：[small_scorchia_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_scorchia_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scorchia_brick_slab` / block：[small_scorchia_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scorchia_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scorchia_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_slab.json)、[small_scorchia_brick_slab_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_slab_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scorchia-brick-stairs"></a>
## 焦黑熔渣小砖块楼梯（small_scorchia_brick_stairs · 方块）

- 编号：`block:create:small_scorchia_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scorchia_brick_stairs` → `createbedrock:small_scorchia_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scorchia_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scorchia_brick_stairs.json)。
- Java 模型入口：[small_scorchia_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_brick_stairs_inner.json)、[small_scorchia_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_brick_stairs_outer.json)、[small_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_brick_stairs.json)、[small_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_scorchia_brick_stairs.json)。
- Java 状态：[small_scorchia_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_scorchia_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scorchia_brick_stairs` / block：[small_scorchia_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scorchia_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scorchia_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_stairs.json)、[small_scorchia_brick_stairs_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_stairs_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scorchia-brick-wall"></a>
## 焦黑熔渣小砖块墙（small_scorchia_brick_wall · 方块）

- 编号：`block:create:small_scorchia_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scorchia_brick_wall` → `createbedrock:small_scorchia_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scorchia_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scorchia_brick_wall.json)。
- Java 模型入口：[small_scorchia_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_bricks_wall_post.json)、[small_scorchia_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_bricks_wall_side.json)、[small_scorchia_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_bricks_wall_side_tall.json)、[small_scorchia_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_scorchia_brick_wall.json)。
- Java 状态：[small_scorchia_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_scorchia_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scorchia_brick_wall` / block：[small_scorchia_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scorchia_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scorchia_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_wall.json)、[small_scorchia_brick_wall_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_wall_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scorchia-bricks"></a>
## 焦黑熔渣小砖块（small_scorchia_bricks · 方块）

- 编号：`block:create:small_scorchia_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scorchia_bricks` → `createbedrock:small_scorchia_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scorchia_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scorchia_bricks.json)。
- Java 模型入口：[small_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/block/small_scorchia_bricks.json)、[small_scorchia_bricks.json](../../../src/generated/resources/assets/create/models/item/small_scorchia_bricks.json)。
- Java 状态：[small_scorchia_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_scorchia_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scorchia_bricks` / block：[small_scorchia_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scorchia_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scorchia_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_scorchia_brick_slab_recycling.json)、[small_scorchia_bricks_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scorchia_bricks_from_stone_types_scorchia_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scoria-brick-slab"></a>
## 熔渣小砖块台阶（small_scoria_brick_slab · 方块）

- 编号：`block:create:small_scoria_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scoria_brick_slab` → `createbedrock:small_scoria_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scoria_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scoria_brick_slab.json)。
- Java 模型入口：[small_scoria_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_scoria_brick_slab.json)、[small_scoria_bricks.json](../../../src/generated/resources/assets/create/models/block/small_scoria_bricks.json)、[small_scoria_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_scoria_brick_slab_top.json)、[small_scoria_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_scoria_brick_slab.json)。
- Java 状态：[small_scoria_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_scoria_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scoria_brick_slab` / block：[small_scoria_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scoria_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scoria_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_slab.json)、[small_scoria_brick_slab_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_slab_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scoria-brick-stairs"></a>
## 熔渣小砖块楼梯（small_scoria_brick_stairs · 方块）

- 编号：`block:create:small_scoria_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scoria_brick_stairs` → `createbedrock:small_scoria_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scoria_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scoria_brick_stairs.json)。
- Java 模型入口：[small_scoria_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_scoria_brick_stairs_inner.json)、[small_scoria_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_scoria_brick_stairs_outer.json)、[small_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_scoria_brick_stairs.json)、[small_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_scoria_brick_stairs.json)。
- Java 状态：[small_scoria_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_scoria_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scoria_brick_stairs` / block：[small_scoria_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scoria_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scoria_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_stairs.json)、[small_scoria_brick_stairs_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_stairs_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scoria-brick-wall"></a>
## 熔渣小砖块墙（small_scoria_brick_wall · 方块）

- 编号：`block:create:small_scoria_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scoria_brick_wall` → `createbedrock:small_scoria_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scoria_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scoria_brick_wall.json)。
- Java 模型入口：[small_scoria_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_scoria_bricks_wall_post.json)、[small_scoria_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_scoria_bricks_wall_side.json)、[small_scoria_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_scoria_bricks_wall_side_tall.json)、[small_scoria_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_scoria_brick_wall.json)。
- Java 状态：[small_scoria_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_scoria_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scoria_brick_wall` / block：[small_scoria_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scoria_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scoria_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_wall.json)、[small_scoria_brick_wall_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_wall_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-scoria-bricks"></a>
## 熔渣小砖块（small_scoria_bricks · 方块）

- 编号：`block:create:small_scoria_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_scoria_bricks` → `createbedrock:small_scoria_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_scoria_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_scoria_bricks.json)。
- Java 模型入口：[small_scoria_bricks.json](../../../src/generated/resources/assets/create/models/block/small_scoria_bricks.json)、[small_scoria_bricks.json](../../../src/generated/resources/assets/create/models/item/small_scoria_bricks.json)。
- Java 状态：[small_scoria_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_scoria_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_scoria_bricks` / block：[small_scoria_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_scoria_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_scoria_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_scoria_brick_slab_recycling.json)、[small_scoria_bricks_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_scoria_bricks_from_stone_types_scoria_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-tuff-brick-slab"></a>
## 凝灰岩小砖块台阶（small_tuff_brick_slab · 方块）

- 编号：`block:create:small_tuff_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_tuff_brick_slab` → `createbedrock:small_tuff_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_tuff_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_tuff_brick_slab.json)。
- Java 模型入口：[small_tuff_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_tuff_brick_slab.json)、[small_tuff_bricks.json](../../../src/generated/resources/assets/create/models/block/small_tuff_bricks.json)、[small_tuff_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_tuff_brick_slab_top.json)、[small_tuff_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_tuff_brick_slab.json)。
- Java 状态：[small_tuff_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_tuff_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_tuff_brick_slab` / block：[small_tuff_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_tuff_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_tuff_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_slab.json)、[small_tuff_brick_slab_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_slab_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-tuff-brick-stairs"></a>
## 凝灰岩小砖块楼梯（small_tuff_brick_stairs · 方块）

- 编号：`block:create:small_tuff_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_tuff_brick_stairs` → `createbedrock:small_tuff_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_tuff_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_tuff_brick_stairs.json)。
- Java 模型入口：[small_tuff_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_tuff_brick_stairs_inner.json)、[small_tuff_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_tuff_brick_stairs_outer.json)、[small_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_tuff_brick_stairs.json)、[small_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_tuff_brick_stairs.json)。
- Java 状态：[small_tuff_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_tuff_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_tuff_brick_stairs` / block：[small_tuff_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_tuff_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_tuff_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_stairs.json)、[small_tuff_brick_stairs_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_stairs_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-tuff-brick-wall"></a>
## 凝灰岩小砖块墙（small_tuff_brick_wall · 方块）

- 编号：`block:create:small_tuff_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_tuff_brick_wall` → `createbedrock:small_tuff_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_tuff_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_tuff_brick_wall.json)。
- Java 模型入口：[small_tuff_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_tuff_bricks_wall_post.json)、[small_tuff_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_tuff_bricks_wall_side.json)、[small_tuff_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_tuff_bricks_wall_side_tall.json)、[small_tuff_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_tuff_brick_wall.json)。
- Java 状态：[small_tuff_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_tuff_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_tuff_brick_wall` / block：[small_tuff_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_tuff_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_tuff_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_wall.json)、[small_tuff_brick_wall_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_wall_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-tuff-bricks"></a>
## 凝灰岩小砖块（small_tuff_bricks · 方块）

- 编号：`block:create:small_tuff_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_tuff_bricks` → `createbedrock:small_tuff_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_tuff_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_tuff_bricks.json)。
- Java 模型入口：[small_tuff_bricks.json](../../../src/generated/resources/assets/create/models/block/small_tuff_bricks.json)、[small_tuff_bricks.json](../../../src/generated/resources/assets/create/models/item/small_tuff_bricks.json)。
- Java 状态：[small_tuff_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_tuff_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_tuff_bricks` / block：[small_tuff_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_tuff_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_tuff_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_tuff_brick_slab_recycling.json)、[small_tuff_bricks_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_tuff_bricks_from_stone_types_tuff_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-veridium-brick-slab"></a>
## 辉绿岩小砖块台阶（small_veridium_brick_slab · 方块）

- 编号：`block:create:small_veridium_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_veridium_brick_slab` → `createbedrock:small_veridium_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_veridium_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/small_veridium_brick_slab.json)。
- Java 模型入口：[small_veridium_brick_slab.json](../../../src/generated/resources/assets/create/models/block/small_veridium_brick_slab.json)、[small_veridium_bricks.json](../../../src/generated/resources/assets/create/models/block/small_veridium_bricks.json)、[small_veridium_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/small_veridium_brick_slab_top.json)、[small_veridium_brick_slab.json](../../../src/generated/resources/assets/create/models/item/small_veridium_brick_slab.json)。
- Java 状态：[small_veridium_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/small_veridium_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_veridium_brick_slab` / block：[small_veridium_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_veridium_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_veridium_brick_slab.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_slab.json)、[small_veridium_brick_slab_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_slab_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-veridium-brick-stairs"></a>
## 辉绿岩小砖块楼梯（small_veridium_brick_stairs · 方块）

- 编号：`block:create:small_veridium_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_veridium_brick_stairs` → `createbedrock:small_veridium_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_veridium_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/small_veridium_brick_stairs.json)。
- Java 模型入口：[small_veridium_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/small_veridium_brick_stairs_inner.json)、[small_veridium_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/small_veridium_brick_stairs_outer.json)、[small_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/small_veridium_brick_stairs.json)、[small_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/small_veridium_brick_stairs.json)。
- Java 状态：[small_veridium_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/small_veridium_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_veridium_brick_stairs` / block：[small_veridium_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_veridium_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_veridium_brick_stairs.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_stairs.json)、[small_veridium_brick_stairs_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_stairs_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-veridium-brick-wall"></a>
## 辉绿岩小砖块墙（small_veridium_brick_wall · 方块）

- 编号：`block:create:small_veridium_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_veridium_brick_wall` → `createbedrock:small_veridium_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_veridium_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/small_veridium_brick_wall.json)。
- Java 模型入口：[small_veridium_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/small_veridium_bricks_wall_post.json)、[small_veridium_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/small_veridium_bricks_wall_side.json)、[small_veridium_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/small_veridium_bricks_wall_side_tall.json)、[small_veridium_brick_wall.json](../../../src/generated/resources/assets/create/models/item/small_veridium_brick_wall.json)。
- Java 状态：[small_veridium_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/small_veridium_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_veridium_brick_wall` / block：[small_veridium_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_veridium_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_veridium_brick_wall.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_wall.json)、[small_veridium_brick_wall_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_wall_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-small-veridium-bricks"></a>
## 辉绿岩小砖块（small_veridium_bricks · 方块）

- 编号：`block:create:small_veridium_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_veridium_bricks` → `createbedrock:small_veridium_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_veridium_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/small_veridium_bricks.json)。
- Java 模型入口：[small_veridium_bricks.json](../../../src/generated/resources/assets/create/models/block/small_veridium_bricks.json)、[small_veridium_bricks.json](../../../src/generated/resources/assets/create/models/item/small_veridium_bricks.json)。
- Java 状态：[small_veridium_bricks.json](../../../src/generated/resources/assets/create/blockstates/small_veridium_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_veridium_bricks` / block：[small_veridium_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/small_veridium_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_veridium_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/small_veridium_brick_slab_recycling.json)、[small_veridium_bricks_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_veridium_bricks_from_stone_types_veridium_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-tuff-pillar"></a>
## 凝灰岩柱（tuff_pillar · 方块）

- 编号：`block:create:tuff_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:tuff_pillar` → `createbedrock:tuff_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[tuff_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/tuff_pillar.json)。
- Java 模型入口：[tuff_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/tuff_pillar_horizontal.json)、[tuff_pillar.json](../../../src/generated/resources/assets/create/models/block/tuff_pillar.json)、[tuff_pillar.json](../../../src/generated/resources/assets/create/models/item/tuff_pillar.json)。
- Java 状态：[tuff_pillar.json](../../../src/generated/resources/assets/create/blockstates/tuff_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:tuff_pillar` / block：[tuff_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/tuff_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[tuff_pillar_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/tuff_pillar_from_stone_types_tuff_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-veridium"></a>
## 辉绿岩（veridium · 方块）

- 编号：`block:create:veridium`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:veridium` → `createbedrock:veridium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[veridium.json](../../../src/generated/resources/data/create/.wiki/block_info/veridium.json)。
- Java 模型入口：[veridium_natural_0.json](../../../src/generated/resources/assets/create/models/block/veridium_natural_0.json)、[veridium_natural_1.json](../../../src/generated/resources/assets/create/models/block/veridium_natural_1.json)、[veridium_natural_2.json](../../../src/generated/resources/assets/create/models/block/veridium_natural_2.json)、[veridium_natural_3.json](../../../src/generated/resources/assets/create/models/block/veridium_natural_3.json)、[veridium.json](../../../src/generated/resources/assets/create/models/item/veridium.json)。
- Java 状态：[veridium.json](../../../src/generated/resources/assets/create/blockstates/veridium.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:veridium` / block：[veridium.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/veridium.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[veridium_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/veridium_from_stone_types_veridium_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-veridium-pillar"></a>
## 辉绿岩柱（veridium_pillar · 方块）

- 编号：`block:create:veridium_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:veridium_pillar` → `createbedrock:veridium_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[veridium_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/veridium_pillar.json)。
- Java 模型入口：[veridium_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/veridium_pillar_horizontal.json)、[veridium_pillar.json](../../../src/generated/resources/assets/create/models/block/veridium_pillar.json)、[veridium_pillar.json](../../../src/generated/resources/assets/create/models/item/veridium_pillar.json)。
- Java 状态：[veridium_pillar.json](../../../src/generated/resources/assets/create/blockstates/veridium_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:veridium_pillar` / block：[veridium_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/veridium_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[veridium_pillar_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/veridium_pillar_from_stone_types_veridium_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-zinc-ore"></a>
## 锌矿石（zinc_ore · 方块）

- 编号：`block:create:zinc_ore`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:zinc_ore` → `createbedrock:zinc_ore`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[zinc_ore.json](../../../src/generated/resources/data/create/.wiki/block_info/zinc_ore.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[zinc_ore.json](../../../src/generated/resources/assets/create/models/block/zinc_ore.json)、[zinc_ore.json](../../../src/generated/resources/assets/create/models/item/zinc_ore.json)。
- Java 状态：[zinc_ore.json](../../../src/generated/resources/assets/create/blockstates/zinc_ore.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:zinc_ore` / block：[zinc_ore.json](../../../bedrock/behavior_pack/blocks/zinc_ore.json)；几何引用 `geometry.createbedrock.zinc_ore`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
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
