import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseCrushingWheelObj } from "./crushing-wheel-source.mjs";
import { convertCrushingWheelVisual, createCrushingWheelAtlas, decodePngRgba, encodePngRgba } from "./convert-java-models.mjs";

const root = resolve(import.meta.dirname, "../..");
const out = resolve(root, "bedrock/dist/crushing-wheel-parity");

function rotate([x, y, z], yaw, pitch = 0) {
	const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
	const u = c * x + s * z, w = -s * x + c * z;
	return [u, cp * y - sp * w, sp * y + cp * w];
}

export function cubeSurfaces(cubes) {
	const result = [];
	for (const cube of cubes) {
		const [x, y, z] = cube.origin, [w, h, d] = cube.size;
		// UV origin corners per the Bedrock geometry schema. Positive U/V
		// travel across these vertices; negative uv_size preserves OBJ mirrors.
		const surfaces = {
			north: [[x,y+h,z],[x+w,y+h,z],[x+w,y,z],[x,y,z]],
			south: [[x+w,y+h,z+d],[x,y+h,z+d],[x,y,z+d],[x+w,y,z+d]],
			up: [[x,y+h,z+d],[x+w,y+h,z+d],[x+w,y+h,z],[x,y+h,z]],
			down: [[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],
			east: [[x+w,y+h,z],[x+w,y+h,z+d],[x+w,y,z+d],[x+w,y,z]],
			west: [[x,y+h,z+d],[x,y+h,z],[x,y,z],[x,y,z+d]]
		};
		for (const [side, def] of Object.entries(cube.uv)) {
			const [u,v] = def.uv, [du,dv] = def.uv_size, pivot = cube.pivot ?? [0,0,0];
			const uvs = [[u,v],[u+du,v],[u+du,v+dv],[u,v+dv]];
			const points = surfaces[side].map((p, i) => ({
				p: rotate(p.map((n,j)=>n-pivot[j]), (cube.rotation?.[1]??0)*Math.PI/180).map((n,j)=>n+pivot[j]), uv: uvs[i]
			}));
			result.push({material:def.material_instance, points});
		}
	}
	return result;
}

export function visualSurfaces(geometry) {
	const { texture_width: width, texture_height: height } = geometry.description;
	return cubeSurfaces(geometry.bones.flatMap(bone => bone.cubes ?? [])).map(face => ({
		...face, points: face.points.map(point => ({ ...point, uv: [point.uv[0] * 16 / width, point.uv[1] * 16 / height] }))
	}));
}

// A real per-pixel depth buffer: intersecting polygons are NOT ordered by
// their average depth as in the old Canvas preview. The same renderer is used
// for saved PNGs and the self-contained interactive comparison.
export function rasterize(faces, textures, width, height, yaw = -.55, pitch = .8) {
	const rgba = new Uint8Array(width * height * 4), depth = new Float64Array(width * height).fill(-Infinity);
	for(let i=0;i<rgba.length;i+=4) rgba.set([33,39,45,255],i);
	const scale = Math.min(width,height) / 42;
	for (const face of faces) {
		const tex = textures[face.material];
		const projected = face.points.map(({p,uv})=>{
			const q=rotate([p[0],p[1]-8,p[2]],yaw,pitch);
			return [width/2+q[0]*scale,height/2-q[1]*scale,q[2],...uv];
		});
		for(let n=1;n<projected.length-1;n++) {
			const [a,b,c]=[projected[0],projected[n],projected[n+1]];
			const den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
			if(Math.abs(den)<1e-7) continue;
			const loX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),hiX=Math.min(width-1,Math.ceil(Math.max(a[0],b[0],c[0])));
			const loY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),hiY=Math.min(height-1,Math.ceil(Math.max(a[1],b[1],c[1])));
			// Fixed world light, identical for both source and converted surfaces.
			const e=b.map((v,i)=>v-a[i]), f=c.map((v,i)=>v-a[i]);
			const normal=[e[1]*f[2]-e[2]*f[1], e[2]*f[0]-e[0]*f[2], (e[0]*f[1]-e[1]*f[0])/scale];
			const shade=.64+.36*Math.abs(normal[2])/Math.max(.001,Math.hypot(...normal));
			for(let y=loY;y<=hiY;y++)for(let x=loX;x<=hiX;x++){
				const wa=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/den;
				const wb=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den, wc=1-wa-wb;
				if(wa<0||wb<0||wc<0)continue;
				const z=wa*a[2]+wb*b[2]+wc*c[2], index=y*width+x;
				if(z<=depth[index]+1e-7)continue;
				const u=wa*a[3]+wb*b[3]+wc*c[3], v=wa*a[4]+wb*b[4]+wc*c[4];
				const tx=Math.max(0,Math.min(tex.width-1,Math.floor(u/16*tex.width))),ty=Math.max(0,Math.min(tex.height-1,Math.floor(v/16*tex.height)));
				const offset=(ty*tex.width+tx)*4;
				if(tex.rgba[offset+3]<128)continue;
				depth[index]=z;
				for(let k=0;k<3;k++)rgba[index*4+k]=Math.round(tex.rgba[offset+k]*shade);
			}
		}
	}
	return {width,height,rgba};
}

export function imageDifference(left, right) {
	let union=0,intersection=0,error=0;
	for(let i=0;i<left.rgba.length;i+=4){
		const a=left.rgba[i]!==33||left.rgba[i+1]!==39||left.rgba[i+2]!==45;
		const b=right.rgba[i]!==33||right.rgba[i+1]!==39||right.rgba[i+2]!==45;
		if(a||b)union++;
		if(a&&b){intersection++;for(let k=0;k<3;k++)error+=Math.abs(left.rgba[i+k]-right.rgba[i+k]);}
	}
	return {silhouetteIoU:intersection/union,meanChannelError:intersection?error/intersection/3:0};
}

export async function renderParity() {
	const version=JSON.parse(await readFile(resolve(root,"bedrock/resource_pack/manifest.json"),"utf8")).header.version.join(".");
	const source=await readFile(resolve(root,"src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"),"utf8");
	const java=parseCrushingWheelObj(source), geometry=convertCrushingWheelVisual({identifier:"preview",source})["minecraft:geometry"][0], cubes=geometry.bones[1].cubes, bedrock=visualSurfaces(geometry), textures={};
	for(const material of new Set(java.map(f=>f.material))){
		const path=material==="spruce_log_top"?"bedrock/resource_pack/textures/createbedrock/kinetics/spruce_log_top.png":`src/main/resources/assets/create/textures/block/${material}.png`;
		const decoded=decodePngRgba(await readFile(resolve(root,path)));
		textures[material]={...decoded,rgba:Array.from(decoded.rgba)};
	}
	await mkdir(out,{recursive:true});
	const {atlas}=createCrushingWheelAtlas(source,textures);
	const bedrockTextures={default:{...atlas,rgba:Array.from(atlas.rgba)}};
	const comparisons={};
	for(const [name,pitch] of [["front",Math.PI/2],["back",-Math.PI/2],["oblique",.65]]){
		const images=[rasterize(java,textures,520,460,-.35,pitch),rasterize(bedrock,bedrockTextures,520,460,-.35,pitch)];
		comparisons[name]=imageDifference(...images);
		const rgba=new Uint8Array(1040*460*4);
		for(let y=0;y<460;y++)for(let side=0;side<2;side++)rgba.set(images[side].rgba.subarray(y*520*4,(y+1)*520*4),(y*1040+side*520)*4);
		await writeFile(resolve(out,`${name}.png`),encodePngRgba({width:1040,height:460,rgba:Buffer.from(rgba)}));
	}
	const data=JSON.stringify({java,bedrock,textures,bedrockTextures});
	const html=`<!doctype html><meta charset="utf-8"><title>Java / Bedrock Crushing Wheel</title>
<style>body{margin:20px;background:#21272d;color:#eee;font:16px system-ui}main{max-width:1080px;margin:auto}.views{display:flex;flex-wrap:wrap}section{flex:1;min-width:300px}canvas{width:100%;touch-action:none}label,button{margin-right:18px}h2{font-size:18px}</style>
<main><h1>粉碎轮：Java 原版 / Bedrock ${version}</h1><label>旋转角度 <input id="yaw" type="range" min="-180" max="180" value="-20"></label><label>观察角度 <input id="pitch" type="range" min="-90" max="90" value="37"></label><button id="spin">开始旋转</button><div class="views"><section><h2>Java Create 原始 OBJ</h2><canvas id="java" width="520" height="460"></canvas></section><section><h2>Bedrock 实际转换几何与实体图集</h2><canvas id="bedrock" width="520" height="460"></canvas></section></div><p>使用相同相机和深度缓冲。正反面为连续透明裁切面，原版侧壁、木心和轴保留。此预览不替代 Bedrock 实机渲染验收。</p></main>
<script>const data=${data};${rotate.toString()}${rasterize.toString()}
const yaw=document.getElementById('yaw'),pitch=document.getElementById('pitch');let spinning=false,angle=Number(yaw.value),last=0;
function draw(){for(const name of ['java','bedrock']){const c=document.getElementById(name),r=rasterize(data[name],name==='java'?data.textures:data.bedrockTextures,c.width,c.height,angle*Math.PI/180,Number(pitch.value)*Math.PI/180);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.rgba),r.width,r.height),0,0);}}
yaw.oninput=()=>{angle=Number(yaw.value);draw();};pitch.oninput=draw;document.getElementById('spin').onclick=()=>{spinning=!spinning;document.getElementById('spin').textContent=spinning?'停止旋转':'开始旋转';};function frame(t){if(spinning&&t-last>60){angle+=(t-last)*.03;draw();}if(t-last>60)last=t;requestAnimationFrame(frame);}draw();requestAnimationFrame(frame);</script>`;
	await writeFile(resolve(out,"index.html"),html);
	const report={version,cubes:cubes.length,javaFaces:java.length,bedrockFaces:bedrock.length,continuousCaps:2,comparisons,source:"src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"};
	await writeFile(resolve(out,"report.json"),JSON.stringify(report,null,2)+"\n");
	return {out,...report};
}
if(process.argv[1] && resolve(process.argv[1])===resolve(import.meta.filename))console.log(await renderParity());
