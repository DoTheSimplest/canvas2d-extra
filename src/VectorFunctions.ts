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
