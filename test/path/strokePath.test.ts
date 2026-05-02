import { assert, describe, it } from "vitest";
import { strokePath } from "../../src/path/strokePath";
import { TestCanvas } from "../TestCanvas";

describe(strokePath, () => {
	it("strokes path", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		strokePath(context, [
			{ x: 100, y: 100 },
			{ x: 200, y: 100 },
			{ x: 200, y: 200 },
		]);
		document.body.appendChild(canvas);
	});

	it("strokes path", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		strokePath(context, [
			{ x: 100, y: 100 },
			{ x: 200, y: 100 },
			null,
			{ x: 200, y: 200 },
			{ x: 100, y: 200 },
			null,
			{ x: 150, y: 100 },
			{ x: 150, y: 200 },
		]);
		document.body.appendChild(canvas);
	});
});
