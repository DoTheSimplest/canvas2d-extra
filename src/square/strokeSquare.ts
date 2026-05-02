import type { IVector } from "../IVector";

export function strokeSquare(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.strokeRect(center.x - size / 2, center.y - size / 2, size, size);
}
