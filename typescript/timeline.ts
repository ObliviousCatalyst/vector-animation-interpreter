import { BakedFrame } from "./frame.js"
import type { BakeCache } from "./frame.js"
import type { Nullable } from "./typedefs.js"

export class Timeline {
	#time: number = 0
	#bakedFrames: BakedFrame[] = []
	#bakeCache: Nullable<BakeCache> = null

	get time () {
		return this.#time
	}

	set time (val: number) {

	}

	getFrame () {

	}

	bakeAllFrames () {

	}
}