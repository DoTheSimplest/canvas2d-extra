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

export function add(a: IVector, b: IVector) {
	return { x: a.x + b.x, y: a.y + b.y };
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

export function addScaledVectorMut(a: IVector, b: IVector, scalar: number) {
	a.x += b.x * scalar;
	a.y += b.y * scalar;
	return a;
}

export function distanceBetween(a: IVector, b: IVector) {
	const dx = a.x - b.x;
	const dy = a.y - b.y;
	return Math.sqrt(dx * dx + dy * dy);
}

export function cubicBezierCurve(
	p0: IVector,
	p1: IVector,
	p2: IVector,
	p3: IVector,
	t: number,
): IVector {
	const result = { x: 0, y: 0 };
	addScaledVectorMut(result, p0, (1 - t) * (1 - t) * (1 - t));
	addScaledVectorMut(result, p1, 3 * (1 - t) * (1 - t) * t);
	addScaledVectorMut(result, p2, 3 * (1 - t) * t * t);
	addScaledVectorMut(result, p3, t * t * t);
	return result;
}

export function cubicBezierCurveVelocity(
	p0: IVector,
	p1: IVector,
	p2: IVector,
	p3: IVector,
	t: number,
): IVector {
	const result = { x: 0, y: 0 };
	const c0 = 3 * (1 - t) * (1 - t);
	const c1 = 6 * (1 - t) * t;
	const c2 = 3 * t * t;
	addScaledVectorMut(result, p0, -c0);
	addScaledVectorMut(result, p1, c0 - c1);
	addScaledVectorMut(result, p2, c1 - c2);
	addScaledVectorMut(result, p3, c2);
	return result;
}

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
