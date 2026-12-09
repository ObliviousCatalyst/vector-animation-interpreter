using VectorAnimation;

public static partial class JSInterop {
	[JSImport("print", "frontend-utils")]
	public static partial void JSPrint (string text);

	[JSExport]
	public static void Test () {
		JSPrint("hello from C#");
		// var t = VAS.Lexer.Tokenize(
		// 	"""
		// 	#ex "example" {
			
		// 	}

		// 	"""
		// );
		// var tt = $"{t[0]?.type}:{t[0]?.tag}";
		// JSPrint(tt);
	}

	[JSExport]
	public static void VasLexer (string vasText, [JSMarshalAs<JSType.Function<JSType.String>>] Action<string> pseudoReturn) {

	}
}