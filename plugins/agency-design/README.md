# agency-design

A Claude Code skill that designs and builds websites, landing pages, product UI and motion the way two top design agencies work: [Clay](https://clay.global) and [Cuberto](https://cuberto.com).

It's distilled from Clay's UX Guide, Web Design Guide and brand articles, Cuberto's Design Tips videos, Dev Source repos and Website Redesign posts, both agencies' case studies, and measurements of their own sites' CSS and JS (October 2026).

- **Process:** diagnose the real problem, write the brief, set the structure, explore directions against one emotional target, and build the key page first. Time and cost benchmarks are included for scoping redesigns and brands.
- **Visual rules:** hierarchy, type, colour, layout, imagery, surfaces, navigation, forms, states, conversion, responsive design, an accessibility floor and a performance budget, with numbers.
- **Motion:** measured easing and timing, touch and reduced-motion guards, and 14 code recipes built from Cuberto's open-source effects. They include the pill CTA, word reveal, media parallax, cursor follower, magnetic element, marquee, elastic divider, SVG distortion, image sequence, smooth scroll and page transitions.
- **Signatures:** both house styles side by side, lessons from their case studies by problem type, and a library of signature moves.
- **Research:** method selection, sample sizes, interview and usability-test scripts, user flows, journey maps and metrics.
- **Starter tokens:** `assets/tokens.css`, with a fluid type scale, 8px spacing, colour by purpose in light and dark (every text pair passes WCAG AA), and motion curves. `scripts/contrast.py` re-checks the pairs after you change the colours.

## Install

```bash
claude plugin marketplace add PyKestrel/claude-skills
claude plugin install agency-design@ariel-skills
```

## Use

Ask for a design task in any project ("design a landing page for our API product", "redesign this pricing page", "critique this dashboard", "add agency-style motion to the homepage"). The skill also triggers on `/agency-design:agency-design`.

It learns the agencies' methods; it doesn't copy their logos, copy, media or layouts.
