const LIMITS = Object.freeze({ angle: 360, distance: 128, delay: 600, timed_rotation: 1200 });
export const SEQUENCE_MODIFIERS = Object.freeze([2, 1, -1, -2]);

export function defaultSequence() {
	return [{ type: "angle", value: 90, multiplier: 1 }, { type: "end", value: 0, multiplier: 0 }];
}

export function normalizeSequence(program) {
	if (!Array.isArray(program) || program.length === 0 || program.length > 5)
		throw new RangeError("Sequenced gearshift programs require one to five instructions");
	return program.map((step, index) => {
		// Older saves stored duration/multiplier pairs. Preserve compatible
		// timed instructions, but never resume an in-flight legacy loop.
		const type = step?.type ?? (step?.multiplier === 0 ? "delay" : "timed_rotation");
		const value = step?.value ?? step?.duration;
		const rotating = ["angle", "distance", "timed_rotation"].includes(type);
		if (type === "end" || type === "await") return { type, value: 0, multiplier: 0 };
		if (!Object.hasOwn(LIMITS, type) || !Number.isInteger(value) || value < 1 || value > LIMITS[type]
			|| (rotating && !SEQUENCE_MODIFIERS.includes(step.multiplier)))
			throw new RangeError(`Invalid sequenced gearshift instruction ${index + 1}`);
		return { type, value, multiplier: rotating ? step.multiplier : 0 };
	});
}

export function idleSequence(program = defaultSequence()) {
	return { active: false, program, step: 0, progress: 0, inputSide: null, stage: 0 };
}

export function restoreSequence(saved, powered = false) {
	let program;
	try { program = normalizeSequence(saved?.program ?? defaultSequence()); }
	catch { return { ...idleSequence(), stage: powered ? 1 : 0 }; }
	const sequence = idleSequence(program);
	if (!saved?.program?.every(step => typeof step.type === "string"))
		return { ...sequence, stage: powered ? 1 : 0 };
	if (Number.isInteger(saved.stage) && saved.stage >= 0 && saved.stage <= 5)
		sequence.stage = saved.stage;
	if (saved.active === true && Number.isInteger(saved.step) && saved.step >= 0 && saved.step < program.length
		&& ["negative", "positive"].includes(saved.inputSide) && program[saved.step].type !== "end") {
		sequence.active = true;
		sequence.step = saved.step;
		sequence.inputSide = saved.inputSide;
		sequence.progress = Number.isFinite(saved.progress) && saved.progress >= 0 ? saved.progress : 0;
		sequence.stage = saved.step + 1;
	}
	return sequence;
}

export function finishSequence(sequence, powered) {
	sequence.active = false;
	sequence.progress = 0;
	sequence.inputSide = null;
	if (!powered) sequence.stage = 0;
}

export function startSequenceStep(sequence, step, powered) {
	const instruction = sequence.program[step];
	if (!instruction || instruction.type === "end") {
		finishSequence(sequence, powered);
		return;
	}
	sequence.active = true;
	sequence.step = step;
	sequence.stage = step + 1;
	sequence.progress = 0;
}

export function advanceSequence(sequence, inputRpm, powered) {
	if (!sequence.active) return false;
	if (Math.abs(inputRpm) < 0.000001) {
		finishSequence(sequence, powered);
		return true;
	}
	const instruction = sequence.program[sequence.step];
	if (instruction.type === "await") return false;
	const speed = Math.abs(inputRpm * instruction.multiplier);
	sequence.progress += instruction.type === "angle" ? speed * 0.3
		: instruction.type === "distance" ? speed / 512 : 1;
	if (sequence.progress + 0.000001 < instruction.value) return false;
	startSequenceStep(sequence, sequence.step + 1, powered);
	return true;
}
