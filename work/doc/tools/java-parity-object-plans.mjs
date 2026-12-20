// Read-only documentation compiler: emits JSON to stdout, never writes files.
// Apply the returned document text through apply_patch. Do not edit generated
// object volumes alone; keep design changes in profiles or a manual review note.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, relative, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { createInterface } from 'node:readline';
import { profiles, family, specifics, shapeNote } from './java-parity-object-profiles.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const out = 'work/doc/java-parity-objects';
const read = p => readFileSync(resolve(root, p), 'utf8');
const json = p => JSON.parse(read(p));
const exists = p => existsSync(resolve(root, p));
const slash = p => p.replaceAll('\\', '/');
const unique = a => [...new Set(a)];
function files(dir) {
    if (!exists(dir)) return [];
    return readdirSync(resolve(root, dir), { withFileTypes: true }).flatMap(e =>
        e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`]).sort();
}
const link = p => `[${basename(p)}](${slash(relative(resolve(root, out), resolve(root, p)))})`;
const links = a => a.map(link).join('、');
const code = v => '`' + String(v).replaceAll('`', '') + '`';
const catalogPath = 'bedrock/data/java-registration-catalog.json';
const catalog = json(catalogPath).entries;
const ledger = new Map(json('bedrock/data/migration-ledger.json').registrationEntries.map(e => [e.sourceKey, e]));
const evidence = new Map(json('bedrock/data/p8-parity-evidence-ledger.json').records
    .filter(e => e.recordType === 'registration').map(e => [e.sourceKey, e.evidence]));
const lang = json('src/main/resources/assets/create/lang/zh_cn.json');
const bedLang = Object.fromEntries(read('bedrock/resource_pack/texts/zh_CN.lang').split(/\r?\n/)
    .filter(l => l && !l.startsWith('#') && l.includes('=')).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const definitions = [];
for (const [kind, dir] of [['block', 'blocks'], ['item', 'items'], ['entity', 'entities']]) {
    for (const path of files(`bedrock/behavior_pack/${dir}`).filter(p => p.endsWith('.json'))) {
        const raw = json(path), data = raw[`minecraft:${kind}`];
        if (!data?.description?.identifier) throw new Error(`No identifier: ${path}`);
        definitions.push({ kind, id: data.description.identifier, path, data });
    }
}
const defById = new Map();
for (const d of definitions) defById.set(d.id, [...(defById.get(d.id) ?? []), d]);
const scripts = files('bedrock/behavior_pack/scripts').filter(p => p.endsWith('.js'))
    .map(p => ({ path: p, text: read(p) }));
const runtimeById = new Map();
for (const s of scripts.filter(s => !/generated|catalog|guidance/.test(s.path))) {
    for (const id of unique([...s.text.matchAll(/['"]((?:createbedrock|minecraft):[a-z0-9_]+)['"]/g)].map(m => m[1]))) {
        runtimeById.set(id, [...(runtimeById.get(id) ?? []), s.path]);
    }
}
const javaClasses = new Map();
for (const p of files('src/main/java').filter(p => p.endsWith('.java'))) {
    const name = basename(p, '.java');
    javaClasses.set(name, [...(javaClasses.get(name) ?? []), p]);
}
const registrationFiles = ['AllBlocks', 'AllItems', 'AllBlockEntityTypes', 'AllEntityTypes', 'AllFluids']
    .map(n => `src/main/java/com/simibubi/create/${n}.java`);
const factories = new Map();
for (const p of registrationFiles) {
    for (const m of read(p).matchAll(/\.(block|item|blockEntity)\(\s*"([a-z0-9_]+)"\s*,\s*([A-Z]\w*)::new/g)) {
        const k = m[1] === 'blockEntity' ? 'block_entity' : m[1];
        factories.set(`${k}:create:${m[2]}`, javaClasses.get(m[3]) ?? []);
    }
}
const assetRoots = ['src/main/resources/assets/create', 'src/generated/resources/assets/create'];
const modelCache = new Map();
function modelPaths(ref) {
    const [ns, name] = ref.includes(':') ? ref.split(':') : ['minecraft', ref];
    if (ns !== 'create') return [];
    return assetRoots.map(r => `${r}/models/${name}.json`).filter(exists);
}
function modelTree(ref, seen = new Set()) {
    if (seen.has(ref)) return [];
    seen.add(ref);
    if (modelCache.has(ref)) return modelCache.get(ref);
    const paths = modelPaths(ref);
    const result = unique(paths.flatMap(p => {
        const doc = json(p);
        return [p, ...(doc.parent ? modelTree(doc.parent, seen) : [])];
    }));
    modelCache.set(ref, result);
    return result;
}
const recipes = new Map();
for (const p of files('src/generated/resources/data/create/recipe').filter(p => p.endsWith('.json'))) {
    const d = json(p);
    const outputs = [d.result, ...(Array.isArray(d.results) ? d.results : [])]
        .map(v => typeof v === 'string' ? v : v?.id ?? v?.item).filter(v => typeof v === 'string');
    for (const id of unique(outputs)) recipes.set(id, [...(recipes.get(id) ?? []), p]);
}
const mappedIds = new Set(catalog.flatMap(e => ledger.get(e.sourceKey)?.mapping?.targets ?? []));
const rows = catalog.map(e => ({ ...e, key: e.sourceKey, targets: ledger.get(e.sourceKey)?.mapping?.targets ?? [] }));
// Same-ID auxiliary kinds also matter: e.g. a visual entity does not become a
// Java block merely because its name happens to match a mapped block ID.
const explicitlyUsed = new Set();
for (const e of rows) {
    for (const id of e.targets) {
        const candidates = defById.get(id) ?? [];
        const preferred = candidates.filter(d => d.kind === (e.kind === 'block_entity' ? 'block' : e.kind));
        for (const d of preferred.length ? preferred : candidates) explicitlyUsed.add(d.path);
    }
}
for (const d of definitions.filter(d => !explicitlyUsed.has(d.path))) {
    rows.push({ key: `bedrock_${d.kind}:${d.id}`, sourceKey: `bedrock_${d.kind}:${d.id}`,
        javaIdentifier: null, kind: 'auxiliary', actualKind: d.kind, targets: [d.id], sources: [], definition: d });
}
const kindLabel = { block: '方块', item: '物品', fluid: '流体', block_entity: '方块状态组件', entity: '实体', auxiliary: 'Bedrock 补充定义' };
function anchor(e) { return 'object-' + e.key.replaceAll(':', '-').replaceAll('_', '-'); }
function title(e) {
    const name = (e.javaIdentifier ?? e.targets[0]).split(':')[1];
    const display = e.javaIdentifier ? lang[`${e.kind}.create.${name}`] ?? lang[`block.create.${name}`] ?? lang[`item.create.${name}`] : undefined;
    const fallback = bedLang[`tile.${e.targets[0]}.name`] ?? bedLang[`item.${e.targets[0]}.name`];
    return `${display ?? fallback ?? name}（${name} · ${kindLabel[e.kind]}）`;
}
function geometry(d) {
    const values = [d.components, ...(d.permutations ?? []).map(p => p.components)]
        .flatMap(c => [c?.['minecraft:geometry'], c?.['minecraft:item_visual']?.geometry])
        .filter(Boolean).map(v => typeof v === 'string' ? v : v.identifier).filter(Boolean);
    return unique(values);
}
function diff(a, b, path = '', acc = []) {
    if (JSON.stringify(a) === JSON.stringify(b)) return acc;
    if (a && b && typeof a === 'object' && typeof b === 'object') {
        for (const k of unique([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${path}/${k}`, acc);
    } else acc.push(path);
    return acc;
}
function facts(e) {
    const name = (e.javaIdentifier ?? e.targets[0]).split(':')[1];
    const defs = e.definition ? [e.definition] : unique(e.targets.flatMap(id => defById.get(id) ?? []));
    const states = e.kind === 'block' ? assetRoots.map(r => `${r}/blockstates/${name}.json`).filter(exists) : [];
    const refs = [];
    const stateSummary = [];
    function walk(v) {
        if (!v || typeof v !== 'object') return;
        if (typeof v.model === 'string') refs.push(v.model);
        for (const val of Object.values(v)) walk(val);
    }
    for (const p of states) {
        const d = json(p); walk(d);
        const variants = Object.keys(d.variants ?? {});
        const axes = {};
        for (const s of variants) for (const part of s.split(',')) {
            if (!part.includes('=')) continue;
            const [k, v] = part.split('=');
            (axes[k] ??= new Set()).add(v);
        }
        stateSummary.push(`${variants.length} 个 variants / ${(d.multipart ?? []).length} 个 multipart 条件项` +
            (Object.keys(axes).length ? `；${Object.entries(axes).map(([k, v]) => `${k}=${[...v].join('/')}`).join('，')}` : ''));
    }
    if (e.kind === 'block' || e.kind === 'item') refs.push(`create:item/${name}`);
    const models = unique(refs.flatMap(r => modelTree(r)));
    const classPaths = factories.get(e.sourceKey) ?? [];
    const javaSources = unique([...(e.sources ?? []), ...classPaths]);
    const literalRuntime = unique(e.targets.flatMap(id => runtimeById.get(id) ?? []));
    const ev = evidence.get(e.sourceKey);
    const evidenceRuntime = (ev?.bedrockRuntime ?? []).map(p => `bedrock/${p.split('#')[0]}`).filter(exists);
    const runtime = unique([...literalRuntime, ...evidenceRuntime]);
    const tests = unique((ev?.staticTests ?? []).map(p => `bedrock/${p.split('#')[0]}`).filter(exists));
    const snapshots = defs.map(d => {
        const built = d.path.replace('bedrock/behavior_pack/', 'bedrock/build/behavior_pack/');
        const geom = geometry(d.data);
        const description = d.data.description;
        const stateFields = unique([...Object.keys(description.states ?? description.properties ?? {}),
            ...Object.values(description.traits ?? {}).flatMap(t => t.enabled_states ?? [])]);
        const base = `${code(d.id)} / ${d.kind}：${link(d.path)}；几何引用 ${geom.length ? geom.map(code).join('、') : '未在此定义直接声明（不等于没有模型）'}；状态字段 ${stateFields.length ? stateFields.map(code).join('、') : '无显式字段'}；permutation ${(d.data.permutations ?? []).length}。`;
        if (!exists(built)) return base + ' 构建对应文件未找到，需重新核对候选产物。';
        const target = json(built)[`minecraft:${d.kind}`];
        const changed = diff(d.data, target);
        return base + ` 构建快照：${changed.length ? `${changed.length} 处字段值差异，例 ${changed.slice(0, 3).map(code).join('、')}；须判别合法兼容转换与有损变更` : '此定义与源文件逐字段相同（不代表模型/行为等价）'}。`;
    });
    return { name, defs, states, stateSummary, models, javaSources, classPaths, runtime, tests, snapshots,
        recipePaths: recipes.get(e.javaIdentifier) ?? [] };
}
const details = new Map(rows.map(e => [e.key, facts(e)]));
const groups = new Map();
for (const e of rows) {
    e.family = family(details.get(e.key).name, e.kind);
    const group = profiles[e.family][0];
    groups.set(group, [...(groups.get(group) ?? []), e]);
}
const pages = [];
for (const [group, entries] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
    for (let i = 0; i < entries.length; i += 24) {
        const part = Math.floor(i / 24) + 1;
        const path = `${out}/${group}-${String(part).padStart(2, '0')}.md`;
        const subset = entries.slice(i, i + 24);
        for (const e of subset) e.page = path;
        pages.push({ path, subset, group, part });
    }
}
function entryText(e) {
    const f = details.get(e.key), p = profiles[e.family];
    const spec = e.kind === 'auxiliary' || e.kind === 'block_entity' ? undefined : specifics[f.name];
    const sourceDescription = e.kind === 'auxiliary'
        ? '未被本次“注册种类优先”的映射解析覆盖；这是核对队列，不等于多余或应删除。'
        : `旧账映射关系 ${code(ledger.get(e.key)?.mapping?.relation ?? '未记录')}。旧账完成标签不作为本轮等价证据。`;
    const related = e.kind === 'block_entity' ? rows.filter(r => r.kind === 'block' && r.targets.some(t => e.targets.includes(t))) : [];
    const jvm = f.models.length ? `${links(f.models.slice(0, 5))}${f.models.length > 5 ? `；共 ${f.models.length} 个可解析模型/父模型文件，其余从 blockstate/parent 继续展开` : ''}`
        : '没有通过本次 blockstate/物品模型入口定位到模型；需追踪注册 datagen、动态渲染器或虚拟表示，不能直接判为缺失';
    const lines = [
        `<a id="${anchor(e)}"></a>`,
        `## ${title(e)}`, '',
        `- 编号：${code(e.key)}；阶段/优先级：${p[2]}；总账：${p[3]}。`,
        `- 核实程度：${spec?.[0] ?? '仅完成注册/定义和引用扫描；差异结论待对象级源码、渲染和实机审核。'} 外观、行为、Windows/Realm/PS 均未因本文生成而标记通过。`,
        `- 映射：${e.javaIdentifier ? code(e.javaIdentifier) : 'Java 宿主待确认'} → ${e.targets.length ? e.targets.map(code).join('、') : '旧账未给出目标，先补映射'}。${sourceDescription}`,
        `- Java 依据：${f.javaSources.length ? links(f.javaSources) : '不适用独立注册或尚未定位；从宿主生成入口回溯'}${f.classPaths.length ? '（工厂类由注册引用定位，完整行为尚需阅读）' : ''}。`,
        `- Java 模型入口：${jvm}。`,
        ...(f.states.length ? [`- Java 状态：${links(f.states)}；${f.stateSummary.join('；')}。multipart 条目数不是状态组合总数，实施时还需展开条件组合。`] : []),
        ...f.snapshots.map(s => `- 当前 Bedrock：${s}`),
        ...(!f.snapshots.length ? ['- 当前 Bedrock：映射目标没有本地 BP 定义；如为原版 ID/虚拟表示先确认实际适配路径，不能自动新增同名方块。'] : []),
        `- 行为定位线索：${f.runtime.length ? links(f.runtime.slice(0, 5)) + (f.runtime.length > 5 ? `（共 ${f.runtime.length} 个字面标识/旧账入口，实施时继续追调用链）` : '') : '未由标识字符串或旧账定位到直接运行时；可能经注册表/动态映射，需补调用链'}。链接或同名字符串不证明动作已接通。`,
        ...(f.recipePaths.length ? [`- 获取/产物依据：${links(f.recipePaths.slice(0, 2))}（共 ${f.recipePaths.length} 个扫描到的直接输出配方；不包含所有标签间接/外部配方）。`] : []),
        ...related.length ? [`- 宿主方案：${related.map(r => `[${details.get(r.key).name}](${basename(r.page)}#${anchor(r)})`).join('、')}；此组件不要另做一件可摆放物品。`] : [],
        '', '**拟定改造步骤**', '',
        `1. 对照本条 Java 入口与当前包定义，补齐完整模型、动态部件、状态和动作证据；相同部分保留，不为完成任务强行重写。`,
        `2. 外观：${spec?.[1] ?? p[4]}`,
        `3. 行为：${spec?.[2] ?? p[5]}`,
        `4. 落点：先修上列 BP/运行时实际拥有者；若定义由生成器产生，追到生成器修，不改 build 临时文件。${e.kind === 'block_entity' ? '存档字段版本化，宿主和显示只读同一权威状态。' : '逐条检查模型引用、材质槽和状态转换，建立源→构建→导入包的一致性检查。'}`,
        ...(shapeNote(f.name) ? [`5. ${shapeNote(f.name)}`] : []),
        '', '**验收与依赖**', '',
        `- 对象专项：${p[6]}`,
        `- 自动测试入口：${f.tests.length ? links(f.tests.slice(0, 3)) + ' 是已有候选入口，需补本条真实断言，不能只验证文件存在' : '尚未由旧账定位专项测试，新增本对象有效/无效/重载场景'}。`,
        '- 交付证据：修改前后同尺度对比、允许状态矩阵、行为输入/输出、包哈希与启动/运行日志；运动对象另附启停/正反转视频。',
        '- 依赖与边界：先通过总计划 A1；共享模型/状态组件需回归同族所有变体。平台限制先做能力探针，改变 Java 体验的替代方案需明确确认；旧放置对象必须可恢复与破坏。', ''
    ];
    return lines.join('\n');
}
const docs = pages.map(page => ({ path: page.path, content:
    `# ${profiles[page.subset[0].family][1]}：逐对象改造方案 ${page.part}\n\n日期：2026-09-14。返回 [总索引](README.md)。本册为拟定方案；扫描事实不等于完整源码审核或实机通过。所有条目都适用总索引的审查门槛。\n\n## 本册目录\n\n` +
    page.subset.map(e => `- [${title(e)}](#${anchor(e)})`).join('\n') + '\n\n' + page.subset.map(entryText).join('\n') }));
const counts = Object.fromEntries(unique(rows.map(e => e.kind)).map(k => [k, rows.filter(e => e.kind === k).length]));
const quick = ['block:create:creative_motor', 'item:create:wrench', 'block:create:shaft', 'block:create:cogwheel',
    'block:create:large_cogwheel', 'block:create:gearbox', 'item:create:vertical_gearbox', 'block:create:deployer',
    'block:create:water_wheel', 'block:create:crushing_wheel', 'block:create:crushing_wheel_controller'];
const readme = `# Create：逐对象改造方案总索引

日期：2026-09-14。依据 Create 6.0.11 / Minecraft Java 1.21.1 注册目录与当前 Bedrock 0.1.81 工作区扫描。

## 范围与阅读方式

本套文档为 Java 注册目录的 **${catalog.length} 条记录**逐条建立方案，另列 **${counts.auxiliary} 条 Bedrock 补充定义**。总计 ${rows.length} 条；分为 ${docs.length} 个分册。每条都有独立编号、来源、映射、当前定义快照、外观/行为改造步骤、验收和依赖，不用“同类略”跳过变体。

Java 分项：方块 ${counts.block}、物品 ${counts.item}、流体 ${counts.fluid}、方块状态组件 ${counts.block_entity}、实体 ${counts.entity}。方块状态组件是内部逻辑，不是 ${counts.block_entity} 件新物品。Bedrock 补充定义包括辅助实体及未被种类优先映射覆盖的定义，不能一律删除。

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

${quick.map(k => { const e = rows.find(r => r.key === k); return `- [${title(e)}](${basename(e.page)}#${anchor(e)})`; }).join('\n')}

## 全部分册

| 分册 | 条目数 | 编号范围 |
| --- | --- | --- |
${pages.map(p => `| [${profiles[p.subset[0].family][1]} ${p.part}](${basename(p.path)}) | ${p.subset.length} | ${code(p.subset[0].key)} 至 ${code(p.subset.at(-1).key)} |`).join('\n')}

## 如何逐批实施

1. 先做 A1 可信对照和构建差异门禁；再做轴/大小齿轮，随后两类齿轮箱。
2. 每批选 1–3 个紧密相关物体，完整阅读 Java 实现并用实际画面对照后，把初步方案细化为字段/函数/骨骼级设计。
3. 同族复用不等于省略变体：共享生成器修改后对每个受影响 ID 执行状态、材质、配方和掉落回归。
4. 自动测试及本地渲染通过后再生成候选包；实机证据与结果单独记录，未通过不能写“完成”。
5. 若需要牺牲比例、外观、输入方式或玩法，先给出能力验证和取舍，不能静默降级成方块或简化产能。

## 文档维护与覆盖校验

分册由 [只读文档编译器](../tools/java-parity-object-plans.mjs) 和 [对象设计配置](../tools/java-parity-object-profiles.mjs)生成文本，通过补丁写入；编译器本身不写文件，也不修改模组。后续人工深度审核结果应另写 review 文档链接，不被重新扫描覆盖。

在仓库根运行：

\`\`\`powershell
node work/doc/tools/java-parity-object-plans.mjs --validate
\`\`\`

检查全部注册编号覆盖、重复、文档正文与扫描结果一致及文件链接。验证文档通过不是验证游戏通过。注册目录 SHA-256：${createHash('sha256').update(read(catalogPath)).digest('hex')}。
`;
docs.unshift({ path: `${out}/README.md`, content: readme });
if (new Set(rows.map(e => e.key)).size !== rows.length) throw new Error('Duplicate object keys');
if (process.argv[2] === '--session') {
    console.log(JSON.stringify({ counts, total: rows.length, documents: docs.map((d, i) => ({ index: i, path: d.path, chars: d.content.length })) }));
    const input = createInterface({ input: process.stdin });
    for await (const line of input) {
        if (line.trim() === 'quit') break;
        const i = Number(line.trim());
        console.log(JSON.stringify(docs[i] ?? { error: 'Invalid document index' }));
    }
    input.close();
} else if (process.argv[2] === '--validate') {
    const errors = [];
    for (const d of docs) {
        if (!exists(d.path) || read(d.path) !== d.content) errors.push(`Missing/stale document: ${d.path}`);
        for (const m of d.content.matchAll(/\]\(([^)]+)\)/g)) {
            const [file, fragment] = m[1].split('#');
            const target = file ? slash(relative(root, resolve(root, dirname(d.path), file))) : d.path;
            if (!exists(target)) { errors.push(`Broken file link: ${d.path} -> ${m[1]}`); continue; }
            if (fragment?.startsWith('object-') && !read(target).includes(`<a id="${fragment}"></a>`)) errors.push(`Broken object anchor: ${m[1]}`);
        }
        if (/ +\n/.test(d.content)) errors.push(`Trailing spaces: ${d.path}`);
    }
    console.log(JSON.stringify({ javaRecords: catalog.length, counts, total: rows.length, documents: docs.length, errors }));
    if (errors.length) process.exitCode = 1;
} else if (process.argv[2] === '--manifest') {
    console.log(JSON.stringify({ counts, total: rows.length, documents: docs.map((d, i) => ({ index: i, path: d.path, chars: d.content.length })) }));
} else {
    const index = Number(process.argv[2]);
    if (!Number.isInteger(index) || !docs[index]) throw new Error('Expected document index, --manifest or --validate');
    console.log(JSON.stringify(docs[index]));
}
