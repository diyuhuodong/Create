import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditDefinition, applyKnownDifferences, auditBuild, assertAudit, hashBytes } from "../tools/parity-artifact-audit.mjs";
import { normalizeBlockContent } from "../tools/block-menu-category-compatibility.mjs";

const block = (id = "test", extra = {}) => ({ "minecraft:block": {
    description: { identifier: `createbedrock:${id}`, menu_category: { group: "itemGroup.name.misc" }, ...extra }, components: {} } });
const known = record => ({ schemaVersion: 1, entries: [{ key: `${record.kind}:${record.id}`, signature: record.signature,
    status: "pending_remediation", reason: "Existing conversion requires review", owner: "JP-007" }] });

test("audit distinguishes schema renames from semantic state changes, without mutation", () => {
    const input = block("test", { properties: { "createbedrock:state": [0, 1] } });
    const original = structuredClone(input), result = auditDefinition(input, "block");
    assert.deepEqual(input, original);
    assert.equal(result.changes.length, 0);
    assert.ok(result.compatibilityChangeCount > 0);
});

test("entity properties are not mistaken for legacy block properties", () => {
    const input = { "minecraft:entity": { description: { identifier: "createbedrock:visual", properties: { "createbedrock:rpm": { type: "float", range: [-256, 256] } } } } };
    assert.deepEqual(auditDefinition(input, "entity").changes, []);
});

test("audit retains every discarded state value", () => {
    const result = auditDefinition(block("whistle", { properties: { pitch: Array.from({ length: 25 }, (_, i) => i) } }), "block");
    assert.equal(result.changes[0].category, "state_enum");
    assert.equal(result.changes[0].before.length, 25);
    assert.equal(result.changes[0].after.length, 16);
});

test("door transformation deletion is visible inside permutations", () => {
    const input = block("train_door");
    input["minecraft:block"].permutations = [{ condition: "true", components: { "minecraft:transformation": { translation: [8, 0, 0] } } }];
    const result = auditDefinition(input, "block");
    assert.equal(result.changes[0].category, "transformation");
    assert.deepEqual(result.changes[0].before, { translation: [8, 0, 0] });
    assert.deepEqual(result.changes[0].after, { absent: true });
});

test("geometry fallback and material and bounds rewrites are not schema-only changes", () => {
    const input = block("deployer");
    input["minecraft:block"].components = {
        "minecraft:geometry": "geometry.createbedrock.deployer",
        "minecraft:item_visual": { geometry: { identifier: "geometry.createbedrock.deployer" } },
        "minecraft:collision_box": { origin: [0, -1, 0], size: [1, 30, 1] },
        "minecraft:material_instances": { "*": { render_method: "opaque" }, glass: { render_method: "blend" } }
    };
    const result = auditDefinition(input, "block");
    for (const type of ["geometry", "material", "bounds"]) assert.ok(result.changes.some(c => c.category === type));
});

test("baseline pins exact differences and cannot approve a changed conversion", () => {
    const input = block("test", { states: { state: [0] } });
    const result = auditDefinition(input, "block"), baseline = known(result);
    applyKnownDifferences([result], baseline);
    assert.equal(result.disposition, "known_pending_remediation");
    input["minecraft:block"].description.states.state = [7];
    const changed = auditDefinition(input, "block");
    applyKnownDifferences([changed], baseline);
    assert.equal(changed.disposition, "unregistered_conversion");
    assert.equal(applyKnownDifferences([], baseline).length, 1);
    assert.throws(() => applyKnownDifferences([], { schemaVersion: 1, entries: [...baseline.entries, ...baseline.entries] }), /duplicate/);
});

test("strict gate refuses known differences; normal gate still refuses drift", () => {
    const report = { problems: [], summary: { semanticConversions: 1, knownPending: 1 } };
    assert.doesNotThrow(() => assertAudit(report));
    assert.throws(() => assertAudit(report, { strict: true }), /NOT parity-approved/);
    assert.throws(() => assertAudit({ ...report, problems: [{ type: "drift" }] }), /1 problems/);
});

test("real tree audit catches stale script, changed and missing definitions, and extra runtime", async t => {
    const root = await mkdtemp(join(tmpdir(), "create-parity-audit-"));
    t.after(() => rm(root, { recursive: true, force: true }));
    async function put(path, text) { const target = join(root, path); await mkdir(join(target, ".."), { recursive: true }); await writeFile(target, text); }
    for (const pack of ["behavior_pack", "resource_pack"]) for (const prefix of ["", "build/"])
        await put(`${prefix}${pack}/manifest.json`, JSON.stringify({ header: { version: [0, 1, 81] } }));
    const input = block(), expected = structuredClone(input); normalizeBlockContent(expected);
    await put("behavior_pack/blocks/test.json", JSON.stringify(input));
    await put("build/behavior_pack/blocks/test.json", JSON.stringify(expected));
    await put("behavior_pack/scripts/main.js", "export const value = 1;\n");
    await put("build/behavior_pack/scripts/main.js", "export const value = 1;\n");
    const options = { bedrockRoot: root, baseline: { schemaVersion: 1, entries: [] } };
    let report = await auditBuild(options);
    assert.equal(report.summary.definitions, 1); assert.deepEqual(report.problems, []);
    assert.equal(report.inventories.behavior_pack.find(x => x.path === "scripts/main.js").sha256, hashBytes("export const value = 1;\n"));
    expected["minecraft:block"].components["minecraft:geometry"] = "minecraft:geometry.full_block";
    await put("build/behavior_pack/blocks/test.json", JSON.stringify(expected));
    await put("build/behavior_pack/scripts/main.js", "old");
    await put("build/behavior_pack/scripts/stale.js", "old");
    report = await auditBuild(options);
    assert.ok(report.problems.some(p => p.type === "unexpected_definition"));
    assert.ok(report.problems.some(p => p.type === "runtime_or_manifest_drift"));
    assert.ok(report.problems.some(p => p.type === "untracked_runtime_or_definition"));
    await rm(join(root, "build/behavior_pack/blocks/test.json"));
    report = await auditBuild(options);
    assert.ok(report.records[0].unexpectedChanges[0].missing);
});
