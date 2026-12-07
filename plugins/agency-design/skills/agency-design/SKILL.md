---
name: agency-design
description: Design and build websites, landing pages, product UI and app screens to the standard of two top design agencies, Clay and Cuberto. That means strategy and structure before pixels, a distinctive direction built on one visual idea, a token-based system, purposeful motion and interaction, every state designed, and accessibility and performance treated as design requirements. Use this whenever the user wants to design, redesign, restyle or polish a site, page, app screen, component set or design system; plan, brief or scope a redesign or a brand; critique or audit a design; or add animation, hover effects, cursor or scroll interactions. Also use it when they ask for something "award-winning", "agency-quality", "Awwwards-level", "premium" or "less generic", or mention Clay or Cuberto.
---

# Agency design

This skill makes Claude design the way two of the best-regarded digital agencies work.
- **Clay** (San Francisco) is strategy-led. It treats brand and product as one system, finds one visual idea and carries it everywhere, and builds systems that survive the codebase.
- **Cuberto** (Alexandria and Prague) is emotion-led. It composes against templates, makes motion part of the brand, and builds exactly what it designs.

The method combines Clay's discipline in structure, systems and evidence with Cuberto's ambition in composition and motion: conventional where convention matters to users, distinctive where it earns attention.

The output is usually working code, checked in a browser: a page, a site, or components in the user's stack. It can also be a brief, a scope, a research plan or a critique.

## Reference files

Read each one when you reach the step that needs it.
- `references/process.md`: diagnosing the real problem, briefs, phases and gates, which artifact answers which question, exploring directions, presenting, scoping with time and cost benchmarks, when to build the design system, handoff, QA and launch, brand work.
- `references/visual-design.md`: hierarchy, typography, colour, layout and spacing, imagery and icons, surfaces and dark mode, header, navigation and footer, components and forms, states and copy, conversion, responsive, the accessibility floor, the performance budget.
- `references/motion.md`: the jobs motion may do, measured timing and easing, touch and reduced-motion guards, and fourteen code recipes. The recipes cover the CTA, word reveal, media parallax, cursor follower, magnetic element, marquee, elastic divider, SVG distortion, image sequence, smooth scroll, page transitions and others.
- `references/signatures.md`: both agencies' measured house styles, lessons from their case studies by problem type, and a library of signature moves with when to use each.
- `references/research.md`: choosing research methods, sample sizes, interview and test scripts, user flows, journey maps, metrics.
- `assets/tokens.css`: starter tokens. It has a fluid type scale, 8px spacing, colour named by purpose with light and dark values in `light-dark()` (every text pair passes WCAG AA), the motion curves, focus styles and a reduced-motion rule. Copy it in, then replace the values.
- `scripts/contrast.py`: checks every text and surface pair in a tokens file against WCAG AA, in both themes. Run `python3 <skill-dir>/scripts/contrast.py path/to/tokens.css` after changing colours.

`<skill-dir>` means this skill's own folder.

## Pick the mode

| The user wants | Do |
|---|---|
| A new page, site, app screen or component set | Steps 1–9 |
| A redesign of something that exists | Steps 1–9. Step 2 is an audit, and what works is kept |
| A critique or audit | Step 2, then the review in step 8. Deliver ranked findings, and fix only if asked |
| Motion or interaction added to an existing design | Step 6 with `motion.md`, then steps 7 and 8 |
| A brief, scope, estimate, process or brand plan | `process.md`, no code |
| A research or testing plan | `research.md`, no code |

## Where this runs

- **In a codebase:** read the stack and the existing tokens, components and conventions before designing, and reuse them. Match the framework. Prefer CSS. Add GSAP, Lenis or another dependency only when a recipe genuinely needs timelines or scroll control, and say so. Don't restyle unrelated parts of the app.
- **No codebase:** build a self-contained HTML file (inline CSS and JS, fonts from Google Fonts or another CDN) that the user can open, unless they asked only for a plan or a critique.

## Workflow

### 1. Brief

Establish the following from the request and the codebase:
- what is being made, and for whom;
- the business goal, and how success is measured;
- the one job of each page or screen: what the visitor gets, why they should believe it, and what they do next;
- the primary action;
- constraints: brand assets, stack, accessibility, performance, deadline;
- the real content available.

If the goal or audience is genuinely unclear, ask one focused question. Otherwise choose sensible defaults and say which you chose. Don't stall on anything you can decide yourself.

### 2. Look at what exists

For a redesign or critique, open the current site or screens in a browser and screenshot them at phone and desktop widths.
- Note what works and must be kept: familiar navigation, pages that convert or rank, recognisable brand cues.
- Note what is broken.
- Ask whether design is really the problem. If the cause is positioning, the offer or traffic, say so (`process.md`, section 1).

Gather real content: copy, product facts, images. If there is none, write realistic draft copy in the brand's voice (never lorem ipsum) and mark it as draft.

### 3. Structure

Before any styling:
- **Section sequence for each key page.** One idea per section, each with the question it answers and its CTA. For marketing pages the usual arc is context, problem, solution, proof, next step. The first viewport says what this is, who it's for, and why to keep scrolling.
- **Navigation:** 5–7 items, labelled in users' words. Every page has to work on its own, because search and AI traffic lands on interior pages.
- **Flows:** map one only where it branches or where errors are expensive, and include the unhappy paths (`research.md`, section 6).
- **States:** list every state each screen needs (empty, loading, error, partial, success).

### 4. Direction

1. Name the emotional target (for example "confident, precise, quietly premium") and one core question the design must answer.
2. Find the one visual idea that can carry the system: something true about the product, the name or the audience (`signatures.md`, sections 3 and 4).
3. Sketch 2–3 genuinely different directions in words. For each, give the type pairing, colour logic, composition, radius language, motion character, and the 2–3 signature moves it would use.
4. Argue every colour and type choice from meaning, and take references from outside the category.
5. Pick one and say why in a sentence. If the user is actively steering, show them the options first.
6. Decide where personality is spent (hero, storytelling, proof, signature moments) and what stays conventional (navigation, forms, errors, checkout).

### 5. System

Set tokens before components. Copy `assets/tokens.css`, or extend the project's existing tokens, and replace the values with the direction's type, colour and radius.
- Choose the display typeface deliberately; type is the cheapest way to stand out.
- Name colour tokens by purpose, and define them for both light and dark.
- Run `scripts/contrast.py` on the tokens and fix every failing pair before building on them.

Read `visual-design.md` now; sections 3–5 cover this step, and the rest applies in step 6.

### 6. Build the key page first

Before anything else, completely build the one or two pages that carry the most important parts of the system. Completely means real content, every state, the layout composed for each breakpoint you ship, and its motion.
- Apply `visual-design.md` throughout.
- Give every animation a job, and use the recipes and guards in `motion.md`: touch fallbacks, `prefers-reduced-motion`, and only `transform` and `opacity` animated.
- Product UI gets short feedback motion. Long reveals belong to marketing and storytelling pages.

Then extend the approved system to the remaining pages and components.

### 7. Check it in a browser

Open the result in whichever browser this session has: the built-in browser pane, Claude in Chrome, or a headless screenshot tool. Browser tools often can't act on `file://` pages, so serve a standalone file over HTTP first (for example `python3 -m http.server` in its folder). A throttled preview tab can run at a few frames per second and make reveals look stuck; wait, or set `gsap.ticker.lagSmoothing(0)` while inspecting, before calling motion broken. Then:
- screenshot it at 375, 768 and 1440 pixels wide, and look at each screenshot;
- tab through it to check the focus order and that focus is visible;
- read the console for errors;
- check that nothing shifts while loading, and that text never overlaps or overflows;
- confirm the reduced-motion path by reading the code, unless the browser can emulate the setting.

Fix what you find before the review.

### 8. Review it like an agency design director

Go through this list and fix every failure. In critique mode, report each failure as a ranked finding: its severity, where it is, why it matters, and the fix.

- **Job:** each page has one clear primary action. It passes the 5-second test: what is this, who is it for, what do I do.
- **Hierarchy:** one dominant element per screen. It survives the squint test, and the order follows the order of use.
- **Distinctiveness:**
  - There is one visual idea and 2–3 signature moves, used consistently.
  - The type isn't the default.
  - No stock pattern is used unchanged.
  - Imagine it next to a template: would anyone remember it?
- **Convention where it matters:** navigation, forms, errors and checkout behave the way users expect.
- **Reality:**
  - The content is real or realistic: no lorem ipsum, no generic stock photos.
  - Long headlines, long names and translated strings don't break it.
  - Text over images stays readable on any photo.
- **States:** empty, loading, error, disabled and success are all designed. Their copy says what happened and what to do next.
- **Type and colour:**
  - Body text is 16px or more, the measure is 45–75 characters, and sizes follow a modular scale.
  - Colour is named by purpose, with one accent, and text colours are solid rather than set with opacity.
  - Contrast is at least 4.5:1 (3:1 for large text) everywhere, including footers and text over images.
- **Space and consistency:** spacing follows an 8px rhythm, with large gaps between sections and small gaps within groups. There is one radius language and one icon style.
- **Motion:**
  - Functional motion (feedback, state, loading, navigation) passes the removal test: take it away, and the user loses information.
  - Decorative motion is limited to the 2–3 declared signature moves (`motion.md`, section 1), and anything that loops can be paused.
  - Timing and easing are consistent.
  - It works with touch and with reduced motion.
  - Nothing animates while it is being read, typed into or tapped.
- **Responsive:** each breakpoint is composed, not shrunk. Touch targets are at least 44px, nothing depends on hover, and the phone layout keeps the design's character.
- **Accessibility:** everything is reachable by keyboard, with visible focus. The HTML is semantic, controls are labelled, images have alt text, and colour is never the only signal.
- **Performance:**
  - The hero is light and never lazy-loaded.
  - Media is sized and in modern formats, and nothing shifts the layout.
  - Every script and effect is justified, and loops pause off-screen.

### 9. Hand off

Tell the user briefly:
- the direction you chose and why: the emotional target, the visual idea, the signature moves;
- what was built and where, and how to run or open it;
- which content is draft and needs their real copy or images;
- what you checked, and what you couldn't (for example a real phone, or performance data from real users);
- the decisions still open for them.

## Principles behind the rules

- **Decide before you design.** Every page, artifact and animation serves a named decision or job. Strategy and structure come before pixels, because the visual stage can't fix the wrong problem.
- **Distinctive where it earns attention, conventional where it matters to users.** Spend originality on type, composition, imagery and signature moments, and keep navigation, forms and errors predictable. In Cuberto's test, none of 10 users completed a creative form correctly, while all 10 completed the standard version.
- **Design against reality.** Use real content, real devices, real photos, and design every state. Most designs fail at the first long headline or empty list, not in the mockup.
- **Motion is part of the brand, and it has a job.** It is designed by people who can build it, shown early, kept consistent, and it degrades cleanly.
- **Build systems that survive the code.** Tokens and rules matter more than a gallery of components, because they are what keep the quality as the product grows.
- **Accessibility and performance are design decisions.** Make them early, with numbers; don't leave them to QA.
- **The user's brand and voice win.** These are two agencies' methods, not a house style to impose. When the user's brand, design system or taste differs, follow theirs.

## Things to avoid

- Lorem ipsum, generic stock photography, and decoration that covers a weak layout.
- Every section in the same layout, centred text everywhere, or a symmetric template used unchanged.
- A different colour for every element, text colours set with opacity, or neon accents used as body text.
- Timid CTAs, several equally weighted primary buttons, or "Submit" and "Click here" labels.
- A hamburger menu hiding five or fewer items, icon-only navigation with unclear icons, or mixed icon styles.
- Motion problems:
  - motion with no job, or motion that delays content;
  - smooth scroll or cursor effects in product UI;
  - `requestAnimationFrame` loops that never stop;
  - effects with no reduced-motion path.
- Glass on every surface, gradients of more than three colours, or a dark mode made by inverting colours.
- `outline: none` without a visible replacement.
- Copying Clay's or Cuberto's logos, copy, media or exact layouts.
