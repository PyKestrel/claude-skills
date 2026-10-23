// Turn a Markdown article into an EmDash post on the local site.
//
//   node <skill-dir>/scripts/publish-draft.mjs drafts/<slug>.md [--update] [--publish]
//
// Run from the root of an EmDash site (the folder with astro.config.mjs and seed/seed.json).
// Creates the post as a draft (the author publishes it from the admin).
//   --update   overwrite an existing post with the same slug (otherwise it is left alone)
//   --publish  publish it on the LOCAL site, e.g. to check a 3D scene in the browser
//   --database=<path>  write to another SQLite file (default ./data.db), e.g. a copy for testing
//
// The Markdown file starts with a frontmatter block:
//   ---
//   title: Inside a Network Switch
//   slug: inside-a-network-switch
//   excerpt: One or two sentences for post lists and link previews.
//   category: networking
//   tags: networking, ethernet
//   ---
// 3D scene blocks are written as EmDash block comments on their own line:
//   <!--ec:block {"_type":"scene3d","scene":"switch","caption":"..."} -->
//   <!--ec:block {"_type":"sceneFocus","part":"asic"} -->
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { exitWith, fromSite } from "./site.mjs";

const { markdownToPortableText } = await fromSite("emdash/client").catch(exitWith);
// The 3D scene blocks only exist on sites that have the scene plugin installed.
const { scenes } = await fromSite("@ariel/plugin-scene3d/parts").catch(() => ({ scenes: {} }));

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
if (!file) fail("Usage: publish-draft.mjs <article.md> [--update] [--publish]");

const source = readFileSync(file, "utf8");
const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!match) fail(`${file}: missing the --- frontmatter block at the top`);
const meta = Object.fromEntries(
	match[1].split("\n").filter((l) => l.includes(":")).map((l) => {
		const i = l.indexOf(":");
		return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
	}),
);
for (const key of ["title", "slug", "excerpt", "category"]) if (!meta[key]) fail(`frontmatter is missing "${key}"`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) fail(`slug "${meta.slug}" must be lowercase words joined by hyphens`);
const tags = (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);

const content = markdownToPortableText(match[2]).map((block, i) => ({ _key: `${block._type}-${i}`, ...block }));

// Catch scene mistakes here rather than as a silently broken page.
const sceneBlocks = content.filter((b) => b._type === "scene3d");
if (sceneBlocks.length > 1) fail("only one 3D Scene block per post is supported");
const scene = sceneBlocks[0] && scenes[sceneBlocks[0].scene];
if (sceneBlocks[0] && !scene) fail(`unknown scene "${sceneBlocks[0].scene}"; this site has: ${Object.keys(scenes).join(", ") || "no 3D scene plugin"}`);
for (const b of content.filter((b) => b._type === "sceneFocus")) {
	if (!scene) fail("a Scene focus block needs a 3D Scene block earlier in the post");
	if (!(b.part in scene.parts)) fail(`unknown part "${b.part}"; ${sceneBlocks[0].scene} has: ${Object.keys(scene.parts).join(", ")}`);
}
const tableRows = content.filter((b) => b._type === "block" && /^\|.*\|$/.test(b.children?.map((c) => c.text).join("") ?? ""));
if (tableRows.length) fail("Markdown tables are not supported by the editor; use a list or a code block instead");

// Reuse the site's byline and taxonomy definitions so new tags get created with the right settings.
const site = JSON.parse(readFileSync("seed/seed.json", "utf8"));
const knownLabel = (name, slug) => site.taxonomies.find((t) => t.name === name)?.terms?.find((t) => t.slug === slug)?.label;
const title = (slug) => slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const terms = { category: [meta.category], tag: tags };
const seed = {
	version: "1",
	bylines: site.bylines.slice(0, 1),
	taxonomies: site.taxonomies.map(({ terms: _, ...def }) => ({
		...def,
		terms: terms[def.name].map((slug) => ({ slug, label: knownLabel(def.name, slug) ?? title(slug) })),
	})),
	content: {
		posts: [
			{
				id: meta.slug,
				slug: meta.slug,
				status: args.includes("--publish") ? "published" : "draft",
				data: { title: meta.title, excerpt: meta.excerpt, content },
				bylines: [{ byline: site.bylines[0].id }],
				taxonomies: terms,
			},
		],
	},
};

const out = join(tmpdir(), `emdash-post-${meta.slug}.json`);
writeFileSync(out, JSON.stringify(seed, null, "\t"));
const log = execFileSync(
	"npx",
	["emdash", "seed", out, `--on-conflict=${args.includes("--update") ? "update" : "skip"}`, ...args.filter((a) => a.startsWith("--database="))],
	{ encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
);
const line = log.split("\n").find((l) => l.includes("Content:"));
console.log(line?.trim() ?? log);
if (line?.includes("1 skipped")) console.log(`A post with slug "${meta.slug}" already exists; rerun with --update to overwrite it.`);
console.log(`Admin:  http://localhost:4321/_emdash/admin/`);
console.log(`Public: http://localhost:4321/posts/${meta.slug} (only once published)`);

function fail(message) {
	console.error(`publish-draft: ${message}`);
	process.exit(1);
}
