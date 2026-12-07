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

**First read `3d-fidelity.md`.** It holds the rules that make a model look real rather than like a diagram: sourced dimensions, panels with holes, PBR presets, textures drawn in code, budgets, and honest captions. Then study `src/scenes/pix.ts`, the reference implementation.

A scene is two edits:

1. **Register it** in `plugins/scene3d/parts.mjs`:
   ```js
   router: {
   	label: "Router",
   	parts: { overview: "Whole router", "control-plane": "Control plane", fib: "Forwarding table", ... },
   },
   ```
   - `overview` is required, and it is what readers see before the first focus block.
   - Part labels appear under the model and are announced to screen readers, so write them for readers.
   - Restart the dev server afterwards, because the editor's block definitions are read at startup.

2. **Create `src/scenes/<id>.ts`**, where the file name equals the scene id. It exports `create(stage, opts)`, which returns `buildScene(stage, opts, VIEWS, build)` from `./kit`. The kit already handles:
   - studio lighting and true-colour tone mapping;
   - automatic camera framing at any canvas size;
   - dimming and highlighting, and explode offsets;
   - picking, so readers can click a part to jump to its section;
   - render-on-change, pausing, reduced motion, and the context-loss fallback.

   You supply three things:
   - **A `DIM` table** in millimetres, with a source comment on every value (`3d-fidelity.md` §1).
   - **`VIEWS`**: one `{ eye, at }` per part id, plus `overview`. Only the direction from `at` to `eye` matters, meaning the angle the camera looks from. The kit frames each part automatically: it centres on the part, then backs off until the part's bounding sphere fits the canvas at any width, on desktop or phone. Choose angles that look *into* the model, usually from above and from the side the part's components face, rather than through a wall or panel that would hide it.
   - **Geometry**, built inside `build` with `part(id, { explode })`:
     - Each part gives you `mat(preset)`, `mesh()`, `box(..., radius)` and `instances()`.
     - Use the helpers in `shapes.ts` (`mm`, `outline`/`rectHole`/`roundHole` + `panel`, `lathe`, `cable`, `ribbon`) and `materials.ts` (`PRESETS`, `boardMaterial`, `chipTop`, `paintBump`).
     - Everything for one part goes in one `part()` group. Chassis and other scenery go in `part("base")`.
     - Return `(dt, t, focus) => boolean` to animate. Return `false` when nothing moved, and run loops only while their part is focused.

Keep the style restrained:
- neutral greys and period-correct plastics;
- colour only where the real object has it (PCB green, LEDs);
- no vendor logos.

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
3. Open the public URL that `publish-draft.mjs` printed in the browser pane and check:
   - the canvas renders, the "Loading" text disappears, and the whole model is in frame at the top of the page;
   - scrolling through each section changes the label under the model to the right part, and the camera frames that part;
   - there are no console errors (401s from the admin toolbar are expected and unrelated);
   - on the `mobile` viewport preset, the model pins to the top and the text is readable underneath it.
4. Put it back to a draft with `publish-draft.mjs <file> --update`, then reset the viewport to `desktop`.

If a new scene is involved, also run `npx astro check` and fix any errors.
