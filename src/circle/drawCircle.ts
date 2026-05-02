import type { IVector } from "../IVector";
import { fillCircle } from "./fillCircle";
import { strokeCircle } from "./strokeCircle";

export function drawCircle(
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

	fillCircle(context, center, radius);
	strokeCircle(context, center, radius);
}
