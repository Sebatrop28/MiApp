import { withAdSlots } from '@/utils/ads';

describe('withAdSlots', () => {
  it('inserta un anuncio después de cada bloque completo', () => {
    const slots = withAdSlots([1, 2, 3, 4, 5], 2);
    expect(slots.map((s) => (s.type === 'ad' ? 'ad' : s.item))).toEqual([1, 2, 'ad', 3, 4, 'ad', 5]);
  });

  it('no deja un anuncio al final de la lista', () => {
    const slots = withAdSlots([1, 2, 3, 4], 2);
    expect(slots.map((s) => (s.type === 'ad' ? 'ad' : s.item))).toEqual([1, 2, 'ad', 3, 4]);
  });

  it('usa claves únicas para cada anuncio', () => {
    const keys = withAdSlots([1, 2, 3, 4, 5, 6, 7], 2).flatMap((s) => (s.type === 'ad' ? [s.key] : []));
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toHaveLength(3);
  });

  it('no añade anuncios si están desactivados o la lista es corta', () => {
    expect(withAdSlots([1, 2, 3, 4], 2, false).every((s) => s.type === 'item')).toBe(true);
    expect(withAdSlots([1], 2).every((s) => s.type === 'item')).toBe(true);
  });
});
