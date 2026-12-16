// Lista de orçamento da MAC. Guarda os itens no navegador e envia tudo em uma mensagem só.
// Uso: <button data-orc="Nome do produto">, ou Orcamento.adicionar('Nome', '200 m').
(() => {
  const CHAVE = 'mac-orcamento', ZAP = '5511977709800', MAIL = 'sac@maccabos.com.br';
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { return []; } };
  let itens = ler();
  const css = `
.orc-abrir{position:fixed;left:18px;bottom:18px;z-index:60;display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 18px;border:0;background:#00b4ec;color:#00131b;font:600 16px/1 Oswald,sans-serif;cursor:pointer}
.orc-abrir[hidden]{display:none}.orc-abrir b{display:grid;place-items:center;min-width:26px;height:26px;padding:0 6px;background:#00131b;color:#fff;font:700 14px/1 Roboto,sans-serif}
.orc-abrir:hover{background:#4fd0f7}
.orc{width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);margin:auto;padding:0;border:0;background:#111a26;color:#f1f5f9;font:400 16px/1.5 Roboto,sans-serif}
.orc::backdrop{background:rgba(2,6,12,.72)}
.orc>div{padding:26px clamp(18px,4vw,30px) 28px}
.orc h2{margin:0 0 4px;font:600 28px/1.2 Oswald,sans-serif;color:inherit;text-transform:none}.orc p{margin:0 0 18px;color:inherit}
.orc ul{display:grid;gap:8px;margin:0 0 20px;padding:0;list-style:none}
.orc li{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px 10px;padding:14px;background:#1a2534}
.orc li strong{font-weight:500;overflow-wrap:anywhere}.orc li label{grid-column:1/-1;display:flex;align-items:center;gap:10px;font-size:15px}
.orc input{flex:1;min-width:0;min-height:44px;padding:0 12px;border:0;background:#05090e;color:#fff;font:400 16px Roboto,sans-serif}
.orc li button,.orc .orc-fechar{width:44px;height:44px;border:0;background:transparent;color:inherit;font-size:24px;line-height:1;cursor:pointer}.orc li button:hover,.orc .orc-fechar:hover{background:#2a3a4f}
.orc .orc-fechar{float:right;margin:-8px -10px 0 8px}
.orc footer{display:flex;flex-wrap:wrap;gap:10px;background:none;padding:0;margin:0;border:0}
.orc footer a{display:inline-flex;align-items:center;justify-content:center;flex:1 1 200px;min-height:52px;padding:0 18px;background:#1fb457;color:#04140a;font:600 17px/1.2 Oswald,sans-serif;text-decoration:none}.orc footer a:hover{background:#35cf6e}
.orc footer a+a{background:#2a3a4f;color:#fff}.orc footer a+a:hover{background:#38506d}
.orc :focus-visible,.orc-abrir:focus-visible{outline:3px solid #4fd0f7;outline-offset:2px}
html.light-theme .orc{background:#fff;color:#10202e}html.light-theme .orc li{background:#e9eef3}html.light-theme .orc input{background:#fff;color:#10202e}
html.light-theme .orc li button:hover,html.light-theme .orc .orc-fechar:hover{background:#d5dee6}html.light-theme .orc footer a+a{background:#d5dee6;color:#10202e}
@media (max-width:560px){.orc-abrir{left:14px;bottom:14px}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));
  const abrir = document.createElement('button'); abrir.type = 'button'; abrir.className = 'orc-abrir'; abrir.innerHTML = 'Meu orçamento <b></b>';
  const cx = document.createElement('dialog'); cx.className = 'orc'; cx.setAttribute('aria-label', 'Meu orçamento');
  cx.innerHTML = `<div><button type="button" class="orc-fechar" aria-label="Fechar">×</button><h2>Meu orçamento</h2><p></p><ul></ul><footer><a class="orc-zap" target="_blank" rel="noopener">Enviar pelo WhatsApp</a><a class="orc-mail">Enviar por e-mail</a></footer></div>`;
  const ul = cx.querySelector('ul'), rod = cx.querySelector('footer'), p = cx.querySelector('p');
  const texto = () => 'Olá! Quero um orçamento destes cabos:\n\n' + itens.map((i, n) => `${n + 1}. ${i.n}` + (i.q ? `\n   Quantidade: ${i.q}` : '')).join('\n') + '\n\nMeu nome / empresa: ';
  const links = () => { cx.querySelector('.orc-zap').href = `https://wa.me/${ZAP}?text=` + encodeURIComponent(texto()); cx.querySelector('.orc-mail').href = `mailto:${MAIL}?subject=` + encodeURIComponent('Pedido de orçamento') + '&body=' + encodeURIComponent(texto()); };
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch {} abrir.hidden = !itens.length; abrir.querySelector('b').textContent = itens.length; links(); };
  function desenhar() {
    ul.innerHTML = ''; rod.hidden = !itens.length; rod.style.display = itens.length ? '' : 'none';
    p.textContent = itens.length ? 'Confira os cabos e diga a quantidade de cada um.' : 'A lista está vazia. Escolha um cabo e toque em "Adicionar ao orçamento".';
    itens.forEach((i, n) => {
      const li = document.createElement('li');
      li.innerHTML = '<strong></strong><button type="button">×</button><label>Quantidade <input placeholder="Ex.: 200 m"></label>';
      li.querySelector('strong').textContent = i.n;
      const b = li.querySelector('button'), q = li.querySelector('input'); b.setAttribute('aria-label', 'Tirar ' + i.n); q.value = i.q || '';
      b.onclick = () => { itens.splice(n, 1); salvar(); desenhar(); (ul.querySelector('button') || cx.querySelector('.orc-fechar')).focus(); };
      q.oninput = () => { i.q = q.value.trim(); salvar(); };
      ul.appendChild(li);
    });
  }
  function adicionar(n, q = '') { const j = itens.find(i => i.n === n); if (j) { if (q) j.q = q; } else itens.push({ n, q }); salvar(); }
  abrir.onclick = () => { desenhar(); cx.showModal(); };
  cx.addEventListener('click', e => { if (e.target === cx || e.target.closest('.orc-fechar')) cx.close(); });
  window.addEventListener('storage', e => { if (e.key === CHAVE) { itens = ler(); salvar(); if (cx.open) desenhar(); } });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-orc]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    adicionar(b.dataset.orc, b.dataset.qtd || ''); const t = b.dataset.txt || (b.dataset.txt = b.textContent); b.textContent = 'Adicionado'; clearTimeout(b._t); b._t = setTimeout(() => b.textContent = t, 1600);
  }, true);
  document.body.append(abrir, cx); salvar();
  window.Orcamento = { adicionar, abrir: () => abrir.onclick() };
})();
