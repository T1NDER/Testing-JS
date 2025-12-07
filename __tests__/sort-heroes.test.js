import { sortHeroes } from '../src/matchers.js';

const input = [
  { name: 'мечник', health: 10 },
  { name: 'маг', health: 100 },
  { name: 'лучник', health: 80 },
];

const expected = [
  { name: 'маг', health: 100 },
  { name: 'лучник', health: 80 },
  { name: 'мечник', health: 10 },
];

test('sorts heroes by health in descending order', () => {
  const result = sortHeroes(input);
  expect(result).toEqual(expected);
});

test('does not mutate original array', () => {
  const original = [...input];
  sortHeroes(input);
  expect(input).toEqual(original);
});

