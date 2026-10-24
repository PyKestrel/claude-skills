---
name: deep-dive-post
description: Research, write, fact-check and draft a technical blog post for this EmDash blog in the style of the Cloudflare engineering blog — specific, evidence-backed, first-person, with inline primary-source citations — using parallel research and verification subagents, and adding an interactive 3D scroll scene when the topic has physical or spatial structure. Use this whenever the user wants to write, draft, outline, research, rewrite or expand a blog post or article for their site, even if they only name a topic ("write something about how VLANs work", "turn my BGP lab notes into a post", "I want a post on PoE") or ask to "do it like Cloudflare". Also use it when they want to add a 3D scene to an existing post.
---

# Deep-dive post

This skill produces a draft blog post that reads like a strong Cloudflare engineering post, written in the blog author's own first-person voice. An engineer explains a real system to capable engineers, with real artifacts, numbers that come with their conditions, honest dead ends, and every factual claim linked to a primary source. When the topic is physical or spatial, the post also gets a scroll-driven 3D scene that highlights each part as the reader reaches it.

The output is a **draft** in the local EmDash site, plus a sources ledger. The author reviews and publishes it from the admin themselves. Don't publish, and don't deploy.

## Reference files (read when you reach the step that needs them)

- `references/style.md`: voice, openings, structure for each post type, depth, sourcing, endings, things to avoid. Read it before outlining.
- `references/research-team.md`: how many subagents to use, prompt templates for researchers and verifiers, how to act on their verdicts, and the sources-ledger format.
- `references/3d-scenes.md`: when a scene earns its place, how to reuse one or build a new one, the block syntax, and browser verification.
- `references/3d-fidelity.md`: how to make a model look real: sourced dimensions, geometry, PBR materials, textures drawn in code, budgets, the escalation ladder (CAD, Blender, glTF, stock, AI), and honest captions. Read it before building or extending a scene.
- `scripts/posts.mjs`: lists existing posts, categories and tags, or prints one post as Markdown.
- `scripts/publish-draft.mjs`: turns `drafts/<slug>.md` into an EmDash draft, and rejects broken scene blocks.

`<skill-dir>` below means this skill's own folder: the "Base directory for this skill" shown when the skill loads. Run the scripts with the blog's project root as the current directory, because they read that site's database and packages.

## Where this runs

This skill can be installed globally, so check where you are before step 1:

- **The author's EmDash blog** (the current folder, or a folder the user names, has `astro.config.mjs` with `emdash`, plus `seed/seed.json`): run the full workflow. 3D scenes are available only if `plugins/scene3d/parts.mjs` exists there.
- **Somewhere else:** the user may still want a post. Ask where their blog lives, so you can work there. If they only want the text, run steps 1–7 and leave `drafts/<slug>.md` plus the sources ledger in the current folder. Skip step 8, and offer the 3D scene idea in prose instead.

## Workflow

### 1. Pin down the brief

Work out the topic, the angle, the post type and the author's own material. The post types are explainer, build journal, investigation and postmortem (see `style.md`). The author's own material can be lab notes, code, captures or a project. A first-hand angle is the heart of this blog: its back catalogue is "weekend project journals" (LLDP in C#, MPLS labs, PowerShell network tools).

If the angle is genuinely unclear, ask **one** focused question, for example "Is this an explainer of how VLAN tagging works, or the story of setting it up in your lab?". Otherwise pick the most sensible angle and say which one you chose.

Then look at the existing posts:

```bash
node --no-warnings <skill-dir>/scripts/posts.mjs
node --no-warnings <skill-dir>/scripts/posts.mjs <slug>
```

Read one or two of the author's posts to catch their voice, and note any posts the new one should link to or avoid repeating.

### 2. Research in parallel

Follow `references/research-team.md`. Split the topic into independent question clusters (mechanism, implementation reality, history, numbers, misconceptions). Launch 2–4 researcher subagents in a **single message** so they run at the same time.

While they run, do the work that doesn't depend on them:
- read `style.md`;
- sketch the outline skeleton;
- decide provisionally whether a 3D scene fits (`3d-scenes.md`, "Decide whether the post needs a scene").

When they report, merge the claims into `drafts/<slug>.sources.md`. Note conflicts between sources, and gather candidates for the worked example.

### 3. Outline

Write the outline at the top of the draft as an HTML comment, or keep it in chat if the author wants to see it first. It should include:
- the title and excerpt;
- the opening's hard number or stake;
- one line per `##` section saying the single question it answers, and the scene part it focuses on, if any;
- the worked example;
- the ending: the lesson, what's next, and what the reader can do.

Check the outline against the structure for the post type in `style.md`. If a section answers no question, cut it.

### 4. Draft

Write `drafts/<slug>.md`. Keep the article Markdown in the project's `drafts/` folder: it is the author's source text, so don't put it in a temp folder. Start it with the frontmatter that `publish-draft.mjs` expects:

```markdown
---
title: How a Switch Learns Where You Are
slug: how-a-switch-learns-where-you-are
excerpt: One or two sentences stating the concrete payoff.
category: networking
tags: networking, ethernet, mac-learning
---
```

Rules for the draft:
- **Category:** use an existing one (`posts.mjs` lists them) unless the topic plainly needs a new one.
- **Tags:** lowercase, hyphenated slugs.
- **Voice and form:** write in the author's first person and follow `style.md` for openings, depth and endings.
- **Citations:** put the inline link at the claim, pointing to the primary source. End the post with a `## Sources` section listing every source, in the format in `style.md` ("The Sources section"). Build it from the sources ledger, keeping only the sources the final text actually uses.
- **Unconfirmed facts:** mark any fact you haven't confirmed as `[VERIFY]` while drafting, so the verifiers can find it.
- **Formatting the converter supports:**
  - headings `##`/`###`;
  - lists;
  - fenced code with a language;
  - blockquotes;
  - links;
  - images (`![alt](url)`);
  - bold, italic and inline code.
- **Tables:** use none, because the editor can't take them (see `style.md` for alternatives).

### 5. Add the 3D scene, if it earns its place

Follow `references/3d-scenes.md`: reuse an existing scene or build a new one, then place one `scene3d` block after the opening and a `sceneFocus` block before each section that is about a part. If you decided against a scene, say why in one line when you hand off.

### 6. Verify

Follow `references/research-team.md`, phase 2:
1. Extract every checkable claim from the draft as written, including the `[VERIFY]` ones.
2. Group the claims by section, and launch 1–2 verifier subagents in one message, instructed to try to prove the claims wrong.
3. In that same message, launch one **cold reader** subagent. Give it the draft only, with no research notes, and this brief: "You are a capable developer or sysadmin, not a network specialist. List every place you'd stop and ask 'what does this mean?' or 'why?'. List every section you'd skim because it explains what you already know. Do not rewrite the post." Cloudflare's editor did this for every post, usually by asking for more background.
4. Check commands and code yourself where you can.
5. Apply the verdicts: confirm, qualify, fix, or cut. Answer the cold reader's questions in the text, as a sentence or a refresher paragraph, or by moving long background into an appendix.
6. Update the sources ledger.

No `[VERIFY]` marker may remain.

### 7. Read it as an editor

Reread the whole draft once, top to bottom and ideally aloud in your head, against the checklist below. Any sentence you'd stumble over when reading aloud gets rewritten. Fix what fails, then cut about 10% (padding, not background the cold reader asked for).

- The opening has a concrete number or stake in its first paragraph.
- Each section answers one question, and its heading says what that is.
- There's at least one real artifact: a command with its output, a capture, a header layout or config.
- Every number has its conditions or its source.
- The post ends with a `## Sources` section that lists every inline source, with titles and dates taken from the sources themselves. Archived copies are given for dead or blocked pages.
- What was observed is kept apart from what is inferred.
- Dead ends and limits are stated.
- The ending gives the reader something to do.
- Nothing from the "Things to avoid" list in `style.md` is left.
- The post makes complete sense without the 3D scene.

### 8. Create the draft in EmDash

```bash
node <skill-dir>/scripts/publish-draft.mjs drafts/<slug>.md
```

The post is created as a **draft**. Use `--update` to overwrite your own earlier draft of the same slug. Once the author has edited a post in the admin, don't use `--update` on it without asking, because it replaces their edits.

If the post has a 3D scene, check it in the browser (`3d-scenes.md`, "Verify it in the browser"). That briefly publishes the post on the local site only, so tell the author before you do it, and set it back to a draft afterwards.

### 9. Hand off

Tell the author, briefly:
- the title, and the admin URL `http://localhost:4321/_emdash/admin/` where the draft is waiting;
- what the post covers, and which angle you chose;
- whether it has a 3D scene, which one, and whether that scene is new;
- the verification summary: how many claims were checked, and what was corrected or cut. Point to `drafts/<slug>.sources.md`;
- anything you could not verify, or that needs the author's own knowledge or lab results (their screenshots, captures, measured numbers). Their first-hand evidence makes the post.

## Principles behind the rules

- **Specific beats impressive.** A reader trusts "entries age out after 300 seconds by default on Cisco IOS" and distrusts "switches are incredibly fast". Every rule about numbers, conditions and artifacts serves this.
- **Show the path, not just the destination.** Cloudflare's most-read engineering posts walk through the wrong hypotheses before the fix. Readers learn the method, not only the answer.
- **Make each claim checkable in one click.** Inline primary-source links and the sources ledger exist so that a reader, or the author a year later, can check any sentence.
- **The author's voice wins over the house style.** The style guide describes an approach. If the author's own habits differ (their headings, their humour, their "weekend project journal" framing), keep theirs.
