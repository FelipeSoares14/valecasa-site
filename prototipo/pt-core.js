/* ValeCasa · protótipo v2 · núcleo: cidade escolhida, cabeçalho e rodapé novos, busca com sugestões, cards.
   Reaproveita o núcleo do protótipo anterior (../assets/core.js) para rotas, modais e toasts,
   e a área de bairros (../assets/bairros.js) para a página de cada bairro. */
window.PT = (function(){
  const {D,$,$$,esc,ic,th,brl,brlK,norm,plural,store} = VC;
  const P = window.PTData;
  /* por enquanto o protótipo fica só no modo claro, mesmo com o aparelho ou o Claude no escuro */
  const forcaClaro = () => { const r=document.documentElement; if(r.getAttribute('data-theme')!=='light') r.setAttribute('data-theme','light'); r.style.colorScheme='light'; };
  forcaClaro(); new MutationObserver(forcaClaro).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  const IMG = n => `img/${n}.jpg`;
  const img = (n, alt='', cls='') => `<img src="${IMG(n)}" alt="${esc(alt)}" loading="lazy" decoding="async"${cls?` class="${cls}"`:''}>`;

  /* ================= cidade ================= */
  let cid = store.get('pt:cidade', 'guaratingueta');
  if(!P.CIDADES.some(c=>c.id===cid)) cid='guaratingueta';
  const C = () => P.CIDADES.find(c=>c.id===cid);
  const guara = () => cid==='guaratingueta';
  const bIdx = nome => D.bairros.findIndex(b=>b.n===nome);
  const bairroDe = nomeG => { const i=bIdx(nomeG); return i<0 ? nomeG : C().bairros[i]; };
  const bairroG = nome => { const i=C().bairros.indexOf(nome); return i<0 ? nome : D.bairros[i].n; };
  const escala = (v, fin) => { const f=C().f; if(f===1) return v; return fin==='aluguel' ? Math.round(v*f/10)*10 : Math.round(v*f/1000)*1000; };
  const slug = s => norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

  let cache = {};
  function setCidade(id){
    if(id===cid){ VC.closeModal(); return; }
    cid=id; store.set('pt:cidade', id); cache={}; S.bairro=null; S.q='';
    VC.closeModal();
    // páginas que dependem de um item da cidade anterior voltam para a lista
    const h=location.hash.slice(1);
    if(/^lancamento-/.test(h) && !lancs().some(l=>'lancamento-'+l.id===h)) location.hash='lancamentos';
    else VC.render();
    VC.toast(`Pronto! Agora o ValeCasa mostra só ${C().n}.`);
  }

  /* imóveis e lançamentos já convertidos para a cidade escolhida */
  function imoveis(){
    if(cache.im) return cache.im;
    // cidades menores têm menos anúncios: pega uma parte fixa da lista, sem deixar nenhuma seção vazia
    const r = Math.min(1, C().nl/14), parte = fin => { const L=D.imoveis.filter(i=>i.fin===fin), n=Math.max(6, Math.round(L.length*r)), passo=L.length/n; return [...Array(Math.min(n,L.length))].map((_,k)=>L[Math.floor(k*passo)]); };
    const base = r>=1 ? D.imoveis : parte('venda').concat(parte('aluguel'));
    return cache.im = base.map(conv);
  }
  const conv = im => Object.assign({}, im, {bairroG:im.bairro, bairro:bairroDe(im.bairro), preco:escala(im.preco, im.fin), antes:im.antes?escala(im.antes, im.fin):0, cond:escala(im.cond,'aluguel'), iptu:escala(im.iptu,'aluguel')});
  const imovel = id => { const r=D.imoveis.find(i=>i.id===+id); return imoveis().find(i=>i.id===+id) || (r && conv(r)); };
  function lancs(){
    if(cache.l) return cache.l;
    return cache.l = P.L.slice(0, C().nl).map(l=>Object.assign({}, l, {bairro:C().bairros[l.b], bairroG:D.bairros[l.b].n, preco:escala(l.preco,'venda')}));
  }
  const lanc = id => lancs().find(l=>l.id===id);
  const total = im => im.fin==='aluguel' ? im.preco+im.cond+im.iptu : im.preco;

  /* reescreve textos da página de bairro (feita para Guará) para a cidade escolhida */
  let RE=null;
  function reescreve(html){
    if(guara()) return html;
    if(!RE){ RE = new RegExp('(Guaratinguetá|Guará(?!tinguetá)|'+D.bairros.map(b=>b.n).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g'); }
    return html.replace(RE, m => m==='Guaratinguetá' ? C().n : m==='Guará' ? C().curta : bairroDe(m));
  }

  /* ================= favoritos (só do protótipo novo) ================= */
  let favs = new Set(store.get('pt:favs', ['l:apogeu']));
  const favBtn = (k, cls='pt-fav') => `<button class="${cls}" type="button" aria-label="Salvar" aria-pressed="${favs.has(k)}" data-ptfav="${k}">${ic('i-heart','i-20')}</button>`;
  const favsList = () => [...favs];
  function setFavs(L){ favs=new Set(L); store.set('pt:favs',[...favs]); }
  /* ================= conta do usuário (login de protótipo, guardado no navegador) ================= */
  const user = () => store.get('pt:user', null);
  const inicial = u => (u.nome||'?').trim().charAt(0).toUpperCase();
  function userBtn(){
    const u=user(); if(!u) return `<button class="pt-link-btn hide-sm" type="button" data-ptlogin>Entrar</button>`;
    const L=[['conta','Minha conta','i-grid'],['conta-favoritos','Favoritos','i-heart'],['conta-buscas','Buscas salvas','i-search'],['conta-perfil','Perfil','i-user'],['conta-config','Configurações','i-adjust']];
    return `<div class="pt-umenu-w"><button class="pt-avatar" type="button" data-ptuser aria-expanded="false" aria-haspopup="true" aria-label="Menu da conta de ${esc(u.nome)}">${esc(inicial(u))}</button>
      <div class="pt-umenu" role="menu" hidden><div class="pt-umenu-h"><span class="pt-avatar lg">${esc(inicial(u))}</span><span><b>${esc(u.nome)}</b><small>${esc(u.email)}</small></span></div>
      ${L.map(([h,l,i])=>`<a role="menuitem" href="#${h}" data-umclose>${ic(i,'i-20')}${l}</a>`).join('')}
      <button role="menuitem" type="button" class="pt-umenu-sair" data-sair>${ic('i-arrow-l','i-20')}Sair da conta</button></div></div>`;
  }
  function visto(id){ const L=store.get('pt:vistos',[]).filter(v=>v.id!==id); L.unshift({id, t:Date.now()}); store.set('pt:vistos', L.slice(0,30)); }
  function toggleFav(k){ favs.has(k)?favs.delete(k):favs.add(k); store.set('pt:favs',[...favs]); $$(`[data-ptfav="${k}"]`).forEach(b=>b.setAttribute('aria-pressed', favs.has(k))); VC.toast(favs.has(k)?'Salvo nos seus favoritos.':'Removido dos favoritos.'); }

  /* ================= cabeçalho e rodapé ================= */
  const LOGO = `<svg viewBox="0 0 667 118" aria-hidden="true"><use href="#logo-word"/></svg>`;
  const MARK = `<svg viewBox="0 0 123 89" aria-hidden="true"><use href="#logo-mark"/></svg>`;
  const NAV = [['comprar','Comprar'],['alugar','Alugar'],['lancamentos','Lançamentos'],['bairros','Bairros'],['colecoes','Coleções'],['videos','Vídeos']];
  function cityBtn(){ return `<button class="pt-citybtn" type="button" data-city aria-label="Cidade: ${esc(C().n)}. Trocar cidade">${ic('i-pin','i-20')}<span>${esc(C().n)}</span>${ic('i-chev','i-12')}</button>`; }
  function header(kind='light', nav=''){
    const sub = kind.startsWith('sub-') ? kind.split('-')[1] : null;
    const brand = sub
      ? `<a class="pt-sublogo" href="#${sub==='bairros'?'bairros':'videos'}" aria-label="${sub==='bairros'?'Bairros':'Vídeos'} ValeCasa">${MARK}<b>${sub==='bairros'?'Bairros':'Vídeos'}</b><span>ValeCasa</span></a>`
      : `<a class="pt-logo" href="#inicio" aria-label="ValeCasa, página inicial">${LOGO}</a>`;
    // nas sub-marcas (Bairros e Vídeos) o menu fica mais curto: volta ao portal + as outras áreas
    const links = NAV.filter(([h])=>!sub || !['comprar','alugar',sub].includes(h)).map(([h,l])=>`<a href="#${h}"${nav===h?' aria-current="page"':''}>${l}</a>`).join('');
    return `<header class="pt-hdr ${sub?'is-sub':''}" data-kind="${kind}"><div class="pt-wrap pt-hdr-in">
      ${brand}
      <nav class="pt-nav" aria-label="Principal">${sub?`<a href="#inicio">${ic('i-arrow-l','i-12')} Portal</a>`:''}${links}</nav>
      <div class="pt-hdr-r">${cityBtn()}${userBtn()}<button class="pt-btn pt-btn-green pt-btn-sm hide-sm" type="button" data-anunciar>Anunciar imóvel</button>
        <button class="pt-menu" type="button" aria-label="Abrir menu" data-ptmenu>${ic('i-menu','i-24')}</button></div>
    </div></header>`;
  }
  function footer(){
    const col = (t, L) => `<div><h4>${t}</h4><ul>${L.map(([h,l])=>`<li><a href="#${h}">${l}</a></li>`).join('')}</ul></div>`;
    return `<footer class="pt-foot"><div class="pt-wrap">
      <div class="pt-foot-g">
        <div class="pt-foot-brand"><a class="pt-logo" href="#inicio" aria-label="ValeCasa">${LOGO}</a><b>O jeito certo de procurar imóveis.</b><span>${esc(C().n)} e Vale do Paraíba</span></div>
        ${col('ValeCasa',[['inicio','Página inicial'],['inicio','Quem somos'],['inicio','Políticas de privacidade']])}
        ${col('Imóveis',[['lancamentos','Lançamentos'],['comprar','Residencial'],['comprar','Comercial'],['colecao-vida-no-campo','Rural']])}
        ${col('Anunciantes',[['inicio','Anunciar imóvel'],['inicio','Mídia kit'],['inicio','Publicidade']])}
        ${col('Ajuda',[['metodologia','Central de ajuda'],['inicio','Fale conosco']])}
      </div>
      <div class="pt-foot-b"><span>© 2026 ValeCasa · Todos os direitos reservados · Protótipo com dados de exemplo</span><span class="pt-foot-soc">${ic('i-wa','i-20')}${ic('i-ig','i-20')}</span></div>
    </div></footer>`;
  }

  /* troca cabeçalho e rodapé de qualquer página (inclusive as de bairros.js) */
  const mount0 = VC.mount;
  VC.mount = function(area, html, o={}){
    if(area!=='pt') html = reescreve(html);
    mount0(area, html, o);
    const app=$('#app'), h=app.querySelector(':scope > header'), f=app.querySelector(':scope > footer');
    const kind = area==='pt' ? (o.hdr||'light') : 'sub-bairros-light'; // páginas de bairros.js ficam dentro da sub-marca Bairros
    if(h) h.outerHTML = header(kind, o.nav || (area!=='pt' ? 'bairros' : ''));
    if(f) f.outerHTML = footer();
    document.body.dataset.hdr = kind;
    document.title = (o.title ? reescreve(o.title)+' · ' : '') + 'ValeCasa ' + C().n;
  };

  /* ================= busca com sugestões ================= */
  function sugestoes(q){
    const n=norm(q.trim());
    const ruas = P.RUAS.filter(r=>!n || norm(r).includes(n)).slice(0,3);
    const bairros = C().bairros.filter(b=>!n || norm(b).includes(n)).slice(0, n?5:3);
    const emp = n ? lancs().filter(l=>norm(l.nome).includes(n)).slice(0,3) : [];
    const outras = P.CIDADES.filter(c=>c.id!==cid);
    const tot = ruas.length+bairros.length+emp.length;
    const grp = (t, L, icon, attr) => L.length ? `<div class="pt-sg-grp"><div class="pt-sg-h"><span>${t}</span><span>${L.length} ${plural(L.length,'resultado','resultados')}</span></div>${L.map(x=>`<button type="button" class="pt-sg-row" ${attr(x)}>${ic(icon,'i-20')}<span>${esc(x.nome||x)}</span><small>Ver imóveis</small></button>`).join('')}</div>` : '';
    return `<div class="pt-sg-top"><b>${n?'Resultados da busca':'Sugestões em '+esc(C().n)}</b><span class="pt-chip-s">${tot} ${plural(tot,'resultado','resultados')}</span></div>
      ${grp('Ruas', ruas, 'vc-busca-rua', r=>`data-sg-rua="${esc(r)}"`)}
      ${grp('Bairros', bairros, 'vc-busca-bairro', b=>`data-sg-bairro="${esc(b)}"`)}
      ${grp('Empreendimentos', emp, 'vc-busca-empreendimento', l=>`data-sg-lanc="${l.id}"`)}
      ${tot?'':`<p class="pt-sg-empty">Nada com “${esc(q)}” em ${esc(C().n)}. Tente o nome do bairro ou da rua.</p>`}
      <div class="pt-sg-cities"><div class="pt-sg-top"><b>Cidades mais próximas</b><button type="button" class="pt-chip-s" data-city>Trocar cidade</button></div>
        <div class="pt-citycards">${outras.map((c,i)=>`<button type="button" class="pt-citycard ${i%2?'g':''}" data-setcity="${c.id}"><b>${esc(c.n)}</b><span>Ver imóveis</span></button>`).join('')}</div></div>`;
  }
  /* barra de busca do Figma: Onde + Comprar/Alugar + botão redondo */
  function searchBar(o={}){
    const fin = o.fin || 'venda';
    return `<form class="pt-sb ${o.cls||''}" data-ptsearch role="search" autocomplete="off">
      <label class="pt-sb-f"><span>Onde</span><input name="q" value="${esc(o.q||'')}" placeholder="Bairro, rua ou CEP em ${esc(C().curta)}" aria-label="Bairro, rua ou CEP"></label>
      <div class="pt-seg" role="group" aria-label="Finalidade"><button type="button" data-fin="venda" aria-pressed="${fin==='venda'}">Comprar</button><button type="button" data-fin="aluguel" aria-pressed="${fin==='aluguel'}">Alugar</button></div>
      <button class="pt-sb-go" type="submit" aria-label="Buscar">${ic('i-search','i-24')}</button>
      <div class="pt-sg" hidden></div>
    </form>`;
  }
  // estado da busca (compartilhado com a página de busca)
  const S0 = () => ({fin:'venda', q:'', bairro:null, tipos:[], pmax:null, quartos:0, limit:16});
  let S = S0();
  function buscar(o){ S = Object.assign(S0(), o); if(location.hash==='#busca') VC.render(); else location.hash='busca'; }

  /* ================= cards ================= */
  const FASE = {planta:'Lançamento', breve:'Breve lançamento', obras:'Em obras', pronto:'Pronto para morar'};
  const consLogo = (k, cls='pt-cons') => { const c=P.CONS[k]; return `<span class="${cls}" style="--c:${c.cor}" title="${esc(c.n)}"><b>${c.sig}</b><small>${esc(c.n.split(' ')[0])}</small></span>`; };
  const specsL = l => `<div class="pt-specs">${l.lote?`<span>${ic('vc-tipo-terreno-lote')}Lotes</span>`:`<span>${ic('i-bed')}${l.q}</span>`}${l.v&&!l.lote?`<span>${ic('i-car')}${l.v}</span>`:''}<span>${ic('i-area')}${l.ar} m²</span></div>`;
  function cardLanc(l){
    return `<a class="pt-lc" href="#lancamento-${l.id}">
      <div class="pt-lc-ph">${img(l.foto, 'Fachada do '+l.nome)}<span class="pt-tag-l">Lançamento</span>${favBtn('l:'+l.id)}<span class="pt-fase">${FASE[l.fase]}</span>${consLogo(l.cons)}</div>
      <span class="pt-loc">${ic('i-pin','i-12')}${esc(l.bairro)} · ${esc(C().n)}</span>
      <b class="pt-lc-n">${esc(l.nome)}</b>${specsL(l)}
      <span class="pt-lc-p">A partir de <b>${brl(l.preco)}</b></span></a>`;
  }
  const specsI = im => im.tipo==='Terreno' ? `<div class="pt-specs"><span>${ic('i-area')}${th(im.at)} m² de terreno</span></div>`
    : `<div class="pt-specs">${im.q?`<span title="Quartos">${ic('i-bed')}${im.q}</span>`:''}${im.b?`<span title="Banheiros">${ic('i-bath')}${im.b}</span>`:''}${im.v?`<span title="Vagas">${ic('i-car')}${im.v}</span>`:''}${im.a?`<span title="Área">${ic('i-area')}${im.a} m²</span>`:''}</div>`;
  function breakdown(im){
    if(im.fin==='aluguel'){ const p=['Aluguel '+brl(im.preco)]; if(im.cond) p.push('Cond. '+brl(im.cond)); if(im.iptu) p.push('IPTU '+brl(im.iptu)); return p.join(' + '); }
    const p=[]; if(im.cond) p.push('Cond. '+brl(im.cond)); if(im.iptu) p.push('IPTU '+brl(im.iptu)+'/ano'); return p.join(' · ') || 'Sem condomínio';
  }
  const precoI = im => im.fin==='aluguel' ? `${brl(total(im))}<small>/mês total</small>` : brl(im.preco);
  function cardImovel(im, o={}){
    return `<a class="pt-ic" href="#imovel-${im.id}">
      <div class="pt-ic-ph">${img(im.fotos[0], im.tit)}<span class="pt-tag ${im.fin==='aluguel'?'rent':''}">${im.fin==='aluguel'?'Aluguel':'Venda'}</span>${favBtn('i:'+im.id)}${im.fotos.length>1?`<span class="pt-dots">${im.fotos.slice(0,5).map((_,j)=>`<i${j?'':' class="on"'}></i>`).join('')}</span>`:''}</div>
      <span class="pt-hood">${esc(im.bairro)}</span>
      <b class="pt-ic-p">${precoI(im)}</b>
      <span class="pt-ic-bd">${breakdown(im)}</span>
      <span class="pt-ic-t">${esc(im.tit)}</span>
      ${specsI(im)}</a>`;
  }
  // a página de bairro (bairros.js) usa VC.card: passa a mostrar o card novo, com foto
  VC.card = im => cardImovel(imovel(im.id) || im);

  const corr = id => P.COR.find(c=>c.id===id) || P.COR[0];
  function cardVideo(v){
    const c=corr(v.cor);
    return `<a class="pt-vc" href="#video-${v.id}">
      <div class="pt-vc-ph">${img(v.foto, v.t)}<span class="pt-play">${ic('i-play','i-24')}</span><span class="pt-dur">${v.dur}</span></div>
      <b>${esc(v.t)}</b><span class="pt-vc-by">${esc(c.curto)} · ${esc(C().n)}</span>
      <span class="pt-vc-st"><span>${v.views} views</span><span>${v.likes} curtidas</span><span>há ${v.dias} ${plural(v.dias,'dia','dias')}</span></span></a>`;
  }
  function cardColecao(c){
    return `<a class="pt-cc" href="#colecao-${c.id}" style="--c:${c.cor};--ink:${c.ink||'#fff'}">
      <span class="pt-cc-top"><small>Coleções</small><span class="pt-cc-mark">${MARK}</span><b>${esc(c.n)}</b></span>
      <span class="pt-cc-ph">${img(c.foto, c.n)}</span></a>`;
  }
  const mediaBairro = nomeG => escala((D.bairros.find(b=>b.n===nomeG)||D.bairros[0]).media, 'venda');
  function cardCorretor(c){
    return `<a class="pt-pc" href="#busca" data-corretor="${c.id}">${img(c.foto, c.n)}<b>${esc(c.curto)}</b><span class="pt-pill">${c.imoveis} imóveis</span>${ic('i-arrow','pt-pc-go')}</a>`;
  }
  function cardImob(m){
    return `<a class="pt-pc pt-pc-imob" href="#busca"><span class="pt-imob-logo" style="--c:${m.cor}"><b>${esc(m.sig)}</b><small>${esc(m.n)}</small></span><b>${esc(m.n)}</b><span class="pt-pill">${m.imoveis} imóveis</span>${ic('i-arrow','pt-pc-go')}</a>`;
  }

  /* cabeçalho de seção do Figma: título, subtítulo e "Ver todos" */
  const secH = (t, sub='', href='', more='Ver todos') => `<div class="pt-sec-h"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${href?`<a class="pt-more" href="${href}">${more} ${ic('i-arrow','i-20')}</a>`:''}</div>`;
  const ad = () => `<div class="pt-ad" role="img" aria-label="Espaço de publicidade"><b>Publicidade</b><span>970 × 90</span></div>`;

  /* ================= modais: cidade, menu, fotos ================= */
  function cityModal(){
    const el = VC.modal(`${VC.mh('Escolha uma cidade','O ValeCasa mostra uma cidade por vez. Tudo no site muda para a cidade escolhida.')}
      <div class="modal-b"><label class="pt-input">${ic('vc-busca-cidade','i-20')}<input id="pt-cq" placeholder="Digite o nome da cidade" aria-label="Nome da cidade"></label>
      <div class="pt-sg-top"><b>Cidades atendidas</b><span class="pt-chip-s">${P.CIDADES.length} cidades</span></div>
      <div class="pt-citycards big" id="pt-clist">${P.CIDADES.map((c,i)=>`<button type="button" class="pt-citycard ${i%2?'g':''}" data-setcity="${c.id}" ${c.id===cid?'aria-current="true"':''}><b>${esc(c.n)}</b><span>${c.id===cid?'Você está aqui':'Ver imóveis'}</span></button>`).join('')}</div></div>`, {label:'Escolher cidade'});
    el.querySelector('.modal').classList.add('pt-modal-wide');
    $('#pt-cq',el).addEventListener('input', e=>{ const n=norm(e.target.value); $$('#pt-clist [data-setcity]',el).forEach(b=>b.hidden = !!n && !norm(b.textContent).includes(n)); });
    $('#pt-cq',el).addEventListener('keydown', e=>{ if(e.key==='Enter'){ const b=$$('#pt-clist [data-setcity]',el).find(x=>!x.hidden); if(b) setCidade(b.dataset.setcity); } });
  }
  function menuModal(){
    VC.modal(`${VC.mh('Menu')}<div class="modal-b pt-mmenu">${[['inicio','Início']].concat(NAV, user()?[['conta','Minha conta']]:[]).map(([h,l])=>`<a href="#${h}" data-close>${l}</a>`).join('')}${user()?'<button class="pt-btn pt-btn-out" type="button" data-sair data-close>Sair da conta</button>':'<button class="pt-btn pt-btn-out" type="button" data-ptlogin>Entrar ou criar conta</button>'}<button class="pt-btn pt-btn-green" type="button" data-anunciar>Anunciar imóvel</button></div>`, {label:'Menu'});
  }
  function fotos(list, i=0, title=''){
    let k=i;
    const el = VC.modal(`<div class="lb pt-lb" role="dialog" aria-modal="true" aria-label="Fotos">
      <div class="lb-top"><div><b>${esc(title)}</b><div class="lb-cap" id="pt-lbc"></div></div><button class="x-btn" type="button" data-close aria-label="Fechar fotos">${ic('i-x','i-24')}</button></div>
      <div class="lb-stage"><button class="lb-arrow l" type="button" aria-label="Foto anterior" data-lbm="-1">${ic('i-chev-l','i-24')}</button><div class="lb-img pt-lb-img"></div><button class="lb-arrow r" type="button" aria-label="Próxima foto" data-lbm="1">${ic('i-chev-r','i-24')}</button></div>
      <div class="lb-thumbs">${list.map((f,j)=>`<button type="button" data-lbt="${j}" aria-label="Foto ${j+1}">${img(Array.isArray(f)?f[0]:f)}</button>`).join('')}</div></div>`, {lightbox:true});
    const draw = () => { const f=list[k], n=Array.isArray(f)?f[0]:f, cap=Array.isArray(f)?f[1]:''; $('.pt-lb-img',el).innerHTML=`<img src="${IMG(n)}" alt="${esc(cap)}">`; $('#pt-lbc',el).textContent=`${k+1} de ${list.length}${cap?' · '+cap:''}`; $$('[data-lbt]',el).forEach((b,j)=>b.setAttribute('aria-current', j===k)); };
    el.addEventListener('click', e=>{ const a=e.target.closest('[data-lbm]'), t=e.target.closest('[data-lbt]'); if(a){ k=(k+ +a.dataset.lbm+list.length)%list.length; draw(); } if(t){ k=+t.dataset.lbt; draw(); } });
    el._key = e=>{ if(e.key==='ArrowRight'){ k=(k+1)%list.length; draw(); } if(e.key==='ArrowLeft'){ k=(k-1+list.length)%list.length; draw(); } };
    draw();
  }
  function contato(nome, sub){
    const el = VC.modal(`${VC.mh('Entrar em contato', esc(sub||''))}<div class="modal-b">
      <label class="pt-field"><span>Seu nome</span><input id="ct-n" autocomplete="name" value="${esc((user()||{}).nome||'')}"></label>
      <label class="pt-field"><span>WhatsApp</span><input id="ct-t" inputmode="tel" placeholder="(12) 9 0000-0000" value="${esc((user()||{}).tel||'')}"></label>
      <label class="pt-field"><span>Mensagem</span><textarea id="ct-m" rows="3">Olá! Vi “${esc(nome)}” no ValeCasa e quero saber mais.</textarea></label>
      <button class="pt-btn pt-btn-green" type="button" id="ct-go">Enviar mensagem ${ic('i-arrow','i-20')}</button></div>`, {label:'Entrar em contato'});
    VC.bindTel && VC.bindTel($('#ct-t',el));
    $('#ct-go',el).addEventListener('click',()=>{ if(!$('#ct-n',el).value.trim()){ VC.fieldErr($('#ct-n',el),'Escreve seu nome pra quem anuncia saber com quem fala.'); return; }
      const L=store.get('pt:contatos',[]); L.unshift({t:nome, who:sub||'Anunciante', hash:location.hash.slice(1), when:Date.now(), st:'wait'}); store.set('pt:contatos', L.slice(0,20));
      $('.modal',el).innerHTML = VC.mh('Mensagem enviada') + `<div class="modal-b">${VC.okState('Recebemos seu contato', user() ? 'Quem anuncia costuma responder em menos de 2 horas, pelo WhatsApp. O contato fica guardado em Minha conta › Contatos.' : 'Quem anuncia costuma responder em menos de 2 horas, pelo WhatsApp.')}</div>`; });
  }

  /* ================= eventos globais ================= */
  let sgTimer;
  document.addEventListener('click', e=>{
    const f=e.target.closest('[data-ptfav]'); if(f){ e.preventDefault(); e.stopPropagation(); toggleFav(f.dataset.ptfav); return; }
    if(e.target.closest('[data-city]')){ e.preventDefault(); cityModal(); return; }
    const sc=e.target.closest('[data-setcity]'); if(sc){ e.preventDefault(); setCidade(sc.dataset.setcity); return; }
    if(e.target.closest('[data-ptmenu]')){ menuModal(); return; }
    // menu da conta no cabeçalho (avatar)
    const um=e.target.closest('[data-ptuser]');
    $$('.pt-umenu:not([hidden])').forEach(m=>{ if(!um || !m.parentNode.contains(um) || e.target.closest('[data-umclose]')){ m.hidden=true; m.parentNode.querySelector('[data-ptuser]').setAttribute('aria-expanded','false'); } });
    if(um){ const m=um.parentNode.querySelector('.pt-umenu'), abre=m.hidden; m.hidden=!abre; um.setAttribute('aria-expanded', abre); if(abre){ const a=m.querySelector('a'); a && a.focus(); } return; }
    const fb=e.target.closest('.pt-sb [data-fin]'); if(fb){ $$('[data-fin]',fb.parentNode).forEach(b=>b.setAttribute('aria-pressed', b===fb)); return; }
    const sr=e.target.closest('[data-sg-rua]'); if(sr){ const fm=sr.closest('form'); buscar({q:sr.dataset.sgRua, fin:finDe(fm)}); return; }
    const sb=e.target.closest('[data-sg-bairro]'); if(sb){ const fm=sb.closest('form'); buscar({bairro:sb.dataset.sgBairro, fin:finDe(fm)}); return; }
    const sl=e.target.closest('[data-sg-lanc]'); if(sl){ location.hash='lancamento-'+sl.dataset.sgLanc; return; }
    const ct=e.target.closest('[data-contato]'); if(ct){ e.preventDefault(); contato(ct.dataset.contato, ct.dataset.sub); return; }
    const sh=e.target.closest('[data-share]'); if(sh){ e.preventDefault(); VC.copy(location.href); return; }
    const so=e.target.closest('[data-soon]'); if(so){ e.preventDefault(); VC.toast(so.dataset.soon || 'Essa parte não faz parte deste protótipo.'); return; }
    // fecha sugestões abertas ao clicar fora
    $$('.pt-sg:not([hidden])').forEach(p=>{ if(!p.parentNode.contains(e.target)) p.hidden=true; });
  });
  const finDe = fm => { const b=fm && fm.querySelector('[data-fin][aria-pressed="true"]'); return b ? b.dataset.fin : 'venda'; };
  document.addEventListener('focusin', e=>{ const i=e.target.closest('.pt-sb input[name=q]'); if(i){ const p=i.closest('form').querySelector('.pt-sg'); p.innerHTML=sugestoes(i.value); p.hidden=false; } });
  document.addEventListener('input', e=>{ const i=e.target.closest('.pt-sb input[name=q]'); if(i){ clearTimeout(sgTimer); sgTimer=setTimeout(()=>{ const p=i.closest('form').querySelector('.pt-sg'); p.innerHTML=sugestoes(i.value); p.hidden=false; }, 80); } });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') $$('.pt-sg').forEach(p=>p.hidden=true); });
  document.addEventListener('submit', e=>{
    const f=e.target.closest('[data-ptsearch]'); if(!f) return; e.preventDefault();
    const q=f.q.value.trim(), b=C().bairros.find(x=>norm(x)===norm(q));
    buscar(b ? {bairro:b, fin:finDe(f)} : {q, fin:finDe(f)});
  });

  return {P, IMG, img, C, cid:()=>cid, guara, setCidade, bairroDe, bairroG, escala, slug, imoveis, imovel, lancs, lanc, total, reescreve,
    LOGO, MARK, header, footer, cityBtn, searchBar, sugestoes, buscar, S:()=>S, setS:o=>{ S=Object.assign(S,o); }, S0,
    FASE, consLogo, specsL, specsI, breakdown, precoI, cardLanc, cardImovel, cardVideo, cardColecao, cardCorretor, cardImob, corr, mediaBairro,
    secH, ad, fotos, contato, favBtn, cityModal, favsList, setFavs, toggleFav, user, inicial, visto};
})();
