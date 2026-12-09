import fs from "node:fs"
import child from "node:child_process"
import path from "node:path"
import { parseArgs } from "node:util"

let args = parseArgs({
	args: process.argv.slice(2),
	allowNegative: true,
	tokens: true,
	options: {
		dotnet      : { type: "boolean", default: false, short: 'd', multiple: false },
		typescript  : { type: "boolean", default: false, short: 't', multiple: false },
		postPackage : { type: "boolean", default: false, short: 'p', multiple: false },
		dotnetStage : { type: "boolean", default: false, short: 's', multiple: false },
		clean       : { type: "boolean", default: false, short: 'c', multiple: false },
	}
})

if (args.values.dotnetStage) {
	args.values.dotnet = true
}

Object.freeze(args)

const deadFunc = new Function("")

if (args.values.dotnet) {
	console.log("compiling dotnet project")
	if (args.values.clean) {
		child.execSync("dotnet clean")
		child.execSync("dotnet restore")
		child.execSync("dotnet workload restore")
	}
	child.execSync("dotnet clean VectorAnimWASM")
	child.execSync("dotnet publish VectorAnimWASM", { stdio: "inherit" })
}

if (args.values.dotnetStage) {
	console.log("staging dotnet assets")
	let pathname = "./VectorAnimWASM/bin/Release/net11.0/publish/wwwroot/_framework/"
	let dir = fs.readdirSync(pathname)
	fs.mkdir("./typescript/wasm/", deadFunc)
	for (let filename of dir) {
		fs.copyFile(pathname + filename, `./typescript/wasm/${filename}`, () => console.log(`copied: ${filename}`))
	}
	let frameworkPath = "./VectorAnimWASM/wwwroot/_framework/"
	let dir2 = fs.readdirSync(frameworkPath)
	for (let filename of dir2) {
		fs.copyFile(frameworkPath + filename, `./typescript/wasm/${filename}`, () => console.log(`copied: ${filename}`))
	}
}

function copyAssets (srcPath, binPath) {
	for (let filename of fs.readdirSync(srcPath)) {
		let filepath = srcPath + filename
		let parsedPath = path.parse(filepath)
		if (parsedPath.ext !== ".js" && parsedPath.ext !== ".ts") {
			fs.copyFile(filepath, binPath + filename, deadFunc)
		}
	}
}

if (args.values.typescript) {
	console.log("compiling typescript")
	await child.execSync("npx tsc", { stdio: "inherit" })
	copyAssets("./typescript/wasm/", "./build/wasm/")
	if (!fs.existsSync("./build/assets")) fs.mkdirSync("./build/assets/")
	copyAssets("./typescript/assets/", "./build/assets/")
}
