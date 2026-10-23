# deep-dive-post

A Claude Code skill that researches, writes, fact-checks and drafts technical blog posts in the style of the Cloudflare engineering blog, for an [EmDash](https://emdashcms.com) blog.

- Parallel research subagents gather primary sources (RFCs, vendor docs, papers) before drafting.
- Verifier subagents try to prove each claim in the draft wrong; a "cold reader" subagent flags unclear passages.
- Every claim is logged with its source and verdict in `drafts/<slug>.sources.md`.
- When the topic is physical or spatial, the post gets a scroll-driven 3D scene (requires the site's `scene3d` plugin and `src/scenes/` kit).
- The post is created as a draft in the local EmDash admin; nothing is published or deployed.

## Install

```bash
claude plugin marketplace add PyKestrel/claude-skills
claude plugin install deep-dive-post@ariel-skills
```

Update later with `claude plugin marketplace update ariel-skills` and `claude plugin update deep-dive-post@ariel-skills`.

## Use

In a Claude Code session opened in your EmDash blog's folder, ask for a post ("write a post on how the Cisco PIX worked"). The skill also triggers on `/deep-dive-post:deep-dive-post`.

The bundled scripts need Node.js 22.5+ (for `node:sqlite`) and are run with the blog's root as the working directory.
