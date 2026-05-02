export function clear(context: CanvasRenderingContext2D) {
	const canvas = context.canvas;
	context.clearRect(0, 0, canvas.width, canvas.height);
}
