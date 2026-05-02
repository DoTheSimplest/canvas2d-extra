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
	},
) {
	const fillStyle = options?.fill;
	const strokeStyle = options?.stroke;

	if (fillStyle) context.fillStyle = fillStyle;
	if (strokeStyle) context.strokeStyle = strokeStyle;

	fillCircle(context, center, radius);
	strokeCircle(context, center, radius);
}
