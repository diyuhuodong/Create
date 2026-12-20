// Read-only SSTable/WAL inspection: never opens LevelDB or changes the save.
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { inflateRawSync, inflateSync } from "node:zlib";
import { KineticWorld } from "../behavior_pack/scripts/kinetics/kinetic-world.js";
import { kineticVisualForBlock } from "../behavior_pack/scripts/kinetics/kinetic-visual-contract.js";

function vint(b, cursor) {
	let n = 0, shift = 0, v;
	do { v = b[cursor.i++]; n += (v & 127) * 2 ** shift; shift += 7; } while (v & 128);
	return n;
}
function entries(b) {
	const end = b.length - 4 - b.readUInt32LE(b.length - 4) * 4, result = [];
	let previous = Buffer.alloc(0), c = { i: 0 };
	while (c.i < end) {
		const shared = vint(b, c), suffix = vint(b, c), length = vint(b, c);
		const key = Buffer.concat([previous.subarray(0, shared), b.subarray(c.i, c.i + suffix)]);
		c.i += suffix;
		result.push({ key, value: b.subarray(c.i, c.i + length) }); c.i += length; previous = key;
	}
	return result;
}
function block(file, handle, cursor = { i: 0 }) {
	const offset = vint(handle, cursor), size = vint(handle, cursor), data = file.subarray(offset, offset + size);
	const type = file[offset + size];
	if (type === 0) return data;
	if (type === 2) return inflateSync(data);
	if (type === 4) return inflateRawSync(data);
	throw new Error(`Unsupported SSTable compression ${type}`);
}
function nbt(b) {
	let i = 0;
	const string = () => { const n = b.readUInt16LE(i); i += 2; const s = b.toString("utf8", i, i + n); i += n; return s; };
	function payload(type) {
		if (type === 1) return b.readInt8(i++);
		if (type === 2) { const n = b.readInt16LE(i); i += 2; return n; }
		if (type === 3) { const n = b.readInt32LE(i); i += 4; return n; }
		if (type === 4) { const n = b.readBigInt64LE(i).toString(); i += 8; return n; }
		if (type === 5) { const n = b.readFloatLE(i); i += 4; return n; }
		if (type === 6) { const n = b.readDoubleLE(i); i += 8; return n; }
		if (type === 8) return string();
		if (type === 10) { const o = {}; for (let t; (t = b[i++]) !== 0;) { const name = string(); o[name] = payload(t); } return o; }
		if (type === 9) { const t = b[i++], n = b.readInt32LE(i); i += 4; return Array.from({ length: n }, () => payload(t)); }
		if ([7, 11, 12].includes(type)) { const n = b.readInt32LE(i); i += 4; i += n * ({7:1,11:4,12:8}[type]); return `[array ${n}]`; }
		throw new Error(`NBT type ${type}`);
	}
	const type = b[i++]; string(); return payload(type);
}
const directory = process.argv[2];
if (!directory) throw new Error("Pass the test world's db directory");
const records = new Map();
for (const name of await readdir(directory)) {
	if (!name.endsWith(".ldb")) continue;
	const file = await readFile(join(directory, name)), footer = file.subarray(file.length - 48), c = { i: 0 };
	vint(footer, c); vint(footer, c);
	for (const index of entries(block(file, footer, c))) for (const record of entries(block(file, index.value))) {
		const id = record.key.subarray(0, -8), tag = record.key.readBigUInt64LE(record.key.length - 8), key = id.toString("hex");
		if (!records.has(key) || records.get(key).tag < tag) records.set(key, { id, tag, value: record.value });
	}
}
// Newly saved blocks can still be in the write-ahead log, not an SSTable.
// Ignore incomplete trailing records when inspecting a running world's files.
for (const name of await readdir(directory)) {
	if (!/^\d+\.log$/.test(name)) continue;
	const file = await readFile(join(directory, name));
	let fragments = [];
	for (let offset = 0; offset + 7 <= file.length;) {
		const remaining = 32768 - offset % 32768;
		if (remaining < 7) { offset += remaining; continue; }
		const length = file.readUInt16LE(offset + 4), type = file[offset + 6];
		if (!length && !type) { offset += remaining; fragments = []; continue; }
		if (length + 7 > remaining || offset + 7 + length > file.length) break;
		const fragment = file.subarray(offset + 7, offset + 7 + length);
		offset += 7 + length;
		if (type === 1 || type === 2) fragments = [fragment];
		else if ((type === 3 || type === 4) && fragments.length) fragments.push(fragment);
		else { fragments = []; continue; }
		if (type !== 1 && type !== 4) continue;
		const batch = Buffer.concat(fragments); fragments = [];
		if (batch.length < 12) continue;
		const sequence = batch.readBigUInt64LE(0), count = batch.readUInt32LE(8), cursor = { i: 12 };
		for (let index = 0; index < count; index++) {
			const operation = batch[cursor.i++];
			if (operation !== 0 && operation !== 1) throw new Error(`Unsupported WAL operation ${operation}`);
			const keyLength = vint(batch, cursor), id = batch.subarray(cursor.i, cursor.i + keyLength);
			cursor.i += keyLength;
			const valueLength = operation ? vint(batch, cursor) : 0, value = batch.subarray(cursor.i, cursor.i + valueLength);
			cursor.i += valueLength;
			if (cursor.i > batch.length) throw new Error("Truncated WAL batch");
			const tag = ((sequence + BigInt(index)) << 8n) | BigInt(operation), key = id.toString("hex");
			if (!records.has(key) || records.get(key).tag < tag) records.set(key, { id, tag, value });
		}
	}
}
for (const { id, tag, value } of records.values()) {
	if ((tag & 255n) === 0n || !value.includes(Buffer.from("createbedrock"))) continue;
	const key = id.toString("utf8");
	if (!key.startsWith("actorprefix") && !key.toLowerCase().includes("dynamic")) continue;
	try {
		const data = nbt(value);
		if (key.startsWith("actorprefix") && !String(data.identifier).startsWith("createbedrock:")) continue;
		if (key.startsWith("actorprefix")) {
			console.log(JSON.stringify({ key: "actor", type: data.identifier, position: data.Pos, properties: data.properties }));
			continue;
		}
		for (const properties of Object.values(data)) {
			const root = properties["createbedrock:kinetic_state_v2_root"];
			if (!root) continue;
			const generation = JSON.parse(root).activeGeneration;
			const nodes = Object.entries(properties)
				.filter(([name]) => name.startsWith(`createbedrock:kinetic_state_v2_g${generation}_s`))
				.flatMap(([, shard]) => JSON.parse(shard).records).filter(record => record.kind === "node");
			const simulation = new KineticWorld();
			for (const node of nodes) {
				simulation.trackPlacedBlock({ typeId: node.typeId, dimension: { id: node.dimensionId }, location: node.location,
					permutation: { getAllStates: () => ({ "createbedrock:axis": node.axis,
						...(node.facing === undefined ? {} : { "minecraft:facing_direction": node.facing }) }) } });
				if (node.generatedSpeed !== undefined)
					simulation.setGeneratedSpeed(node.dimensionId, node.location, node.generatedSpeed);
			}
			simulation.tick();
			console.log(JSON.stringify({ key: "saved-kinetic-nodes", generation, nodes: nodes.map(node => ({ ...node,
				simulatedRpm: simulation.speedAt(node.dimensionId, node.location), hasVisual: Boolean(kineticVisualForBlock(node.typeId)) })) }));
		}
	} catch (error) { console.log(JSON.stringify({ key: id.toString("hex"), error: error.message })); }
}
