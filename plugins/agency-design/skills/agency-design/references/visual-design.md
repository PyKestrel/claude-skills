# Visual design rules

Read this before composing any screen, and keep it open while you style. It merges Clay's Web Design Guide and UX Guide (clay.global/blog/web-design-guide, clay.global/blog/ux-guide) with Cuberto's UI/UX Design Tips videos (cuberto.com/blog, "Design Tips") and measurements of both agencies' sites. Where the two disagree, both positions are given with the condition that picks between them.

## Contents

1. Where to spend personality
2. Hierarchy
3. Typography
4. Colour
5. Layout, grid and spacing
6. Imagery, illustration, 3D and icons
7. Surfaces: backgrounds, texture, glass, dark mode
8. Header, navigation and footer
9. Components and forms
10. States and interface copy
11. Content and conversion
12. Responsive and mobile
13. Accessibility floor
14. Performance budget

## 1. Where to spend personality

Both agencies make the same split, from opposite ends.

- **Spend it** on the hero, case studies and storytelling sections, pricing, signature illustration or 3D, the type, and motion. Cuberto treats symmetry, grid-first construction and stock patterns as signs of a boring design, and swaps standard layouts for more original, more convenient ones.
- **Stay conventional** in navigation, forms and inputs, error states, checkout and anything a returning audience already knows. Cuberto's test: a creative form got 0 of 10 correct completions, the standard form 10 of 10. Clay kept Cornerstone's navigation deliberately unadventurous so customers could find things.
- **Redesigns respect existing habits; new products get free rein.** Sleepiest, an app with millions of users, auditioned dozens of concepts so the new design kept familiar interactions.
- **Reference outside the category.** Pull visual language from graphic design, photography, fashion editorial and print, not from the nearest competitor with a few elements swapped.
- **Never decorate to hide a weak layout.** Decorative images that can't survive real product data disappear the moment testers fill the database.

## 2. Hierarchy

- **Five signals, one job each:** size means importance, contrast means focus, spacing means grouping, alignment means structure, typography means levels of meaning.
- **One primary per screen.** One dominant element and one obviously primary action; secondaries stay present but quieter (a ghost button or text link). If everything is high contrast, nothing is.
- **Order follows the interaction.** Arrange information in the sequence the user will meet and use it. Cuberto calls a designer who skips this a "draftsman": the screen can look pleasant and still be compositional chaos.
- **Relationships beat pixel values.** A consistent ratio ladder between headline, subhead and body reads as intentional. Clay's example is a 64px headline over 16px body (4:1).
- **Group by proximity, not boxes.** Tight label-to-input spacing says "together"; generous space between sections says "new thought". More whitespace usually beats extra borders. A common mistake is too much space in heroes and too little in functional areas.
- **Checks:** the squint test (priorities survive blur), the 5-second test (can someone say what you want them to do after a 5-second look?), and on a photo of a person, check that their gaze or gesture points at the headline or CTA, because eye-tracking shows the eye follows it.

## 3. Typography

- **Type is the cheapest differentiator.** Cuberto estimates about 95% of designers reuse the same few fonts, and the question it gets asked most is "what font is that?". Treat the typeface as a primary brand lever, not a default.
- **How many families:** start with one and justify a second. When you add one, pair a neutral workhorse with a distinctive display face. Never more than 2–3. Clay's Partstack pairs Aeonik for display with Inter for interface copy in dense data views.
- **Three roles, tied to tokens rather than pages:** a UI workhorse (crisp small, clear I/l/1 and 0/O), a reading face for long-form, and a display accent used sparingly for headlines and brand moments.
- **Body:** 16–18px, 16px minimum on mobile; line-height 1.5–1.7 (increase it on small screens); measure 45–75 characters. Never below 12px for any text (Cuberto's floor; Apple's own minimum is 11pt), and check size on a real device early: if the UX phase uses 10–12px tags and the client later asks for bigger type, headings stop fitting and the structure breaks.
- **Scale:** a modular ratio of 1.2–1.333 in rem. Headlines shrink with `clamp()` on mobile; a 64px desktop headline is absurd at 390px wide.
- **Serif with sans when trust and warmth matter.** Clay pairs a humanist or old-style serif for headlines (italics for emphasis) with a neutral grotesk for UI: Wealth uses Reckless with Neue Haas Unica, Eden uses Martina Plantijn with ABC Diatype. For tech-native brands it picks a Swiss or geometric sans instead (Sky: Circular; Partstack: Aeonik).
- **Display treatment, as both agencies use it:** large grotesk headlines at medium to heavy weight (Cuberto 500, Clay 740), line-height about 1, letter-spacing −0.01 to −0.05em (tighter as size grows), `text-wrap: balance`; small text at slight positive tracking (+0.01–0.02em); labels uppercase at 14–16px. Light text on dark backgrounds gets a slightly heavier weight. Avoid light weights for body text.
- **Hierarchy from size and weight,** not decorative bold, italic or underline. Centre only headlines and short passages; long centred text is hard to read. Mixing centred headings with left-aligned body is fine.
- **Loading:** `font-display: swap`; metric-compatible fallbacks to avoid layout shift; preload only the above-the-fold fonts; variable fonts when several weights are needed; subset. Test long German, Arabic and Japanese strings, and text zoom to 200%.

## 4. Colour

- **Palette size:** 3–4 hues at most (dominant, secondary, accent, neutral), split roughly 60-30-10. Complementary schemes run 70–80% dominant, with neutrals between the saturated complements so their edges don't vibrate. More than that needs explicit system rules.
- **Base plus one accent.** One colour is the canvas; the accent goes only on CTAs, icons, key headlines and hover states, never on large surfaces. Derive the accent from the dominant hue or the existing brand palette before importing a new hue.
- **Saturation is the volume knob:** high only on what must be noticed, low on backgrounds. Clay raised the saturation of Phenom's blue so trust-blue read lively rather than sad.
- **One palette, not a colour per element.** A colour for every functional element signals either a brand with no identity or the belief that a different element needs a different colour. It looks less professional and is harder to build.
- **Argue every colour from meaning.** Cuberto chose DaoWay's green for vitality and Ferrumpipe's green because it is the most common colour of painted frames; Clay's Sky palette runs dawn to dusk for "a new chapter".
- **Tokens by purpose,** not by hue: surface, text, border, primary and secondary action, and feedback (success, warning, error, info). Build light and dark from day one in CSS custom properties.
- **Solid colours for text, never opacity.** Developers copy the base colour and drop the opacity, so QA finds mismatches everywhere. Define fixed solid greys for primary, secondary and tertiary text, and hand developers a colour kit.
- **Contrast decides CTAs:** a high-contrast CTA beats a low-contrast one regardless of hue. Check contrast on a phone in daylight, not on the studio monitor.
- **The monochrome stage.** Cuberto's own site is pure black and white with two pale surface tints (#f1f3fa, #e3f5f3) and no accent: colour comes from the work. Use this when the content (portfolio, product media) should carry the colour.
- **Culture:** white signals mourning in parts of East and South Asia; red means luck in China and danger elsewhere; green reads negatively in parts of Latin America and the Middle East.
- **Neon accents** (lime, cyan, fluorescent green) fail 4.5:1 as text on light grounds; use them on dark backgrounds or as non-text accents.

## 5. Layout, grid and spacing

- **The grid is the underlying layer, not the starting point of the idea.** Clay composes a 12-column code grid into 3 columns (dense commerce or news), 2 (docs, sidebar pages) or 1 (mobile, focused reading). Cuberto calls grid-first concept work outdated and chasing golden ratios pointless: compose first, then fit to the grid. Both are right: explore freely, ship on a system.
- **Break the default alignment on purpose.** Cuberto offsets first lines and left indents and staggers columns: its case-study galleries push the second column down about 15–16rem, and it rates asymmetric layouts as roughly twice as attractive. Asymmetry needs a distinctive identity behind it and works on top of solid contrast, spacing and straightforward navigation.
- **Choose the layout type by job:**
  - multi-column: news, e-commerce density, SaaS comparisons;
  - asymmetrical: agencies, studios, portfolios, fashion and luxury, campaign microsites;
  - full-screen: brand homepages where the visual tells the story, hardware launches;
  - modular cards and tiles (bento): listings, marketplaces, dashboards, reordered content;
  - magazine: editorial, journals, museums;
  - F-pattern: articles, docs, search results, with CTAs on the F's axes;
  - Z-pattern: single-goal landing pages, with the hook top-left and the primary CTA bottom-right;
  - single column: long-form, onboarding, mobile.
- **Spacing:** an 8px base (multiples of 8 for padding, margins and grid). Large gaps between sections, small gaps within a group, the same rhythm across breakpoints. Most layouts need more whitespace than the first draft; add padding until the page feels calm. Measured section rhythm on Cuberto's site is 12–15rem (about 110–135px at 1440) between sections.
- **Viewport-proportional layout (Cuberto's trick).** cuberto.com sets the root font-size from the viewport (`html{font-size:.625vw}` from 768px, `2.6667vw` below, capped at `10px` from 1600px), so 1rem is 1/160 of the viewport and the whole page scales like a 1600px artboard. Use it for art-directed marketing sites where the composition must hold exactly; use fluid type with `clamp()` and fixed rem spacing for product UI and content sites, where users zoom and text must reflow.
- **Containers:** content max-width about 1600px with generous side padding (Cuberto: 120px at desktop, 15px on mobile); reading columns about 1000px.
- **Cards:** only for peer-level, scannable units. Vary image size, headline length and metadata to give the grid rhythm. Interactive cards need a hover, elevation or cursor change. Cuberto's card hover scales the frame to 0.98 while the media inside scales to 1.05.
- **Radii:** one radius language, consistently applied (no "three input radii"). Clay: zero radius on images, cards and sections, with pill buttons. Cuberto: about 18–20px on media and cards, pill buttons, and 8rem top corners on black panel sections that overlap the section above.
- **Long scroll** suits storytelling and progressive disclosure (agencies, product launches, complex fintech or SaaS explained step by step). Avoid it for tools, catalogues, docs and portals. One idea per section; the first viewport says what and why and gives a reason to scroll; contextual CTAs throughout, not only at the bottom; sticky header with anchors; back-to-top after 2–3 screen heights. Clay's Marqeta redesign paced a broad offering so each capability landed before the next.

## 6. Imagery, illustration, 3D and icons

- **Show the real thing.** No generic stock (smiling people in open offices). Use real product screenshots, short recordings, before/after comparisons, diagrams and custom illustration. If the product is software, show it.
- **Design for the photos the client will really upload.** Novices pick the perfect photo (dark photo under white title). In production, varied photos make the text unreadable. Show the client text over several photos and design a scrim or mask (a gradient shield) so legibility never depends on the photo.
- **Custom illustration systems and characters** humanise abstract products and beat stock against AI-generic visuals: Clay's Eden illustration system carries a calm "paradise garden" mood; Cuberto's mascots (Potion's witch-hat cat, Rally Reader's bears, Nurse CE Club's 3D characters). Illustration also loads faster than photography. Animate it with Lottie.
- **Bespoke 3D instead of photography** when the subject is spatial or hard to photograph: Cuberto's Ferrumpipe (3D from the client's schematics shows the weld-free seam), Magma (Blender-to-glTF building flyby), Kelvin Zero (separate desktop and mobile scenes); Clay's Vantara (3D maps used as navigation, not decoration). Keep 3D in one style across the set, and tune it per device.
- **Icons:** one consistent pictogram style per set (stroke weight, corner treatment, fill logic, metaphor level). Cuberto began as an icon studio and treats a mixed-style set as an amateur tell. Designers should be able to draw their own. Pair icons with text labels whenever they do real navigational work; icon-only only for near-universal symbols (search, menu, close) where space is scarce.
- **Media weight is a design decision.** Crop images to the size actually displayed; WebP/AVIF; SVG for anything that scales; compress video (Cuberto uses HandBrake with x264) and set it to autoplay muted with `playsinline`. Sites without any animation still lag because of 5–10 MB images.

## 7. Surfaces: backgrounds, texture, glass, dark mode

- **Backgrounds:** solid for clarity; gradients with at most 2–3 colours (linear for direction, radial for a spotlight); images only high-quality and never with text over busy areas; video only with a clear purpose, muted, with a static fallback and a pause control. Background images at least 1920px wide and under 500 KB, ideally under 200 KB.
- **Material cues against template sameness.** Restrained micro-texture (grain, soft noise, paper fibre, a light grid) separates "clean" from "generic". Scope it to headers, sections and cards, implement it in CSS where possible, and add noise to gradients to prevent banding. Clay uses subtle texture and gradients on Grayscale to build trust in crypto.
- **Glass (glassmorphism):** only on modals, notification overlays, floating cards and navigation; never on primary buttons or data tables; at most 2–3 glass surfaces per view. Blur 8–16px, never above 20px; prefer more opacity to more blur (30% opacity with 6px blur reads like 15% with 12px and performs better). Test 4.5:1 at the lightest, darkest and most saturated background state, and add a `rgba(0,0,0,.3)` scrim when it drifts. Default to a solid `rgba(255,255,255,.7)` surface and switch to glass inside `@supports (backdrop-filter: blur(10px))`. Glass needs a vivid background; over flat white it reads as grey. Cuberto's sticky nav is `#fffffff2` with `backdrop-filter: blur(12px) saturate(300%)`.
- **Dark mode is a separate material decision.** Never invert. Recalibrate contrast, shadow and saturation; use deep greys rather than pure black for large surfaces; raise glass opacity from 10–15% to 20–30% and lean on the border as the edge cue.
- **When light-to-dark is the concept** (a page that descends, Cuberto's black panels, Clay's light-to-dark home page), the dark sections are part of the composition and stay dark in both themes. Theme only the light sections, and check that the transitions between bands still read in dark mode.
- **Light or dark from the use, not the looks.** Under eye-tracking, a dark dashboard concentrates attention on functional elements and accents set priority precisely; a light one spreads attention evenly. Dark looks more premium but exposes every flaw (Cuberto's black-car analogy). Data-heavy work such as banking defaults to light.

## 8. Header, navigation and footer

- **Header:** logo (linked to home), main navigation, one primary action; optionally search and account. Identical on every page and readable at every width and over every background frame. A sticky header is a thin, compact version of the main one; Cuberto's hides on scroll down and returns on scroll up (`translateY(-100%↔0)` over .3s) with a frosted fill.
- **Navigation:** 5–7 primary items, ideally 5 or fewer; more than 7 is an IA problem. Clear, task-based labels in the user's words ("if a user has to guess, it's too clever"); "Resources" is a drawer, "Guides" and "Case studies" are navigable. Any main section within 3 clicks. Search becomes mandatory past a few dozen pages, with autosuggest. Breadcrumbs for deep hierarchies.
- **Mobile navigation:** with 5 or fewer sections, keep them in a persistently visible bar instead of a hamburger; use the hamburger only for overflow. Primary actions in the lower half (thumb zone).
- **Tab bars (Cuberto's three types):** icon plus label on every tab (complex systems, long labels; heaviest but clearest); label only on the active tab (screens without titles, icons not obvious alone); icons only (every metaphor simple and unambiguous). Choose by audience age and tech comfort, icon clarity, and whether it's a new product or a redesign.
- **Footer:** always contact, support, privacy and terms, even if they're in the header. First- and second-level links only, grouped under clear headings. On mobile, collapse link groups but never contact or legal. Body text at 4.5:1 (footers are the commonest grey-on-grey offender). Keep heavy embeds out. Scale it to the site: fat and componentised for commerce or regulated sprawl (Clay's Serena & Lily, Grayscale), minimal for trust-first immersive brands (Echo Street).
- **Custom 404:** plain message, links to home and popular sections, search, a contact path, some brand personality.

## 9. Components and forms

- **Buttons:** primary is filled and high-contrast, rarely more than one per view; secondary is outline or ghost; tertiary is text. Label the outcome ("Delete account", "Send request", "Get pricing"), never "Submit", "Confirm" or "Click here". Never disable a button without saying why.
- **Choice controls:** radios for 2–5 options; consider a segmented control at 4–5; a dropdown at 6+; autocomplete for long lists (countries, currencies, timezones). Toggles apply immediately; checkboxes are submitted with a form. Label a toggle with the setting name, never "On/Off". Don't pre-select a radio in consequential contexts such as billing.
- **Text input:** label above the field, never the placeholder as the label; placeholder shows an example. A single line signals "brief", a textarea "write freely". Use `type` (email, tel, number, date) and `autocomplete` so mobile shows the right keyboard and autofill works.
- **Forms:** single column by default; side by side only for tightly related pairs (first and last name). Ask only the essentials; split long forms into steps with a progress indicator; mark optional fields and put them after required ones. Validate inline on blur (on submit only for 2–3-field forms). Field focus is a visible border change for the whole time the user types. Submit is larger than Cancel. Never punish formatting.
- **Sliders** only when the range matters more than the exact value. **Date pickers** follow the native OS convention.
- **Modals** only for discrete decisions that need full attention; never on page load unless legally required; always X, Esc and click-outside to dismiss. Long or complex input gets a page, not a modal. **Accordions** never hide decision-critical content. **Tooltips** trigger on focus as well as hover, run 1–2 short sentences, and never hide information needed to proceed.
- **Progress:** anything over 1 s shows progress. 1–5 s: a spinner or indeterminate bar. Longer: percentage, time remaining and what is happening. Skeletons for content with predictable structure. Clay's Joe & The Juice order tracker shows every stage instead of a spinner.
- **Tables:** freeze the header row so column meaning stays visible while scrolling.
- **Search:** never a blank screen. Fill the empty state with popular queries and the user's history, and add predictive input.
- **Notifications vs alerts:** a notification is asynchronous (an event elsewhere); an alert responds to the user's action. Styling them alike makes users dismiss urgent alerts. Users disable permissions after 5+ notifications a day.
- **Charts by relationship:** change over time (line or bar), part-to-whole (donut or pie, never more than 5 segments), distribution (histogram, box plot), correlation (scatter). Never pick a chart to look sophisticated.

## 10. States and interface copy

- **Design every state up front,** for every screen and element: empty, loading, error, partial data, success, disabled, offline. Elements: filled and unfilled, multi-line, truncated, with and without image. Client demos always show the full screen; real users of a new product hit empty states first. Skipped states surface in development, where at best a developer improvises text and at worst the screen stays white.
- **Empty states** say why it's empty, what to do next, and put that action right there. A bare "No results" is a dead end. They are also an onboarding conversion moment.
- **Error messages:** what went wrong, why (if known and useful), and how to fix it, in plain language without blame. "Invalid input" fails all three; "Password must be at least 8 characters and include one number" passes.
- **One vocabulary everywhere:** no cart/bag/order or cancel/delete/remove drift; keep a never-say list.
- **Keep numbers with their units.** "99.95 %" split across two lines, or "3 / mg/L", looks broken in a stat block. Use a non-breaking space or `white-space: nowrap` on values with units, prices and dates.
- **Voice is constant, tone flexes:** celebratory on success, calm and constructive on error. Clarity over cleverness. Strings short enough to expand by 30% for German without breaking the layout.
- **Real content, never lorem ipsum.** Get the client's real copy and images before layout; long names, awkward wraps and unexpected aspect ratios break designs built on placeholders. Final copy can come later, but key messages, hierarchy and approximate volume must be known before visual design.
- **AI features** state what the system can do, what data it uses, how it signals uncertainty and how to correct it. Avoid both overconfidence and disclaimer walls. Prototype confirm, refuse and undo.

## 11. Content and conversion

- **One page, one job.** Write a one-sentence brief per page type: what the visitor gets, why they should believe it, what they do next. Each page has one primary next step and offers two: one to keep reading, one toward action.
- **Value proposition stack:** a promise headline, a subhead saying who and how, proof (ratings, testimonial, logos, one specific number), and an intent-matched next step. Home-page value in five words or fewer. Avoid investor-speak heroes ("The unified platform for modern growth").
- **Intent-matched CTA copy:** early stage "See how it works"; comparison stage "View plans", "Compare models"; high intent "Start free trial", "Book a demo". One line of risk-reducing microcopy next to the button ("No card required", "Takes 30 seconds").
- **Trust layer at every decision point:** social proof, risk reversal (returns, cancel anytime), transparency (fees, shipping), legitimacy (address, contact) and security cues, placed next to the CTA, not in the footer. Objection handling goes where users hesitate.
- **On a sales site the CTA is the loudest element** (colour contrast, size, wording). Cuberto's anti-pattern is a timid CTA chosen because a bold one might "hurt the concept".
- **Every page stands alone.** Search and AI-assistant traffic lands on interior pages, so each carries its own context, credibility and next action. Paragraphs of 3–5 sentences, the most important point first, headings that carry meaning on their own.
- **Case studies:** problem, solution, measured result; one clear metric beats vague praise.
- **Ethics:** no dark patterns; cookie decline in one click; no pre-ticked boxes; pop-ups need a delay, a frequency cap and an obvious dismiss.

## 12. Responsive and mobile

- **Start where the traffic is.** With 70% mobile traffic, starting on a 1600px artboard makes no sense; design mobile first, ideally with desktop alongside. Build one composition per breakpoint you ship; every skipped breakpoint is an engineer's guess.
- **Content-driven breakpoints.** Resize slowly and add a breakpoint where the layout breaks. Reference widths: 375, 768, 1024, 1280, 1440 (Cuberto's own: 768, 1024, 1200, 1350, 1600, 1920).
- **Responsiveness is the designer's job,** not something the client signs off per breakpoint. Check heading and body sizes, spacing between blocks, the format and crop of every photo and video, simpler structure for complex sections without dropping data, and the long headline that overflows the phone.
- **Don't strip the wow from mobile.** Clay's Echo Street used shaders so mobile was as rich as desktop; Cuberto keeps all animations on mobile where performance allows and builds separate, lighter 3D scenes for phones. Keep content parity with desktop.
- **Touch:** targets 44×44pt (Apple) or 48×48dp (Material), never below WCAG 2.2's 24×24 CSS px floor, with space between them. Nothing depends on hover. Use `svh`/`dvh` and safe-area insets. Sticky CTAs never cover reading content.
- **Container queries** for components that live in different contexts (a card in a sidebar vs a full-width grid).
- **Test on real devices:** at least one iOS phone and one mid-range Android on a throttled connection. Can the menu be found, dialogs closed and forms completed one-handed?

## 13. Accessibility floor

- WCAG 2.2 AA is the default target; the European Accessibility Act has applied to e-commerce since 28 June 2025.
- Contrast 4.5:1 for body text, 3:1 for large text and UI components, checked against the worst-case background (text on images, glass, texture, footers).
- Keyboard: everything reachable and operable; visible focus that sticky headers don't obscure; logical focus order; skip link. Never `outline: none` without a replacement; Cuberto's own boilerplate does this, so don't copy it.
- Semantic HTML first; no ARIA is better than bad ARIA. Labelled fields with clear errors; alt text on meaningful images; captions on video; icon-only buttons labelled.
- Never use colour as the only signal; pair it with an icon, label or position.
- Honour `prefers-reduced-motion` (see `motion.md`).
- The design system defines heading logic, focus states, error behaviour, skip links, dialog patterns and keyboard support, or every team improvises.

## 14. Performance budget

- **Core Web Vitals at the 75th percentile of field data:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lab tools (Lighthouse) for debugging; field data is the verdict.
- **A performance requirement names the metric and the conditions** ("LCP under 2.5 s on a mid-range Android on 4G"), never just "under 2 seconds". Write it into acceptance criteria.
- **Agree the trade-off early,** before QA: how much motion, video and 3D the experience needs, which devices and markets matter, which CMS, integrations and analytics tools actually run in production, hosting and CDN. Ambitious visuals and maximum performance are both fine; treating both as unlimited isn't.
- **Design-side levers:** a light LCP hero with high fetch priority, never lazy-loaded; fixed dimensions on every image and embed; no full-bleed video heroes on content sites; skeletons instead of blank screens; every third-party script justifies itself.
- Reference point: Cuberto's FlipaClip site carries heavy animation, 3D and video in about 5 MB total.
