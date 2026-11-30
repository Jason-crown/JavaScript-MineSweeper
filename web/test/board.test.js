import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeOptions, createGame, setMines, reveal, chord, toggleFlag,
  neighbours, index, mineIndexes, wrongFlags,
} from '../src/board.js';

// Deterministic RNG so mine placement is repeatable.
function seeded(seed = 1) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);
}

test('normalizeOptions rejects bad input instead of hanging', () => {
  assert.deepEqual(normalizeOptions({ rows: 'abc', cols: -3, mines: -5 }), { rows: 9, cols: 1, mines: 0 });
  assert.deepEqual(normalizeOptions({ rows: 2, cols: 2, mines: 99 }), { rows: 2, cols: 2, mines: 4 });
  assert.deepEqual(normalizeOptions({ rows: '4.7', cols: '3', mines: '2.9' }), { rows: 4, cols: 3, mines: 2 });
});

test('neighbours respects every edge and corner', () => {
  const g = createGame({ rows: 3, cols: 3, mines: 0 });
  assert.equal(neighbours(g, 0, 0).length, 3);
  assert.equal(neighbours(g, 0, 1).length, 5);
  assert.equal(neighbours(g, 1, 1).length, 8);
  assert.equal(neighbours(g, 2, 2).length, 3);
  const row = createGame({ rows: 1, cols: 5, mines: 0 });
  assert.equal(neighbours(row, 0, 0).length, 1);
  assert.equal(neighbours(row, 0, 4).length, 1);
  assert.equal(neighbours(row, 0, 2).length, 2);
  assert.equal(neighbours(createGame({ rows: 1, cols: 1, mines: 0 }), 0, 0).length, 0);
});

test('one-row board counts only real mines (old "S4" bug)', () => {
  const g = createGame({ rows: 1, cols: 4, mines: 1 });
  setMines(g, [0]);
  // Right end has no adjacent mine, so it must read 0, not 1.
  assert.equal(g.counts[3], 0);
  assert.equal(g.counts[1], 1);
});

test('first click is always safe and opens an area when there is room', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const g = createGame({ rows: 9, cols: 9, mines: 10 }, seeded(seed));
    const opened = reveal(g, 4, 4);
    assert.notEqual(g.status, 'lost');
    assert.equal(g.counts[index(g, 4, 4)], 0);
    assert.ok(opened.length >= 9);
    assert.equal(mineIndexes(g).length, 10);
  }
});

test('first click is safe even on a crowded board', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const g = createGame({ rows: 3, cols: 3, mines: 8 }, seeded(seed));
    reveal(g, 0, 0);
    assert.equal(g.status, 'won');
  }
});

test('flood fill reveals the whole empty region and stops at numbers', () => {
  const g = createGame({ rows: 3, cols: 5, mines: 1 });
  setMines(g, [index(g, 0, 4)]);
  const opened = reveal(g, 2, 0);
  assert.equal(opened.length, 14);
  assert.equal(g.status, 'won');
});

test('flood fill handles a large empty board without stack overflow', () => {
  const g = createGame({ rows: 60, cols: 60, mines: 1 });
  setMines(g, [0]);
  reveal(g, 59, 59);
  assert.equal(g.status, 'won');
});

test('revealing a mine loses; flagged tiles cannot be revealed', () => {
  const g = createGame({ rows: 2, cols: 2, mines: 1 });
  setMines(g, [0]);
  toggleFlag(g, 0, 0);
  assert.deepEqual(reveal(g, 0, 0), []);
  toggleFlag(g, 0, 0);
  reveal(g, 0, 0);
  assert.equal(g.status, 'lost');
  assert.equal(g.explodedAt, 0);
});

test('flags update the counter and cannot go on revealed tiles', () => {
  const g = createGame({ rows: 2, cols: 2, mines: 1 });
  setMines(g, [0]);
  reveal(g, 1, 1);
  assert.equal(toggleFlag(g, 1, 1), false);
  toggleFlag(g, 0, 0);
  assert.equal(g.flagCount, 1);
  toggleFlag(g, 0, 0);
  assert.equal(g.flagCount, 0);
});

test('chord reveals neighbours when flags match the number', () => {
  const g = createGame({ rows: 3, cols: 3, mines: 1 });
  setMines(g, [index(g, 0, 0)]);
  reveal(g, 1, 1);
  assert.equal(chord(g, 1, 1).length, 0); // no flags yet: nothing happens
  toggleFlag(g, 0, 0);
  chord(g, 1, 1);
  assert.equal(g.status, 'won');
});

test('chord with a wrong flag hits the real mine', () => {
  const g = createGame({ rows: 3, cols: 3, mines: 1 });
  setMines(g, [index(g, 0, 0)]);
  reveal(g, 1, 1);
  toggleFlag(g, 0, 1);
  chord(g, 1, 1);
  assert.equal(g.status, 'lost');
  assert.deepEqual(wrongFlags(g), [index(g, 0, 1)]);
});

test('zero mines wins on the first click', () => {
  const g = createGame({ rows: 4, cols: 4, mines: 0 });
  reveal(g, 2, 2);
  assert.equal(g.status, 'won');
});
