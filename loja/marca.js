/* FCosta Gestor PDV · versão genérica (qualquer mercado ou negócio)
   Este arquivo é usado pela Loja online (loja/) e pela Central (central/).
   - Descobre qual é a loja pelo link: ?l=CODIGO-CURTO (ex.: loja/?l=mercado-boa-vista)
     e guarda no aparelho, para o app instalado abrir sempre a mesma loja.
   - Aplica as cores escolhidas na Central (cor1 = principal, cor2 = destaque).
   - Cria o ícone e o "app" (manifesto) na hora, com a logo, o nome e as cores da loja. */
const FC = (() => {
  const SB_URL = 'https://avvhnajfczdedlydkcrb.supabase.co';
  const SB_KEY = 'sb_publishable_y3y3sLLFrm5HrXDa2ttGTA_dl8vouP7';
  const limpa = s => String(s || '').toLowerCase().trim().replace(/[^a-z0-9-]/g, '').slice(0, 60);

  function slug(){
    let s = '';
    try{ s = limpa(new URLSearchParams(location.search).get('l')); }catch(e){}
    if(s){ try{ localStorage.setItem('fc_loja_slug', s); }catch(e){} return s; }
    try{ s = limpa(localStorage.getItem('fc_loja_slug')); }catch(e){}
    return s;
  }

  const TEMAS = [
    {n:'Azul e amarelo', c1:'#212681', c2:'#eed600'},
    {n:'Verde', c1:'#1e7a46', c2:'#f2c400'},
    {n:'Vermelho', c1:'#b3261e', c2:'#f5c518'},
    {n:'Roxo', c1:'#5b2a86', c2:'#f2b705'},
    {n:'Laranja', c1:'#c2410c', c2:'#fde047'},
    {n:'Preto e dourado', c1:'#2a2a2a', c2:'#d4a017'},
    {n:'Rosa', c1:'#be185d', c2:'#fcd34d'},
    {n:'Marrom (padaria)', c1:'#7c4a1e', c2:'#f4c27a'}
  ];
  const rgb = h => { h = String(h || '').replace('#', ''); return /^[0-9a-f]{6}$/i.test(h) ? [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)) : null; };
  const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (h, alvo, f) => { const a = rgb(h), b = rgb(alvo); return a && b ? hex(a.map((v, i) => v + (b[i] - v) * f)) : h; };
  const escuro = h => { const a = rgb(h); return a ? (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) < 150 : true; };

  function cores(cfg){
    const c1 = rgb(cfg && cfg.cor1) ? cfg.cor1 : TEMAS[0].c1;
    const c2 = rgb(cfg && cfg.cor2) ? cfg.cor2 : TEMAS[0].c2;
    return {c1, c2, c1esc: mix(c1, '#000000', .33), c1b: mix(c1, '#ffffff', .1), c1c: mix(c1, '#ffffff', .2),
      folha: mix(c1, '#ffffff', .9), tinta2: mix(c1, '#ffffff', .94), c2b: mix(c2, '#ffffff', .25), c2esc: mix(c2, '#000000', .35),
      sobreC2: escuro(c2) ? '#ffffff' : mix(c1, '#000000', .2)};
  }
  /* Troca as cores da página pelas da loja */
  function aplicarCores(cfg){
    const c = cores(cfg), r = document.documentElement.style;
    const v = {'--verde': c.c1, '--verde2': c.c1b, '--verde3': c.c1c, '--verde-esc': c.c1esc, '--folha': c.folha, '--tinta-clara': c.tinta2,
      '--amarelo': c.c2, '--amarelo2': c.c2b, '--ouro2': c.c2, '--ouro': c.c2esc, '--lima': c.c2, '--sobre-destaque': c.sobreC2,
      '--p-rgb': rgb(c.c1).join(','), '--pe-rgb': rgb(c.c1esc).join(','), '--d-rgb': rgb(c.c2).join(',')};
    for(const k in v) r.setProperty(k, v[k]);
    let m = document.querySelector('meta[name="theme-color"]');
    if(!m){ m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
    m.content = c.c1;
    return c;
  }

  function iniciais(nome){
    const p = String(nome || 'Loja').trim().split(/\s+/).filter(w => w.length > 2 || /^[A-Z0-9]/.test(w));
    return (p.slice(0, 2).map(w => w[0]).join('') || 'FC').toUpperCase();
  }
  const carregarImg = src => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });
  /* Desenha o ícone: logo da loja (ou as iniciais) sobre a cor principal. faixa = texto embaixo (ex.: CENTRAL) */
  async function icone(cfg, tam, faixa){
    const c = cores(cfg), cv = document.createElement('canvas'); cv.width = cv.height = tam;
    const x = cv.getContext('2d');
    x.fillStyle = cfg && cfg.logo ? '#ffffff' : c.c1; x.fillRect(0, 0, tam, tam);
    const area = faixa ? tam * .58 : tam * .7, topo = faixa ? tam * .1 : (tam - area) / 2;
    let foi = false;
    if(cfg && cfg.logo){
      try{ const i = await carregarImg(cfg.logo); const e = Math.min(area / i.width, area / i.height);
        const w = i.width * e, h = i.height * e; x.drawImage(i, (tam - w) / 2, topo + (area - h) / 2, w, h); foi = true; }catch(e){}
    }
    if(!foi){
      if(cfg && cfg.logo){ x.fillStyle = c.c1; x.fillRect(0, 0, tam, tam); }
      x.fillStyle = c.c2; x.beginPath(); x.arc(tam / 2, topo + area / 2, area / 2, 0, Math.PI * 2); x.fill();
      x.fillStyle = c.sobreC2; x.font = `800 ${Math.round(area * .42)}px system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(iniciais(cfg && cfg.nome), tam / 2, topo + area / 2 + area * .03);
    }
    if(faixa){
      x.fillStyle = c.c1; x.fillRect(0, tam * .74, tam, tam * .26);
      x.fillStyle = '#ffffff'; x.font = `800 ${Math.round(tam * .12)}px system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(faixa, tam / 2, tam * .87);
    }
    return cv.toDataURL('image/png');
  }
  function linkHead(rel, href){
    let l = document.querySelector('link[rel="' + rel + '"]');
    if(!l){ l = document.createElement('link'); l.rel = rel; document.head.appendChild(l); }
    l.href = href;
  }
  /* tipo: 'loja' (app do cliente) ou 'central' (app do dono). Cada um com nome, ícone e endereço próprios. */
  async function montarApp(cfg, s, tipo){
    const base = new URL('./', location.href).href;
    const c = cores(cfg), nome = (cfg && cfg.nome) || 'Nossa loja';
    const curto = ((cfg && cfg.nome_curto) || nome).slice(0, 15);
    const central = tipo === 'central';
    const faixa = central ? 'CENTRAL' : '';
    const i192 = await icone(cfg, 192, faixa), i512 = await icone(cfg, 512, faixa);
    const q = s ? '?l=' + encodeURIComponent(s) : '';
    const man = {
      id: base + (central ? '?app=central&l=' : 'index.html?app=loja&l=') + s,
      name: central ? 'Central ' + nome : nome,
      short_name: central ? 'Central ' + curto.slice(0, 7) : curto,
      description: central ? 'Pedidos, avisos, produtos e condições da loja.' : 'Compre pelo celular, pague com Pix e receba em casa.',
      start_url: base + (central ? '' : 'index.html') + q,
      scope: base,
      display: 'standalone', orientation: 'portrait', background_color: '#f7f6f1', theme_color: c.c1, lang: 'pt-BR',
      icons: [{src: i192, sizes: '192x192', type: 'image/png', purpose: 'any'},
              {src: i512, sizes: '512x512', type: 'image/png', purpose: 'any'},
              {src: i512, sizes: '512x512', type: 'image/png', purpose: 'maskable'}]
    };
    linkHead('manifest', 'data:application/manifest+json;charset=utf-8,' + encodeURIComponent(JSON.stringify(man)));
    linkHead('apple-touch-icon', await icone(cfg, 180, faixa));
    linkHead('icon', await icone(cfg, 64, ''));
    let t = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if(!t){ t = document.createElement('meta'); t.name = 'apple-mobile-web-app-title'; document.head.appendChild(t); }
    t.content = man.short_name;
    document.querySelectorAll('img[data-icone-app]').forEach(im => { im.src = i192; });
    return i192;
  }

  /* Diminui a foto (logo ou foto da loja) antes de guardar */
  function comprimir(arquivo, max, png){
    return new Promise((ok, erro) => {
      const url = URL.createObjectURL(arquivo), im = new Image();
      im.onload = () => {
        const e = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas');
        cv.width = Math.round(im.width * e); cv.height = Math.round(im.height * e);
        const x = cv.getContext('2d');
        if(!png){ x.fillStyle = '#ffffff'; x.fillRect(0, 0, cv.width, cv.height); }
        x.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        ok(png ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', .72));
      };
      im.onerror = () => { URL.revokeObjectURL(url); erro(new Error('imagem')); };
      im.src = url;
    });
  }

  return {SB_URL, SB_KEY, slug, TEMAS, cores, aplicarCores, iniciais, icone, montarApp, comprimir};
})();
