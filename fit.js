// How a monthly budget is shared among the agents that need money. The same file runs on the server and on the page, so what the user sees while moving the slider is what happens.
export const cost = a => a.life?.cost || null, takesMoney = a => !!cost(a), stay = a => ['off', 'area'].includes(a.life?.wait);
export const fit = (L, month) => { const P = L.filter(a => takesMoney(a) && !stay(a)), S = new Map(); let left = Math.max(0, Number(month) || 0);
  // first who can't work without money, then who works better with it: putting in more never takes from anyone who already had
  for (const must of [true, false]) { const Q = P.filter(a => !!cost(a).must === must); for (const a of Q) { const n = cost(a).least; if (left >= n) { S.set(a.kind, n); left -= n; } else S.set(a.kind, 0); }
    for (const a of Q) { const n = Math.min(left, S.get(a.kind) ? cost(a).month - S.get(a.kind) : 0); if (n > 0) { S.set(a.kind, S.get(a.kind) + n); left -= n; } } }
  return { share: S, left }; };
export const units = (a, n) => { const c = cost(a); return c?.each && n ? Math.floor(n / c.each + 1e-6) : null; };
export const usd = n => 'US$' + (Math.round(Number(n || 0) * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(Math.round(Number(n || 0) * 100) / 100) ? 0 : 2 });
export const pays = b => { const w = b?.worth; if (!w?.n || !b.month) return ''; const k = Math.ceil(b.month / w.n); return k === 1 ? `One ${w.what} pays for it` : `${k} × one ${w.what} pays for it`; };
export const most = (L, b) => { const s = L.filter(a => takesMoney(a) && !stay(a)).reduce((n, a) => n + cost(a).month, 0); return Math.max(20, Math.ceil(Math.max(s, b?.month || 0) * 1.25 / 10) * 10); };
