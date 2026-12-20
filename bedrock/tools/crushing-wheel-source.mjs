// Convert the actual Create OBJ surfaces, not an independently drawn wheel.
// Bedrock supports rectangular faces. The front/back insert and plate caps
// are baked onto two continuous alpha-cutout faces; the remaining outward
// surfaces retain source coordinates and UVs. No internal faces are emitted.
const EPSILON = 0.0001;
export const CRUSHING_WHEEL_CAP_EXTENT = 18;
const SURFACE_THICKNESS = .01;
const round = n => Math.round(n * 1e6) / 1e6;
const faceUv = (material, uv, uvSize) => ({ material_instance: material, uv: uv.map(round), uv_size: uvSize.map(round) });

export function parseCrushingWheelObj(source) {
	const positions = [], textures = [], faces = [];
	let material;
	for (const line of source.split(/\r?\n/)) {
		const [kind, ...values] = line.trim().split(/\s+/);
		if (kind === "v") positions.push(values.map((n, i) => (Number(n) - (i === 1 ? 0 : .5)) * 16));
		if (kind === "vt") textures.push([Number(values[0]) * 16, (1 - Number(values[1])) * 16]); // block.json: flip_v=true
		if (kind === "usemtl") material = values[0].replace(/^m_/, "");
		if (kind !== "f") continue;
		const points = values.map(value => {
			const [p, t] = value.split("/").map(Number);
			if (!positions[p - 1] || !textures[t - 1]) throw new TypeError("Crushing Wheel OBJ requires valid vertex and UV indices");
			return { p: positions[p - 1], uv: textures[t - 1] };
		});
		faces.push({ material, points });
	}
	if (!faces.some(face => face.material === "crushing_wheel_insert") || !faces.some(face => face.material === "crushing_wheel_plates"))
		throw new TypeError("Crushing Wheel OBJ is missing source insert or plate surfaces");
	return faces;
}

function horizontalRectangle({ material, points }) {
	// Choose the source U edge, so the face UV remains rectangular after yaw.
	const a = points[0];
	const b = points.find(b => Math.abs(b.uv[1] - a.uv[1]) < EPSILON && Math.abs(b.uv[0] - a.uv[0]) > EPSILON);
	if (!b) throw new TypeError(`No rectangular U edge in ${material}`);
	const dx = b.p[0] - a.p[0], dz = b.p[2] - a.p[2];
	const yaw = Math.atan2(-dz, dx), cos = Math.cos(yaw), sin = Math.sin(yaw);
	const local = points.map(({ p, uv }) => ({ p: [cos * p[0] - sin * p[2], sin * p[0] + cos * p[2]], uv }));
	const xs = local.map(p => p.p[0]), zs = local.map(p => p.p[1]);
	const x = Math.min(...xs), z = Math.min(...zs), width = Math.max(...xs) - x, depth = Math.max(...zs) - z;
	const at = (x, z) => local.reduce((best, p) => Math.hypot(p.p[0] - x, p.p[1] - z) < Math.hypot(best.p[0] - x, best.p[1] - z) ? p : best).uv;
	const up = points[0].p[1] > 8;
	// Bedrock down starts at min X/min Z (not max X/max Z).
	const start = at(x, up ? z + depth : z);
	const end = at(x + width, up ? z : z + depth);
	return {
		origin: [x, points[0].p[1] - (up ? SURFACE_THICKNESS : 0), z].map(round), size: [width, SURFACE_THICKNESS, depth].map(round),
		pivot: [0, 8, 0], rotation: [0, round(yaw * 180 / Math.PI), 0],
		uv: { [up ? "up" : "down"]: faceUv(material, start, end.map((v, i) => v - start[i])) }
	};
}

function verticalRectangle({ material, points }) {
	const ys = points.map(p => p.p[1]), low = Math.min(...ys), high = Math.max(...ys);
	const top = points.filter(p => Math.abs(p.p[1] - high) < EPSILON);
	if (top.length !== 2) throw new TypeError(`Non-rectangular vertical face in ${material}`);
	const [a, b] = top;
	const bottom = points.find(p => Math.abs(p.p[1] - low) < EPSILON && Math.hypot(p.p[0] - b.p[0], p.p[2] - b.p[2]) < EPSILON);
	const dx = b.p[0] - a.p[0], dz = b.p[2] - a.p[2];
	const e = points[1].p.map((v, i) => v - points[0].p[i]);
	const f = points[2].p.map((v, i) => v - points[0].p[i]);
	const normal = [e[1] * f[2] - e[2] * f[1], 0, e[0] * f[1] - e[1] * f[0]];
	const north = normal[0] * dz - normal[2] * dx > 0;
	const mid = [(a.p[0] + b.p[0]) / 2, low, (a.p[2] + b.p[2]) / 2];
	const width = Math.hypot(dx, dz);
	// Keep only the original outward-facing surface. Give the carrier a real
	// thickness inward, so RenderDragon never receives two coincident faces.
	const shift = north ? 0 : -SURFACE_THICKNESS;
	return {
		origin: [mid[0] - width / 2, low, mid[2] + shift].map(round), size: [width, high - low, SURFACE_THICKNESS].map(round),
		pivot: mid.map(round), rotation: [0, round(Math.atan2(-dz, dx) * 180 / Math.PI), 0],
		uv: north
			? { north: faceUv(material, a.uv, [b.uv[0] - a.uv[0], bottom.uv[1] - a.uv[1]]) }
			: { south: faceUv(material, b.uv, [a.uv[0] - b.uv[0], bottom.uv[1] - b.uv[1]]) }
	};
}

export function sourceCrushingWheelCubes(source, scale = 1) {
	const faces = parseCrushingWheelObj(source), cubes = [];
	for (const face of faces) {
		const ys = face.points.map(p => p.p[1]);
		const height = Math.max(...ys) - Math.min(...ys), horizontal = height < EPSILON;
		// Insert + plate caps share ONE alpha-cutout face per side. This removes
		// coplanar strip/plate overlap and the source's 0.016px offset ribbons.
		if (face.material === "crushing_wheel_insert") continue;
		if (face.material === "crushing_wheel_plates" && (horizontal || height < .02)) continue;
		cubes.push(horizontal ? horizontalRectangle(face) : verticalRectangle(face));
	}
	const e = CRUSHING_WHEEL_CAP_EXTENT;
	cubes.push({ origin: [-e, 1.92, -e], size: [2 * e, 12.16, 2 * e], uv: {
		up: faceUv("crushing_wheel_insert", [0, 0], [16, 8]),
		down: faceUv("crushing_wheel_insert", [0, 16], [16, -8])
	} });
	return cubes.map(cube => ({ ...cube,
		origin: cube.origin.map((v, i) => round(i === 1 ? v : v * scale)),
		size: cube.size.map((v, i) => round(i === 1 ? v : v * scale)),
		...(cube.pivot ? { pivot: cube.pivot.map((v, i) => round(i === 1 ? v : v * scale)) } : {})
	}));
}

// Bake the OBJ's per-face UV layout into a planar front/back atlas. The inner
// wooden ring uses rotated and mirrored UV islands: a global planar projection
// of the raw source PNG loses that ring even when the silhouette is correct.
export function bakeCrushingWheelInsert(source, textures, resolution = 512) {
	const faces = parseCrushingWheelObj(source).filter(face => ["crushing_wheel_insert", "crushing_wheel_plates"].includes(face.material)
		&& face.points.every(p => Math.abs(p.p[1] - face.points[0].p[1]) < EPSILON))
		.sort((a, b) => Math.abs(a.points[0].p[1] - 8) - Math.abs(b.points[0].p[1] - 8));
	const rgba = Buffer.alloc(resolution * resolution * 4), half = resolution / 2;
	const extent = CRUSHING_WHEEL_CAP_EXTENT;
	for (const face of faces) {
		const texture = textures[face.material];
		if (!texture) throw new TypeError(`Missing wheel cap source texture ${face.material}`);
		const offsetY = face.points[0].p[1] > 8 ? 0 : half;
		for (let i = 1; i < face.points.length - 1; i++) {
			const [a,b,c] = [face.points[0],face.points[i],face.points[i+1]].map(({p,uv})=>({x:(p[0]+extent)/(2*extent)*resolution,y:(extent-p[2])/(2*extent)*half+offsetY,uv}));
			const den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
			if(Math.abs(den)<1e-8)continue;
			for(let y=Math.max(offsetY,Math.floor(Math.min(a.y,b.y,c.y)));y<Math.min(offsetY+half,Math.ceil(Math.max(a.y,b.y,c.y)));y++)
				for(let x=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x)));x<Math.min(resolution,Math.ceil(Math.max(a.x,b.x,c.x)));x++){
					const wa=((b.y-c.y)*(x+.5-c.x)+(c.x-b.x)*(y+.5-c.y))/den;
					const wb=((c.y-a.y)*(x+.5-c.x)+(a.x-c.x)*(y+.5-c.y))/den,wc=1-wa-wb;
					if(Math.min(wa,wb,wc)<-1e-7)continue;
					const u=wa*a.uv[0]+wb*b.uv[0]+wc*c.uv[0],v=wa*a.uv[1]+wb*b.uv[1]+wc*c.uv[1];
					const tx=Math.max(0,Math.min(texture.width-1,Math.floor(u/16*texture.width))),ty=Math.max(0,Math.min(texture.height-1,Math.floor(v/16*texture.height)));
					const from=(ty*texture.width+tx)*4, to=(y*resolution+x)*4;
					for(let k=0;k<4;k++)rgba[to+k]=texture.rgba[from+k];
				}
		}
	}
	return {width:resolution,height:resolution,rgba};
}
