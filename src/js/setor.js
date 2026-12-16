// Página de setor: escolhe blindagem, bitola, vias, cor e quantidade e monta o pedido.
// Os cabos de cada página vêm em <script type="application/json" id="cabos-dados">.
const P = JSON.parse(document.getElementById('cabos-dados').textContent), SETOR = document.body.dataset.setor;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
$$('.produto').forEach(li => {
  const p = P[li.dataset.p], sel = {}, saida = li.querySelector('.saida'), add = li.querySelector('[data-orc]'), zap = li.querySelector('.contorno'), foto = li.querySelector('img'), qtd = li.querySelector('input');
  $$('select', li).forEach(s => sel[s.name] = s);
  const encher = (s, itens, rotulo, quero) => { const v = s.value || quero; s.innerHTML = itens.map(i => `<option value="${i}">${rotulo(i)}</option>`).join(''); s.value = itens.includes(v) ? v : itens.includes(quero) ? quero : itens[Math.min(1, itens.length - 1)]; };
  const um = { vias: 'via', pares: 'par', canais: 'canal', cabos: 'cabo' };
  function atualizar() {
    const v = p.var[sel.blindagem ? +sel.blindagem.value : 0], bs = Object.keys(v.t);
    encher(sel.bitola, bs, b => p.mm[b] ? `${b} (${p.mm[b]} mm²)` : b, bs[Math.floor((bs.length - 1) / 2)]);
    const t = v.t[sel.bitola.value]; encher(sel.vias, Object.keys(t).sort((a, b) => a - b), x => x, '4');
    const n = sel.vias.value, b = sel.bitola.value, d = t[n], un = n === '1' ? um[p.un] || p.un : p.un, cor = sel.cor ? sel.cor.value : '';
    const nome = `${p.nome}, ${n} ${un} de ${b}` + (p.mm[b] ? ` (${p.mm[b]} mm²)` : '') + (v.s ? ', ' + v.s : '') + (cor ? `, capa: ${cor.toLowerCase()}` : '');
    const info = [d && `${String(d.toFixed(1)).replace('.', ',')} mm de diâmetro externo`, v.v && v.v[b] && 'tensão de ' + v.v[b]].filter(Boolean).join(', ');
    saida.innerHTML = '<b></b><span></span>'; saida.children[0].textContent = nome; saida.children[1].textContent = info ? info[0].toUpperCase() + info.slice(1) + '.' : '';
    if (v.img !== foto.dataset.img) { foto.dataset.img = v.img; foto.src = `src/img/setores/produto-${v.img}.webp`; }
    const q = qtd.value.trim(); add.dataset.orc = nome; add.dataset.qtd = q;
    zap.href = 'https://wa.me/5511977709800?text=' + encodeURIComponent(`Olá! Quero um orçamento.\n${nome}\nSetor: ${SETOR}\nQuantidade: ${q}`);
  }
  li.addEventListener('change', atualizar); qtd.addEventListener('input', atualizar); atualizar();
});
