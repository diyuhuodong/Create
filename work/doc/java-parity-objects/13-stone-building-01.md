# 石材与建筑形状：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [安山岩柱（andesite_pillar · 方块）](#object-block-create-andesite-pillar)
- [皓蓝石（asurine · 方块）](#object-block-create-asurine)
- [皓蓝石柱（asurine_pillar · 方块）](#object-block-create-asurine-pillar)
- [方解石柱（calcite_pillar · 方块）](#object-block-create-calcite-pillar)
- [绯红岩（crimsite · 方块）](#object-block-create-crimsite)
- [绯红岩柱（crimsite_pillar · 方块）](#object-block-create-crimsite-pillar)
- [切制安山岩（cut_andesite · 方块）](#object-block-create-cut-andesite)
- [切制安山岩砖台阶（cut_andesite_brick_slab · 方块）](#object-block-create-cut-andesite-brick-slab)
- [切制安山岩砖块楼梯（cut_andesite_brick_stairs · 方块）](#object-block-create-cut-andesite-brick-stairs)
- [切制安山岩砖块墙（cut_andesite_brick_wall · 方块）](#object-block-create-cut-andesite-brick-wall)
- [切制安山岩砖块（cut_andesite_bricks · 方块）](#object-block-create-cut-andesite-bricks)
- [切制安山岩台阶（cut_andesite_slab · 方块）](#object-block-create-cut-andesite-slab)
- [切制安山岩楼梯（cut_andesite_stairs · 方块）](#object-block-create-cut-andesite-stairs)
- [切制安山岩墙（cut_andesite_wall · 方块）](#object-block-create-cut-andesite-wall)
- [切制皓蓝石（cut_asurine · 方块）](#object-block-create-cut-asurine)
- [切制皓蓝石砖块台阶（cut_asurine_brick_slab · 方块）](#object-block-create-cut-asurine-brick-slab)
- [切制皓蓝石砖块楼梯（cut_asurine_brick_stairs · 方块）](#object-block-create-cut-asurine-brick-stairs)
- [切制皓蓝石砖块墙（cut_asurine_brick_wall · 方块）](#object-block-create-cut-asurine-brick-wall)
- [切制皓蓝石砖块（cut_asurine_bricks · 方块）](#object-block-create-cut-asurine-bricks)
- [切制皓蓝石台阶（cut_asurine_slab · 方块）](#object-block-create-cut-asurine-slab)
- [切制皓蓝石楼梯（cut_asurine_stairs · 方块）](#object-block-create-cut-asurine-stairs)
- [切制皓蓝石墙（cut_asurine_wall · 方块）](#object-block-create-cut-asurine-wall)
- [切制方解石（cut_calcite · 方块）](#object-block-create-cut-calcite)
- [切制方解石砖块台阶（cut_calcite_brick_slab · 方块）](#object-block-create-cut-calcite-brick-slab)

<a id="object-block-create-andesite-pillar"></a>
## 安山岩柱（andesite_pillar · 方块）

- 编号：`block:create:andesite_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_pillar` → `createbedrock:andesite_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_pillar.json)。
- Java 模型入口：[andesite_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/andesite_pillar_horizontal.json)、[andesite_pillar.json](../../../src/generated/resources/assets/create/models/block/andesite_pillar.json)、[andesite_pillar.json](../../../src/generated/resources/assets/create/models/item/andesite_pillar.json)。
- Java 状态：[andesite_pillar.json](../../../src/generated/resources/assets/create/blockstates/andesite_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_pillar` / block：[andesite_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/andesite_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_pillar_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/andesite_pillar_from_stone_types_andesite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-asurine"></a>
## 皓蓝石（asurine · 方块）

- 编号：`block:create:asurine`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:asurine` → `createbedrock:asurine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[asurine.json](../../../src/generated/resources/data/create/.wiki/block_info/asurine.json)。
- Java 模型入口：[asurine_natural_0.json](../../../src/generated/resources/assets/create/models/block/asurine_natural_0.json)、[asurine_natural_1.json](../../../src/generated/resources/assets/create/models/block/asurine_natural_1.json)、[asurine_natural_2.json](../../../src/generated/resources/assets/create/models/block/asurine_natural_2.json)、[asurine_natural_3.json](../../../src/generated/resources/assets/create/models/block/asurine_natural_3.json)、[asurine.json](../../../src/generated/resources/assets/create/models/item/asurine.json)。
- Java 状态：[asurine.json](../../../src/generated/resources/assets/create/blockstates/asurine.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:asurine` / block：[asurine.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/asurine.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[asurine_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/asurine_from_stone_types_asurine_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-asurine-pillar"></a>
## 皓蓝石柱（asurine_pillar · 方块）

- 编号：`block:create:asurine_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:asurine_pillar` → `createbedrock:asurine_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[asurine_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/asurine_pillar.json)。
- Java 模型入口：[asurine_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/asurine_pillar_horizontal.json)、[asurine_pillar.json](../../../src/generated/resources/assets/create/models/block/asurine_pillar.json)、[asurine_pillar.json](../../../src/generated/resources/assets/create/models/item/asurine_pillar.json)。
- Java 状态：[asurine_pillar.json](../../../src/generated/resources/assets/create/blockstates/asurine_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:asurine_pillar` / block：[asurine_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/asurine_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[asurine_pillar_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/asurine_pillar_from_stone_types_asurine_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-calcite-pillar"></a>
## 方解石柱（calcite_pillar · 方块）

- 编号：`block:create:calcite_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:calcite_pillar` → `createbedrock:calcite_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[calcite_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/calcite_pillar.json)。
- Java 模型入口：[calcite_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/calcite_pillar_horizontal.json)、[calcite_pillar.json](../../../src/generated/resources/assets/create/models/block/calcite_pillar.json)、[calcite_pillar.json](../../../src/generated/resources/assets/create/models/item/calcite_pillar.json)。
- Java 状态：[calcite_pillar.json](../../../src/generated/resources/assets/create/blockstates/calcite_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:calcite_pillar` / block：[calcite_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/calcite_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[calcite_pillar_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/calcite_pillar_from_stone_types_calcite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-crimsite"></a>
## 绯红岩（crimsite · 方块）

- 编号：`block:create:crimsite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crimsite` → `createbedrock:crimsite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crimsite.json](../../../src/generated/resources/data/create/.wiki/block_info/crimsite.json)。
- Java 模型入口：[crimsite_natural_0.json](../../../src/generated/resources/assets/create/models/block/crimsite_natural_0.json)、[crimsite_natural_1.json](../../../src/generated/resources/assets/create/models/block/crimsite_natural_1.json)、[crimsite_natural_2.json](../../../src/generated/resources/assets/create/models/block/crimsite_natural_2.json)、[crimsite_natural_3.json](../../../src/generated/resources/assets/create/models/block/crimsite_natural_3.json)、[crimsite.json](../../../src/generated/resources/assets/create/models/item/crimsite.json)。
- Java 状态：[crimsite.json](../../../src/generated/resources/assets/create/blockstates/crimsite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crimsite` / block：[crimsite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/crimsite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crimsite_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/crimsite_from_stone_types_crimsite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-crimsite-pillar"></a>
## 绯红岩柱（crimsite_pillar · 方块）

- 编号：`block:create:crimsite_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crimsite_pillar` → `createbedrock:crimsite_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crimsite_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/crimsite_pillar.json)。
- Java 模型入口：[crimsite_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/crimsite_pillar_horizontal.json)、[crimsite_pillar.json](../../../src/generated/resources/assets/create/models/block/crimsite_pillar.json)、[crimsite_pillar.json](../../../src/generated/resources/assets/create/models/item/crimsite_pillar.json)。
- Java 状态：[crimsite_pillar.json](../../../src/generated/resources/assets/create/blockstates/crimsite_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crimsite_pillar` / block：[crimsite_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/crimsite_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crimsite_pillar_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/crimsite_pillar_from_stone_types_crimsite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite"></a>
## 切制安山岩（cut_andesite · 方块）

- 编号：`block:create:cut_andesite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite` → `createbedrock:cut_andesite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite.json)。
- Java 模型入口：[cut_andesite.json](../../../src/generated/resources/assets/create/models/block/cut_andesite.json)、[cut_andesite.json](../../../src/generated/resources/assets/create/models/item/cut_andesite.json)。
- Java 状态：[cut_andesite.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite` / block：[cut_andesite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_from_stone_types_andesite_stonecutting.json)、[cut_andesite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_andesite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-brick-slab"></a>
## 切制安山岩砖台阶（cut_andesite_brick_slab · 方块）

- 编号：`block:create:cut_andesite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_brick_slab` → `createbedrock:cut_andesite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_brick_slab.json)。
- Java 模型入口：[cut_andesite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_brick_slab.json)、[cut_andesite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_bricks.json)、[cut_andesite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_brick_slab_top.json)、[cut_andesite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_brick_slab.json)。
- Java 状态：[cut_andesite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_brick_slab` / block：[cut_andesite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_slab.json)、[cut_andesite_brick_slab_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_slab_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-brick-stairs"></a>
## 切制安山岩砖块楼梯（cut_andesite_brick_stairs · 方块）

- 编号：`block:create:cut_andesite_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_brick_stairs` → `createbedrock:cut_andesite_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_brick_stairs.json)。
- Java 模型入口：[cut_andesite_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_brick_stairs_inner.json)、[cut_andesite_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_brick_stairs_outer.json)、[cut_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_brick_stairs.json)、[cut_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_brick_stairs.json)。
- Java 状态：[cut_andesite_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_brick_stairs` / block：[cut_andesite_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_stairs.json)、[cut_andesite_brick_stairs_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_stairs_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-brick-wall"></a>
## 切制安山岩砖块墙（cut_andesite_brick_wall · 方块）

- 编号：`block:create:cut_andesite_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_brick_wall` → `createbedrock:cut_andesite_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_brick_wall.json)。
- Java 模型入口：[cut_andesite_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_bricks_wall_post.json)、[cut_andesite_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_bricks_wall_side.json)、[cut_andesite_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_bricks_wall_side_tall.json)、[cut_andesite_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_brick_wall.json)。
- Java 状态：[cut_andesite_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_brick_wall` / block：[cut_andesite_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_wall.json)、[cut_andesite_brick_wall_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_wall_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-bricks"></a>
## 切制安山岩砖块（cut_andesite_bricks · 方块）

- 编号：`block:create:cut_andesite_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_bricks` → `createbedrock:cut_andesite_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_bricks.json)。
- Java 模型入口：[cut_andesite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_bricks.json)、[cut_andesite_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_bricks.json)。
- Java 状态：[cut_andesite_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_bricks` / block：[cut_andesite_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_andesite_brick_slab_recycling.json)、[cut_andesite_bricks_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_bricks_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-slab"></a>
## 切制安山岩台阶（cut_andesite_slab · 方块）

- 编号：`block:create:cut_andesite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_slab` → `createbedrock:cut_andesite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_slab.json)。
- Java 模型入口：[cut_andesite_slab.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_slab.json)、[cut_andesite.json](../../../src/generated/resources/assets/create/models/block/cut_andesite.json)、[cut_andesite_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_slab_top.json)、[cut_andesite_slab.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_slab.json)。
- Java 状态：[cut_andesite_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_slab` / block：[cut_andesite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_slab.json](../../../src/generated/resources/data/create/recipe/cut_andesite_slab.json)、[cut_andesite_slab_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_slab_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-stairs"></a>
## 切制安山岩楼梯（cut_andesite_stairs · 方块）

- 编号：`block:create:cut_andesite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_stairs` → `createbedrock:cut_andesite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_stairs.json)。
- Java 模型入口：[cut_andesite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_stairs_inner.json)、[cut_andesite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_stairs_outer.json)、[cut_andesite_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_stairs.json)、[cut_andesite_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_stairs.json)。
- Java 状态：[cut_andesite_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_stairs` / block：[cut_andesite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_stairs.json](../../../src/generated/resources/data/create/recipe/cut_andesite_stairs.json)、[cut_andesite_stairs_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_stairs_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-andesite-wall"></a>
## 切制安山岩墙（cut_andesite_wall · 方块）

- 编号：`block:create:cut_andesite_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_andesite_wall` → `createbedrock:cut_andesite_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_andesite_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_andesite_wall.json)。
- Java 模型入口：[cut_andesite_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_wall_post.json)、[cut_andesite_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_wall_side.json)、[cut_andesite_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_andesite_wall_side_tall.json)、[cut_andesite_wall.json](../../../src/generated/resources/assets/create/models/item/cut_andesite_wall.json)。
- Java 状态：[cut_andesite_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_andesite_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_andesite_wall` / block：[cut_andesite_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_andesite_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_andesite_wall.json](../../../src/generated/resources/data/create/recipe/cut_andesite_wall.json)、[cut_andesite_wall_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_andesite_wall_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine"></a>
## 切制皓蓝石（cut_asurine · 方块）

- 编号：`block:create:cut_asurine`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine` → `createbedrock:cut_asurine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine.json)。
- Java 模型入口：[cut_asurine.json](../../../src/generated/resources/assets/create/models/block/cut_asurine.json)、[cut_asurine.json](../../../src/generated/resources/assets/create/models/item/cut_asurine.json)。
- Java 状态：[cut_asurine.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine` / block：[cut_asurine.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_from_stone_types_asurine_stonecutting.json)、[cut_asurine_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_asurine_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-brick-slab"></a>
## 切制皓蓝石砖块台阶（cut_asurine_brick_slab · 方块）

- 编号：`block:create:cut_asurine_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_brick_slab` → `createbedrock:cut_asurine_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_brick_slab.json)。
- Java 模型入口：[cut_asurine_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_brick_slab.json)、[cut_asurine_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_bricks.json)、[cut_asurine_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_brick_slab_top.json)、[cut_asurine_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_brick_slab.json)。
- Java 状态：[cut_asurine_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_brick_slab` / block：[cut_asurine_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_slab.json)、[cut_asurine_brick_slab_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_slab_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-brick-stairs"></a>
## 切制皓蓝石砖块楼梯（cut_asurine_brick_stairs · 方块）

- 编号：`block:create:cut_asurine_brick_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_brick_stairs` → `createbedrock:cut_asurine_brick_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_brick_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_brick_stairs.json)。
- Java 模型入口：[cut_asurine_brick_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_brick_stairs_inner.json)、[cut_asurine_brick_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_brick_stairs_outer.json)、[cut_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_brick_stairs.json)、[cut_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_brick_stairs.json)。
- Java 状态：[cut_asurine_brick_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_brick_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_brick_stairs` / block：[cut_asurine_brick_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_brick_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_brick_stairs.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_stairs.json)、[cut_asurine_brick_stairs_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_stairs_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-brick-wall"></a>
## 切制皓蓝石砖块墙（cut_asurine_brick_wall · 方块）

- 编号：`block:create:cut_asurine_brick_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_brick_wall` → `createbedrock:cut_asurine_brick_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_brick_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_brick_wall.json)。
- Java 模型入口：[cut_asurine_bricks_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_bricks_wall_post.json)、[cut_asurine_bricks_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_bricks_wall_side.json)、[cut_asurine_bricks_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_bricks_wall_side_tall.json)、[cut_asurine_brick_wall.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_brick_wall.json)。
- Java 状态：[cut_asurine_brick_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_brick_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_brick_wall` / block：[cut_asurine_brick_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_brick_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_brick_wall.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_wall.json)、[cut_asurine_brick_wall_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_wall_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-bricks"></a>
## 切制皓蓝石砖块（cut_asurine_bricks · 方块）

- 编号：`block:create:cut_asurine_bricks`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_bricks` → `createbedrock:cut_asurine_bricks`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_bricks.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_bricks.json)。
- Java 模型入口：[cut_asurine_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_bricks.json)、[cut_asurine_bricks.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_bricks.json)。
- Java 状态：[cut_asurine_bricks.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_bricks.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_bricks` / block：[cut_asurine_bricks.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_bricks.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_brick_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_asurine_brick_slab_recycling.json)、[cut_asurine_bricks_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_bricks_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-slab"></a>
## 切制皓蓝石台阶（cut_asurine_slab · 方块）

- 编号：`block:create:cut_asurine_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_slab` → `createbedrock:cut_asurine_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_slab.json)。
- Java 模型入口：[cut_asurine_slab.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_slab.json)、[cut_asurine.json](../../../src/generated/resources/assets/create/models/block/cut_asurine.json)、[cut_asurine_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_slab_top.json)、[cut_asurine_slab.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_slab.json)。
- Java 状态：[cut_asurine_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_slab` / block：[cut_asurine_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_slab.json](../../../src/generated/resources/data/create/recipe/cut_asurine_slab.json)、[cut_asurine_slab_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_slab_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-stairs"></a>
## 切制皓蓝石楼梯（cut_asurine_stairs · 方块）

- 编号：`block:create:cut_asurine_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_stairs` → `createbedrock:cut_asurine_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_stairs.json)。
- Java 模型入口：[cut_asurine_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_stairs_inner.json)、[cut_asurine_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_stairs_outer.json)、[cut_asurine_stairs.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_stairs.json)、[cut_asurine_stairs.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_stairs.json)。
- Java 状态：[cut_asurine_stairs.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_stairs` / block：[cut_asurine_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_stairs.json](../../../src/generated/resources/data/create/recipe/cut_asurine_stairs.json)、[cut_asurine_stairs_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_stairs_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-asurine-wall"></a>
## 切制皓蓝石墙（cut_asurine_wall · 方块）

- 编号：`block:create:cut_asurine_wall`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_asurine_wall` → `createbedrock:cut_asurine_wall`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_asurine_wall.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_asurine_wall.json)。
- Java 模型入口：[cut_asurine_wall_post.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_wall_post.json)、[cut_asurine_wall_side.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_wall_side.json)、[cut_asurine_wall_side_tall.json](../../../src/generated/resources/assets/create/models/block/cut_asurine_wall_side_tall.json)、[cut_asurine_wall.json](../../../src/generated/resources/assets/create/models/item/cut_asurine_wall.json)。
- Java 状态：[cut_asurine_wall.json](../../../src/generated/resources/assets/create/blockstates/cut_asurine_wall.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_asurine_wall` / block：[cut_asurine_wall.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_asurine_wall.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_asurine_wall.json](../../../src/generated/resources/data/create/recipe/cut_asurine_wall.json)、[cut_asurine_wall_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_asurine_wall_from_stone_types_asurine_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite"></a>
## 切制方解石（cut_calcite · 方块）

- 编号：`block:create:cut_calcite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite` → `createbedrock:cut_calcite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite.json)。
- Java 模型入口：[cut_calcite.json](../../../src/generated/resources/assets/create/models/block/cut_calcite.json)、[cut_calcite.json](../../../src/generated/resources/assets/create/models/item/cut_calcite.json)。
- Java 状态：[cut_calcite.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite` / block：[cut_calcite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_from_stone_types_calcite_stonecutting.json)、[cut_calcite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/cut_calcite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cut-calcite-brick-slab"></a>
## 切制方解石砖块台阶（cut_calcite_brick_slab · 方块）

- 编号：`block:create:cut_calcite_brick_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cut_calcite_brick_slab` → `createbedrock:cut_calcite_brick_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cut_calcite_brick_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/cut_calcite_brick_slab.json)。
- Java 模型入口：[cut_calcite_brick_slab.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_brick_slab.json)、[cut_calcite_bricks.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_bricks.json)、[cut_calcite_brick_slab_top.json](../../../src/generated/resources/assets/create/models/block/cut_calcite_brick_slab_top.json)、[cut_calcite_brick_slab.json](../../../src/generated/resources/assets/create/models/item/cut_calcite_brick_slab.json)。
- Java 状态：[cut_calcite_brick_slab.json](../../../src/generated/resources/assets/create/blockstates/cut_calcite_brick_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cut_calcite_brick_slab` / block：[cut_calcite_brick_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cut_calcite_brick_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cut_calcite_brick_slab.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_slab.json)、[cut_calcite_brick_slab_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/cut_calcite_brick_slab_from_stone_types_calcite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
