import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import child from "node:child_process"
import { app, BrowserWindow, ipcMain } from "electron"
import wslib, { WebSocketServer } from "ws"
const dirname = import.meta.dirname

const mainPort = 8000
const debugPort = 9000

// temporary
let debugMode = true

function debugPrint (...str) {
	if (debugMode) {
		console.log(...str)
	}
}

function getDebuggerPath () {
	const matchSdkErr = new Error("could not find debugger")

	const dotVSrc = child.execSync("dotnet --version", { encoding: "utf-8" }).match(/(\d+)\.(\d+)\.(\d+)/)
	const dotnetVersion = {
		source     :    dotVSrc,
		full	      : dotVSrc[0],
		overhaul   : dotVSrc[1],
		update     : dotVSrc[2],
		patch      : dotVSrc[3],
	} 
	const buff = child.execSync("dotnet --list-sdks", { encoding: "utf-8" })
	// let other = "11.0.101 [C:\\Program Files\\dotnet\\sdk]"
	const sdkList = buff.split('\n')
	
	function matchSdk () {
		for (let sdk of sdkList) {
			let matches = sdk.match(/((\d+)\.(\d+)\.(\d+))\s\[(.+)\]/)
			if (!matches) {
				continue
			}
			let sdkManifest = {
				source	 :		matches,
				fullVN	 : matches[1],
				overhaul : matches[2],
				update	 : matches[3],
				patch		: matches[4],
				location : matches[5],
			}
			if (sdkManifest.fullVN === dotnetVersion.full) {
				return sdkManifest
			}
		}
		return null
	}
	
	const matchingSdk = matchSdk()
	if (!matchingSdk) {
		throw matchSdkErr
	}
	
	let parsedPath = path.normalize(matchingSdk.location).split(path.sep).filter(Boolean)
	debugPrint(parsedPath)
	let ex = []
	if (parsedPath.lastIndexOf("sdk") === parsedPath.length - 1) {
		parsedPath.pop()
	}
	parsedPath.push("packs", "Microsoft.NET.Runtime.WebAssembly.Sdk")
	if (parsedPath[0].match(/[A-Z]:/)) {
		parsedPath[0] += '/'
	}
	
	let WasmSdks = fs.readdirSync(path.resolve(...parsedPath))

	function matchVN () {
		for (let dir of WasmSdks) {
			let matches = dir.match(/(\d+)\.(\d+)\.(\d+)/)
			if (matches[1] === matchingSdk.overhaul) {
				return dir
			}
		}
		return null
	}

	let wasmSdkDir = matchVN()

	if (!wasmSdkDir) throw matchSdkErr
	
	parsedPath.push(wasmSdkDir, "WasmAppHost", "BrowserDebugHost.dll")

	let finalPath = path.resolve(...parsedPath)

	if (!fs.existsSync(finalPath)) throw matchSdkErr

	return finalPath
}

// const debuggerPath = "C:/Program Files/dotnet/packs/Microsoft.NET.Runtime.WebAssembly.Sdk/11.0.1/WasmAppHost/BrowserDebugHost.dll"
const debuggerPath = getDebuggerPath()

const server = http.createServer()

const mimeTypes = Object.freeze({
	".html": "text/html",
	".css": "text/css",
	".js": "text/javascript",
	".json": "application/json",
	".wasm": "application/wasm",
	// ".pdb": "application/vnd.palm",
	".map": "text/plain"
})

function getMimeType (ext) {
	let type = mimeTypes[ext] ?? "application/octet-stream"
	console.log(type)
	console.log(type)
	return type
}

let debugTarget = null

const debugHost = child.spawn("dotnet", [
	debuggerPath,
	"--OwnerPid" , process.pid.toString(),
	"--DevToolsUrl", `http://127.0.0.1:${debugPort}`
])

debugHost.stdout.on("data", (chunk) => {
	const output = chunk.toString();
	console.log(`[DebugHost]: ${output.trim()}`);

	const match = output.match(/Now listening on: (http:\/\/[^\s]+)/);
	if (match) {
		debugTarget = new URL(match[1]);
	}
})

debugHost.stderr.on("data", (err) => {
	console.error(`host error: ${err}`)
})

server.on("request", async (req, res) => {
	let ext = path.parse(req.url).ext ?? ".js"
	console.log(ext)
	res.setHeader("Content-type", getMimeType(ext))

	let filepath = path.join(dirname, "..", req.url)
	
	console.log(filepath)

	// i have no fucking clue where this block comes from
	if (req.url.startsWith('/_framework/debug')) {
		if (!debugTarget) {
			res.writeHead(503).end('Debug host starting...');
			return;
		}

		const proxyReq = http.request({
			hostname: debugTarget.hostname,
			port: debugTarget.port,
			path: req.url,
			method: req.method,
			headers: { ...req.headers, host: debugTarget.host },
		}, (proxyRes) => {
			res.writeHead(proxyRes.statusCode, proxyRes.headers);
			proxyRes.pipe(res);
		});

		proxyReq.on('error', () => res.writeHead(502).end('Bad Gateway'));
		req.pipe(proxyReq);
		return;
	}

	if (fs.existsSync(filepath)) {
		res.write(await fs.promises.readFile(filepath))
	}
	else {
		res.writeHead(404)
	}
	res.end()
})

const wss = new WebSocketServer({ noServer: true })

server.on('upgrade', (req, socket, head) => {
	// !req.url.startsWith('/_framework/debug')
	if (!debugTarget) {
		socket.destroy()
		return;
	}

	wss.handleUpgrade(req, socket, head, (clientWs) => {
		const targetWs = new WebSocket(`ws://${debugTarget.host}${req.url}`);

		clientWs.on("message", (data, isBinary) => {
			targetWs.send(data, { binary: isBinary });
		});

		targetWs.on("message", (data, isBinary) => {
			clientWs.send(data, { binary: isBinary });
		});
	})
})


server.listen(mainPort)

app.commandLine.appendSwitch("remote-debugging-port", debugPort)

app.on("ready", () => {
	const window = new BrowserWindow({
		webPreferences: {
			preload: path.join(dirname, "preload.cjs")
		}
	})
	window.loadURL(`http://127.0.0.1:${mainPort}/test/page.html`)
})

ipcMain.on("kill", () => process.exit())