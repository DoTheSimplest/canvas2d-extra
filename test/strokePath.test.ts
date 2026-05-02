import { assert, describe, it } from "vitest";
import { strokePath } from "../src/strokePath";
import { TestCanvas } from "./TestCanvas";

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
});
