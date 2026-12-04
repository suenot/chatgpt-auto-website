# Fonts

All three families are under the SIL Open Font License 1.1; the full text with each family's copyright line is in the `OFL-*.txt` file next to it.

| File | Family | Upstream |
|---|---|---|
| space-grotesk-latin*.woff2 | Space Grotesk (variable, 400-700) | https://github.com/floriankarsten/space-grotesk |
| jetbrains-mono-*.woff2 | JetBrains Mono (variable, 400-600) | https://github.com/JetBrains/JetBrainsMono |
| manrope-cyrillic.woff2 | Manrope (variable, 400-700), Cyrillic glyphs only | https://github.com/sharanda/manrope |

The woff2 subsets are the ones Google Fonts serves (fonts.googleapis.com/css2, December 2026), self-hosted so the page makes no third-party requests.
They are cached for a year as immutable (vercel.json): a changed font gets a new file name.
