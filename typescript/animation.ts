import type { Action, VoidAction, AsyncAction, AsyncVoid, Nullable } from "./typedefs.js"
import type { Coordinate } from "./basic.js"
import type { VACanvas } from "./canvas.js"

import { fallbackVoid } from "./constants.js"
import { Timeline } from "./timeline.js"
import { Canvas2D, WebGPUCanvas } from "./canvas.js"

enum Modes {
	canvas2d,
	webgpu,
}

export class VectorAnimation extends HTMLElement {
	static readonly Modes: typeof Modes = Modes

	src: Nullable<string>

	retrieval: string = "std-fetch"

	#renderMode: Modes

	get renderMode () {
		return this.#renderMode
	}

	get renderModeName () {
		return Modes[this.#renderMode]
	}
	
	canvas: VACanvas

	#pause: Nullable<VoidAction> =  null
	#play: Nullable<VoidAction> = null

	get pause () {
		return this.#pause ?? fallbackVoid
	}

	get play () {
		return this.#play ?? fallbackVoid
	}

	#mainTimeline : Nullable<Timeline> = null

	constructor () {
		super()
		this.src = this.getAttribute("src") ?? ""
		let modeKey = this.getAttribute("render") ?? "canvas2d"
		this.#renderMode = Modes[modeKey as keyof typeof Modes]
		
		this.canvas = new Canvas2D()
		this.appendChild(this.canvas)

		if (this.renderMode === Modes.webgpu) {
			this.canvas = new WebGPUCanvas()
		}
		
		this.appendChild(this.canvas)
	}
}