import { describe, expect, it } from 'vitest';
import { ARCHIVE_SEED_ITEMS } from './data';
import { filterArchiveItems, getAvailableYears } from './types';

describe('archive filtering', () => {
  it('retorna todos los registros cuando los filtros están en "all"', () => {
    const result = filterArchiveItems(ARCHIVE_SEED_ITEMS, {
      city: 'all',
      year: 'all',
      category: 'all',
    });
    expect(result).toHaveLength(ARCHIVE_SEED_ITEMS.length);
  });

  it('filtra correctamente por ciudad y año combinados', () => {
    const result = filterArchiveItems(ARCHIVE_SEED_ITEMS, {
      city: 'Concepción',
      year: 2009,
    });
    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('arch-2009-ccp-01');
  });

  it('obtiene los años disponibles ordenados de más reciente a más antiguo', () => {
    const years = getAvailableYears(ARCHIVE_SEED_ITEMS);
    expect(years).toEqual([2026, 2024, 2009]);
  });
});
