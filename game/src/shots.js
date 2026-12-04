// Screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh game, steered by a simple autopilot that always plays the
// longest dictionary word the rack can spell, so every frame is a real game state
// and the same seed always gives the same frame.
import { bestPlayableWord, passWord, playWord } from './chain.js';
import { WORDS } from './words.js';

const PLAY_WORDS = 4;

/** Pick the rack tiles that spell `word` (after the free link letter) and play it. */
function autopilotWord(state, word) {
  const upper = word.toUpperCase();
  const rest = state.linkLetter ? upper.slice(1) : upper;
  const used = new Set();
  state.current = [];
  for (const letter of rest) {
    const index = state.rack.findIndex((tile, i) => tile === letter && !used.has(i));
    if (index === -1) return false;
    used.add(index);
    state.current.push(index);
  }
  return playWord(state);
}

function autopilotTurn(state) {
  const word = bestPlayableWord(state, WORDS);
  if (!word) return false;
  return autopilotWord(state, word);
}

/**
 * Set `state` to the named scene and return. Start shows the title screen over a
 * fresh rack; play shows a game four words into its chain; end plays the whole
 * game out so the game-over panel shows.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    state.phase = 'play';
    for (let i = 0; i < PLAY_WORDS; i += 1) {
      if (!autopilotTurn(state)) break;
    }
    state.message = `+${state.chain[state.chain.length - 1]?.points ?? 0} for "${state.chain[state.chain.length - 1]?.word ?? ''}" — the chain is rolling. Next word starts with ${state.linkLetter}!`;
    state.messageKind = 'good';
    return;
  }
  if (name === 'end') {
    state.phase = 'play';
    let guard = 0;
    // The autopilot only ever plays valid dictionary words, so the game ends by
    // reaching 12 words, never by strikes. A dead rack is passed (the real rule,
    // which shuffles the bag and draws fresh tiles).
    while (state.phase === 'play' && guard < 200) {
      guard += 1;
      if (!autopilotTurn(state)) passWord(state);
    }
    return;
  }
  // Any other name (including 'start') is the title screen over a fresh rack.
  state.phase = 'title';
}
