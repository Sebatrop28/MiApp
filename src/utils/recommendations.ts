/** Elige `count` elementos al azar sin repetir, saltando los uids de `exclude`. */
export function pickRandom<T extends { uid: string }>(
  candidates: readonly T[],
  exclude: readonly string[],
  count: number,
  random: () => number = Math.random,
): T[] {
  const skip = new Set(exclude);
  const unique = new Map<string, T>();
  candidates.forEach((candidate) => {
    if (!skip.has(candidate.uid)) unique.set(candidate.uid, candidate);
  });
  const pool = [...unique.values()];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

const ID_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/** Un id con el formato de los uid de Firebase Auth, para empezar a leer perfiles desde un punto al azar. */
export function randomIdPivot(random: () => number = Math.random): string {
  return Array.from({ length: 28 }, () => ID_CHARS[Math.floor(random() * ID_CHARS.length)]).join('');
}
