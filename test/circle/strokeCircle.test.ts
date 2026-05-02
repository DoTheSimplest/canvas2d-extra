import { assert, describe, it } from "vitest";
import { strokeCircle } from "../../src/circle/strokeCircle";
import { TestCanvas } from "../TestCanvas";

describe(strokeCircle, () => {
	it("strokes circle", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		strokeCircle(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
});
