import type { VoidAction, AsyncVoid } from "./typedefs.js"

export class EventEmitter {
	[key: number]: VoidAction<object> | AsyncVoid<object>

	#count : number = 0

	get count () {
		return this.#count
	}

	listen (func: VoidAction<object> | AsyncVoid<object>) {
		this[this.#count] = func
		this.#count++
	}

	async emit (msg: object) {
		for (let pt = 0; pt < this.#count; pt++) {
			this[pt](msg)
		}
	}
}