import { readFile } from "node:fs/promises";
import { inflateRawSync } from "node:zlib";
import { hashBytes } from "./parity-artifact-audit.mjs";

export function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
        crc ^= byte;
        for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function canonicalName(name) {
    while (name.startsWith("./")) name = name.slice(2);
    if (!name || name.startsWith("/") || /[\\:\x00]/.test(name)
        || name.split("/").some(p => p === ".." || p === ".")) throw new Error(`Unsafe ZIP path: ${name}`);
    return name;
}

// This deliberately bounded reader verifies standard ZIPs written by our pack
// tool without extracting anything onto the user's filesystem. Unsupported ZIP
// features fail closed instead of trusting ambiguous sizes or duplicate paths.
export function readZipEntries(bytes, { maxBytes = 256 * 1024 * 1024, maxEntries = 30000 } = {}) {
    if (!Buffer.isBuffer(bytes) || bytes.length > maxBytes || bytes.length < 22) throw new Error("Invalid/oversized ZIP");
    let end = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
        if (bytes.readUInt32LE(i) === 0x06054b50 && i + 22 + bytes.readUInt16LE(i + 20) === bytes.length) { end = i; break; }
    }
    if (end < 0) throw new Error("ZIP end record missing");
    const count = bytes.readUInt16LE(end + 10), length = bytes.readUInt32LE(end + 12), start = bytes.readUInt32LE(end + 16);
    if (bytes.readUInt16LE(end + 4) || bytes.readUInt16LE(end + 6) || bytes.readUInt16LE(end + 8) !== count
        || count === 0xffff || count > maxEntries || start + length !== end) throw new Error("Unsupported ZIP layout/ZIP64/multidisk");
    const result = new Map(), names = new Set();
    let offset = start, total = 0;
    for (let n = 0; n < count; n++) {
        if (offset + 46 > end || bytes.readUInt32LE(offset) !== 0x02014b50) throw new Error("Invalid ZIP central directory");
        const flags = bytes.readUInt16LE(offset + 8), method = bytes.readUInt16LE(offset + 10);
        const crc = bytes.readUInt32LE(offset + 16), compressed = bytes.readUInt32LE(offset + 20), size = bytes.readUInt32LE(offset + 24);
        const nameLength = bytes.readUInt16LE(offset + 28), extraLength = bytes.readUInt16LE(offset + 30), commentLength = bytes.readUInt16LE(offset + 32);
        const local = bytes.readUInt32LE(offset + 42);
        if (offset + 46 + nameLength + extraLength + commentLength > end || flags & 1 || ![0, 8].includes(method)
            || compressed === 0xffffffff || size === 0xffffffff || local === 0xffffffff || bytes.readUInt16LE(offset + 34)) throw new Error("Unsupported/corrupt ZIP entry");
        const name = canonicalName(bytes.subarray(offset + 46, offset + 46 + nameLength).toString("utf8"));
        const identity = name.replace(/\/$/, "").toLowerCase();
        if (names.has(identity)) throw new Error(`Duplicate ZIP path: ${name}`);
        names.add(identity);
        if (((bytes.readUInt32LE(offset + 38) >>> 16) & 0xf000) === 0xa000) throw new Error("ZIP symlink not permitted");
        offset += 46 + nameLength + extraLength + commentLength;
        total += size;
        if (total > maxBytes || local + 30 > start || bytes.readUInt32LE(local) !== 0x04034b50
            || bytes.readUInt16LE(local + 8) !== method || bytes.readUInt16LE(local + 6) !== flags) throw new Error("ZIP size/local header mismatch");
        const localNameLength = bytes.readUInt16LE(local + 26), localExtraLength = bytes.readUInt16LE(local + 28);
        const dataStart = local + 30 + localNameLength + localExtraLength;
        if (dataStart + compressed > start || canonicalName(bytes.subarray(local + 30, local + 30 + localNameLength).toString("utf8")) !== name) throw new Error("ZIP local path/bounds mismatch");
        const packed = bytes.subarray(dataStart, dataStart + compressed);
        const data = method === 0 ? packed : inflateRawSync(packed, { maxOutputLength: Math.max(1, size) });
        if (data.length !== size || crc32(data) !== crc) throw new Error(`ZIP checksum/size mismatch: ${name}`);
        if (!name.endsWith("/")) result.set(name, data);
    }
    if (offset !== end) throw new Error("ZIP directory length mismatch");
    return result;
}

export function compareInventory(expected, actual) {
    const problems = [], names = new Set();
    for (const entry of expected) {
        if (names.has(entry.path)) throw new Error(`Duplicate expected file: ${entry.path}`);
        names.add(entry.path);
        const bytes = actual.get(entry.path);
        if (!bytes) problems.push({ type: "missing", path: entry.path });
        else if (bytes.length !== entry.size || hashBytes(bytes) !== entry.sha256) problems.push({ type: "changed", path: entry.path });
    }
    for (const path of actual.keys()) if (!names.has(path)) problems.push({ type: "unexpected", path });
    return problems;
}

export async function verifyPackArchive({ archive, inventories }) {
    const bytes = await readFile(archive), outer = readZipEntries(bytes), problems = [], counts = {};
    const packages = { behavior_pack: "createbedrock-behavior.mcpack", resource_pack: "createbedrock-resource.mcpack" };
    for (const path of outer.keys()) if (!Object.values(packages).includes(path)) problems.push({ type: "unexpected_outer_file", path });
    for (const [pack, name] of Object.entries(packages)) {
        const content = outer.get(name);
        if (!content) { problems.push({ type: "missing_pack", path: name }); continue; }
        const files = readZipEntries(content);
        counts[pack] = files.size;
        problems.push(...compareInventory(inventories[pack], files).map(p => ({ ...p, pack })));
    }
    return { schemaVersion: 1, sha256: hashBytes(bytes), sizeBytes: bytes.length, counts, problems,
        scope: "Every archive file compared with the audited build. Not Java or in-game parity." };
}
