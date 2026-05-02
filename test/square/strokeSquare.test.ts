import { assert, describe, it } from "vitest";
import { strokeSquare } from "../../src/square/strokeSquare";
import { TestCanvas } from "../TestCanvas";

describe(strokeSquare, () => {
	it("strokes square", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		strokeSquare(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
});
