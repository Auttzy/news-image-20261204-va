# The Friday Ledger — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Auttzy/news-image-20261204-va/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Auttzy/news-image-20261204-va/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page, drawn as a single image, summing up the world's news
of Friday 4 December 2026. Built under Pin's standing autopilot for the
daily Ledgers: research refreshed on the morning of Saturday 5 December, one
version only, no approval round.

## The image

`entry.png` is a 1024×1024 front page of a cream broadsheet called "The
Friday Ledger", dated Friday 4 December 2026. **Thirty-five stories from
that one day** share the page, across nine regions: three large illustrated
leads, ten rich mediums, a numbers strip, a UTC timeline, a region bar, a
world map with numbered pins, an "Also today" list of 22 further stories,
and a DATE CHECK footer naming the big stories deliberately left out
because they are not 4 December.

- **Lead** — Papua: 62 killed in riots. Police confirm 62 dead — 39 in
  Wamena — 69 hurt and 11,111 displaced after days of unrest sparked by an
  attack on a Papuan student dormitory and a hoax that 18 students had
  been killed.
- **Lead** — Stocks and Bitcoin crash. KOSPI −5.01% to 5,241.55, Nikkei
  −2.70% below 60,000, Nasdaq −2.37%, S&P −1.47%; Bitcoin −14% to ~$46,000,
  its lowest in over two years. An OpenAI revenue warning and a shock US
  jobs report lit the fuse; Nvidia fell ~8% on a reported 10-Q delay.
- **Lead** — Bolton jailed for 6 months. Ex-national security adviser John
  Bolton, 78, gets six months in prison for keeping classified notes for
  his memoir, plus a $2.25m fine and loss of his pension. He surrenders
  8 Feb 2027. Trump cheered the sentence.

Mediums: US jobs shock (−6,000 payrolls, unemployment 4.0%) · RBI's jumbo
50bp hike to 6.00% · Yoon cut to 23 years · Sara Duterte takes the stand,
defence rests · Paris shadow-fleet pact (19 nations) · Milei takes the
Mercosur chair, Lula warns of a "red line" · Italy's general strike
(~70,000 passengers hit) · Kyiv's Day of Mourning · Woolworths "Prices
Dropped" ruled misleading · Chess Game 9 drawn, Sindarov leads 5.5–3.5.

Every story is a verified 4 December story. The DATE CHECK footer names
what was left out on purpose: the Huang Senate hearing, Rajya Sabha
177–65, Kim heading home, KOSPI +3.17% on Thursday, Trump's permitting law
signed, González's return, the EU migration deal, the Darfur strike,
Ressa's testimony ending, the Minnesota recount and Ethiopia's Abiy vote
are all 3 Dec; the Gaia Milky Way map, the Guterres famine warning and
Kenya's oil launch are 2 Dec; Buffett and Caine died 1 Dec; Spain's
election, Israel's unity talks and the Kamchatka quake are 29 Nov; the
Belaunde presser is 2025, not 2026. The Sverdlov drone strike was dropped
at refresh: still unverified. The Rubio meeting had produced no public
readout by press time (23:00 UTC), so it is listed only as scheduled.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` into the
directory named by `MAKEFUN_OUTPUT_DIR`, checking before and after the copy
that the file is a complete 1024×1024 PNG with the right magic bytes and a
whole IEND trailer, and that the copy is byte-identical to the source. The
source path is resolved from the script's own location, not from the
process working directory.

## Entry

- Competition: [news-image-20261204](https://make.fun/bounty/news-image-20261204)
- Account: @seandainya
- Repository: `news-image-20261204-va`
