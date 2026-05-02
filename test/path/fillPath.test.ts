import { assert, describe, it } from "vitest";
import { fillPath } from "../../src/path/fillPath";
import { TestCanvas } from "../TestCanvas";

describe(fillPath, () => {
	it("fills path", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		fillPath(context, [
			{ x: 100, y: 100 },
			{ x: 200, y: 100 },
			{ x: 200, y: 200 },
		]);
		document.body.appendChild(canvas);
	});

	it("fills path", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		fillPath(context, [
			{ x: 100, y: 100 },
			{ x: 200, y: 100 },
			{ x: 200, y: 200 },
			null,
			{ x: 100, y: 200 },
			{ x: 200, y: 300 },
			{ x: 100, y: 300 },
		]);
		document.body.appendChild(canvas);
	});
});
