# 铜质建筑变体：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [斑驳的涂蜡铜砖瓦台阶（waxed_exposed_copper_shingle_slab · 方块）](#object-block-create-waxed-exposed-copper-shingle-slab)
- [斑驳的涂蜡铜砖瓦楼梯（waxed_exposed_copper_shingle_stairs · 方块）](#object-block-create-waxed-exposed-copper-shingle-stairs)
- [斑驳的涂蜡铜砖瓦（waxed_exposed_copper_shingles · 方块）](#object-block-create-waxed-exposed-copper-shingles)
- [斑驳的涂蜡铜瓦台阶（waxed_exposed_copper_tile_slab · 方块）](#object-block-create-waxed-exposed-copper-tile-slab)
- [斑驳的涂蜡铜瓦楼梯（waxed_exposed_copper_tile_stairs · 方块）](#object-block-create-waxed-exposed-copper-tile-stairs)
- [斑驳的涂蜡铜瓦（waxed_exposed_copper_tiles · 方块）](#object-block-create-waxed-exposed-copper-tiles)
- [氧化的涂蜡铜砖瓦台阶（waxed_oxidized_copper_shingle_slab · 方块）](#object-block-create-waxed-oxidized-copper-shingle-slab)
- [氧化的涂蜡铜砖瓦楼梯（waxed_oxidized_copper_shingle_stairs · 方块）](#object-block-create-waxed-oxidized-copper-shingle-stairs)
- [氧化的涂蜡铜砖瓦（waxed_oxidized_copper_shingles · 方块）](#object-block-create-waxed-oxidized-copper-shingles)
- [氧化的涂蜡铜瓦台阶（waxed_oxidized_copper_tile_slab · 方块）](#object-block-create-waxed-oxidized-copper-tile-slab)
- [氧化的涂蜡铜瓦楼梯（waxed_oxidized_copper_tile_stairs · 方块）](#object-block-create-waxed-oxidized-copper-tile-stairs)
- [氧化的涂蜡铜瓦（waxed_oxidized_copper_tiles · 方块）](#object-block-create-waxed-oxidized-copper-tiles)
- [锈蚀的涂蜡铜砖瓦台阶（waxed_weathered_copper_shingle_slab · 方块）](#object-block-create-waxed-weathered-copper-shingle-slab)
- [锈蚀的涂蜡铜砖瓦楼梯（waxed_weathered_copper_shingle_stairs · 方块）](#object-block-create-waxed-weathered-copper-shingle-stairs)
- [锈蚀的涂蜡铜砖瓦（waxed_weathered_copper_shingles · 方块）](#object-block-create-waxed-weathered-copper-shingles)
- [锈蚀的涂蜡铜瓦台阶（waxed_weathered_copper_tile_slab · 方块）](#object-block-create-waxed-weathered-copper-tile-slab)
- [锈蚀的涂蜡铜瓦楼梯（waxed_weathered_copper_tile_stairs · 方块）](#object-block-create-waxed-weathered-copper-tile-stairs)
- [锈蚀的涂蜡铜瓦（waxed_weathered_copper_tiles · 方块）](#object-block-create-waxed-weathered-copper-tiles)
- [锈蚀的铜砖瓦台阶（weathered_copper_shingle_slab · 方块）](#object-block-create-weathered-copper-shingle-slab)
- [锈蚀的铜砖瓦楼梯（weathered_copper_shingle_stairs · 方块）](#object-block-create-weathered-copper-shingle-stairs)
- [锈蚀的铜砖瓦（weathered_copper_shingles · 方块）](#object-block-create-weathered-copper-shingles)
- [锈蚀的铜瓦台阶（weathered_copper_tile_slab · 方块）](#object-block-create-weathered-copper-tile-slab)
- [锈蚀的铜瓦楼梯（weathered_copper_tile_stairs · 方块）](#object-block-create-weathered-copper-tile-stairs)
- [锈蚀的铜瓦（weathered_copper_tiles · 方块）](#object-block-create-weathered-copper-tiles)

<a id="object-block-create-waxed-exposed-copper-shingle-slab"></a>
## 斑驳的涂蜡铜砖瓦台阶（waxed_exposed_copper_shingle_slab · 方块）

- 编号：`block:create:waxed_exposed_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_shingle_slab` → `createbedrock:waxed_exposed_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_shingle_slab.json)。
- Java 模型入口：[waxed_exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingle_slab.json)、[exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_shingles.json)、[waxed_exposed_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingle_slab_top.json)、[waxed_exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_shingle_slab.json)。
- Java 状态：[waxed_exposed_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_shingle_slab` / block：[waxed_exposed_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_shingle_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_shingle_slab_from_honeycomb.json)、[waxed_exposed_copper_shingle_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_shingle_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-exposed-copper-shingle-stairs"></a>
## 斑驳的涂蜡铜砖瓦楼梯（waxed_exposed_copper_shingle_stairs · 方块）

- 编号：`block:create:waxed_exposed_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_shingle_stairs` → `createbedrock:waxed_exposed_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_shingle_stairs.json)。
- Java 模型入口：[waxed_exposed_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingle_stairs_inner.json)、[waxed_exposed_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingle_stairs_outer.json)、[waxed_exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingle_stairs.json)、[waxed_exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_shingle_stairs.json)。
- Java 状态：[waxed_exposed_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_shingle_stairs` / block：[waxed_exposed_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_shingle_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_shingle_stairs_from_honeycomb.json)、[waxed_exposed_copper_shingle_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_shingle_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-exposed-copper-shingles"></a>
## 斑驳的涂蜡铜砖瓦（waxed_exposed_copper_shingles · 方块）

- 编号：`block:create:waxed_exposed_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_shingles` → `createbedrock:waxed_exposed_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_shingles.json)。
- Java 模型入口：[waxed_exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_shingles.json)、[waxed_exposed_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_shingles.json)。
- Java 状态：[waxed_exposed_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_shingles` / block：[waxed_exposed_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_shingles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_shingles_from_honeycomb.json)、[waxed_exposed_copper_shingles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_shingles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-exposed-copper-tile-slab"></a>
## 斑驳的涂蜡铜瓦台阶（waxed_exposed_copper_tile_slab · 方块）

- 编号：`block:create:waxed_exposed_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_tile_slab` → `createbedrock:waxed_exposed_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_tile_slab.json)。
- Java 模型入口：[waxed_exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tile_slab.json)、[exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/exposed_copper_tiles.json)、[waxed_exposed_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tile_slab_top.json)、[waxed_exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_tile_slab.json)。
- Java 状态：[waxed_exposed_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_tile_slab` / block：[waxed_exposed_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_tile_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_tile_slab_from_honeycomb.json)、[waxed_exposed_copper_tile_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_tile_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-exposed-copper-tile-stairs"></a>
## 斑驳的涂蜡铜瓦楼梯（waxed_exposed_copper_tile_stairs · 方块）

- 编号：`block:create:waxed_exposed_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_tile_stairs` → `createbedrock:waxed_exposed_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_tile_stairs.json)。
- Java 模型入口：[waxed_exposed_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tile_stairs_inner.json)、[waxed_exposed_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tile_stairs_outer.json)、[waxed_exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tile_stairs.json)、[waxed_exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_tile_stairs.json)。
- Java 状态：[waxed_exposed_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_tile_stairs` / block：[waxed_exposed_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_tile_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_tile_stairs_from_honeycomb.json)、[waxed_exposed_copper_tile_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_tile_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-exposed-copper-tiles"></a>
## 斑驳的涂蜡铜瓦（waxed_exposed_copper_tiles · 方块）

- 编号：`block:create:waxed_exposed_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_exposed_copper_tiles` → `createbedrock:waxed_exposed_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_exposed_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_exposed_copper_tiles.json)。
- Java 模型入口：[waxed_exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/waxed_exposed_copper_tiles.json)、[waxed_exposed_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/waxed_exposed_copper_tiles.json)。
- Java 状态：[waxed_exposed_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/waxed_exposed_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_exposed_copper_tiles` / block：[waxed_exposed_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_exposed_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_exposed_copper_tiles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_exposed_copper_tiles_from_honeycomb.json)、[waxed_exposed_copper_tiles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_exposed_copper_tiles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-shingle-slab"></a>
## 氧化的涂蜡铜砖瓦台阶（waxed_oxidized_copper_shingle_slab · 方块）

- 编号：`block:create:waxed_oxidized_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_shingle_slab` → `createbedrock:waxed_oxidized_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_shingle_slab.json)。
- Java 模型入口：[waxed_oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingle_slab.json)、[oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_shingles.json)、[waxed_oxidized_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingle_slab_top.json)、[waxed_oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_shingle_slab.json)。
- Java 状态：[waxed_oxidized_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_shingle_slab` / block：[waxed_oxidized_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_shingle_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_shingle_slab_from_honeycomb.json)、[waxed_oxidized_copper_shingle_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_shingle_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-shingle-stairs"></a>
## 氧化的涂蜡铜砖瓦楼梯（waxed_oxidized_copper_shingle_stairs · 方块）

- 编号：`block:create:waxed_oxidized_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_shingle_stairs` → `createbedrock:waxed_oxidized_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_shingle_stairs.json)。
- Java 模型入口：[waxed_oxidized_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingle_stairs_inner.json)、[waxed_oxidized_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingle_stairs_outer.json)、[waxed_oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingle_stairs.json)、[waxed_oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_shingle_stairs.json)。
- Java 状态：[waxed_oxidized_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_shingle_stairs` / block：[waxed_oxidized_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_shingle_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_shingle_stairs_from_honeycomb.json)、[waxed_oxidized_copper_shingle_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_shingle_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-shingles"></a>
## 氧化的涂蜡铜砖瓦（waxed_oxidized_copper_shingles · 方块）

- 编号：`block:create:waxed_oxidized_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_shingles` → `createbedrock:waxed_oxidized_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_shingles.json)。
- Java 模型入口：[waxed_oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_shingles.json)、[waxed_oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_shingles.json)。
- Java 状态：[waxed_oxidized_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_shingles` / block：[waxed_oxidized_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_shingles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_shingles_from_honeycomb.json)、[waxed_oxidized_copper_shingles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_shingles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-tile-slab"></a>
## 氧化的涂蜡铜瓦台阶（waxed_oxidized_copper_tile_slab · 方块）

- 编号：`block:create:waxed_oxidized_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_tile_slab` → `createbedrock:waxed_oxidized_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_tile_slab.json)。
- Java 模型入口：[waxed_oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tile_slab.json)、[oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/oxidized_copper_tiles.json)、[waxed_oxidized_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tile_slab_top.json)、[waxed_oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_tile_slab.json)。
- Java 状态：[waxed_oxidized_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_tile_slab` / block：[waxed_oxidized_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_tile_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_tile_slab_from_honeycomb.json)、[waxed_oxidized_copper_tile_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_tile_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-tile-stairs"></a>
## 氧化的涂蜡铜瓦楼梯（waxed_oxidized_copper_tile_stairs · 方块）

- 编号：`block:create:waxed_oxidized_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_tile_stairs` → `createbedrock:waxed_oxidized_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_tile_stairs.json)。
- Java 模型入口：[waxed_oxidized_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tile_stairs_inner.json)、[waxed_oxidized_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tile_stairs_outer.json)、[waxed_oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tile_stairs.json)、[waxed_oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_tile_stairs.json)。
- Java 状态：[waxed_oxidized_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_tile_stairs` / block：[waxed_oxidized_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_tile_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_tile_stairs_from_honeycomb.json)、[waxed_oxidized_copper_tile_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_tile_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-oxidized-copper-tiles"></a>
## 氧化的涂蜡铜瓦（waxed_oxidized_copper_tiles · 方块）

- 编号：`block:create:waxed_oxidized_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_oxidized_copper_tiles` → `createbedrock:waxed_oxidized_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_oxidized_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_oxidized_copper_tiles.json)。
- Java 模型入口：[waxed_oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/waxed_oxidized_copper_tiles.json)、[waxed_oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/waxed_oxidized_copper_tiles.json)。
- Java 状态：[waxed_oxidized_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/waxed_oxidized_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_oxidized_copper_tiles` / block：[waxed_oxidized_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_oxidized_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_oxidized_copper_tiles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_oxidized_copper_tiles_from_honeycomb.json)、[waxed_oxidized_copper_tiles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_oxidized_copper_tiles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-shingle-slab"></a>
## 锈蚀的涂蜡铜砖瓦台阶（waxed_weathered_copper_shingle_slab · 方块）

- 编号：`block:create:waxed_weathered_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_shingle_slab` → `createbedrock:waxed_weathered_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_shingle_slab.json)。
- Java 模型入口：[waxed_weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingle_slab.json)、[weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingles.json)、[waxed_weathered_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingle_slab_top.json)、[waxed_weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_shingle_slab.json)。
- Java 状态：[waxed_weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_shingle_slab` / block：[waxed_weathered_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_shingle_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_shingle_slab_from_honeycomb.json)、[waxed_weathered_copper_shingle_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_shingle_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-shingle-stairs"></a>
## 锈蚀的涂蜡铜砖瓦楼梯（waxed_weathered_copper_shingle_stairs · 方块）

- 编号：`block:create:waxed_weathered_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_shingle_stairs` → `createbedrock:waxed_weathered_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_shingle_stairs.json)。
- Java 模型入口：[waxed_weathered_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingle_stairs_inner.json)、[waxed_weathered_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingle_stairs_outer.json)、[waxed_weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingle_stairs.json)、[waxed_weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_shingle_stairs.json)。
- Java 状态：[waxed_weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_shingle_stairs` / block：[waxed_weathered_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_shingle_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_shingle_stairs_from_honeycomb.json)、[waxed_weathered_copper_shingle_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_shingle_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-shingles"></a>
## 锈蚀的涂蜡铜砖瓦（waxed_weathered_copper_shingles · 方块）

- 编号：`block:create:waxed_weathered_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_shingles` → `createbedrock:waxed_weathered_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_shingles.json)。
- Java 模型入口：[waxed_weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_shingles.json)、[waxed_weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_shingles.json)。
- Java 状态：[waxed_weathered_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_shingles` / block：[waxed_weathered_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_shingles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_shingles_from_honeycomb.json)、[waxed_weathered_copper_shingles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_shingles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-tile-slab"></a>
## 锈蚀的涂蜡铜瓦台阶（waxed_weathered_copper_tile_slab · 方块）

- 编号：`block:create:waxed_weathered_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_tile_slab` → `createbedrock:waxed_weathered_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_tile_slab.json)。
- Java 模型入口：[waxed_weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tile_slab.json)、[weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tiles.json)、[waxed_weathered_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tile_slab_top.json)、[waxed_weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_tile_slab.json)。
- Java 状态：[waxed_weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_tile_slab` / block：[waxed_weathered_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_tile_slab_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_tile_slab_from_honeycomb.json)、[waxed_weathered_copper_tile_slab_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_tile_slab_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-tile-stairs"></a>
## 锈蚀的涂蜡铜瓦楼梯（waxed_weathered_copper_tile_stairs · 方块）

- 编号：`block:create:waxed_weathered_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_tile_stairs` → `createbedrock:waxed_weathered_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_tile_stairs.json)。
- Java 模型入口：[waxed_weathered_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tile_stairs_inner.json)、[waxed_weathered_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tile_stairs_outer.json)、[waxed_weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tile_stairs.json)、[waxed_weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_tile_stairs.json)。
- Java 状态：[waxed_weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_tile_stairs` / block：[waxed_weathered_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_tile_stairs_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_tile_stairs_from_honeycomb.json)、[waxed_weathered_copper_tile_stairs_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_tile_stairs_from_adding_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-waxed-weathered-copper-tiles"></a>
## 锈蚀的涂蜡铜瓦（waxed_weathered_copper_tiles · 方块）

- 编号：`block:create:waxed_weathered_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:waxed_weathered_copper_tiles` → `createbedrock:waxed_weathered_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[waxed_weathered_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/waxed_weathered_copper_tiles.json)。
- Java 模型入口：[waxed_weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/waxed_weathered_copper_tiles.json)、[waxed_weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/waxed_weathered_copper_tiles.json)。
- Java 状态：[waxed_weathered_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/waxed_weathered_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:waxed_weathered_copper_tiles` / block：[waxed_weathered_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/waxed_weathered_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[waxed_weathered_copper_tiles_from_honeycomb.json](../../../src/generated/resources/data/create/recipe/crafting/copper/waxed_weathered_copper_tiles_from_honeycomb.json)、[waxed_weathered_copper_tiles_from_adding_wax.json](../../../src/generated/resources/data/create/recipe/deploying/waxed_weathered_copper_tiles_from_adding_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-shingle-slab"></a>
## 锈蚀的铜砖瓦台阶（weathered_copper_shingle_slab · 方块）

- 编号：`block:create:weathered_copper_shingle_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_shingle_slab` → `createbedrock:weathered_copper_shingle_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_shingle_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_shingle_slab.json)。
- Java 模型入口：[weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingle_slab.json)、[weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingles.json)、[weathered_copper_shingle_slab_top.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingle_slab_top.json)、[weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_shingle_slab.json)。
- Java 状态：[weathered_copper_shingle_slab.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_shingle_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_shingle_slab` / block：[weathered_copper_shingle_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_shingle_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_shingle_slab_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingle_slab_from_deoxidising.json)、[weathered_copper_shingle_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingle_slab_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-shingle-stairs"></a>
## 锈蚀的铜砖瓦楼梯（weathered_copper_shingle_stairs · 方块）

- 编号：`block:create:weathered_copper_shingle_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_shingle_stairs` → `createbedrock:weathered_copper_shingle_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_shingle_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_shingle_stairs.json)。
- Java 模型入口：[weathered_copper_shingle_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingle_stairs_inner.json)、[weathered_copper_shingle_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingle_stairs_outer.json)、[weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingle_stairs.json)、[weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_shingle_stairs.json)。
- Java 状态：[weathered_copper_shingle_stairs.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_shingle_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_shingle_stairs` / block：[weathered_copper_shingle_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_shingle_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_shingle_stairs_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingle_stairs_from_deoxidising.json)、[weathered_copper_shingle_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingle_stairs_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-shingles"></a>
## 锈蚀的铜砖瓦（weathered_copper_shingles · 方块）

- 编号：`block:create:weathered_copper_shingles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_shingles` → `createbedrock:weathered_copper_shingles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_shingles.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_shingles.json)。
- Java 模型入口：[weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_shingles.json)、[weathered_copper_shingles.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_shingles.json)。
- Java 状态：[weathered_copper_shingles.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_shingles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_shingles` / block：[weathered_copper_shingles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_shingles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_shingles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingles_from_deoxidising.json)、[weathered_copper_shingles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_shingles_from_removing_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-tile-slab"></a>
## 锈蚀的铜瓦台阶（weathered_copper_tile_slab · 方块）

- 编号：`block:create:weathered_copper_tile_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_tile_slab` → `createbedrock:weathered_copper_tile_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_tile_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_tile_slab.json)。
- Java 模型入口：[weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tile_slab.json)、[weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tiles.json)、[weathered_copper_tile_slab_top.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tile_slab_top.json)、[weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_tile_slab.json)。
- Java 状态：[weathered_copper_tile_slab.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_tile_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_tile_slab` / block：[weathered_copper_tile_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_tile_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_tile_slab_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tile_slab_from_deoxidising.json)、[weathered_copper_tile_slab_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tile_slab_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-tile-stairs"></a>
## 锈蚀的铜瓦楼梯（weathered_copper_tile_stairs · 方块）

- 编号：`block:create:weathered_copper_tile_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_tile_stairs` → `createbedrock:weathered_copper_tile_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_tile_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_tile_stairs.json)。
- Java 模型入口：[weathered_copper_tile_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tile_stairs_inner.json)、[weathered_copper_tile_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tile_stairs_outer.json)、[weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tile_stairs.json)、[weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_tile_stairs.json)。
- Java 状态：[weathered_copper_tile_stairs.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_tile_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_tile_stairs` / block：[weathered_copper_tile_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_tile_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_tile_stairs_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tile_stairs_from_deoxidising.json)、[weathered_copper_tile_stairs_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tile_stairs_from_removing_wax.json)（共 4 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-weathered-copper-tiles"></a>
## 锈蚀的铜瓦（weathered_copper_tiles · 方块）

- 编号：`block:create:weathered_copper_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_copper_tiles` → `createbedrock:weathered_copper_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_copper_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_copper_tiles.json)。
- Java 模型入口：[weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/block/weathered_copper_tiles.json)、[weathered_copper_tiles.json](../../../src/generated/resources/assets/create/models/item/weathered_copper_tiles.json)。
- Java 状态：[weathered_copper_tiles.json](../../../src/generated/resources/assets/create/blockstates/weathered_copper_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_copper_tiles` / block：[weathered_copper_tiles.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_copper_tiles.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weathered_copper_tiles_from_deoxidising.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tiles_from_deoxidising.json)、[weathered_copper_tiles_from_removing_wax.json](../../../src/generated/resources/data/create/recipe/deploying/weathered_copper_tiles_from_removing_wax.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
