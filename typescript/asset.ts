import type { Coordinate, PolarCoordinate } from "./basic.js"
import { Instruction, ComplexInstruction, DefineInstruction, DrawInstruction } from "./basic.js"

export class VectorAsset {
	name? : string
	instructions : ComplexInstruction[] = []

	constructor () {
		
	}
}