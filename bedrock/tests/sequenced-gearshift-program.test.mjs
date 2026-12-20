import assert from "node:assert/strict";
import test from "node:test";
import { advanceSequence, idleSequence, normalizeSequence, restoreSequence, startSequenceStep } from "../behavior_pack/scripts/kinetics/sequenced-gearshift-program.js";

test("sequenced rotation and distance integrate actual RPM, including reverse and speed changes", () => {
	const sequence = idleSequence(normalizeSequence([
		{ type: "angle", value: 12, multiplier: -2 },
		{ type: "distance", value: 1, multiplier: 2 },
		{ type: "delay", value: 2 }, { type: "end" }
	]));
	sequence.inputSide = "positive";
	startSequenceStep(sequence, 0, true);
	assert.equal(advanceSequence(sequence, 10, false), false);
	assert.equal(advanceSequence(sequence, 10, false), true);
	assert.equal(sequence.stage, 2);
	assert.equal(advanceSequence(sequence, 128, false), false);
	const restored = restoreSequence(sequence);
	assert.equal(restored.progress, 0.5);
	assert.equal(advanceSequence(restored, 128, false), true);
	assert.equal(restored.stage, 3);
	advanceSequence(restored, 128, false);
	advanceSequence(restored, 128, false);
	assert.equal(restored.active, false);
	assert.equal(restored.stage, 0);
});

test("legacy programs migrate to finite timed steps and never resume an old running loop", () => {
	const restored = restoreSequence({ active: true, step: 1, ticksRemaining: 3,
		program: [{ duration: 20, multiplier: 1 }, { duration: 20, multiplier: -1 }] }, true);
	assert.equal(restored.active, false);
	assert.equal(restored.stage, 1);
	assert.deepEqual(restored.program[0], { type: "timed_rotation", value: 20, multiplier: 1 });
	assert.throws(() => normalizeSequence([{ type: "distance", value: 129, multiplier: 1 }]));
});
