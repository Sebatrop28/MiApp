import { pickRandom, randomIdPivot } from '@/utils/recommendations';

const people = ['a', 'b', 'c', 'd', 'e'].map((uid) => ({ uid }));

describe('pickRandom', () => {
  it('salta los excluidos, no repite y respeta el límite', () => {
    const picked = pickRandom([...people, { uid: 'b' }], ['a', 'c'], 2);
    expect(picked).toHaveLength(2);
    expect(new Set(picked.map((p) => p.uid)).size).toBe(2);
    picked.forEach((p) => expect(['b', 'd', 'e']).toContain(p.uid));
  });

  it('devuelve menos si no hay suficientes', () => {
    expect(pickRandom(people, ['a', 'b', 'c', 'd'], 3)).toEqual([{ uid: 'e' }]);
  });

  it('mezcla el orden según el azar', () => {
    expect(pickRandom(people, [], 5, () => 0).map((p) => p.uid)).toEqual(['b', 'c', 'd', 'e', 'a']);
  });
});

it('randomIdPivot genera ids de 28 caracteres alfanuméricos', () => {
  expect(randomIdPivot()).toMatch(/^[A-Za-z0-9]{28}$/);
});
