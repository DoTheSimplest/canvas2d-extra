import { assert, describe, it } from "vitest";
import { drawArrow } from "../src/drawArrow";
import { TestCanvas } from "./TestCanvas";

describe(drawArrow, () => {
	it("draws arrow", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawArrow(context, {
			start: { x: 50, y: 50 },
			end: { x: 200, y: 50 },
			headLength: 50,
		});
		document.body.appendChild(canvas);
	});

	it("strokes arrow ", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawArrow(context, {
			start: { x: 50, y: 50 },
			end: { x: 200, y: 50 },
			headLength: 50,
			strokeHead: true,
		});
		document.body.appendChild(canvas);
	});

	it("draws arrow with bezier", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawArrow(context, {
			start: { x: 50, y: 50 },
			end: { x: 200, y: 50 },
			control: {
				start: { x: 10, y: 50 },
				end: { x: -10, y: 50 },
			},
			headLength: 50,
		});
		document.body.appendChild(canvas);
	});
});
