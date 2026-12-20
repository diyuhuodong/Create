# 方块内部状态组件：逐对象改造方案 5

日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。

## 本册目录

- [注液器（spout · 方块状态组件）](#object-block-entity-create-spout)
- [蒸汽引擎（steam_engine · 方块状态组件）](#object-block-entity-create-steam-engine)
- [蒸汽笛（steam_whistle · 方块状态组件）](#object-block-entity-create-steam-whistle)
- [黏着器（sticker · 方块状态组件）](#object-block-entity-create-sticker)
- [仓储发报机（stock_ticker · 方块状态组件）](#object-block-entity-create-stock-ticker)
- [存量转信器（stockpile_switch · 方块状态组件）](#object-block-entity-create-stockpile-switch)
- [应力表（stressometer · 方块状态组件）](#object-block-entity-create-stressometer)
- [安山合金桌布（table_cloth · 方块状态组件）](#object-block-entity-create-table-cloth)
- [白色工具箱（toolbox · 方块状态组件）](#object-block-entity-create-toolbox)
- [列车轨道（track · 方块状态组件）](#object-block-entity-create-track)
- [列车侦测器（track_observer · 方块状态组件）](#object-block-entity-create-track-observer)
- [列车信号机（track_signal · 方块状态组件）](#object-block-entity-create-track-signal)
- [列车站点（track_station · 方块状态组件）](#object-block-entity-create-track-station)
- [转盘（turntable · 方块状态组件）](#object-block-entity-create-turntable)
- [铜阀门手轮（valve_handle · 方块状态组件）](#object-block-entity-create-valve-handle)
- [水车（water_wheel · 方块状态组件）](#object-block-entity-create-water-wheel)
- [弹射置物台（weighted_ejector · 方块状态组件）](#object-block-entity-create-weighted-ejector)
- [风车轴承（windmill_bearing · 方块状态组件）](#object-block-entity-create-windmill-bearing)

<a id="object-block-entity-create-spout"></a>
## 注液器（spout · 方块状态组件）

- 编号：`block_entity:create:spout`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:spout` → `createbedrock:spout`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SpoutBlockEntity.java](../../../src/main/java/com/simibubi/create/content/fluids/spout/SpoutBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:spout` / block：[spout.json](../../../bedrock/behavior_pack/blocks/spout.json)；几何引用 `geometry.createbedrock.spout`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[interaction-processing-runtime.js](../../../bedrock/behavior_pack/scripts/processing/interaction-processing-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[spout.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/spout.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[spout](04-fluid-devices-02.md#object-block-create-spout)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-steam-engine"></a>
## 蒸汽引擎（steam_engine · 方块状态组件）

- 编号：`block_entity:create:steam_engine`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:steam_engine` → `createbedrock:steam_engine`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SteamEngineBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/steamEngine/SteamEngineBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:steam_engine` / block：[steam_engine.json](../../../bedrock/behavior_pack/blocks/steam_engine.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[steam_engine.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/steam_engine.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[steam_engine](02-sources-01.md#object-block-create-steam-engine)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-steam-whistle"></a>
## 蒸汽笛（steam_whistle · 方块状态组件）

- 编号：`block_entity:create:steam_whistle`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:steam_whistle` → `createbedrock:steam_whistle`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[WhistleBlockEntity.java](../../../src/main/java/com/simibubi/create/content/decoration/steamWhistle/WhistleBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:steam_whistle` / block：[steam_whistle.json](../../../bedrock/behavior_pack/blocks/steam_whistle.json)；几何引用 `geometry.createbedrock.steam_whistle_medium_floor`、`geometry.createbedrock.steam_whistle_small_floor`、`geometry.createbedrock.steam_whistle_large_floor`；状态字段 `createbedrock:powered`、`createbedrock:size`、`createbedrock:pitch`、`minecraft:facing_direction`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[steam-whistle.js](../../../bedrock/behavior_pack/scripts/materials/steam-whistle.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[steam_whistle.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/steam_whistle.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[steam_whistle](02-sources-01.md#object-block-create-steam-whistle)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-sticker"></a>
## 黏着器（sticker · 方块状态组件）

- 编号：`block_entity:create:sticker`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:sticker` → `createbedrock:sticker`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StickerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/chassis/StickerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:sticker` / block：[sticker.json](../../../bedrock/behavior_pack/blocks/sticker.json)；几何引用 `geometry.createbedrock.sticker`；状态字段 `createbedrock:active`、`minecraft:facing_direction`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[sticker-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/sticker-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[sticker.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/sticker.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[sticker](06-movement-01.md#object-block-create-sticker)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-stock-ticker"></a>
## 仓储发报机（stock_ticker · 方块状态组件）

- 编号：`block_entity:create:stock_ticker`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stock_ticker` → `createbedrock:stock_ticker`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StockTickerBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/stockTicker/StockTickerBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:stock_ticker` / block：[stock_ticker.json](../../../bedrock/behavior_pack/blocks/stock_ticker.json)；几何引用 `geometry.createbedrock.stock_ticker`；状态字段 `createbedrock:request_status`、`minecraft:facing_direction`；permutation 8。 构建快照：5 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[stock-ticker.js](../../../bedrock/behavior_pack/scripts/materials/stock-ticker.js)、[table-cloth-runtime.js](../../../bedrock/behavior_pack/scripts/materials/table-cloth-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stock_ticker.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_ticker.json)、[stock_ticker_clear.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stock_ticker_clear.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[stock_ticker](05-logistics-03.md#object-block-create-stock-ticker)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-stockpile-switch"></a>
## 存量转信器（stockpile_switch · 方块状态组件）

- 编号：`block_entity:create:stockpile_switch`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stockpile_switch` → `createbedrock:stockpile_switch`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ThresholdSwitchBlockEntity.java](../../../src/main/java/com/simibubi/create/content/redstone/thresholdSwitch/ThresholdSwitchBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:stockpile_switch` / block：[stockpile_switch.json](../../../bedrock/behavior_pack/blocks/stockpile_switch.json)；几何引用 `geometry.createbedrock.stockpile_switch_wall`、`geometry.createbedrock.stockpile_switch_floor`、`geometry.createbedrock.stockpile_switch_ceiling`；状态字段 `createbedrock:target_direction`、`createbedrock:display_level`、`createbedrock:powered`；permutation 18。 构建快照：11 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[stockpile-switch.js](../../../bedrock/behavior_pack/scripts/materials/stockpile-switch.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stockpile_switch.json](../../../src/generated/resources/data/create/recipe/crafting/logistics/stockpile_switch.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[stockpile_switch](08-controls-02.md#object-block-create-stockpile-switch)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-stressometer"></a>
## 应力表（stressometer · 方块状态组件）

- 编号：`block_entity:create:stressometer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:stressometer` → `createbedrock:stressometer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StressGaugeBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/gauge/StressGaugeBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:stressometer` / block：[stressometer.json](../../../bedrock/behavior_pack/blocks/stressometer.json)；几何引用 `geometry.createbedrock.stressometer_gauge_0`、`geometry.createbedrock.stressometer_gauge_1`、`geometry.createbedrock.stressometer_gauge_2`、`geometry.createbedrock.stressometer_gauge_3`、`geometry.createbedrock.stressometer_gauge_4`、`geometry.createbedrock.stressometer_gauge_5`、`geometry.createbedrock.stressometer_gauge_6`、`geometry.createbedrock.stressometer_gauge_7`、`geometry.createbedrock.stressometer_gauge_8`、`geometry.createbedrock.stressometer_gauge_9`、`geometry.createbedrock.stressometer_gauge_10`、`geometry.createbedrock.stressometer_gauge_11`、`geometry.createbedrock.stressometer_gauge_12`、`geometry.createbedrock.stressometer_gauge_13`、`geometry.createbedrock.stressometer_gauge_14`、`geometry.createbedrock.stressometer_gauge_15`；状态字段 `createbedrock:axis`、`createbedrock:dial_level`、`createbedrock:gauge_color`、`createbedrock:signal`、`minecraft:facing_direction`；permutation 36。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[gauge.js](../../../bedrock/behavior_pack/scripts/materials/gauge.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[stressometer_from_conversion.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/stressometer_from_conversion.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[stressometer](08-controls-02.md#object-block-create-stressometer)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-table-cloth"></a>
## 安山合金桌布（table_cloth · 方块状态组件）

- 编号：`block_entity:create:table_cloth`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:table_cloth` → `createbedrock:andesite_table_cloth`、`createbedrock:brass_table_cloth`、`createbedrock:copper_table_cloth`、`createbedrock:white_table_cloth`、`createbedrock:orange_table_cloth`、`createbedrock:magenta_table_cloth`、`createbedrock:light_blue_table_cloth`、`createbedrock:yellow_table_cloth`、`createbedrock:lime_table_cloth`、`createbedrock:pink_table_cloth`、`createbedrock:gray_table_cloth`、`createbedrock:light_gray_table_cloth`、`createbedrock:cyan_table_cloth`、`createbedrock:purple_table_cloth`、`createbedrock:blue_table_cloth`、`createbedrock:brown_table_cloth`、`createbedrock:green_table_cloth`、`createbedrock:red_table_cloth`、`createbedrock:black_table_cloth`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[TableClothBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/tableCloth/TableClothBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:andesite_table_cloth` / block：[andesite_table_cloth.json](../../../bedrock/behavior_pack/blocks/andesite_table_cloth.json)；几何引用 `geometry.createbedrock.andesite_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brass_table_cloth` / block：[brass_table_cloth.json](../../../bedrock/behavior_pack/blocks/brass_table_cloth.json)；几何引用 `geometry.createbedrock.brass_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:copper_table_cloth` / block：[copper_table_cloth.json](../../../bedrock/behavior_pack/blocks/copper_table_cloth.json)；几何引用 `geometry.createbedrock.copper_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 4。 构建快照：4 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:white_table_cloth` / block：[white_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_white_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:orange_table_cloth` / block：[orange_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_orange_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:magenta_table_cloth` / block：[magenta_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_magenta_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:light_blue_table_cloth` / block：[light_blue_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_light_blue_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:yellow_table_cloth` / block：[yellow_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_yellow_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:lime_table_cloth` / block：[lime_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_lime_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:pink_table_cloth` / block：[pink_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_pink_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:gray_table_cloth` / block：[gray_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_gray_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:light_gray_table_cloth` / block：[light_gray_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_light_gray_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:cyan_table_cloth` / block：[cyan_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_cyan_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:purple_table_cloth` / block：[purple_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_purple_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:blue_table_cloth` / block：[blue_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_blue_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brown_table_cloth` / block：[brown_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_brown_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:green_table_cloth` / block：[green_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_green_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:red_table_cloth` / block：[red_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_red_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:black_table_cloth` / block：[black_table_cloth.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_table_cloth.json)；几何引用 `geometry.createbedrock.p7_1_black_table_cloth`；状态字段 `createbedrock:display_count`、`createbedrock:shop`、`minecraft:facing_direction`；permutation 1。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[andesite_table_cloth](05-logistics-01.md#object-block-create-andesite-table-cloth)、[black_table_cloth](05-logistics-01.md#object-block-create-black-table-cloth)、[blue_table_cloth](05-logistics-01.md#object-block-create-blue-table-cloth)、[brass_table_cloth](05-logistics-01.md#object-block-create-brass-table-cloth)、[brown_table_cloth](05-logistics-01.md#object-block-create-brown-table-cloth)、[copper_table_cloth](05-logistics-01.md#object-block-create-copper-table-cloth)、[cyan_table_cloth](05-logistics-01.md#object-block-create-cyan-table-cloth)、[gray_table_cloth](05-logistics-02.md#object-block-create-gray-table-cloth)、[green_table_cloth](05-logistics-02.md#object-block-create-green-table-cloth)、[light_blue_table_cloth](05-logistics-02.md#object-block-create-light-blue-table-cloth)、[light_gray_table_cloth](05-logistics-02.md#object-block-create-light-gray-table-cloth)、[lime_table_cloth](05-logistics-02.md#object-block-create-lime-table-cloth)、[magenta_table_cloth](05-logistics-02.md#object-block-create-magenta-table-cloth)、[orange_table_cloth](05-logistics-03.md#object-block-create-orange-table-cloth)、[pink_table_cloth](05-logistics-03.md#object-block-create-pink-table-cloth)、[purple_table_cloth](05-logistics-03.md#object-block-create-purple-table-cloth)、[red_table_cloth](05-logistics-03.md#object-block-create-red-table-cloth)、[white_table_cloth](05-logistics-03.md#object-block-create-white-table-cloth)、[yellow_table_cloth](05-logistics-04.md#object-block-create-yellow-table-cloth)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。
5. 桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-toolbox"></a>
## 白色工具箱（toolbox · 方块状态组件）

- 编号：`block_entity:create:toolbox`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:toolbox` → `createbedrock:white_toolbox`。旧账映射关系 `virtualized`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ToolboxBlockEntity.java](../../../src/main/java/com/simibubi/create/content/equipment/toolbox/ToolboxBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:white_toolbox` / block：[white_toolbox.json](../../../bedrock/behavior_pack/blocks/white_toolbox.json)；几何引用 `geometry.createbedrock.toolbox`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[equipment-runtime.js](../../../bedrock/behavior_pack/scripts/equipment/equipment-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[white_toolbox](05-logistics-03.md#object-block-create-white-toolbox)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-track"></a>
## 列车轨道（track · 方块状态组件）

- 编号：`block_entity:create:track`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track` → `createbedrock:track`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[TrackBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/track/TrackBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:track` / block：[track.json](../../../bedrock/behavior_pack/blocks/track.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[minecart-contraption-runtime.js](../../../bedrock/behavior_pack/scripts/trains/minecart-contraption-runtime.js)、[train-runtime.js](../../../bedrock/behavior_pack/scripts/trains/train-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track.json](../../../src/generated/resources/data/create/recipe/sequenced_assembly/track.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[track](07-trains-01.md#object-block-create-track)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-track-observer"></a>
## 列车侦测器（track_observer · 方块状态组件）

- 编号：`block_entity:create:track_observer`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_observer` → `createbedrock:track_observer`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[TrackObserverBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/observer/TrackObserverBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:track_observer` / block：[track_observer.json](../../../bedrock/behavior_pack/blocks/track_observer.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:powered`；permutation 2。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_observer.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_observer.json)、[track_observer_from_other_plates.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_observer_from_other_plates.json)（共 2 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[track_observer](07-trains-01.md#object-block-create-track-observer)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-track-signal"></a>
## 列车信号机（track_signal · 方块状态组件）

- 编号：`block_entity:create:track_signal`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_signal` → `createbedrock:track_signal`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[SignalBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/signal/SignalBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:track_signal` / block：[track_signal.json](../../../bedrock/behavior_pack/blocks/track_signal.json)；几何引用 `minecraft:geometry.full_block`；状态字段 `createbedrock:signal_state`；permutation 4。 构建快照：3 处字段值差异，例 `/description/menu_category/group`、`/description/properties`、`/description/states`；须判别合法兼容转换与有损变更。
- 行为定位线索：[railway-control-runtime.js](../../../bedrock/behavior_pack/scripts/trains/railway-control-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_signal.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_signal.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[track_signal](07-trains-01.md#object-block-create-track-signal)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-track-station"></a>
## 列车站点（track_station · 方块状态组件）

- 编号：`block_entity:create:track_station`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:track_station` → `createbedrock:track_station`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[StationBlockEntity.java](../../../src/main/java/com/simibubi/create/content/trains/station/StationBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:track_station` / block：[track_station.json](../../../bedrock/behavior_pack/blocks/track_station.json)；几何引用 `minecraft:geometry.full_block`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[train-runtime.js](../../../bedrock/behavior_pack/scripts/trains/train-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[track_station.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/track_station.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[track_station](07-trains-01.md#object-block-create-track-station)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-turntable"></a>
## 转盘（turntable · 方块状态组件）

- 编号：`block_entity:create:turntable`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:turntable` → `createbedrock:turntable`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[TurntableBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/turntable/TurntableBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:turntable` / block：[turntable.json](../../../bedrock/behavior_pack/blocks/turntable.json)；几何引用 `geometry.createbedrock.turntable`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[turntable.js](../../../bedrock/behavior_pack/scripts/materials/turntable.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[turntable.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/turntable.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[turntable](06-movement-01.md#object-block-create-turntable)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-valve-handle"></a>
## 铜阀门手轮（valve_handle · 方块状态组件）

- 编号：`block_entity:create:valve_handle`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:valve_handle` → `createbedrock:copper_valve_handle`、`createbedrock:white_valve_handle`、`createbedrock:orange_valve_handle`、`createbedrock:magenta_valve_handle`、`createbedrock:light_blue_valve_handle`、`createbedrock:yellow_valve_handle`、`createbedrock:lime_valve_handle`、`createbedrock:pink_valve_handle`、`createbedrock:gray_valve_handle`、`createbedrock:light_gray_valve_handle`、`createbedrock:cyan_valve_handle`、`createbedrock:purple_valve_handle`、`createbedrock:blue_valve_handle`、`createbedrock:brown_valve_handle`、`createbedrock:green_valve_handle`、`createbedrock:red_valve_handle`、`createbedrock:black_valve_handle`。旧账映射关系 `one_to_many_composite`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[ValveHandleBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/crank/ValveHandleBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:copper_valve_handle` / block：[copper_valve_handle.json](../../../bedrock/behavior_pack/blocks/copper_valve_handle.json)；几何引用 `geometry.createbedrock.hand_crank`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:white_valve_handle` / block：[white_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/white_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:orange_valve_handle` / block：[orange_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/orange_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:magenta_valve_handle` / block：[magenta_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/magenta_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:light_blue_valve_handle` / block：[light_blue_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_blue_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:yellow_valve_handle` / block：[yellow_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/yellow_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:lime_valve_handle` / block：[lime_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/lime_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:pink_valve_handle` / block：[pink_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/pink_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:gray_valve_handle` / block：[gray_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/gray_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:light_gray_valve_handle` / block：[light_gray_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/light_gray_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:cyan_valve_handle` / block：[cyan_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/cyan_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:purple_valve_handle` / block：[purple_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/purple_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:blue_valve_handle` / block：[blue_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/blue_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:brown_valve_handle` / block：[brown_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/brown_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:green_valve_handle` / block：[green_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/green_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:red_valve_handle` / block：[red_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/red_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 当前 Bedrock：`createbedrock:black_valve_handle` / block：[black_valve_handle.json](../../../bedrock/behavior_pack/blocks/generated/p7_1/black_valve_handle.json)；几何引用 `geometry.createbedrock.p7_1_low_profile`；状态字段 无显式字段；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[functional-color-families.js](../../../bedrock/behavior_pack/scripts/kernel/functional-color-families.js)、[fluid-runtime.js](../../../bedrock/behavior_pack/scripts/fluids/fluid-runtime.js)。链接或同名字符串不证明动作已接通。
- 宿主方案：[black_valve_handle](04-fluid-devices-01.md#object-block-create-black-valve-handle)、[blue_valve_handle](04-fluid-devices-01.md#object-block-create-blue-valve-handle)、[brown_valve_handle](04-fluid-devices-01.md#object-block-create-brown-valve-handle)、[copper_valve_handle](04-fluid-devices-01.md#object-block-create-copper-valve-handle)、[cyan_valve_handle](04-fluid-devices-01.md#object-block-create-cyan-valve-handle)、[gray_valve_handle](04-fluid-devices-01.md#object-block-create-gray-valve-handle)、[green_valve_handle](04-fluid-devices-01.md#object-block-create-green-valve-handle)、[light_blue_valve_handle](04-fluid-devices-01.md#object-block-create-light-blue-valve-handle)、[light_gray_valve_handle](04-fluid-devices-01.md#object-block-create-light-gray-valve-handle)、[lime_valve_handle](04-fluid-devices-01.md#object-block-create-lime-valve-handle)、[magenta_valve_handle](04-fluid-devices-01.md#object-block-create-magenta-valve-handle)、[orange_valve_handle](04-fluid-devices-01.md#object-block-create-orange-valve-handle)、[pink_valve_handle](04-fluid-devices-01.md#object-block-create-pink-valve-handle)、[purple_valve_handle](04-fluid-devices-02.md#object-block-create-purple-valve-handle)、[red_valve_handle](04-fluid-devices-02.md#object-block-create-red-valve-handle)、[white_valve_handle](04-fluid-devices-02.md#object-block-create-white-valve-handle)、[yellow_valve_handle](04-fluid-devices-02.md#object-block-create-yellow-valve-handle)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。
5. 手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-water-wheel"></a>
## 水车（water_wheel · 方块状态组件）

- 编号：`block_entity:create:water_wheel`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:water_wheel` → `createbedrock:water_wheel`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[WaterWheelBlockEntity.java](../../../src/main/java/com/simibubi/create/content/kinetics/waterwheel/WaterWheelBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:water_wheel` / block：[water_wheel.json](../../../bedrock/behavior_pack/blocks/water_wheel.json)；几何引用 `geometry.createbedrock.water_wheel`；状态字段 `minecraft:facing_direction`；permutation 2。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[movable-blocks.js](../../../bedrock/behavior_pack/scripts/contraptions/movable-blocks.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)、[kinetic-runtime.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[water_wheel.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/water_wheel.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[water_wheel](02-sources-01.md#object-block-create-water-wheel)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-weighted-ejector"></a>
## 弹射置物台（weighted_ejector · 方块状态组件）

- 编号：`block_entity:create:weighted_ejector`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:weighted_ejector` → `createbedrock:weighted_ejector`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[EjectorBlockEntity.java](../../../src/main/java/com/simibubi/create/content/logistics/depot/EjectorBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:weighted_ejector` / block：[weighted_ejector.json](../../../bedrock/behavior_pack/blocks/weighted_ejector.json)；几何引用 `geometry.createbedrock.andesite_funnel`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[depot-runtime.js](../../../bedrock/behavior_pack/scripts/logistics/depot-runtime.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[weighted_ejector.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/weighted_ejector.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[weighted_ejector](05-logistics-03.md#object-block-create-weighted-ejector)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。

<a id="object-block-entity-create-windmill-bearing"></a>
## 风车轴承（windmill_bearing · 方块状态组件）

- 编号：`block_entity:create:windmill_bearing`；阶段/优先级：随所属物体 / P1；总账：JP-037。
- 核实程度：仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。
- 映射：`create:windmill_bearing` → `createbedrock:windmill_bearing`。旧账映射关系 `one_to_one`。旧账完成标签不作为本轮等价证据。
- Java 依据：[AllBlockEntityTypes.java](../../../src/main/java/com/simibubi/create/AllBlockEntityTypes.java)、[WindmillBearingBlockEntity.java](../../../src/main/java/com/simibubi/create/content/contraptions/bearing/WindmillBearingBlockEntity.java)（工厂类由注册引用定位，完整行为尚需阅读）。
- Java 模型入口：没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失。
- 当前 Bedrock：`createbedrock:windmill_bearing` / block：[windmill_bearing.json](../../../bedrock/behavior_pack/blocks/windmill_bearing.json)；几何引用 `geometry.createbedrock.mechanical_bearing`；状态字段 `minecraft:facing_direction`；permutation 0。 构建快照：1 处字段值差异，例 `/description/menu_category/group`；须判别合法兼容转换与有损变更。
- 行为定位线索：[contraption-runtime.js](../../../bedrock/behavior_pack/scripts/contraptions/contraption-runtime.js)、[kinetic-world.js](../../../bedrock/behavior_pack/scripts/kinetics/kinetic-world.js)。链接或同名字符串不证明动作已接通。
- 获取/产物依据：[windmill_bearing.json](../../../src/generated/resources/data/create/recipe/crafting/kinetics/windmill_bearing.json)（共 1 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。
- 宿主方案：[windmill_bearing](02-sources-02.md#object-block-create-windmill-bearing)；此组件不要另做一件可摆放物品。

**拟定改造步骤**

1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。
2. 外观：此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。
3. 行为：从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。
4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。存档字段版本化，宿主和显示只读同一权威状态。

**验收与依赖**

- 对象专项：对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。
- 自动测试入口：[p8-c5-parity-evidence.test.mjs](../../../bedrock/tests/p8-c5-parity-evidence.test.mjs) 是已有候选入口，需补本条真实断言，不能只验证文件存在。
- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。
- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。
