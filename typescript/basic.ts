export interface Coordinate {
	x: number
	y: number
}

export interface PolarCoordinate {
	radius: number
	theta: number
}

export function rectToPolar (coord: Coordinate): PolarCoordinate {
	return {
		radius: Math.sqrt((coord.x ** 2) + (coord.y ** 2)),
		theta: Math.atan(coord.x / coord.y),
	}
}

export function polarToRect (coord: PolarCoordinate): Coordinate {
	return {
		x: coord.radius * Math.cos(coord.theta),
		y: coord.radius * Math.sin(coord.theta),
	}
}

export enum ColorMode {
	rgb8,
	rgba8,
	rgb16,
	rgba16,
}

export interface Color {
	mode : ColorMode
	r : number 
	g : number
	b : number
	a? : number
}

export enum Instruction {
	define,
	draw,
	break,
}

export class ComplexInstruction {
	name? : string
	instructionType : Instruction[] = []

	constructor (name?: string) {
		this.name = name
	}
}

export class DefineInstruction extends ComplexInstruction {
	constructor (name?: string) {
		super(name)
		this.instructionType[0] = Instruction.define
	}
}

export class DrawInstruction extends ComplexInstruction {
	color : Color
	constructor (color: Color, name?: string) {
		super(name)
		this.instructionType[0] = Instruction.draw
		this.color = color
	}
}

export class PolyPath extends DrawInstruction {
	vertices : Coordinate[]
	constructor (color: Color, vertices: Coordinate[], name?: string) {
		super(color, name)
		this.vertices = vertices
	}

	toPolarPath (): PolarPath {
		let pols : PolarCoordinate[] = []
		for (let vertex of this.vertices) {
			pols.push(rectToPolar(vertex))
		}
		return new PolarPath(this.color, pols)
	}
}

export class PolarPath extends DrawInstruction {
	vertices : PolarCoordinate[]
	constructor (color: Color, vertices: PolarCoordinate[], name?: string) {
		super(color, name)
		this.vertices = vertices
	}

	toPolyPath (): PolyPath {
		let rects : Coordinate[] = []
		for (let vertex of this.vertices) {
			rects.push(polarToRect(vertex))
		}
		return new PolyPath(this.color, rects)
	}
}

export class SimplePoly extends DrawInstruction {
	vertCount : number
	radius : number
	rotation: number
	
	constructor (vert: number, rad: number, rot: number , color: Color, name?: string) {
		super(color, name)
		this.vertCount = vert
		this.radius = rad
		this. rotation = rot
	}

	generatePolarPath (): PolarPath {
		let tempTheta = this.rotation
		let interval = 360 / this.vertCount
		let pol : PolarCoordinate[] = []
		for (let pt = 0; pt < this.vertCount; pt++) {
			pol.push({
				radius: this.radius,
				theta: tempTheta,
			})
			tempTheta += interval
		}
		return new PolarPath(this.color, pol)
	}
}