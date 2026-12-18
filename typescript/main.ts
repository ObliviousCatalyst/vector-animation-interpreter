import type { DotnetExports } from "./wasmload.js"

import { dotnetStatic } from "./wasmload.js"
import { VectorAnimation } from "./animation.js"
import { fetchText } from "./constants.js"
import { Canvas2D, WebGPUCanvas } from "./canvas.js"

import cssDefault from "./assets/default.css" with { type: "css" }


customElements.define("canvas-2d", Canvas2D)
customElements.define("webgpu-canvas", WebGPUCanvas)
customElements.define("vector-animation", VectorAnimation)


document.adoptedStyleSheets.push(cssDefault)

// await dotnetStatic.Test()

console.log("ran test")