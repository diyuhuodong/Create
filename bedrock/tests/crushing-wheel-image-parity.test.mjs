import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {bakeCrushingWheelInsert,parseCrushingWheelObj,sourceCrushingWheelCubes} from "../tools/crushing-wheel-source.mjs";
import {convertCrushingWheelObj,convertCrushingWheelVisual,createCrushingWheelAtlas,decodePngRgba} from "../tools/convert-java-models.mjs";
import {cubeSurfaces,visualSurfaces,imageDifference,rasterize} from "../tools/render-crushing-wheel-parity.mjs";

test("textured front, back and rotating views stay close to original Java OBJ",async()=>{
	const root=resolve(import.meta.dirname,"../.."),source=await readFile(resolve(root,"src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"),"utf8");
	const java=parseCrushingWheelObj(source),geometry=convertCrushingWheelVisual({identifier:"test",source})["minecraft:geometry"][0],bedrock=visualSurfaces(geometry),textures={};
	for(const material of new Set(java.map(f=>f.material))){
		const path=material==="spruce_log_top"?"bedrock/resource_pack/textures/createbedrock/kinetics/spruce_log_top.png":`src/main/resources/assets/create/textures/block/${material}.png`;
		textures[material]=decodePngRgba(await readFile(resolve(root,path)));
	}
	const baked={default:createCrushingWheelAtlas(source,textures).atlas};
	for(const yaw of [0,.4,1.1])for(const pitch of [Math.PI/2,-Math.PI/2,.65]){
		const metrics=imageDifference(rasterize(java,textures,300,280,yaw,pitch),rasterize(bedrock,baked,300,280,yaw,pitch));
		assert(metrics.silhouetteIoU>.985,JSON.stringify({yaw,pitch,...metrics}));
		assert(metrics.meanChannelError<8,JSON.stringify({yaw,pitch,...metrics}));
	}
});

test("Bedrock down UV starts at min X/min Z, independently of the converter",()=>{
	// Blockbench bedrock parseCube flips both up/down UV ends; CubeFace.UVToLocal
	// maps down V toward -Z in its mirrored-X editor space. In Bedrock space:
	const [face]=cubeSurfaces([{origin:[2,3,5],size:[4,6,8],uv:{down:{uv:[10,20],uv_size:[4,8]}}}]);
	assert.deepEqual(face.points, [
		{p:[2,3,5],uv:[10,20]}, {p:[6,3,5],uv:[14,20]},
		{p:[6,3,13],uv:[14,28]}, {p:[2,3,13],uv:[10,28]}
	]);
});

test("static wheel retains a strict margin below Bedrock's 30 pixel bounds",async()=>{
	const source=await readFile(resolve(import.meta.dirname,"../../src/main/resources/assets/create/models/block/crushing_wheel/crushing_wheel.obj"),"utf8");
	const cubes=convertCrushingWheelObj({identifier:"test",source})["minecraft:geometry"][0].bones[0].cubes;
	const points=cubeSurfaces(cubes).flatMap(f=>f.points.map(p=>p.p));
	for(const i of [0,2]) {
		assert(Math.max(...points.map(p=>p[i]))<15);
		assert(Math.min(...points.map(p=>p[i]))>-15);
	}
});
