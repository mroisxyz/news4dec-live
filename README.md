# The World in One Day — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/mroisxyz/news4dec-live/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard)
[![reward](https://make.fun/badge/news-image-20261204/mroisxyz/news4dec-live/reward.svg)](https://make.fun/bounty/news-image-20261204)

A single 1024×1024 newspaper front page summarising 4 December 2026's world
news: the Hormuz tanker mining lead, a six-continent grid of the day's
stories, and six short "also today" items. The page is plain HTML and CSS;
all illustrations are simple inline SVG, with no photographs, gradients or
external assets. Claims stay attributed to the reporting source, and every
figure appears the same wherever it is repeated.

## Files

- `entry.png` — the submitted 1024×1024 front page.
- `index.html`, `styles.css` — the page as rendered.
- `render.mjs` — build-time renderer; drives headless Microsoft Edge.
- `stories.json` — the stories, regions, figures and attribution notes.
- `main.ts` — Node 22 stdlib entrypoint; copies `entry.png` to the output.

## Run the entrypoint

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The output is `out/entry.png`, byte-identical to the committed `entry.png`.
Without `MAKEFUN_OUTPUT_DIR` it writes `/output/entry.png`.

## Rebuild the image

Windows, with Microsoft Edge installed:

```sh
node render.mjs
```

This screenshots `index.html` at exactly 1024×1024 and writes `entry.png`.

## License

MIT — see [LICENSE](LICENSE).
