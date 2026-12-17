using System.Threading.Tasks;
using VectorAnimation;

public static partial class JSInterop {
	[JSImport("print", "frontend-utils")]
	public static partial void JSPrint (string text);

	[JSExport]
	public static async Task Test () {
		JSPrint("hello from C#");
		Console.WriteLine("this also works");
		Utils.debugMode = true;
		Utils.DebugPrint("why are you buying clothes at the soup store!?","fuck you!");
		await Task.Yield();
		var t = VAS.Lexer.Tokenize(
			"""
			#ex "example" {
			
			}

			"""
		);
		Utils.DebugPrint(t);
		// var tt = $"{t[0]?.type}:{t[0]?.tag}";
		// JSPrint(tt);
	}

	[JSExport]
	public static void VasLexer (string vasText, [JSMarshalAs<JSType.Function<JSType.String>>] Action<string> pseudoReturn) {

	}
}