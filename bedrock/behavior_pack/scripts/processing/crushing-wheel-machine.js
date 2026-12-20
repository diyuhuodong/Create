import { ProcessingMachine } from "./processing-machine.js";

export class CrushingWheelMachine extends ProcessingMachine {
	constructor(recipes, options) {
		super(recipes, { ...options, processWholeStack: true, discardUnprocessable: true });
	}

	tick(speed) {
		if (!Number.isFinite(speed) || speed === 0) return undefined;
		const active = this.inspect().processor;
		const divisor = active && !active.appliedRecipe ? Math.log2(active.input.count) : 1;
		// CrushingWheelControllerBlock: RPM / 50; controller tick: speed * 4.
		// A singleton has log2(1)=0 and therefore runs at Java's 20-unit cap.
		const workUnits = Math.min(20, Math.max(.25, Math.abs(speed) * .08 / divisor));
		return super.tick({
			powered: true,
			workUnits
		});
	}
}
