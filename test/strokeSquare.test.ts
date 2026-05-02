import { assert, describe, it } from "vitest";
import { strokeSquare } from "../src/strokeSquare";

describe(strokeSquare, () => {
	it("strokes square", () => {
		document.body.innerHTML = "";
		const canvas = document.createElement("canvas");
		canvas.width = 300;
		canvas.height = 300;
		canvas.style.border = "solid";
		const context = canvas.getContext("2d");
		assert(context);
		strokeSquare(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
});
