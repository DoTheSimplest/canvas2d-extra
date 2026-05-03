import type { IVector } from "./IVector";

export function rotateMut(vector: IVector, angle: number) {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	const { x, y } = vector;
	vector.x = c * x - s * y;
	vector.y = s * x + c * y;
	return vector;
}

export function getLength(vector: IVector) {
	return Math.sqrt(vector.x * vector.x + vector.y * vector.y);
}

export function normalizeMut(vector: IVector) {
	const l = getLength(vector);
	vector.x /= l;
	vector.y /= l;
	return vector;
}

export function sub(a: IVector, b: IVector) {
	return { x: a.x - b.x, y: a.y - b.y };
}
export function clone(v: IVector) {
	return { x: v.x, y: v.y };
}
export function copy(result: IVector, v: IVector) {
	result.x = v.x;
	result.y = v.y;
}
export function multiplyScalarMut(vector: IVector, scalar: number) {
	vector.x *= scalar;
	vector.y *= scalar;
	return vector;
}

export function drawArrow(
	context: CanvasRenderingContext2D,
	options: {
		start: IVector;
		end: IVector;
		headLength?: number;
		strokeHead?: boolean;
	},
) {
	const { start, end } = options;
	context.beginPath();
	context.moveTo(start.x, start.y);
	context.lineTo(end.x, end.y);
	context.stroke();

	// Head
	const headLength = options?.headLength ?? 20;
	const headAngle = Math.PI / 12;
	const start2EndScaled = multiplyScalarMut(
		normalizeMut(sub(end, start)),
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
