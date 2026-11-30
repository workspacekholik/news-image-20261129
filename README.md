[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/workspacekholik/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/workspacekholik/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Built for the [make.fun "Sum up 29 November's world news in one image" bounty](https://make.fun/bounty/news-image-20261129) ($100 in USDC).

# Sunday 29 November 2026: 44 stories, 11 regions

One 1024×1024 newspaper broadsheet summing up Sunday 29 November 2026:
44 stories, 11 regions, 11 fields — every one of them happened, or was first
reported, on that day.

**Top stories:** Spain's right sweeps to power (PP 134, PSOE 116, Vox 52) ·
Beijing says reunification "cannot be stopped" a day after Taiwan's locals ·
Zelenskyy offers a ceasefire at the front line — "a very big compromise";
Trump calls it "progress".

## What is on the page

- **14 pictured stories** (3 big + 4 + 4 + 3), each with a flat drawn illustration
  (drawn scenes, not photos), a location + category tag, a headline, a short
  summary, a WHY IT MATTERS line, its sources, and a confidence tag
  (OFFICIAL / CONFIRMED / REPORTED / CLAIM). Eleven fields across the pictured
  set — health is new (Ebola in DR Congo passes 6,000 deaths); only one sports
  card (France's 40–34 rugby final win).
- **The day in numbers** — a dark band: 80% Spain turnout; 186 seats for
  PP + Vox; 6,025 Ebola deaths in DR Congo; 3,000,000 rial per $1 (free-market
  rate, not official); 5,280 US flights delayed in the storm; $5.5bn Bitcoin
  ETF outflows in November.
- **Also on Sunday** — 30 more dated stories, numbered 15–44, one line each.
- **Where it happened** — a solid world map with numbered pins for stories
  1–14. Africa has two pins now (Sudan and DR Congo).
- **Date check** — big stories from other days that were deliberately left
  out (the Kunar blast, the Victoria election, the Libertadores final, the LA
  quake — all 28 Nov; the Ebola vaccine trial and the S&P South Africa upgrade
  — 27 Nov; the Bondi Cross of Valour announcement — 28 Nov; and more), plus
  events that had not happened yet (the USSF-380 launch, the Victoria
  premier's swearing-in, 30 Nov). It also corrects a false report: there was
  no "Myanmar bus crash, 22 killed" — the 22 hurt were in Sri Lanka.
- **How sure** — the confidence-tag legend. Date labels are honest throughout:
  the Hormuz tanker claims are labelled CLAIM, the Sudan strikes REPORTED, the
  Bitcoin ETF figures REPORTED with "data from Friday 27 Nov, reported
  Sunday", the Myanmar strikes "strikes Sat, reported Sun", and the USSF-380
  launch is written as SCHEDULED, not flown.

## How it was built

The broadsheet is one HTML page (`broadsheet.html`, 1024×1024, inline SVG
illustrations, real rendered text) screenshotted with headless Chromium
(`shot.mjs`, Puppeteer). `main.ts` (Node 22, standard library only) copies
the finished `entry.png` to the output directory and checks the competition's
gate limits (≤ 1 MiB, ≤ 1024×1024) itself, warning on stderr if the picture
is past them.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — byte-identical on every run
```

## Sources

Every fact on the page comes from reporting by AP, Reuters, AFP, BBC,
Xinhua, the Taiwan Central Election Commission, the Ecuador CNE, Eurostat,
USGS, NASA, Northrop Grumman, SpaceX and the other outlets named on the
page. Nothing was invented: claims are labelled CLAIM, the Bitcoin ETF data
is dated honestly, and the date-check box names what was left out and why.
No markets story is shown because it was a Sunday and the exchanges were
closed. New in v2 (verified from Reuters/AP/Al Jazeera/Xinhua/BBC and others):
Zelenskyy's ceasefire offer, the Kohlu miners, the OPEC+ quota delay, the
Ebola milestone, the Tirana protests, the rial's 3,000,000 mark, the US storm
delays, the Long March 6C launch and the Hasalaka bus crash. Two candidates
were deliberately left out: the Bondi Cross of Valour (announced 28 Nov) and
a "Myanmar bus crash, 22 killed" (no such report exists).
