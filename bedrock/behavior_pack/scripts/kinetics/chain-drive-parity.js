import { axisForStates } from "./simple-relay-parity.js";

export const CHAIN_DRIVE_TYPES = Object.freeze(new Set([
	"createbedrock:encased_chain_drive",
	"createbedrock:adjustable_chain_gearshift"
]));

const AXES = Object.freeze(["x", "y", "z"]);
const DEFAULT_CONNECTION_AXIS = Object.freeze({ x: "z", y: "z", z: "y" });

export function chainDriveState(states = {}) {
	const axis = axisForStates(states);
	const part = ["none", "start", "middle", "end"].includes(states["createbedrock:chain_part"])
		? states["createbedrock:chain_part"] : "none";
	const stored = states["createbedrock:chain_connection_axis"];
	const connectionAxis = AXES.includes(stored) && stored !== axis ? stored : DEFAULT_CONNECTION_AXIS[axis];
	return { axis, connectionAxis, part };
}

export function chainDriveHasPort({ connectionAxis, part }, offsetAxis, positive) {
	if (offsetAxis !== connectionAxis || part === "none") return false;
	return part === "middle" || (positive ? part === "start" : part === "end");
}

// Rebuilds Java ChainDriveBlock.PART from compatible perpendicular neighbors.
// Existing connection direction wins so adding a crossing run cannot silently
// turn an established chain; otherwise the deterministic axis order matches a
// stable updateShape pass.
export function resolvedChainDriveState({ axis, connectionAxis, neighbors = [] }) {
	if (!AXES.includes(axis)) throw new TypeError("Chain-drive axis must be x, y, or z");
	const compatible = neighbors.filter(neighbor => CHAIN_DRIVE_TYPES.has(neighbor.typeId)
		&& neighbor.offsetAxis !== axis
		&& neighbor.axis !== neighbor.offsetAxis
		&& (neighbor.part === "none" || neighbor.connectionAxis === neighbor.offsetAxis));
	const axes = [...new Set(compatible.map(neighbor => neighbor.offsetAxis))];
	const selected = axes.includes(connectionAxis) && connectionAxis !== axis ? connectionAxis
		: AXES.find(candidate => candidate !== axis && axes.includes(candidate))
			?? (AXES.includes(connectionAxis) && connectionAxis !== axis ? connectionAxis : DEFAULT_CONNECTION_AXIS[axis]);
	const selectedNeighbors = compatible.filter(neighbor => neighbor.offsetAxis === selected);
	const positive = selectedNeighbors.some(neighbor => neighbor.positive);
	const negative = selectedNeighbors.some(neighbor => !neighbor.positive);
	const part = positive && negative ? "middle" : positive ? "start" : negative ? "end" : "none";
	return { axis, connectionAxis: selected, part };
}

export function chainDrivePermutationStates(states, next) {
	return {
		...states,
		"createbedrock:chain_connection_axis": next.connectionAxis,
		"createbedrock:chain_part": next.part
	};
}
