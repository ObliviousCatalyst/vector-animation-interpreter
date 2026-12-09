using VectorAnimation;

public static partial class JSInterop {
	[JSImport("print", "frontend-utils")]
	public static partial void JSPrint (string text);

	[JSExport]
	public static void VasLexer (string vasText, [JSMarshalAs<JSType.Function<JSType.String>>] Action<string> pseudoReturn) {

	}
}