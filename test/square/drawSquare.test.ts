import { assert, describe, it } from "vitest";
import { drawSquare } from "../../src/square/drawSquare";
import { TestCanvas } from "../TestCanvas";

describe(drawSquare, () => {
	it("draws square", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		context.fillStyle = "blue";
		context.strokeStyle = "red";
		drawSquare(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
	it("draws square with fill style and stroke style", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawSquare(context, { x: 100, y: 100 }, 100, {
			fill: "skyblue",
			stroke: "orange",
		});
		document.body.appendChild(canvas);
	});

	it("draws square with lineWidth", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawSquare(context, { x: 100, y: 100 }, 100, {
			fill: "skyblue",
			stroke: "orange",
			lineWidth: 10,
		});
		document.body.appendChild(canvas);
	});
});
