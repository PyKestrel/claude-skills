# claude-skills

Ariel Torres's Claude Code skills, published as a plugin marketplace. Each plugin installs on its own.

## Install

```bash
claude plugin marketplace add PyKestrel/claude-skills
claude plugin install <plugin>@ariel-skills
```

Update later with `claude plugin marketplace update ariel-skills`, then `claude plugin update <plugin>@ariel-skills`.

## Plugins

- [deep-dive-post](plugins/deep-dive-post/README.md): research, write, fact-check and draft Cloudflare-style technical blog posts for an EmDash blog. Built for the author's own blog: the EmDash draft step and 3D scenes need pieces that are not in this repo (see its README).
- [agency-design](plugins/agency-design/README.md): design and build websites, product UI and motion the way the Clay and Cuberto agencies do.
- [effective-engineering](plugins/effective-engineering/README.md): plan, design and ship code changes with rigor scaled to risk, in a red-green-verify loop that repeats until every check passes.

## Adding a skill

1. Create `plugins/<name>/.claude-plugin/plugin.json` and `plugins/<name>/skills/<name>/SKILL.md`.
2. Add `{ "name": "<name>", "source": "./plugins/<name>", "description": "..." }` to `plugins` in `.claude-plugin/marketplace.json`.
3. Run `claude plugin validate --strict .` before pushing.

## License

[MIT](LICENSE).
