// The skill's scripts live outside the site (e.g. in ~/.claude/skills), so packages are
// resolved from the site in the current directory rather than from the script's location.
import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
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

/** A post's public path, from the posts collection's URL pattern (e.g. "/blog/posts/{slug}"). */
export function postPath(slug, database = "data.db") {
	try {
		const db = new DatabaseSync(database, { readOnly: true });
		const row = db.prepare("SELECT url_pattern FROM _emdash_collections WHERE slug = 'posts'").get();
		return (row?.url_pattern || "/posts/{slug}").replace("{slug}", slug);
	} catch {
		return `/posts/${slug}`;
	}
}

export function exitWith(error) {
	console.error(error.code === "MODULE_NOT_FOUND" ? `${error.message.split("\n")[0]} (is this an EmDash site with dependencies installed?)` : error.message);
	process.exit(1);
}
