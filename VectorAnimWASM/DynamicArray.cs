namespace VectorAnimation;

public class DynamicArray <mainType> {
	public int length {
		get {
			return internalArray.Length;
		}
	}
	
	public bool
	fixedSize = false,
	oobAsNull = false;
	protected mainType?[] internalArray;

	public DynamicArray () {
		internalArray = [];
	}

	public DynamicArray (params mainType?[] initialArray) {
		internalArray = initialArray;
	}

	public DynamicArray (mainType?[] initialArray, bool isFixed, bool returnOobAsNull) {
		internalArray = initialArray;
		fixedSize = isFixed; 
		oobAsNull = returnOobAsNull;
	}

	public mainType? this[int index] {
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

	public mainType? GetLastItem () {
		return this[GetLastFilledIndex()];
	}

	public void Push (mainType? item) {
		int last = GetLastOpenIndex();
		if (last == internalArray.Length) {
			Extend();
		}
		internalArray[last] = item;
	}

	public mainType? Pop () {
		int last = GetLastOpenIndex();
		mainType? temp = internalArray[last];
		internalArray[last] = default;
		return temp;
	}

	public mainType?[] ExtractNullableStructArray () {
		return (mainType?[]) internalArray.Clone();
	}

	public mainType[] ExtractStructArray () {
		mainType[] arr = [];
		Array.Resize(ref arr, internalArray.Length);
		for (int pt = 0; pt < internalArray.Length; pt++) {
			if (internalArray[pt] == null) {
				arr[pt] = default!;
			}
			else {
				arr[pt] = internalArray[pt]!;
			}
		}
		return arr;
	}
}