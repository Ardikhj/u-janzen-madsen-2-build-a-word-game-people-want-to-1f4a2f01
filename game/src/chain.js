// Wordlink rules: a hand of tiles, a chain that must link letter to letter.
// State is plain data; rendering lives in render.js.
import { BAG_COUNTS, LETTER_VALUES, WORDS, buildBag, isWord } from './words.js';

export const RACK_SIZE = 9;
export const MAX_WORDS = 12;
export const TARGET_SCORE = 220;
export const GAME_SECONDS = 150;
export const MAX_STRIKES = 3;
export const PASS_COST = 10;

/** Deterministic RNG (mulberry32) so screenshot scenes replay the same game. */
export function makeRng(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(array, rng) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function newGame(seed = 1) {
  const rng = makeRng(seed);
  const bag = shuffle(buildBag(), rng);
  const state = {
    seed,
    rng,
    bag,
    rack: [],
    current: [], // rack indexes picked for the word in progress
    linkLetter: null, // last letter of the previous word; next word must start with it
    chain: [], // { word, points, link }
    score: 0,
    wordsPlayed: 0,
    strikes: 0,
    timeLeft: GAME_SECONDS,
    phase: 'title', // title | play | over
    won: false,
    overReason: '',
    message: 'Pick tiles to spell a word, then press Play word.',
    messageKind: '',
    bestWord: null,
  };
  drawTiles(state);
  return state;
}

/** Refill the rack from the bag up to RACK_SIZE tiles. */
export function drawTiles(state) {
  while (state.rack.length < RACK_SIZE && state.bag.length > 0) {
    state.rack.push(state.bag.pop());
  }
}

/** The word the player is building, link letter first when one is set. */
export function currentWord(state) {
  const picked = state.current.map((i) => state.rack[i]).join('');
  return (state.linkLetter ?? '') + picked;
}

/** Can the rack (plus the free link letter) spell `word` from the picked tiles? */
export function wordFromRack(state, word) {
  const rest = state.linkLetter ? word.slice(1) : word;
  const counts = {};
  for (const i of state.current) {
    const letter = state.rack[i];
    counts[letter] = (counts[letter] ?? 0) + 1;
  }
  for (const letter of rest) {
    if (!counts[letter]) return false;
    counts[letter] -= 1;
  }
  return true;
}

/** Points for a word: letter values + length bonus + a bonus that grows with the chain. */
export function scoreWord(word, chainLength) {
  let letters = 0;
  for (const letter of word) letters += LETTER_VALUES[letter] ?? 1;
  const lengthBonus = Math.max(0, word.length - 3) * 5;
  const chainBonus = chainLength * 2;
  return { letters, lengthBonus, chainBonus, total: letters + lengthBonus + chainBonus };
}

function strike(state, reason) {
  state.strikes += 1;
  state.message = reason;
  state.messageKind = 'bad';
  if (state.strikes >= MAX_STRIKES) endGame(state, false, 'Three strikes — the chain is broken.');
  return false;
}

/** Try to play the word in progress. Returns true when the word was accepted. */
export function playWord(state) {
  const word = currentWord(state);
  if (word.length < 3) {
    state.message = 'Too short — words need at least 3 letters.';
    state.messageKind = 'bad';
    return false;
  }
  if (state.linkLetter && !word.startsWith(state.linkLetter)) {
    return strike(state, `Must start with the link letter ${state.linkLetter}.`);
  }
  if (!wordFromRack(state, word)) {
    return strike(state, 'Those tiles are not all in your rack.');
  }
  if (!isWord(word)) {
    return strike(state, `"${word}" is not in the Wordlink dictionary — try another.`);
  }
  if (state.chain.some((entry) => entry.word === word)) {
    return strike(state, `"${word}" is already in the chain — each word can be used once.`);
  }
  const points = scoreWord(word, state.chain.length);
  state.score += points.total;
  state.chain.push({ word, points: points.total, link: state.linkLetter });
  state.wordsPlayed += 1;
  if (!state.bestWord || points.total > state.bestWord.points) {
    state.bestWord = { word, points: points.total };
  }
  state.linkLetter = word[word.length - 1];
  // Dead end: no word in the dictionary starts with this letter (only X), so the
  // chain breaks and the next word can start with any letter. Ending a word in X
  // is an escape hatch out of a bad link, not a trap.
  let deadEnd = false;
  if (![...WORDS].some((w) => w.startsWith(state.linkLetter.toLowerCase()))) {
    state.linkLetter = null;
    deadEnd = true;
  }
  // Remove the used tiles, keep the rest, and draw replacements.
  const used = new Set(state.current);
  state.rack = state.rack.filter((_, i) => !used.has(i));
  state.current = [];
  drawTiles(state);
  state.message = `+${points.total} for "${word}" — letters ${points.letters}, length +${points.lengthBonus}, chain +${points.chainBonus}.` +
    (deadEnd ? ' Dead end! No word starts with X — the chain breaks, next word any letter.' : ` Next word starts with ${state.linkLetter}!`);
  state.messageKind = 'good';
  if (state.wordsPlayed >= MAX_WORDS) endGame(state, state.score >= TARGET_SCORE, state.score >= TARGET_SCORE
    ? `12 words played — ${state.score} points clears the target!`
    : `12 words played — ${state.score} points, short of ${TARGET_SCORE}.`);
  return true;
}

/** Skip this rack for a points cost; the link letter stays the same. */
export function passWord(state) {
  if (state.phase !== 'play') return;
  state.score = Math.max(0, state.score - PASS_COST);
  state.bag.push(...state.rack);
  shuffle(state.bag, state.rng);
  state.rack = [];
  state.current = [];
  drawTiles(state);
  state.message = `Passed — new rack drawn (−${PASS_COST} points). The link letter is still ${state.linkLetter ?? 'free'}.`;
  state.messageKind = '';
}

export function endGame(state, won, reason) {
  state.phase = 'over';
  state.won = won;
  state.overReason = reason;
}

export function tick(state) {
  if (state.phase !== 'play') return;
  state.timeLeft -= 1;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    endGame(state, state.score >= TARGET_SCORE, state.score >= TARGET_SCORE
      ? `Time! ${state.score} points clears the target.`
      : `Time! ${state.score} points, short of ${TARGET_SCORE}.`);
  }
}

/** Best dictionary word the current rack (plus link letter) can spell, for the autopilot. */
export function bestPlayableWord(state, words) {
  const counts = {};
  for (const letter of state.rack) counts[letter] = (counts[letter] ?? 0) + 1;
  let best = null;
  for (const word of words) {
    if (word.length < 3 || word.length > 8) continue;
    // Dictionary words are lowercase; the rack and link letter are uppercase.
    const upper = word.toUpperCase();
    if (state.linkLetter && !upper.startsWith(state.linkLetter)) continue;
    const need = {};
    const rest = state.linkLetter ? upper.slice(1) : upper;
    let ok = true;
    for (const letter of rest) {
      need[letter] = (need[letter] ?? 0) + 1;
      if (need[letter] > (counts[letter] ?? 0)) { ok = false; break; }
    }
    if (!ok) continue;
    // No repeats: a word already in the chain cannot be played again.
    if (state.chain.some((entry) => entry.word === upper)) continue;
    if (!best || word.length > best.length) best = word;
  }
  return best;
}
