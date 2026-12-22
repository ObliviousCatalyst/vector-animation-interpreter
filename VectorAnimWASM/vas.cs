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
				attributeDef,
				childDef,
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

			defAttribute,
			defChild,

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
			public string? tag { get; init; }
		}

		public readonly struct Token <ValueType> : IToken {
			public TokenType type { get; init; }
			public string? tag { get; init; }
			public ValueType? value { get; init; }
		}

		public static NotImplementedException PlannedFeature (string feature) {
			return new NotImplementedException($"the \"{feature}\" token is reserved for potential features that have not been implemented yet");
		}

		public static DynamicArray<IToken> Tokenize (string file) {
			DynamicArray<IToken> tokens = [];
			ContextTracker context = new();
			int filePointer = 0;
			string tagCache = "";
			string stringCache = "";
			int iterations = 0;

			Utils.DebugPrint(file);

			void clearCaches () {
				tagCache = "";
				stringCache = "";
			}

			char getCurrentChar () {
				Utils.DebugPrint("fp-fl", filePointer, file.Length);
				if (filePointer >= file.Length) {
					return '\0';
				}
				return file[filePointer];
			}

			#pragma warning disable CS8321 // Local function is declared but never used
			char getChar (int offset) {
				return file[filePointer + offset];
			}
			#pragma warning restore CS8321 // Local function is declared but never used

			void checkDefHead () {
				switch (getCurrentChar()) {
					case '!':
						throw PlannedFeature("!(modifier)");

					case '@':
						context.scope = ContextTracker.ContextScope.propTag;
						context.general.Push(ContextTracker.ContextGeneral.attributeDef);
					break;

					case '#': 
						context.scope = ContextTracker.ContextScope.propTag;
						context.general.Push(ContextTracker.ContextGeneral.childDef);
					break;

					case '$':
						throw PlannedFeature("$");
					
					case '~':
						throw PlannedFeature("~");

					case '}':
						tokens.Push(new Token<int> {
							type = TokenType.closeScope,
						});
						context.general.Pop();
					break;
				}
				filePointer++;
			}

			void prepareHeadTag () {
				if (SpecialChars.IsSpecial(getCurrentChar())) {
					context.scope = ContextTracker.ContextScope.propInter;
					return;
				}
				tagCache += getCurrentChar();
				filePointer++;
			}

			void prepareDefHead () {
				switch (getCurrentChar()) {
					case '\"':
						filePointer++;
						while (getCurrentChar() != '\"') {
							stringCache += getCurrentChar();
							filePointer++;
						}
					break;

					case '>':
						filePointer++;
						if (getCurrentChar() == '>') {
							writeDefHead();
							context.scope = ContextTracker.ContextScope.property;
						}
					break;

					case '{':
						tokens.Push(new Token<int> {
							type = TokenType.openScope,
						});
						context.scope = ContextTracker.ContextScope.standard;
					break;
				}
				filePointer++;
			}

			void writeDefHead () {
				TokenType tType = context.general.GetLastItem() switch {
					ContextTracker.ContextGeneral.attributeDef => TokenType.defAttribute,
					ContextTracker.ContextGeneral.childDef => TokenType.defChild,
					_ => TokenType.undefined,
				};
				tokens.Push(new Token<string> {
					type = tType,
					tag = tagCache,
					value = stringCache,
				});
				clearCaches();
			}
			
			void mainSwitch () {
				// Utils.DebugPrint(filePointer);
				switch (context.scope) {
					case ContextTracker.ContextScope.standard:
						checkDefHead(); 
					break;

					case ContextTracker.ContextScope.propTag:
						prepareHeadTag();
					break;

					case ContextTracker.ContextScope.propInter:
						prepareDefHead();
					break;
				}
				iterations++;
				Utils.DebugPrint("iter", iterations);
				Utils.DebugPrint("fp", filePointer);
				Utils.DebugPrint("ctx", context.scope);
				Utils.DebugPrint("char", getCurrentChar());
			}
					
			while (filePointer < file.Length && iterations < (file.Length * 1.2f)) mainSwitch();
			
			return tokens;
		}

		
	}
	

	public static class Parser {
		public class SyntaxTreeModule {
			public DynamicArray<SyntaxTreeModule> modules = [];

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