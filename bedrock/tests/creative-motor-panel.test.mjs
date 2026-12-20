import assert from "node:assert/strict";
import test from "node:test";
import { creativeMotorPanelPose } from "../behavior_pack/scripts/kinetics/creative-motor-panel.js";
import { creativeMotorValueBoxCenter, CREATIVE_MOTOR_NORMALS as normals } from "../behavior_pack/scripts/kinetics/creative-motor-configuration.js";
import { convertCreativeMotorValueBoard, creativeMotorValueBoardAnimation, MOTOR_JAVA_DIGITS } from "../tools/convert-java-models.mjs";

test("fixed motor panels keep Java's one-pixel axial offset and remain outside the casing in six directions",()=>{
	for(let facing=0;facing<6;facing++) for(let face=0;face<6;face++) {
		const pose=creativeMotorPanelPose(facing,face), center=creativeMotorValueBoxCenter(facing,face);
		assert.equal(Boolean(pose),Boolean(center));
		if(!pose) continue;
		for(const [i,axis] of ["x","y","z"].entries()) {
			if(!normals[face][i]) assert.equal(pose.position[axis],center[axis]);
			else assert(Math.abs((pose.position[axis]-.5)*normals[face][i]-(5/16+.005))<1e-10);
		}
	}
});

test("motor top-panel roll agrees with Java MotorValueBox and Catnip X-axis angle inversion",()=>{
	const facingNames=["north","south","west","east"], angles=[180,0,-90,-270];
	for(let i=0;i<4;i++) {
		const expected=((180-angles[i]+180)%360)-180;
		const roll=creativeMotorPanelPose(facingNames[i],"up").roll;
		assert.equal((roll+360)%360,(expected+360)%360);
		// Same rotation pipeline as motor-output-orientation: Bedrock's X sign
		// is inverted, then the yaw-zero entity turns model X/Z by 180 degrees.
		const a=roll*Math.PI/180;
		const glyphUp=[Math.sin(a),0,-Math.cos(a)].map(v=>Math.abs(v)<1e-9?0:Math.round(v));
		assert.deepEqual(glyphUp,normals[i+2]);
	}
});

test("3D motor digits reproduce the inspected Java font mask with no duplicate pixels",()=>{
	const bones=convertCreativeMotorValueBoard("test")["minecraft:geometry"][0].bones;
	for(let digit=0;digit<10;digit++) {
		const occupied=new Set(), cubes=bones.find(b=>b.name===`board_tens_${digit}`).cubes;
		for(const cube of cubes) {
			assert.equal(cube.size[1],1);
			for(let x=0;x<cube.size[0];x++) {
				const key=`${2.5-cube.origin[1]}:${cube.origin[0]+2.5+x}`;
				assert(!occupied.has(key)); occupied.add(key);
			}
		}
		const expected=new Set();
		MOTOR_JAVA_DIGITS[digit].forEach((row,y)=>[...row].forEach((p,x)=>{if(p==="#")expected.add(`${y}:${x}`);}));
		assert.deepEqual(occupied,expected);
	}
	assert.equal(MOTOR_JAVA_DIGITS[0][3],"#.#.#","Java zero has its diagonal stroke");
	assert.equal(MOTOR_JAVA_DIGITS[1][6],"#####","Java one has a full-width foot");
});

test("digit-count scaling matches Java font advance and centers 1/2/3 digit values",()=>{
	const animation=creativeMotorValueBoardAnimation().animations["animation.createbedrock.creative_motor_value_board"].bones;
	for(const count of [1,2,3]) {
		const query={property:k=>k.endsWith("digit_hundreds")?(count===3?1:-1):k.endsWith("digit_tens")?(count>=2?1:-1):false};
		const evalValue=v=>typeof v==="number"?v:Function("query",`return ${v}`)(query);
		const scale=evalValue(animation.board_text.scale[0]), offset=evalValue(animation.board_text.position[0]);
		assert(Math.abs(scale*.45-(count===3?.1875:.28125))<1e-8);
		const centers=count===3?[-6,0,6]:count===2?[0,6]:[6];
		assert(Math.abs(centers.reduce((s,x)=>s+x,0)/count*scale+offset)<1e-8);
		assert.equal(evalValue(animation.board_outline.scale[0]),0);
	}
});
