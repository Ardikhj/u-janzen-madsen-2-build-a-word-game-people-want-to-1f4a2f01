# Wordlink — Chain the Words

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Ardikhj/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Ardikhj/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game, built from scratch for the
[make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
No libraries, no network, no build step — plain HTML, CSS, and vanilla JavaScript.

## The twist: chain every word

Most word games ask you to spell *a* word. Wordlink asks you to spell the
*next* word — every word after the first must **start with the last letter** of
the word before it. The link letter is handed to you free, glowing on the board,
and the chain bonus grows with every link you hold. A dead end is a real
problem: pass for a fresh rack, or gamble on a rare letter to rescue the chain.

## The game

- **A hand of 9 tiles** drawn from a Scrabble-style bag, with letter values
  that pay rare letters (J, Q, X, Z) the most.
- **12 words per game, 2:30 on the clock** — reach **220 points** to win.
- **Scoring you can read:** letter values + a length bonus + a chain bonus
  that grows with every link.
- **Three strikes** for bad words (not in the dictionary, wrong link letter,
  or letters you do not hold) — three strikes end the game early.
- **Dead end:** no word starts with X, so a word ending in X breaks the chain
  and the next word can start with any letter — an escape hatch, not a trap.
- **Pass (−10)** draws a fresh rack when the letters will not link.
- **A 1,500+ word dictionary** built into the game, so it plays fully offline.

## Controls

- **Mouse:** click tiles to spell, click a tile in the tray to take it back.
- **Keyboard:** type letters to add tiles · Backspace removes the last letter ·
  Enter plays the word · Esc clears.
- **Buttons:** Play word · Clear · Shuffle (free) · Pass word (−10).

## Play it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `game/index.html` from any static
server. No install, no network, no account.

## Files

- `game/index.html` — the page: board, rack, chain log, and how-to-play panel.
- `game/styles.css` — the warm paper-and-ink look.
- `game/src/words.js` — the dictionary, letter values, and the tile bag.
- `game/src/chain.js` — the rules: drawing, chaining, scoring, strikes, timer.
- `game/src/render.js` — turns game state into tiles, HUD, and overlays.
- `game/src/shots.js` — the autopilot that stages the screenshot scenes.
- `game/src/main.js` — bootstrap, input, clock, and `?shot=` scenes.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — three real renders: title, a chain in progress, game over.
