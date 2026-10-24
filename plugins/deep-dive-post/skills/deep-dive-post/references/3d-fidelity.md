# Building a high-fidelity hardware model

Read this before modelling a new scene, or a new part of an existing one. It distils a research report on realistic WebGL hardware models for Three.js (r186, WebGLRenderer). The core finding is that realism comes mostly from a physical contract, not from more polygons. That contract is:
- real dimensions;
- bevelled edges catching light from an environment map;
- binary metalness;
- varied roughness;
- detail where it's actually visible.

In this environment (no Blender, no GPU), the best route is code written like a CAD model. The blog's scene kit is built for it:
- `src/scenes/kit.ts`: the engine;
- `src/scenes/shapes.ts`: geometry helpers;
- `src/scenes/materials.ts`: material presets and textures.

`src/scenes/pix.ts` is the reference implementation, so copy its patterns.

## Contents
- 1. Dimensions come first, from sources
- 2. Geometry: panels with holes, not boxes
- 3. Parts, merging and explode axes
- 4. Materials
- 5. Textures drawn in code
- 6. Lighting, camera, rendering (the kit's defaults)
- 7. Motion, highlighting and accessibility
- 8. Budgets and self-checks
- 9. When code isn't enough: the escalation ladder
- 10. Honesty: captions and trademarks

## 1. Dimensions come first, from sources

Higher fidelity raises the accuracy readers assume, so wrong proportions become the most visible error. Before modelling anything:

- **Look up every major dimension.** Use standards (EIA-310 for racks, PCI/ISA specs for cards), datasheets (drives, connectors, chip packages) and manufacturer drawings. A research subagent can do this in parallel with drafting. Ask it for numbers, a source URL and a confidence rating for each.
- **Keep one `DIM` table** at the top of the scene module, in millimetres. Give every value a source comment, and mark guesses `est.`.
- **Model in metres** (1 unit = 1 m) through `mm()`. Physically based lighting and camera clipping assume that scale. Pass every size explicitly, because Three.js geometry defaults are metre-sized: Extrude bevels, RoundedBox radius and Tube radius would otherwise be enormous.
- **Watch for period traps.** Modern PCIe dimensions are wrong for 1990s cards. PCI cards are the mirror image of ISA cards, with components on the opposite side. A 7-inch rack unit is exactly 4U.

## 2. Geometry: panels with holes, not boxes

At a blog-figure size (~500 px wide), one pixel is about 1 mm on a rack unit. Anything smaller than about 3 px won't read as geometry: pins, traces, solder and silkscreen belong in textures. Spend geometry on 3–6 px features: screw heads, vents, LEDs, chip packages and port openings.

Give these the most effort, in order:
1. Bevelled edges everywhere.
2. Real 0.5–1 mm seams between panels.
3. Correct proportions.
4. Repeated functional detail, with a dark recess behind every opening.
5. Varied, seeded PCB components.
6. Roughness variation.
7. Printed labels.
8. A contact shadow.

The helpers in `shapes.ts`:
- **`outline(w, h, r)`, `rectHole(...)`, `roundHole(...)` with `panel(shape, thickness, bevel)`.** These are for every flat part: bezels, rear panels with port cut-outs, card brackets, PCB outlines, fan frames, heatsink fin profiles. `panel()` applies the bevel *inside* the outline, so sizes and holes are exact. (A raw `ExtrudeGeometry` grows by `bevelSize` and defaults to a 0.2 m bevel.) It also maps the top face's UVs 0..1, so a canvas texture lands 1:1. Keep `curveSegments` at 4–8, because it multiplies with every hole.
- **`box(..., radius)`** in the kit gives a `RoundedBoxGeometry` for chunky parts.
- **`lathe(profile)`** is for turned parts: screws, standoffs, jackscrews, lock cylinders. **`cable(points, r)`** is for round cables. **`ribbon(points, width, across)`** is for flat ribbon cables.
- **A heatsink** is one extruded comb outline: one geometry, one draw call.
- **Cuts into solids** that holes can't express (a screw recess, a countersink) need `three-bvh-csg` (pin the version; run at init only, never per frame). Fall back to `manifold-3d`. Avoid CSG when a 2D outline can do the job.

## 3. Parts, merging and explode axes

- **One `part(id)` per highlightable thing.** Use `"base"` for scenery, which only dims.
- **The kit merges each part's direct, childless meshes that share a material into one draw call.** So reuse one material for all the steel of a part, rather than creating a new one per mesh.
- **Draw identical repeats with `p.instances(geometry, material, matrices)`:** chips, screws, standoffs, slot connectors, LEDs. Build matrices with a small `at(x, y, z, facing)` helper (see `pix.ts`).
- **IC packages** are an instanced body plus an instanced marking plane (`chips()` in `pix.ts`). Avoid per-face material arrays: a box with 6 material groups costs 6 draw calls.
- **Parts can slide out while in focus with `part(id, { explode: [x, y, z] })`.** Use the part's real removal axis: cards and SIMMs lift up out of their slots, a heatsink lifts off the CPU, a drive slides forward out of its bay. Don't explode parts whose pieces sit in different places, such as a drive plus a card.
- **Animated objects** (a fan rotor, a moving pulse) go inside a sub-group, so merging leaves them alone.

## 4. Materials

Use the presets in `materials.ts` (`PRESETS.*`), spread with overrides: `p.mat({ ...PRESETS.paintedSteel, color: "#bfb9aa" })`. These rules come from Filament, Substance and Unreal:

- **Metalness is 0 or 1.** Painted or powder-coated steel is a dielectric (metalness 0). Bare or plated metal is 1.
- **Dielectric base colours stay within sRGB ~30–240. Metals stay at 170–255,** from measured values (aluminium, gold and stainless are in the presets).
- **Roughness never goes below ~0.1, and should vary.** Uniform roughness is the classic "toy" look.
- **Use `MeshStandardMaterial` for almost everything.** Pass `physical: true` only for:
  - anisotropic brushed metal (heatsinks: `anisotropy`, `anisotropyRotation`, brush along UV u);
  - clear-coated surfaces.
- **Colours from your head are estimates** (solder mask, epoxy, PVC: no measured data exists). Check them against a reference photo of the real device.

## 5. Textures drawn in code

- **`boardMaterial(w, h, paint, seed, mirror)`** paints a PCB in three matched canvases from one description:
  - colour: mask over bare laminate, lighter over copper;
  - data: roughness in green, metalness in blue, so gold fingers and tin pads turn metallic;
  - height, used as the bump map.

  The painter API, in millimetres from the canvas's top-left: `traces`, `pad`, `fingers`, `silk`, `silkRect`, `hole`, `shade` (a baked contact shadow). A seed keeps layouts identical on every visit. Set `mirror` when the printed side is seen from the opposite face.
- **`chipTop(text, w, d)`** is a laser-marked IC top. Use real part numbers only when a source names them, as the PIX boot banner names the AT29C040A flash.
- **`paintBump()`** is a shared tiling orange-peel bump for painted metal.
- **`canvasTexture(w, h, draw, isColour)`** handles colour space: sRGB for colour maps, none for data maps. Draw data canvases fully opaque.
- **Texture memory is w × h × 4 × 1.33 bytes.** The board helper caps canvases at 1024 px on touch devices and 2048 px elsewhere. Keep text at least 16–24 texture pixels tall.

## 6. Lighting, camera, rendering (the kit's defaults)

You get these without writing anything:
- a `RoomEnvironment` reflection map through PMREM (metal renders black without one);
- `NeutralToneMapping` (Khronos PBR Neutral: true product colour), exposure 1.1;
- one soft key light, MSAA, and pixel ratio capped at 2;
- an 80 mm "packshot" lens, and automatic framing from each part's bounding sphere (including its explode offset);
- a soft contact shadow drawn once;
- no post-processing passes;
- rendering only when something changes, and only while the figure is on screen.

Don't add a post-processing stack. Don't add OutlinePass, real-time shadows or depth of field: on phones they cost more than they add. If you change a default in the kit, use r186-current APIs:
- `HDRLoader` rather than `RGBELoader`;
- `PCFShadowMap` rather than `PCFSoftShadowMap`;
- `Timer` rather than `Clock`;
- `scene.environmentIntensity`.

## 7. Motion, highlighting and accessibility

- **Highlighting dims and desaturates the other parts** (opaque, no transparency sorting problems) and gives the focused part an accent glow. Colour changes aren't "motion" under WCAG 2.3.3, so they still run under reduced motion.
- **Scroll selects steps; it never drives the camera directly** (scrolljacking disorients readers). Each section's focus block triggers a short camera move.
- **`animate(dt, t, focus)` must return `false` when nothing moves,** so idle scenes stop rendering. Run loops (fans, blinking LEDs, packets) only while their section is in focus.
- **The figure has a Pause button** (WCAG 2.2.2 requires one for anything moving longer than 5 s). There is also a live region announcing the focused part, a text fallback without WebGL, and a context-loss fallback. Under reduced motion, camera moves become cuts and explode offsets jump.
- **Pick view angles that look *into* the model,** usually from above. Use the same side as the components: a card seen from its back shows only traces.

## 8. Budgets and self-checks

- **In development, the kit logs `[scene3d] N draw calls, M triangles`** after the first frame. It warns past 100 calls or 150k triangles.
- **Targets:**
  - draw calls: under 100, aim for 30–60;
  - vertices: under 100k;
  - textures: about 40–80 MB in total.
- The PIX scene renders in 77 calls and 50k triangles.
- **Check in the browser at desktop and `mobile` sizes** that:
  - the whole model is in frame at the top of the page;
  - every focus step frames its part;
  - there are no console errors.

## 9. When code isn't enough: the escalation ladder

Climb only as far as the scene needs:

1. **Better code:** more bevels, real holes, instanced detail, richer canvas textures. This is almost always enough at blog size.
2. **Code-CAD** (build123d / CadQuery, exported to GLB) for true fillets on a complex shell. Check afterwards that part names survive the export.
3. **Blender 5.x headless** (a 367 MB tarball that installs without root, run as `blender -b --python`) for baked ambient occlusion or a poster render. Check whether it needs a GL context on this machine.
4. **glTF optimisation** with `gltf-transform optimize ... --flatten false --simplify false --palette false`, or `gltfpack -kn -km -ke`. The defaults merge parts and break highlighting, so run `gltf-transform inspect` after every step.
5. **Avoid both of these for the main model:**
   - Stock models: editorial and anti-extraction licence clauses clash with a downloadable GLB.
   - AI text/image-to-3D: fused unnamed meshes, garbled text, 6–29 GB of NVIDIA VRAM to run locally.

   Either is fine for background props at most.

## 10. Honesty: captions and trademarks

- **The caption must say what is illustrative,** for example: "Illustrative model … part sizes come from standards and datasheets; the layout inside is illustrative, focused parts are lifted out, and this is not an official Cisco model."
- **Keep vendor logos off models.** Name the product in the text instead.
- **The article must make complete sense without the model.**
