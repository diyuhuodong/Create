# 十字齿轮箱 Java 一致性：0.1.89

后续复查：0.1.89 的数量/网络测试未覆盖实际骨骼变换与旧世界状态同步，发现半轴朝向/旋转符号和旧记录刷新遗漏；请使用 [0.1.90 复查修复版](gearbox-audit-0.1.90.md)。下文保留首次交付历史，不代表这些遗漏已经在 0.1.89 修复。

本批覆盖普通十字齿轮箱与竖直十字齿轮箱。Java 依据固定为仓库中的 Create 6.0.11 / Minecraft 1.21.1；当前结论为代码与自动验证通过，Windows、Realm、PS 仍待分别实机验收。

## 已实现

- 世界壳体直接转换 Java `gearbox/block.json`：保留上下安山盖、内缩中段和分材质 UV，不再使用整方块替代。
- 普通与竖直物品分别转换 Java `gearbox/item.json`、`gearbox/item_vertical.json`，物品栏中保留两根完整交叉轴。
- 世界中的四根活动半轴来自 Java `shaft_half.json`，由一个整体视觉实体和一套根骨骼管理；壳体固定，每个端口按自己的有符号 RPM 旋转。
- 动力网络按 `GearboxBlock.hasShaftTowards` 只开放垂直于方块轴的四面。内部符号按 Java `RotationPropagator#getAxisModifier` 计算；与方块轴平行的两面拒绝连接。
- 普通齿轮箱的箱轴为 Y，四根半轴水平分布；竖直齿轮箱参考唯一水平邻轴或玩家观察方向选择水平箱轴。Create 扳手按点击面规则在 X/Y/Z 三轴间转换普通与竖直标识。
- 构建阶段不再把竖直齿轮箱的世界/物品几何降级为 `minecraft:geometry.full_block`。

## 自动验证

- `tests/gearbox-parity.test.mjs`：轴向、四端口、符号、放置、扳手路由、静态/物品模型和四半轴骨骼。
- `tests/kinetic-world.test.mjs`：普通与竖直变体的三轴网络、禁用面及逐端口转速。
- `tests/kinetic-visual-entity.test.mjs`：单实体、三套轴向几何、六面属性和动画骨骼。
- 全量自动回归：757/757 通过；`validate-packs.mjs` 与正式构建通过。
- 归档：[createbedrock-0.1.89-d94c8ff9e1f4.mcaddon](../dist/createbedrock-0.1.89-d94c8ff9e1f4.mcaddon)，SHA-256 `d94c8ff9e1f4dc6227029345696c2ead55836263f164fe46b6ece243876c217e`。归档内 7,711 个行为包文件和 2,274 个资源包文件均与已审计构建一致。

## Windows 实机验收

1. 分别放置“十字齿轮箱”和“竖直十字齿轮箱”，检查背包模型、上下盖、内缩中段及四根半轴。
2. 每种箱轴分别从四个有效面输入 `+16`、`-16` RPM，确认其余三面与 Java 方向一致；在两个禁用面放轴，确认不连接也不转。
3. 动力运行时用扳手点击不同面，确认 X/Y/Z 轴切换、普通/竖直物品形态转换、网络立即重建且无残留半轴实体。
4. 测试停转、反转、重新进入世界、破坏、重新放置和旧世界已有齿轮箱；检查 Content Log 无 error、exception、not a function 或资源引用警告。

实机发现的视觉朝向、符号或生命周期问题应回修本版本源码并生成新候选，不将自动测试结果直接标记为平台通过。
