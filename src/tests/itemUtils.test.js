import { describe, it, expect } from 'vitest';
import { normalizeItems, filterItems } from '../utils/itemUtils.js';
import brokenItems from '../../dataset/broken_items.json';

describe('normalizeItems', () => {
  it('обрабатывает отсутствующие поля', () => {
    const result = normalizeItems(brokenItems);

    expect(result[0].description).toBe('');
    expect(result[1].category).toBe('Без категории');
    expect(result[2].status).toBe('active');
    expect(result[3].title).toBe('Без названия');
  });

  it('возвращает пустой массив для некорректных данных', () => {
    expect(normalizeItems(null)).toEqual([]);
    expect(normalizeItems('invalid')).toEqual([]);
  });
});

describe('filterItems', () => {
  const items = normalizeItems(brokenItems);

  it('ищет без учёта регистра', () => {
    const result = filterItems(items, 'ЗАДАЧА');

    expect(result.length).toBe(4);
  });

  it('фильтрует по статусу', () => {
    const result = filterItems(items, '', 'completed');

    expect(result.length).toBe(0);
  });
});