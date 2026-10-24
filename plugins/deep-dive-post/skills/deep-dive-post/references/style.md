# Style guide: writing like the Cloudflare blog

This guide is distilled from a close reading of Cloudflare blog posts across four genres: engineering deep dives (Pingora, Unimog, the million-packets post, the Go arm64 compiler bug, the 2026 QUIC idle bug); research explainers (the ECC primer, TLS 1.3, post-quantum, Privacy Pass); Radar data posts; and incident postmortems (2019 WAF regex, 2023 control plane, 2025 outages). It describes the *approach*, not Cloudflare's branding. Never copy their wording.

The style in one line: **an engineer explains a real system to other capable engineers, specifically, with evidence, and honestly about what went wrong and what's still unknown.**

## Contents
- Why the blog reads this way
- Voice
- Openings
- Structure by post type
- Teaching hard ideas
- Depth: artifacts and numbers
- Figures and the 3D scene
- Sourcing and certainty
- Endings
- Titles, length, formatting
- Things to avoid

## Why the blog reads this way

The way Cloudflare runs its blog explains most of the style. The sources are John Graham-Cumming (editor-in-chief until 2024) and Matthew Prince, on Hacker News, the Go Time podcast and Cloudflare TV between 2015 and 2026.

- **Engineers write about things they built or fixed. Marketing doesn't drive it.** The blog reports to engineering, and its first purpose is to teach. Recruiting and trust follow from that.
- **The target reader is technical but not an expert in this topic.** The editor regularly sent drafts back asking for several hundred more words of background. The aim was to make the reader feel smart: experts skim the background they already know, and everyone else isn't lost.
- **Plain language, for readers who may not be native English speakers.** Prefer short sentences and common words, and explain an idiom or leave it out.
- **The editor imposes very little house style.** Each writer's voice and quirks come through, so the post reads as if a person wrote it. Edits are for clarity and accuracy, not for uniformity.
- **Failures are published fast and in full,** and blame goes to systems, not people. Before publishing, drafts are read aloud and reviewed by a second reader who asks "what does this mean?".

## Voice

- **Person.** Cloudflare writes as "we" because a team did the work. This is a one-person blog, so the honest equivalent is "I". Use "we" only when the reader is being walked through something together ("now we look up the destination MAC").
- **Write for a technical reader from outside this specialty.** Don't define universal basics such as IP address or TCP. Do explain anything a sysadmin or developer might not know, such as how a MAC table ages entries or what a PHY does. Put prerequisites in a short section called "refresher" or "in a nutshell", so experts know they can skip it. When in doubt, add the background paragraph.
- **Be conversational but exact.** Contractions are fine. Vague intensifiers are not: replace "really fast" with the number.
- **Humor should be dry and rare,** at most one aside per section, and never in a postmortem-style section about something that hurt.
- **Be confident about mechanisms and plain about limits.** State settled facts without hedging. Label uncertainty where it exists: "I observed" for what the data shows, "I believe" or "probably" for inferences, and "I don't know why yet" when that's the truth.
- **Own the dead ends.** Wrong hypotheses, rejected options and the hour lost to a typo make the story believable, and they teach. Cloudflare's best investigations walk through every wrong turn before the breakthrough.

## Openings

Use three paragraphs, in this order:

1. **A hard number or a concrete stake.** This can be a scale figure, a measured symptom ("the test failed 61% of the time"), or a claim the post will test. Never open with a definition or with "In today's world".
2. **One sentence on what this post covers** and what the reader will understand by the end.
3. **The concrete context:** the lab, the device, the project, or the RFC that frames everything after it.

For posts over about 2,000 words, add a short TL;DR or a list of key findings after the opening.

## Structure by post type

Headings are short, plain labels that work as plot beats. Use `##` for sections, and `###` sparingly: the post page builds its table of contents from both.

**Deep dive or explainer** (how X works):
Opening → refresher on the prerequisite → the naive model → the real mechanism, step by step, with a worked example → where it breaks (edge cases, misconceptions, attacks it was designed against) → how real implementations behave → takeaways.

**Build journal** (how I built X: the author's "weekend project" genre):
The goal and the constraint → options considered, and why each was rejected → the build, in steps, with real artifacts → what broke, and how I found out → results with numbers and test conditions → what's next, and where the code lives.

**Investigation or war story** (why X happened):
Symptom with a number → the system as it normally works → hypotheses, including the wrong ones → the breakthrough → a minimal reproducer → the fix → validation (did it hold in the real environment, not just the lab?) → takeaways.

**Postmortem of the author's own mistake** (a lab outage, a bad migration):
The whole story in the first paragraph (when, what broke, cause, fix) → how the system normally works → the failure as a chain of separate links, each one checkable (the change, its effect, why each safeguard missed it) → every contributing factor, not one root cause → remediation, marked done or still to do. Coincidences are named as coincidences and kept out of the causal chain.

## Teaching hard ideas

- **Work a toy example first,** with numbers small enough to check by hand: a 4-port switch before a 48-port one, a two-hop label path before the full MPLS cloud. Count the steps, then scale up so the reader feels the growth.
- **Use analogies as handles, not as proof.** Give the analogy, say where it breaks down, then switch to the precise mechanism.
- **Explain each design decision by the problem it fixes,** whether that's an attack, a failure or a limitation of the previous version. "TLS 1.3 removed X because of attack Y" teaches more than a list of changes.
- **Link out for prerequisites instead of re-teaching them,** and say what you assume the reader already knows.
- **Build in stages.** Each stage fixes a flaw in the one before. This works especially well for protocols.

## Depth: artifacts and numbers

- **Go down to the layer where the mechanism lives:** frame bytes, header fields, kernel queues, register-level behaviour, whatever the topic needs. Stop where the explanation stops needing it.
- **Show real artifacts:**
  - the command and its trimmed output;
  - a packet capture excerpt;
  - a header layout written out byte by byte;
  - the config line that mattered;
  - the error message.

  Point at the exact part that matters in each one ("note the EtherType, 0x88cc"). Mark simplified code as simplified.
- **Numbers always come with conditions:**
  - hardware, OS and versions;
  - link speed;
  - packet size;
  - how many runs, and the median versus the worst case.

  Give before and after figures for any improvement.
- **Check lab claims against reality.** If something was measured in a VM, say so, and don't generalize it to production hardware.

## Figures and the 3D scene

- **Every figure gets a sentence that tells the reader what to notice,** placed before or after it. The text must still make sense if the image fails to load.
- **Draw a diagram for any mechanism** (header formats, forwarding decisions, state transitions), and **use a time-series graph for any behaviour over time.**
- **No Markdown tables** (the site's editor doesn't support them). For a comparison, use a list with one option per item and the same attributes in the same order, or a code block for fixed-width layouts such as header diagrams.
- **The 3D scene is the strongest figure on this blog, so use it only when it earns its place** (see `3d-scenes.md`). Write every section so it stands without the model.

## Sourcing and certainty

- **Link inline, at the claim,** to the primary source, as deep as possible: the RFC section, the IEEE clause, the vendor doc page, the man page, the commit. A reader should be able to check any sentence in one click. No footnote markers.
- **Then list every source in a `## Sources` section at the end of the post** (see below). Inline links serve the reader in the moment. The Sources section shows at a glance what the post rests on, and it survives when a sentence is edited or a link rots.
- **Link the author's own earlier posts** for background. This blog has a back catalogue (LLDP, MPLS, PowerShell networking), so use it.
- **Keep caveats next to the number they qualify,** not in a disclaimer at the end.
- **Disclose method for any measurement:**
  - the tool;
  - the time window;
  - the sample size;
  - anything excluded;
  - why it was done that way.
- **Keep what was observed separate from what is inferred,** and say plainly when a cause is unknown.

### The Sources section

Every post that makes factual claims ends with a `## Sources` section. It goes after the ending, and after the appendix if there is one. Rules:

- **List every external source the post links inline,** plus any source a claim relies on without a link. `publish-draft.mjs` refuses a post whose inline links aren't all listed here. Links to the blog's own posts don't need listing.
- **Group them under short labels when there are more than about eight.** Use a bold line, then the list. Examples:
  - first-hand accounts;
  - standards (RFCs);
  - vendor documentation;
  - security advisories;
  - press and analysis.
- **Format each entry** as author or organisation, then the title as the link (in quotation marks), then the publisher or site, then the date:

  ```markdown
  - Brantley Coile, "[The PIX](https://coraid.com/b190403-the-pix.html)", Coraid, April 2019.
  - K. Egevang and P. Francis, "[RFC 1631: The IP Network Address Translator (NAT)](https://www.rfc-editor.org/rfc/rfc1631)", IETF, May 1994.
  - Cisco Systems, "[PIX Firewall 5.0 Command Reference](https://...)", 1999. [Archived copy](https://web.archive.org/...).
  ```

- **Take titles and dates from the source itself,** never from memory. If a date can't be found, write "n.d." rather than guessing.
- **Add an archived copy** (web.archive.org) for any page that's gone, blocked, or likely to move. Old vendor documentation is the usual case. When the original no longer loads, link the archived copy inline as well.
- **End with a line saying when the links were last checked:** "Links checked October 2026."
- **Note how first-hand accounts were used.** When the post leans on someone's recollection, say so in the entry, for example "(recollection, written in 2019)", so readers can weigh it.

## Endings

End with something useful, not a sign-off:
- **the general lesson,** one paragraph;
- **what's next:** the next part of a series, or an open question;
- **what readers can do:** the repo, the commands to try, the RFC to read next, or an invitation to report a different result in the comments.

Older Cloudflare engineering posts often closed with a hiring line tied to the topic. Recent posts end with a "Discuss" block that points readers to where the conversation happens. The personal-blog equivalent is to invite readers into the work: "if you've seen this behave differently on Juniper gear, tell me in the comments".

## Titles, length, formatting

- **Titles** are concrete and specific. They name the thing and promise the angle. Cloudflare's recurring patterns, adapted:
  - "Inside X: how it …";
  - "How I built X";
  - a result with a number ("Cutting LLDP parse time by 40%");
  - a plain dated title for a postmortem;
  - the author's own "…: a weekend project journal".

  A colon subtitle is fine. Avoid clickbait, and question titles the post never answers directly.
- **Length** is usually 1,500–3,000 words of prose; Cloudflare's engineering posts run about 2,000–4,000. A deep explainer may run longer if every section earns its place. A build journal can be shorter.
- **Appendix.** Long background that would stall the story, such as a full header reference or the step-by-step math, goes in a final `## Appendix` section. The main text says what it covers and links down to it. Cloudflare's 2019 regex postmortem put about a third of the post in its appendix.
- **The excerpt** (used in post lists and link previews) is one or two sentences that state the concrete payoff.
- **Paragraphs** are short, three to five sentences. Use lists for genuinely parallel items, not to chop up an argument.

## Things to avoid

- Marketing adjectives ("blazing", "seamless", "robust", "game-changing") and superlatives without a number.
- Throat-clearing intros, and recaps that repeat the post.
- Filler transitions ("It's worth noting that", "Let's dive in", "In conclusion").
- Exclamation marks and emoji.
- Claims that weren't verified (see `research-team.md`).
- Pasting other people's prose, Cloudflare's included.
