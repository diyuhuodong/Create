import assert from "node:assert/strict";
import test from "node:test";
import { CrushingWheelMachine } from "../behavior_pack/scripts/processing/crushing-wheel-machine.js";

const recipes=[{id:"create:crushing/test",input:{typeId:"minecraft:amethyst_block",count:1},processingTicks:150,
	outputs:[{typeId:"minecraft:amethyst_shard",count:3,chance:1},{typeId:"minecraft:amethyst_shard",count:1,chance:.5}]}];

function javaTicks(count,rpm) {
	let remaining=150,applied=false,ticks=0;
	do {
		remaining-=Math.max(.25,Math.min(20,Math.abs(rpm)/50*4/(applied?1:Math.log2(count))));
		ticks++;
		if(remaining<20&&!applied){applied=true;continue;}
		if(remaining<=0)return ticks;
	}while(ticks<10000);
	throw Error("Java timing fixture did not finish");
}

test("whole stacks use Java's logarithmic duration and independent recipe rolls",()=>{
	for(const count of [1,2,16,64])for(const rpm of [1,16,64,256,-64]){
		const machine=new CrushingWheelMachine(recipes);
		const started=machine.tryInsert({typeId:"minecraft:amethyst_block",count},{random:()=>.4});
		assert.equal(started.consumed.count,count);
		assert.equal(machine.tick(0),undefined);
		let ticks=0,result;
		do {result=machine.tick(rpm);ticks++;} while(!result?.completed&&ticks<10000);
		assert.equal(ticks,javaTicks(count,rpm));
		assert.equal(result.outputs.reduce((sum,s)=>sum+s.count,0),count*4);
	}
});

test("a saved batch resumes with its original chance decisions and recipe application phase",()=>{
	const original=new CrushingWheelMachine(recipes,{id:"old"});
	original.tryInsert({typeId:"minecraft:amethyst_block",count:16},{random:()=>.9});
	for(let i=0;i<13;i++)original.tick(64);
	const restored=new CrushingWheelMachine(recipes,{id:"new"});
	restored.restore(original.snapshot());
	assert.deepEqual(restored.inspect().processor,original.inspect().processor);
	let a,b;
	do {a=original.tick(64);b=restored.tick(64);assert.deepEqual(a,b);}while(!a?.completed);
	assert.equal(a.outputs.reduce((sum,s)=>sum+s.count,0),48);
});

test("unprocessable items are destroyed as in Java; stopped wheels do not advance or deliver",()=>{
	const machine=new CrushingWheelMachine(recipes);
	assert.equal(machine.inputPort.insert({count:8,typeId:"minecraft:dirt"}).accepted.count,8);
	assert.equal(machine.tick(16).started,true);
	const paused=machine.snapshot();
	assert.equal(machine.tick(0),undefined);
	assert.deepEqual(machine.snapshot(),paused);
	let result;
	for(let i=0;i<500&&!result?.completed;i++)result=machine.tick(16);
	assert.deepEqual(result.outputs,[]);
	assert.equal(machine.hasContents(),false);
});

test("buffered recipe output can be transferred through managed ports without duplicating inputs",()=>{
	const machine=new CrushingWheelMachine(recipes);
	machine.insertInput({count:2,typeId:"minecraft:amethyst_block"});
	assert.equal(machine.tick(256).started,true);
	assert.equal(machine.inspect().input.slots.filter(Boolean).length,0);
	let result;
	for(let i=0;i<100&&!result?.completed;i++)result=machine.tick(256);
	const expected=result.outputs.reduce((sum,s)=>sum+s.count,0);
	let received=0;
	while(machine.hasContents()){
		machine.tick(256);
		let stack;
		while((stack=machine.extractOutput()))received+=stack.count;
	}
	assert.equal(received,expected);
});
