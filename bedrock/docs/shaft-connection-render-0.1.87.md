# 传动杆连接面与 Java 旋转对齐：0.1.87

## 核对结果

Java `models/block/shaft.json` 的传动杆由 `[6,0,6]` 到 `[10,16,10]`，截面 4×4、长度 16 像素。马达使用 `shaft_half.json`，从 `[6,6,8]` 到 `[10,10,16]`，截面同为 4×4、长度 8 像素。两个方块相邻时，整杆端面和马达半轴端面恰好处于公共方块边界。本次沿用现有直接转换的原始模型尺寸。

Java `KineticBlockEntityRenderer.getAngleForBe` 使用所有方块共用的 `AnimationTickHolder.getRenderTime`：

`转角 = 渲染时间（tick） × 有符号 RPM × 0.3 + 坐标角度偏移`

`KineticBlockEntityVisual.rotationOffset` 根据垂直于旋转轴的两个坐标之和，取 22.5° 或 0°，大齿轮另有 11.25°。同轴相邻方块具有相同偏移。模型在世界坐标正轴方向旋转；马达模型朝向与动力正负号要分别换算。

## 旧版问题与修复

1. 旧版每个实体独立累计转角。后放的传动杆会从自己的初始角开始旋转，无法与先转动的马达、传动杆接成完整方形截面。旧版马达也未使用 Java 坐标角度偏移。
2. 改用客户端共用的 `query.time_stamp + query.frame_alpha`，不再从实体年龄或上一帧的私有角度推进。转一圈的时间为 `1200 / abs(RPM)` tick；先取时间余数再乘 RPM，避免很大的角度数值。停转时使用 Java 固定偏移。
3. 保留 `createbedrock:phase` 属性 ID；在 0.1.87 中它存储固定坐标角度偏移，由服务端按马达朝向转换为局部符号。旧存档中的累计角度在第一次视觉同步时覆盖；方块与实体 ID 不变。
4. 统一传动杆、大小齿轮、粉碎轮的骨架到世界正轴，修正 Y 旋转骨骼的符号及 X 轴朝向变换。马达水平半轴与竖直半轴使用各自正确的局部旋转符号。
5. 所有动力视觉实体均清零实体自身的俯仰和朝向，旋转由模型骨架控制，防止旧实体朝向再次变换连接端面。

时间查询和帧内插值由 [Mojang 原版鳕鱼实体示例](https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/entity/cod.entity.json) 实际使用，参考 [time_stamp](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/molangreference/examples/molangconcepts/queryfunctions/query_time_stamp?view=minecraft-bedrock-stable) 与 [frame_alpha](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/molangreference/examples/molangconcepts/queryfunctions/query_frame_alpha?view=minecraft-bedrock-stable)。这些提供时间来源，Create 转角公式来自本仓库 Java 源码。

## 验证

`tests/shaft-connection-render.test.mjs` 读取 Java 原始整杆和半轴模型，调用实际转换器、动力网络、视觉运行时和资源包动画表达式。对马达与两根先后放置的传动杆计算世界坐标中的端面四角，要求连接处四角完全重合，并与 Java 世界正轴旋转公式一致。

覆盖六朝向、两种坐标奇偶、16/-32/0/1/256/-256 RPM、不同帧时间，以及实体重新创建、旧角度和旧实体朝向。旧实现运行该测试时连接面错位失败；修复后通过。

自动验证结果：动力与渲染专项 57/57 通过，完整回归 749/749 通过；源包 JSON、脚本语法及资源契约验证通过。

本次解决基础传动件的转角与连接渲染；包覆传动杆尚无动态模型的问题仍在既有待办中。

## Windows 验收

1. 确认行为包与资源包都启用 0.1.87。
2. 放置朝上的创造马达，待其转动后在上方依次添加两根竖直传动杆，观察两个接缝。
3. 改为朝东、朝南，再分别检查其他三个朝向。调到 1 RPM 便于观察四个角是否始终对齐。
4. 修改正负 RPM、停止再启动，离开区块并返回、退出重进；确认接缝不会恢复错角。
5. 再查看相连大小齿轮及粉碎轮方向，确认共用时钟更新没有引入闪烁。

本地几何计算与自动测试不等同于游戏画面验收；Windows 实机观察待用户反馈。
