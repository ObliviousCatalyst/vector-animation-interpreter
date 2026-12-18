import { Coordinate } from "./basic.js";
import type { VoidAction } from "./typedefs.js";

export interface VACanvas extends HTMLElement {
	canvas : HTMLCanvasElement
	drawPoly : VoidAction<Coordinate[]>
}

export class Canvas2D extends HTMLElement implements VACanvas {
	canvas : HTMLCanvasElement = document.createElement("canvas")
	context : CanvasRenderingContext2D = this.canvas.getContext("2d")!
	drawPoly : VoidAction<Coordinate[]> = (coords) => {
		this.context.beginPath()
		for (let coord of coords) {
			this.context.lineTo(coord.x, coord.y)
		}
		this.context.closePath()
		this.context.fillStyle = "black"
		this.context.fill()
	}

	constructor () {
		super()
		this.appendChild(this.canvas)
	}
}

// for later
export class WebGPUCanvas extends HTMLElement implements VACanvas {
	canvas : HTMLCanvasElement = document.createElement("canvas")
	webgpu : RenderingContext = this.canvas.getContext("webgpu")!
	drawPoly : VoidAction<Coordinate[]> = (coords) => {
		throw new Error("function not implemented")
	}
}