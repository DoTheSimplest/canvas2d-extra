import type { IVector } from "../IVector";
import { fillCircle } from "./fillCircle";
import { strokeCircle } from "./strokeCircle";

export function drawCircle(
	context: CanvasRenderingContext2D,
	center: IVector,
	radius: number,
) {
	fillCircle(context, center, radius);
	strokeCircle(context, center, radius);
}
