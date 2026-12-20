# 0.1.88 创造物品栏全量对齐交付

日期：2026-09-16。

完整分类和逐条中文名称见 [全量审计](creative-menu-full-audit.md)，机器清单见 [creative-menu-audit.json](../data/creative-menu-audit.json)。本次处理创造物品栏展示，不修改世界模型的可见性或动力行为。

## 结果

- Java 881 个注册记录：582 普通可见、77 仅搜索、86 隐藏、9 标签条件显示、127 非物品栏技术注册。
- 基岩 760 个方块/物品定义：660 可见，100 隐藏（65 方块定义、35 物品定义）；这不是唯一背包图标数量。
- 77 个 Java 仅搜索项保留搜索；其中 76 个颜色变体与 5 个默认入口组成 5 个可折叠组。烈焰蛋糕底座保留普通可见。这是基岩平台适配，并非原生 SEARCH_TAB_ONLY。
- 隐藏定义保留注册、组件、配方和存档 ID，命令隐藏标志设为 false。
- 正常获取链仍有缺口，特别是包壳传动件、动力曲轴、电梯触点；详见审计边界。菜单对齐不等于全部玩法对齐。

## 校验

- `node tools/generate-creative-menu-policy.mjs`：全覆盖；重复生成改变 0 个定义。
- `node tools/run-tests.mjs`：750/750 通过。
- `node tools/validate-packs.mjs`：通过。
- `node tools/build.mjs`：通过，包含构建后菜单检查。
- `node tools/pack.mjs`：实际压缩包校验通过。
- 构建仍报告 25 个既有资源转换待修复项；不是全项目 Java 外观/行为一致性验收。
- 尚未完成本版本的游戏内物品栏、搜索、旧存档和内容日志验收。

## 安装包

[createbedrock-0.1.88-01f5d9f7f5e9.mcaddon](../dist/createbedrock-0.1.88-01f5d9f7f5e9.mcaddon)

大小：4,517,836 字节。

SHA256：`01f5d9f7f5e90125c8f65f93c609ca60f9a558c91e0048653d8394145ac6f6e4`。

保持既有包 UUID，通过 0.1.88 版本升级。请确认世界中行为包和资源包都启用新版本；旧文档中 0.1.85 的暂留可见例外不再适用。
