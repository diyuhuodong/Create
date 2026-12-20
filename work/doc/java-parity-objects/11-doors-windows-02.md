# 门窗与透明装饰：逐对象改造方案 2

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [丛林木窗户板（jungle_window_pane · 方块）](#object-block-create-jungle-window-pane)
- [红树木窗户（mangrove_window · 方块）](#object-block-create-mangrove-window)
- [红树木窗户板（mangrove_window_pane · 方块）](#object-block-create-mangrove-window-pane)
- [橡木窗户（oak_window · 方块）](#object-block-create-oak-window)
- [橡木窗户板（oak_window_pane · 方块）](#object-block-create-oak-window-pane)
- [华丽铁窗户（ornate_iron_window · 方块）](#object-block-create-ornate-iron-window)
- [华丽铁窗户板（ornate_iron_window_pane · 方块）](#object-block-create-ornate-iron-window-pane)
- [云杉木窗户（spruce_window · 方块）](#object-block-create-spruce-window)
- [云杉木窗户板（spruce_window_pane · 方块）](#object-block-create-spruce-window-pane)
- [十字玻璃（tiled_glass · 方块）](#object-block-create-tiled-glass)
- [十字玻璃板（tiled_glass_pane · 方块）](#object-block-create-tiled-glass-pane)
- [列车门（train_door · 方块）](#object-block-create-train-door)
- [列车活板门（train_trapdoor · 方块）](#object-block-create-train-trapdoor)
- [竖直边框玻璃（vertical_framed_glass · 方块）](#object-block-create-vertical-framed-glass)
- [竖直边框玻璃板（vertical_framed_glass_pane · 方块）](#object-block-create-vertical-framed-glass-pane)
- [诡异木窗户（warped_window · 方块）](#object-block-create-warped-window)
- [诡异木窗户板（warped_window_pane · 方块）](#object-block-create-warped-window-pane)
- [锈蚀的工业铁窗户（weathered_iron_window · 方块）](#object-block-create-weathered-iron-window)
- [锈蚀的工业铁窗户板（weathered_iron_window_pane · 方块）](#object-block-create-weathered-iron-window-pane)

<a id="object-block-create-jungle-window-pane"></a>
## 丛林木窗户板（jungle_window_pane · 方块）

- 编号：`block:create:jungle_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:jungle_window_pane` → `createbedrock:jungle_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[jungle_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/jungle_window_pane.json)。
- Java 模型入口：[jungle_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/jungle_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[jungle_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/jungle_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[jungle_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/jungle_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[jungle_window_pane.json](../../../src/generated/resources/assets/create/blockstates/jungle_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:jungle_window_pane` / block：[jungle_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/jungle_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[jungle_window_pane.json](../../../src/generated/resources/data/create/recipe/jungle_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mangrove-window"></a>
## 红树木窗户（mangrove_window · 方块）

- 编号：`block:create:mangrove_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mangrove_window` → `createbedrock:mangrove_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mangrove_window.json](../../../src/generated/resources/data/create/.wiki/block_info/mangrove_window.json)。
- Java 模型入口：[mangrove_window.json](../../../src/generated/resources/assets/create/models/block/mangrove_window.json)、[mangrove_window.json](../../../src/generated/resources/assets/create/models/item/mangrove_window.json)。
- Java 状态：[mangrove_window.json](../../../src/generated/resources/assets/create/blockstates/mangrove_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mangrove_window` / block：[mangrove_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/mangrove_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mangrove_window.json](../../../src/generated/resources/data/create/recipe/mangrove_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-mangrove-window-pane"></a>
## 红树木窗户板（mangrove_window_pane · 方块）

- 编号：`block:create:mangrove_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:mangrove_window_pane` → `createbedrock:mangrove_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[mangrove_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/mangrove_window_pane.json)。
- Java 模型入口：[mangrove_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/mangrove_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[mangrove_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/mangrove_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[mangrove_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/mangrove_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[mangrove_window_pane.json](../../../src/generated/resources/assets/create/blockstates/mangrove_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:mangrove_window_pane` / block：[mangrove_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/mangrove_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[mangrove_window_pane.json](../../../src/generated/resources/data/create/recipe/mangrove_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oak-window"></a>
## 橡木窗户（oak_window · 方块）

- 编号：`block:create:oak_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oak_window` → `createbedrock:oak_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oak_window.json](../../../src/generated/resources/data/create/.wiki/block_info/oak_window.json)。
- Java 模型入口：[oak_window.json](../../../src/generated/resources/assets/create/models/block/oak_window.json)、[oak_window.json](../../../src/generated/resources/assets/create/models/item/oak_window.json)。
- Java 状态：[oak_window.json](../../../src/generated/resources/assets/create/blockstates/oak_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oak_window` / block：[oak_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oak_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oak_window.json](../../../src/generated/resources/data/create/recipe/oak_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-oak-window-pane"></a>
## 橡木窗户板（oak_window_pane · 方块）

- 编号：`block:create:oak_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:oak_window_pane` → `createbedrock:oak_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[oak_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/oak_window_pane.json)。
- Java 模型入口：[oak_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/oak_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[oak_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/oak_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[oak_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/oak_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[oak_window_pane.json](../../../src/generated/resources/assets/create/blockstates/oak_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:oak_window_pane` / block：[oak_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/oak_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[oak_window_pane.json](../../../src/generated/resources/data/create/recipe/oak_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-ornate-iron-window"></a>
## 华丽铁窗户（ornate_iron_window · 方块）

- 编号：`block:create:ornate_iron_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:ornate_iron_window` → `createbedrock:ornate_iron_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[ornate_iron_window.json](../../../src/generated/resources/data/create/.wiki/block_info/ornate_iron_window.json)。
- Java 模型入口：[ornate_iron_window.json](../../../src/generated/resources/assets/create/models/block/ornate_iron_window.json)、[ornate_iron_window.json](../../../src/generated/resources/assets/create/models/item/ornate_iron_window.json)。
- Java 状态：[ornate_iron_window.json](../../../src/generated/resources/assets/create/blockstates/ornate_iron_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:ornate_iron_window` / block：[ornate_iron_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/ornate_iron_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ornate_iron_window.json](../../../src/generated/resources/data/create/recipe/ornate_iron_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-ornate-iron-window-pane"></a>
## 华丽铁窗户板（ornate_iron_window_pane · 方块）

- 编号：`block:create:ornate_iron_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:ornate_iron_window_pane` → `createbedrock:ornate_iron_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[ornate_iron_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/ornate_iron_window_pane.json)。
- Java 模型入口：[ornate_iron_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/ornate_iron_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[ornate_iron_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/ornate_iron_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[ornate_iron_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/ornate_iron_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[ornate_iron_window_pane.json](../../../src/generated/resources/assets/create/blockstates/ornate_iron_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:ornate_iron_window_pane` / block：[ornate_iron_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/ornate_iron_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[ornate_iron_window_pane.json](../../../src/generated/resources/data/create/recipe/ornate_iron_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-spruce-window"></a>
## 云杉木窗户（spruce_window · 方块）

- 编号：`block:create:spruce_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:spruce_window` → `createbedrock:spruce_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[spruce_window.json](../../../src/generated/resources/data/create/.wiki/block_info/spruce_window.json)。
- Java 模型入口：[spruce_window.json](../../../src/generated/resources/assets/create/models/block/spruce_window.json)、[spruce_window.json](../../../src/generated/resources/assets/create/models/item/spruce_window.json)。
- Java 状态：[spruce_window.json](../../../src/generated/resources/assets/create/blockstates/spruce_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:spruce_window` / block：[spruce_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/spruce_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[spruce_window.json](../../../src/generated/resources/data/create/recipe/spruce_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-spruce-window-pane"></a>
## 云杉木窗户板（spruce_window_pane · 方块）

- 编号：`block:create:spruce_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:spruce_window_pane` → `createbedrock:spruce_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[spruce_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/spruce_window_pane.json)。
- Java 模型入口：[spruce_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/spruce_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[spruce_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/spruce_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[spruce_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/spruce_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[spruce_window_pane.json](../../../src/generated/resources/assets/create/blockstates/spruce_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:spruce_window_pane` / block：[spruce_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/spruce_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[spruce_window_pane.json](../../../src/generated/resources/data/create/recipe/spruce_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-tiled-glass"></a>
## 十字玻璃（tiled_glass · 方块）

- 编号：`block:create:tiled_glass`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:tiled_glass` → `createbedrock:tiled_glass`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[tiled_glass.json](../../../src/generated/resources/data/create/.wiki/block_info/tiled_glass.json)。
- Java 模型入口：[tiled_glass.json](../../../src/generated/resources/assets/create/models/block/tiled_glass.json)、[tiled_glass.json](../../../src/generated/resources/assets/create/models/item/tiled_glass.json)。
- Java 状态：[tiled_glass.json](../../../src/generated/resources/assets/create/blockstates/tiled_glass.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:tiled_glass` / block：[tiled_glass.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/tiled_glass.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[tiled_glass_from_glass_blocks_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/tiled_glass_from_glass_blocks_colorless_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-tiled-glass-pane"></a>
## 十字玻璃板（tiled_glass_pane · 方块）

- 编号：`block:create:tiled_glass_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:tiled_glass_pane` → `createbedrock:tiled_glass_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[tiled_glass_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/tiled_glass_pane.json)。
- Java 模型入口：[tiled_glass_pane_post.json](../../../src/generated/resources/assets/create/models/block/tiled_glass_pane_post.json)、[tiled_glass_pane_side.json](../../../src/generated/resources/assets/create/models/block/tiled_glass_pane_side.json)、[tiled_glass_pane_noside.json](../../../src/generated/resources/assets/create/models/block/tiled_glass_pane_noside.json)、[tiled_glass_pane_side_alt.json](../../../src/generated/resources/assets/create/models/block/tiled_glass_pane_side_alt.json)、[tiled_glass_pane_noside_alt.json](../../../src/generated/resources/assets/create/models/block/tiled_glass_pane_noside_alt.json)；共 6 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[tiled_glass_pane.json](../../../src/generated/resources/assets/create/blockstates/tiled_glass_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:tiled_glass_pane` / block：[tiled_glass_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/tiled_glass_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[tiled_glass_pane.json](../../../src/generated/resources/data/create/recipe/tiled_glass_pane.json)、[tiled_glass_pane_from_glass_panes_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/tiled_glass_pane_from_glass_panes_colorless_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-train-door"></a>
## 列车门（train_door · 方块）

- 编号：`block:create:train_door`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:train_door` → `createbedrock:train_door`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[train_door.json](../../../src/generated/resources/data/create/.wiki/block_info/train_door.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/train_door/block_bottom.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/train_door/block_top.json)、[train_door.json](../../../src/generated/resources/assets/create/models/item/train_door.json)。
- Java 状态：[train_door.json](../../../src/generated/resources/assets/create/blockstates/train_door.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=lower/upper，hinge=left/right，open=false/true，visible=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:train_door` / block：[train_door.json](../../../bedrock/behavior_pack/blocks/train_door.json)；几何引用 `geometry.createbedrock.train_door_bottom`、`geometry.createbedrock.train_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)、[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[train_door.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/train_door.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-train-trapdoor"></a>
## 列车活板门（train_trapdoor · 方块）

- 编号：`block:create:train_trapdoor`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:train_trapdoor` → `createbedrock:train_trapdoor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[train_trapdoor.json](../../../src/generated/resources/data/create/.wiki/block_info/train_trapdoor.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/train_trapdoor/block_bottom.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/train_trapdoor/block_open.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/train_trapdoor/block_top.json)、[train_trapdoor.json](../../../src/generated/resources/assets/create/models/item/train_trapdoor.json)、[train_trapdoor.json](../../../src/main/resources/assets/create/models/block/train_trapdoor.json)。
- Java 状态：[train_trapdoor.json](../../../src/generated/resources/assets/create/blockstates/train_trapdoor.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，open=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:train_trapdoor` / block：[train_trapdoor.json](../../../bedrock/behavior_pack/blocks/train_trapdoor.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:open`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[rolling-stock-runtime.js](../../../bedrock/behavior_pack/scripts/trains/rolling-stock-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[train_trapdoor.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/train_trapdoor.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-vertical-framed-glass"></a>
## 竖直边框玻璃（vertical_framed_glass · 方块）

- 编号：`block:create:vertical_framed_glass`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:vertical_framed_glass` → `createbedrock:vertical_framed_glass`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[vertical_framed_glass.json](../../../src/generated/resources/data/create/.wiki/block_info/vertical_framed_glass.json)。
- Java 模型入口：[vertical_framed_glass.json](../../../src/generated/resources/assets/create/models/block/vertical_framed_glass.json)、[vertical_framed_glass.json](../../../src/generated/resources/assets/create/models/item/vertical_framed_glass.json)。
- Java 状态：[vertical_framed_glass.json](../../../src/generated/resources/assets/create/blockstates/vertical_framed_glass.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:vertical_framed_glass` / block：[vertical_framed_glass.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/vertical_framed_glass.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[vertical_framed_glass_from_glass_blocks_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/vertical_framed_glass_from_glass_blocks_colorless_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-vertical-framed-glass-pane"></a>
## 竖直边框玻璃板（vertical_framed_glass_pane · 方块）

- 编号：`block:create:vertical_framed_glass_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:vertical_framed_glass_pane` → `createbedrock:vertical_framed_glass_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[vertical_framed_glass_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/vertical_framed_glass_pane.json)。
- Java 模型入口：[vertical_framed_glass_pane_post.json](../../../src/generated/resources/assets/create/models/block/vertical_framed_glass_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[vertical_framed_glass_pane_side.json](../../../src/generated/resources/assets/create/models/block/vertical_framed_glass_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[vertical_framed_glass_pane_noside.json](../../../src/generated/resources/assets/create/models/block/vertical_framed_glass_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[vertical_framed_glass_pane.json](../../../src/generated/resources/assets/create/blockstates/vertical_framed_glass_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:vertical_framed_glass_pane` / block：[vertical_framed_glass_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/vertical_framed_glass_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[vertical_framed_glass_pane.json](../../../src/generated/resources/data/create/recipe/vertical_framed_glass_pane.json)、[vertical_framed_glass_pane_from_glass_panes_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/vertical_framed_glass_pane_from_glass_panes_colorless_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-warped-window"></a>
## 诡异木窗户（warped_window · 方块）

- 编号：`block:create:warped_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:warped_window` → `createbedrock:warped_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[warped_window.json](../../../src/generated/resources/data/create/.wiki/block_info/warped_window.json)。
- Java 模型入口：[warped_window.json](../../../src/generated/resources/assets/create/models/block/warped_window.json)、[warped_window.json](../../../src/generated/resources/assets/create/models/item/warped_window.json)。
- Java 状态：[warped_window.json](../../../src/generated/resources/assets/create/blockstates/warped_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:warped_window` / block：[warped_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/warped_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[warped_window.json](../../../src/generated/resources/data/create/recipe/warped_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-warped-window-pane"></a>
## 诡异木窗户板（warped_window_pane · 方块）

- 编号：`block:create:warped_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:warped_window_pane` → `createbedrock:warped_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[warped_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/warped_window_pane.json)。
- Java 模型入口：[warped_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/warped_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[warped_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/warped_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[warped_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/warped_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[warped_window_pane.json](../../../src/generated/resources/assets/create/blockstates/warped_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:warped_window_pane` / block：[warped_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/warped_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[warped_window_pane.json](../../../src/generated/resources/data/create/recipe/warped_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-weathered-iron-window"></a>
## 锈蚀的工业铁窗户（weathered_iron_window · 方块）

- 编号：`block:create:weathered_iron_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_iron_window` → `createbedrock:weathered_iron_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_iron_window.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_iron_window.json)。
- Java 模型入口：[weathered_iron_window_1.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_1.json)、[weathered_iron_window_2.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_2.json)、[weathered_iron_window_3.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_3.json)、[weathered_iron_window_4.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_4.json)、[weathered_iron_window.json](../../../src/generated/resources/assets/create/models/item/weathered_iron_window.json)。
- Java 状态：[weathered_iron_window.json](../../../src/generated/resources/assets/create/blockstates/weathered_iron_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_iron_window` / block：[weathered_iron_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_iron_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_window.json](../../../src/generated/resources/data/create/recipe/splashing/industrial_iron_window.json)、[weathered_iron_window.json](../../../src/generated/resources/data/create/recipe/weathered_iron_window.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-create-weathered-iron-window-pane"></a>
## 锈蚀的工业铁窗户板（weathered_iron_window_pane · 方块）

- 编号：`block:create:weathered_iron_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weathered_iron_window_pane` → `createbedrock:weathered_iron_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[weathered_iron_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/weathered_iron_window_pane.json)。
- Java 模型入口：[weathered_iron_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[weathered_iron_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[weathered_iron_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/weathered_iron_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[weathered_iron_window_pane.json](../../../src/generated/resources/assets/create/blockstates/weathered_iron_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:weathered_iron_window_pane` / block：[weathered_iron_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/weathered_iron_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_window_pane.json](../../../src/generated/resources/data/create/recipe/splashing/industrial_iron_window_pane.json)、[weathered_iron_window_pane.json](../../../src/generated/resources/data/create/recipe/weathered_iron_window_pane.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。
3. 行为：核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。
5. 形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。

**验收与依赖**

- 对象专项：全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
