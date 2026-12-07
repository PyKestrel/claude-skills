// Read the blog's existing posts straight from the local database (no admin sign-in needed).
//   node <skill-dir>/scripts/posts.mjs          list posts (newest first), then categories and tags
//   node <skill-dir>/scripts/posts.mjs <slug>   print one post as Markdown
// Run from the root of an EmDash site that uses SQLite (data.db).
import { DatabaseSync } from "node:sqlite";
import { exitWith, fromSite, postPath } from "./site.mjs";

const { portableTextToMarkdown } = await fromSite("emdash/client").catch(exitWith);

const db = new DatabaseSync("data.db", { readOnly: true });
const slug = process.argv[2];

if (!slug) {
	const rows = db
		.prepare("SELECT slug, title, status, substr(published_at, 1, 10) AS date FROM ec_posts WHERE deleted_at IS NULL ORDER BY published_at DESC")
		.all();
	for (const p of rows) console.log(`${p.date ?? "----------"}  ${p.status.padEnd(9)}  ${postPath(p.slug)}  ${p.title}`);
	for (const name of ["category", "tag"]) {
		const terms = db.prepare("SELECT slug FROM taxonomies WHERE name = ? ORDER BY slug").all(name);
		console.log(`\n${name}: ${terms.map((t) => t.slug).join(", ")}`);
	}
} else {
	const post = db.prepare("SELECT title, excerpt, content FROM ec_posts WHERE slug = ? AND deleted_at IS NULL").get(slug);
	if (!post) {
		console.error(`No post with slug "${slug}"`);
		process.exit(1);
	}
	console.log(`# ${post.title}\n\n_${post.excerpt ?? ""}_\n\n${portableTextToMarkdown(JSON.parse(post.content ?? "[]"))}`);
}
