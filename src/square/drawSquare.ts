import type { IVector } from "../IVector";
import { fillSquare } from "./fillSquare";
import { strokeSquare } from "./strokeSquare";

export function drawSquare(
	context: CanvasRenderingContext2D,
	center: IVector,
	radius: number,
	options?: {
		fill?: string | CanvasGradient | CanvasPattern;
		stroke?: string | CanvasGradient | CanvasPattern;
		lineWidth?: number;
	},
) {
	const fillStyle = options?.fill;
	const strokeStyle = options?.stroke;
	const lineWidth = options?.lineWidth;

	if (fillStyle) context.fillStyle = fillStyle;
	if (strokeStyle) context.strokeStyle = strokeStyle;
	if (lineWidth) context.lineWidth = lineWidth;

	fillSquare(context, center, radius);
	strokeSquare(context, center, radius);
}
