import type { IVector } from "../IVector";
import { path } from "./path";

export function strokePath(
	context: CanvasRenderingContext2D,
	points: (IVector | null)[],
) {
	context.beginPath();
	path(context, points);
	context.stroke();
}
