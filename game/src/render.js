// Wordlink rendering: turns the plain state from chain.js into DOM tiles and HUD.
import { MAX_WORDS, TARGET_SCORE } from './chain.js';
import { LETTER_VALUES } from './words.js';

const $ = (id) => document.getElementById(id);

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function tileButton(letter, extraClass, onClick, disabled) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `tile ${extraClass ?? ''}`;
  btn.disabled = !!disabled;
  const letterSpan = document.createElement('span');
  letterSpan.className = 'letter';
  letterSpan.textContent = letter;
  const pointsSpan = document.createElement('span');
  pointsSpan.className = 'points';
  pointsSpan.textContent = LETTER_VALUES[letter] ?? 1;
  btn.append(letterSpan, pointsSpan);
  if (onClick) btn.addEventListener('click', onClick);
  return btn;
}

export function renderAll(state, handlers) {
  renderHud(state);
  renderLink(state);
  renderTray(state, handlers);
  renderRack(state, handlers);
  renderChain(state);
  renderFeedback(state);
  renderOverlays(state);
}

export function renderHud(state) {
  $('score').textContent = state.score;
  $('wordsPlayed').textContent = `${state.wordsPlayed}/${MAX_WORDS}`;
  $('chainLen').textContent = `×${state.chain.length}`;
  const timeEl = $('timeLeft');
  timeEl.textContent = formatTime(state.timeLeft);
  timeEl.classList.toggle('low', state.timeLeft <= 30 && state.phase === 'play');
  $('strikes').textContent = '●'.repeat(state.strikes) + '○'.repeat(3 - state.strikes);
}

export function renderLink(state) {
  const linkEl = $('linkLetter');
  const hintEl = $('linkHint');
  if (state.linkLetter) {
    linkEl.textContent = state.linkLetter;
    hintEl.textContent = `Chain ×${state.chain.length} — the next word starts with ${state.linkLetter}.`;
  } else {
    linkEl.textContent = '–';
    hintEl.textContent = 'First word: any letter. After that, chain on!';
  }
}

export function renderTray(state, handlers) {
  const tray = $('tray');
  tray.replaceChildren();
  if (state.linkLetter) {
    tray.append(tileButton(state.linkLetter, 'tray-tile link-tile', null, true));
  }
  const picked = state.current;
  if (picked.length === 0 && !state.linkLetter) {
    const ph = document.createElement('span');
    ph.className = 'placeholder';
    ph.textContent = 'Your word appears here — click tiles below or type.';
    tray.append(ph);
  }
  for (const rackIndex of picked) {
    tray.append(tileButton(state.rack[rackIndex], 'tray-tile', () => handlers.unpick(rackIndex)));
  }
}

export function renderRack(state, handlers) {
  const rack = $('rack');
  rack.replaceChildren();
  const used = new Set(state.current);
  state.rack.forEach((letter, index) => {
    const btn = tileButton(letter, used.has(index) ? 'used' : '', () => handlers.pick(index), state.phase !== 'play' || used.has(index));
    rack.append(btn);
  });
}

export function renderChain(state) {
  const list = $('chainList');
  list.replaceChildren();
  $('emptyChain').style.display = state.chain.length === 0 ? '' : 'none';
  for (const entry of state.chain) {
    const li = document.createElement('li');
    if (entry.link) {
      const arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = `${entry.link} → `;
      li.append(arrow);
    }
    li.append(document.createTextNode(entry.word.toUpperCase()));
    const pts = document.createElement('span');
    pts.className = 'pts';
    pts.textContent = ` +${entry.points}`;
    li.append(pts);
    list.append(li);
  }
}

export function renderFeedback(state) {
  const el = $('feedback');
  el.textContent = state.message;
  el.className = `feedback ${state.messageKind}`;
}

export function renderOverlays(state) {
  $('titleOverlay').classList.toggle('hidden', state.phase !== 'title');
  const over = $('overOverlay');
  over.classList.toggle('hidden', state.phase !== 'over');
  if (state.phase === 'over') {
    $('overEmoji').textContent = state.won ? '🏆' : '💔';
    $('overTitle').textContent = state.won ? 'You win!' : 'Game over';
    $('overLine').textContent = state.overReason;
    $('finalStats').innerHTML =
      `<div>Final score: <b>${state.score}</b> / target ${TARGET_SCORE}</div>` +
      `<div>Words chained: <b>${state.chain.length}</b> · Best word: <b>${state.bestWord ? `${state.bestWord.word.toUpperCase()} (+${state.bestWord.points})` : '—'}</b></div>` +
      `<div>Strikes: <b>${state.strikes} / 3</b> · Time left: <b>${formatTime(state.timeLeft)}</b></div>`;
  }
  $('submitBtn').disabled = state.phase !== 'play';
  $('clearBtn').disabled = state.phase !== 'play';
  $('shuffleBtn').disabled = state.phase !== 'play';
  $('passBtn').disabled = state.phase !== 'play';
}
