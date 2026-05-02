import type { IVector } from "../IVector";

export function path(
	context: CanvasRenderingContext2D,
	points: (IVector | null)[],
) {
	let moveTo = false;
	for (const point of points) {
		if (!point) {
			moveTo = true;
			continue;
		}

		if (moveTo) {
			context.moveTo(point.x, point.y);
			moveTo = false;
		} else {
			context.lineTo(point.x, point.y);
		}
	}
}
