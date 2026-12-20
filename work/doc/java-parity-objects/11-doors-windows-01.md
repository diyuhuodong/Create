# 门窗与透明装饰：逐对象改造方案 1

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [金合欢木窗户（acacia_window · 方块）](#object-block-create-acacia-window)
- [金合欢木窗户板（acacia_window_pane · 方块）](#object-block-create-acacia-window-pane)
- [安山门（andesite_door · 方块）](#object-block-create-andesite-door)
- [竹窗户（bamboo_window · 方块）](#object-block-create-bamboo-window)
- [竹窗户板（bamboo_window_pane · 方块）](#object-block-create-bamboo-window-pane)
- [白桦木窗户（birch_window · 方块）](#object-block-create-birch-window)
- [白桦木窗户板（birch_window_pane · 方块）](#object-block-create-birch-window-pane)
- [黄铜门（brass_door · 方块）](#object-block-create-brass-door)
- [樱花木窗户（cherry_window · 方块）](#object-block-create-cherry-window)
- [樱花木窗户板（cherry_window_pane · 方块）](#object-block-create-cherry-window-pane)
- [铜门（copper_door · 方块）](#object-block-create-copper-door)
- [绯红木窗户（crimson_window · 方块）](#object-block-create-crimson-window)
- [绯红木窗户板（crimson_window_pane · 方块）](#object-block-create-crimson-window-pane)
- [深色橡木窗户（dark_oak_window · 方块）](#object-block-create-dark-oak-window)
- [深色橡木窗户板（dark_oak_window_pane · 方块）](#object-block-create-dark-oak-window-pane)
- [边框玻璃（framed_glass · 方块）](#object-block-create-framed-glass)
- [边框玻璃门（framed_glass_door · 方块）](#object-block-create-framed-glass-door)
- [边框玻璃板（framed_glass_pane · 方块）](#object-block-create-framed-glass-pane)
- [边框玻璃活板门（framed_glass_trapdoor · 方块）](#object-block-create-framed-glass-trapdoor)
- [水平边框玻璃（horizontal_framed_glass · 方块）](#object-block-create-horizontal-framed-glass)
- [水平边框玻璃板（horizontal_framed_glass_pane · 方块）](#object-block-create-horizontal-framed-glass-pane)
- [工业铁窗户（industrial_iron_window · 方块）](#object-block-create-industrial-iron-window)
- [工业铁窗户板（industrial_iron_window_pane · 方块）](#object-block-create-industrial-iron-window-pane)
- [丛林木窗户（jungle_window · 方块）](#object-block-create-jungle-window)

<a id="object-block-create-acacia-window"></a>
## 金合欢木窗户（acacia_window · 方块）

- 编号：`block:create:acacia_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:acacia_window` → `createbedrock:acacia_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[acacia_window.json](../../../src/generated/resources/data/create/.wiki/block_info/acacia_window.json)。
- Java 模型入口：[acacia_window.json](../../../src/generated/resources/assets/create/models/block/acacia_window.json)、[acacia_window.json](../../../src/generated/resources/assets/create/models/item/acacia_window.json)。
- Java 状态：[acacia_window.json](../../../src/generated/resources/assets/create/blockstates/acacia_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:acacia_window` / block：[acacia_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/acacia_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[acacia_window.json](../../../src/generated/resources/data/create/recipe/acacia_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-acacia-window-pane"></a>
## 金合欢木窗户板（acacia_window_pane · 方块）

- 编号：`block:create:acacia_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:acacia_window_pane` → `createbedrock:acacia_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[acacia_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/acacia_window_pane.json)。
- Java 模型入口：[acacia_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/acacia_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[acacia_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/acacia_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[acacia_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/acacia_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[acacia_window_pane.json](../../../src/generated/resources/assets/create/blockstates/acacia_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:acacia_window_pane` / block：[acacia_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/acacia_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[acacia_window_pane.json](../../../src/generated/resources/data/create/recipe/acacia_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-andesite-door"></a>
## 安山门（andesite_door · 方块）

- 编号：`block:create:andesite_door`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:andesite_door` → `createbedrock:andesite_door`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[andesite_door.json](../../../src/generated/resources/data/create/.wiki/block_info/andesite_door.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/andesite_door/block_bottom.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/andesite_door/block_top.json)、[andesite_door.json](../../../src/generated/resources/assets/create/models/item/andesite_door.json)。
- Java 状态：[andesite_door.json](../../../src/generated/resources/assets/create/blockstates/andesite_door.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=lower/upper，hinge=left/right，open=false/true，visible=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:andesite_door` / block：[andesite_door.json](../../../bedrock/behavior_pack/blocks/andesite_door.json)；几何引用 `geometry.createbedrock.andesite_door_bottom`、`geometry.createbedrock.andesite_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[andesite_door.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/andesite_door.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-bamboo-window"></a>
## 竹窗户（bamboo_window · 方块）

- 编号：`block:create:bamboo_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:bamboo_window` → `createbedrock:bamboo_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[bamboo_window.json](../../../src/generated/resources/data/create/.wiki/block_info/bamboo_window.json)。
- Java 模型入口：[bamboo_window.json](../../../src/generated/resources/assets/create/models/block/bamboo_window.json)、[bamboo_window.json](../../../src/generated/resources/assets/create/models/item/bamboo_window.json)。
- Java 状态：[bamboo_window.json](../../../src/generated/resources/assets/create/blockstates/bamboo_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:bamboo_window` / block：[bamboo_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/bamboo_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[bamboo_window.json](../../../src/generated/resources/data/create/recipe/bamboo_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-bamboo-window-pane"></a>
## 竹窗户板（bamboo_window_pane · 方块）

- 编号：`block:create:bamboo_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:bamboo_window_pane` → `createbedrock:bamboo_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[bamboo_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/bamboo_window_pane.json)。
- Java 模型入口：[bamboo_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/bamboo_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[bamboo_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/bamboo_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[bamboo_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/bamboo_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[bamboo_window_pane.json](../../../src/generated/resources/assets/create/blockstates/bamboo_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:bamboo_window_pane` / block：[bamboo_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/bamboo_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[bamboo_window_pane.json](../../../src/generated/resources/data/create/recipe/bamboo_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-birch-window"></a>
## 白桦木窗户（birch_window · 方块）

- 编号：`block:create:birch_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:birch_window` → `createbedrock:birch_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[birch_window.json](../../../src/generated/resources/data/create/.wiki/block_info/birch_window.json)。
- Java 模型入口：[birch_window.json](../../../src/generated/resources/assets/create/models/block/birch_window.json)、[birch_window.json](../../../src/generated/resources/assets/create/models/item/birch_window.json)。
- Java 状态：[birch_window.json](../../../src/generated/resources/assets/create/blockstates/birch_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:birch_window` / block：[birch_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/birch_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[birch_window.json](../../../src/generated/resources/data/create/recipe/birch_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-birch-window-pane"></a>
## 白桦木窗户板（birch_window_pane · 方块）

- 编号：`block:create:birch_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:birch_window_pane` → `createbedrock:birch_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[birch_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/birch_window_pane.json)。
- Java 模型入口：[birch_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/birch_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[birch_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/birch_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[birch_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/birch_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[birch_window_pane.json](../../../src/generated/resources/assets/create/blockstates/birch_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:birch_window_pane` / block：[birch_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/birch_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[birch_window_pane.json](../../../src/generated/resources/data/create/recipe/birch_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-brass-door"></a>
## 黄铜门（brass_door · 方块）

- 编号：`block:create:brass_door`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:brass_door` → `createbedrock:brass_door`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[brass_door.json](../../../src/generated/resources/data/create/.wiki/block_info/brass_door.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/brass_door/block_bottom.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/brass_door/block_top.json)、[brass_door.json](../../../src/generated/resources/assets/create/models/item/brass_door.json)。
- Java 状态：[brass_door.json](../../../src/generated/resources/assets/create/blockstates/brass_door.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=lower/upper，hinge=left/right，open=false/true，visible=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:brass_door` / block：[brass_door.json](../../../bedrock/behavior_pack/blocks/brass_door.json)；几何引用 `geometry.createbedrock.brass_door_bottom`、`geometry.createbedrock.brass_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[brass_door.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/brass_door.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cherry-window"></a>
## 樱花木窗户（cherry_window · 方块）

- 编号：`block:create:cherry_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cherry_window` → `createbedrock:cherry_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cherry_window.json](../../../src/generated/resources/data/create/.wiki/block_info/cherry_window.json)。
- Java 模型入口：[cherry_window.json](../../../src/generated/resources/assets/create/models/block/cherry_window.json)、[cherry_window.json](../../../src/generated/resources/assets/create/models/item/cherry_window.json)。
- Java 状态：[cherry_window.json](../../../src/generated/resources/assets/create/blockstates/cherry_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cherry_window` / block：[cherry_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cherry_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cherry_window.json](../../../src/generated/resources/data/create/recipe/cherry_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-cherry-window-pane"></a>
## 樱花木窗户板（cherry_window_pane · 方块）

- 编号：`block:create:cherry_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:cherry_window_pane` → `createbedrock:cherry_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[cherry_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/cherry_window_pane.json)。
- Java 模型入口：[cherry_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/cherry_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[cherry_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/cherry_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[cherry_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/cherry_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[cherry_window_pane.json](../../../src/generated/resources/assets/create/blockstates/cherry_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:cherry_window_pane` / block：[cherry_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cherry_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[cherry_window_pane.json](../../../src/generated/resources/data/create/recipe/cherry_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-copper-door"></a>
## 铜门（copper_door · 方块）

- 编号：`block:create:copper_door`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:copper_door` → `createbedrock:copper_door`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[copper_door.json](../../../src/generated/resources/data/create/.wiki/block_info/copper_door.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/copper_door/block_bottom.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/copper_door/block_top.json)、[copper_door.json](../../../src/generated/resources/assets/create/models/item/copper_door.json)。
- Java 状态：[copper_door.json](../../../src/generated/resources/assets/create/blockstates/copper_door.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=lower/upper，hinge=left/right，open=false/true，visible=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:copper_door` / block：[copper_door.json](../../../bedrock/behavior_pack/blocks/copper_door.json)；几何引用 `geometry.createbedrock.copper_door_bottom`、`geometry.createbedrock.copper_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[copper_door.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/copper_door.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-crimson-window"></a>
## 绯红木窗户（crimson_window · 方块）

- 编号：`block:create:crimson_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crimson_window` → `createbedrock:crimson_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crimson_window.json](../../../src/generated/resources/data/create/.wiki/block_info/crimson_window.json)。
- Java 模型入口：[crimson_window.json](../../../src/generated/resources/assets/create/models/block/crimson_window.json)、[crimson_window.json](../../../src/generated/resources/assets/create/models/item/crimson_window.json)。
- Java 状态：[crimson_window.json](../../../src/generated/resources/assets/create/blockstates/crimson_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crimson_window` / block：[crimson_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/crimson_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crimson_window.json](../../../src/generated/resources/data/create/recipe/crimson_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-crimson-window-pane"></a>
## 绯红木窗户板（crimson_window_pane · 方块）

- 编号：`block:create:crimson_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:crimson_window_pane` → `createbedrock:crimson_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[crimson_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/crimson_window_pane.json)。
- Java 模型入口：[crimson_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/crimson_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[crimson_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/crimson_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[crimson_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/crimson_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[crimson_window_pane.json](../../../src/generated/resources/assets/create/blockstates/crimson_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:crimson_window_pane` / block：[crimson_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/crimson_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[crimson_window_pane.json](../../../src/generated/resources/data/create/recipe/crimson_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-dark-oak-window"></a>
## 深色橡木窗户（dark_oak_window · 方块）

- 编号：`block:create:dark_oak_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:dark_oak_window` → `createbedrock:dark_oak_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[dark_oak_window.json](../../../src/generated/resources/data/create/.wiki/block_info/dark_oak_window.json)。
- Java 模型入口：[dark_oak_window.json](../../../src/generated/resources/assets/create/models/block/dark_oak_window.json)、[dark_oak_window.json](../../../src/generated/resources/assets/create/models/item/dark_oak_window.json)。
- Java 状态：[dark_oak_window.json](../../../src/generated/resources/assets/create/blockstates/dark_oak_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:dark_oak_window` / block：[dark_oak_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/dark_oak_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[dark_oak_window.json](../../../src/generated/resources/data/create/recipe/dark_oak_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-dark-oak-window-pane"></a>
## 深色橡木窗户板（dark_oak_window_pane · 方块）

- 编号：`block:create:dark_oak_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:dark_oak_window_pane` → `createbedrock:dark_oak_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[dark_oak_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/dark_oak_window_pane.json)。
- Java 模型入口：[dark_oak_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/dark_oak_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[dark_oak_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/dark_oak_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[dark_oak_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/dark_oak_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[dark_oak_window_pane.json](../../../src/generated/resources/assets/create/blockstates/dark_oak_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:dark_oak_window_pane` / block：[dark_oak_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/dark_oak_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[dark_oak_window_pane.json](../../../src/generated/resources/data/create/recipe/dark_oak_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-framed-glass"></a>
## 边框玻璃（framed_glass · 方块）

- 编号：`block:create:framed_glass`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:framed_glass` → `createbedrock:framed_glass`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[framed_glass.json](../../../src/generated/resources/data/create/.wiki/block_info/framed_glass.json)。
- Java 模型入口：[framed_glass.json](../../../src/generated/resources/assets/create/models/block/framed_glass.json)、[framed_glass.json](../../../src/generated/resources/assets/create/models/item/framed_glass.json)。
- Java 状态：[framed_glass.json](../../../src/generated/resources/assets/create/blockstates/framed_glass.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:framed_glass` / block：[framed_glass.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/framed_glass.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[framed_glass_from_glass_blocks_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/framed_glass_from_glass_blocks_colorless_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-framed-glass-door"></a>
## 边框玻璃门（framed_glass_door · 方块）

- 编号：`block:create:framed_glass_door`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:framed_glass_door` → `createbedrock:framed_glass_door`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[framed_glass_door.json](../../../src/generated/resources/data/create/.wiki/block_info/framed_glass_door.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/framed_glass_door/block_bottom.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/framed_glass_door/block_top.json)、[framed_glass_door.json](../../../src/generated/resources/assets/create/models/item/framed_glass_door.json)。
- Java 状态：[framed_glass_door.json](../../../src/generated/resources/assets/create/blockstates/framed_glass_door.json)；64 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=lower/upper，hinge=left/right，open=false/true，visible=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:framed_glass_door` / block：[framed_glass_door.json](../../../bedrock/behavior_pack/blocks/framed_glass_door.json)；几何引用 `geometry.createbedrock.framed_glass_door_bottom`、`geometry.createbedrock.framed_glass_door_top`；状态字段 `createbedrock:half`、`createbedrock:hinge`、`createbedrock:open`、`createbedrock:powered`、`minecraft:facing_direction`；permutation 2。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sliding-door.js](../../../bedrock/behavior_pack/scripts/materials/sliding-door.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[framed_glass_door.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/framed_glass_door.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-framed-glass-pane"></a>
## 边框玻璃板（framed_glass_pane · 方块）

- 编号：`block:create:framed_glass_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:framed_glass_pane` → `createbedrock:framed_glass_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[framed_glass_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/framed_glass_pane.json)。
- Java 模型入口：[framed_glass_pane_post.json](../../../src/generated/resources/assets/create/models/block/framed_glass_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[framed_glass_pane_side.json](../../../src/generated/resources/assets/create/models/block/framed_glass_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[framed_glass_pane_noside.json](../../../src/generated/resources/assets/create/models/block/framed_glass_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[framed_glass_pane.json](../../../src/generated/resources/assets/create/blockstates/framed_glass_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:framed_glass_pane` / block：[framed_glass_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/framed_glass_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[framed_glass_pane.json](../../../src/generated/resources/data/create/recipe/framed_glass_pane.json)、[framed_glass_pane_from_glass_panes_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/framed_glass_pane_from_glass_panes_colorless_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-framed-glass-trapdoor"></a>
## 边框玻璃活板门（framed_glass_trapdoor · 方块）

- 编号：`block:create:framed_glass_trapdoor`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:framed_glass_trapdoor` → `createbedrock:framed_glass_trapdoor`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[framed_glass_trapdoor.json](../../../src/generated/resources/data/create/.wiki/block_info/framed_glass_trapdoor.json)、[AllBlocks.java](../../../src/main/java/com/simibubi/create/AllBlocks.java)。
- Java 模型入口：[block_bottom.json](../../../src/main/resources/assets/create/models/block/framed_glass_trapdoor/block_bottom.json)、[block_open.json](../../../src/main/resources/assets/create/models/block/framed_glass_trapdoor/block_open.json)、[block_top.json](../../../src/main/resources/assets/create/models/block/framed_glass_trapdoor/block_top.json)、[framed_glass_trapdoor.json](../../../src/generated/resources/assets/create/models/item/framed_glass_trapdoor.json)、[framed_glass_trapdoor.json](../../../src/main/resources/assets/create/models/block/framed_glass_trapdoor.json)。
- Java 状态：[framed_glass_trapdoor.json](../../../src/generated/resources/assets/create/blockstates/framed_glass_trapdoor.json)；16 个 variants / 0 个 multipart 条件项；facing=east/north/south/west，half=bottom/top，open=false/true。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:framed_glass_trapdoor` / block：[framed_glass_trapdoor.json](../../../bedrock/behavior_pack/blocks/framed_glass_trapdoor.json)；几何引用 `geometry.createbedrock.framed_glass_trapdoor_bottom`、`geometry.createbedrock.framed_glass_trapdoor_top`、`geometry.createbedrock.framed_glass_trapdoor_open`；状态字段 `createbedrock:open`、`createbedrock:powered`、`minecraft:cardinal_direction`、`minecraft:vertical_half`；permutation 12。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[framed-glass-trapdoor.js](../../../bedrock/behavior_pack/scripts/materials/framed-glass-trapdoor.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[framed_glass_trapdoor.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/framed_glass_trapdoor.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-horizontal-framed-glass"></a>
## 水平边框玻璃（horizontal_framed_glass · 方块）

- 编号：`block:create:horizontal_framed_glass`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:horizontal_framed_glass` → `createbedrock:horizontal_framed_glass`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[horizontal_framed_glass.json](../../../src/generated/resources/data/create/.wiki/block_info/horizontal_framed_glass.json)。
- Java 模型入口：[horizontal_framed_glass.json](../../../src/generated/resources/assets/create/models/block/horizontal_framed_glass.json)、[horizontal_framed_glass.json](../../../src/generated/resources/assets/create/models/item/horizontal_framed_glass.json)。
- Java 状态：[horizontal_framed_glass.json](../../../src/generated/resources/assets/create/blockstates/horizontal_framed_glass.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:horizontal_framed_glass` / block：[horizontal_framed_glass.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/horizontal_framed_glass.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[horizontal_framed_glass_from_glass_blocks_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/horizontal_framed_glass_from_glass_blocks_colorless_stonecutting.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-horizontal-framed-glass-pane"></a>
## 水平边框玻璃板（horizontal_framed_glass_pane · 方块）

- 编号：`block:create:horizontal_framed_glass_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:horizontal_framed_glass_pane` → `createbedrock:horizontal_framed_glass_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[horizontal_framed_glass_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/horizontal_framed_glass_pane.json)。
- Java 模型入口：[horizontal_framed_glass_pane_post.json](../../../src/generated/resources/assets/create/models/block/horizontal_framed_glass_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[horizontal_framed_glass_pane_side.json](../../../src/generated/resources/assets/create/models/block/horizontal_framed_glass_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[horizontal_framed_glass_pane_noside.json](../../../src/generated/resources/assets/create/models/block/horizontal_framed_glass_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[horizontal_framed_glass_pane.json](../../../src/generated/resources/assets/create/blockstates/horizontal_framed_glass_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:horizontal_framed_glass_pane` / block：[horizontal_framed_glass_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/horizontal_framed_glass_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[horizontal_framed_glass_pane.json](../../../src/generated/resources/data/create/recipe/horizontal_framed_glass_pane.json)、[horizontal_framed_glass_pane_from_glass_panes_colorless_stonecutting.json](../../../src/generated/resources/data/create/recipe/horizontal_framed_glass_pane_from_glass_panes_colorless_stonecutting.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-industrial-iron-window"></a>
## 工业铁窗户（industrial_iron_window · 方块）

- 编号：`block:create:industrial_iron_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:industrial_iron_window` → `createbedrock:industrial_iron_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[industrial_iron_window.json](../../../src/generated/resources/data/create/.wiki/block_info/industrial_iron_window.json)。
- Java 模型入口：[industrial_iron_window.json](../../../src/generated/resources/assets/create/models/block/industrial_iron_window.json)、[industrial_iron_window.json](../../../src/generated/resources/assets/create/models/item/industrial_iron_window.json)。
- Java 状态：[industrial_iron_window.json](../../../src/generated/resources/assets/create/blockstates/industrial_iron_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:industrial_iron_window` / block：[industrial_iron_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/industrial_iron_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_window.json](../../../src/generated/resources/data/create/recipe/industrial_iron_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-industrial-iron-window-pane"></a>
## 工业铁窗户板（industrial_iron_window_pane · 方块）

- 编号：`block:create:industrial_iron_window_pane`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:industrial_iron_window_pane` → `createbedrock:industrial_iron_window_pane`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[industrial_iron_window_pane.json](../../../src/generated/resources/data/create/.wiki/block_info/industrial_iron_window_pane.json)。
- Java 模型入口：[industrial_iron_window_pane_post.json](../../../src/generated/resources/assets/create/models/block/industrial_iron_window_pane_post.json)、[post.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/post.json)、[industrial_iron_window_pane_side.json](../../../src/generated/resources/assets/create/models/block/industrial_iron_window_pane_side.json)、[side.json](../../../src/main/resources/assets/create/models/block/connected_glass_pane/side.json)、[industrial_iron_window_pane_noside.json](../../../src/generated/resources/assets/create/models/block/industrial_iron_window_pane_noside.json)；共 11 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开。
- Java 状态：[industrial_iron_window_pane.json](../../../src/generated/resources/assets/create/blockstates/industrial_iron_window_pane.json)；0 个 variants / 9 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:industrial_iron_window_pane` / block：[industrial_iron_window_pane.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/industrial_iron_window_pane.json)；几何引用 `geometry.createbedrock.p7_1_pane`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[industrial_iron_window_pane.json](../../../src/generated/resources/data/create/recipe/industrial_iron_window_pane.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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

<a id="object-block-create-jungle-window"></a>
## 丛林木窗户（jungle_window · 方块）

- 编号：`block:create:jungle_window`；阶段/优先级：A/G / P1；总账：JP-006、JP-034。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:jungle_window` → `createbedrock:jungle_window`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[jungle_window.json](../../../src/generated/resources/data/create/.wiki/block_info/jungle_window.json)。
- Java 模型入口：[jungle_window.json](../../../src/generated/resources/assets/create/models/block/jungle_window.json)、[jungle_window.json](../../../src/generated/resources/assets/create/models/item/jungle_window.json)。
- Java 状态：[jungle_window.json](../../../src/generated/resources/assets/create/blockstates/jungle_window.json)；1 个 variants / 0 个 multipart 条件项。multipart 条目数不是状态组合总数，实施时还需展开条件组合。
- 当前 Bedrock：`createbedrock:jungle_window` / block：[jungle_window.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/jungle_window.json)；几何引用 `geometry.createbedrock.p7_1_full_cube`；状态字段 `minecraft:cardinal_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[jungle_window.json](../../../src/generated/resources/data/create/recipe/jungle_window.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。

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
