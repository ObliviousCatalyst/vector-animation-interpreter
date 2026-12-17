import type { DotnetExports } from "./wasmload.js"

import { dotnetStatic } from "./wasmload.js"
import { VectorAnimation } from "./animation.js"
import { fetchText } from "./constants.js"

console.log("t1")
customElements.define("vector-animation", VectorAnimation)

// console.log("t2")
// export const stylesheet = document.createElement("style")

// console.log("t3")
// // stylesheet.innerText = await fetchText("./build/assets/default.css").catch()
// console.log("t4")
// document.head.appendChild(stylesheet)
// console.log("t5")

await dotnetStatic.Test()

console.log("ran test")