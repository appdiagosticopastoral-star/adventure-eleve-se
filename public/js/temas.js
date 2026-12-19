// Temas do formulário: cores da página e do desenho do topo.
// O diretor de campo escolhe o tema no painel (config "cabecalho" → tema / imagem).
window.TEMAS = {
  serra:  { nome: 'Serra ao amanhecer', mata: '#24493d', claro: '#2f6150', escuro: '#4f9a7f', sol: '#ef7d1a', solT: ['#b85500', '#ffab5c'],
            ceu: ['#1d3d33', '#3b6a55', '#e9883a'], brilho: '#ffd08a', astro: '#ffd9a1', m: ['#2c5446', '#1b372d', '#132a22'], estrelas: 0 },
  rio:    { nome: 'Rio ao entardecer', mata: '#1f4e6b', claro: '#2a6489', escuro: '#5aa3cc', sol: '#f2994a', solT: ['#b5561a', '#ffb67a'],
            ceu: ['#16324a', '#3d7a9e', '#f4a261'], brilho: '#ffd6a5', astro: '#ffe2b8', m: ['#24597a', '#173d55', '#0f2a3c'], estrelas: 0 },
  noite:  { nome: 'Céu estrelado', mata: '#1e2a4f', claro: '#2e3f75', escuro: '#7f95d6', sol: '#f5c04a', solT: ['#8a6400', '#ffd46e'],
            ceu: ['#0b1230', '#1d2a58', '#38457f'], brilho: '#c9d6ff', astro: '#f2f4ff', m: ['#27345e', '#19223f', '#10172c'], estrelas: 1 },
  terra:  { nome: 'Terra e barro', mata: '#6b2f1f', claro: '#86402b', escuro: '#d98a6a', sol: '#f2b134', solT: ['#8a5a00', '#ffcb5c'],
            ceu: ['#4a1f14', '#8c3b22', '#f2b134'], brilho: '#ffd98a', astro: '#fff0c2', m: ['#7a3a26', '#552618', '#3a190f'], estrelas: 0 },
  campo:  { nome: 'Campo verde', mata: '#2d5a27', claro: '#3c7334', escuro: '#7fbf6a', sol: '#e3b23c', solT: ['#7d5c00', '#f5cf6b'],
            ceu: ['#1f3d1b', '#4f7f3a', '#d9c35a'], brilho: '#fff0a8', astro: '#fff6cc', m: ['#386b30', '#244820', '#173015'], estrelas: 0 }
};

window.aplicarTema = function (nome, raiz) {
  const t = window.TEMAS[nome] || window.TEMAS.serra;
  const r = (raiz || document.documentElement).style;
  r.setProperty('--mata', t.mata);
  r.setProperty('--mata2', `light-dark(${t.claro}, ${t.escuro})`);
  r.setProperty('--sol', t.sol);
  r.setProperty('--solT', `light-dark(${t.solT[0]}, ${t.solT[1]})`);
  r.setProperty('--ceu1', t.ceu[0]); r.setProperty('--ceu2', t.ceu[1]); r.setProperty('--ceu3', t.ceu[2]);
  r.setProperty('--brilho', t.brilho); r.setProperty('--astro', t.astro);
  r.setProperty('--m1', t.m[0]); r.setProperty('--m2', t.m[1]); r.setProperty('--m3', t.m[2]);
  r.setProperty('--estrelas', String(t.estrelas));
  return t;
};

// Desenho do topo (usa as variáveis do tema)
window.DESENHO_TOPO = `<svg class="cena" viewBox="0 0 800 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ceu1)"/><stop offset=".62" style="stop-color:var(--ceu2)"/><stop offset="1" style="stop-color:var(--ceu3)"/></linearGradient>
    <radialGradient id="brilho" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--brilho);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--brilho);stop-opacity:0"/></radialGradient>
  </defs>
  <rect width="800" height="260" fill="url(#ceu)"/>
  <g style="opacity:var(--estrelas)" fill="#fff">${[[60,30],[140,70],[220,22],[330,52],[420,18],[500,64],[560,28],[700,46],[760,20],[95,110],[270,96],[460,104],[740,96]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.2 : 2}" opacity="${i % 2 ? .6 : .9}"/>`).join('')}</g>
  <circle cx="610" cy="214" r="120" fill="url(#brilho)"/>
  <circle cx="610" cy="214" r="34" style="fill:var(--astro)"/>
  <path d="M0 210 L120 150 L190 182 L300 110 L380 160 L470 120 L560 170 L640 140 L800 200 V260 H0Z" style="fill:var(--m1)" opacity=".85"/>
  <path d="M300 110 L330 128 L312 132 L290 122Z" fill="#fff" opacity=".35"/>
  <path d="M0 236 L90 200 L200 228 L330 180 L450 222 L560 196 L700 230 L800 214 V260 H0Z" style="fill:var(--m2)"/>
  <path d="M0 260 V248 Q200 236 400 248 T800 244 V260Z" style="fill:var(--m3)"/>
</svg>`;
