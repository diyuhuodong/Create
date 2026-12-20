const AXES = ["x", "y", "z"];

function assertLocation(location) {
	if (!location || !Number.isInteger(location.x) || !Number.isInteger(location.y) || !Number.isInteger(location.z))
		throw new TypeError("Crushing-wheel controller locations require integer coordinates");
	return location;
}

function locationKey(location) {
	return `${location.x}:${location.y}:${location.z}`;
}

function oppositeWheelLocation(controller, axis, distance) {
	return {
		x: controller.x + (axis === "x" ? distance : 0),
		y: controller.y + (axis === "y" ? distance : 0),
		z: controller.z + (axis === "z" ? distance : 0)
	};
}

/**
 * Java creates its controller in the single block between two wheels. This
 * returns those internal locations from persisted wheel positions; kinetic
 * direction and speed are checked separately by resolveCrushingWheelControllerPair.
 */
export function deriveCrushingWheelControllerLocations(wheels) {
	if (!Array.isArray(wheels))
		throw new TypeError("Crushing-wheel controller derivation requires a wheel array");
	const locations = new Map();
	for (let leftIndex = 0; leftIndex < wheels.length; leftIndex++) {
		const left = assertLocation(wheels[leftIndex]?.location);
		for (let rightIndex = leftIndex + 1; rightIndex < wheels.length; rightIndex++) {
			const right = assertLocation(wheels[rightIndex]?.location);
			const differences = AXES.filter(axis => left[axis] !== right[axis]);
			if (differences.length !== 1)
				continue;
			const axis = differences[0];
			if (Math.abs(left[axis] - right[axis]) !== 2)
				continue;
			const axle = wheels[leftIndex].axis;
			if (!AXES.includes(axle) || axle !== wheels[rightIndex].axis || axle === axis)
				continue;
			const location = { ...left, [axis]: (left[axis] + right[axis]) / 2 };
			locations.set(locationKey(location), location);
		}
	}
	return [...locations.values()];
}

/**
 * Resolve the Java Create crushing-wheel arrangement without depending on a
 * live Bedrock Block object. A valid controller sits exactly between two
 * wheels with the same rotation axis; their rotations must oppose each other
 * and the wheel axle cannot point through the controller.
 */
export function resolveCrushingWheelControllerPair({ controller, wheels }) {
	const location = assertLocation(controller);
	if (!Array.isArray(wheels))
		throw new TypeError("Crushing-wheel controller resolution requires a wheel array");
	const byLocation = new Map(wheels.map(wheel => [locationKey(assertLocation(wheel.location)), wheel]));
	for (const separationAxis of AXES) {
		const first = byLocation.get(locationKey(oppositeWheelLocation(location, separationAxis, -1)));
		const second = byLocation.get(locationKey(oppositeWheelLocation(location, separationAxis, 1)));
		if (!first || !second || !AXES.includes(first.axis) || first.axis !== second.axis || first.axis === separationAxis)
			continue;
		if (!Number.isFinite(first.speed) || !Number.isFinite(second.speed) || first.speed === 0 || second.speed === 0)
			continue;
		if ((first.speed > 0) === (second.speed > 0))
			continue;
		return {
			active: true,
			rotationAxis: first.axis,
			separationAxis,
			// Java: positive wheel-axis vector CROSS positive separation-axis
			// vector, multiplied by the negative-side wheel's speed sign.
			direction: crushingDirection(first.axis, separationAxis, first.speed),
			speed: Math.abs(first.speed)
		};
	}
	return { active: false, speed: 0 };
}

export function crushingDirection(rotationAxis, separationAxis, speed) {
	const a = AXES.map(axis => axis === rotationAxis ? 1 : 0);
	const b = AXES.map(axis => axis === separationAxis ? 1 : 0);
	const cross = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
	return Object.fromEntries(AXES.map((axis, i) => [axis, cross[i] === 0 ? 0 : cross[i] * Math.sign(speed)]));
}

export function crushingOutlet(controller, direction) {
	return {
		location: Object.fromEntries(AXES.map(axis => [axis, controller[axis] + .5 + direction[axis] * .55])),
		velocity: { x: direction.x * .25, y: direction.y > 0 ? .5 : 0, z: direction.z * .25 }
	};
}
