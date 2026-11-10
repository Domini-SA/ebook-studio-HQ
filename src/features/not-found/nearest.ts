/** Distância de edição (Levenshtein) entre dois endereços. */
export function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j]!;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length]!;
}

/**
 * Endereço conhecido mais próximo do pedido (404 do 06: "Spelling? We have…"). Só sugere se a diferença for pequena
 * (até 1/3 do tamanho, máx. 4 letras): nada de mandar /xyz para /sample.
 */
export function nearest(path: string, known: string[]) {
  const p = path.toLowerCase().replace(/\/+$/, '') || '/';
  let best: { route: string; d: number } | null = null;
  for (const route of known) {
    const d = distance(p, route);
    if (!best || d < best.d) best = { route, d };
  }
  if (!best || best.d === 0) return best?.route ?? null;
  return best.d <= Math.min(4, Math.ceil(best.route.length / 3)) ? best.route : null;
}
