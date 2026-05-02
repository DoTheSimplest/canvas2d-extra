import { assert, describe, it } from "vitest";
import { drawCircle } from "../../src/circle/drawCircle";
import { TestCanvas } from "../TestCanvas";

describe(drawCircle, () => {
	it("draws circle", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		context.fillStyle = "blue";
		context.strokeStyle = "red";
		drawCircle(context, { x: 100, y: 100 }, 100);
		document.body.appendChild(canvas);
	});
	it("draws circle with fill style and stroke style", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawCircle(context, { x: 100, y: 100 }, 100, {
			fill: "skyblue",
			stroke: "orange",
		});
		document.body.appendChild(canvas);
	});

	it("draws circle with lineWidth", () => {
		document.body.innerHTML = "";
		const canvas = TestCanvas();
		const context = canvas.getContext("2d");
		assert(context);
		drawCircle(context, { x: 100, y: 100 }, 100, {
			fill: "skyblue",
			stroke: "orange",
			lineWidth: 10,
		});
		document.body.appendChild(canvas);
	});
});
