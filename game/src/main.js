// Wordlink bootstrap: wires the state in chain.js to the DOM in render.js,
// handles clicks and keyboard, runs the clock, and stages ?shot= scenes.
import { drawTiles, newGame, passWord, playWord, shuffle, tick } from './chain.js';
import { renderAll } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? 1) || 1;
const shot = params.get('shot');
const state = newGame(seed);

const handlers = {
  pick(index) {
    if (state.phase !== 'play' || state.current.includes(index)) return;
    state.current.push(index);
    renderAll(state, handlers);
  },
  unpick(index) {
    state.current = state.current.filter((i) => i !== index);
    renderAll(state, handlers);
  },
};

function clearCurrent() {
  state.current = [];
  state.message = 'Cleared — build a new word from your rack.';
  state.messageKind = '';
  renderAll(state, handlers);
}

function shuffleRack() {
  const picked = new Set(state.current);
  const free = state.rack.filter((_, i) => !picked.has(i));
  shuffle(free, state.rng);
  let j = 0;
  state.rack = state.rack.map((letter, i) => (picked.has(i) ? letter : free[j++]));
  state.message = 'Rack shuffled — same letters, new order.';
  state.messageKind = '';
  renderAll(state, handlers);
}

document.getElementById('submitBtn').addEventListener('click', () => {
  if (state.phase !== 'play') return;
  playWord(state);
  renderAll(state, handlers);
});
document.getElementById('clearBtn').addEventListener('click', clearCurrent);
document.getElementById('shuffleBtn').addEventListener('click', shuffleRack);
document.getElementById('passBtn').addEventListener('click', () => {
  passWord(state);
  renderAll(state, handlers);
});
document.getElementById('startBtn').addEventListener('click', () => {
  state.phase = 'play';
  state.message = 'First word: any letter. After that, chain on the last letter!';
  state.messageKind = '';
  renderAll(state, handlers);
});
document.getElementById('againBtn').addEventListener('click', () => location.reload());

document.addEventListener('keydown', (event) => {
  if (state.phase !== 'play') return;
  if (event.key === 'Enter') {
    playWord(state);
    renderAll(state, handlers);
  } else if (event.key === 'Escape') {
    clearCurrent();
  } else if (event.key === 'Backspace') {
    state.current = state.current.slice(0, -1);
    renderAll(state, handlers);
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    const letter = event.key.toUpperCase();
    const index = state.rack.findIndex((tile, i) => tile === letter && !state.current.includes(i));
    if (index !== -1) handlers.pick(index);
  }
});

// One tick a second while a game is in progress.
setInterval(() => {
  if (state.phase === 'play' && !shot) {
    tick(state);
    renderAll(state, handlers);
  }
}, 1000);

// Screenshot scenes (?shot=start|play|end) stage a fixed game instead of the title screen.
if (shot) {
  stageShot(shot, state);
  // Keep the clock still so every screenshot of a scene matches.
  if (shot === 'play') state.timeLeft = 105;
  if (shot === 'end') state.timeLeft = 0;
  renderAll(state, handlers);
} else {
  renderAll(state, handlers);
}
