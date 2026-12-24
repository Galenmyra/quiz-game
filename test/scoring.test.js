import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateScore } from '../src/scoring.js';

test('räknar antal rätta svar', () => {
  assert.equal(calculateScore([1, 2, 3], [1, 0, 3]), 2);
});

test('inga svar ger noll poäng', () => {
  assert.equal(calculateScore([], [1, 2]), 0);
});