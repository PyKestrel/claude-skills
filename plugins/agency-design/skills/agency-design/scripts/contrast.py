#!/usr/bin/env python3
"""Check text/surface colour pairs in a tokens.css file against WCAG AA.

Usage: python3 contrast.py path/to/tokens.css

Reads hex custom properties on :root, either plain (--text: #0a0a0a) or
light-dark(#light, #dark), and checks each text-like token on each surface,
plus each on-* token on its partner (--on-action on --action). Exits 1 if any
pair is below 4.5:1. Tokens the file doesn't define are skipped.
"""
import re
import sys

FOREGROUNDS = ["text", "text-2", "text-3", "accent", "success", "warning", "error", "info"]
SURFACES = ["surface", "surface-2"]
PAIRS = [("on-action", "action"), ("on-accent", "accent")]
AA = 4.5


def luminance(hex_colour):
    h = hex_colour.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    channels = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def ratio(a, b):
    high, low = sorted((luminance(a), luminance(b)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def themes(css):
    """Return {'light': {token: hex}, 'dark': {token: hex}}."""
    hexval = r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b"
    out = {"light": {}, "dark": {}}
    for name, value in re.findall(r"--([\w-]+)\s*:\s*([^;]+);", css):
        pair = re.fullmatch(rf"\s*light-dark\(\s*({hexval})\s*,\s*({hexval})\s*\)\s*", value)
        if pair:
            out["light"][name], out["dark"][name] = pair.groups()
        elif re.fullmatch(rf"\s*({hexval})\s*", value):
            out["light"].setdefault(name, value.strip())
    return out


def main(path):
    assert round(ratio("#000000", "#ffffff"), 1) == 21.0  # formula self-check
    failures = 0
    for theme, tokens in themes(open(path).read()).items():
        pairs = [(f, s) for f in FOREGROUNDS for s in SURFACES] + PAIRS
        for fg, bg in pairs:
            if fg not in tokens or bg not in tokens:
                continue
            r = ratio(tokens[fg], tokens[bg])
            ok = r >= AA
            failures += not ok
            print(f"{theme:5}  --{fg:<10} on --{bg:<10} {r:5.2f}  {'ok' if ok else 'FAIL'}")
    return 1 if failures else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
