type VectorItem = { id: string; text: string };

const items: VectorItem[] = [];

export function upsertItem(id: string, text: string) {
  const idx = items.findIndex((i) => i.id === id);
  if (idx >= 0) items[idx] = { id, text }; else items.push({ id, text });
}

export function search(query: string, limit = 5): VectorItem[] {
  const q = query.toLowerCase();
  return items
    .map((i) => ({
      item: i,
      score: i.text.toLowerCase().includes(q) ? q.length / (i.text.length + 1) : 0
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.item);
}



