// The skill's scripts live outside the site (e.g. in ~/.claude/skills), so packages are
// resolved from the site in the current directory rather than from the script's location.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export async function fromSite(specifier) {
	const root = process.cwd();
	if (!existsSync(join(root, "package.json"))) {
		throw new Error(`Run this from the root of an EmDash site; ${root} has no package.json.`);
	}
	const path = createRequire(join(root, "package.json")).resolve(specifier);
	return import(pathToFileURL(path).href);
}

export function exitWith(error) {
	console.error(error.code === "MODULE_NOT_FOUND" ? `${error.message.split("\n")[0]} (is this an EmDash site with dependencies installed?)` : error.message);
	process.exit(1);
}
