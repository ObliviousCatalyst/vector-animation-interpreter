using System.Runtime.InteropServices.JavaScript;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;

namespace VectorAnimation;

public static partial class JSInterop {

	public class JSONMessage (params string[] type) {
		public string[] msgType = type;
		public object? data;
	}

	[JSExport]
	[return: JSMarshalAs<JSType.Function<JSType.String>>]
	public static Action<string> NewVectorAsset ([JSMarshalAs<JSType.Function<JSType.String>>] Action<string> signal) {
		AnimationModule.Methods methods = new() {
			DrawPoly = (floats) => {
				
				signal(JsonSerializer.Serialize(new JSONMessage("drawPoly") {
					data = floats
				}));
			}
		};
		AnimationModule ani = new(60, methods);
		return (jsonString) => {
			
		};
	}

	// [JSExport]
	// [return: JSMarshalAs<JSType.Function>]
	// public static Action GetHOF () {

	// }

	// public static void GiveHOF (Action higherOrderFunction) {

	// }
}