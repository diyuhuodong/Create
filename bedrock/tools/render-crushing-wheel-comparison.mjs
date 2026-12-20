import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { convertCrushingWheelVisual } from "./convert-java-models.mjs";

const toolDirectory = dirname(fileURLToPath(import.meta.url));
const bedrockRoot = resolve(toolDirectory, "..");
const repositoryRoot = resolve(bedrockRoot, "..");
const javaWheelPath = resolve(repositoryRoot, "src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj");
const defaultOutputPath = resolve(bedrockRoot, "build/crushing-wheel-comparison.html");

const MATERIAL_COLORS = Object.freeze({
	crushing_wheel_insert: "#b6a37d",
	crushing_wheel_plates: "#798184",
	m_axis: "#5e6e73",
	m_axis_top: "#718187",
	spruce_log_top: "#9b6d43",
	axis: "#5e6e73",
	axis_top: "#718187",
	default: "#798184"
});

function parseObj(source) {
	const vertices = [];
	const faces = [];
	let material = "default";
	for (const line of source.split(/\r?\n/)) {
		if (line.startsWith("v ")) {
			vertices.push(line.trim().split(/\s+/).slice(1).map(Number));
			continue;
		}
		if (line.startsWith("usemtl ")) {
			material = line.slice("usemtl ".length).trim();
			continue;
		}
		if (!line.startsWith("f "))
			continue;
		const indices = line.trim().split(/\s+/).slice(1)
			.map(vertex => Number(vertex.split("/")[0]) - 1);
		faces.push({ material, vertices: indices.map(index => vertices[index]) });
	}
	return faces.map(({ material, vertices: face }) => ({
		material,
		vertices: face.map(([x, y, z]) => [(x - .5) * 16, y * 16, (z - .5) * 16])
	}));
}

function rotatePoint([x, y, z], [pivotX, pivotY, pivotZ], [rotationX = 0, rotationY = 0, rotationZ = 0]) {
	let pointX = x - pivotX;
	let pointY = y - pivotY;
	let pointZ = z - pivotZ;
	const radians = Math.PI / 180;
	const sinX = Math.sin(rotationX * radians);
	const cosX = Math.cos(rotationX * radians);
	const nextY = pointY * cosX - pointZ * sinX;
	pointZ = pointY * sinX + pointZ * cosX;
	pointY = nextY;
	const sinY = Math.sin(rotationY * radians);
	const cosY = Math.cos(rotationY * radians);
	const nextX = pointX * cosY + pointZ * sinY;
	pointZ = -pointX * sinY + pointZ * cosY;
	pointX = nextX;
	const sinZ = Math.sin(rotationZ * radians);
	const cosZ = Math.cos(rotationZ * radians);
	const finalX = pointX * cosZ - pointY * sinZ;
	pointY = pointX * sinZ + pointY * cosZ;
	return [finalX + pivotX, pointY + pivotY, pointZ + pivotZ];
}

function cubeMaterial(cube) {
	const face = Object.values(cube.uv ?? {})[0];
	const offset = face?.uv?.[0] ?? 0;
	if (offset < 32)
		return "crushing_wheel_plates";
	if (offset < 64)
		return "crushing_wheel_insert";
	if (offset < 96)
		return "axis";
	if (offset < 128)
		return "axis_top";
	return "spruce_log_top";
}

function cubeFaces(cube, transforms) {
	const [x, y, z] = cube.origin;
	const [width, height, depth] = cube.size;
	const cubeTransforms = cube.rotation?.some(value => value !== 0)
		? [{ pivot: cube.pivot ?? [0, 0, 0], rotation: cube.rotation }, ...transforms]
		: transforms;
	const vertices = [
		[x, y, z], [x + width, y, z], [x + width, y + height, z], [x, y + height, z],
		[x, y, z + depth], [x + width, y, z + depth], [x + width, y + height, z + depth], [x, y + height, z + depth]
	].map(vertex => cubeTransforms.reduce((point, transform) => rotatePoint(point, transform.pivot, transform.rotation), vertex));
	const quads = [[0, 1, 2, 3], [1, 5, 6, 2], [5, 4, 7, 6], [4, 0, 3, 7], [3, 2, 6, 7], [4, 5, 1, 0]];
	return quads.map(indices => ({ material: cubeMaterial(cube), vertices: indices.map(index => vertices[index]) }));
}

function bedrockFaces(geometry) {
	const bones = geometry["minecraft:geometry"][0].bones;
	const byName = new Map(bones.map(bone => [bone.name, bone]));
	const transformsFor = bone => {
		const transforms = [];
		for (let current = bone; current; current = byName.get(current.parent)) {
			if (current.rotation?.some(value => value !== 0))
				transforms.unshift({ pivot: current.pivot ?? [0, 0, 0], rotation: current.rotation });
		}
		return transforms;
	};
	return bones.flatMap(bone => (bone.cubes ?? []).flatMap(cube => cubeFaces(cube, transformsFor(bone))));
}

function previewHtml(model) {
	const data = JSON.stringify(model);
	return `<!doctype html>
<meta charset="utf-8">
<title>Create Crushing Wheel model comparison</title>
<style>
body { margin: 0; min-width: 640px; background: #171b20; color: #e9edf1; font: 14px system-ui, sans-serif; }
main { max-width: 1260px; margin: 0 auto; padding: 20px; }
h1 { margin: 0 0 12px; font-size: 20px; }
.controls { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-bottom: 14px; }
label { display: inline-flex; gap: 8px; align-items: center; }
input[type=range] { width: 170px; }
.panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
section { background: #20262d; border: 1px solid #36404a; }
h2 { margin: 0; padding: 10px 12px; font-size: 15px; font-weight: 600; border-bottom: 1px solid #36404a; }
canvas { display: block; width: 100%; aspect-ratio: 1 / .82; cursor: grab; touch-action: none; }
canvas:active { cursor: grabbing; }
.legend { display: flex; flex-wrap: wrap; gap: 12px; padding: 10px 12px; color: #c7d0d9; font-size: 12px; }
.legend span::before { content: ""; display: inline-block; width: 10px; height: 10px; margin-right: 5px; background: var(--swatch); }
@media (max-width: 760px) { body { min-width: 0; } .panels { grid-template-columns: 1fr; } }
</style>
<main id="comparison-root">
  <h1>Crushing Wheel: Java OBJ vs Bedrock geometry</h1>
  <div class="controls">
    <label>Yaw <input id="yaw" type="range" min="-180" max="180" value="-35"></label>
    <label>Pitch <input id="pitch" type="range" min="-80" max="80" value="28"></label>
    <label>Zoom <input id="zoom" type="range" min="7" max="22" value="13"></label>
    <label><input id="wireframe" type="checkbox"> Wireframe</label>
    <button id="reset" type="button">Reset view</button>
  </div>
  <div class="panels">
    <section><h2>Java Create original OBJ</h2><canvas id="java-canvas" aria-label="Java Create Crushing Wheel model"></canvas></section>
    <section><h2>Bedrock generated geometry</h2><canvas id="bedrock-canvas" aria-label="Bedrock Crushing Wheel model"></canvas></section>
  </div>
  <div class="legend"><span style="--swatch:#b6a37d">wheel insert</span><span style="--swatch:#798184">stone plates</span><span style="--swatch:#5e6e73">axle</span><span style="--swatch:#9b6d43">wood hub</span></div>
</main>
<script>
const model = ${data};
const colors = ${JSON.stringify(MATERIAL_COLORS)};
const root = document.getElementById("comparison-root");
const yaw = document.getElementById("yaw");
const pitch = document.getElementById("pitch");
const zoom = document.getElementById("zoom");
const wireframe = document.getElementById("wireframe");
const canvases = [document.getElementById("java-canvas"), document.getElementById("bedrock-canvas")];
function project(vertex, width, height) {
  const radians = Math.PI / 180;
  const yYaw = Number(yaw.value) * radians;
  const xPitch = Number(pitch.value) * radians;
  const yawX = vertex[0] * Math.cos(yYaw) + vertex[2] * Math.sin(yYaw);
  const yawZ = -vertex[0] * Math.sin(yYaw) + vertex[2] * Math.cos(yYaw);
  const pitchY = vertex[1] * Math.cos(xPitch) - yawZ * Math.sin(xPitch);
  const depth = vertex[1] * Math.sin(xPitch) + yawZ * Math.cos(xPitch);
  const scale = Math.min(width, height) * Number(zoom.value) / 400;
  return { x: width / 2 + yawX * scale, y: height / 2 - (pitchY - 8) * scale, depth };
}
function draw(canvas, faces) {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
  const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
  if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#12171c";
  context.fillRect(0, 0, width, height);
  const projected = faces.map(face => {
    const vertices = face.vertices.map(vertex => project(vertex, width, height));
    return { ...face, vertices, depth: vertices.reduce((sum, vertex) => sum + vertex.depth, 0) / vertices.length };
  }).sort((a, b) => a.depth - b.depth);
  for (const face of projected) {
    context.beginPath();
    face.vertices.forEach((vertex, index) => index ? context.lineTo(vertex.x, vertex.y) : context.moveTo(vertex.x, vertex.y));
    context.closePath();
    context.fillStyle = colors[face.material] ?? colors.default;
    context.fill();
    if (wireframe.checked) { context.strokeStyle = "rgba(10, 14, 18, .72)"; context.lineWidth = Math.max(1, ratio); context.stroke(); }
  }
}
function render() { draw(canvases[0], model.java); draw(canvases[1], model.bedrock); }
[yaw, pitch, zoom, wireframe].forEach(control => control.addEventListener("input", render));
document.getElementById("reset").addEventListener("click", () => { yaw.value = -35; pitch.value = 28; zoom.value = 13; render(); });
let drag;
for (const canvas of canvases) {
  canvas.addEventListener("pointerdown", event => { drag = { x: event.clientX, y: event.clientY }; canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener("pointermove", event => { if (!drag) return; yaw.value = Math.max(-180, Math.min(180, Number(yaw.value) + (event.clientX - drag.x) * .6)); pitch.value = Math.max(-80, Math.min(80, Number(pitch.value) + (event.clientY - drag.y) * .45)); drag = { x: event.clientX, y: event.clientY }; render(); });
  canvas.addEventListener("pointerup", () => { drag = undefined; });
  canvas.addEventListener("pointercancel", () => { drag = undefined; });
}
new ResizeObserver(render).observe(root);
render();
</script>`;
}

export async function renderCrushingWheelComparison({ outputPath = defaultOutputPath } = {}) {
	const source = await readFile(javaWheelPath, "utf8");
	const geometry = convertCrushingWheelVisual({
		identifier: "geometry.createbedrock.crushing_wheel_visual",
		source
	});
	const model = { java: parseObj(source), bedrock: bedrockFaces(geometry) };
	await mkdir(dirname(outputPath), { recursive: true });
	await writeFile(outputPath, previewHtml(model));
	return { outputPath, javaFaces: model.java.length, bedrockFaces: model.bedrock.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const outputPath = process.argv[2] ? resolve(process.argv[2]) : defaultOutputPath;
	const result = await renderCrushingWheelComparison({ outputPath });
	console.log(`Rendered ${result.javaFaces} Java faces and ${result.bedrockFaces} Bedrock faces to ${result.outputPath}`);
}
