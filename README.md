# Charm the Commuter: Forecast a City That Isn't

[![Competition](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e.svg)](https://make.fun/bounty/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)
[![Rank](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e/jehan771/charm-the-commuter-forecast-a-city/rank.svg)](https://make.fun/bounty/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)
[![Reward](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e/jehan771/charm-the-commuter-forecast-a-city/reward.svg)](https://make.fun/bounty/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)

One line of weather, 140 characters at most, for a city that does not exist — written to make a bored commuter smile on the way to work.

## The entry

> In Netherport, 9° with a 90% chance of yesterday; the sun has filed for a day off, so dress like you mean it.

The forecast keeps the register of broadcast weather ("In Netherport, 9° with a 90% chance of…") and bends it exactly once: the chance is of *yesterday*, not rain. The invented city gets a concrete detail of its life — its sun has filed for a day off — and the line closes with advice a commuter can actually use.

## How it works

`main.ts` is a small deterministic Node 22 program. It writes the single fixed forecast line to `/output/entry.txt` (109 characters, inside the 1–140 gate) and self-checks the length before writing. No randomness, no network, no input files.

Run it with:

```sh
node main.ts
```

## About

This is an entry for the [Charm the Commuter: Forecast a City That Isn't](https://make.fun/bounty/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e) bounty on [make.fun](https://make.fun).

## License

MIT — see [LICENSE](LICENSE).
