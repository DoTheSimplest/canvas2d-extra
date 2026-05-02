import type { IVector } from "../IVector";

export function circle(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.arc(center.x, center.y, size, 0, 2 * Math.PI);
}
