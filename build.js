import fs from "node:fs"
import child from "node:child_process"
import path from "node:path"
import { parseArgs } from "node:util"

const args = Object.freeze(parseArgs({
	args: process.argv.slice(2),
	allowNegative: true,
	tokens: true,
	options: {
		clean      : { type: "boolean", default: false, short: 'c', multiple: false },
		restore    : { type: "boolean", default: false, short: 'r', multiple: false },
		dotnet     : { type: "boolean", default: false, short: 'd', multiple: false },
		stage      : { type: "boolean", default: false, short: 's', multiple: false },
		typescript : { type: "boolean", default: false, short: 't', multiple: false },
		publish    : { type: "boolean", default: false, short: 'p', multiple: false },
	}
}))

const dotnetCommand = args.values.publish ? "publish" : "build"

function copyAssets (srcPath, binPath) {
	for (let filename of fs.readdirSync(srcPath)) {
		let filepath = srcPath + filename
		let parsedPath = path.parse(filepath)
		if (parsedPath.ext !== ".js" && parsedPath.ext !== ".ts") {
			fs.copyFileSync(filepath, binPath + filename)
		}
	}
}

function clearDir (name) {
	fs.rmSync(name, { recursive: true, force: true })
}

function safeMkdir (name) {
	if (!fs.existsSync(name)) fs.mkdirSync(name)
}

if (args.values.dotnet) {
	console.log("compiling dotnet project")
	if (args.values.clean) {
		child.execSync("dotnet clean VectorAnimWASM", { stdio: "inherit" })
	}
	if (args.values.restore) {
		child.execSync("dotnet restore VectorAnimWASM", { stdio: "inherit" })
		child.execSync("dotnet workload restore --project ./VectorAnimWASM/VectorAnimWASM.csproj", { stdio: "inherit" })
	}
	child.execSync(`dotnet ${dotnetCommand} VectorAnimWASM`, { stdio: "inherit" })
}

if (args.values.stage) {
	console.log("staging dotnet assets")
	const pathname = 
	args.values.publish 
	? "./VectorAnimWASM/bin/Release/net11.0/publish/wwwroot/_framework/" 
	: "./VectorAnimWASM/bin/Debug/net11.0/wwwroot/_framework"

	let dir = fs.readdirSync(pathname)
	if (args.values.clean) clearDir("./typescript/wasm")
	safeMkdir("./typescript/wasm/")
	for (let filename of dir) {
		fs.copyFile(path.join(pathname, filename), `./typescript/wasm/${filename}`, () => console.log(`copied: ${filename}`))
	}
	let frameworkPath = "./VectorAnimWASM/wwwroot/_framework/"
	let dir2 = fs.readdirSync(frameworkPath)
	for (let filename of dir2) {
		fs.copyFile(frameworkPath + filename, `./typescript/wasm/${filename}`, () => console.log(`copied: ${filename}`))
	}
}

if (args.values.typescript) {
	console.log("compiling typescript")
	if (args.values.clean) {
		clearDir("./build")
	}
	child.execSync("npx tsc", { stdio: "inherit" })
	copyAssets("./typescript/wasm/", "./build/wasm/")
	safeMkdir("./build/assets/")
	copyAssets("./typescript/assets/", "./build/assets/")
}
