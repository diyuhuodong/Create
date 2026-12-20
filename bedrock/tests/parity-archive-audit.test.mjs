import assert from "node:assert/strict";
import test from "node:test";
import { deflateRawSync } from "node:zlib";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readZipEntries, compareInventory, verifyPackArchive, crc32 } from "../tools/parity-archive-audit.mjs";
import { hashBytes } from "../tools/parity-artifact-audit.mjs";

function zip(entries, method = 0) {
    const locals = [], centrals = [];
    let offset = 0;
    for (const [name, input] of entries) {
        const data = Buffer.from(input), filename = Buffer.from(name);
        const compressed = method === 8 ? deflateRawSync(data) : data;
        const header = Buffer.alloc(30), central = Buffer.alloc(46);
        header.writeUInt32LE(0x04034b50); header.writeUInt16LE(20, 4); header.writeUInt16LE(method, 8);
        header.writeUInt32LE(crc32(data), 14); header.writeUInt32LE(compressed.length, 18);
        header.writeUInt32LE(data.length, 22); header.writeUInt16LE(filename.length, 26);
        central.writeUInt32LE(0x02014b50); central.writeUInt16LE(20, 6); central.writeUInt16LE(method, 10);
        central.writeUInt32LE(crc32(data), 16); central.writeUInt32LE(compressed.length, 20);
        central.writeUInt32LE(data.length, 24); central.writeUInt16LE(filename.length, 28); central.writeUInt32LE(offset, 42);
        locals.push(header, filename, compressed); centrals.push(central, filename);
        offset += header.length + filename.length + compressed.length;
    }
    const directory = Buffer.concat(centrals), end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
    end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
    return Buffer.concat([...locals, directory, end]);
}

test("ZIP verifier reads stored/deflated data and checks the standard CRC", () => {
    assert.equal(crc32(Buffer.from("123456789")), 0xcbf43926);
    for (const method of [0, 8]) assert.equal(readZipEntries(zip([["./dir/test.txt", "hello"]], method)).get("dir/test.txt").toString(), "hello");
});

test("ZIP verifier rejects duplicate/case-colliding and unsafe paths", () => {
    for (const name of ["../bad", "a/../bad", "/absolute", "C:/bad", "a\\bad"])
        assert.throws(() => readZipEntries(zip([[name, "x"]])), /Unsafe/);
    assert.throws(() => readZipEntries(zip([["a", "1"], ["./a", "2"]])), /Duplicate/);
    assert.throws(() => readZipEntries(zip([["A", "1"], ["a", "2"]])), /Duplicate/);
});

test("ZIP verifier rejects truncated, corrupted, unsupported and oversized archives", () => {
    assert.throws(() => readZipEntries(Buffer.from("not a zip")), /ZIP/);
    const data = zip([["a", "12345"]]);
    const corrupt = Buffer.from(data); corrupt[31] ^= 1;
    assert.throws(() => readZipEntries(corrupt), /checksum/);
    const localName = Buffer.from(data); localName[30] = 98;
    assert.throws(() => readZipEntries(localName), /path/);
    assert.throws(() => readZipEntries(data, { maxBytes: 10 }), /oversized/);
    assert.throws(() => readZipEntries(data, { maxEntries: 0 }), /layout/);
    const encrypted = Buffer.from(data); encrypted.writeUInt16LE(1, 6); encrypted.writeUInt16LE(1, 30 + 1 + 5 + 8);
    assert.throws(() => readZipEntries(encrypted), /Unsupported/);
    const bomb = zip([["a", "12345"]], 8), directory = bomb.readUInt32LE(bomb.length - 6);
    bomb.writeUInt32LE(0xffffff00, directory + 24);
    assert.throws(() => readZipEntries(bomb), /size/);
});

test("inventory comparison detects omissions, substitutions and extra files", () => {
    const expected = [{ path: "a", sha256: hashBytes("original"), size: 8 }];
    assert.deepEqual(compareInventory(expected, new Map([["a", Buffer.from("original")]])), []);
    assert.deepEqual(compareInventory(expected, new Map()).map(p => p.type), ["missing"]);
    assert.deepEqual(compareInventory(expected, new Map([["a", Buffer.from("modified")], ["b", Buffer.from("x")]])).map(p => p.type), ["changed", "unexpected"]);
});

test("nested mcaddon validates both complete pack inventories without extracting", async t => {
    const dir = await mkdtemp(join(tmpdir(), "create-parity-zip-"));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const archive = join(dir, "test.mcaddon");
    const inner = zip([["manifest.json", "{}"], ["empty/", ""]], 8);
    await writeFile(archive, zip([["createbedrock-behavior.mcpack", inner], ["createbedrock-resource.mcpack", inner]], 8));
    const inventory = [{ path: "manifest.json", sha256: hashBytes("{}"), size: 2 }];
    let result = await verifyPackArchive({ archive, inventories: { behavior_pack: inventory, resource_pack: inventory } });
    assert.deepEqual(result.problems, []);
    assert.deepEqual(result.counts, { behavior_pack: 1, resource_pack: 1 });
    await writeFile(archive, zip([["createbedrock-behavior.mcpack", inner]]));
    result = await verifyPackArchive({ archive, inventories: { behavior_pack: inventory, resource_pack: inventory } });
    assert.ok(result.problems.some(p => p.type === "missing_pack"));
});
