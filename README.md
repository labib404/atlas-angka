# atlas-angka

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/labib404/atlas-angka/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/labib404/atlas-angka/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Atlas Angka — Indonesia in numbers.** A national statistics site for Indonesia: population, the economy,
prices, jobs and poverty, and all 38 provinces, in interactive charts and tables where every figure carries its
source and year. It runs entirely from its own static files — no framework, no CDN, no fetched fonts, data or
images — on a desktop or a phone, in light or dark.

![Overview — headline indicators with trends, growth chart and the province tile map](screenshots/1-overview.png)

| Regions | Economy (dark) | Province on a phone |
| --- | --- | --- |
| ![Regions](screenshots/2-regions.png) | ![Economy in dark mode](screenshots/3-economy-dark.png) | ![Bali on a phone](screenshots/4-province-phone.png) |

## What's inside

- **Overview** — population, GDP growth, inflation, unemployment, poverty and HDI, each with its change, a
  sparkline, source and year; a decade of growth; a tile map of the 38 provinces; where people live and where the
  economy is; quick facts.
- **People** — population 2015–2024 (rebased on the 2020 census), urbanisation, most populous and most crowded
  provinces.
- **Economy** — annual and quarterly real growth, GDP in US dollars or rupiah, GDP per person, exports and imports,
  jobs by sector.
- **Prices** — December-to-December and monthly 2025 inflation against Bank Indonesia's target band, and the BI-Rate.
- **Society** — unemployment, poverty and the Human Development Index, with the provinces at each end.
- **Regions** — a tile map shaded by population, density, poverty, HDI or area, a top-eight ranking, and a table
  you can filter by island group, search and sort (state kept in the URL, so views can be shared).
- **Province pages** — each province against the national level with its rank of 38, its island-group peers and
  its place on the map.
- **Compare** — up to three provinces side by side on every measure, with the national marker.
- **Sources & methods** — every series with its publisher, unit, period and definition.
- **Search** (`/`) across provinces, capitals, indicators and pages; **light / dark / system** theme.

Every chart is hand-drawn SVG with a crosshair tooltip (pointer or arrow keys) and a **Table** switch that shows the
same numbers as an accessible table.

## Data

Bundled in [`app/js/data/`](app/js/data): national series from **BPS – Statistics Indonesia** (census, Susenas,
Sakernas, national accounts, CPI), **Bank Indonesia** (BI-Rate) and the **World Bank** (US-dollar GDP); provincial
figures from BPS (2024 population projections, land area, March 2024 poverty, IPM 2024). Values were transcribed
from published tables and rounded; cite the publisher's own release for official use.

## Run it

```sh
node serve.ts                       # http://localhost:8080
node tools/screenshots.mjs          # retake screenshots/ in headless Chrome
```

## Layout

```
app/index.html            shell: header, search, section tabs, icon sprite
app/css/                  base.css (tokens, light/dark) · layout.css (header, grids, phone) · parts.css (components)
app/js/app.js             routing, lazy page loading, theme, search box
app/js/charts.js          SVG line/bar charts with tooltips, ranked bars, sparklines
app/js/search.js          search index over provinces and indicators
app/js/data/              national.js (series + sources) · provinces.js (38 provinces)
app/js/views/*.js         one module per page, plus parts.js and tilemap.js
main.ts                   hands the site in for make.fun (copies app/ and screenshots/, writes dossier.json)
```

## Licence

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=vzdxgx2q&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
