import type { IVector } from "../IVector";
import { circle } from "./circle";

export function fillCircle(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.beginPath();
	circle(context, center, size);
	context.fill();
}
