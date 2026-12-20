# 其他建筑与装饰：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [列车机壳（railway_casing · 方块）](#object-block-create-railway-casing)
- [粗锌块（raw_zinc_block · 方块）](#object-block-create-raw-zinc-block)
- [光辉机壳（refined_radiance_casing · 方块）](#object-block-create-refined-radiance-casing)
- [玫瑰石英块（rose_quartz_block · 方块）](#object-block-create-rose-quartz-block)
- [玫瑰石英瓦（rose_quartz_tiles · 方块）](#object-block-create-rose-quartz-tiles)
- [暗影机壳（shadow_steel_casing · 方块）](#object-block-create-shadow-steel-casing)
- [玫瑰石英细瓦（small_rose_quartz_tiles · 方块）](#object-block-create-small-rose-quartz-tiles)
- [锈蚀的工业铁块（weathered_iron_block · 方块）](#object-block-create-weathered-iron-block)
- [木质支架（wooden_bracket · 方块）](#object-block-create-wooden-bracket)
- [锌块（zinc_block · 方块）](#object-block-create-zinc-block)

<a id="object-block-create-railway-casing"></a>
## 列车机壳（railway_casing · 方块）

- 编号：`block:create:railway_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:railway_casing` → `createbedrock:railway_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[railway_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/railway_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[railway_casing.json](../../../src/generated/resources/assets/create/models/block/railway_casing.json)、[railway_casing.json](../../../src/generated/resources/assets/create/models/item/railway_casing.json)。
- Java 状态：[railway_casing.json](../../../src/generated/resources/assets/create/blockstates/railway_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:railway_casing` / block：[railway_casing.json](../../../bedrock/behavior_pack/blocks/railway_casing.json)；几何引用 `geometry.createbedrock.railway_casing`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[railway_casing.json](../../../src/generated/resources/data/create/recipe/item_application/railway_casing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-raw-zinc-block"></a>
## 粗锌块（raw_zinc_block · 方块）

- 编号：`block:create:raw_zinc_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:raw_zinc_block` → `createbedrock:raw_zinc_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[raw_zinc_block.json](../../../src/generated/resources/data/create/.wiki/block_info/raw_zinc_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[raw_zinc_block.json](../../../src/generated/resources/assets/create/models/block/raw_zinc_block.json)、[raw_zinc_block.json](../../../src/generated/resources/assets/create/models/item/raw_zinc_block.json)。
- Java 状态：[raw_zinc_block.json](../../../src/generated/resources/assets/create/blockstates/raw_zinc_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:raw_zinc_block` / block：[raw_zinc_block.json](../../../bedrock/behavior_pack/blocks/raw_zinc_block.json)；几何引用 `geometry.createbedrock.raw_zinc_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[raw_zinc_block.json](../../../src/generated/resources/data/create/recipe/crafting/materials/raw_zinc_block.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-refined-radiance-casing"></a>
## 光辉机壳（refined_radiance_casing · 方块）

- 编号：`block:create:refined_radiance_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:refined_radiance_casing` → `createbedrock:refined_radiance_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[refined_radiance_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/refined_radiance_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[refined_radiance_casing.json](../../../src/generated/resources/assets/create/models/block/refined_radiance_casing.json)、[refined_radiance_casing.json](../../../src/generated/resources/assets/create/models/item/refined_radiance_casing.json)。
- Java 状态：[refined_radiance_casing.json](../../../src/generated/resources/assets/create/blockstates/refined_radiance_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:refined_radiance_casing` / block：[refined_radiance_casing.json](../../../bedrock/behavior_pack/blocks/refined_radiance_casing.json)；几何引用 `geometry.createbedrock.refined_radiance_casing`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rose-quartz-block"></a>
## 玫瑰石英块（rose_quartz_block · 方块）

- 编号：`block:create:rose_quartz_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rose_quartz_block` → `createbedrock:rose_quartz_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rose_quartz_block.json](../../../src/generated/resources/data/create/.wiki/block_info/rose_quartz_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[rose_quartz_block_horizontal.json](../../../src/generated/resources/assets/create/models/block/rose_quartz_block_horizontal.json)、[rose_quartz_block.json](../../../src/generated/resources/assets/create/models/block/rose_quartz_block.json)、[rose_quartz_block.json](../../../src/generated/resources/assets/create/models/item/rose_quartz_block.json)。
- Java 状态：[rose_quartz_block.json](../../../src/generated/resources/assets/create/blockstates/rose_quartz_block.json)；3 个 variants / 0 个 multipart 条件项；axis=x/y/z。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rose_quartz_block` / block：[rose_quartz_block.json](../../../bedrock/behavior_pack/blocks/rose_quartz_block.json)；几何引用 `geometry.createbedrock.rose_quartz_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rose_quartz_block_from_rose_quartz_stonecutting.json](../../../src/generated/resources/data/create/recipe/rose_quartz_block_from_rose_quartz_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-rose-quartz-tiles"></a>
## 玫瑰石英瓦（rose_quartz_tiles · 方块）

- 编号：`block:create:rose_quartz_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:rose_quartz_tiles` → `createbedrock:rose_quartz_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[rose_quartz_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/rose_quartz_tiles.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[rose_quartz_tiles.json](../../../src/generated/resources/assets/create/models/block/rose_quartz_tiles.json)、[rose_quartz_tiles.json](../../../src/generated/resources/assets/create/models/item/rose_quartz_tiles.json)。
- Java 状态：[rose_quartz_tiles.json](../../../src/generated/resources/assets/create/blockstates/rose_quartz_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:rose_quartz_tiles` / block：[rose_quartz_tiles.json](../../../bedrock/behavior_pack/blocks/rose_quartz_tiles.json)；几何引用 `geometry.createbedrock.rose_quartz_tiles`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[rose_quartz_tiles_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/materials/rose_quartz_tiles_from_conversion.json)、[rose_quartz_tiles_from_polished_rose_quartz_stonecutting.json](../../../src/generated/resources/data/create/recipe/rose_quartz_tiles_from_polished_rose_quartz_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-shadow-steel-casing"></a>
## 暗影机壳（shadow_steel_casing · 方块）

- 编号：`block:create:shadow_steel_casing`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:shadow_steel_casing` → `createbedrock:shadow_steel_casing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[shadow_steel_casing.json](../../../src/generated/resources/data/create/.wiki/block_info/shadow_steel_casing.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[CasingBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/encasing/CasingBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[shadow_steel_casing.json](../../../src/generated/resources/assets/create/models/block/shadow_steel_casing.json)、[shadow_steel_casing.json](../../../src/generated/resources/assets/create/models/item/shadow_steel_casing.json)。
- Java 状态：[shadow_steel_casing.json](../../../src/generated/resources/assets/create/blockstates/shadow_steel_casing.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:shadow_steel_casing` / block：[shadow_steel_casing.json](../../../bedrock/behavior_pack/blocks/shadow_steel_casing.json)；几何引用 `geometry.createbedrock.shadow_steel_casing`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-small-rose-quartz-tiles"></a>
## 玫瑰石英细瓦（small_rose_quartz_tiles · 方块）

- 编号：`block:create:small_rose_quartz_tiles`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:small_rose_quartz_tiles` → `createbedrock:small_rose_quartz_tiles`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[small_rose_quartz_tiles.json](../../../src/generated/resources/data/create/.wiki/block_info/small_rose_quartz_tiles.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[small_rose_quartz_tiles.json](../../../src/generated/resources/assets/create/models/block/small_rose_quartz_tiles.json)、[small_rose_quartz_tiles.json](../../../src/generated/resources/assets/create/models/item/small_rose_quartz_tiles.json)。
- Java 状态：[small_rose_quartz_tiles.json](../../../src/generated/resources/assets/create/blockstates/small_rose_quartz_tiles.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:small_rose_quartz_tiles` / block：[small_rose_quartz_tiles.json](../../../bedrock/behavior_pack/blocks/small_rose_quartz_tiles.json)；几何引用 `geometry.createbedrock.small_rose_quartz_tiles`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[small_rose_quartz_tiles_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/materials/small_rose_quartz_tiles_from_conversion.json)、[small_rose_quartz_tiles_from_polished_rose_quartz_stonecutting.json](../../../src/generated/resources/data/create/recipe/small_rose_quartz_tiles_from_polished_rose_quartz_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-weathered-iron-block"></a>
## 锈蚀的工业铁块（weathered_iron_block · 方块）

- 编号：`block:create:weathered_iron_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_iron_block` → `createbedrock:weathered_iron_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_iron_block.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_iron_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[weathered_iron_block.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_block.json)、[weathered_iron_block.json](../../../src/generated/resources/assets/create/models/item/weathered_iron_block.json)。
- Java 状态：[weathered_iron_block.json](../../../src/generated/resources/assets/create/blockstates/weathered_iron_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_iron_block` / block：[weathered_iron_block.json](../../../bedrock/behavior_pack/blocks/weathered_iron_block.json)；几何引用 `geometry.createbedrock.weathered_iron_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_block.json](../../../src/generated/resources/data/create/recipe/splashing/industrial_iron_block.json)、[weathered_iron_block_from_ingots_iron_stonecutting.json](../../../src/generated/resources/data/create/recipe/weathered_iron_block_from_ingots_iron_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-wooden-bracket"></a>
## 木质支架（wooden_bracket · 方块）

- 编号：`block:create:wooden_bracket`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:wooden_bracket` → `createbedrock:wooden_bracket`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[wooden_bracket.json](../../../src/generated/resources/data/create/.wiki/block_info/wooden_bracket.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)、[BracketBlock.java](../../../src/main/java/com/simibubi/create/content/decoration/bracket/BracketBlock.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：[ground_wooden.json](../../../src/generated/resources/assets/create/models/block/bracket/cog/ground_wooden.json)、[ground.json](../../../src/main/resources/assets/create/models/block/bracket/cog/ground.json)、[ground_wooden.json](../../../src/generated/resources/assets/create/models/block/bracket/pipe/ground_wooden.json)、[ground.json](../../../src/main/resources/assets/create/models/block/bracket/pipe/ground.json)、[ground_wooden.json](../../../src/generated/resources/assets/create/models/block/bracket/shaft/ground_wooden.json)；共 14 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[wooden_bracket.json](../../../src/generated/resources/assets/create/blockstates/wooden_bracket.json)；36 个 variants / 0 个 multipart 条件项；axis_along_first=false/true，facing=down/east/north/south/up/west，type=cog/pipe/shaft。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:wooden_bracket` / block：[wooden_bracket.json](../../../bedrock/behavior_pack/blocks/wooden_bracket.json)；几何引用 `geometry.createbedrock.wooden_bracket`；状态字段 `createbedrock:bracket_type`、`minecraft:cardinal_direction`；permutation 0。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)、[girder.js](../../../bedrock/behavior_pack/scripts/materials/girder.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[wooden_bracket.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/wooden_bracket.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-zinc-block"></a>
## 锌块（zinc_block · 方块）

- 编号：`block:create:zinc_block`；阶段/优先级：G / P2；总账：JP-034、JP-035。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:zinc_block` → `createbedrock:zinc_block`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[zinc_block.json](../../../src/generated/resources/data/create/.wiki/block_info/zinc_block.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[zinc_block.json](../../../src/generated/resources/assets/create/models/block/zinc_block.json)、[zinc_block.json](../../../src/generated/resources/assets/create/models/item/zinc_block.json)。
- Java 状态：[zinc_block.json](../../../src/generated/resources/assets/create/blockstates/zinc_block.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:zinc_block` / block：[zinc_block.json](../../../bedrock/behavior_pack/blocks/zinc_block.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[zinc_block_from_compacting.json](../../../src/generated/resources/data/create/recipe/crafting/materials/zinc_block_from_compacting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。
3. 行为：核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
