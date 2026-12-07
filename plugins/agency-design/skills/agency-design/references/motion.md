# Motion and interaction

Read this before adding any animation, hover effect, cursor, scroll effect or page transition. The timing values and recipes come from Cuberto's open-source "Dev Source" repos (github.com/Cuberto) and the CSS and JS bundles of cuberto.com, read in October 2026. The rules on purpose come from both agencies. Cuberto's libraries don't check `prefers-reduced-motion`; every recipe here adds that guard, so keep it when you adapt one.

## Contents

1. Every animation has a job
2. Motion as a deliverable
3. Timing and easing
4. Guards: touch, reduced motion, performance
5. Recipes
   - 5.1 Pill CTA: liquid fill, label roll, spring
   - 5.2 Masked word reveal
   - 5.3 Rounded media: unclip and inner parallax
   - 5.4 Cursor follower
   - 5.5 Magnetic element
   - 5.6 Marquee
   - 5.7 Elastic divider
   - 5.8 Headline window over chasing shapes
   - 5.9 SVG distortion on media swap
   - 5.10 Recolourable "transparent" video
   - 5.11 Scroll-scrubbed image sequence
   - 5.12 Jelly skew on scroll
   - 5.13 Smooth scroll
   - 5.14 Page transitions
6. Where else the agencies use motion

## 1. Every animation has a job

Allowed jobs (Cuberto's four plus Clay's):
- **guide attention** to what matters now;
- **explain** how the product works, or what changed (a panel sliding in says "context", not "new page");
- **create continuity** between sections or pages;
- **give feedback** after an action (press, save, send);
- **reveal progressively,** pacing a long story so each idea lands before the next.

Rules:
- **The removal test (Clay), for functional motion:** if you removed the animation, would the user lose information? If not, cut it or make it smaller. Feedback, state changes, loading and navigation transitions must pass it.
- **Brand motion is the exception, and it's rationed.** A design may carry 2–3 named signature moves (a word reveal, a cursor, an elastic divider, a marquee) whose job is identity and continuity rather than information. They must be among the design's declared signature moves, consistent wherever they appear, subtle around content, pausable if they loop, and absent under reduced motion. Anything decorative beyond those few is cut.
- **Never animate** text while it's being read, form fields while the user types, or a target the user is about to tap. Never use motion as the only cue. Never delay content behind an animation.
- **One motion language.** Similar interactions share timing and easing; the motion style becomes brand identity like colour and type. Clay writes motion guidelines into its design systems (Corsair); Cuberto sells "Motion Identity" as a brand service.
- **Real physics:** ease out, never linear for anything that moves through space on its own. Linear is only for things driven by scroll or looping forever (see 3).
- **Few, high-impact spots** beat effects everywhere. Bounce only when it means something.
- **Motion has a performance cost** that must be agreed up front, not discovered in QA (see `visual-design.md`, section 14).

## 2. Motion as a deliverable

- **Whoever designs the motion should be able to build it.** Cuberto's warning: startups copy showcase animations they can't build, and the shipped result ends up boring, worst when one team designs and another develops.
- **Present concepts with their motion,** not as static comps. A truly new idea can't be explained in words, and a static layout of an innovative page causes misunderstanding and a needless second round. For FlipaClip, Cuberto merged the UX and UI stages and presented the concept interactively. In code, this means building the key page's motion early rather than adding it last.
- **Scope it explicitly.** Cuberto quotes animation on top of a finished design, listing exactly which screens and cases get animated from a UI map. Onboarding with design and animation often takes 3–4 weeks.
- Tools in use: CSS for simple transitions; GSAP (with ScrollTrigger and SplitText) for timelines and scroll; Lenis for smooth scroll; Lottie for illustration animation; Three.js or glTF from Blender for 3D; After Effects or Rive when exact timing must be communicated.

## 3. Timing and easing

**Curves measured on cuberto.com**

| Name | Value | Use |
|---|---|---|
| House ease (expo-out) | `cubic-bezier(.16,1,.3,1)`, GSAP `expo.out` | Everything that moves and settles: reveals, hovers, cursor, underlines, card scale |
| Spring (overshoot) | `cubic-bezier(.34,4.56,.64,1)`, `cubic-bezier(.34,5.56,.64,1)` | Tiny hover bumps only (scale .95 or scaleX 1.02); pointer devices only |
| Fill ripple | `cubic-bezier(.4,0,0,1)` | Button fill rising |
| Soft settle | `cubic-bezier(.25,1,.5,1)` | Tooltips, fanned cards straightening |
| Menu | `cubic-bezier(.2,0,0,1)` | Mobile menu |
| Page move | `cubic-bezier(.76,0,.2,1)`, GSAP `power4.inOut` | Page transitions, loader wipe |
| Linear | `linear`, GSAP `none` | Scroll-scrubbed tweens, marquees, particles, loops |

Clay's site uses the same house curve (`cubic-bezier(.16,1,.3,1)`, referenced 219 times in its CSS) for almost everything, which makes it the shared agency default.

**Durations**

- Colour and opacity state changes: .2–.4s (the most common values in Cuberto's CSS are .4s, .3s and .2s; Clay's hover micro-interactions run .15–.35s, its primary button .25s).
- Transforms on hover and press: .3–.8s (label roll .8s, card scale 1.2s).
- Scroll reveals on marketing pages: about 1–2s, played once. Clay's standard reveal is a 15px rise with opacity over .9s and transform over 1.2s (1.5s for headings), with headline words 30ms apart; Cuberto's word reveal runs 1.7s and its fade-up 2s.
- Hero media entrance: 2.5s.
- Cursor follow: .5–.7s.
- Product UI (dashboards, apps, forms) runs at the short end. Long expo-out reveals belong to marketing and storytelling pages, never to an interface someone uses all day.

**Patterns**

- **Asymmetric in and out:** attach fast, release slow. Magnetic attaches in .2s and releases in .7s; a distortion spikes in .2s and settles in 1.2s; a tint arrives in .1s and leaves in .4s.
- **Scrubbed tweens are linear;** the feel comes from the smooth-scroll lerp or a short `scrub` lag (`scrub: 0.3`), never from the tween's ease.
- **Depth from staggered duration:** send the same target to several layers with `duration: i => 1.4 - i * 0.2`; trailing layers read as parallax.
- **Tween `timeScale` itself:** a particle field starts at 10× and calms to 1× over 3s; a marquee races with scroll velocity and glides back.
- **Randomness** for organic results: a new noise seed per switch, random durations of 5–10s for particles, a pre-seeked loop so the field starts full.

Tokens to put in the stylesheet (also in `assets/tokens.css`):

```css
:root {
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-in-out: cubic-bezier(.76, 0, .2, 1);
  --ease-spring: cubic-bezier(.34, 4.56, .64, 1);
  --dur-fast: .2s;
  --dur-base: .4s;
  --dur-slow: .8s;
  --dur-reveal: 1.2s;
}
```

## 4. Guards: touch, reduced motion, performance

**Touch.** Desktop gets the pointer effects; touch falls back cleanly.
- Create cursor followers and magnetic effects only when `matchMedia('(pointer: fine)').matches`, and hide the cursor under `@media (pointer: coarse)`.
- Put hover transforms inside `@media (hover: hover) and (pointer: fine)`.
- Keep native scrolling on touch devices (Cuberto creates Lenis only when not touch).
- Mirror every hover state on `:focus-visible`, so keyboard users get it too.

**Reduced motion.** Under `prefers-reduced-motion: reduce`:
- no cursor follower, magnetism, skew, jelly or parallax;
- no smooth scroll and no scrub smoothing;
- marquees and loops stop;
- reveals show their final state (or a short opacity fade);
- image sequences show their final frame;
- page transitions are instant.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```js
// GSAP: register motion only when the user hasn't asked for less.
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // build tweens and ScrollTriggers here; they are reverted automatically if the setting changes
});
```

**Performance hygiene** (Cuberto's own practice, plus the gaps it leaves):
- Animate `transform` and `opacity` only; never properties that trigger layout.
- Set `will-change: transform` while moving and back to `auto` when idle.
- Start and stop every loop with an IntersectionObserver (particles, marquees, jelly, WebGL). Never run `requestAnimationFrame` forever.
- Cap the device pixel ratio for canvas and WebGL (`Math.min(devicePixelRatio, 2)`).
- `pointer-events: none` on decorative layers; passive listeners; `contain: layout style size` on the cursor.
- Build separate, lighter 3D scenes for mobile rather than shipping the desktop scene.
- Test on a mid-range Android phone, not the development machine.

## 5. Recipes

Each recipe is the smallest version that captures the effect. Adapt names and values to the project's tokens.

### 5.1 Pill CTA: liquid fill, label roll, spring

Cuberto's button on every CTA: a domed fill rises from the bottom, the label rolls up to a copy of itself, and the pill stretches with a tiny spring.

```html
<a class="btn" href="/contact">
  <span class="btn__fill" aria-hidden="true"></span>
  <span class="btn__label"><span data-text="Get in touch">Get in touch</span></span>
</a>
```

```css
.btn {
  position: relative; isolation: isolate; overflow: hidden;
  display: inline-flex; align-items: center; height: 3.6rem; padding: 0 1.75rem;
  border-radius: var(--radius-pill); background: var(--action); color: var(--on-action);
  font-weight: 500; white-space: nowrap; text-decoration: none;
}
.btn__fill {
  position: absolute; inset: 0; z-index: -1; background: var(--accent);
  border-radius: 50% 50% 0 0; transform: translateY(101%);
  transition: transform .5s cubic-bezier(.4, 0, 0, 1), border-radius .9s cubic-bezier(.4, 0, 0, 1);
}
.btn__label { display: inline-block; overflow: hidden; vertical-align: top; }
.btn__label > span { position: relative; display: block; transition: transform .8s var(--ease-out); }
.btn__label > span::after {
  content: attr(data-text); content: attr(data-text) / "";   /* empty alt text: the name isn't read twice */
  position: absolute; inset: 110% 0 auto 0; color: var(--on-accent, var(--on-action));
}

@media (hover: hover) and (pointer: fine) {
  .btn { transition: transform .6s cubic-bezier(.34, 5.56, .64, 1); }
  .btn:hover { transform: scaleX(1.02); }
  .btn:hover .btn__fill { transform: translateY(0); border-radius: 0; }
  .btn:hover .btn__label > span { transform: translateY(-110%); }
}
.btn:focus-visible .btn__fill { transform: translateY(0); border-radius: 0; }
.btn:focus-visible .btn__label > span { transform: translateY(-110%); }
```

Check the rolled-in label's contrast against the fill colour, not the button colour. The radius change on the fill is a deliberate exception to "transform and opacity only": it repaints one small element.

### 5.2 Masked word reveal

Every heading and paragraph on Cuberto's site rises word by word out of a mask, once, as it enters the viewport (1.7s `expo.out`, 0.6s total stagger).

Don't put the reveal on the hero headline if it's the page's largest element: hiding it until a script loads delays LCP. Reveal the headings further down, or reveal the hero with CSS only.

With GSAP 3.13+ (SplitText has built-in masks and keeps the text accessible). Split after the fonts load, or the line breaks are measured with the fallback font; revert the split when done, because the masks clip descenders:

```js
gsap.registerPlugin(ScrollTrigger, SplitText);
document.fonts.ready.then(() => {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const split = SplitText.create(el, { type: 'words', mask: 'words' });
      gsap.from(split.words, {
        yPercent: 120, duration: 1.7, ease: 'expo.out', stagger: { amount: 0.6 },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onComplete: () => split.revert(),
      });
    });
  });
});
```

Without dependencies (plain-text elements only; inline markup is flattened; `.sr-only` is in `assets/tokens.css`):

```js
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const text = el.textContent.trim();
    const label = document.createElement('span');
    label.className = 'sr-only'; label.textContent = text;
    el.replaceChildren(label, ...text.split(/\s+/).flatMap((word, i) => {
      const mask = document.createElement('span');
      const inner = document.createElement('span');
      mask.className = 'w'; mask.setAttribute('aria-hidden', 'true');
      inner.textContent = word; inner.style.setProperty('--i', i);
      mask.append(inner);
      return [mask, ' '];
    }));
    new IntersectionObserver(([entry], io) => {
      if (entry.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.2 }).observe(el);
  });
}
```

```css
[data-reveal] .w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .1em; margin-bottom: -.1em; }
[data-reveal] .w > span {
  display: inline-block; transform: translateY(120%);
  transition: transform var(--dur-reveal) var(--ease-out); transition-delay: calc(var(--i) * 40ms);
}
[data-reveal].is-in .w > span { transform: none; }
```

### 5.3 Rounded media: unclip and inner parallax

Media sits in rounded frames (about 20px). The hero unclips from a smaller inset, and every image drifts inside its frame as the page scrolls.

Use `overflow: clip`, not `hidden`: `hidden` makes the frame a scroll container, so `view()` tracks the frame (which never scrolls) and the image never moves.

```css
.frame { position: relative; overflow: clip; border-radius: 20px; aspect-ratio: 16 / 9; }
.frame > img, .frame > video { position: absolute; inset: -10% 0; width: 100%; height: 120%; object-fit: cover; }

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .frame > img, .frame > video { animation: drift linear both; animation-timeline: view(); }
  }
}
@keyframes drift { from { translate: 0 -8%; } to { translate: 0 8%; } }
```

Hero entrance (time-based, once). Hold the start state in CSS so the frame doesn't flash at full size before the script arrives, and release it if the script never runs:

```html
<script>document.documentElement.classList.add('js');</script>
```

```css
@media (prefers-reduced-motion: no-preference) {
  .js .hero .frame { clip-path: inset(5% 10% round 20px); transform: scale(.9); }
}
```

```js
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.fromTo('.hero .frame',
    { clipPath: 'inset(5% 10% round 20px)', scale: 0.9 },
    { clipPath: 'inset(0% 0% round 20px)', scale: 1, duration: 2.5, ease: 'expo.out' });
});
```

If GSAP may fail to load, remove the `js` class after a timeout so the frame isn't stuck small. Use `transform: scale()` in that CSS rather than the `scale` property, which would stack with GSAP's transform.

Firefox doesn't support `animation-timeline` yet, so there the image stays still, which is an acceptable fallback. Use ScrollTrigger (`gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: frame, scrub: true } })`) if the drift matters everywhere.

### 5.4 Cursor follower

Cuberto's signature: a small dot (about 10–16px) in `mix-blend-mode: exclusion` that inverts what's beneath it, shrinks on press, and grows into a text badge, icon or circular video preview over specific elements. Use it on portfolio and marketing sites, never in product UI.

The library is `mouse-follower` (npm, MIT, needs GSAP). Production settings on cuberto.com:

```js
import gsap from 'gsap';
import MouseFollower from 'mouse-follower';
// also import the package's stylesheet (see its README)

MouseFollower.registerGSAP(gsap);
if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new MouseFollower({ speed: 0.5, skewing: 1.5, skewingMedia: 0.5 });
}
```

Markup drives the states: `data-cursor-text="View"`, `data-cursor-icon="arrow-up-right"`, `data-cursor-img="/next.jpg"`, `data-cursor-video="/next.mp4"`, `data-cursor="-inverse"`. Reset all states on route change so the cursor never carries a stale state onto the next page. Keep the native cursor visible over text inputs.

How it works, if you build your own: each `pointermove` re-targets one tween to the pointer (`overwrite: true`, .5–.6s `expo.out`); a ticker renders it, adding squash and stretch along the direction of travel (`rotate(atan2(vy, vx))`, `scaleX(1 + s)`, `scaleY(1 - s)` with `s = min(speed * 0.001, 0.15)`), and the inner content counter-rotates so text stays upright. State changes are CSS classes that scale the dot over .25–.3s. When velocity is zero, set `will-change: auto` and skip the frame.

### 5.5 Magnetic element

The element moves 20% of the pointer's offset from its centre, attaching fast (.2s) and releasing slowly (.7s). Use it on a few round buttons or icons, not on every link. It is the one allowed exception to "don't move a target the user is about to tap": the pull is toward the pointer, so the click still lands, and it only runs with a mouse.

Put `data-magnetic` on a wrapper around the button, not on the button itself. The inline `transition` below replaces every stylesheet transition on the element it's set on, which would kill the button's own hover effects.

```html
<span class="magnetic" data-magnetic><a class="btn" href="/docs">…</a></span>
```

```js
if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    let box;
    el.addEventListener('pointerenter', () => { box = el.getBoundingClientRect(); });
    el.addEventListener('pointermove', (e) => {
      const dx = (e.clientX - box.left - box.width / 2) * 0.2;
      const dy = (e.clientY - box.top - box.height / 2) * 0.2;
      el.style.transition = 'translate .2s ease-out';
      el.style.translate = `${dx}px ${dy}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'translate .7s var(--ease-out)';
      el.style.translate = '0 0';
    });
  });
}
```

### 5.6 Marquee

A giant, light-weight (300) line of type that loops forever, used by Cuberto as the "Next project" outro of every case study, often with the cursor previewing the next project's video. Cuberto's library, `reeller` (GSAP), also couples speed to scroll velocity and supports drag.

Anything that moves on its own for more than 5 seconds needs a pause control (WCAG 2.2.2, level A); `prefers-reduced-motion` doesn't count as one.

```html
<div class="marquee">
  <span class="sr-only">Next project</span>
  <div class="marquee__track" aria-hidden="true">
    <span>Next project&nbsp;—&nbsp;</span><span>Next project&nbsp;—&nbsp;</span>
  </div>
  <button class="marquee__toggle" type="button" aria-pressed="false">Pause animation</button>
</div>
```

```css
.marquee { position: relative; overflow: clip; }
.marquee__track { display: flex; width: max-content; animation: marquee 20s linear infinite; }
.marquee__track > span { flex: none; min-width: 100vw; font-size: clamp(4rem, 12vw, 16rem); font-weight: 300; letter-spacing: -.05em; }
.marquee.is-paused .marquee__track, .marquee.is-offscreen .marquee__track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee__track { animation: none; } }
```

```js
document.querySelectorAll('.marquee').forEach((m) => {
  const toggle = m.querySelector('.marquee__toggle');
  toggle.addEventListener('click', () => {
    const paused = m.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Play animation' : 'Pause animation';
  });
  new IntersectionObserver(([e]) => m.classList.toggle('is-offscreen', !e.isIntersecting)).observe(m);
});
```

Style the toggle as a small round icon button in a corner; it can be visually quiet, but it must be focusable and visible.

### 5.7 Elastic divider

A 1px line that bends toward the pointer and wobbles back when it leaves (`elastic.out(1, 0.2)` over 2s). Cuberto uses it above section text and client quotes.

```html
<svg class="divider" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 50 Q500 50 1000 50" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" />
</svg>
```

```css
.divider { display: block; width: 100%; height: 100px; overflow: visible; }
```

```js
const canBend = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canBend) document.querySelectorAll('.divider').forEach((svg) => {
  const path = svg.querySelector('path');
  const c = { x: 500, y: 50 };
  const draw = () => path.setAttribute('d', `M0 50 Q${c.x} ${c.y} 1000 50`);
  svg.addEventListener('pointermove', (e) => {
    const r = svg.getBoundingClientRect();
    const y = ((e.clientY - r.top) / r.height) * 100;
    gsap.to(c, { x: ((e.clientX - r.left) / r.width) * 1000, y: 50 + (y - 50) * 2, duration: 0.2, overwrite: true, onUpdate: draw });
  });
  svg.addEventListener('pointerleave', () => {
    gsap.to(c, { x: 500, y: 50, duration: 2, ease: 'elastic.out(1, 0.2)', overwrite: true, onUpdate: draw });
  });
});
```

On touch and with reduced motion it stays a straight line.

### 5.8 Headline window over chasing shapes

Giant black headline text on a white panel with `mix-blend-mode: screen`: the white stays white and the black letters become windows onto coloured shapes that chase the cursor behind them. No WebGL.

```css
.window { position: relative; overflow: hidden; }
.window__shapes { position: absolute; inset: 0 0 -10px; }            /* coloured circles, moved by JS */
.window__panel { position: relative; mix-blend-mode: screen; background: #fff; }
.window__panel h2 { color: #000; font-size: 13vw; font-weight: 900; line-height: 1; letter-spacing: -.02em; }
```

Move each shape toward the pointer with `gsap.to(shape, { x, y, ease: 'expo.out', duration: i => 1.4 - i * 0.2 })`; the larger ones lag, which reads as depth. For an inverted version, use a black panel with `multiply` and white text.

### 5.9 SVG distortion on media swap

When a hovered label swaps the image, the media liquid-warps for a moment and settles. The swap itself is an instant opacity cut, hidden by the distortion.

```html
<svg width="0" height="0" aria-hidden="true">
  <filter id="warp">
    <feTurbulence type="fractalNoise" baseFrequency="0.01 0.003" numOctaves="1" seed="2" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</svg>
<div class="media" style="filter: url(#warp)">…</div>
```

```js
const turbulence = document.querySelector('#warp feTurbulence');
const displacement = document.querySelector('#warp feDisplacementMap');
function warp() {
  gsap.killTweensOf(displacement);
  gsap.timeline()
    .set(turbulence, { attr: { seed: gsap.utils.random(2, 150) } }, 0)
    .to(displacement, { attr: { scale: gsap.utils.random(80, 120) }, duration: 0.2 }, 0)
    .to(displacement, { attr: { scale: 1 }, duration: 1.2, ease: 'expo.out' }, 0.2);
}
```

Inactive media wait at `scale(1.1) skewY(-4deg) rotate(1deg)` with `opacity: 0` and ease into place over 1.5s when activated.

### 5.10 Recolourable "transparent" video

Fake a WebGL object with a pre-rendered white-on-black video (H.264, seamless loop). `screen` drops the black against the background colour, and an `overlay` layer tints the white. Animate both colours with scroll.

```css
.scene { position: relative; background: #f53869; }
.scene video { display: block; width: 100%; mix-blend-mode: screen; }
.scene__tint { position: absolute; inset: 1px; mix-blend-mode: overlay; background: #fff; }
```

```html
<div class="scene"><video src="/sphere.mp4" autoplay muted loop playsinline></video><div class="scene__tint"></div></div>
```

Works on mid-to-dark or saturated backgrounds only; on white the shape disappears.

### 5.11 Scroll-scrubbed image sequence

An Apple-style product animation scrubbed by scroll on a pinned canvas. Cuberto's Ferrumpipe used 162 progressive JPEGs at 1920×1080, about 24 KB each (4.1 MB total), compressed hard because most frames are seen only in motion.

```js
const canvas = document.querySelector('.sequence canvas');
const ctx = canvas.getContext('2d');
const frames = await Promise.all(urls.map((src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; })));
const state = { i: 0 };

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  draw();
}
function draw() {
  const img = frames[state.i];
  const s = Math.max(canvas.width / img.width, canvas.height / img.height);  // cover fit
  ctx.drawImage(img, (canvas.width - img.width * s) / 2, (canvas.height - img.height * s) / 2, img.width * s, img.height * s);
}

gsap.matchMedia()
  .add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to(state, {
      i: frames.length - 1, snap: 'i', ease: 'none', onUpdate: draw,
      scrollTrigger: { trigger: '.sequence', start: 'top top', end: '+=200%', pin: true, scrub: true },
    });
  })
  .add('(prefers-reduced-motion: reduce)', () => { state.i = frames.length - 1; draw(); });
resize();
addEventListener('resize', resize);
```

Show a poster frame while the frames load.

### 5.12 Jelly skew on scroll

Sections skew vertically with scroll speed and snap straight when scrolling stops, clamped to ±5° (skew = scroll delta per frame × 0.15). Use it sparingly, on image cards or a gallery, never on body text.

```js
const skews = [...document.querySelectorAll('[data-jelly]')]
  .map((el) => gsap.quickTo(el, 'skewY', { duration: 0.6, ease: 'expo.out' }));
let lastY = scrollY;
gsap.ticker.add(() => {
  const skew = gsap.utils.clamp(-5, 5, (scrollY - lastY) * 0.15);
  lastY = scrollY;
  skews.forEach((set) => set(skew));
});
```

Register it only under `prefers-reduced-motion: no-preference`, and only for elements in view.

### 5.13 Smooth scroll

Cuberto uses Lenis with its defaults (`lerp: 0.1`), driven by the GSAP ticker and created only on non-touch devices. Use smooth scroll only on storytelling and portfolio sites; product UI, docs and long reads keep native scrolling.

```js
import Lenis from 'lenis';
if (!matchMedia('(pointer: coarse)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
```

Keep in-page anchors working, and never block keyboard scrolling.

### 5.14 Page transitions

Cuberto's site wipes a fill up from the bottom (`scaleY` 0 to 1, .7s `power4.inOut`) while the outgoing page drifts up 10vh (.9s, `cubic-bezier(.76,0,.2,1)`). The View Transitions API does this without a framework for same-origin page loads:

```css
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: .9s var(--ease-in-out) both page-out; }
::view-transition-new(root) { animation: .9s var(--ease-in-out) both page-in; }
@keyframes page-out { to { transform: translateY(-10vh); opacity: 0; } }
@keyframes page-in { from { clip-path: inset(100% 0 0 0); } }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

## 6. Where else the agencies use motion

- **Feedback and state (Clay):** loaders say a process is running; hover marks what is interactive; transitions explain navigation; Joe & The Juice's animated order tracker replaces a spinner; microinteractions confirm, explain a change, or guide the next step.
- **Brand characters (Clay, Cuberto):** Cornerstone's animated characters categorise information and guide users; Potion's mascot addresses the audience; Sleepiest uses icon micro-animation to set a mood.
- **Scroll stories in short blocks (Cuberto):** FlipaClip, Wickret and Kelvin Zero tell the product as a sequence of short blocks; Kelvin Zero shows only "the tip of the iceberg" first and lets the user dive in.
- **Hover sets (Cuberto's home page):** logo grid where hovering dims the others to 20% and slides in a tooltip; fanned testimonial cards (rotated ±9° and ±20°) that straighten on hover; service cards that invert to black one by one as you scroll.
- **Liquid and gooey language (Cuberto):** the iOS liquid tab bar floods the bar with the tab's colour and lifts the icon in a droplet that stretches, necks and pops in under a second. Use it as a reference for metaball-style stretch-then-snap, not as a default.
