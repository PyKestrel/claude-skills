# House styles and signature moves

Read this when choosing a direction, when the brief says "make it feel like a top agency", and when a design is correct but forgettable. It describes what Clay's and Cuberto's work actually looks like, measured from their sites' CSS and JS and read from 34 Clay and 22 Cuberto case studies (clay.global/work, cuberto.com/projects) in October 2026.

Learn the method; don't clone the sites. Never reproduce either agency's logos, copy, case-study media or exact page layouts in someone else's project. Clay's UniversalSans is a custom typeface; use a licensed alternative.

## Contents

1. The two house styles, measured
2. What each house believes
3. Lessons by problem type
4. The move library
5. Combining moves

## 1. The two house styles, measured

| | Clay (clay.global) | Cuberto (cuberto.com) |
|---|---|---|
| Typeface | One custom grotesk (UniversalSans) in two weights, 500 body and 740 headings, each with a separate display cut | Suisse Intl, 300–700; headings at 500 |
| Display type | H1 64px at desktop, up to 120px for the largest titles; tracking −0.04 to −0.05em; line-height 1–1.1; optical negative left margins so glyph edges sit on the grid | 8–9rem (about 72–81px at 1440), up to 16rem at weight 300 for marquees; tracking −0.01 to −0.02em; line-height 1; `text-wrap: balance` |
| Body | 18px base, 140% line-height | About 23–26px lead text at 130%; uppercase labels at 14–16px |
| Colour | Cool blue-grey ramp (#f3f4f6 to #171921), no brand accent; dark sections in #171921, never pure black | Pure #000 and #fff, two pale surface tints (#f1f3fa, #e3f5f3), no accent |
| Where colour comes from | Each case hero takes the client's brand colour; section bands step down through its tints and darks | The project media |
| Grid | 12 columns with 16px gaps from 768px; 6 columns with 12px gaps on mobile; side margins 24, 40, 75px; max width about 1400–1536px | Max width 1600px, side padding 120px at desktop; a 28% label column beside the text; a 12-column bento with 16px gaps |
| Sizing | Fixed px per breakpoint, type keeps scaling on very large screens | Root font-size tied to the viewport, so the whole layout scales like a 1600px artboard |
| Radius | Zero on images, cards and sections; pills on buttons | About 18–20px on media and cards; pills on buttons; 8rem top corners on black panels |
| Shadows | Almost none | None; depth from black panels and blend modes |
| Motion curve | `cubic-bezier(.16,1,.3,1)` everywhere (219 references) | The same curve, plus overshoot springs for hover |
| Reveals | Fade with a 15px rise (.9s opacity, 1.2s transform); headline words staggered 30ms | Words rise out of masks (1.7s, 0.6s total stagger); fade-ups of 70px over 2s |
| Cursor | Native | A blend-mode dot that becomes an icon, text or video |
| Scroll | Native | Lenis smooth scroll on non-touch devices |
| Header | Fixed; hides on scroll down and returns translucent with a 12px blur | The same behaviour; shrinks to an inset pill on mobile |
| Page rhythm | Light to dark down the page; case pages alternate white, client-colour tints and dark | White, then black rounded panels that tuck over the white section above |
| Case pages | Hero in client colour (usually video), project info, a vocabulary of reusable modules (full-screen media, galleries, device cascades), testimonial, dark "Next case" | Small client label over a giant tagline, hero video, "The challenge", chapters of text plus big media plus a staggered gallery with one-line rationale captions, client feedback, "Next project" marquee |

The two sites share more than they differ: one grotesk, near-monochrome chrome that lets the work supply the colour, one expo-out curve, staggered asymmetric work grids, still-to-video hover on cards, a hide-on-scroll header, and a dark next-case outro. Treat those shared choices as the agency baseline.

## 2. What each house believes

**Clay:** brand and UX are inseparable, so every project gets a cross-disciplinary team led by a co-founder, with a design director running reviews. Strategy and audience research come first; one visual idea is then found and carried through illustration, motion, layout and the design system; the system is documented so the client can grow without Clay. Clarity is the priority in complex domains (fintech, crypto, B2B), and trust is built with people, texture and restraint. Partnerships run for years and keep iterating after launch.

**Cuberto:** a brand is what people feel when using the product, so emotion, motion and composition are central rather than decoration. Templates and symmetry are boring; the visual stage is for experiment. Design and development sit in one team, and the product is built exactly as designed, with "no simplifications". Brand, product and site are designed as one system, usually brand first. Flagship sites aim for awards and get them (Site of the Day for Ferrumpipe, FlipaClip, Kelvin Zero, Magma, Potion, Wickret, Zelt). Every animation must still have a job and earn its performance cost.

## 3. Lessons by problem type

**Explaining a complex or abstract product**
- One object that evolves as you scroll: Clay's Marqeta homepage follows a single card from physical to virtual to show issuing at scale.
- One metaphor as the whole visual grammar: Clay's Q2 began with particles for connection and refined them into glass layers (platform layers) and directional lines (connections), carried into the icon set.
- Show only the "tip of the iceberg" first, then let the user dive in: Cuberto's Kelvin Zero.
- Interactive diagrams beside photos of the real thing: Clay's Meta Terragraph.
- Let animation replace text: Clay's Slack demo conveys the product with smooth animation and very little copy.
- Spatial subject, spatial interface: Clay's Vantara uses 3D maps as navigation; Cuberto's Ferrumpipe renders products in 3D from schematics.

**Trust-heavy domains (banks, payments, crypto)**
- When the app is the whole bank, every screen teaches as it goes: Clay's Lulo Bank.
- Blend precision with novelty: Clay's Grayscale mixes traditional-finance precision with crypto innovation, uses switchable tables and graphs, and adds a history timeline for credibility.
- Humanise with real people instead of abstract tech imagery: Clay's Tipalti, CafePay, Phenom.
- Texture and gradients for a tactile, trustworthy feel: Clay's Grayscale.
- Light themes for data-heavy work (Cuberto), and dark mode designed as its own system from the start (Clay's Nuant).

**Several audiences**
- Name them, then give each its own narrative and path: Clay's Slack demo (three audiences), Meta (government and engineers), CafePay (fine dining and casual), DFINITY (a new site version per audience); Cuberto's FIND (buy, sell, rent journeys).

**Big catalogues and ecosystems**
- A comparison table with detail pages (Clay's Grayscale), search as the core (Clay's Partstack, over a million parts), categories reframed as hubs (Clay's Yahoo! Games "quests"), a super-app with one-tap access to the main services (Clay's STC Bank, Cuberto's Punto Pago).
- One component system across many sites or pages: Clay's Reyes Beverage Group (22 sites), Q2 (100+ pages), Cornerstone (50+ pages); Cuberto's SCA (35+ custom pages on a CMS architecture).

**Consumer apps: engagement and waiting**
- Gamify onboarding and loyalty: Clay's Discover starter checklist and progress, Yahoo badges and streaks, JOKR preference mini-games, Joe & The Juice 3D loyalty points; Cuberto's Wickret banking and Sleepiest rewards.
- Turn waiting into content: Joe & The Juice order stages ("Preparation", "Courier on the Way"), JOKR delivery progress.
- Food and product imagery that makes you want it: JOKR tuned gamma and mid-tones; Cuberto's Mon Marché found large, lush produce photos tested best.
- Main functions in the bottom tab bar for one-handed use, with the cart total one gesture away (Mon Marché).

**Redesigning something people already use**
- Audition dozens of concepts that keep familiar interactions: Cuberto's Sleepiest.
- Refine recognisable cues instead of replacing them: Clay's Interos kept recognition while modernising the logo and building on its circle pattern.

**Launching from nothing**
- Brand first, and let the identity become the site's motifs: Cuberto's Potion (a mascot cat brewing a potion), Zelt (a 3D sphere that shatters while its core remains), Qvino; Clay's Sky (sky sectors that transform, simulated skies as backgrounds).

**Culture, luxury and art**
- Strip the chrome so the work leads: Clay's Art Bridges artwork pages feel like a gallery; contrasting type inspired by gallery catalogues.
- Read like a journal: Clay's Serena & Lily homepage, airy layouts and subtle animation, tuned to a named persona.

**Kids and wide audiences**
- A style not tied to any age, with a character who helps without judging: Cuberto's Rally Reader bears.

## 4. The move library

Pick moves for the brief; never all of them. "Recipe" points to `motion.md`.

**Composition and type**
- **Giant display headline over small uppercase labels.** Grotesk at weight 500–740, tracking −0.02 to −0.05em, line-height 1, beside a label column of about 28%. Use on marketing and portfolio pages. Product UI uses the normal scale.
- **Inverted case-page hierarchy.** The client or page name is a small label; the tagline is the display headline (Cuberto). Use when the message matters more than the name.
- **Staggered two-column gallery.** The second column pushed down 15–16rem, with one-line captions that give the reason for each decision ("why green", "why 3D"). Both agencies use it for work grids. Use for portfolios and case studies.
- **Asymmetric offsets.** Break the first line and left indent; alternate large and small cards that switch sides (Clay's work grid: two cards at 50% then one at 80%). Needs a strong grid underneath.
- **Serif headline with neutral sans body, italics for warmth.** Use when trust and humanity matter (estate planning, real estate, hospitality). For tech-native brands, use a Swiss or geometric sans instead.
- **Monochrome chrome, colour from content.** Pure or cool-grey neutrals with no accent; the work, product media or client colour supplies all the saturation.
- **Client or brand colour owns the hero,** and section bands step down through its tints and darks (Clay's case pages).
- **Light-to-dark rhythm.** Alternate light and dark sections, or move from light to dark down the page. Cuberto's black panels have large top radii and overlap the section above.
- **Zero-radius imagery with pill buttons** (Clay) vs **rounded media frames with pill buttons** (Cuberto). Pick one radius language and hold it everywhere.

**Imagery and illustration**
- **One visual metaphor carries the system.** Find one idea in the product or name (Marqeta's card, Q2's glass layers, Echo Street's layered "echo", Interos's circles, Streetbeat's rotating logo) and let it drive illustration, motion and layout.
- **Three-tier illustration.** Pictograms for navigation, icons for actions, full illustrations or renders for storytelling, all with one construction logic (Clay's Sky, Wealth, Streetbeat, Interos).
- **Bespoke 3D instead of photography,** for spatial, physical or hard-to-photograph products, with a lighter scene for mobile.
- **A mascot or character** to humanise an abstract or intimidating product, animated with Lottie.
- **People photography over abstract tech,** in defined categories (Clay's Eden: homes, helper portraits, botanicals).
- **Micro-texture and grain** to separate "clean" from "generic".

**Interaction and motion**
- **Expo-out everything:** one curve, `cubic-bezier(.16,1,.3,1)`, for every move that settles.
- **Word-by-word headline reveal** (recipe 5.2). Clay: 30ms steps with a 15px rise; Cuberto: masked rise over 1.7s.
- **Pill CTA with liquid fill and label roll** (recipe 5.1).
- **Two-layer underline link** (Clay): a 1px grey base line, with a currentColor line wiping in from the left on hover (.35s expo-out), and an arrow that nudges 6px right.
- **Still-to-video card hover:** the cover cross-fades to a looping muted video; the frame scales slightly (Clay 1.03 over .7s with a blurred, saturated glow behind the card; Cuberto frame .98 and media 1.05).
- **Opposed-scale "lens" reveal** (Clay): the container scales from .92 to 1 while the image inside scales from 1.07 to 1 over 1.3s.
- **Rounded media with inner parallax and hero unclip** (recipe 5.3).
- **Blend-mode cursor that becomes content** (recipe 5.4). Portfolio and marketing sites only.
- **Elastic divider** above section text and quotes (recipe 5.7).
- **Logo wall that de-blurs into place** (Clay): each logo from `blur(10px)` to sharp over .8s with scattered delays of about 60–300ms. Cuberto's logo grid dims the others to 20% on hover and slides in a tooltip.
- **Fanned testimonial cards** (Cuberto) rotated ±9° and ±20° that straighten on hover over 1s.
- **Service cards that invert to black one by one** as you scroll past (Cuberto), with the body opening via `grid-template-rows: 0fr → 1fr`.
- **A 3D object beside the hero headline** (Clay's three.js "Stage" at about 60vw, capped at 850–1300px).
- **Hide-on-scroll header** that returns translucent with a 12px blur.
- **"Next project" outro:** a dark section with the next title at H1 size (Clay) or a giant marquee with a video cursor (Cuberto, recipe 5.6).
- **Scroll story in short blocks,** one idea per block, for product launches and apps.
- **Image sequence on scroll** for physical products (recipe 5.11); **recolourable video** for a cheap "WebGL" object (recipe 5.10); **SVG distortion** on media swaps (recipe 5.9).

## 5. Combining moves

- **One metaphor, two or three moves.** A signature comes from repeating a few distinctive cues identically, not from stacking every effect. Clay's brand advice: pick about two distinctive cues and use them everywhere.
- **Match the moves to the product type.** Portfolio, agency and campaign sites can carry the cursor, smooth scroll, marquees and long reveals. Marketing sites for SaaS, fintech and B2B take the metaphor, the type, one or two reveals, the CTA and card hovers. Product UI takes the type, colour logic, states and short feedback motion only.
- **Mobile keeps the character.** Keep the type, colour, metaphor and the essential motion on phones; drop pointer effects; build lighter 3D scenes.
- **Every move passes the same tests:** does it have a job, does it hold up with real content, does it work with a keyboard and with reduced motion, and does it fit the performance budget?
