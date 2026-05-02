export interface IVector {
	x: number;
	y: number;
}

export function fillSquare(
	context: CanvasRenderingContext2D,
	center: IVector,
	size: number,
) {
	context.fillRect(center.x - size / 2, center.y - size / 2, size, size);
}
