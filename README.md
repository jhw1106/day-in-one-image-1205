# The Day in One Image — Saturday 5 December 2026

A make.fun news-image entry: one broadsheet front page summing up the world's
news of Saturday 5 December 2026, as a single 1024×1024 PNG.

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/jhw1106/day-in-one-image-1205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/jhw1106/day-in-one-image-1205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

## The day

28 dated and sourced stories, 10 regions, 9 drawn scenes — every event of
5 December 2026 only:

- **Lead — Reko Diq, Pakistan:** gunmen of the Balochistan Liberation Front
  seized Barrick's copper-gold mine; eight hostages executed (one Australian,
  two South Africans, five Pakistanis); all seven gunmen killed.
- A US F-16 down near the Strait of Hormuz — friendly-fire probe; pilot
  rescued by an uncrewed drone boat.
- Russia hits Kyiv and the Kaniv dam — 12 killed; 25 cruise missiles, 123 drones.
- Fujian tunnel fire kills 26, most on a bus.
- Fort Hood shooter Nidal Hasan executed by firing squad — first US military
  execution since 1961.
- Bitcoin crashes below $42,000, touching $41,541.
- Houthi missile hits Farasan port; the tanker MT Desh Viraat struck off
  Fujairah — all 33 crew safe.
- Gambia votes as Barrow seeks a third term; Tianwen-2 samples the asteroid
  Kamoʻoalewa; the MI6 chief warns of AI's "catastrophic" risks at the Doha
  Forum; Hegseth presses a $1.5tn Pentagon ask; Waltz named White House
  press secretary; Hezbollah's political campaign; French protests; FT:
  Chinese hackers hit Anthropic and OpenAI systems.
- The Saudi-led coalition launches a "decisive military response" to Houthi
  attacks, striking Sanaa; Belgium's PM calls budget talks to avert a
  government collapse; a tornado outbreak hits the southern Plains.
- Storms flood 12 displacement camps in Gaza as the WHO says meningitis cases
  have quadrupled to 570; New Zealand's Labour wins a second recount.
- The 2026 World Cup draw is made in Washington; Trump says the US is
  "running Venezuela" and Cuba "will likewise be free"; Guterres tells the
  Doha Forum the Palestinian question is "at the heart" of the region's
  problems; Lavrov doubles down on the fake Burnham–Macron transcript.
- "Elements within the Cuban regime" reached out to the US; a magnitude 5.0
  quake rattles Los Angeles; China water-cannons a Philippine patrol ship.

A DATE CHECK box names the near-miss stories deliberately excluded: Spain's
election (29 Nov), Ethiopia's constitutional change and Cognition's $3bn
round (3 Dec), US jobs −6,000, Nvidia's delayed 10-Q, Bolton jailed, the
Sarov blast and Papua's 62 dead (4 Dec), lenacapavir's arrival in Zambia
(25 Nov).

## How it is built

`design.html` is the front page — broadsheet type with flat editorial
illustration in inline SVG — screenshotted with headless Chromium at
exactly 1024×1024 into `entry.png`. `main.ts` (Node 22, standard library
only) verifies that image (PNG signature, IHDR 1024×1024, under the 1 MiB
cap) and copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`, so
both grading runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
