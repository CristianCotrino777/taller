const tokenize = s =>
  (s || "")
    .toLowerCase()
    .normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/).filter(Boolean);

export function tfidfRecommend(query, items, k = 3) {
  const docs = items.map(it => `${it.title} ${it.author} ${it.description}`);
  const tokensDocs = docs.map(tokenize);
  const vocab = new Map();
  tokensDocs.forEach(tokens => {
    new Set(tokens).forEach(t => vocab.set(t, (vocab.get(t) || 0) + 1));
  });

  const N = docs.length;
  const idf = new Map();
  for (const [t, df] of vocab.entries()) idf.set(t, Math.log((N + 1) / (df + 1)) + 1);

  const vectorize = tokens => {
    const counts = new Map();
    tokens.forEach(t => counts.set(t, (counts.get(t) || 0) + 1));
    const vec = new Map();
    for (const [t, c] of counts.entries()) {
      const w = (c / tokens.length) * (idf.get(t) || 0);
      vec.set(t, w);
    }
    return vec;
  };

  const qVec = vectorize(tokenize(query));
  const docVecs = tokensDocs.map(vectorize);

  const dot = (a, b) => {
    let s = 0;
    for (const [t, w] of a.entries()) if (b.has(t)) s += w * b.get(t);
    return s;
  };
  const norm = v => Math.sqrt([...v.values()].reduce((acc, x) => acc + x * x, 0)) || 1;

  const qn = norm(qVec);
  const scored = docVecs.map((dv, i) => {
    const score = dot(qVec, dv) / (qn * norm(dv));
    return { item: items[i], score };
  }).sort((a, b) => b.score - a.score);

  return scored.slice(0, k).map(s => s.item);
}