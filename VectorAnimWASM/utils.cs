using System.Diagnostics;

namespace VectorAnimation;

public static class Utils {	
	[Conditional("DEBUG")]
	public static void DebugPrint (params object?[] objects) {
		Console.Write("debug: ");
		foreach (object? obj in objects) {
			Console.Write(obj?.ToString());
			Console.Write('\t');
		}
		Console.WriteLine();
	}
}