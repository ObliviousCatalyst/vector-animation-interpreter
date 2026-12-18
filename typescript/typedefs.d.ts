export type Nullable <T> = T | null

declare const UnsetSymbol : unique symbol
export type Unset = typeof UnsetSymbol

// please god forgive me for the syntactic abomination i have created and deliver me from ternary chains forevermore
export type Action <
	Return,
	Param1 = Unset,
	Param2 = Unset,
	Param3 = Unset, 
	Param4 = Unset,
> = 
	Param1 extends Unset
	? () => Return

	: Param2 extends Unset
	? (
		param1: Param1
	) => Return

	: Param3 extends Unset
	? (
		param1 : Param1,
		param2 : Param2,
	) => Return

	: Param4 extends Unset
	? (
		param1 : Param1,
		param2 : Param2,
		param3 : Param3,
	) => Return
	
	: (
		param1: Param1, 
		param2: Param2, 
		param3: Param3, 
		param4: Param4,
	) => Return
// end ternary

export type VoidAction <
	Param1 = Unset,
	Param2 = Unset,
	Param3 = Unset,
	Param4 = Unset,
> = Action<void, Param1, Param2, Param3, Param4>
 

export type AsyncAction<
	Return,
	Param1 = Unset,
	Param2 = Unset,
	Param3 = Unset,
	Param4 = Unset,
> = Action<Promise<Return>, Param1, Param2, Param3, Param4>

export type AsyncVoid <
	Param1 = Unset,
	Param2 = Unset,
	Param3 = Unset,
	Param4 = Unset,
> = AsyncAction<void ,Param1, Param2, Param3, Param4>