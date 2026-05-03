import type { IVector } from "./IVector";
import {
	add,
	clone,
	cubicBezierCurveVelocity,
	distanceBetween,
	getLength,
	multiplyScalarMut,
	normalizeMut,
	rotateMut,
	sub,
} from "./VectorFunctions";

function getBezierEndDir(options: {
	start: IVector;
	end: IVector;
	control: { start: IVector; end: IVector };
	headLength: number;
}) {
	const { start, end, control, headLength } = options;
	const p1 = add(start, control.start);
	const p2 = add(end, control.end);
	const maxCurveLength =
		getLength(control.start) + distanceBetween(p1, p2) + getLength(control.end);
	const minCurveLength = distanceBetween(start, end);
	const approximatedCurveLength = (minCurveLength + maxCurveLength) / 2;
	const t = 1 - Math.min(headLength / approximatedCurveLength, 1) / 2;

	return normalizeMut(cubicBezierCurveVelocity(start, p1, p2, end, t));
}

export function drawArrow(
	context: CanvasRenderingContext2D,
	options: {
		start: IVector;
		end: IVector;
		headLength?: number;
		strokeHead?: boolean;
		control?: { start: IVector; end: IVector };
	},
) {
	const { start, end, control } = options;
	context.beginPath();
	context.moveTo(start.x, start.y);
	if (control) {
		context.bezierCurveTo(
			start.x + control.start.x,
			start.y + control.start.y,
			end.x + control.end.x,
			end.y + control.end.y,
			end.x,
			end.y,
		);
	} else {
		context.lineTo(end.x, end.y);
	}
	context.stroke();

	// Head
	const headLength = options?.headLength ?? 20;
	const headAngle = Math.PI / 12;
	const start2EndScaled = multiplyScalarMut(
		control
			? getBezierEndDir({ start, end, control, headLength })
			: normalizeMut(sub(end, start)),
		headLength,
	);
	const leftHeadEdge = rotateMut(clone(start2EndScaled), headAngle);
	const rightHeadEdge = rotateMut(clone(start2EndScaled), -headAngle);

	if (options.strokeHead) {
		//stroke
		context.beginPath();
		context.moveTo(end.x, end.y);
		context.lineTo(end.x - leftHeadEdge.x, end.y - leftHeadEdge.y);
		context.moveTo(end.x, end.y);
		context.lineTo(end.x - rightHeadEdge.x, end.y - rightHeadEdge.y);
		context.stroke();
	} else {
		//fill
		const headRatio = 0.85;
		context.beginPath();
		context.moveTo(end.x, end.y);
		context.lineTo(end.x - leftHeadEdge.x, end.y - leftHeadEdge.y);
		context.lineTo(
			end.x - start2EndScaled.x * headRatio,
			end.y - start2EndScaled.y * headRatio,
		);
		context.lineTo(end.x - rightHeadEdge.x, end.y - rightHeadEdge.y);
		context.lineTo(end.x, end.y);
		context.fill();
	}
}
