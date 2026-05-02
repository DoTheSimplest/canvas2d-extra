import type { IVector } from "../IVector";
import { circle } from "./circle";

export function strokeCircle(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.beginPath();
	circle(context, center, size);
	context.stroke();
}
