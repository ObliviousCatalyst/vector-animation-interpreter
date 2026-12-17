public static class Utils {
	public static bool debugMode = false;
	
	public static void DebugPrint (params object?[] objects) {
		if (debugMode) {
			Console.Write("debug: ");
			foreach (object? obj in objects) {
				Console.Write(obj?.ToString());
				Console.Write('\t');
			}
			Console.WriteLine();
		}
	}
}