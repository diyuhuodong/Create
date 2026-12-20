# 铜质建筑变体：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [铜砖瓦台阶（copper_shingle_slab · 方块）](#object-block-create-copper-shingle-slab)
- [铜砖瓦楼梯（copper_shingle_stairs · 方块）](#object-block-create-copper-shingle-stairs)
- [铜砖瓦（copper_shingles · 方块）](#object-block-create-copper-shingles)
- [铜瓦台阶（copper_tile_slab · 方块）](#object-block-create-copper-tile-slab)
- [铜瓦楼梯（copper_tile_stairs · 方块）](#object-block-create-copper-tile-stairs)
- [铜瓦（copper_tiles · 方块）](#object-block-create-copper-tiles)
- [斑驳的铜砖瓦台阶（exposed_copper_shingle_slab · 方块）](#object-block-create-exposed-copper-shingle-slab)
- [斑驳的铜砖瓦楼梯（exposed_copper_shingle_stairs · 方块）](#object-block-create-exposed-copper-shingle-stairs)
- [斑驳的铜砖瓦（exposed_copper_shingles · 方块）](#object-block-create-exposed-copper-shingles)
- [斑驳的铜瓦台阶（exposed_copper_tile_slab · 方块）](#object-block-create-exposed-copper-tile-slab)
- [斑驳的铜瓦楼梯（exposed_copper_tile_stairs · 方块）](#object-block-create-exposed-copper-tile-stairs)
- [斑驳的铜瓦（exposed_copper_tiles · 方块）](#object-block-create-exposed-copper-tiles)
- [氧化的铜砖瓦台阶（oxidized_copper_shingle_slab · 方块）](#object-block-create-oxidized-copper-shingle-slab)
- [氧化的铜砖瓦楼梯（oxidized_copper_shingle_stairs · 方块）](#object-block-create-oxidized-copper-shingle-stairs)
- [氧化的铜砖瓦（oxidized_copper_shingles · 方块）](#object-block-create-oxidized-copper-shingles)
- [氧化的铜瓦台阶（oxidized_copper_tile_slab · 方块）](#object-block-create-oxidized-copper-tile-slab)
- [氧化的铜瓦楼梯（oxidized_copper_tile_stairs · 方块）](#object-block-create-oxidized-copper-tile-stairs)
- [氧化的铜瓦（oxidized_copper_tiles · 方块）](#object-block-create-oxidized-copper-tiles)
- [涂蜡铜砖瓦台阶（waxed_copper_shingle_slab · 方块）](#object-block-create-waxed-copper-shingle-slab)
- [涂蜡铜砖瓦楼梯（waxed_copper_shingle_stairs · 方块）](#object-block-create-waxed-copper-shingle-stairs)
- [涂蜡铜砖瓦（waxed_copper_shingles · 方块）](#object-block-create-waxed-copper-shingles)
- [涂蜡铜瓦台阶（waxed_copper_tile_slab · 方块）](#object-block-create-waxed-copper-tile-slab)
- [涂蜡铜瓦楼梯（waxed_copper_tile_stairs · 方块）](#object-block-create-waxed-copper-tile-stairs)
- [涂蜡铜瓦（waxed_copper_tiles · 方块）](#object-block-create-waxed-copper-tiles)

<a id="object-block-create-copper-shingle-slab"></a>
## 铜砖瓦台阶（copper_shingle_slab · 方块）

- 编号：`block:create:copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_shingle_slab` → `createbedrock:copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_shingle_slab.json)。
- Java 模型入口：[copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/copper_shingle_slab.json)、[copper_shingles.json](../../../src/generated/resources/assets/create/models/block/copper_shingles.json)、[copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/copper_shingle_slab_top.json)、[copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/copper_shingle_slab.json)。
- Java 状态：[copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_shingle_slab` / block：[copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_shingle_slab.json](../../../src/generated/resources/data/create/recipe/copper_shingle_slab.json)、[copper_shingle_slab_from_copper_shingles_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_shingle_slab_from_copper_shingles_stonecutting.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-shingle-stairs"></a>
## 铜砖瓦楼梯（copper_shingle_stairs · 方块）

- 编号：`block:create:copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_shingle_stairs` → `createbedrock:copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_shingle_stairs.json)。
- Java 模型入口：[copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/copper_shingle_stairs_inner.json)、[copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/copper_shingle_stairs_outer.json)、[copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/copper_shingle_stairs.json)、[copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/copper_shingle_stairs.json)。
- Java 状态：[copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_shingle_stairs` / block：[copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_shingle_stairs.json](../../../src/generated/resources/data/create/recipe/copper_shingle_stairs.json)、[copper_shingle_stairs_from_copper_shingles_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_shingle_stairs_from_copper_shingles_stonecutting.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-shingles"></a>
## 铜砖瓦（copper_shingles · 方块）

- 编号：`block:create:copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_shingles` → `createbedrock:copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_shingles.json)。
- Java 模型入口：[copper_shingles.json](../../../src/generated/resources/assets/create/models/block/copper_shingles.json)、[copper_shingles.json](../../../src/generated/resources/assets/create/models/item/copper_shingles.json)。
- Java 状态：[copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_shingles` / block：[copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_shingles_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_shingles_from_ingots_copper_stonecutting.json)、[copper_shingles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/copper_shingles_from_deoxidising.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-tile-slab"></a>
## 铜瓦台阶（copper_tile_slab · 方块）

- 编号：`block:create:copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_tile_slab` → `createbedrock:copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_tile_slab.json)。
- Java 模型入口：[copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/copper_tile_slab.json)、[copper_tiles.json](../../../src/generated/resources/assets/create/models/block/copper_tiles.json)、[copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/copper_tile_slab_top.json)、[copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/copper_tile_slab.json)。
- Java 状态：[copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_tile_slab` / block：[copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_tile_slab.json](../../../src/generated/resources/data/create/recipe/copper_tile_slab.json)、[copper_tile_slab_from_copper_tiles_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_tile_slab_from_copper_tiles_stonecutting.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-tile-stairs"></a>
## 铜瓦楼梯（copper_tile_stairs · 方块）

- 编号：`block:create:copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_tile_stairs` → `createbedrock:copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_tile_stairs.json)。
- Java 模型入口：[copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/copper_tile_stairs_inner.json)、[copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/copper_tile_stairs_outer.json)、[copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/copper_tile_stairs.json)、[copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/copper_tile_stairs.json)。
- Java 状态：[copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_tile_stairs` / block：[copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_tile_stairs.json](../../../src/generated/resources/data/create/recipe/copper_tile_stairs.json)、[copper_tile_stairs_from_copper_tiles_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_tile_stairs_from_copper_tiles_stonecutting.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-copper-tiles"></a>
## 铜瓦（copper_tiles · 方块）

- 编号：`block:create:copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_tiles` → `createbedrock:copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_tiles.json)。
- Java 模型入口：[copper_tiles.json](../../../src/generated/resources/assets/create/models/block/copper_tiles.json)、[copper_tiles.json](../../../src/generated/resources/assets/create/models/item/copper_tiles.json)。
- Java 状态：[copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_tiles` / block：[copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_tiles_from_ingots_copper_stonecutting.json](../../../src/generated/resources/data/create/recipe/copper_tiles_from_ingots_copper_stonecutting.json)、[copper_tiles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/copper_tiles_from_deoxidising.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-shingle-slab"></a>
## 斑驳的铜砖瓦台阶（exposed_copper_shingle_slab · 方块）

- 编号：`block:create:exposed_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_shingle_slab` → `createbedrock:exposed_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_shingle_slab.json)。
- Java 模型入口：[exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingle_slab.json)、[exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingles.json)、[exposed_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingle_slab_top.json)、[exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_shingle_slab.json)。
- Java 状态：[exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_shingle_slab` / block：[exposed_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_shingle_slab_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingle_slab_from_deoxidising.json)、[exposed_copper_shingle_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingle_slab_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-shingle-stairs"></a>
## 斑驳的铜砖瓦楼梯（exposed_copper_shingle_stairs · 方块）

- 编号：`block:create:exposed_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_shingle_stairs` → `createbedrock:exposed_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_shingle_stairs.json)。
- Java 模型入口：[exposed_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingle_stairs_inner.json)、[exposed_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingle_stairs_outer.json)、[exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingle_stairs.json)、[exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_shingle_stairs.json)。
- Java 状态：[exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_shingle_stairs` / block：[exposed_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_shingle_stairs_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingle_stairs_from_deoxidising.json)、[exposed_copper_shingle_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingle_stairs_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-shingles"></a>
## 斑驳的铜砖瓦（exposed_copper_shingles · 方块）

- 编号：`block:create:exposed_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_shingles` → `createbedrock:exposed_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_shingles.json)。
- Java 模型入口：[exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingles.json)、[exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_shingles.json)。
- Java 状态：[exposed_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_shingles` / block：[exposed_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_shingles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingles_from_deoxidising.json)、[exposed_copper_shingles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_shingles_from_removing_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-tile-slab"></a>
## 斑驳的铜瓦台阶（exposed_copper_tile_slab · 方块）

- 编号：`block:create:exposed_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_tile_slab` → `createbedrock:exposed_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_tile_slab.json)。
- Java 模型入口：[exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tile_slab.json)、[exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tiles.json)、[exposed_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tile_slab_top.json)、[exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_tile_slab.json)。
- Java 状态：[exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_tile_slab` / block：[exposed_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_tile_slab_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tile_slab_from_deoxidising.json)、[exposed_copper_tile_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tile_slab_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-tile-stairs"></a>
## 斑驳的铜瓦楼梯（exposed_copper_tile_stairs · 方块）

- 编号：`block:create:exposed_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_tile_stairs` → `createbedrock:exposed_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_tile_stairs.json)。
- Java 模型入口：[exposed_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tile_stairs_inner.json)、[exposed_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tile_stairs_outer.json)、[exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tile_stairs.json)、[exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_tile_stairs.json)。
- Java 状态：[exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_tile_stairs` / block：[exposed_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_tile_stairs_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tile_stairs_from_deoxidising.json)、[exposed_copper_tile_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tile_stairs_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-exposed-copper-tiles"></a>
## 斑驳的铜瓦（exposed_copper_tiles · 方块）

- 编号：`block:create:exposed_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:exposed_copper_tiles` → `createbedrock:exposed_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[exposed_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/exposed_copper_tiles.json)。
- Java 模型入口：[exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tiles.json)、[exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/exposed_copper_tiles.json)。
- Java 状态：[exposed_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/exposed_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:exposed_copper_tiles` / block：[exposed_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/exposed_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[exposed_copper_tiles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tiles_from_deoxidising.json)、[exposed_copper_tiles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/exposed_copper_tiles_from_removing_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-shingle-slab"></a>
## 氧化的铜砖瓦台阶（oxidized_copper_shingle_slab · 方块）

- 编号：`block:create:oxidized_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_shingle_slab` → `createbedrock:oxidized_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_shingle_slab.json)。
- Java 模型入口：[oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingle_slab.json)、[oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingles.json)、[oxidized_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingle_slab_top.json)、[oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_shingle_slab.json)。
- Java 状态：[oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_shingle_slab` / block：[oxidized_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_shingle_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_shingle_slab_from_removing_wax.json)、[oxidized_copper_shingle_slab.json](../../../src/generated/resources/data/create/recipe/oxidized_copper_shingle_slab.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-shingle-stairs"></a>
## 氧化的铜砖瓦楼梯（oxidized_copper_shingle_stairs · 方块）

- 编号：`block:create:oxidized_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_shingle_stairs` → `createbedrock:oxidized_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_shingle_stairs.json)。
- Java 模型入口：[oxidized_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingle_stairs_inner.json)、[oxidized_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingle_stairs_outer.json)、[oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingle_stairs.json)、[oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_shingle_stairs.json)。
- Java 状态：[oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_shingle_stairs` / block：[oxidized_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_shingle_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_shingle_stairs_from_removing_wax.json)、[oxidized_copper_shingle_stairs.json](../../../src/generated/resources/data/create/recipe/oxidized_copper_shingle_stairs.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-shingles"></a>
## 氧化的铜砖瓦（oxidized_copper_shingles · 方块）

- 编号：`block:create:oxidized_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_shingles` → `createbedrock:oxidized_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_shingles.json)。
- Java 模型入口：[oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingles.json)、[oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_shingles.json)。
- Java 状态：[oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_shingles` / block：[oxidized_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_shingles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_shingles_from_removing_wax.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-tile-slab"></a>
## 氧化的铜瓦台阶（oxidized_copper_tile_slab · 方块）

- 编号：`block:create:oxidized_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_tile_slab` → `createbedrock:oxidized_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_tile_slab.json)。
- Java 模型入口：[oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tile_slab.json)、[oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tiles.json)、[oxidized_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tile_slab_top.json)、[oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_tile_slab.json)。
- Java 状态：[oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_tile_slab` / block：[oxidized_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_tile_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_tile_slab_from_removing_wax.json)、[oxidized_copper_tile_slab.json](../../../src/generated/resources/data/create/recipe/oxidized_copper_tile_slab.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-tile-stairs"></a>
## 氧化的铜瓦楼梯（oxidized_copper_tile_stairs · 方块）

- 编号：`block:create:oxidized_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_tile_stairs` → `createbedrock:oxidized_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_tile_stairs.json)。
- Java 模型入口：[oxidized_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tile_stairs_inner.json)、[oxidized_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tile_stairs_outer.json)、[oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tile_stairs.json)、[oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_tile_stairs.json)。
- Java 状态：[oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_tile_stairs` / block：[oxidized_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_tile_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_tile_stairs_from_removing_wax.json)、[oxidized_copper_tile_stairs.json](../../../src/generated/resources/data/create/recipe/oxidized_copper_tile_stairs.json)（共 3 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oxidized-copper-tiles"></a>
## 氧化的铜瓦（oxidized_copper_tiles · 方块）

- 编号：`block:create:oxidized_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oxidized_copper_tiles` → `createbedrock:oxidized_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oxidized_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/oxidized_copper_tiles.json)。
- Java 模型入口：[oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tiles.json)、[oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/oxidized_copper_tiles.json)。
- Java 状态：[oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/oxidized_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oxidized_copper_tiles` / block：[oxidized_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oxidized_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oxidized_copper_tiles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/oxidized_copper_tiles_from_removing_wax.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-shingle-slab"></a>
## 涂蜡铜砖瓦台阶（waxed_copper_shingle_slab · 方块）

- 编号：`block:create:waxed_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_shingle_slab` → `createbedrock:waxed_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_shingle_slab.json)。
- Java 模型入口：[waxed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingle_slab.json)、[copper_shingles.json](../../../src/generated/resources/assets/create/models/block/copper_shingles.json)、[waxed_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingle_slab_top.json)、[waxed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_shingle_slab.json)。
- Java 状态：[waxed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_shingle_slab` / block：[waxed_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_shingle_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_shingle_slab_from_honeycomb.json)、[waxed_copper_shingle_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_shingle_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-shingle-stairs"></a>
## 涂蜡铜砖瓦楼梯（waxed_copper_shingle_stairs · 方块）

- 编号：`block:create:waxed_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_shingle_stairs` → `createbedrock:waxed_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_shingle_stairs.json)。
- Java 模型入口：[waxed_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingle_stairs_inner.json)、[waxed_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingle_stairs_outer.json)、[waxed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingle_stairs.json)、[waxed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_shingle_stairs.json)。
- Java 状态：[waxed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_shingle_stairs` / block：[waxed_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_shingle_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_shingle_stairs_from_honeycomb.json)、[waxed_copper_shingle_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_shingle_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-shingles"></a>
## 涂蜡铜砖瓦（waxed_copper_shingles · 方块）

- 编号：`block:create:waxed_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_shingles` → `createbedrock:waxed_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_shingles.json)。
- Java 模型入口：[waxed_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_shingles.json)、[waxed_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_shingles.json)。
- Java 状态：[waxed_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_shingles` / block：[waxed_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_shingles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_shingles_from_honeycomb.json)、[waxed_copper_shingles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_shingles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-tile-slab"></a>
## 涂蜡铜瓦台阶（waxed_copper_tile_slab · 方块）

- 编号：`block:create:waxed_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_tile_slab` → `createbedrock:waxed_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_tile_slab.json)。
- Java 模型入口：[waxed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tile_slab.json)、[copper_tiles.json](../../../src/generated/resources/assets/create/models/block/copper_tiles.json)、[waxed_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tile_slab_top.json)、[waxed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_tile_slab.json)。
- Java 状态：[waxed_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_tile_slab` / block：[waxed_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_tile_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_tile_slab_from_honeycomb.json)、[waxed_copper_tile_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_tile_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-tile-stairs"></a>
## 涂蜡铜瓦楼梯（waxed_copper_tile_stairs · 方块）

- 编号：`block:create:waxed_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_tile_stairs` → `createbedrock:waxed_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_tile_stairs.json)。
- Java 模型入口：[waxed_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tile_stairs_inner.json)、[waxed_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tile_stairs_outer.json)、[waxed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tile_stairs.json)、[waxed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_tile_stairs.json)。
- Java 状态：[waxed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_tile_stairs` / block：[waxed_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_tile_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_tile_stairs_from_honeycomb.json)、[waxed_copper_tile_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_tile_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-waxed-copper-tiles"></a>
## 涂蜡铜瓦（waxed_copper_tiles · 方块）

- 编号：`block:create:waxed_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_copper_tiles` → `createbedrock:waxed_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_copper_tiles.json)。
- Java 模型入口：[waxed_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/waxed_copper_tiles.json)、[waxed_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/waxed_copper_tiles.json)。
- Java 状态：[waxed_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/waxed_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_copper_tiles` / block：[waxed_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_copper_tiles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_copper_tiles_from_honeycomb.json)、[waxed_copper_tiles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_copper_tiles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。
3. 行为：核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
