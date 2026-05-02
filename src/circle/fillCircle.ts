import type { IVector } from "../IVector";
import { circle } from "./circle";

export function fillCircle(
	context: CanvasRenderingContext2D,
	center: IVector,
	radius: number,
) {
	context.beginPath();
	circle(context, center, radius);
	context.fill();
}
