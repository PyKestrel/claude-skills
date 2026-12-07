# deep-dive-post

A Claude Code skill that researches, writes, fact-checks and drafts technical blog posts in the style of the Cloudflare engineering blog, for an [EmDash](https://emdashcms.com) blog.

- Parallel research subagents gather primary sources (RFCs, vendor docs, papers) before drafting.
- Verifier subagents try to prove each claim in the draft wrong; a "cold reader" subagent flags unclear passages.
- Every claim is logged with its source and verdict in `drafts/<slug>.sources.md`.
- When the topic is physical or spatial, the post gets a scroll-driven 3D scene (requires the site's `scene3d` plugin and `src/scenes/` kit, see below).
- The post is created as a draft in the local EmDash admin; nothing is published or deployed.

## Before you install: what this needs

This skill was built for the author's own blog, and parts of it depend on code that is not in this repository. Out of the box it will not run end to end on another machine.

- **An EmDash site.** The full workflow expects to run in the root of an [EmDash](https://emdashcms.com) site that uses SQLite (`astro.config.mjs` with `emdash`, `seed/seed.json` and `data.db`). The bundled scripts load `emdash/client` from that site's `node_modules` and write drafts into its database.
- **The `@ariel/plugin-scene3d` package (private).** 3D scenes are rendered by a plugin that lives in the blog at `plugins/scene3d/` and is imported as `@ariel/plugin-scene3d` (its scene list is `parts.mjs`). It is not published anywhere. Without it, `publish-draft.mjs` treats every scene as unknown and rejects scene blocks.
- **The `src/scenes/` kit.** New scenes are written against the site's own engine (`src/scenes/kit.ts`, `shapes.ts`, `materials.ts`, with `pix.ts` as the reference). That kit lives in the blog's repository, not here.
- **The author's blog in the prompts.** Step 1 of `SKILL.md` describes the author's back catalogue (LLDP in C#, MPLS labs, PowerShell tools). Edit it to match your own blog.

What still works without those pieces: in any other folder the skill asks where your blog lives, or, if you only want the text, runs research, writing and fact-checking and leaves `drafts/<slug>.md` plus a sources ledger in the current folder. It skips the EmDash draft step and describes any 3D scene idea in prose instead.

## Install

```bash
claude plugin marketplace add PyKestrel/claude-skills
claude plugin install deep-dive-post@ariel-skills
```

Update later with `claude plugin marketplace update ariel-skills` and `claude plugin update deep-dive-post@ariel-skills`.

## Use

In a Claude Code session opened in your EmDash blog's folder, ask for a post ("write a post on how the Cisco PIX worked"). The skill also triggers on `/deep-dive-post:deep-dive-post`.

The bundled scripts need Node.js 22.5+ (for `node:sqlite`) and are run with the blog's root as the working directory.
