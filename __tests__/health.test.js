import { getHealthStatus } from '../src/health.js';

test('should return "healthy" when health > 50', () => {
  expect(getHealthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
});

test('should return "wounded" when 15 <= health <= 50', () => {
  expect(getHealthStatus({ name: 'Воин', health: 50 })).toBe('wounded');
  expect(getHealthStatus({ name: 'Лучник', health: 30 })).toBe('wounded');
  expect(getHealthStatus({ name: 'Целитель', health: 15 })).toBe('wounded');
});

test('should return "critical" when health < 15', () => {
  expect(getHealthStatus({ name: 'Разведчик', health: 14 })).toBe('critical');
  expect(getHealthStatus({ name: 'Маг', health: 0 })).toBe('critical');
  expect(getHealthStatus({ name: 'Паладин', health: -10 })).toBe('critical');
});