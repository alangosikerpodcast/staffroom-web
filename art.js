// Objects of the brand in 3D, made of the same clay as the agents.
export const art = (k, c = '') => `<img class="${c}" src="${(globalThis.ART || {})[k] || `img/${k === 'team' ? 'team' : 'h_' + k}.webp?4`}" alt="" decoding="async">`;
