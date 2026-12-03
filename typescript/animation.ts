import type { Action, VoidAction, AsyncAction, AsyncVoid, Nullable } from "./typedefs.js"
import { fallbackVoid } from "./constants.js"

enum Modes {
	canvas2d,
	webgpu,
}

export class Animation {
	static readonly Modes: typeof Modes = Modes

	// static modesarr = Object.freeze([CanvasContext.modes.canvas2d, CanvasContext.modes.webgpu])
	
	#mode: Modes

	get mode () {
		return this.#mode
	}

	get modeName () {
		return Modes[this.#mode]
	}

	#canvas: HTMLCanvasElement

	get canvas (): HTMLCanvasElement {
		return this.#canvas
	}	
	
	#canvas2d?: CanvasRenderingContext2D
	#webgpu?: RenderingContext

	get canvas2d (): CanvasRenderingContext2D | undefined {
		return this.#canvas2d
	}

	get webgpu (): RenderingContext | undefined {
		return this.#webgpu
	}

	constructor (canvas: HTMLCanvasElement, mode: Modes) {
		this.#canvas = canvas
		this.#mode = mode
		switch (mode) {
			case Modes.canvas2d:
				this.#canvas2d = this.#canvas.getContext("2d") ?? undefined
			break

			case Modes.webgpu: 
				this.#webgpu = this.#canvas.getContext("webgpu") ?? undefined
			break
		}
	}
}