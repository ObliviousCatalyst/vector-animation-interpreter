import { dotnet } from "./wasm/dotnet.js"
import type { AsyncVoid, VoidAction } from "./typedefs.js";

export interface DotnetExports {
	VasLexer: VoidAction<string, VoidAction>,
	Test: AsyncVoid,
}

const { setModuleImports, getAssemblyExports, getConfig } = await dotnet
    .withDiagnosticTracing(false)
    .withApplicationArgumentsFromQuery()
    .create();

setModuleImports('main.js', {
	window: {
		location: {
			href: () => globalThis.window.location.href
		}
	}
});


setModuleImports("frontend-utils", {
	print: (str: string) => { console.log(str) }
})

const config = getConfig();
const exports = await getAssemblyExports(config.mainAssemblyName!);
// const text = exports.MyClass.Greeting();
// console.log(text);

// document.getElementById('out')!.innerHTML = text;
// await dotnet.runMainAndExit();

export const dotnetStatic : DotnetExports = exports.JSInterop