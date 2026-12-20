import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { normalizeBlockContent, normalizeItemContent } from "./block-menu-category-compatibility.mjs";

export const hashBytes = bytes => createHash("sha256").update(bytes).digest("hex");
const pointerPart = value => value.replaceAll("~", "~0").replaceAll("/", "~1");

export async function treeFiles(root, prefix = "") {
    const result = [];
    for (const entry of (await readdir(resolve(root, prefix), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
        const path = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isSymbolicLink()) throw new Error(`Audit refuses symbolic link: ${path}`);
        if (entry.isDirectory()) result.push(...await treeFiles(root, path));
        else if (entry.isFile()) result.push(path);
    }
    return result;
}

export function differences(before, after, path = "") {
    if (isDeepStrictEqual(before, after)) return [];
    if (Array.isArray(before) && Array.isArray(after) && path.endsWith("/permutations"))
        return Array.from({ length: Math.max(before.length, after.length) }, (_, i) => i)
            .flatMap(i => differences(before[i], after[i], `${path}/${i}`));
    // Keep arrays together: truncating an enum must show the original values.
    if (before && after && typeof before === "object" && typeof after === "object"
        && !Array.isArray(before) && !Array.isArray(after)) {
        return [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()
            .flatMap(key => differences(before[key], after[key], `${path}/${pointerPart(key)}`));
    }
    return [{ path, before: before === undefined ? { absent: true } : before,
        after: after === undefined ? { absent: true } : after }];
}

function classification(change) {
    if (change.path.includes("minecraft:geometry") || change.path.includes("/geometry")) return "geometry";
    if (change.path.includes("minecraft:transformation")) return "transformation";
    if (change.path.includes("/description/states/")) return "state_enum";
    if (/minecraft:(collision_box|selection_box)/.test(change.path)) return "bounds";
    if (/material_instances/.test(change.path)) return "material";
    return "other";
}

export function auditDefinition(document, kind) {
    const before = structuredClone(document), expected = structuredClone(document);
    const rootKey = `minecraft:${kind}`;
    if (kind === "block") normalizeBlockContent(expected);
    if (kind === "item") normalizeItemContent(expected);
    const allChanges = differences(before, expected);
    // Separate proven schema migrations from semantic edits. Do not globally
    // allow arbitrary material, geometry, state or bounds rewrites.
    const semanticBefore = structuredClone(before);
    const description = semanticBefore[rootKey]?.description;
    if (kind === "block" && description?.properties && !description.states) {
        description.states = description.properties;
        delete description.properties;
    }
    if (["block", "item"].includes(kind) && typeof description?.menu_category?.group === "string" && !description.menu_category.group.includes(":"))
        description.menu_category.group = `minecraft:${description.menu_category.group}`;
    const changes = differences(semanticBefore, expected).map(change => ({ ...change, category: classification(change) }));
    const id = document[rootKey]?.description?.identifier;
    if (typeof id !== "string") throw new Error(`Missing ${kind} identifier`);
    return { id, kind, expected, compatibilityChangeCount: allChanges.length, changes,
        signature: hashBytes(JSON.stringify({ id, kind, changes })) };
}

export function applyKnownDifferences(records, baseline) {
    if (baseline?.schemaVersion !== 1 || !Array.isArray(baseline.entries)) throw new Error("Invalid parity baseline");
    const known = new Map();
    for (const entry of baseline.entries) {
        if (!entry.key || !/^[a-f0-9]{64}$/.test(entry.signature ?? "") || entry.status !== "pending_remediation"
            || !entry.owner || !entry.reason || known.has(entry.key)) throw new Error("Invalid/duplicate parity baseline entry");
        known.set(entry.key, entry);
    }
    const active = new Set();
    for (const record of records) {
        if (!record.changes.length) { record.disposition = "no_semantic_conversion"; continue; }
        const key = `${record.kind}:${record.id}`;
        const entry = known.get(key);
        active.add(key);
        record.disposition = entry?.signature === record.signature ? "known_pending_remediation" : "unregistered_conversion";
        record.owner = entry?.owner ?? null;
    }
    return [...known.keys()].filter(key => !active.has(key)).sort();
}

export async function auditBuild({ bedrockRoot, buildRoot = resolve(bedrockRoot, "build"), baseline }) {
    const records = [], problems = [], inventories = {}, sourceInventories = {};
    for (const pack of ["behavior_pack", "resource_pack"]) {
        const sourceRoot = resolve(bedrockRoot, pack), builtRoot = resolve(buildRoot, pack);
        const sourceFiles = await treeFiles(sourceRoot), builtFiles = await treeFiles(builtRoot);
        const builtMap = new Map(await Promise.all(builtFiles.map(async path => [path, await readFile(resolve(builtRoot, path))])));
        const sourceMap = new Map(await Promise.all(sourceFiles.map(async path => [path, await readFile(resolve(sourceRoot, path))])));
        sourceInventories[pack] = sourceFiles.map(path => ({ path, sha256: hashBytes(sourceMap.get(path)), size: sourceMap.get(path).length }));
        inventories[pack] = builtFiles.map(path => ({ path, sha256: hashBytes(builtMap.get(path)), size: builtMap.get(path).length }));
        for (const path of sourceFiles) {
            const match = pack === "behavior_pack" && path.match(/^(blocks|items|entities)\/.+\.json$/);
            if (!match && path !== "manifest.json" && !(pack === "behavior_pack" && path.startsWith("scripts/"))) continue;
            const bytes = sourceMap.get(path);
            const actual = builtMap.get(path);
            if (match) {
                const kind = { blocks: "block", items: "item", entities: "entity" }[match[1]];
                const audited = auditDefinition(JSON.parse(bytes.toString("utf8")), kind);
                const { expected, ...record } = audited;
                record.path = `${pack}/${path}`;
                record.sourceSha256 = hashBytes(bytes);
                record.builtSha256 = actual ? hashBytes(actual) : null;
                record.unexpectedChanges = actual ? differences(expected, JSON.parse(actual.toString("utf8"))) : [{ path: "", missing: true }];
                if (record.unexpectedChanges.length) problems.push({ type: "unexpected_definition", path: record.path });
                records.push(record);
            } else if (path === "manifest.json" || (pack === "behavior_pack" && path.startsWith("scripts/"))) {
                if (!actual || !actual.equals(bytes)) problems.push({ type: "runtime_or_manifest_drift", path: `${pack}/${path}` });
            }
        }
        if (pack === "behavior_pack") {
            const sourceSet = new Set(sourceFiles);
            for (const path of builtFiles.filter(p => /^(blocks|items|entities|scripts)\//.test(p)))
                if (!sourceSet.has(path)) problems.push({ type: "untracked_runtime_or_definition", path: `${pack}/${path}` });
        }
    }
    records.sort((a, b) => a.path.localeCompare(b.path));
    const staleBaselineKeys = applyKnownDifferences(records, baseline);
    for (const key of staleBaselineKeys) problems.push({ type: "stale_conversion_baseline", path: key });
    for (const record of records.filter(r => r.disposition === "unregistered_conversion"))
        problems.push({ type: "unregistered_conversion", path: record.path, id: record.id });
    const identity = {};
    for (const pack of ["behavior_pack", "resource_pack"])
        identity[pack] = JSON.parse(await readFile(resolve(buildRoot, pack, "manifest.json"), "utf8")).header;
    if (!isDeepStrictEqual(identity.behavior_pack.version, identity.resource_pack.version))
        problems.push({ type: "pack_version_mismatch" });
    const categories = {};
    for (const record of records) for (const change of record.changes)
        categories[change.category] = (categories[change.category] ?? 0) + 1;
    return { schemaVersion: 1, scope: "BP definitions/runtime + manifests; all built-file hashes. Not Java or in-game parity.",
        identity, summary: { definitions: records.length, semanticConversions: records.filter(r => r.changes.length).length,
            knownPending: records.filter(r => r.disposition === "known_pending_remediation").length,
            unregistered: records.filter(r => r.disposition === "unregistered_conversion").length,
            problems: problems.length, categories }, staleBaselineKeys, problems, records, sourceInventories, inventories };
}

export function assertAudit(report, { strict = false } = {}) {
    if (report.problems.length || (strict && report.summary.semanticConversions))
        throw new Error(`Parity artifact gate: ${report.problems.length} problems; ${report.summary.semanticConversions} semantic conversions (${report.summary.knownPending} known, NOT parity-approved). See parity-artifact-audit.json.`);
}

export function auditMarkdown(report) {
    return `# 构建资源一致性检查\n\n此报告不代表 Java 还原或实机验收通过。\n\n定义：${report.summary.definitions}；语义转换对象：${report.summary.semanticConversions}；已登记待修：${report.summary.knownPending}；未登记：${report.summary.unregistered}；构建异常：${report.summary.problems}。\n\n## 待修转换\n\n| ID | 状态 | 类型 | 定义 |\n| --- | --- | --- | --- |\n` +
        report.records.filter(r => r.changes.length).map(r => `| ${r.id} | ${r.disposition} | ${[...new Set(r.changes.map(c => c.category))].join(', ')} | ${r.path} |`).join("\n") +
        `\n\n## 构建异常\n\n${report.problems.length ? report.problems.map(p => `- ${p.type}: ${p.path ?? ''}`).join("\n") : '无。已登记转换仍然是待修问题，不是等价例外。'}\n\n完整 before/after、指纹、文件哈希见同目录 JSON。RP 生成资源只有哈希追踪；其源到构建转换语义、Java 模型组合和视觉对照尚待后续实现。\n`;
}
