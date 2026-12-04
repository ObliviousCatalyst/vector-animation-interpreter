export type Nullable<T> = T | null

export type Action <
	ReturnType, 
	Param1 = undefined,
	Param2 = undefined,
	Param3 = undefined,
	Param4 = undefined,
	Param5 = undefined,
	Param6 = undefined,
> = (
	param1?: Param1,
	param2?: Param2,
	param3?: Param3,
	param4?: Param4,
	param5?: Param5,
	param6?: Param6,
) => ReturnType

export type VoidAction <
	Param1 = undefined,
	Param2 = undefined,
	Param3 = undefined,
	Param4 = undefined,
	Param5 = undefined,
	Param6 = undefined,
> = Action<void, Param1, Param2, Param3, Param4, Param5, Param6>

export type AsyncAction<
	Return,
	Param1 = undefined,
	Param2 = undefined,
	Param3 = undefined,
	Param4 = undefined,
	Param5 = undefined,
	Param6 = undefined,
> = Action<Promise<Return>, Param1, Param2, Param3, Param4, Param5, Param6>

export type AsyncVoid <
	Param1 = undefined,
	Param2 = undefined,
	Param3 = undefined,
	Param4 = undefined,
	Param5 = undefined,
	Param6 = undefined,
> = AsyncAction<void ,Param1, Param2, Param3, Param4, Param5, Param6>