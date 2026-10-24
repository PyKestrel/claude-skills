# Research and verification with subagents

Readers trust a technical blog because its specific claims hold up. A wrong default timer, a misquoted RFC section, or a made-up benchmark figure undoes everything else in the post. This file covers how to use parallel subagents to research claims before drafting and to verify them after.

## Contents
- How much research a post needs
- Phase 1: researchers (before the outline)
- Phase 2: verifiers (after the draft)
- Acting on verdicts
- The sources ledger
- Source quality
- Copyright

## How much research a post needs

Scale the team to the post. Keep the whole run under about eight subagents, counting the cold reader from SKILL.md step 6.

- **Deep dive or explainer on an established technology** (a protocol, hardware, a standard): use 2–4 researchers, then 1–2 verifiers.
- **Build or war-story post about the author's own project:** the author's experience is the primary source. Use 1–2 researchers only for the background claims (how LLDP frames are structured, what Npcap is), then 1 verifier.
- **Opinion or reflection post:** skip the researchers. Use one verifier on whatever factual claims it makes.

Run the researchers in parallel, launched in a single message, and do the same for the verifiers. Use the `general-purpose` agent type, because the agents need web search and fetch.

## Phase 1: researchers (before the outline)

Split the topic into **independent question clusters**. Split by question, not by source, so that two agents don't read the same RFC for the same answer. Useful splits for a networking topic:

1. **Mechanism:** how it works, according to the governing standard (RFC, IEEE 802.x section, vendor spec).
2. **Implementation reality:** how real products and operating systems behave, including defaults, limits, and places where vendors deviate from the spec. Sources are vendor docs, datasheets, man pages and source code.
3. **History and motivation:** what problem it solved, what came before, and which attack, failure or limitation shaped the design.
4. **Numbers:** sizes, timers, rates, header formats and measured performance, each with a source.
5. **Misconceptions and edge cases:** what people commonly get wrong, and where the simple explanation breaks.

Prompt template (fill in the brackets):

```
You are researching background for a technical blog post on [topic], written for working
network/systems engineers. Your cluster: [cluster name]. Answer these questions:
- [question 1]
- [question 2]
- ...

Sources, best first: standards (RFCs, IEEE, IETF drafts, NIST), vendor official docs and
datasheets, source code, peer-reviewed papers, engineering blogs from the people who built
the thing. Use forums and Q&A sites only as leads to a primary source, never as the source.
Avoid content farms and unsourced summaries.

Return a list of claims. For each claim give:
- the claim in one plain sentence
- source URL, deep-linked to the section where possible (e.g. rfc-editor.org/rfc/rfc8200#section-4)
- the exact location (section number, table, page)
- confidence: high (stated plainly by a primary source), medium (secondary source, or a
  primary source that needs interpretation), low (couldn't confirm)
- conflicts: where sources disagree, or where vendors differ from the spec

Also list 2-3 concrete, checkable details that would make a good worked example (a real
header layout, a real default value, a command and its output).

Paraphrase. Quote only when the exact wording matters, at most 15 words, with attribution.
Do not create or edit files. Keep the report under 700 words.
```

Merge the researchers' results into the sources ledger (see below) before writing the outline. Where researchers contradict each other, pick a winner only on the strength of the sources. If the question still isn't settled, put it on the verifiers' list.

## Phase 2: verifiers (after the draft)

Verifiers check the draft that was actually written, not the research notes, because errors creep in during drafting. Extract every **checkable claim** from the draft:
- numbers, defaults and limits;
- protocol behaviour, and header or field details;
- dates and version numbers;
- names, and attributions of who did what;
- anything presented as "always" or "never";
- each command or code sample, and what it does.

Group the claims by section, and give each verifier one group.

Prompt template:

```
You are fact-checking a draft blog post on [topic]. Your job is to try to prove the claims
below WRONG. Find the sources yourself; don't rely on any links in the draft until you have
checked them independently. For each claim, return:

- verdict: confirmed | needs-qualifier | wrong | unverifiable
- the source (URL + section) that settles it
- for needs-qualifier: the condition that makes it true ("on Cisco IOS", "since Linux 5.x",
  "for 1000BASE-T only")
- for wrong: the correct statement, with its source
- for every link in the draft: does it load, and does it actually support the sentence it's
  attached to?

Claims:
1. [claim, quoted from the draft, with its section heading]
2. ...

Paraphrase. Quote at most 15 words when wording matters. Do not edit any files.
Keep the report under 600 words.
```

Also check commands and code yourself where possible:
- run them locally, or at least check their syntax and flags against the man page or official docs;
- for PowerShell or Windows-only commands that you can't run, check the cmdlet and its parameters against Microsoft Learn;
- if a command still can't be verified, label it as illustrative in the post.

## Acting on verdicts

- **confirmed:** keep the claim, and link it to the primary source.
- **needs-qualifier:** add the condition to the sentence. Precision beats sounding universal.
- **wrong:** fix it with the corrected statement and its source. If the fix changes the argument, rethink the section rather than patching one sentence.
- **unverifiable:** cut it, or turn it into the author's own observation ("on my lab switch, entries aged out after roughly five minutes"). Never keep it as a bare fact.

Don't run a second round of verifiers unless more than a quarter of the claims came back wrong. In that case, re-verify only the rewritten sections.

## The sources ledger

Keep `drafts/<slug>.sources.md` next to the draft. The author uses it to review the research, and future updates use it as a map. It is the private, complete record, including rejected and unverifiable claims. The post's public `## Sources` section is built from it, keeping only the sources the final text cites. Ask the researchers and verifiers to report each source's exact title, author or organisation, and date, and an archived URL if the page is dead or blocked, so that section can be written accurately. Format:

```markdown
# Sources: <title>

| Claim (section) | Source | Verdict |
| --- | --- | --- |
| MAC entries age out after 300 s by default (The switching ASIC) | <IEEE 802.1Q clause URL>; <vendor command reference URL> | needs-qualifier → "a common default" |
```

Tables are fine here, because this file never goes through the EmDash editor.

## Source quality

Rank sources in this order:
1. specifications;
2. vendor documentation for the specific product or version;
3. source code;
4. papers;
5. first-party engineering blogs;
6. reputable secondary explainers.

For anything that changes over time (defaults, versions, adoption numbers), say when it held true, and prefer sources from the last few years. Link the exact section rather than the top of a 100-page document. Cloudflare-style posts link at the claim itself, so a reader can check any sentence in one click.

## Copyright

Researchers and verifiers paraphrase. The post may quote a source only when the exact wording is the point, for example a definition from an RFC. Keep such a quote short, put it in quotation marks, and link it. Never paste passages from articles, documentation or books into the draft.
