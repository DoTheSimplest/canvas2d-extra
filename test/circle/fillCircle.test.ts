import { assert, describe, it } from "vitest";
import { fillCircle } from "../../src/circle/fillCircle";
import { TestCanvas } from "../TestCanvas";

describe(fillCircle, () => {
	it("fills circle", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		fillCircle(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
});
