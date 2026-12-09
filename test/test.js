import { SimplePoly, ColorMode } from "../build/basic.js"
import { VectorAnimation } from "../build/animation.js"
/**
 * @type {VectorAnimation}
 */
let anim = document.getElementById("test-anim")

let poly = new SimplePoly(5, 600, 0, { 
	mode: ColorMode.rgb8,
	r: 255,
	g: 0,
	b: 0,
	a: 255,
})

let polar = poly.generatePolarPath()
let path = polar.toPolyPath()


// anim.drawPoly(path.vertices)

window.expath = path
