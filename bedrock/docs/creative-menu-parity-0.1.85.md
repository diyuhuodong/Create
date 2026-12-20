# 创造物品栏分阶段对齐：0.1.85

历史记录：当前规则已由 [0.1.88 全量核对](creative-menu-full-audit.md) 取代。下文 8 项暂留可见例外现已隐藏；“金属梁包住的传动杆”原先被误判为独立可见物品，也已纠正。获取行为仍需单独验收。

日期：2026-09-15。Java 基准为仓库中的 Create 源码。只调整展示与中文名称，不删除任何注册、组件、配方、掉落表或存档 ID；本次不修复包覆传动件模型和动画。

## 已调整

新增隐藏 13 项，使用 `menu_category.category = "none"`，明确保留 `is_hidden_in_commands = false`：

| 内容 | 数量 | 获取或保留方式 |
| --- | --- | --- |
| 彩色化合物、暗影钢、精制光辉及两种机壳 | 5 | Java 明确排除的旧内容；保留注册、已有转换逻辑及测试命令，不承诺完整生存获取链 |
| 神秘布谷钟 | 1 | 保留现有配方 |
| 已写入蓝图 | 1 | 保留空白蓝图、蓝图与笔等正常入口，由捕获逻辑生成带数据的蓝图 |
| 购物清单 | 1 | 由桌布商店交互生成，保留其中的订单数据逻辑 |
| 可放置铜制／下界合金背罐 | 2 | 隐藏重复内部物品；正常背罐已经有 block_placer，仍可直接放置 |
| 普通／箱式／熔炉矿车动力结构 | 3 | 保留组装和回收入口，不展示没有结构数据的初始物品 |

原已隐藏的未完成精密构件、未完成铁轨、粉碎轮控制器继续隐藏。策略门禁目前覆盖 16 项隐藏条目，而非宣称全部 Java 排除规则已经实现。

中文对齐：传动杆、动力曲轴、起重机杆、金属梁包住的传动杆，以及安山／黄铜传动杆箱、齿轮箱、大齿轮箱。实体调试名称也使用“传动杆动态模型”。

## 暂缓隐藏：8 项明确例外

- 安山／黄铜包覆的传动杆、大小齿轮，共 6 项：尚无完整的机壳右键转换、拆壳、轴端开关及对应视觉链路；继续可从物品栏取得。下一批补齐功能后再隐藏。
- 动力曲轴：当前蒸汽动力逻辑查找独立的 powered_shaft 方块，尚未完成 Java 普通传动杆自动转换链路。
- 电梯触点：仍有独立放置使用逻辑，尚未完成 Java 对应转换入口的核验。

金属梁包住的传动杆不在 Java 的这份明确排除列表中，不按“名字中有包覆”一刀切隐藏。基础传动杆、齿轮、机壳、马达、扳手均保留。

## 防回归与实机验收

`tools/creative-menu-policy.mjs` 是本批展示策略。测试、源包验证及构建后的包都检查隐藏、保留与命令访问设置。测试同时核对 Java 排除列表和中文语言文件。

Windows 实机仍需验证：

1. 导入 0.1.85，确认两包版本一致；搜索上述隐藏项应不再从创造栏取得。
2. 搜索“传动杆”“安山传动杆箱”，确认名称更新且暂缓项仍可取得。
3. 正常背罐可放置；蓝图捕获、商店清单、矿车结构回收仍可生成对应物品。
4. 旧世界、旧背包中已有隐藏物品仍保留；测试命令可用性需在当前游戏版本实测，不能由 JSON 设置代替实机结论。

本轮自动检查：4 项新增专项测试通过；完整回归 748/748 通过；`validate-packs.mjs` 通过。13 项定义的前后结构对比确认除 `menu_category` 外没有变化。以上不等于 Windows 游戏内验收通过。

规则依据：Java `AllCreativeModeTabs.makeExclusionPredicate`；粉碎轮控制器在 `AllBlocks` 中无物品注册。Bedrock 隐藏字段采用 [微软方块说明](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockdescription?view=minecraft-bedrock-stable) 和 [微软物品说明](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/itemreference/examples/itemcomponents/description_component?view=minecraft-bedrock-stable)。
