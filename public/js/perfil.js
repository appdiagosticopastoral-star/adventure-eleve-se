// Perfil do colportor nas 6 áreas (notas de 0 a 10) e o gráfico radar.
// Quanto maior a nota, mais firme a pessoa está naquela área.
(function () {
  const lista = v => Array.isArray(v) ? v : String(v || '').split(';').map(x => x.trim()).filter(Boolean);
  const num = v => { const n = Number(String(v ?? '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  const lim = x => Math.max(0, Math.min(10, Math.round(x * 10) / 10));
  const de = (mapa, v, padrao = 0) => (v in mapa ? mapa[v] : padrao);

  const AREAS = [
    { k: 'esp', nome: 'Espiritual', como: 'Comunhão com Deus (até 6) + frequência de oração e estudo da Bíblia (até 4).' },
    { k: 'men', nome: 'Mental e emocional', como: 'Como se sente sobre a campanha (até 4) + como reage à pressão (até 4) + poucas preocupações (até 2).' },
    { k: 'fis', nome: 'Física', como: 'Avaliação da saúde (até 6) + poucos hábitos que precisam de atenção (até 4).' },
    { k: 'soc', nome: 'Social', como: 'Apoio da família (até 5) + conforto na convivência em equipe (até 5).' },
    { k: 'fin', nome: 'Financeira', como: 'Base 2 + quanto as outras rendas cobrem da necessidade (até 5) + situação de dívidas (até 3).' },
    { k: 'pre', nome: 'Preparo pessoal', como: '5 + pontos fortes marcados − dificuldades marcadas.' }
  ];

  function notas(r) {
    const c = num(r.comunhao);
    const esp = (c ? (c - 1) / 4 * 6 : 0) + de({ 'Diariamente': 4, 'Algumas vezes por semana': 3, 'Ocasionalmente': 2, 'Raramente': 1, 'Ainda não desenvolvi esse hábito': 0 }, r.frequencia);
    const preoc = lista(r.preocupacoes).filter(x => x !== 'Não tenho preocupações no momento').length;
    const men = de({ 'Animado e preparado': 4, 'Animado, mas preocupado': 3, 'Ainda não sei como me sinto': 2, 'Inseguro': 1.5, 'Ansioso ou sobrecarregado': 1, 'Com medo de não conseguir': 1 }, r.sentimento)
      + de({ 'Sim': 4, 'Na maioria das vezes': 3, 'Às vezes': 2, 'Ainda não sei como reajo': 1.5, 'Tenho bastante dificuldade': 0.5 }, r.resiliencia)
      + Math.max(0, 2 - 0.5 * preoc);
    const hab = lista(r.habitos).filter(x => x !== 'Nenhum no momento').length;
    const fis = de({ 'Muito boa': 6, 'Boa': 5, 'Razoável': 3, 'Preciso melhorar': 2, 'Tenho uma condição que exige atenção': 1 }, r.saude) + Math.max(0, 4 - hab);
    const soc = de({ 'Sim, tenho apoio': 5, 'Tenho apoio parcial': 3.5, 'Minha família ainda tem dúvidas': 2, 'Não tenho apoio': 0.5, 'Prefiro conversar em particular': 2 }, r.apoioFamilia)
      + de({ 'Muito confortável': 5, 'Confortável, mas precisarei de adaptação': 4, 'Ainda não vivi uma experiência semelhante': 3, 'Um pouco inseguro': 2.5, 'Tenho dificuldade de convivência em grupo': 1 }, r.convivencia);
    const bruto = num(r.sobrevivenciaMensal) * 6 + num(r.custoFaculdade) + num(r.outrasDespesas) + num(r.valorDividas) + num(r.reserva);
    const cob = bruto > 0 ? Math.min(1, num(r.valorRendas) / bruto) : 1;
    const fin = 2 + 5 * cob + de({ 'Não': 3, 'Sim': 0, 'Não sei o valor total': 1, 'Prefiro conversar em particular': 1 }, r.temDividas);
    const pre = 5 + lista(r.pontosFortes).length - lista(r.dificuldades).length;
    return { esp: lim(esp), men: lim(men), fis: lim(fis), soc: lim(soc), fin: lim(fin), pre: lim(pre) };
  }

  function media(regs) {
    const m = {}; AREAS.forEach(a => { m[a.k] = 0; });
    if (!regs.length) return null;
    regs.forEach(r => { const n = notas(r); AREAS.forEach(a => { m[a.k] += n[a.k]; }); });
    AREAS.forEach(a => { m[a.k] = Math.round(m[a.k] / regs.length * 10) / 10; });
    return m;
  }

  // series: [{ vals, cor, tracejado, preencher }]
  function radar(series, rotulos = true) {
    const W = 420, H = 340, cx = W / 2, cy = H / 2 + 6, R = 118, n = AREAS.length;
    const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * v / 10, cy + Math.sin(a) * R * v / 10]; };
    let g = '';
    [2, 4, 6, 8, 10].forEach(v => { g += `<polygon points="${AREAS.map((_, i) => pt(i, v).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1"/>`; });
    AREAS.forEach((_, i) => { const [x, y] = pt(i, 10); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`; });
    [5, 10].forEach(v => { const [x, y] = pt(0, v); g += `<text x="${x + 4}" y="${y + 4}" font-size="11" fill="var(--mute)">${v}</text>`; });
    series.forEach(s => {
      const pts = AREAS.map((a, i) => pt(i, s.vals[a.k]).join(',')).join(' ');
      g += `<polygon points="${pts}" fill="${s.preencher ? s.cor : 'none'}" fill-opacity="${s.preencher ? .22 : 0}" stroke="${s.cor}" stroke-width="${s.tracejado ? 1.5 : 2.5}" ${s.tracejado ? 'stroke-dasharray="5 4"' : ''} stroke-linejoin="round"/>`;
      if (!s.tracejado) AREAS.forEach((a, i) => { const [x, y] = pt(i, s.vals[a.k]); g += `<circle cx="${x}" cy="${y}" r="3.5" fill="${s.cor}"/>`; });
    });
    if (rotulos) AREAS.forEach((a, i) => {
      const [x, y] = pt(i, 12.4), v = series[0] ? series[0].vals[a.k] : null;
      const anc = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end';
      g += `<text x="${x}" y="${y}" text-anchor="${anc}" font-size="13" font-weight="600" fill="var(--ink)">${a.nome}</text>`;
      if (v != null) g += `<text x="${x}" y="${y + 15}" text-anchor="${anc}" font-size="12" fill="var(--mute)">${String(v).replace('.', ',')}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico radar das 6 áreas" style="width:100%;height:auto;max-height:360px;overflow:visible">${g}</svg>`;
  }

  window.PERFIL = { AREAS, notas, media, radar };
})();
