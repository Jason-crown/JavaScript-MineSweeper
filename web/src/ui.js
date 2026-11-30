// Drawing and input. All game rules live in board.js.
import {
  normalizeOptions, createGame, reveal, chord, toggleFlag,
  index, mineIndexes, wrongFlags,
} from './board.js';

const $ = (selector) => document.querySelector(selector);
const setupForm = $('#setup');
const gameSection = $('#game');
const boardEl = $('#board');
const bombsLeftEl = $('#bombs-left');
const flagCounterEl = $('#flag-counter');
const flagModeBtn = $('#flag-mode');
const resultEl = $('#result');
const resultTitle = $('#result-title');

const sounds = {
  explode: new Audio('sounds/explSound.mp3'),
  win: new Audio('sounds/Win.mp3'),
  lose: new Audio('sounds/Lose.mp3'),
};
function play(name) {
  const sound = sounds[name].cloneNode();
  sound.play().catch(() => {}); // Autoplay can be blocked; the game works without sound.
}

let game = null;
let tiles = [];
let flagMode = false;
let loading = false;
let timers = [];

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function tileSize(rows, cols) {
  const gap = 1;
  const fitWidth = Math.floor((window.innerWidth - 40) / cols) - gap;
  const fitHeight = Math.floor((window.innerHeight - 260) / rows) - gap;
  return Math.max(14, Math.min(30, fitWidth, fitHeight));
}

function startGame(options, timed) {
  clearTimers();
  game = createGame(options);
  setFlagMode(false);
  resultEl.hidden = true;
  setupForm.hidden = true;
  gameSection.hidden = false;

  boardEl.style.setProperty('--tile', `${tileSize(game.rows, game.cols)}px`);
  boardEl.style.gridTemplateColumns = `repeat(${game.cols}, var(--tile))`;
  boardEl.replaceChildren();
  tiles = [];

  for (let r = 0; r < game.rows; r++) {
    for (let c = 0; c < game.cols; c++) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile';
      tile.dataset.row = r;
      tile.dataset.col = c;
      tile.setAttribute('aria-label', `Row ${r + 1}, column ${c + 1}, hidden`);
      tile.addEventListener('animationend', () => tile.classList.remove('spawn', 'exploded'));
      tiles.push(tile);
    }
  }

  if (timed) {
    // Add tiles in batches so the whole board appears in about a second.
    loading = true;
    const perFrame = Math.max(1, Math.ceil(tiles.length / 60));
    let next = 0;
    const addBatch = () => {
      const batch = tiles.slice(next, next + perFrame);
      batch.forEach((t) => t.classList.add('spawn'));
      boardEl.append(...batch);
      next += perFrame;
      if (next < tiles.length) requestAnimationFrame(addBatch);
      else loading = false;
    };
    requestAnimationFrame(addBatch);
  } else {
    loading = false;
    boardEl.append(...tiles);
  }
  updateHud();
}

function updateHud() {
  bombsLeftEl.textContent = `${game.mines} bombs`;
  flagCounterEl.textContent = `${game.mines - game.flagCount} / ${game.mines} flags`;
}

function setFlagMode(on) {
  flagMode = on;
  flagModeBtn.setAttribute('aria-pressed', String(on));
  flagModeBtn.textContent = `⚑ Flag mode: ${on ? 'on' : 'off'}`;
}

function drawTile(i) {
  const tile = tiles[i];
  const label = `Row ${+tile.dataset.row + 1}, column ${+tile.dataset.col + 1}`;
  if (game.revealed[i]) {
    tile.classList.add('open');
    if (game.isMine[i]) {
      // Mines are solid dark squares, like the board on my website.
      tile.textContent = '';
      tile.classList.remove('flagged');
      tile.classList.add('mine');
      tile.classList.toggle('hit', i === game.explodedAt);
      tile.setAttribute('aria-label', `${label}, bomb`);
    } else {
      const n = game.counts[i];
      tile.textContent = n || '';
      tile.dataset.n = n;
      tile.setAttribute('aria-label', `${label}, ${n} bombs nearby`);
    }
  } else {
    tile.textContent = game.flagged[i] ? '⚑' : '';
    tile.classList.toggle('flagged', !!game.flagged[i]);
    tile.setAttribute('aria-label', `${label}, ${game.flagged[i] ? 'flagged' : 'hidden'}`);
  }
}

function afterMove(changed) {
  changed.forEach(drawTile);
  if (game.status === 'won') finishWin();
  else if (game.status === 'lost') finishLoss();
}

function finishWin() {
  play('win');
  showResult('You win!');
}

function finishLoss() {
  // Blow up the hit mine first, then the rest one at a time.
  const hit = game.explodedAt;
  const others = mineIndexes(game).filter((i) => i !== hit);
  const order = [hit, ...others];
  const step = Math.min(250, 2500 / order.length);
  let remaining = game.mines;

  wrongFlags(game).forEach((i) => tiles[i].classList.add('wrong'));
  order.forEach((i, k) => {
    timers.push(setTimeout(() => {
      game.revealed[i] = 1;
      drawTile(i);
      tiles[i].classList.add('exploded');
      if (k < 30) play('explode'); // Don't stack hundreds of sounds on big boards.
      remaining--;
      bombsLeftEl.textContent = `${remaining} bombs`;
    }, k * step));
  });
  timers.push(setTimeout(() => {
    play('lose');
    showResult('You lose');
  }, order.length * step + 400));
}

function showResult(text) {
  resultTitle.textContent = text;
  resultEl.hidden = false;
  $('#play-again').focus();
}

function tileFrom(evt) {
  const tile = evt.target.closest('.tile');
  if (!tile || !game || loading) return null;
  return { row: +tile.dataset.row, col: +tile.dataset.col };
}

function handleFlag(row, col) {
  if (toggleFlag(game, row, col)) {
    drawTile(index(game, row, col));
    updateHud();
  }
}

boardEl.addEventListener('click', (evt) => {
  const pos = tileFrom(evt);
  if (!pos) return;
  const i = index(game, pos.row, pos.col);
  if (game.revealed[i]) {
    afterMove(chord(game, pos.row, pos.col));
  } else if (flagMode) {
    handleFlag(pos.row, pos.col);
  } else {
    afterMove(reveal(game, pos.row, pos.col));
  }
});

boardEl.addEventListener('contextmenu', (evt) => {
  const pos = tileFrom(evt);
  if (!pos) return;
  evt.preventDefault();
  handleFlag(pos.row, pos.col);
});

// Added once at load, so replaying never stacks duplicate listeners.
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Shift' && !evt.repeat && !gameSection.hidden) setFlagMode(!flagMode);
});
flagModeBtn.addEventListener('click', () => setFlagMode(!flagMode));

setupForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const data = new FormData(setupForm);
  const options = normalizeOptions({
    rows: data.get('rows'),
    cols: data.get('cols'),
    mines: data.get('mines'),
  });
  // Show the corrected values if the input was clamped.
  setupForm.elements.rows.value = options.rows;
  setupForm.elements.cols.value = options.cols;
  setupForm.elements.mines.value = options.mines;
  startGame(options, data.get('load') === 'timed');
});

function backToSetup() {
  clearTimers();
  game = null;
  resultEl.hidden = true;
  gameSection.hidden = true;
  setupForm.hidden = false;
}
$('#new-game').addEventListener('click', backToSetup);
$('#play-again').addEventListener('click', backToSetup);

// Keep the bomb field's max in sync with the board size.
setupForm.addEventListener('input', () => {
  const { rows, cols } = normalizeOptions({ rows: setupForm.elements.rows.value, cols: setupForm.elements.cols.value, mines: 0 });
  setupForm.elements.mines.max = rows * cols;
});
