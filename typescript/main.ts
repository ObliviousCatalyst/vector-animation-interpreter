import type { DotnetExports } from "./wasmload.js"

import { dotnetStatic } from "./wasmload.js"
import { VectorAnimation } from "./animation.js"
import { fetchText } from "./constants.js"

customElements.define("vector-animation", VectorAnimation)

export const stylesheet = document.createElement("style")
stylesheet.innerText = await fetchText("default.css")
document.head.appendChild(stylesheet)