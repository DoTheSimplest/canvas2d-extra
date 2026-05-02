import { assert, describe, it } from "vitest";
import { clear } from "../src/clear";
import { fillSquare } from "../src/square/fillSquare";
import { TestCanvas } from "./TestCanvas";

describe(clear, () => {
	it("clears canvas", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		fillSquare(context, { x: 100, y: 100 }, 100);
		clear(context);
		document.body.appendChild(canvas);
	});
});
