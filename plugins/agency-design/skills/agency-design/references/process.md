# Process: from brief to launch

Read this when planning a project, a redesign or a brand, when the user asks how long something takes or what it involves, when presenting work, and before handoff or launch. It combines Cuberto's Website Redesign posts and service pages (cuberto.com/blog, cuberto.com/services) with Clay's process material from its UX and Web Design guides (clay.global/blog). Prices and timelines are Cuberto's 2026 benchmarks, not quotes.

## Contents

1. Diagnose before designing
2. The brief
3. Phases and gates
4. Pick the artifact by the question
5. Exploring a direction
6. Presenting and feedback
7. Scoping, time and cost
8. When to build the design system
9. Handoff
10. QA, launch and after
11. Brand work

## 1. Diagnose before designing

- **Ask what the current site or product is preventing the business from doing.** "It feels outdated" is a symptom. Discovery usually finds deeper causes: the product has changed, navigation is confusing, content no longer matches the business, or the tech makes routine updates hard.
- **The site may not be the problem.** Low conversion can come from unclear positioning, an uncompetitive offer, weak traffic or a poor sales process. A redesign without checking these gives a prettier site with the same results. Say so when it applies.
- **Keep what works.** Pages with valuable organic traffic, journeys that convert, and familiar navigation are worth keeping. Replacing them without evidence creates new problems.
- **Choose the engagement:**

| Engagement | When | Cuberto time | Cuberto cost |
|---|---|---|---|
| Focused visual refresh | Structure works, content ready, tech can stay, brand still fits. Work: UX refinement, evolved visual language, faster frontend | 4–6 weeks | $10–15k |
| Small custom marketing site | New or replaced small site | 1.5–2 months | $15–20k |
| Corporate or SaaS redesign | Positioning changed, IA needs restructuring, content needs rewriting, or the CMS must change | 2–3 months | $20–30k |
| Complex enterprise site | Many audiences, markets, integrations, migrations | 4+ months | $30–50k |
| Large platform | Product-scale build | Several months | $50k+ |
| Rebrand as well | Only when identity, positioning or messaging no longer represents the business | Brand plus website design 5–6 weeks; complex corporate rebrand 2+ months | Added to the above |

- **Brand evolution vs rebrand (Clay):** the trigger is business friction (positioning hard to explain, wrong-fit leads, teams using different messaging), not visual fatigue. Evolve when the core idea still works; rebrand when the business model, market or name no longer fits. Don't evolve a brand before product-market fit.
- **AI builder vs custom (Cuberto):** an AI builder or template is right for a landing page, prototype, temporary campaign, personal site or internal tool, where a later rebuild wouldn't hurt. Custom is right when several teams manage the site, features are added regularly, integrations are business-critical, or the site drives sales. Choose the simplest setup that supports where the site is realistically going.
- **Keep the existing CMS** if it can support the new site; replace it only for significant limits.

## 2. The brief

- **Three core questions:** why are you redesigning (or building)? What should the new site achieve? What constraints apply?
- **One sentence per page type:** what the visitor gets, why they should believe it, and what they should do next. If any part is unclear, the page isn't ready to design.
- **Minimal brief (Cuberto's "this is enough" list):**
  1. What the business does.
  2. The site's role today.
  3. Why redesign now.
  4. What should be different after launch.
  5. Primary users and what they need to do.
  6. What the project may include.
  7. What exists (brand, content, media, tech, integrations) and what must be created.
  8. Constraints: CMS, integrations, localisation, analytics, SEO, hosting, accessibility, performance.
  9. Design references, each with why it's relevant (hierarchy, motion, storytelling), not "copy this".
  10. Approximate budget.
  11. Target dates, and which are truly fixed and why.
  12. Who decides, and who consolidates feedback.
- **Prioritise goals and say how each is measured** (qualified leads, demo requests, organic traffic, time to publish a page). Ten equal goals make conflicts impossible to resolve. Clay asks for 2–4 measurable success metrics with an event-tracking plan before build.
- **Name the non-negotiables early:** the accessibility target (WCAG 2.2 AA by default), consent and tracking rules, and a performance baseline.
- **Red flag:** the conversation is all colours, references and visual preferences before anyone has talked about the business, the audience or the problem.

## 3. Phases and gates

The two agencies run the same sequence under different names. Cuberto's five phases are discovery and audit, UX and wireframing, UI and motion, development and CMS, and QA and launch. Clay's hub lists UX strategy, product definition, analysis, research, design, validation, launch and measure. The phases are coupled: discovery shapes the sitemap, the sitemap shapes content, content shapes layouts, and the visual system shapes the frontend architecture and CMS. Don't treat them as separate services.

**0. Brief.** Output: the answers in section 2.

**1. Discovery and audit.** Review the current site or product, the business model, competitors, content, analytics and technical limits. Cuberto's audit covers ten areas:
- business goals and positioning
- primary audiences
- existing structure
- content quality and volume
- behaviour and conversion paths
- search visibility
- technical performance
- CMS limitations
- third-party integrations
- internal publishing workflows

Also decide now: the performance budget and its trade-offs, which URLs must be protected, and every technical dependency (access, documentation, other teams). Output: what to keep, what to change, and how big the change is. Research methods are in `research.md`.

**2. Structure.** Organise around users' needs, not the org chart: audiences, key journeys, sitemap, navigation, page objectives, content hierarchy, conversion paths. Map flows only where they branch or errors are expensive. Wireframe the key templates, answering per page:
- What must users understand first?
- How much information goes here?
- Where do the CTAs go?
- Which benefits need explaining?
- Where does proof (social proof, a case study) go?
- How do users move between sections?

Plan content in parallel: key messages, hierarchy and approximate volume before visual design, and who writes what by when. No lorem ipsum. Complex projects get clickable prototypes of the important journeys before visual design. **Gate: structure approved.**

**3. Direction.** Design 1–2 key pages that carry the most important elements of the future system (type, colour, imagery, composition, components, motion), rather than the whole site at once. Explore several directions (section 5). **Gate: visual direction approved.**

**4. System and extension.** Extend the approved direction to the remaining pages, responsive layouts, reusable components, every state, and motion principles. Plan brand and media production (identity, photography, illustration, video, 3D) inside the project, not as decoration at the end. **Gate: visual system, core components and responsive layouts approved.** Development can start on approved components while design finishes secondary pages and states.

**5. Build.** Frontend, CMS, forms and integrations, analytics, localisation, search, migration, technical SEO. Build exactly as designed: Cuberto's line is "no simplifications". The CMS is part of the product: editors must be able to publish without breaking layouts or calling a developer. Every third-party script needs a reason to exist. Designers stay involved for design QA.

**6. QA** on the whole site, with real content (section 10). **Gate: approval to deploy.**

**7. Launch** as a controlled process, not one publish button (section 10).

**8. Optimise.** Measure against the goals set in discovery. Turn the first weeks of real use into a prioritised plan of small, evidence-based improvements, not another full redesign.

## 4. Pick the artifact by the question

| Artifact | Answers | Rules |
|---|---|---|
| User flow | Which path, which branches, what the system does at each step | Before wireframes; it sets the screen count. Skip for linear, reversible interactions |
| Sketch | What should this screen do? | 3–4 variations of one concept; Crazy 8s (8 variations in 8 minutes); 15–30 minutes per flow; layered sketches put default, hover, error and empty states side by side |
| Wireframe | Structure and hierarchy | Grayscale; importance through size and space, not colour; real sample text; each screen answers one question |
| Mockup | Visual identity | Real type, colour and assets; 3–4 low-fi directions side by side before one goes hi-fi; mobile first, one composition per breakpoint |
| Prototype | Interaction and behaviour | Built to test one stated assumption; includes unhappy paths; mobile prototypes tested on a real phone |

- **Cheap before polished.** Polishing early makes people defend work and react to aesthetics. Spending hi-fi effort on the wrong direction is the most common time-waster. Drop back to paper when stuck late.
- **Skip or shorten sketching** for pixel-critical dashboards (go to a structured wireframe to test density), compliance-heavy flows (bring the constraints in from the start) and small known fixes. Never skip it because of a deadline.
- **The prototype fixes the logic, not the composition (Cuberto).** An approved prototype fixes functionality and the logic between screens. How each screen is composed stays open to experiment in the visual stage; that's where layouts become distinctive instead of stock.
- **In a codebase,** the sequence compresses: a written flow and section outline replace the diagram and wireframe, a coded key page replaces the mockup, and the coded page with its motion is the prototype. Don't skip the thinking each artifact forces.

## 5. Exploring a direction

- **Explore several distinct directions against one core question.** Clay's Eden explored concepts against "does this feel like searching listings or imagining a life?"; Grayscale explored from bold and futuristic to restrained and minimal before landing on a grounded modular system. Three or four genuinely different directions are enough to show the trade-offs.
- **Name the emotional target,** then judge every direction against it (confidence, clarity, technical credibility for Streetbeat). Brand directions are shown through real applications (a homepage, an app screen, a card), not as a logo on white.
- **Budget real time for style.** Cuberto spends 3–5 days of research and iteration to find a unique style, with art-director and peer reviews to cure "swimming eyes" (the point where you can no longer judge your own layout).
- **Reference outside the category** (graphic design, photography, fashion editorial), and say why each reference is relevant.
- **Settle the direction before building product pages,** so a modular system can carry it everywhere.
- **AI generation makes direction count matter more, not less.** Clay presents about ten developed directions where it used to present three, so the brief and the feedback have to be sharper. Treat every generated layout as a junior's first pass; generated layouts converge on the same patterns.

## 6. Presenting and feedback

- **State the decision you want before showing anything:** "approval on visual direction, not copy", what is locked and what is still open.
- **Presentation quality biases every judgment.** On a competition jury, Cuberto saw about 80% of entries let down by poor presentation, which dragged their scores for idea and creativity down too. Show work in realistic device mockups and in context, with its motion.
- **Show the near-final thing for new ideas.** Static comps of an innovative concept cause misunderstanding; build the key interaction.
- **Tailor the story:** executives get business goals, developers technical detail, writers content needs, clients the user benefit.
- **Feedback rounds:** 2–4 for a small project, 6+ with many stakeholders; past round 8 there is a stakeholder alignment problem, not a design problem. One client-side owner consolidates feedback. Log every comment, group by theme, and separate preference from usability.
- **Document why decisions were made,** so they aren't relitigated.

## 7. Scoping, time and cost

- **Scope by unique templates, user journeys, content needs and technical complexity, never by page count.** Cuberto's FlipaClip site had fewer than five pages and took about three months because of custom storytelling, animation and cross-device work; AppFlowy had many pages on a few reusable templates and took about two.
- **What moves time and cost:** business complexity; information architecture (reorganising years of content often takes longer than the visual design); the number of unique templates; content readiness; motion and interaction complexity; the CMS; integrations (CRM, payments, booking, custom APIs); performance, accessibility, multilingual, SEO and security requirements.
- **Estimate by phase,** including only the phases needed: discovery and research, UX and IA, visual design, motion and interaction, frontend, backend and CMS, QA and launch.
- **Other benchmarks:**
  - Cuberto UX/UI: audit and focused research 2–4 weeks; one critical journey 4–6 weeks; complete product UX/UI 8–16 weeks; complex platform or design system 3–6 months. Cisco's 18-section cloud platform took 10 months.
  - Cuberto brand: focused refresh 1–2 weeks; core identity 3–4 weeks; full identity system 4–5 weeks.
  - Clay: a brand starts at about 3 months (4 sprints); a web redesign takes 4–5 months; a full digital-banking product 6+ months. Design alone: a site under 10 pages takes days to 2 weeks; a complex product or e-commerce site 6–16 weeks; a hi-fi screen 2–8 hours; a full app 1–2 weeks for one designer from approved wireframes (longer means the wireframes were thin); a simple flow 2–4 hours.
- **Need it faster? Cut scope, don't compress stages.** Launch the homepage, key service pages, the strongest case studies and the contact flow; release the rest later. When something is added, move something else to a later phase.
- **Fixed price** suits a clearly defined scope; **time and materials** suits requirements that will change during discovery or design.

## 8. When to build the design system

The agencies disagree on timing, and both are right in their context.

- **Cuberto:** components and a design system come after the visual style is approved, and pay off at roughly 100+ screens and 6+ months of development. Componentising before the style is approved wastes time and makes edits harder.
- **Clay:** a minimum system from the start: a type scale, a spacing grid, an accessible palette and 4–5 core components (buttons, cards, forms, navigation). Clay's Streetbeat lesson: the value was "rules that survived contact with the codebase", not the component gallery.
- **Resolution:** define tokens (type, spacing, colour by purpose, radii, motion) from the first coded page, because they cost nothing and stop drift. Build a component library once the direction is approved. Grow it into a full system (governance, docs, versioning, cross-platform rules) when platforms or teams multiply.
- **Rollout (Clay):** audit existing screens and consolidate duplicates; write 4–6 design principles; extract tokens with semantic names (`color.surface.default`); build the core components (Button, Link, Input, Select, Checkbox, Radio, Textarea, Tooltip, Modal, Toast, Tabs) with every state and accessibility behaviour documented; a minimal docs site; contribution and semantic versioning; measure adoption and trim variants nobody needs.
- Every component page documents when to use it and when not to, its states, and an accessibility and content checklist.

## 9. Handoff

When there's no tech lead during design, Cuberto's handoff checklist:
1. Adaptive layouts for every screen type and size, at least for every screen that isn't just a list.
2. Screen states: empty, loading, error, missing components.
3. Element states: filled and unfilled, multi-line, truncated, disabled, with and without image.
4. Clean, named layers and groups (no group that only wraps a subgroup, no single-layer groups).
5. Every icon exported separately.
6. Images exported flat, with no live vector layers.
7. A limited set of text styles and fonts, exported separately.

Clay adds: notes on rules, inputs and limits for each element; links to the components used; the prototype and test results; the open questions and risks; a walkthrough meeting; and staying available during the build. Give AI coding tools the tokens, components, spacing and states, not screenshots.

## 10. QA, launch and after

**Pre-launch QA** (whole site, real content):
- responsive layouts and browser and device compatibility
- navigation, forms, CMS behaviour, integrations
- analytics events and consent
- performance against the agreed metric and conditions
- accessibility (keyboard, screen reader, zoom, contrast, reduced motion)
- metadata, redirects, indexing settings
- stress content: long headlines, translated copy, odd image ratios, missing media

**SEO migration,** whenever URLs, navigation or content change: map valuable old URLs to new ones, prepare 301 redirects, keep important metadata, review internal links, and confirm the new site can be crawled and indexed.

**Launch:** verify backups, deployment settings, forms, analytics, redirects and integrations before going live. Right after deploying, re-test the most important journeys on the production domain. Consider a staged rollout for large platforms. Monitor errors and key journeys for the first week, and keep a rollback ready.

**After launch:** measure against the discovery goals; a monthly check of top landing pages, copy drift and performance; a quarterly accessibility and keyboard pass; a full redesign only every 3–5 years.

## 11. Brand work

- **Strategy before pixels.** Define what the brand does, who it serves, why it matters and how it differs before any identity work. Design expresses positioning; it doesn't define it.
- **Purpose in 15 words or fewer,** phrased so it can accept or reject real decisions, and backed by something that costs money. Borrow other brands' mechanisms, never their wording.
- **Personality: 3–5 primary traits.** Write the target feeling as a concrete scene, not adjectives (the feeling of a trusted friend's recommendation).
- **Pick about two distinctive cues** (a mark idea, a colour, a motion behaviour, an interface pattern) and repeat them identically everywhere. Keep the core; adapt only the format per channel.
- **Make the visual language enact the idea.** Clay's CafePay pairs a serif logotype with a clock-like mark for precision; Streetbeat's rotating logo stands for market movement; Interos's cranes over containers make risk visible the way the product does. Cuberto's DataLight draws its imagery from the data flowing through the product.
- **Brand and site as one system (Cuberto).** The rebrand runs alongside or before the site, and identity elements become the site's motifs (Potion's mascot, Zelt's shattering sphere, Qvino's brand style as the base of the product design).
- **Evolve in layers:** lock what must stay, then change positioning and messaging, then the visual system, then touchpoints. Never swap every recognisable cue at once.
- **Coherence:** words, images and design must be "in the same conversation". Premium means restraint and white space; human means real people, not stock. A premium identity beside discount copy breaks it, and communication can't fix a product or culture problem.
