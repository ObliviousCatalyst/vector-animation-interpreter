using System.Collections;
using System.Diagnostics;
using System.Linq;

namespace VectorAnimation;

public class DynamicArray <MainType> : IEnumerable<MainType> {
	public int length {
		get {
			return internalArray.Length;
		}
	}
	
	public bool
	fixedSize = false,
	oobAsNull = false;
	protected MainType?[] internalArray;

	public DynamicArray () {
		internalArray = [];
	}

	public DynamicArray (params MainType?[] initialArray) {
		internalArray = initialArray;
	}

	public DynamicArray (MainType?[] initialArray, bool isFixed, bool returnOobAsNull) {
		internalArray = initialArray;
		fixedSize = isFixed; 
		oobAsNull = returnOobAsNull;
	}

	public MainType? this[int index] {
		get {
			if (oobAsNull && index >= internalArray.Length) {
				return default;
			}
			return internalArray[index];
		}

		set { 
			internalArray[index] = value;
		}
	}

	public void Extend (int newLength) {
		Array.Resize(ref internalArray, newLength);
	}

	public void Extend () {
		Extend(internalArray.Length + 1);
	}

	public int GetLastOpenIndex () {
		int ix = 0;
		for (int pt = 0; pt < internalArray.Length; pt++) {
			if (internalArray[pt] != null) {
				ix = pt + 1;
			}
		}
		return ix;
	}

	public int GetLastFilledIndex () {
		return GetLastOpenIndex() - 1;
	}

	public MainType? GetLastItem () {
		return this[GetLastFilledIndex()];
	}

	public void Push (MainType? item) {
		int last = GetLastOpenIndex();
		if (last == internalArray.Length) {
			Extend();
		}
		internalArray[last] = item;
	}
	
	/// <summary>
	/// an Alias for the Push method
	/// it's only here so that the class can implement IEnumerable
	/// </summary>
	/// <seealso cref="Push"/>
	public void Add (MainType? item) => Push(item);

	public MainType? Pop () {
		if (length < 1) {
			return default;
		}
		int last = GetLastFilledIndex();
		MainType? temp = internalArray[last];
		internalArray[last] = default;
		return temp;
	}

	/// <summary>
	/// returns a copy of the internal struct array
	/// </summary>
	public MainType?[] ToArray () {
		return (MainType?[]) internalArray.Clone();
	}

	public MainType[] ToNonNullArray () {
		MainType[] arr = [];
		Array.Resize(ref arr, internalArray.Length);
		foreach (MainType? item in internalArray) {
			if (item != null) {
				arr = [.. arr, item];
			}
		}
		return arr;
	}

	public override string ToString () {
		string str = "[\n";
		foreach (MainType? item in this) {
			string temp = item?.ToString() ?? "null";
			string wip = "";
			string[] segments = temp.Split('\n');
			foreach (string segment in segments) {
				wip += '\t';
				wip += segment;
				wip += ",\n";
			}
			str += wip;
		}
		str += ']';
		return str;
	}

	#pragma warning disable CS8616 // Nullability of reference types in return type doesn't match implemented member.
	IEnumerator<MainType?> IEnumerable<MainType>.GetEnumerator () {
		foreach (MainType? item in internalArray) {
			
			yield return item;
			
		}
	}
	#pragma warning restore CS8616 // Nullability of reference types in return type doesn't match implemented member.

	IEnumerator IEnumerable.GetEnumerator () {
		return ((IEnumerable<MainType>)this).GetEnumerator();
	}
}