using VectorAnimation.utils;
// using vector_animation.FlexibleVectors;
// using System.Reflection;

namespace VectorAnimation;

public static class GlobalAnimations {
	private static DynamicArray<AnimationModule> animations = new();
	
	public static AnimationModule NewAnimMod (/*AnimodMethods*/ Dictionary<string, Action> methods) {
		animations.Push(new());
		return animations.GetLastItem()!;
	}
}



public class AnimationModule {
	public static readonly Dictionary<string,Type> functionTypes = [];
	
	public class Methods {
		public static class Util {
			public static Type GetActionType (string name) {
				return (typeof(Methods).GetField(name)?.FieldType) ?? typeof(Action);
			}
		}

		public Action<float[]> DrawPoly = (float[] floats) => {};
	}

	public ulong frame = 0;
	public uint frameRate;

	public Action<float[]> DrawPoly;

	public AnimationModule (uint framerate, Methods methods) {
		frameRate = framerate;
		DrawPoly = methods.DrawPoly;
	}

	public AnimationModule (Methods methods): this(60, methods) {}
		
	public AnimationModule (): this(new()) {}

	public void Play () {
		
	}
}