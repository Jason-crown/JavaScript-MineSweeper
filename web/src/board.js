// Game rules for Minesweeper. No DOM code lives here, so it can be unit tested in Node.

export const LIMITS = { minSize: 1, maxSize: 60 };

/** Turn raw user input into a valid { rows, cols, mines } setup. */
export function normalizeOptions({ rows, cols, mines }) {
  const toInt = (value, fallback) => {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) ? n : fallback;
  };
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  const r = clamp(toInt(rows, 9), LIMITS.minSize, LIMITS.maxSize);
  const c = clamp(toInt(cols, 9), LIMITS.minSize, LIMITS.maxSize);
  const m = clamp(toInt(mines, 10), 0, r * c);
  return { rows: r, cols: c, mines: m };
}

/**
 * Create a new game. Mines are placed on the first reveal, so the first click
 * is always safe and, when there is room, always opens an empty area.
 */
export function createGame(options, rng = Math.random) {
  const { rows, cols, mines } = normalizeOptions(options);
  const size = rows * cols;
  return {
    rows,
    cols,
    mines,
    rng,
    status: 'ready', // 'ready' | 'playing' | 'won' | 'lost'
    isMine: new Uint8Array(size),
    counts: new Uint8Array(size),
    revealed: new Uint8Array(size),
    flagged: new Uint8Array(size),
    revealedCount: 0,
    flagCount: 0,
    explodedAt: -1,
  };
}

export const index = (game, row, col) => row * game.cols + col;
export const position = (game, i) => [Math.floor(i / game.cols), i % game.cols];

/** Indexes of the up-to-8 tiles touching (row, col). */
export function neighbours(game, row, col) {
  const result = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const r = row + dr;
      const c = col + dc;
      if (r >= 0 && r < game.rows && c >= 0 && c < game.cols) {
        result.push(index(game, r, c));
      }
    }
  }
  return result;
}

/**
 * Place mines anywhere except the first-clicked tile. If enough tiles are left,
 * its neighbours are kept clear too so the first click opens an area.
 */
export function placeMines(game, row, col) {
  const size = game.rows * game.cols;
  const first = index(game, row, col);
  const safeZone = new Set([first, ...neighbours(game, row, col)]);
  if (size - safeZone.size < game.mines) {
    safeZone.clear();
    if (game.mines < size) safeZone.add(first);
  }

  const candidates = [];
  for (let i = 0; i < size; i++) {
    if (!safeZone.has(i)) candidates.push(i);
  }
  // Partial Fisher-Yates shuffle: exactly `mines` picks, no retry loop.
  for (let k = 0; k < game.mines; k++) {
    const j = k + Math.floor(game.rng() * (candidates.length - k));
    [candidates[k], candidates[j]] = [candidates[j], candidates[k]];
    game.isMine[candidates[k]] = 1;
  }
  computeCounts(game);
}

/** Set mines directly (used by tests and for replaying a known layout). */
export function setMines(game, mineIndexes) {
  game.isMine.fill(0);
  for (const i of mineIndexes) game.isMine[i] = 1;
  game.mines = mineIndexes.length;
  computeCounts(game);
  game.status = 'playing';
}

function computeCounts(game) {
  for (let i = 0; i < game.isMine.length; i++) {
    const [r, c] = position(game, i);
    let n = 0;
    for (const j of neighbours(game, r, c)) n += game.isMine[j];
    game.counts[i] = n;
  }
}

/**
 * Reveal a tile. Empty tiles flood-fill outward. Returns the indexes that were
 * newly revealed, in order.
 */
export function reveal(game, row, col) {
  if (game.status === 'won' || game.status === 'lost') return [];
  const start = index(game, row, col);
  if (game.revealed[start] || game.flagged[start]) return [];
  if (game.status === 'ready') {
    placeMines(game, row, col);
    game.status = 'playing';
  }

  if (game.isMine[start]) {
    game.revealed[start] = 1;
    game.explodedAt = start;
    game.status = 'lost';
    return [start];
  }

  // Iterative flood fill: no recursion depth limit on big boards.
  const opened = [];
  const stack = [start];
  while (stack.length) {
    const i = stack.pop();
    if (game.revealed[i] || game.flagged[i]) continue;
    game.revealed[i] = 1;
    game.revealedCount++;
    opened.push(i);
    if (game.counts[i] === 0) {
      const [r, c] = position(game, i);
      for (const j of neighbours(game, r, c)) {
        if (!game.revealed[j] && !game.flagged[j]) stack.push(j);
      }
    }
  }
  checkWin(game);
  return opened;
}

/**
 * Chord: clicking a revealed number whose flag count matches reveals every
 * other neighbour. A wrong flag means a mine gets revealed and the game is lost.
 */
export function chord(game, row, col) {
  if (game.status !== 'playing') return [];
  const i = index(game, row, col);
  if (!game.revealed[i] || game.counts[i] === 0) return [];

  const around = neighbours(game, row, col);
  const flags = around.filter((j) => game.flagged[j]).length;
  if (flags !== game.counts[i]) return [];

  const opened = [];
  for (const j of around) {
    if (game.status !== 'playing') break;
    const [r, c] = position(game, j);
    opened.push(...reveal(game, r, c));
  }
  return opened;
}

/** Toggle a flag on a hidden tile. Returns true if the tile changed. */
export function toggleFlag(game, row, col) {
  if (game.status === 'won' || game.status === 'lost') return false;
  const i = index(game, row, col);
  if (game.revealed[i]) return false;
  game.flagged[i] ^= 1;
  game.flagCount += game.flagged[i] ? 1 : -1;
  return true;
}

function checkWin(game) {
  if (game.status === 'playing' && game.revealedCount === game.rows * game.cols - game.mines) {
    game.status = 'won';
  }
}

/** Mine indexes, for the end-of-game explosion sequence. */
export function mineIndexes(game) {
  const result = [];
  for (let i = 0; i < game.isMine.length; i++) if (game.isMine[i]) result.push(i);
  return result;
}

/** Flags that were not on a mine. */
export function wrongFlags(game) {
  const result = [];
  for (let i = 0; i < game.flagged.length; i++) {
    if (game.flagged[i] && !game.isMine[i]) result.push(i);
  }
  return result;
}
