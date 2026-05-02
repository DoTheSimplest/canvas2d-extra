import type { IVector } from "../IVector";

export function strokeCircle(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.beginPath();
	context.arc(center.x, center.y, size, 0, 2 * Math.PI);
	context.stroke();
}
