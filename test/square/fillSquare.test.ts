import { assert, describe, it } from "vitest";
import { fillSquare } from "../../src/square/fillSquare";
import { TestCanvas } from "../TestCanvas";

describe("fillSquare", () => {
	it("fills square", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		fillSquare(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
});
