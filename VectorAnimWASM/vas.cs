namespace VectorAnimation;

public static class VAS {
	public static class Lexer {
		public static class SpecialChars {
			public static readonly char[] 
			whitespace = [' ', '\t', '\n'                                    ],
			separators = [',', '.' , ':', ';', '|'                           ],
			initiators = ['!', '@' , '#', '$', '~'                           ],
			operators  = ['%', '&' , '+', '-', '*', '/', '\\'                ],
			delimiters = ['(', ')' , '[', ']', '{', '}', '\"', '\'', '>', '<'];
			
			public static bool CheckInGroup (char input, char[] group) {
				bool result = false;
				foreach (char character in group) {
					if (input == character) {
						result = true;
					}
				}
				return result;
			}

			public static bool IsWhitespace (char input) {
				return CheckInGroup(input, whitespace);
			}

			public static bool IsSeparator (char input) {
				return CheckInGroup(input, separators);
			}

			public static bool IsInitiator (char input) {
				return CheckInGroup(input, initiators);
			}

			public static bool IsOperator (char input) {
				return CheckInGroup(input, operators);
			}

			public static bool IsDelimiter (char input) {
				return CheckInGroup(input, delimiters);
			}

			public static bool IsSpecial (char input) {
				return IsWhitespace(input) || IsSeparator(input) || IsInitiator(input) || IsOperator(input) || IsDelimiter(input);
			}
		} 
		
		public class ContextTracker {
			public enum ContextGeneral {
				topLevel,
				resourceDef,
				instructionDef,
			}

			public enum ContextScope {
				standard,
				property,
				propTag,
				propInter,
				
				nameString,
				stdString,

				collection,
			}

			public DynamicArray<ContextGeneral> general = [ContextGeneral.topLevel];
			public ContextScope scope = ContextScope.standard;

			public void Reset () {
				general = [ContextGeneral.topLevel];
				scope = ContextScope.standard;
			}
		}

		public enum TokenType {
			undefined,

			defResource,
			defDraw,

			value,

			openCollection,
			closeCollection,

			openScope,
			closeScope,
		}

		public enum ResourceDefType {
			placeholder
		}

		public enum DrawDefType {
			path,
			reg,
		}

		public interface IToken {
			public TokenType type { get; init; }
			public string? name { get; init; }
		}

		public struct Token <ValueType> : IToken {
			public TokenType type { get; init; }
			public string? name { get; init; }
			public ValueType? value { get; init; }
		}

		public static NotImplementedException PlannedFeature (string feature) {
			return new NotImplementedException($"the \"{feature}\" token is reserved for potential features that have not been implemented yet");
		}

		public static DynamicArray<IToken> Tokenize (string file) {
			DynamicArray<IToken> tokens = [];
			int pt = 0;

			ContextTracker context = new();

			string charCache = "";

			void checkDefHead (char c) {
				switch (c) {
					case '!':
						throw PlannedFeature("!(modifier)");

					case '@':
						context.scope = ContextTracker.ContextScope.propInter;
						context.general.Push(ContextTracker.ContextGeneral.resourceHead);
					break;

					case '#': 
						context.scope = ContextTracker.ContextScope.propInter;
						context.general.Push(ContextTracker.ContextGeneral.instructionHead);
					break;

					case '$':
						throw PlannedFeature("$");
					
					case '~':
						throw PlannedFeature("~");
				}
			}
			
			while (pt < file.Length) {
				char currentChar = file[pt];
				switch (context.scope) {
					case ContextTracker.ContextScope.standard:
						checkDefHead(currentChar); 
					break;
					
					
				}
			}
			
			return tokens;
		}

		
	}
	

	public static class Parser {
		public class SyntaxTreeModule {
			public DynamicArray<SyntaxTreeModule> modules = new();

			public SyntaxTreeModule? this[int index] {
				get {
					return modules[index];
				}

				set {
					modules[index] = value;
				}
			}
			
		}

		public class SyntaxTree /*: StdDynamic */ {
			public SyntaxTree (string[] tokens) {
				
			}
		}
	}
}