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
