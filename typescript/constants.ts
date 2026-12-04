import type { Action,  VoidAction } from "./typedefs.ts"

export const fallbackVoid: VoidAction<any> = () => console.error("function was not defined")

export async function fetchText (path: string) {
	let res = await fetch(path)
	return await res.text()
}