# 石材与建筑形状：逐对象改造方案 6

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [闪长岩柱（diorite_pillar · 方块）](#object-block-create-diorite-pillar)
- [滴水石柱（dripstone_pillar · 方块）](#object-block-create-dripstone-pillar)
- [花岗岩柱（granite_pillar · 方块）](#object-block-create-granite-pillar)
- [层叠安山岩（layered_andesite · 方块）](#object-block-create-layered-andesite)
- [层叠皓蓝石（layered_asurine · 方块）](#object-block-create-layered-asurine)
- [层叠方解石（layered_calcite · 方块）](#object-block-create-layered-calcite)
- [层叠绯红岩（layered_crimsite · 方块）](#object-block-create-layered-crimsite)
- [层叠深板岩（layered_deepslate · 方块）](#object-block-create-layered-deepslate)
- [层叠闪长岩（layered_diorite · 方块）](#object-block-create-layered-diorite)
- [层叠滴水石（layered_dripstone · 方块）](#object-block-create-layered-dripstone)
- [层叠花岗岩（layered_granite · 方块）](#object-block-create-layered-granite)
- [层叠石灰岩（layered_limestone · 方块）](#object-block-create-layered-limestone)
- [层叠赭金砂（layered_ochrum · 方块）](#object-block-create-layered-ochrum)
- [层叠焦黑熔渣（layered_scorchia · 方块）](#object-block-create-layered-scorchia)
- [层叠熔渣（layered_scoria · 方块）](#object-block-create-layered-scoria)
- [层叠凝灰岩（layered_tuff · 方块）](#object-block-create-layered-tuff)
- [层叠辉绿岩（layered_veridium · 方块）](#object-block-create-layered-veridium)
- [石灰岩（limestone · 方块）](#object-block-create-limestone)
- [石灰岩柱（limestone_pillar · 方块）](#object-block-create-limestone-pillar)
- [赭金砂（ochrum · 方块）](#object-block-create-ochrum)
- [赭金砂柱（ochrum_pillar · 方块）](#object-block-create-ochrum-pillar)
- [磨制切制安山岩（polished_cut_andesite · 方块）](#object-block-create-polished-cut-andesite)
- [磨制切制安山岩台阶（polished_cut_andesite_slab · 方块）](#object-block-create-polished-cut-andesite-slab)
- [磨制切制安山岩楼梯（polished_cut_andesite_stairs · 方块）](#object-block-create-polished-cut-andesite-stairs)

<a id="object-block-create-diorite-pillar"></a>
## 闪长岩柱（diorite_pillar · 方块）

- 编号：`block:create:diorite_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:diorite_pillar` → `createbedrock:diorite_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[diorite_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/diorite_pillar.json)。
- Java 模型入口：[diorite_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/diorite_pillar_horizontal.json)、[diorite_pillar.json](../../../src/generated/resources/assets/create/models/block/diorite_pillar.json)、[diorite_pillar.json](../../../src/generated/resources/assets/create/models/item/diorite_pillar.json)。
- Java 状态：[diorite_pillar.json](../../../src/generated/resources/assets/create/blockstates/diorite_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:diorite_pillar` / block：[diorite_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/diorite_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[diorite_pillar_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/diorite_pillar_from_stone_types_diorite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-dripstone-pillar"></a>
## 滴水石柱（dripstone_pillar · 方块）

- 编号：`block:create:dripstone_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:dripstone_pillar` → `createbedrock:dripstone_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[dripstone_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/dripstone_pillar.json)。
- Java 模型入口：[dripstone_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/dripstone_pillar_horizontal.json)、[dripstone_pillar.json](../../../src/generated/resources/assets/create/models/block/dripstone_pillar.json)、[dripstone_pillar.json](../../../src/generated/resources/assets/create/models/item/dripstone_pillar.json)。
- Java 状态：[dripstone_pillar.json](../../../src/generated/resources/assets/create/blockstates/dripstone_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:dripstone_pillar` / block：[dripstone_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/dripstone_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[dripstone_pillar_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/dripstone_pillar_from_stone_types_dripstone_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-granite-pillar"></a>
## 花岗岩柱（granite_pillar · 方块）

- 编号：`block:create:granite_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:granite_pillar` → `createbedrock:granite_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[granite_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/granite_pillar.json)。
- Java 模型入口：[granite_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/granite_pillar_horizontal.json)、[granite_pillar.json](../../../src/generated/resources/assets/create/models/block/granite_pillar.json)、[granite_pillar.json](../../../src/generated/resources/assets/create/models/item/granite_pillar.json)。
- Java 状态：[granite_pillar.json](../../../src/generated/resources/assets/create/blockstates/granite_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:granite_pillar` / block：[granite_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/granite_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[granite_pillar_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/granite_pillar_from_stone_types_granite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-andesite"></a>
## 层叠安山岩（layered_andesite · 方块）

- 编号：`block:create:layered_andesite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_andesite` → `createbedrock:layered_andesite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_andesite.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_andesite.json)。
- Java 模型入口：[layered_andesite.json](../../../src/generated/resources/assets/create/models/block/layered_andesite.json)、[layered_andesite.json](../../../src/generated/resources/assets/create/models/item/layered_andesite.json)。
- Java 状态：[layered_andesite.json](../../../src/generated/resources/assets/create/blockstates/layered_andesite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_andesite` / block：[layered_andesite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_andesite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_andesite_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_andesite_from_stone_types_andesite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-asurine"></a>
## 层叠皓蓝石（layered_asurine · 方块）

- 编号：`block:create:layered_asurine`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_asurine` → `createbedrock:layered_asurine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_asurine.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_asurine.json)。
- Java 模型入口：[layered_asurine.json](../../../src/generated/resources/assets/create/models/block/layered_asurine.json)、[layered_asurine.json](../../../src/generated/resources/assets/create/models/item/layered_asurine.json)。
- Java 状态：[layered_asurine.json](../../../src/generated/resources/assets/create/blockstates/layered_asurine.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_asurine` / block：[layered_asurine.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_asurine.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_asurine_from_stone_types_asurine_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_asurine_from_stone_types_asurine_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-calcite"></a>
## 层叠方解石（layered_calcite · 方块）

- 编号：`block:create:layered_calcite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_calcite` → `createbedrock:layered_calcite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_calcite.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_calcite.json)。
- Java 模型入口：[layered_calcite.json](../../../src/generated/resources/assets/create/models/block/layered_calcite.json)、[layered_calcite.json](../../../src/generated/resources/assets/create/models/item/layered_calcite.json)。
- Java 状态：[layered_calcite.json](../../../src/generated/resources/assets/create/blockstates/layered_calcite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_calcite` / block：[layered_calcite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_calcite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_calcite_from_stone_types_calcite_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_calcite_from_stone_types_calcite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-crimsite"></a>
## 层叠绯红岩（layered_crimsite · 方块）

- 编号：`block:create:layered_crimsite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_crimsite` → `createbedrock:layered_crimsite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_crimsite.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_crimsite.json)。
- Java 模型入口：[layered_crimsite.json](../../../src/generated/resources/assets/create/models/block/layered_crimsite.json)、[layered_crimsite.json](../../../src/generated/resources/assets/create/models/item/layered_crimsite.json)。
- Java 状态：[layered_crimsite.json](../../../src/generated/resources/assets/create/blockstates/layered_crimsite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_crimsite` / block：[layered_crimsite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_crimsite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_crimsite_from_stone_types_crimsite_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_crimsite_from_stone_types_crimsite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-deepslate"></a>
## 层叠深板岩（layered_deepslate · 方块）

- 编号：`block:create:layered_deepslate`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_deepslate` → `createbedrock:layered_deepslate`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_deepslate.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_deepslate.json)。
- Java 模型入口：[layered_deepslate.json](../../../src/generated/resources/assets/create/models/block/layered_deepslate.json)、[layered_deepslate.json](../../../src/generated/resources/assets/create/models/item/layered_deepslate.json)。
- Java 状态：[layered_deepslate.json](../../../src/generated/resources/assets/create/blockstates/layered_deepslate.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_deepslate` / block：[layered_deepslate.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_deepslate.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_deepslate_from_stone_types_deepslate_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_deepslate_from_stone_types_deepslate_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-diorite"></a>
## 层叠闪长岩（layered_diorite · 方块）

- 编号：`block:create:layered_diorite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_diorite` → `createbedrock:layered_diorite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_diorite.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_diorite.json)。
- Java 模型入口：[layered_diorite.json](../../../src/generated/resources/assets/create/models/block/layered_diorite.json)、[layered_diorite.json](../../../src/generated/resources/assets/create/models/item/layered_diorite.json)。
- Java 状态：[layered_diorite.json](../../../src/generated/resources/assets/create/blockstates/layered_diorite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_diorite` / block：[layered_diorite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_diorite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_diorite_from_stone_types_diorite_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_diorite_from_stone_types_diorite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-dripstone"></a>
## 层叠滴水石（layered_dripstone · 方块）

- 编号：`block:create:layered_dripstone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_dripstone` → `createbedrock:layered_dripstone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_dripstone.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_dripstone.json)。
- Java 模型入口：[layered_dripstone.json](../../../src/generated/resources/assets/create/models/block/layered_dripstone.json)、[layered_dripstone.json](../../../src/generated/resources/assets/create/models/item/layered_dripstone.json)。
- Java 状态：[layered_dripstone.json](../../../src/generated/resources/assets/create/blockstates/layered_dripstone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_dripstone` / block：[layered_dripstone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_dripstone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_dripstone_from_stone_types_dripstone_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_dripstone_from_stone_types_dripstone_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-granite"></a>
## 层叠花岗岩（layered_granite · 方块）

- 编号：`block:create:layered_granite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_granite` → `createbedrock:layered_granite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_granite.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_granite.json)。
- Java 模型入口：[layered_granite.json](../../../src/generated/resources/assets/create/models/block/layered_granite.json)、[layered_granite.json](../../../src/generated/resources/assets/create/models/item/layered_granite.json)。
- Java 状态：[layered_granite.json](../../../src/generated/resources/assets/create/blockstates/layered_granite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_granite` / block：[layered_granite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_granite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_granite_from_stone_types_granite_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_granite_from_stone_types_granite_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-limestone"></a>
## 层叠石灰岩（layered_limestone · 方块）

- 编号：`block:create:layered_limestone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_limestone` → `createbedrock:layered_limestone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_limestone.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_limestone.json)。
- Java 模型入口：[layered_limestone.json](../../../src/generated/resources/assets/create/models/block/layered_limestone.json)、[layered_limestone.json](../../../src/generated/resources/assets/create/models/item/layered_limestone.json)。
- Java 状态：[layered_limestone.json](../../../src/generated/resources/assets/create/blockstates/layered_limestone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_limestone` / block：[layered_limestone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_limestone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_limestone_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_limestone_from_stone_types_limestone_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-ochrum"></a>
## 层叠赭金砂（layered_ochrum · 方块）

- 编号：`block:create:layered_ochrum`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_ochrum` → `createbedrock:layered_ochrum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_ochrum.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_ochrum.json)。
- Java 模型入口：[layered_ochrum.json](../../../src/generated/resources/assets/create/models/block/layered_ochrum.json)、[layered_ochrum.json](../../../src/generated/resources/assets/create/models/item/layered_ochrum.json)。
- Java 状态：[layered_ochrum.json](../../../src/generated/resources/assets/create/blockstates/layered_ochrum.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_ochrum` / block：[layered_ochrum.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_ochrum.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_ochrum_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_ochrum_from_stone_types_ochrum_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-scorchia"></a>
## 层叠焦黑熔渣（layered_scorchia · 方块）

- 编号：`block:create:layered_scorchia`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_scorchia` → `createbedrock:layered_scorchia`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_scorchia.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_scorchia.json)。
- Java 模型入口：[layered_scorchia.json](../../../src/generated/resources/assets/create/models/block/layered_scorchia.json)、[layered_scorchia.json](../../../src/generated/resources/assets/create/models/item/layered_scorchia.json)。
- Java 状态：[layered_scorchia.json](../../../src/generated/resources/assets/create/blockstates/layered_scorchia.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_scorchia` / block：[layered_scorchia.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_scorchia.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_scorchia_from_stone_types_scorchia_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_scorchia_from_stone_types_scorchia_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-scoria"></a>
## 层叠熔渣（layered_scoria · 方块）

- 编号：`block:create:layered_scoria`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_scoria` → `createbedrock:layered_scoria`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_scoria.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_scoria.json)。
- Java 模型入口：[layered_scoria.json](../../../src/generated/resources/assets/create/models/block/layered_scoria.json)、[layered_scoria.json](../../../src/generated/resources/assets/create/models/item/layered_scoria.json)。
- Java 状态：[layered_scoria.json](../../../src/generated/resources/assets/create/blockstates/layered_scoria.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_scoria` / block：[layered_scoria.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_scoria.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_scoria_from_stone_types_scoria_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_scoria_from_stone_types_scoria_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-tuff"></a>
## 层叠凝灰岩（layered_tuff · 方块）

- 编号：`block:create:layered_tuff`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_tuff` → `createbedrock:layered_tuff`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_tuff.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_tuff.json)。
- Java 模型入口：[layered_tuff.json](../../../src/generated/resources/assets/create/models/block/layered_tuff.json)、[layered_tuff.json](../../../src/generated/resources/assets/create/models/item/layered_tuff.json)。
- Java 状态：[layered_tuff.json](../../../src/generated/resources/assets/create/blockstates/layered_tuff.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_tuff` / block：[layered_tuff.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_tuff.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_tuff_from_stone_types_tuff_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_tuff_from_stone_types_tuff_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-layered-veridium"></a>
## 层叠辉绿岩（layered_veridium · 方块）

- 编号：`block:create:layered_veridium`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:layered_veridium` → `createbedrock:layered_veridium`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[layered_veridium.json](../../../src/generated/resources/data/create/.wiki/block_info/layered_veridium.json)。
- Java 模型入口：[layered_veridium.json](../../../src/generated/resources/assets/create/models/block/layered_veridium.json)、[layered_veridium.json](../../../src/generated/resources/assets/create/models/item/layered_veridium.json)。
- Java 状态：[layered_veridium.json](../../../src/generated/resources/assets/create/blockstates/layered_veridium.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:layered_veridium` / block：[layered_veridium.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/layered_veridium.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[layered_veridium_from_stone_types_veridium_stonecutting.json](../../../src/generated/resources/data/create/recipe/layered_veridium_from_stone_types_veridium_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-limestone"></a>
## 石灰岩（limestone · 方块）

- 编号：`block:create:limestone`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:limestone` → `createbedrock:limestone`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[limestone.json](../../../src/generated/resources/data/create/.wiki/block_info/limestone.json)。
- Java 模型入口：[limestone.json](../../../src/generated/resources/assets/create/models/block/limestone.json)、[limestone.json](../../../src/generated/resources/assets/create/models/item/limestone.json)。
- Java 状态：[limestone.json](../../../src/generated/resources/assets/create/blockstates/limestone.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:limestone` / block：[limestone.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/limestone.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[limestone_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/limestone_from_stone_types_limestone_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-limestone-pillar"></a>
## 石灰岩柱（limestone_pillar · 方块）

- 编号：`block:create:limestone_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:limestone_pillar` → `createbedrock:limestone_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[limestone_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/limestone_pillar.json)。
- Java 模型入口：[limestone_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/limestone_pillar_horizontal.json)、[limestone_pillar.json](../../../src/generated/resources/assets/create/models/block/limestone_pillar.json)、[limestone_pillar.json](../../../src/generated/resources/assets/create/models/item/limestone_pillar.json)。
- Java 状态：[limestone_pillar.json](../../../src/generated/resources/assets/create/blockstates/limestone_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:limestone_pillar` / block：[limestone_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/limestone_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[limestone_pillar_from_stone_types_limestone_stonecutting.json](../../../src/generated/resources/data/create/recipe/limestone_pillar_from_stone_types_limestone_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-ochrum"></a>
## 赭金砂（ochrum · 方块）

- 编号：`block:create:ochrum`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:ochrum` → `createbedrock:ochrum`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[ochrum.json](../../../src/generated/resources/data/create/.wiki/block_info/ochrum.json)。
- Java 模型入口：[ochrum_natural_0.json](../../../src/generated/resources/assets/create/models/block/ochrum_natural_0.json)、[ochrum_natural_1.json](../../../src/generated/resources/assets/create/models/block/ochrum_natural_1.json)、[ochrum_natural_2.json](../../../src/generated/resources/assets/create/models/block/ochrum_natural_2.json)、[ochrum_natural_3.json](../../../src/generated/resources/assets/create/models/block/ochrum_natural_3.json)、[ochrum.json](../../../src/generated/resources/assets/create/models/item/ochrum.json)。
- Java 状态：[ochrum.json](../../../src/generated/resources/assets/create/blockstates/ochrum.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:ochrum` / block：[ochrum.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/ochrum.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ochrum_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/ochrum_from_stone_types_ochrum_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-ochrum-pillar"></a>
## 赭金砂柱（ochrum_pillar · 方块）

- 编号：`block:create:ochrum_pillar`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:ochrum_pillar` → `createbedrock:ochrum_pillar`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[ochrum_pillar.json](../../../src/generated/resources/data/create/.wiki/block_info/ochrum_pillar.json)。
- Java 模型入口：[ochrum_pillar_horizontal.json](../../../src/generated/resources/assets/create/models/block/ochrum_pillar_horizontal.json)、[ochrum_pillar.json](../../../src/generated/resources/assets/create/models/block/ochrum_pillar.json)、[ochrum_pillar.json](../../../src/generated/resources/assets/create/models/item/ochrum_pillar.json)。
- Java 状态：[ochrum_pillar.json](../../../src/generated/resources/assets/create/blockstates/ochrum_pillar.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:ochrum_pillar` / block：[ochrum_pillar.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/ochrum_pillar.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ochrum_pillar_from_stone_types_ochrum_stonecutting.json](../../../src/generated/resources/data/create/recipe/ochrum_pillar_from_stone_types_ochrum_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-andesite"></a>
## 磨制切制安山岩（polished_cut_andesite · 方块）

- 编号：`block:create:polished_cut_andesite`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_andesite` → `createbedrock:polished_cut_andesite`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_andesite.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_andesite.json)。
- Java 模型入口：[polished_cut_andesite.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite.json)、[polished_cut_andesite.json](../../../src/generated/resources/assets/create/models/item/polished_cut_andesite.json)。
- Java 状态：[polished_cut_andesite.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_andesite.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_andesite` / block：[polished_cut_andesite.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_andesite.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_andesite_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_from_stone_types_andesite_stonecutting.json)、[polished_cut_andesite_slab_recycling.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_slab_recycling.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-andesite-slab"></a>
## 磨制切制安山岩台阶（polished_cut_andesite_slab · 方块）

- 编号：`block:create:polished_cut_andesite_slab`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_andesite_slab` → `createbedrock:polished_cut_andesite_slab`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_andesite_slab.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_andesite_slab.json)。
- Java 模型入口：[polished_cut_andesite_slab.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_slab.json)、[polished_cut_andesite_slab_double.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_slab_double.json)、[polished_cut_andesite_slab_top.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_slab_top.json)、[polished_cut_andesite_slab.json](../../../src/generated/resources/assets/create/models/item/polished_cut_andesite_slab.json)。
- Java 状态：[polished_cut_andesite_slab.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_andesite_slab.json)；3 个 variants / 0 个 multipart 条件项；type=bottom/double/top。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_andesite_slab` / block：[polished_cut_andesite_slab.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_andesite_slab.json)；几何引用 `geometry.createbedrock.p7_1_slab_bottom`、`geometry.createbedrock.p7_1_slab_top`；状态字段 `minecraft:vertical_half`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_andesite_slab.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_slab.json)、[polished_cut_andesite_slab_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_slab_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-polished-cut-andesite-stairs"></a>
## 磨制切制安山岩楼梯（polished_cut_andesite_stairs · 方块）

- 编号：`block:create:polished_cut_andesite_stairs`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:polished_cut_andesite_stairs` → `createbedrock:polished_cut_andesite_stairs`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[polished_cut_andesite_stairs.json](../../../src/generated/resources/data/create/.wiki/block_info/polished_cut_andesite_stairs.json)。
- Java 模型入口：[polished_cut_andesite_stairs_inner.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_stairs_inner.json)、[polished_cut_andesite_stairs_outer.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_stairs_outer.json)、[polished_cut_andesite_stairs.json](../../../src/generated/resources/assets/create/models/block/polished_cut_andesite_stairs.json)、[polished_cut_andesite_stairs.json](../../../src/generated/resources/assets/create/models/item/polished_cut_andesite_stairs.json)。
- Java 状态：[polished_cut_andesite_stairs.json](../../../src/generated/resources/assets/create/blockstates/polished_cut_andesite_stairs.json)；40 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，shape=inner_left/inner_right/outer_left/outer_right/straight。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:polished_cut_andesite_stairs` / block：[polished_cut_andesite_stairs.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/polished_cut_andesite_stairs.json)；几何引用 `geometry.createbedrock.p7_1_stairs_bottom`、`geometry.createbedrock.p7_1_stairs_top`；状态字段 `minecraft:vertical_half`、`minecraft:cardinal_direction`；permutation 1。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[polished_cut_andesite_stairs.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_stairs.json)、[polished_cut_andesite_stairs_from_stone_types_andesite_stonecutting.json](../../../src/generated/resources/data/create/recipe/polished_cut_andesite_stairs_from_stone_types_andesite_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
