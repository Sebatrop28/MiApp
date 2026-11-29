export type AdSlot<T> = { type: 'item'; item: T } | { type: 'ad'; key: string };

/** Intercala un hueco de anuncio después de cada `every` elementos (nunca al final de la lista). */
export function withAdSlots<T>(items: readonly T[], every: number, enabled = true): AdSlot<T>[] {
  const slots: AdSlot<T>[] = [];
  items.forEach((item, index) => {
    slots.push({ type: 'item', item });
    const position = index + 1;
    if (enabled && every > 0 && position % every === 0 && position < items.length) {
      slots.push({ type: 'ad', key: `ad-${position / every}` });
    }
  });
  return slots;
}
