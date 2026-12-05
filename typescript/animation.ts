import type { Action, VoidAction, AsyncAction, AsyncVoid, Nullable } from "./typedefs.js"

import { fallbackVoid } from "./constants.js"
import { Timeline } from "./timeline.js"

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
	
	#canvas: HTMLCanvasElement

	get canvas (): HTMLCanvasElement {
		return this.#canvas
	}	
	
	#canvas2d: Nullable<CanvasRenderingContext2D> = null
	#webgpu: Nullable<RenderingContext> = null

	get canvas2d (): CanvasRenderingContext2D | undefined {
		return this.#canvas2d
	}

	get webgpu (): RenderingContext | null {
		return this.#webgpu
	}

	#drawPoly: Nullable<VoidAction<number[]>> = null
	#pause: Nullable<VoidAction> =  null
	#play: Nullable<VoidAction> = null

	get drawPoly () {
		return this.#drawPoly ?? fallbackVoid
	}

	get pause () {
		return this.#pause ?? fallbackVoid
	}

	get play () {
		return this.#play ?? fallbackVoid
	}

	#mainTimeline : Nullable<Timeline> = null

	constructor () {
		super()
		this.src = this.getAttribute("src")
		let modeKey = this.getAttribute("render") ?? "canvas2d"
		this.#renderMode = Modes[modeKey as keyof typeof Modes]
		
		this.#canvas = document.createElement("canvas")
		this.appendChild(this.#canvas)

		switch (this.#renderMode) {
			case Modes.canvas2d:
				this.#canvas2d = this.#canvas.getContext("2d")!
				this.#drawPoly = (floats: number[] = []) => {

				}
				
			break

			case Modes.webgpu: 
				this.#webgpu = this.#canvas.getContext("webgpu")!
			break
				
		}
	}
}