# 3D scenes in posts

The site has a scroll-driven 3D scene system. A post can contain one **3D Scene** block. Readers see the model pinned beside the text on desktop, or pinned to the top of the screen on phones. **Scene focus** blocks placed through the article tell the model which part to highlight as the reader scrolls. When a part is in focus, the camera moves to it, it glows in the accent colour, and the other parts fade. Readers can also drag to rotate the model, or click a part to jump to its section.

## Contents
- Decide whether the post needs a scene
- Reuse an existing scene
- Build a new scene
- Put the blocks in the article
- Verify it in the browser

## Decide whether the post needs a scene

A scene costs the reader attention and costs you an hour or more of work. It earns its place when the topic has **physical or spatial structure that the text keeps referring to**. For example:

- Hardware with distinct parts: a switch, a router, a NIC, a server, an SFP module, a patch panel.
- A topology where position matters: devices in a network, a packet's path across hops, redundant links.
- A layered structure that readers confuse: protocol headers nested inside each other, an encapsulation stack, a VLAN or MPLS label stack.

Skip the scene when:

- the post is about code, math, configuration or opinion;
- the post is a postmortem or timeline;
- a single 2D diagram or a table of fields would explain it just as well;
- fewer than three sections would map to a distinct part.

A useful test: write down which part each section would focus on. If the list is mostly "overview", or the same part repeats, the scene is decoration. Tell the author you skipped it and why.

## Reuse an existing scene

The available scenes and their parts are listed in `plugins/scene3d/parts.mjs`. Reuse one when the post is about the same object, even from a different angle. The `switch` scene, for example, can serve a post on PoE budgets (psu, ports) or on MAC learning (asic, ports).

If an existing scene almost fits but lacks one part, you can add that part. Add an entry to its `parts` map and a matching `part("<id>")` group and camera view in its module. Existing posts are unaffected.

## Build a new scene

A scene is two edits. Read `src/scenes/switch.ts` first: it's the reference implementation and shows every pattern below.

1. **Register it** in `plugins/scene3d/parts.mjs`:
   ```js
   router: {
   	label: "Router",
   	parts: { overview: "Whole router", "control-plane": "Control plane", fib: "Forwarding table", ... },
   },
   ```
   - `overview` is required, and it is what readers see before the first focus block.
   - Part labels appear under the model, so write them for readers.
   - Restart the dev server afterwards, because the editor's block definitions are read at startup.

2. **Create `src/scenes/<id>.ts`**, where the file name equals the scene id. It exports `create(stage, opts)`, which returns `buildScene(stage, opts, VIEWS, build)` from `./kit`. The kit already handles:
   - the renderer and lighting;
   - camera moves, and drag to rotate (zoom is off so the wheel scrolls the page);
   - fading the parts out of focus and making the focused part glow;
   - clicking a part to jump to its section;
   - resizing, pausing when off screen, and reduced motion.

   You supply three things:
   - **`VIEWS`**: one `{ eye, at }` per part id, plus `overview`. `eye` is the camera position and `at` is the point it looks at. Point `at` at the part's centre, and pull `eye` back along a diagonal so the part fills about half the frame. The kit moves the camera further out on tall, narrow canvases.
   - **Geometry**, built inside `build` with `part(id)`, which gives you `mat(color, metalness)` and `box(w, h, d, mat, x, y, z)`. Everything for one part goes in one `part()` group, and each part creates its own materials, so it fades and glows on its own. Chassis, floors and boards that should never highlight go in `part("base")`. For shapes other than boxes, create meshes with `THREE` (re-exported from the kit) and add them to `group`.
   - **Optional animation**: return `(dt, t, focus) => { ... }` from `build`. It runs every frame unless the reader prefers reduced motion. Use it to make the focused part *do* its job: fans spin, LEDs blink, a packet travels the link. Give self-lit materials `userData.keepEmissive = true` so the highlight doesn't override them.

Style the model like `switch.ts`, which matches the site:
- stylized boxes rather than realistic modelling;
- neutral greys and dark plastics, plus at most one functional colour (PCB green, status-LED green);
- no text inside the scene.

Exaggerate the parts the article explains, and leave out what it doesn't mention.

## Put the blocks in the article

In the Markdown draft, put the scene block once, near the top (after the opening paragraphs). Put a focus block on its own line directly before each section that is about a part:

```markdown
<!--ec:block {"_type":"scene3d","scene":"switch","caption":"A stylized 24-port switch, lid removed."} -->

<!--ec:block {"_type":"sceneFocus","part":"asic"} -->
## The switching ASIC
```

Return to `overview` (another focus block) for a closing "putting it together" section. `publish-draft.mjs` rejects unknown scenes and parts and more than one scene per post, so a typo fails loudly instead of rendering nothing.

**Write the text so the post works without the model.** RSS readers, search engines and browsers without WebGL never see it. Never write "as you can see in the model" as the only explanation.

## Verify it in the browser

You can't sign in to the admin from the built-in browser (it doesn't support passkeys), so you can't preview drafts there. To check a scene, do the following:

1. Tell the author that you'll publish the post on the local site only, for a moment, to check the scene.
2. Publish it locally with `publish-draft.mjs <file> --update --publish`.
3. Open `http://localhost:4321/posts/<slug>` in the browser pane and check:
   - the canvas renders and the "Loading" text disappears;
   - scrolling through each section changes the label under the model to the right part, and the camera frames that part;
   - there are no console errors (401s from the admin toolbar are expected and unrelated);
   - on the `mobile` viewport preset, the model pins to the top and the text is readable underneath it.
4. Put it back to a draft with `publish-draft.mjs <file> --update`, then reset the viewport to `desktop`.

If a new scene is involved, also run `npx astro check` and fix any errors.
