import type { IVector } from "./IVector";

export function strokePath(
	context: CanvasRenderingContext2D,
	points: IVector[],
) {
	context.beginPath();

	for (const point of points) {
		context.lineTo(point.x, point.y);
	}

	context.stroke();
}
