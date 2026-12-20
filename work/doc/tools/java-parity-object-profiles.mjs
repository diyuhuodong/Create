// Documentation-only design profiles. These are proposals, not parity verdicts.
export const profiles = {
    transmission: ['01-transmission', '基础传动', 'B / P1', 'JP-004、JP-011、JP-012',
        '从 Java 静态模型和动态 partial 组合出完整总成；固定外壳与旋转轴/齿分骨骼，统一根朝向、轴心及权威相位。',
        '从 Java 连接规则推导合法端口、传动比、符号、应力和红石控制；转向后同步更新外观、端口与网络，禁止视觉独立计速。',
        '三轴、每个输入面、大小齿轮组合、0/正/负转速、变速/过载、拆装和重进；比较角速度及实际输出。'],
    sources: ['02-sources', '动力源与蒸汽', 'C / P1', 'JP-005、JP-014、JP-015',
        '按 Java 全部固定/运动部件还原叶片、轮体、连杆与轴；材质变体单独绑定，不能只保留一个旋转方块。',
        '核对动力产生条件、转向、容量、环境与多格结构；将环境观测和动力计算分离，先验证 Bedrock 可观测数据。',
        '无输入、正常输入、临界条件、反向/停止、阻塞、结构变化和重进；用同输入对照 RPM 与容量。'],
    processing: ['03-processing', '加工机械', 'C / P1', 'JP-016 至 JP-020',
        '拆出 Java 工作头、主轴、固定机架及工序 partial；按原 pivot/行程整体挂载，动作不能与处理进度脱节。',
        '建立输入→启动条件→工序→输出的状态机；核对配方、数量、耗时、转速、热量、堵塞和移动状态下的处理分支。',
        '正常加工、缺原料/热量、断电、满输出、工序中退出重进；检查产物守恒、工作头位置与声音时序。'],
    fluids: ['04-fluid-devices', '流体设备', 'D / P1', 'JP-021、JP-022',
        '恢复接口、连接支管、透明区域和液面；固体、透明流体及运动件按材质需要分层，验证接缝和遮挡。',
        '统一 Java 流体量与 Bedrock 内部量的换算，移植连接、方向、容量和流体类型规则；世界流体读写先做能力探针。',
        '空/半/满、多种流体、逆向、关闭、堵塞、拆管和重载；核对输入减量等于输出增量与存量变化。'],
    logistics: ['05-logistics', '物流与仓储', 'D / P1', 'JP-023 至 JP-025',
        '依据 Java 朝向/连接状态还原壳体、开口、翻板、持有物及运输件；物品展示由库存状态驱动。',
        '对齐输入输出面、过滤、计数、缓存、分配和请求规则；异步或多人操作必须有防重复提交与恢复设计。',
        '空/满库存、白黑名单、不同堆叠、堵塞、同时请求、断链和重进；对照物品总量及目的地。'],
    movement: ['06-movement', '运动结构', 'E / P1', 'JP-026 至 JP-028',
        '把组装结构、固定基座、轴/杆/绳与移动执行器分清；共享世界到局部坐标和运动时间，不单件各自漂移。',
        '对齐结构扫描、附着、组装、行程、碰撞、拆解及状态恢复；移动库存和执行器应只有一个权威所有者。',
        '组装/拆解、正反运动、边界停止、工作中退出、区块卸载、重复拆除与多人接近；检查块/物品守恒。'],
    trains: ['07-trains', '铁路与列车', 'F / P1', 'JP-029、JP-030',
        '从 Java 轨形、转向架和车载 partial 建立真比例模型；轮组/连杆按车体路径运动，区分车体与部件局部坐标。',
        '核对轨道拓扑、组装、驾驶、寻路、信号占用、停站和持久化；几何曲线与实际路径共用数据。',
        '直线/曲线/坡道、站点、冲突路径、上下车、拆装、多人、退出重进及适用的门户场景。'],
    controls: ['08-controls', '红石、控制与显示', 'B–G / P1', 'JP-031',
        '恢复按钮、杆、指针、字板及每个显示状态；可见数值、命中区和交互面来自同一布局。',
        '按 Java 区分电平/边沿、模拟值、定时与绑定；配置写入后持久化并触发实际系统，而非只改变显示。',
        '输入边沿、0/最大/边界值、重复点击、断电、绑定失效、多人设置和重进；显示与实际结果一致。'],
    equipment: ['09-equipment', '工具与装备', 'G / P1', 'JP-009、JP-032',
        '以 Java 物品 display、模型/纹理及装备层为基准；分别检查背包、掉落、第一/第三人称与持握，保留应为三维的物件。',
        '追踪使用、潜行、命中类型、耐久、权限、属性和穿戴效果；明确键鼠/手柄替代输入并先验证平台事件能力。',
        '空挥、有效/无效目标、生存/创造、主副手适用行为、穿脱、耐久耗尽、多人和重进。'],
    schematics: ['10-schematics', '蓝图与配置复制', 'G / P1', 'JP-033',
        '还原物品持握和方块/投影模型；选区、方向提示、状态显示与实际操作范围一致。',
        '按 Java 核实数据结构、允许复制的字段、旋转镜像、材料消耗和放置权限；建立数据版本与恢复校验。',
        '空/有效/损坏数据、旋转镜像、材料不足、冲突位置、保存加载、多人与旧数据升级。'],
    doors: ['11-doors-windows', '门窗与透明装饰', 'A/G / P1', 'JP-006、JP-034',
        '复原完整门扇/边框或窗格连接模型；逐状态转换朝向、透明材质、UV 和开合 pivot，审计构建是否删变换。',
        '核对上下半块、支撑、含水、邻接、开关、红石和掉落规则；列车使用分支另测，不能仅改静态模型。',
        '全部方向、上下/左右连接、开关、遮挡、含水及拆任意半块；近远距离无黑面或接缝闪烁。'],
    copper: ['12-copper-building', '铜质建筑变体', 'G / P2', 'JP-034、JP-035',
        '使用该 ID 的 Java 氧化/上蜡阶段纹理与形状，不把不同阶段合并到一张图；楼梯和半砖保持正确 UV。',
        '核对氧化、上蜡、刮蜡/去氧化、形状状态、含水、切石/合成和掉落；不适用的变换明确排除。',
        '该阶段到相邻阶段的有效/无效交互、全部形状方向、含水、合成和重进；不变成其他阶段 ID。'],
    stone: ['13-stone-building', '石材与建筑形状', 'G / P2', 'JP-034、JP-035',
        '按该 ID 的 Java model parent、逐面纹理与 blockstate 构造模型；保留合法立方体，非整块形状不能用整块替代。',
        '对齐形状状态、支撑/含水、破坏与掉落、合成/切石和适用的自然生成；纯装饰不得附加机器逻辑。',
        '全部合法形状、拼接、破坏/拾取、创造栏及生存配方；图案缩放与相邻材质一致。'],
    decoration: ['14-decoration', '其他建筑与装饰', 'G / P2', 'JP-034、JP-035',
        '优先忠实转换 Java 原模型与纹理；核对连接纹理、朝向、可见内侧和物品展示，不为静态物件增设旋转实体。',
        '核对本体支撑、连接、含水、破坏、掉落及特殊交互；复制材质等有状态行为单独建模。',
        '相邻拼接、允许朝向、支撑移除、含水、掉落和重进；选择框与实际可用面匹配。'],
    materials: ['15-materials-items', '材料、食品与中间物品', 'G / P2', 'JP-035、JP-036',
        '按该物品的 Java 模型/纹理及 display 还原图标和持握；二维原版材料保留二维，不一律改为实体。',
        '对齐堆叠、标签、获取/消耗、容器返回及适用的食用/燃料/序列装配数据；兼容矿物先核实外部依赖。',
        '创造栏、有效获取与消耗配方、堆叠边界、剩余容器及存档；中间产物不能跳过工序。'],
    fluid: ['16-fluid-types', '流体类型', 'D / P1', 'JP-021、JP-022',
        '区分 Java 可放置流体和虚拟流体；核实静止/流动、水箱液面、颜色及容器展示，不强行为虚拟流体造世界方块。',
        '建立类型、标签、量和容器转换契约；药水等携带附加数据的流体不能简化为无属性普通液体。',
        '容器灌排、水箱/管道流转、混合禁止规则、配方数量和保存恢复；按 Java 是否可放置分别验收。'],
    block_entity: ['17-block-entities', '方块内部状态组件', '随所属物体 / P1', 'JP-037',
        '此条不是另一个可摆放物品；外观应归属映射到的宿主方块。追踪本类驱动的动态 partial/显示，并在宿主总成中实现。',
        '从 Java 类列出持久化字段、tick、邻居/红石通知、读写/同步和迁移规则；在 Bedrock 宿主脚本中保持语义，不因存在同名实体就视为等价。',
        '对每个宿主测试初始值、工作态、保存/恢复、卸载、并发、破坏；共享组件覆盖全部宿主，不重复生成库存或动力。'],
    entity: ['18-java-entities', 'Java 实体', '随所属系统 / P1', 'JP-027 至 JP-030、JP-037',
        '核对 Java 实体渲染器与动态携带内容，不按同名方块模型替代；建立父结构、座位或投射物的局部坐标契约。',
        '逐类核实生成、控制/骑乘、碰撞、交互、寿命、同步与存档；映射到脚本或组合实体时明确责任边界。',
        '生成/销毁、有效/无效交互、主客机、离开重进、区块卸载及宿主消失；无孤立实体。'],
    auxiliary: ['19-bedrock-auxiliary', 'Bedrock 扩展与辅助定义', 'A/所属系统 / P1', 'JP-010、JP-037',
        '先确认是否为渲染代理、交互代理、内部占位还是遗漏映射的玩家物件；代理外观服从其 Java 宿主，不自创另一套比例。',
        '追踪实际生成/清理入口和权威宿主，确定是否应可获得、可碰撞、可交互；验证旧标识升级，不按名称猜测后直接删除。',
        '宿主创建/转向/破坏、退出重进和升级；代理不能重复、残留或阻挡交互，玩家物件补齐原版对应关系。']
};

export function family(name, kind) {
    if (kind === 'block_entity' || kind === 'entity' || kind === 'fluid' || kind === 'auxiliary') return kind;
    if (/^(shaft|cogwheel|large_cogwheel|gearbox|vertical_gearbox|clutch|gearshift|sequenced_gearshift|adjustable_chain_gearshift|encased_chain_drive|rotation_speed_controller|belt|belt_connector|powered_shaft)$|encased_(shaft|cogwheel|large_cogwheel)$/.test(name)) return 'transmission';
    if (/^(creative_motor|hand_crank|water_wheel|large_water_wheel|water_wheel_structure|windmill_bearing|flywheel|steam_engine|steam_whistle|steam_whistle_extension|sail_frame)$|_sail$/.test(name)) return 'sources';
    if (/^(basin|blaze_burner|lit_blaze_burner|encased_fan|nozzle|millstone|crushing_wheel|crushing_wheel_controller|deployer|mechanical_press|mechanical_mixer|mechanical_crafter|mechanical_drill|mechanical_saw|mechanical_harvester|mechanical_plough|mechanical_roller)$/.test(name)) return 'processing';
    if (/^(fluid_pipe|encased_fluid_pipe|glass_fluid_pipe|smart_fluid_pipe|fluid_valve|mechanical_pump|fluid_tank|creative_fluid_tank|hose_pulley|spout|item_drain|portable_fluid_interface)$|valve_handle$/.test(name)) return 'fluids';
    if (/funnel|tunnel|chute|toolbox|postbox|table_cloth/.test(name) || /^(mechanical_arm|depot|item_vault|item_hatch|creative_crate|packager|repackager|package_frogport|stock_link|stock_ticker|redstone_requester|factory_gauge|chain_conveyor|weighted_ejector|portable_storage_interface|filter|attribute_filter|package_filter|shopping_list)$|package/.test(name)) return 'logistics';
    if (/^(mechanical_bearing|clockwork_bearing|gantry_carriage|gantry_shaft|rope_pulley|elevator_pulley|elevator_contact|mechanical_piston|sticky_mechanical_piston|mechanical_piston_head|piston_extension_pole|rope|pulley_magnet|sticker|cart_assembler|minecart_anchor|super_glue|contraption_controls|turntable)$|chassis|minecart/.test(name)) return 'movement';
    if (/track|bogey/.test(name) || /^(controls|schedule)$|seat$/.test(name)) return 'trains';
    if (/schematic|clipboard|crafting_blueprint|wand_of_symmetry/.test(name)) return 'schematics';
    if (/nixie|display|redstone|pulse|latch|controller|speedometer|stressometer|stockpile|content_observer|analog_lever|rose_quartz_lamp|placard|cuckoo_clock|bell$/.test(name)) return 'controls';
    if (/door|window|glass/.test(name)) return 'doors';
    if (/copper_(shingle|tile)/.test(name)) return 'copper';
    if (kind === 'item' && /wrench|goggles|backtank|diving|cardboard_(sword|helmet|chestplate|leggings|boots)|extendo|cannon|worldshaper|sand_paper|fertilizer/.test(name)) return 'equipment';
    if (/backtank/.test(name)) return 'equipment';
    if (kind === 'item') return 'materials';
    if (/^(cut_|polished_cut_|small_.*_brick|layered_)|pillar$|^(asurine|crimsite|limestone|ochrum|scorchia|scoria|veridium|zinc_ore|deepslate_zinc_ore)$/.test(name)) return 'stone';
    if (/^(honey|chocolate)$/.test(name)) return 'fluids';
    return 'decoration';
}

// Each note adds object-specific design decisions; unchanged objects need no forced rewrite.
export const specifics = {
    creative_motor: ['已有 0.1.81 专项记录，尚有交互/字体/多人差异。', '保护已修正的输出端半轴和六向姿态；面板、壳体固定，只有输出轴旋转。', '分别处理命中数字编辑与其他区域扳手转向；检查有符号 RPM、0 值、上下限、取消与保存、多人配置和剪贴板。'],
    wrench: ['已有三维模型及行为专项；不能认为所有机器已适配。', '保持三维持握，单独核对物品栏图标与 Java display，不回退成任意工具图标。', '按 Java 每种目标的 IWrenchable/工具处理器列出动作；普通使用、潜行拆卸、无效目标及数值编辑分区分别测试。'],
    shaft: ['已确认仍接通用动画而未使用 usesPhase 路径；跳变表现待复现。', '以 Java 轴端纹理与侧纹理、轴心和完整轴长度为准；转向根与旋转骨骼分层。', '仅允许沿轴连接；核对支架和包覆交互；不能把六个朝向当成六个不同传动轴。'],
    cogwheel: ['已确认使用旧通用动画；模型精确差异尚待对照。', '核对原版小齿轮轮廓、齿数、轴心和固定相位偏移；消除重面，禁止让壳/轴分别漂移。', '同轴与平行小齿轮啮合分别比对，邻接方向不凭外观推断；检查与大齿轮的比例和符号。'],
    large_cogwheel: ['已确认使用旧通用动画；需单独审核大齿轮。', '直接解析 Java 大齿轮模型和 partial；保持跨格比例，不套放大小齿轮模型。', '核对大小啮合与原版支持的轴间连接；测试相位、调速器接口和包覆后端口。'],
    gearbox: ['已确认壳体整方块化与三轴连接简化。', '恢复上下盖、内缩中段、逐面纹理及各有效输出面的半轴；壳体不随动力转。', '按 Java AXIS 排除两面、保留四面端口；追踪每个输入面的输出符号及转向/拾取行为。'],
    vertical_gearbox: ['Java 注册为物品；Bedrock 另有方块定义且构建存在 full_block 回退。', '使用 Java gearbox/item_vertical 的物品姿态，世界外观按实际齿轮箱状态组合，不当作另一个无关机器。', '核实放置结果、扳手变轴和掉落/拾取在普通与竖直物品之间的规则；明确两个 Bedrock 标识如何迁移。'],
    water_wheel: ['已确认 Bedrock 检测到水即正向 8 RPM，未按 Java 流向计分。', '还原轮体、轮叶、轴与可替换木材的 Java 模型/材质；轮面和动力轴共用朝向。', '按流动切向作用、抵消和原版支持介质确定符号；能力探针先覆盖静水、反向流水、气泡柱。'],
    large_water_wheel: ['已确认 Bedrock 检测到水即正向 4 RPM；多格规则待核实。', '还原大型轮体真实尺度和木材分布，不能把小水车等比放大后忽略结构占位。', '同流向规则外，核对放置空间、结构方块、材料替换及破坏任一部分后的清理。'],
    water_wheel_structure: ['内部结构方块；不等于另一种玩家水车。', '核对 Java 是否不可见与其碰撞/选择用途，不给占位块附加轮体模型。', '由主水车维护生命周期；宿主消失、旧世界升级或部分破坏时可恢复且无残留。'],
    crushing_wheel: ['已有 0.1.76/0.1.77 专项；维持当前改善并继续实机回归。', '以原版模型为准保护圆形石轮、中央木芯、倾斜齿与整体骨骼；不重复覆盖旧静态轮造成闪烁。', '核对两轮朝向/间距/反向内转、控制器、吸入/伤害/加工和破坏清理，不只验证能转。'],
    crushing_wheel_controller: ['内部控制器，不应仿造为另一只粉碎轮。', '查 Java 控制器的可见性/选择/碰撞；隐藏工作控制体，不复用可见轮体。', '由合格成对粉碎轮生成并驱动；任何轮移除、停机或转向后重算，阻止独立获得控制器导致异常。'],
    deployer: ['已确认构建将自定义物品/方块几何引用替换为 full_block。', '先定位边界报错原因，再恢复壳体、伸缩杆、手掌、持有物和动作 pivot；核对使用/攻击姿态。', '分别实现右键使用/攻击模式、过滤、工具耐久与移动结构分支；失败动作不得消耗或复制物品。'],
    mechanical_press: ['本轮未逐方法审核；此处为对象级拟定方案。', '固定机架与上下工作头分层；以 Java 行程曲线对齐下压、接触与回程。', '分别覆盖置物台/传送带/工作盆路径，压片与压块配方不得混用；工作头接触对应实际处理时刻。'],
    mechanical_mixer: ['本轮未逐方法审核。', '区分旋转搅拌头与升降支架，核对进入工作盆深度及原版动画阶段。', '对齐盆配方匹配、温度、最低工作条件、并行输入和输出堵塞，不能只定时清空盆。'],
    mechanical_arm: ['本轮未逐方法审核。', '按 Java 肩/肘/夹具 pivot 做完整关节链，物品跟随夹具而非独立插值漂移。', '核对选取输入/输出、分配模式、抓取/放下时刻与目标失效；路径动画不能先于库存提交。'],
    belt: ['本轮未逐方法审核。', '分离端部/中段、辊轴、带面和物品层；坡度、壳体与方向来自相同状态。', '对照连接长度/坡度规则、传输方向、物品间距、堵塞、分流以及加工暂停/恢复。'],
    rotation_speed_controller: ['现有定义包含轴向输入和上方大齿轮输出；仍需原版场景对照。', '还原壳体、接口和数值区域；上方大齿轮不是任意装饰实体。', '保持其为传动设备而非独立动力源，验证设定速度、转向、应力来源、多源连接和拆除上方齿轮。'],
    windmill_bearing: ['本轮未逐方法审核。', '轴承固定部分与组装风车分开，轮叶位置由真实结构决定，不固定画一台预制风车。', '核对可组装结构、有效风帆数、转向/容量、拆解条件和结构恢复。'],
    steam_engine: ['构建基础几何为 full_block 属审计候选，不单凭此判定最终外观。', '核对 Java 主体与活塞/连杆/轴的组合渲染；往复和旋转共享机械相位。', '按锅炉供水/供热/结构等级取动力，核对活塞放置与输出连接，避免无锅炉凭空产能。'],
    mechanical_pump: ['本轮未逐方法审核。', '固定泵壳与转子分层，进出口和转轴方向明确。', '对照正反转流向、作用范围、管网分支和断管，统一转速与实际输送能力。'],
    hose_pulley: ['本轮未逐方法审核。', '核对卷筒、绳索、末端与液面位置，深度显示和实际取液坐标一致。', '验证世界流体搜索/灌排边界与原版无限源判定；世界修改能力和性能先小场景验证。'],
    spout: ['本轮未逐方法审核。', '恢复储液/喷口和倾倒过程，流体颜色与当前内容一致。', '核对灌装配方、单次液量、物品暂停和非物品目标交互；中断后不得双扣或双产。'],
    item_drain: ['本轮未逐方法审核。', '核对平台、排液过程与物品滑动位置；液体动画不代表数据已经提交。', '对齐容器抽取、返回空容器、缓存容量、输出方向及堵塞恢复。'],
    track: ['本轮未逐方法审核。', '使用 Java 直线/坡道/曲线轨形与枕木比例；路径和视觉共用曲线定义。', '核对连接、铺轨消耗、拆轨拓扑更新及车站/信号挂接；曲线不只是视觉圆弧。'],
    small_bogey: ['本轮未逐方法审核。', '核对原版小转向架样式、轮径、轴距及车体连接点；轮转速来源于路径位移。', '检查组装方向、轨距约束、转向/样式切换和拆卸存档。'],
    large_bogey: ['本轮未逐方法审核。', '按 Java 大转向架分别还原轮组/连杆，不能单纯放大小转向架。', '检查适用轨道、车体连接、样式和转弯姿态；连杆相位与车轮角度一致。'],
    super_glue: ['同名 Java 物品和实体需分别处理；当前台账映射不能证明语义一致。', '物品保持原持握外观；实体表现按 Java 粘连选区/可见条件，不常驻渲染一件胶水。', '区分选择、确认、取消、耐久和附着结构；删除实体不得影响不属于该选区的方块。'],
    potato_cannon: ['本轮未逐方法审核。', '还原持握模型、装弹部位和发射反馈，核对左右手 display。', '逐类核对弹药、速度、冷却、命中效果及背罐依赖；不能用单一伤害覆盖不同弹药。'],
    copycat_base: ['本轮未逐方法审核。', '复制材质应来自被选方块的对应面，保持 Java 自身几何与连接纹理规则。', '核对材料插入、取回、掉落、含水和保存；不得复制整块行为到装饰模型。']
};

Object.assign(specifics, {
    clutch: ['待对象级审核。', '壳体固定，两端轴分别取实际网络相位；断开时不能用一个骨骼强迫两端同转。', '按 Java 红石状态接通/断开传动边；验证输入仍转但输出停止及再次接通后的网络恢复。'],
    gearshift: ['待对象级审核。', '核对两端轴与壳体，输出端旋转方向由传动符号决定。', '红石翻转时重算传动方向，不能只把动画倒播；核对过载和相邻多源。'],
    sequenced_gearshift: ['待对象级审核。', '恢复状态显示和各传动端，旋转/位移指示对应实际执行步骤。', '解析序列的转角、距离、速度与等待条件；断电/重载后从合法步骤恢复，不能整段重复。'],
    adjustable_chain_gearshift: ['定义已扫描；精确差异待审核。', '按 Java end/middle/start、轴及 powered 状态恢复壳体和连接，不能只显示轴模型。', '对照模拟信号到倍率的映射、链中传播和可输入端口；边界信号与多段链逐项验证。'],
    encased_chain_drive: ['定义已扫描；精确差异待审核。', '从 Java 链式传动端/中段模型构造连接壳体，朝向与链所在平面一致。', '核对相邻链箱连接条件、方向和切断后的网络拆分。'],
    belt_connector: ['Java 为传送带连接物品，不能按普通放置方块处理。', '物品展示与选择起点/终点的提示按 Java 分别核实。', '实现两次选择的合法轴、距离、坡度及取消；生存扣料和失败不扣料需单测。'],
    hand_crank: ['待对象级审核。', '恢复手柄偏心位置，手柄和轴作为同一转动总成。', '核对普通/潜行使用产生的方向、持续时间与玩家消耗；没有使用者时不能无限供能。'],
    flywheel: ['待对象级审核；不能凭名称认定具有储能。', '恢复轮辐、轮缘、轴及原版运动部件关系。', '以基准 Java 代码确认其实际动力角色，再决定状态模型；不得自行加入惯性电池功能。'],
    basin: ['待对象级审核。', '恢复盆壁、内部液面和输入物品展示，满液时不穿过盆沿。', '以盆为库存和配方匹配所有者，统一搅拌/压制消费；多设备争用时一次提交。'],
    millstone: ['待对象级审核。', '核对石体、顶部开口与工作部分，不能套粉碎轮外观。', '对照单机磨粉输入、处理时长、输出/堵塞和应力；粉碎配方不能自动当磨粉配方。'],
    encased_fan: ['待对象级审核。', '固定机壳与内部扇叶分骨骼；护罩透明/遮挡单独验证。', '正反转决定气流方向，核对距离、遮挡与气流经过介质后形成的加工类型。'],
    mechanical_crafter: ['待对象级审核。', '恢复槽口、指向和连接部件；投料/输送/完成动作对应工序状态。', '构建有向合成布局并核对空格盖板、输入合并、触发和失败返回，禁止只按邻近库存随意合成。'],
    mechanical_drill: ['待对象级审核。', '固定连接结构和钻头分层，转轴与朝向一致。', '分别对照静置破坏与移动结构执行；硬度、不可破坏方块、掉落及权限要有边界测试。'],
    mechanical_saw: ['待对象级审核。', '核对锯片、护罩和输入面；倾向/朝向保持原版比例。', '区分方块切割、树木处理、物品切割配方和移动执行分支，不用一个定时函数包办。'],
    fluid_tank: ['待对象级审核。', '依据多格边角/中段模型恢复外壳和连续液面，视窗开关与材质独立。', '统一多格结构主控、容量、合并/拆分及锅炉状态，拆分前后流体总量不丢不增。'],
    creative_fluid_tank: ['待对象级审核。', '核对创造水箱自身外壳与选择液体显示，不套普通水箱全部状态。', '先核实原版无限供给/消纳及配置权限规则，与普通有限库存分开实现。'],
    mechanical_bearing: ['待对象级审核。', '固定轴承座与组装体局部原点一致；接缝处无重复旋转头。', '核对旋转结构选取、供能和放置模式；旋转中拆解需按原版合法位置处理。'],
    rope_pulley: ['待对象级审核。', '还原卷筒、绳和磁铁/末端的相对位置，绳长取实际行程。', '对照下放结构扫描、行程限位、碰撞停止、上收和重载，不凭视觉绳长推断结构位置。'],
    mechanical_piston: ['待对象级审核。', '统一机身、延长杆和活塞头，按实际伸出长度显示，不独立生成游离活塞头。', '对照推移范围、杆长限制、连接结构、停止/回收和拆卸；粘性变体另验拉回规则。'],
    gantry_carriage: ['待对象级审核。', '小车与龙门轴/轨道的安装面共用局部坐标，运动总成保持一体。', '核对小车移动和传动模式切换、方向、端部及组装体更新。'],
    stock_ticker: ['待对象级审核。', '恢复可见终端和包裹/请求提示，文字大小及命中区对应布局。', '区分查看库存与发出请求，验证绑定网络、配方请求、权限和重复提交。'],
    packager: ['待对象级审核。', '恢复机壳、开口和打包/拆包动作；物品变化由真实库存驱动。', '核对打包内容、地址、请求合并、输出与退回；堵塞或重进不能重复生成包裹。'],
    track_signal: ['待对象级审核。', '恢复信号灯几何与各灯色，绑定方向显示对应实际区段。', '从轨道图分区及列车占用决定信号，而非距离近就红灯；站内外和冲突路径分测。'],
    track_station: ['待对象级审核。', '核对站牌/旗帜和绑定轨道位置，站名与方向提示可读。', '对照列车组装、站名绑定、到站判定及时刻表等待，不以靠近站牌替代停站条件。'],
    schedule: ['待对象级审核。', '保留原物品持握与可读配置反馈。', '逐种指令、条件、循环与恢复字段对照 Java；交给列车前校验，取消编辑不改原时刻表。'],
    goggles: ['待对象级审核。', '核对穿戴与物品模型，诊断覆盖层不能遮挡正常交互。', '各类机器提供准确转速/应力/流体等原版对应信息，来源是实际状态而非常量文案。'],
    filter: ['待对象级审核。', '保持物品模型并对齐槽位、白/黑名单与数量反馈。', '核对精确物品/组件匹配、嵌套规则及保存，过滤失败不得吞物。'],
    attribute_filter: ['待对象级审核。', '沿用自身物品视觉，显示属性组合而不是普通物品槽替代。', '逐项确认支持属性及 AND/OR/取反规则；不支持的条件应提示，不能默认为匹配。'],
    carriage_contraption: ['实体方案待源码和实机审核。', '实体承载真实车厢组装块、转向架与乘员，不使用固定预制车厢替代。', '关联列车图、车厢索引、座位和门户状态；客机显示只读服务器位置，恢复后不重建重复车厢。'],
    contraption: ['实体方案待源码和实机审核。', '从保存结构恢复每块局部模型、动态部件和材质。', '核实该实体类型的实际使用场景及控制者，再实现装配、碰撞、执行器和存档；不视为全种类通用结论。'],
    stationary_contraption: ['实体方案待源码和实机审核。', '由固定控制器维护运动结构局部原点和姿态。', '核对轴承等控制器绑定、断链、拆解与卸载；控制器消失时不得留下可交互旧结构。'],
    gantry_contraption: ['实体方案待源码和实机审核。', '组装体模型相对小车运动，避免结构方块和代理实体重复显示。', '核对龙门控制、附着、行程边界及重进后的宿主绑定。'],
    potato_projectile: ['实体方案待源码和实机审核。', '由实际弹药决定模型/纹理及飞行表现，不统一画成一种马铃薯。', '迁移弹药属性、运动、碰撞、命中效果及寿命；多人命中只结算一次。'],
    seat: ['实体方案待源码和实机审核。', '先核实 Java 座位实体是否仅承载乘员；座椅外观归方块/移动结构，不重复渲染。', '核对乘坐者、下车位置、宿主破坏和卸载清理；避免幽灵座位。'],
    package: ['实体方案待源码和实机审核。', '从包裹样式/尺寸和内容状态取外观，不用默认箱子覆盖稀有样式。', '核对拾取、搬运、抛掷、损坏与库存/地址持久化；物品与实体转换保存全部内容。']
});

export function shapeNote(name) {
    if (/_stairs$/.test(name)) return '形状专项：展开朝向、上/下半部、直/内角/外角及含水组合；邻块变化后重算连接。';
    if (/_slab$/.test(name)) return '形状专项：分别对照上半、下半、双层与含水；合并和破坏返回数量按 Java 验证。';
    if (/_wall$/.test(name)) return '形状专项：对照四边连接高度、中柱出现条件、顶部相邻块和含水，不能只做十字模型。';
    if (/_pane$|_bars$/.test(name)) return '形状专项：覆盖四边连接和孤立状态，侧边厚度/UV/透明排序分别对照。';
    if (/door$/.test(name)) return '门专项：门轴侧、开/关、上下半部、红石和双门/移动结构适用分支分别列状态；先核实该类型是否滑动门。';
    if (/valve_handle$/.test(name)) return '手轮专项：该 ID 的颜色/材质保留；核实 Java 手动转动语义与朝向，不能误当普通管道阀门。';
    if (/_seat$/.test(name)) return '座椅专项：本颜色独立保留；核对放置方向、坐下/退出位置、移动结构和多人占用。';
    if (/_toolbox$/.test(name)) return '工具箱专项：本颜色独立保留；逐槽核对绑定、补给范围、开启与拆除归还，不跨颜色共享库存。';
    if (/_sail$/.test(name)) return '风帆专项：本颜色独立保留；检查风帆连接、框架切换和风车有效面积，不给单块风帆独立动力。';
    if (/nixie_tube$/.test(name)) return '辉光管专项：本色发光和字形独立对照；检测数值来源、排列顺序、字符宽度和刷新，不把颜色当作另一套逻辑。';
    if (/table_cloth$/.test(name)) return '桌布专项：核对本色边缘厚度、摆放物品/商店显示及实际交互；不是只有换色贴图。';
    if (/postbox$/.test(name)) return '邮筒专项：核对本色模型、地址绑定、接收/发送、库存及拆卸恢复，颜色替换不得丢配置。';
    if (/pillar$/.test(name)) return '柱体专项：三轴的端面与侧纹理分别验证，转轴不能旋转错纹理面。';
    if (/crushed_raw_/.test(name)) return '兼容专项：核实此矿物在基准 Java 模组集合中的获取/用途；没有对应外部模组不意味着可任意补造配方。';
    if (/incomplete_|unprocessed_/.test(name)) return '中间物品专项：对照进度/剩余循环等元数据及有效后继配方，保存重进后不能变成普通材料。';
    return '';
}
