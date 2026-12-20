# Create：逐对象改造方案总索引

日期：2026-09-14。依据 Create 6.0.11 / Minecraft Java 1.21.1 注册目录与当前 Bedrock 0.1.81 工作区扫描。

## 范围与阅读方式

本套文档为 Java 注册目录的 **881 条记录**逐条建立方案，另列 **129 条 Bedrock 补充定义**。总计 1010 条；分为 51 个分册。每条都有独立编号、来源、映射、当前定义快照、外观/行为改造步骤、验收和依赖，不用“同类略”跳过变体。

Java 分项：方块 643、物品 111、流体 4、方块状态组件 114、实体 9。方块状态组件是内部逻辑，不是 114 件新物品。Bedrock 补充定义包括辅助实体及未被种类优先映射覆盖的定义，不能一律删除。

每条记录在其分册中可通过中文名称或英文 ID 查找；所有颜色、材质、形状变体独立列出。多个注册种类同名时，用完整编号区分，例如物品 super_glue 与实体 super_glue。

关联：[总计划](../create-bedrock-java-parity-master-plan.md) · [修复总账](../create-bedrock-java-parity-backlog.md)。

## 必须理解的结论边界

- 本轮完成的是“逐对象初步方案 + 自动读取的定义事实”，**不是逐对象完整审计通过，也不是所有物体都需要重做**。重点对象有针对性设计；尚未读透的对象明确保留核实步骤。
- Java 模型入口从 blockstate、物品模型及 parent 链定位；不会自动覆盖全部动态 partial、连接纹理、实体 renderer 和运行时生成模型。每批实施前必须补齐，不能只仿造一个 JSON。
- 当前 BP 与 build 差异是文件快照对比；build 可能落后工作区，也可能含合法兼容转换，不能全部视为缺陷，更不能据此声称核实了归档或游戏画面。
- 行为入口来自显式注册工厂、标识字面引用及旧证据账；动态分派和间接映射仍需追踪。旧账 implemented/equivalent 标签不继承成新的通过状态。
- 中文标题优先采用仓库 Java 简体中文翻译，缺失时采用 Bedrock 文本或 ID；身份以 ID 为准。
- 原版 Java 对照客户端此前安装 6.0.10，与仓库 6.0.11 不同；正式截图与行为比较前统一版本或核实差异。
- 本轮不修改任何游戏功能、版本、包或存档；Windows / Realm / PS 验证均不能凭文档生成而通过。

## 优先查看

- [创造马达（creative_motor · 方块）](02-sources-01.md#object-block-create-creative-motor)
- [扳手（wrench · 物品）](09-equipment-01.md#object-item-create-wrench)
- [传动杆（shaft · 方块）](01-transmission-01.md#object-block-create-shaft)
- [齿轮（cogwheel · 方块）](01-transmission-01.md#object-block-create-cogwheel)
- [大齿轮（large_cogwheel · 方块）](01-transmission-01.md#object-block-create-large-cogwheel)
- [十字齿轮箱（gearbox · 方块）](01-transmission-01.md#object-block-create-gearbox)
- [竖直十字齿轮箱（vertical_gearbox · 物品）](01-transmission-01.md#object-item-create-vertical-gearbox)
- [机械手（deployer · 方块）](03-processing-01.md#object-block-create-deployer)
- [水车（water_wheel · 方块）](02-sources-01.md#object-block-create-water-wheel)
- [粉碎轮（crushing_wheel · 方块）](03-processing-01.md#object-block-create-crushing-wheel)
- [粉碎轮控制器（crushing_wheel_controller · 方块）](03-processing-01.md#object-block-create-crushing-wheel-controller)

## 全部分册

| 分册 | 条目数 | 编号范围 |
| --- | --- | --- |
| [基础传动 1](01-transmission-01.md) | 21 | `block:create:adjustable_chain_gearshift` 至 `item:create:vertical_gearbox` |
| [动力源与蒸汽 1](02-sources-01.md) | 24 | `block:create:black_sail` 至 `block:create:water_wheel_structure` |
| [动力源与蒸汽 2](02-sources-02.md) | 3 | `block:create:white_sail` 至 `block:create:yellow_sail` |
| [加工机械 1](03-processing-01.md) | 17 | `block:create:basin` 至 `block:create:nozzle` |
| [流体设备 1](04-fluid-devices-01.md) | 24 | `block:create:black_valve_handle` 至 `block:create:pink_valve_handle` |
| [流体设备 2](04-fluid-devices-02.md) | 7 | `block:create:portable_fluid_interface` 至 `block:create:yellow_valve_handle` |
| [物流与仓储 1](05-logistics-01.md) | 24 | `block:create:andesite_belt_funnel` 至 `block:create:cyan_toolbox` |
| [物流与仓储 2](05-logistics-02.md) | 24 | `block:create:depot` 至 `block:create:orange_postbox` |
| [物流与仓储 3](05-logistics-03.md) | 24 | `block:create:orange_table_cloth` 至 `block:create:yellow_postbox` |
| [物流与仓储 4](05-logistics-04.md) | 20 | `block:create:yellow_table_cloth` 至 `item:create:shopping_list` |
| [运动结构 1](06-movement-01.md) | 24 | `block:create:cart_assembler` 至 `item:create:minecart_contraption` |
| [运动结构 2](06-movement-02.md) | 2 | `item:create:minecart_coupling` 至 `item:create:super_glue` |
| [铁路与列车 1](07-trains-01.md) | 24 | `block:create:black_seat` 至 `block:create:yellow_seat` |
| [铁路与列车 2](07-trains-02.md) | 2 | `item:create:incomplete_track` 至 `item:create:schedule` |
| [红石、控制与显示 1](08-controls-01.md) | 24 | `block:create:analog_lever` 至 `block:create:placard` |
| [红石、控制与显示 2](08-controls-02.md) | 16 | `block:create:powered_latch` 至 `item:create:linked_controller` |
| [工具与装备 1](09-equipment-01.md) | 23 | `block:create:copper_backtank` 至 `item:create:wrench` |
| [蓝图与配置复制 1](10-schematics-01.md) | 8 | `block:create:clipboard` 至 `item:create:wand_of_symmetry` |
| [门窗与透明装饰 1](11-doors-windows-01.md) | 24 | `block:create:acacia_window` 至 `block:create:jungle_window` |
| [门窗与透明装饰 2](11-doors-windows-02.md) | 19 | `block:create:jungle_window_pane` 至 `block:create:weathered_iron_window_pane` |
| [铜质建筑变体 1](12-copper-building-01.md) | 24 | `block:create:copper_shingle_slab` 至 `block:create:waxed_copper_tiles` |
| [铜质建筑变体 2](12-copper-building-02.md) | 24 | `block:create:waxed_exposed_copper_shingle_slab` 至 `block:create:weathered_copper_tiles` |
| [石材与建筑形状 1](13-stone-building-01.md) | 24 | `block:create:andesite_pillar` 至 `block:create:cut_calcite_brick_slab` |
| [石材与建筑形状 2](13-stone-building-02.md) | 24 | `block:create:cut_calcite_brick_stairs` 至 `block:create:cut_diorite_brick_slab` |
| [石材与建筑形状 3](13-stone-building-03.md) | 24 | `block:create:cut_diorite_brick_stairs` 至 `block:create:cut_limestone_brick_slab` |
| [石材与建筑形状 4](13-stone-building-04.md) | 24 | `block:create:cut_limestone_brick_stairs` 至 `block:create:cut_scoria_brick_slab` |
| [石材与建筑形状 5](13-stone-building-05.md) | 24 | `block:create:cut_scoria_brick_stairs` 至 `block:create:deepslate_zinc_ore` |
| [石材与建筑形状 6](13-stone-building-06.md) | 24 | `block:create:diorite_pillar` 至 `block:create:polished_cut_andesite_stairs` |
| [石材与建筑形状 7](13-stone-building-07.md) | 24 | `block:create:polished_cut_andesite_wall` 至 `block:create:polished_cut_dripstone_stairs` |
| [石材与建筑形状 8](13-stone-building-08.md) | 24 | `block:create:polished_cut_dripstone_wall` 至 `block:create:polished_cut_tuff_stairs` |
| [石材与建筑形状 9](13-stone-building-09.md) | 24 | `block:create:polished_cut_tuff_wall` 至 `block:create:small_crimsite_brick_wall` |
| [石材与建筑形状 10](13-stone-building-10.md) | 24 | `block:create:small_crimsite_bricks` 至 `block:create:small_ochrum_brick_wall` |
| [石材与建筑形状 11](13-stone-building-11.md) | 21 | `block:create:small_ochrum_bricks` 至 `block:create:zinc_ore` |
| [其他建筑与装饰 1](14-decoration-01.md) | 24 | `block:create:andesite_alloy_block` 至 `block:create:metal_girder` |
| [其他建筑与装饰 2](14-decoration-02.md) | 10 | `block:create:railway_casing` 至 `block:create:zinc_block` |
| [材料、食品与中间物品 1](15-materials-items-01.md) | 24 | `item:create:andesite_alloy` 至 `item:create:crushed_raw_nickel` |
| [材料、食品与中间物品 2](15-materials-items-02.md) | 24 | `item:create:crushed_raw_osmium` 至 `item:create:rose_quartz` |
| [材料、食品与中间物品 3](15-materials-items-03.md) | 9 | `item:create:shadow_steel` 至 `item:create:zinc_nugget` |
| [流体类型 1](16-fluid-types-01.md) | 4 | `fluid:create:chocolate` 至 `fluid:create:tea` |
| [方块内部状态组件 1](17-block-entities-01.md) | 24 | `block_entity:create:adjustable_chain_gearshift` 至 `block_entity:create:cuckoo_clock` |
| [方块内部状态组件 2](17-block-entities-02.md) | 24 | `block_entity:create:cursed_bell` 至 `block_entity:create:gearbox` |
| [方块内部状态组件 3](17-block-entities-03.md) | 24 | `block_entity:create:gearshift` 至 `block_entity:create:package_postbox` |
| [方块内部状态组件 4](17-block-entities-04.md) | 24 | `block_entity:create:packager` 至 `block_entity:create:speedometer` |
| [方块内部状态组件 5](17-block-entities-05.md) | 18 | `block_entity:create:spout` 至 `block_entity:create:windmill_bearing` |
| [Java 实体 1](18-java-entities-01.md) | 9 | `entity:create:carriage_contraption` 至 `entity:create:super_glue` |
| [Bedrock 扩展与辅助定义 1](19-bedrock-auxiliary-01.md) | 24 | `bedrock_item:createbedrock:capacity_upgrade` 至 `bedrock_entity:createbedrock:contraption_part_copper_casing` |
| [Bedrock 扩展与辅助定义 2](19-bedrock-auxiliary-02.md) | 24 | `bedrock_entity:createbedrock:contraption_part_copper_door` 至 `bedrock_entity:createbedrock:contraption_part_hand_crank` |
| [Bedrock 扩展与辅助定义 3](19-bedrock-auxiliary-03.md) | 24 | `bedrock_entity:createbedrock:contraption_part_haunted_bell` 至 `bedrock_entity:createbedrock:contraption_part_mechanical_press` |
| [Bedrock 扩展与辅助定义 4](19-bedrock-auxiliary-04.md) | 24 | `bedrock_entity:createbedrock:contraption_part_mechanical_roller` 至 `bedrock_entity:createbedrock:contraption_part_redstone_contact` |
| [Bedrock 扩展与辅助定义 5](19-bedrock-auxiliary-05.md) | 24 | `bedrock_entity:createbedrock:contraption_part_redstone_link` 至 `bedrock_entity:createbedrock:contraption_part_zinc_block` |
| [Bedrock 扩展与辅助定义 6](19-bedrock-auxiliary-06.md) | 9 | `bedrock_entity:createbedrock:creative_motor_value_board` 至 `bedrock_entity:createbedrock:train` |

## 如何逐批实施

1. 先做 A1 可信对照和构建差异门禁；再做轴/大小齿轮，随后两类齿轮箱。
2. 每批选 1–3 个紧密相关物体，完整阅读 Java 实现并用实际画面对照后，把初步方案细化为字段/函数/骨骼级设计。
3. 同族复用不等于省略变体：共享生成器修改后对每个受影响 ID 执行状态、材质、配方和掉落回归。
4. 自动测试及本地渲染通过后再生成候选包；实机证据与结果单独记录，未通过不能写“完成”。
5. 若需要牺牲比例、外观、输入方式或玩法，先给出能力验证和取舍，不能静默降级成方块或简化产能。

## 文档维护与覆盖校验

分册由 [只读文档编译器](../tools/java-parity-object-plans.mjs) 和 [对象设计配置](../tools/java-parity-object-profiles.mjs)生成文本，通过补丁写入；编译器本身不写文件，也不修改模组。后续人工深度审核结果应另写 review 文档链接，不被重新扫描覆盖。

在仓库根运行：

```powershell
node work/doc/tools/java-parity-object-plans.mjs --validate
```

检查全部注册编号覆盖、重复、文档正文与扫描结果一致及文件链接。验证文档通过不是验证游戏通过。注册目录 SHA-256：dcd7802b255a88c5bbe0bf7594d73c6f72698eec731bcd28b4cf15cb2375197f。
