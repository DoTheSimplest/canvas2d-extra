import type { IVector } from "../IVector";

export function circle(
	context: CanvasRenderingContext2D,
	center: IVector,
	radius: number,
) {
	context.arc(center.x, center.y, radius, 0, 2 * Math.PI);
}
