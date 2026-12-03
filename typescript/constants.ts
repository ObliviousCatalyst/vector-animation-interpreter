import type { Action,  VoidAction } from "./typedefs.ts"

export const fallbackVoid: VoidAction<any> = () => console.error("function was not defined")