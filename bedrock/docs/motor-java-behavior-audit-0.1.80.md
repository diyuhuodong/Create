# 创造马达与扳手：Java 源码复核及 0.1.80 改造

日期：2026-09-14。范围为创造马达、扳手对马达的操作和转速编辑；不改粉碎轮。
此文补充并更新 0.1.78、0.1.79 的核对记录，不表示整个 Create 已完成等价迁移。

## 依据与结论

本地 Java 源码为基准：

- `src/main/java/com/simibubi/create/content/kinetics/motor/CreativeMotorBlock.java`
- 同目录 `CreativeMotorBlockEntity.java`、`KineticScrollValueBehaviour.java`
- `content/kinetics/base/DirectionalKineticBlock.java`
- `content/equipment/wrench/IWrenchable.java`、`WrenchItem.java`
- `foundation/blockEntity/behaviour/ValueBoxTransform.java`、`ValueSettingsInputHandler.java`、`ValueSettingsClient.java`
- `AllShapes.java`；原始 `creative_motor/block.json`、`block_vertical.json`、`shaft_half.json` 和扳手模型/贴图。

| 项目 | Java 规则 | 本版处理 |
| --- | --- | --- |
| 模型 | 原外壳、独立半轴；轴只在 FACING 面输出 | 保留原模型转换及 0.1.79 六向修复，回归检查尺寸和轴端方向 |
| 初始转速 | 16 RPM | 保持一致 |
| 调速 | 大小 1–256，正负两行表示方向 | ±1/±32 调整大小不跨越正负；另设正转、反转和有符号精确输入 |
| 用户编辑零值 | 设置板至少 1 RPM | 拒绝 0、小数及超界输入；不移除程序控制零速能力 |
| 网络正负 | 下/北/西等负轴方向转换网络符号 | 沿用已有转换；菜单保存用户的局部转速 |
| 数字交互 | 马达不要求拿扳手；非潜行、非冒险/旁观可操作；剪贴板另走复制逻辑 | 空手/普通物品/扳手均可打开；剪贴板不劫持为调速 |
| 数字命中 | 侧面中心内缩到 12.5/16，向 FACING 反向偏 1/16；半径 1/4 球形命中；轴面无数字；横向马达底面无数字 | 替换原宽方框命中，六面统一判断 |
| 选择与碰撞 | 基础竖向形状为 (3,0,3) 至 (13,14,13) | 不再使用满方块选择框；随已有朝向变换 |
| 放置 | 优先面向邻接真实轴口；多轴冲突回退视线；潜行忽略优先并反向放置 | 新增 beforeOnPlayerPlace 组件，在放置发生前确定朝向 |
| 扳手转向 | 数字区外绕点击面的轴旋转，同轴面不变 | 保持已有规则；保留 RPM；有效转向播放扳手声，同轴无声 |
| 潜行回收 | 生存合并背包，装不下则掉落；创造不增加物品 | 新增合并/溢出；失败恢复方块，不提前删除动力及模型 |
| 编辑提交 | 服务端验证设置 | 限制模式、维度、距离；防重复菜单、多人覆盖及拆除重放后的旧菜单写入 |

放置接口采用稳定的方块自定义组件，而非实验性全局放置事件：
[BlockComponentPlayerPlaceBeforeEvent](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/blockcomponentplayerplacebeforeevent?view=minecraft-bedrock-stable)。

## 不能称为完全一致的部分

1. 当前 Java 是在数字区按住右键约 0.3 秒打开原生设置板，短按不是立即转向。
   本版仍使用可靠的右键表单替代这一手势，没有伪称支持 Java 的滚轮或原生面板。
2. 按用户此前明确偏好，数字保留跟随准星，不改成 Java 的固定面板锚点。
   数字实体仍是附近玩家共享的显示，不是每位玩家独立的客户端 overlay；字体、光照、顶面文字朝向等细节不等同于 Java 渲染。
3. 扳手保留真实 Java 本体/齿轮几何及 10°/秒待机齿轮动画；编辑时的惯性动画尚未移植。
4. 自动朝向识别项目已有方块能表达的轴口。未知方块不猜测；旧竖向机械锯缺少独立横轴状态时不自动吸附。
   其它机器自身的接口状态和动力网络差异（如当前齿轮箱的三轴简化）需要在各机器迁移中解决，不能由马达放置代码冒充已修复。
5. Java 剪贴板 Speed 复制、ComputerCraft 可选接口、NeoForge 领地保护事件没有在本版复制。
   扳手对其他机器、原版方块和矿车的全部专用行为也不是本轮完成范围。
6. 应力沿用项目已有单位，不据此宣称 Java SU 数值完全等价；未执行 Java Gradle 测试，因为没有修改 Java 实现。

## 自动验证

- `creative-motor-placement.test.mjs`：六向视线/潜行、邻轴优先与多轴冲突、物理端口、球形数字命中。
- `creative-motor-editor-runtime.test.mjs`：实际运行时注册与事件路由、空手/扳手菜单、正负数与大小、非法值/取消、转向保速、重复菜单、多人编辑、旧菜单、拆除重放、音效。
- `creative-motor-removal.test.mjs`：生存/创造、合并、满背包掉落、库存写入/掉落失败回滚。
- 原有 `motor-output-orientation`、`motor-wrench-source-parity`、`creative-motor-value-board` 等继续检查原模型来源、六向动力及实体复用。

自动测试和资源校验不等于 Windows 或 PlayStation 游戏运行验收。

本轮执行结果：全量测试 **718/718 通过**；`tools/build.mjs` 和 `tools/validate-packs.mjs` 通过。
已逐文件比较构建目录中的马达配置、放置、数字板、动力运行时与回收模块，均与当前源码一致。
发布候选：`bedrock/dist/createbedrock-0.1.80-6e58deab4405.mcaddon`，4,509,931 字节；
SHA-256：`6e58deab4405f26b49d5e995a3b796f2e209e95147136aafc7da583edadfcb48`。
已检查压缩包内行为包、资源包的 manifest 均为 0.1.80，新放置和回收脚本存在。
未自动安装到游戏目录，未提交或推送代码。

## 游戏内验收

先备份测试世界，确认行为包及资源包均为 **0.1.80**，不要同时启用多个旧版。

1. 在空地放马达，六向检查伸出轴的一面有动力、背面不输出；外壳静止，轴转动。
2. 在已有传动杆旁放马达，检查朝向杆；潜行放置忽略自动朝向。
3. 空手瞄准侧面数字右键打开设置。选反转，再选大小 +32，16 应变 -16 再变 -48；精确输入 -127 保存。
4. 用扳手点数字区外边缘转向，RPM 应保留；点轴同轴面不转向。数字区内仍打开配置，不转向。
5. 退出重进，检查 -127、朝向及输出不变。移动准星数字应复用，不堆叠闪烁。
6. 生存分别测试空格、可合并堆叠、满背包回收；总数只增加一个马达。创造回收不发物品。原位置模型消失，下游断电。
7. 菜单打开期间让另一玩家修改/拆除马达，旧菜单提交应被拒绝。
8. 检查本次 ContentLog 中脚本异常、组件注册及碰撞框警告；本轮没有替代用户执行游戏启动或实机验收。
