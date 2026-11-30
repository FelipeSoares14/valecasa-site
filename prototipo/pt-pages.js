/* ValeCasa · protótipo v2 · páginas.
   Mapa: Home › Busca › Imóvel · Home › Lançamentos › Lançamento · Home › Bairros › Bairro (bairros.js)
         Home › Coleções › Coleção › Imóvel · Home › Vídeos › Vídeo › Anúncio */
(function(){
  const {D,$,$$,esc,ic,th,brl,brlK,norm,plural,store} = VC;
  const T = window.PT, P = T.P, AV = window.VCAval;
  const {img, IMG, C, cardLanc, cardImovel, cardVideo, cardColecao, cardCorretor, cardImob, secH, ad, FASE} = T;
  const mount = (html, o) => VC.mount('pt', html, o);
  const bslug = nomeG => AV.slug(nomeG);
  const BFOTO = ['cid-rua-sol','cid-arvores','cid-por-do-sol','cid-rua-arvores','cid-rua','cid-arvores2','cid-por-do-sol2','cid-noite','cid-serra','im-casa-quintal','im-patio','lz-jacaranda','im-casa-espanhola','cid-aerea2','im-chacara'];
  const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  const mesAno = ([a,m]) => `${MES[m-1]}/${a}`;
  const HOJE = [2026,11];
  const rail = (id, html, cls='') => `<div class="pt-rail-w"><button class="pt-rail-btn l" type="button" data-rail="${id}" data-dir="-1" aria-label="Voltar">${ic('i-chev-l','i-20')}</button><div class="pt-rail ${cls}" id="${id}">${html}</div><button class="pt-rail-btn r" type="button" data-rail="${id}" data-dir="1" aria-label="Avançar">${ic('i-chev-r','i-20')}</button></div>`;
  const stars = (v, cls='') => `<span class="pt-stars ${cls}" aria-label="${String(v).replace('.',',')} de 5">${[1,2,3,4,5].map(i=>ic('i-star', i<=Math.round(v)?'':'off')).join('')}</span>`;
  const R = s => { let x=s*9301+49297; return ()=>{ x=(x*9301+49297)%233280; return x/233280; }; };

  /* ======================= HOME ======================= */
  function home(){
    const L=T.lancs(), I=T.imoveis(), c=C();
    const venda=I.filter(i=>i.fin==='venda' && i.tipo!=='Terreno' && i.tipo!=='Comercial'), alug=I.filter(i=>i.fin==='aluguel' && i.tipo!=='Comercial');
    const pisc = venda.filter(i=>i.tags.includes('piscina')||i.com.some(x=>/piscina/.test(x))).concat(venda).filter((v,i,a)=>a.indexOf(v)===i).slice(0,4);
    const top = [5,6,7,8,9].map(i=>({n:c.bairros[i], g:D.bairros[i].n}));
    const dest = L.find(l=>l.id==='solar-das-palmeiras') || L.find(l=>l.fase==='pronto') || L[0];
    const html = `
    <section class="pt-hero">
      <div class="pt-hero-bg">${img('pr-tulipa','')}</div>
      <div class="pt-wrap pt-hero-in">
        <h1>Descubra um novo lugar para morar</h1>
        <p>Explore <b>${esc(c.n)}</b> e encontre o imóvel perfeito para você</p>
        ${T.searchBar({cls:'pt-sb-hero'})}
        <a class="pt-hero-adv" href="#busca">Pesquisa avançada ${ic('i-arrow','i-20')}</a>
        <small class="pt-hero-cap">Na foto: Village Tulipa · 45 a 78 m² · 3 e 4 quartos</small>
      </div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH('Lançamentos', `Os empreendimentos mais recentes de ${esc(c.curta)}, direto da construtora.`, '#lancamentos')}
      <div class="pt-chips" role="group" aria-label="Fase da obra" id="h-fase">${[['','Todos'],['planta','Na planta'],['obras','Em obras'],['pronto','Prontos para morar']].map(([k,l],i)=>`<button type="button" class="pt-chip" data-hf="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
      <div class="pt-grid4" id="h-lanc"></div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH('Bairros mais procurados', '', '#bairros')}
      <div class="pt-bgrid">${top.map((b,i)=>`<a class="pt-bc" href="#bairro-${bslug(b.g)}"><b>${esc(b.n)}</b><span>Média<strong>${brl(T.mediaBairro(b.g))}</strong></span></a>`).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH('Vídeos', `Tours pelos imóveis e lançamentos de ${esc(c.curta)}.`, '#videos')}
      <div class="pt-grid4">${P.VIDEOS.slice(0,4).map(cardVideo).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH('Piscinas incríveis', `Anunciados esta semana em ${esc(c.curta)}.`, '#busca')}
      <div class="pt-grid4">${pisc.map(i=>cardImovel(i)).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH('Cozinha dos sonhos', 'Prontos para mudar, com o preço total do mês.', '#alugar')}
      <div class="pt-grid4">${alug.slice(0,4).map(i=>cardImovel(i)).join('')}</div>
    </section>
    <section class="pt-colband">
      <div class="pt-wrap"><div class="pt-colband-h"><h2>Coleções</h2><a href="#colecoes">Ver todos ${ic('i-arrow','i-20')}</a></div>
      <p>Pra você que já sabe onde se encaixa bem, essa seção é pra você!</p></div>
      <div class="pt-wrap">${rail('h-col', P.COLECOES.map(cardColecao).join(''), 'pt-rail-col')}</div>
    </section>
    <div class="pt-wrap pt-sec-ad">${ad()}</div>
    <section class="pt-how"><div class="pt-wrap">
      <h2>Como funciona</h2>
      <div class="pt-how-g">${[['i-search','Pesquise',`Por bairro, preço, cômodos e outros filtros. Tudo em ${esc(c.curta)} e região.`],['i-wa','Entre em contato','Fale direto com quem anuncia, pelo site ou pelo WhatsApp.'],['i-home','Vida nova','Feche negócio com segurança e pegue as chaves da casa nova.']].map(([i,t,p])=>`<div><span class="pt-how-ic">${ic(i,'i-24')}</span><b>${t}</b><p>${p}</p></div>`).join('')}</div>
      <div class="pt-how-f"><b>O jeito certo de procurar imóveis em ${esc(c.curta)}.</b><a class="pt-btn pt-btn-out pt-btn-sm" href="#metodologia">Saiba mais</a></div>
    </div></section>
    <section class="pt-sec pt-wrap pt-find">
      <div class="pt-find-art">${T.LOGO}</div>
      <div><h2>Conheça os melhores corretores e imobiliárias de ${esc(c.curta)}</h2>
        <p>Busque pelo nome de quem você já conhece ou descubra quem atende o seu bairro.</p>
        <form class="pt-find-f" id="h-find"><label class="pt-input">${ic('i-search','i-20')}<input placeholder="Ex.: João Carlos, Vale Mais" aria-label="Nome do corretor ou imobiliária"></label><button class="pt-btn pt-btn-purple" type="submit">Buscar</button></form>
        <div class="pt-find-r" id="h-find-r"></div></div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH(`Os cômodos mais curtidos de ${esc(c.curta)}`, 'Encontre o imóvel pelo espaço que você mais gosta.', '#busca')}
      <div class="pt-grid6">${P.COMODOS.map(([n,f])=>`<a class="pt-room" href="#busca">${img(f,n)}<b>${n}</b></a>`).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH(`Corretores mais bem avaliados de ${esc(c.curta)}`, '', '#bairros')}
      <div class="pt-grid5">${P.COR.slice(0,5).map(cardCorretor).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      ${secH(`Imobiliárias mais bem avaliadas de ${esc(c.curta)}`, '', '#busca', 'Ver todas')}
      <div class="pt-grid6">${P.IMOB.map(cardImob).join('')}</div>
    </section>
    <section class="pt-sec pt-wrap">
      <div class="pt-feat"><div class="pt-feat-txt">
        <span class="pt-eyebrow g">${FASE[dest.fase]}</span><h2>${esc(dest.nome)}</h2>
        <span class="pt-feat-loc">${esc(dest.rua||dest.bairro)} · ${esc(c.n)}</span>
        <p>${dest.tipo==='Casas'?'Casas térreas com quintal e piscina no condomínio, a dez minutos da Dutra. Chaves na mão.':esc(dest.slogan)+'. Fale direto com a construtora.'}</p>
        ${T.specsL(dest)}
        <a class="pt-btn pt-btn-green" href="#lancamento-${dest.id}">Ver empreendimento ${ic('i-arrow','i-20')}</a></div>
        <div class="pt-feat-ph">${img(dest.foto, dest.nome)}</div></div>
    </section>
    <section class="pt-sec pt-wrap"><div class="pt-anuncie">
      <h2>Anuncie no ValeCasa</h2><p>Aqui o destaque é de quem faz o melhor anúncio, não de quem paga mais.<br>Corretores, imobiliárias, construtoras e proprietários.</p>
      <button class="pt-btn pt-btn-green pt-btn-lg" type="button" data-anunciar>Anunciar imóvel ${ic('i-arrow','i-20')}</button></div></section>`;
    mount(html, {hdr:'purple', nav:'', title:'Imóveis'});
    let fase='';
    const draw = () => { const L2 = L.filter(l=>!fase || l.fase===fase || (fase==='planta' && l.fase==='breve')); $('#h-lanc').innerHTML = L2.slice(0,4).map(cardLanc).join('') || `<p class="pt-empty">Nenhum lançamento nessa fase em ${esc(c.n)} agora.</p>`; };
    draw();
    $('#h-fase').addEventListener('click', e=>{ const b=e.target.closest('[data-hf]'); if(!b) return; fase=b.dataset.hf; $$('[data-hf]').forEach(x=>x.setAttribute('aria-pressed', x===b)); draw(); });
    $('#h-find').addEventListener('submit', e=>{ e.preventDefault(); const n=norm(e.target.querySelector('input').value.trim()); const r=[...P.COR.map(c=>[c.n,c.imoveis+' imóveis','Corretor']), ...P.IMOB.map(m=>[m.n,m.imoveis+' imóveis','Imobiliária'])].filter(x=>!n||norm(x[0]).includes(n)); $('#h-find-r').innerHTML = r.length ? r.slice(0,4).map(x=>`<a href="#busca" class="pt-find-i">${ic(x[2]==='Corretor'?'vc-busca-corretor':'vc-busca-imobiliaria','i-20')}<b>${esc(x[0])}</b><span>${x[2]} · ${x[1]}</span></a>`).join('') : `<p class="pt-empty">Ninguém com esse nome em ${esc(c.n)} ainda.</p>`; });
  }

  /* ======================= BUSCA ======================= */
  const TIPOS = ['Casa','Apartamento','Sobrado','Kitnet','Terreno','Chácara','Comercial'];
  function busca(){
    const S=T.S(), c=C();
    const html = `<section class="pt-wrap pt-bu">
      <h1 class="pt-bu-h">Explore e encontre sua futura casa em <b>${esc(c.n)}</b></h1>
      ${T.searchBar({cls:'pt-sb-line', q:S.q||S.bairro||'', fin:S.fin==='aluguel'?'aluguel':'venda'})}
      <button class="pt-adv" type="button" data-soon="A pesquisa avançada (mapa, comodidades e espaços) entra na próxima versão do protótipo.">Pesquisa avançada ${ic('i-arrow','i-12')}</button>
      <div class="pt-filters" id="bu-f">
        ${[['tipo','Tipo de imóvel'],['preco','Preço'],['quartos','Quartos e banheiros']].map(([k,l])=>`<div class="pt-fw"><button type="button" class="pt-fchip" data-fk="${k}" aria-expanded="false">${l}${ic('i-chev','i-12')}</button><div class="pt-pop" data-pop="${k}" hidden></div></div>`).join('')}
        ${['Área (m²)','Fase da obra','Mais filtros'].map(l=>`<button type="button" class="pt-fchip" data-soon="Esse filtro não faz parte deste protótipo.">${l}${ic('i-chev','i-12')}</button>`).join('')}
        <button type="button" class="pt-clear" id="bu-clear">Limpar filtros</button>
      </div>
      <div class="pt-bu-res"><h2 id="bu-n"></h2><label class="pt-sort">Ordenar<select id="bu-sort"><option value="rel">Mais relevantes</option><option value="new">Mais recentes</option><option value="pmin">Menor preço</option><option value="pmax">Maior preço</option></select></label></div>
      <div class="pt-tags" id="bu-tags"></div>
      <div id="bu-list"></div>
    </section>`;
    mount(html, {hdr:'light', nav:S.fin==='aluguel'?'alugar':'comprar', title:'Busca'});
    let sort='rel';
    const filtra = () => {
      let L = T.imoveis().filter(i=>(S.fin==='todos'||i.fin===S.fin));
      if(S.bairro) L=L.filter(i=>i.bairro===S.bairro);
      if(S.q){ const n=norm(S.q); const porTxt=L.filter(i=>norm(i.tit+' '+i.bairro+' '+i.tipo).includes(n)); L = porTxt.length ? porTxt : L; }
      if(S.tipos.length) L=L.filter(i=>S.tipos.includes(i.tipo));
      if(S.pmax) L=L.filter(i=>T.total(i)<=S.pmax);
      if(S.quartos) L=L.filter(i=>i.q>=S.quartos);
      if(sort==='new') L=L.slice().sort((a,b)=>a.dias-b.dias);
      if(sort==='pmin') L=L.slice().sort((a,b)=>T.total(a)-T.total(b));
      if(sort==='pmax') L=L.slice().sort((a,b)=>T.total(b)-T.total(a));
      return L;
    };
    const update = () => {
      const L=filtra(), lanc = S.fin==='venda' && !S.tipos.length ? T.lancs().filter(l=>!S.bairro||l.bairro===S.bairro).slice(0,4) : [];
      const qtxt = S.fin==='aluguel'?'para alugar':S.fin==='venda'?'à venda':'';
      $('#bu-n').innerHTML = `<b>${L.length} ${plural(L.length,'imóvel','imóveis')}</b> ${qtxt} em ${esc(S.bairro?S.bairro+', '+c.n:c.n)}`;
      const tags=[]; if(S.bairro) tags.push(['bairro',S.bairro]); if(S.q && !S.bairro) tags.push(['q','“'+S.q+'”']); S.tipos.forEach(t=>tags.push(['tipo|'+t,t])); if(S.pmax) tags.push(['pmax','Até '+brlK(S.pmax)]); if(S.quartos) tags.push(['quartos',S.quartos+'+ quartos']);
      $('#bu-tags').innerHTML = tags.map(([k,l])=>`<button type="button" class="pt-tagx" data-rm="${esc(k)}">${esc(l)} ${ic('i-x','i-12')}</button>`).join('');
      const bairroDiz = S.bairro || (L[0] && L[0].bairro) || c.bairros[0];
      const shown=L.slice(0,S.limit);
      let grid = lanc.map(cardLanc).join('') + shown.slice(0,8).map(i=>cardImovel(i)).join('');
      let rest = shown.slice(8).map(i=>cardImovel(i)).join('');
      $('#bu-list').innerHTML = (L.length||lanc.length ? `<div class="pt-grid4">${grid}</div>` : `<div class="pt-emptybox">${ic('i-search','i-24')}<b>Nada com esses filtros em ${esc(c.n)}.</b><p>Tire um filtro ou procure em outro bairro.</p></div>`)
        + (L.length>=4 ? dizem(bairroDiz, true) : '') + (rest?`<div class="pt-grid4">${rest}</div>`:'')
        + (L.length>S.limit ? `<div class="pt-center"><span class="pt-muted">Mostrando ${S.limit} de ${L.length}</span><button class="pt-btn pt-btn-out" type="button" id="bu-more">Carregar mais ${ic('i-chev','i-20')}</button></div>`:'');
      const mb=$('#bu-more'); if(mb) mb.addEventListener('click',()=>{ S.limit+=12; update(); });
    };
    const pop = k => {
      if(k==='tipo') return `<div class="pt-pop-b">${TIPOS.map(t=>`<label class="pt-check"><input type="checkbox" value="${t}" ${S.tipos.includes(t)?'checked':''} data-ftipo> ${t}</label>`).join('')}</div>`;
      if(k==='preco'){ const ops = S.fin==='aluguel' ? [1000,1500,2000,3000,5000] : [250000,400000,600000,900000,1500000].map(v=>T.escala(v,'venda')); return `<div class="pt-pop-b">${['',...ops].map(v=>`<label class="pt-check"><input type="radio" name="fp" value="${v}" ${String(S.pmax||'')===String(v)?'checked':''} data-fpreco> ${v?'Até '+brlK(v)+(S.fin==='aluguel'?'/mês':''):'Qualquer valor'}</label>`).join('')}</div>`; }
      return `<div class="pt-pop-b pt-pop-row">${[0,1,2,3,4].map(n=>`<button type="button" class="pt-chip" data-fq="${n}" aria-pressed="${S.quartos===n}">${n?n+'+':'Todos'}</button>`).join('')}</div>`;
    };
    const closePops = () => { $$('#bu-f .pt-pop').forEach(p=>p.hidden=true); $$('#bu-f [data-fk]').forEach(b=>b.setAttribute('aria-expanded','false')); };
    $('#bu-f').addEventListener('click', e=>{
      const b=e.target.closest('[data-fk]'); if(b){ const p=$(`[data-pop="${b.dataset.fk}"]`), open=!p.hidden; closePops(); if(!open){ p.innerHTML=pop(b.dataset.fk); p.hidden=false; b.setAttribute('aria-expanded','true'); } return; }
      const q=e.target.closest('[data-fq]'); if(q){ S.quartos=+q.dataset.fq; $$('[data-fq]').forEach(x=>x.setAttribute('aria-pressed', x===q)); update(); }
    });
    $('#bu-f').addEventListener('change', e=>{ if(e.target.matches('[data-ftipo]')){ S.tipos=$$('[data-ftipo]:checked').map(x=>x.value); update(); } if(e.target.matches('[data-fpreco]')){ S.pmax=+e.target.value||null; update(); } });
    const out = e=>{ if(!e.target.closest('#bu-f')) closePops(); }; document.addEventListener('click', out); VC.onCleanup(()=>document.removeEventListener('click', out));
    $('#bu-clear').addEventListener('click', ()=>{ const fin=S.fin; T.setS(Object.assign(T.S0(),{fin})); VC.render(); });
    $('#bu-tags').addEventListener('click', e=>{ const x=e.target.closest('[data-rm]'); if(!x) return; const [k,v]=x.dataset.rm.split('|'); if(k==='tipo') S.tipos=S.tipos.filter(t=>t!==v); else if(k==='bairro') S.bairro=null; else if(k==='q') S.q=''; else if(k==='pmax') S.pmax=null; else if(k==='quartos') S.quartos=0; update(); });
    $('#bu-sort').addEventListener('change', e=>{ sort=e.target.value; update(); });
    // muda Comprar/Alugar na própria barra e já atualiza
    $('.pt-sb-line').addEventListener('click', e=>{ const f=e.target.closest('[data-fin]'); if(f){ S.fin=f.dataset.fin; S.pmax=null; update(); } });
    update();
  }

  /* "O que dizem os moradores" (Figma: busca e imóvel) */
  function dizem(bairro, wide){
    const g = T.bairroG(bairro), s=bslug(g);
    return `<section class="pt-diz ${wide?'wide':''}"><div class="pt-box-h">${ic('i-chat','i-24')}<div><h3>O que dizem os moradores de ${esc(bairro)}</h3><p>Avaliações de quem mora ou frequenta o bairro, revisadas pela equipe ValeCasa</p></div></div>
      <div class="pt-diz-r">${P.DIZEM.map(d=>`<article class="pt-dz ${d.cor}"><header>${img(d.foto,d.n)}<div><b>${esc(d.n)}</b><span>${d.perfil} · ${d.ha}</span></div></header><p>“${esc(d.txt)}”</p>
        <footer><button type="button" class="pt-like" data-like aria-pressed="false">${ic('i-heart','i-20')}<span>${d.likes}</span></button><button type="button" class="pt-linkish" data-soon="Obrigado. A equipe ValeCasa vai revisar esse relato.">Denunciar</button></footer><time>12/05/2026</time></article>`).join('')}</div>
      <div class="pt-diz-f"><a class="pt-btn pt-btn-out pt-btn-sm" href="#bairro-${s}/perguntas">${ic('i-chat','i-20')}Perguntar a quem mora</a><a class="pt-btn pt-btn-sun" href="#avaliar-${s}">Conhece bem o bairro? Avalie também!</a><a class="pt-more" href="#bairro-${s}">Ver tudo sobre ${esc(bairro)} ${ic('i-arrow','i-20')}</a></div></section>`;
  }
  document.addEventListener('click', e=>{ const l=e.target.closest('[data-like]'); if(!l) return; const on=l.getAttribute('aria-pressed')!=='true'; l.setAttribute('aria-pressed',on); const n=l.querySelector('span'); n.textContent=+n.textContent+(on?1:-1); });

  /* mapa ilustrativo (mesmo traço do mapa do protótipo anterior) */
  function mapa(seed, modo='mapa', label=''){
    const r=R(seed), pts=[...Array(7)].map(()=>[40+r()*720, 30+r()*300]);
    const camada = modo==='escolas' ? pts.slice(0,4).map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="15" fill="#fff" stroke="var(--vc-purple-600)" stroke-width="2"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vc-purple-600)">${'EMEF'[i]||'E'}</text></g>`).join('')
      : modo==='enchentes' ? `<path d="M0 290 C 160 250, 300 330, 470 300 S 700 250, 800 280 V 360 H 0Z" fill="#6FA8FF" opacity=".35"/><text x="24" y="340" font-size="13" fill="#1F4F8F" font-weight="600">Área com risco mapeado de alagamento</text>`
      : modo==='crime' ? pts.slice(0,5).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${30+i*8}" fill="${i<2?'#E5483B':'#F5B400'}" opacity=".18"/>`).join('')+`<text x="24" y="340" font-size="13" fill="#7A2E2E" font-weight="600">Registros de ocorrências dos últimos 12 meses (dados públicos)</text>` : '';
    return `<svg class="pt-map" viewBox="0 0 800 360" role="img" aria-label="Mapa ilustrativo ${esc(label)}">
      <rect width="800" height="360" fill="var(--map-bg)"/>
      ${[...Array(12)].map((_,i)=>`<rect x="${(i%6)*135+20}" y="${Math.floor(i/6)*170+20}" width="${100+r()*20}" height="${120+r()*25}" rx="6" fill="var(--map-land)"/>`).join('')}
      <path d="M-10 250 C 150 210, 260 300, 420 260 S 640 170, 810 210" stroke="var(--map-water)" stroke-width="22" fill="none"/>
      <path d="M0 150 H800 M260 0 V360 M560 0 C 540 120, 600 240, 580 360 M0 60 L800 120" stroke="var(--map-road-edge)" stroke-width="12" fill="none"/>
      <path d="M0 150 H800 M260 0 V360 M560 0 C 540 120, 600 240, 580 360 M0 60 L800 120" stroke="var(--map-road)" stroke-width="8" fill="none"/>
      <path d="M680 0 L 520 360" stroke="#F5C04A" stroke-width="7" fill="none" opacity=".8"/>
      ${camada}
      <circle cx="400" cy="175" r="64" fill="var(--vc-purple-600)" opacity=".12" stroke="var(--vc-purple-600)" stroke-dasharray="5 5"/>
      <g transform="translate(400 175)"><circle r="10" fill="var(--vc-purple-600)" stroke="#fff" stroke-width="3"/></g>
    </svg>`;
  }

  /* ======================= IMÓVEL ======================= */
  const FOTO_AN = {c1:'p-marcia', c2:'p-joao', c3:'p-cecilia', c5:'p-rapaz'};
  function avatar(an){ const a=D.corretores[an]||D.corretores.prop; return FOTO_AN[an] ? img(FOTO_AN[an], a.n, 'pt-av') : `<span class="pt-av pt-av-i" style="--c:${a.cor}">${esc(a.n.split(' ').map(w=>w[0]).slice(0,2).join(''))}</span>`; }
  function imovelPage(m){
    const im=T.imovel(m[1]); if(!im){ VC.go('busca'); return; } T.visto(im.id);
    const c=C(), an=D.corretores[im.an]||D.corretores.prop, s=bslug(im.bairroG), g=D.bairros.find(b=>b.n===im.bairroG)||D.bairros[0];
    const m2 = im.a ? Math.round(im.preco/im.a) : 0, m2b = T.escala(g.m2,'venda'), m2c = T.escala(3900,'venda');
    const dif = (a,b) => { const p=Math.round((a/b-1)*100); return `${ic(p>=0?'i-arrow-up':'i-arrow-down','i-12')}${Math.abs(p)}% ${p>=0?'acima':'abaixo'} da média`; };
    const F = im.fotos.length>=5 ? im.fotos : im.fotos.concat(['im-cozinha','im-quintal','im-sala-estar','im-quarto']).slice(0,5);
    const fin = im.fin==='aluguel';
    const box = (n,l,i) => `<div class="pt-at">${ic(i,'i-24')}<b>${n}</b><span>${l}</span></div>`;
    const desc = im.desc || `${im.nota} ${im.tipo==='Apartamento'?'Apartamento':'Imóvel'} com ${im.q?im.q+' '+plural(im.q,'quarto','quartos'):''}${im.s?', '+im.s+' '+plural(im.s,'suíte','suítes'):''}${im.a?', '+im.a+' m² de área útil':''}. ${im.esp&&im.esp.length?'Tem '+im.esp.slice(0,4).join(', ').toLowerCase()+'.':''} Visitas com hora marcada, direto com ${an.n.split(' ')[0]}.`;
    const perto = T.imoveis().filter(i=>i.id!==im.id && i.fin===im.fin).sort((a,b)=>(b.bairroG===im.bairroG)-(a.bairroG===im.bairroG)).slice(0,8);
    const html = `<div class="pt-wrap pt-im">
      <div class="pt-gal">${F.slice(0,5).map((f,i)=>`<button type="button" class="pt-gal-i ${i?'':'big'}" data-foto="${i}" aria-label="Abrir foto ${i+1}">${img(f, im.tit)}</button>`).join('')}<button type="button" class="pt-gal-all" data-foto="0">${ic('i-photo','i-20')}Ver as ${im.fotos.length} fotos</button></div>
      <div class="pt-im-g">
        <div class="pt-im-main">
          <span class="pt-eyebrow c">${esc(im.tipo)} · ${fin?'Aluguel':'Venda'}</span>
          <h1>${esc(im.tit)}</h1>
          <p class="pt-im-loc">${esc(c.n)}, ${esc(im.bairro)}</p>
          ${im.tipo==='Terreno' ? `<div class="pt-ats">${box(th(im.at),'m² de terreno','i-area')}</div>` : `<div class="pt-ats">${im.q?box(im.q,plural(im.q,'quarto','quartos'),'i-bed'):''}${im.s?box(im.s,plural(im.s,'suíte','suítes'),'i-bed'):''}${im.b?box(im.b,plural(im.b,'banheiro','banheiros'),'i-bath'):''}${im.v?box(im.v,plural(im.v,'vaga','vagas'),'i-car'):''}<div class="pt-at pt-at2"><em>Área</em><div><b>${im.a}</b><span>construída</span></div>${im.at?`<div><b>${im.at}</b><span>total</span></div>`:''}</div></div>`}
          <section class="pt-im-sec" id="end"><h2 class="pt-h-ic">${ic('i-pin','i-24')}Endereço</h2>
            <p class="pt-addr">${esc(im.bairro)}, ${esc(c.n)} <span class="pt-approx">${ic('i-pin','i-12')}Localização aproximada</span></p>
            <div class="pt-tabs" id="im-map-t" role="tablist">${[['mapa','Mapa'],['street','StreetView'],['escolas','Escolas'],['enchentes','Enchentes'],['crime','Criminalidade']].map(([k,l],i)=>`<button type="button" role="tab" data-mt="${k}" aria-selected="${!i}">${l}</button>`).join('')}</div>
            <div class="pt-mapbox" id="im-map">${mapa(im.id, 'mapa', im.bairro)}</div>
          </section>
          <h2 class="pt-h2">Detalhes do imóvel</h2>
          <section class="pt-box"><div class="pt-box-h">${ic('i-sparkle','i-24')}<div><h3>Comodidades</h3><p>Os itens que dão conforto e praticidade</p></div></div>
            <ul class="pt-coms">${im.com.map(k=>{ const x=VC.com?VC.com(k):{n:k,i:'vc-'+k}; return `<li>${ic(x.i,'i-20')}${esc(x.n)}</li>`; }).join('')}</ul></section>
          <section class="pt-box"><div class="pt-box-h">${ic('i-photo','i-24')}<div><h3>Descrição</h3><p>O que o anunciante conta sobre o imóvel</p></div></div><p class="pt-desc">${esc(T.reescreve(desc))}</p></section>
          <h2 class="pt-h2">Bairro</h2>
          <section class="pt-box"><div class="pt-box-h">${ic('i-chart','i-24')}<div><h3>Mercado em ${esc(im.bairro)}</h3><p>Como estão os preços de venda na região</p></div></div>
            <div class="pt-seg pt-seg-s" id="im-mk" role="group"><button type="button" data-mk="media" aria-pressed="true">Média</button><button type="button" data-mk="hist" aria-pressed="false">Histórico</button></div>
            <div id="im-mk-b"></div>
            <p class="pt-note">Medianas de preços anunciados de casas e apartamentos para venda no ValeCasa (não são valores de venda fechada). Atualizado diariamente.</p></section>
          ${dizem(im.bairro)}
          <section class="pt-box"><div class="pt-box-h">${ic('i-clock','i-24')}<div><h3>Histórico de preço e IPTU</h3><p>Registrado pelo ValeCasa desde 06/11/2026</p></div></div>
            <table class="pt-tbl"><thead><tr><th>Data</th><th>Evento</th><th class="r">Preço</th><th class="r">Variação</th></tr></thead><tbody>
            ${im.antes?`<tr><td>02/10/2026</td><td>Anunciado para ${fin?'aluguel':'venda'}</td><td class="r">${brl(im.antes)}</td><td class="r">—</td></tr><tr><td><b>06/11/2026</b></td><td>Baixou o preço</td><td class="r">${brl(im.preco)}</td><td class="r pt-down">−${Math.round((1-im.preco/im.antes)*100)}%</td></tr>`:`<tr><td><b>06/11/2026</b></td><td>Anunciado para ${fin?'aluguel':'venda'}</td><td class="r">${brl(im.preco)}</td><td class="r">—</td></tr>`}</tbody></table>
            <h4 class="pt-mini">IPTU informado</h4>
            <table class="pt-tbl"><thead><tr><th>Ano</th><th class="r">IPTU</th><th class="r">Variação</th></tr></thead><tbody><tr><td>2026</td><td class="r">${brl(im.iptu)}${fin?'/mês':'/ano'}</td><td class="r">—</td></tr></tbody></table></section>
          <section class="pt-box"><div class="pt-box-h">${ic('i-doc','i-24')}<div><h3>Ficha técnica</h3><p>Todas as informações cadastradas pelo anunciante</p></div></div>
            <div class="pt-ficha"><dl><dt class="h">Características</dt>${[['Tipo',im.tipo],['Finalidade',fin?'Aluguel':'Venda'],['Quartos',im.q],['Suítes',im.s],['Banheiros',im.b],['Vagas de garagem',im.v],['Área útil',im.a?im.a+' m²':'—'],['Área total',im.at?im.at+' m²':'—']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
            <dl><dt class="h">Valores</dt>${[[fin?'Aluguel':'Venda', brl(im.preco)+(fin?'/mês':'')],['Condomínio',im.cond?brl(im.cond)+'/mês':'—'],['IPTU',im.iptu?brl(im.iptu)+(fin?'/mês':'/ano'):'—']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
          <section class="pt-box"><div class="pt-box-h">${ic('i-star','i-24 pt-sun')}<div><h3>Avalie o anúncio</h3><p>Sua nota ajuda outras pessoas a encontrar bons anúncios</p></div></div>
            <div class="pt-rate"><div><b>Qualidade do anúncio</b><span class="pt-stars-in" data-rate>${[1,2,3,4,5].map(i=>`<button type="button" data-st="${i}" aria-label="${i} estrelas">${ic('i-star')}</button>`).join('')}</span></div>
            <div><b>O imóvel</b><span class="pt-stars-in" data-rate>${[1,2,3,4,5].map(i=>`<button type="button" data-st="${i}" aria-label="${i} estrelas">${ic('i-star')}</button>`).join('')}</span></div></div>
            <label class="pt-field"><span>Alguma observação sobre o anúncio?</span><div class="pt-row"><input placeholder="Ex.: fotos ruins, poucas informações" id="im-obs"><button class="pt-btn pt-btn-green" type="button" id="im-obs-go">Enviar</button></div></label>
            <button class="pt-linkish c" type="button" data-soon="Obrigado! A equipe ValeCasa vai conferir esse anúncio.">Viu algo errado neste anúncio? Avisa a gente.</button></section>
        </div>
        <aside class="pt-im-side"><div class="pt-pcard">
          <div class="pt-pc-tot"><span>${fin?'Total':im.tipo==='Terreno'?'Valor':'Venda'}</span><b>${fin?brl(T.total(im))+'/mês':brl(im.preco)}</b></div>
          <dl class="pt-pc-l">${fin?[['Aluguel',im.preco],['Condomínio',im.cond],['IPTU',im.iptu],['Seguro incêndio',Math.round(im.preco*.012)]].map(([a,b])=>`<div><dt>${a}</dt><dd>${brl(b)}</dd></div>`).join(''):[['Condomínio',im.cond?brl(im.cond)+'/mês':'—'],['IPTU/ano',im.iptu?brl(im.iptu):'—'],['R$/m²',m2?brl(m2):'—']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
          <div class="pt-pc-an">${avatar(im.an)}<div><b>${esc(an.n)}</b><span>${esc(an.tipo)} · ${esc(an.creci)}</span></div></div>
          <button class="pt-btn pt-btn-green pt-btn-block" type="button" data-contato="${esc(im.tit)}" data-sub="${esc(an.n)}">Entrar em contato ${ic('i-arrow','i-20')}</button>
          <button class="pt-btn pt-btn-out pt-btn-block" type="button" data-soon="Abriria o WhatsApp de ${esc(an.n.split(' ')[0])} com a mensagem pronta.">Chamar no WhatsApp ${ic('i-wa','i-20')}</button>
          </div>
          <div class="pt-pc-acts">${T.favBtn('i:'+im.id,'pt-btn pt-btn-out pt-btn-sm pt-favtxt').replace('</button>','Salvar</button>')}<button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-share>${ic('i-share','i-20')}Compartilhar</button></div>
          <button class="pt-linkish c" type="button" data-soon="Obrigado! A equipe ValeCasa vai conferir esse anúncio.">Viu algo errado neste anúncio? Avisa a gente.</button>
        </aside>
      </div>
      <section class="pt-ask"><h2 class="pt-h-ic">${ic('i-megaphone','i-24')}Pergunte ao corretor</h2><p>Todos os comentários e respostas são públicos e passam pela moderação do ValeCasa.</p>
        <div class="pt-chat" id="im-chat">
          <div class="pt-msg me"><span>${fin?'É preciso fiador?':'Aceita financiamento?'}</span><small>Marcos Alberto, 20/10/26 19h37</small></div>
          <div class="pt-msg an">${avatar(im.an)}<div><span>${fin?'Olá, não é necessário fiador para alugar este imóvel. Obrigado!':'Aceita sim! O imóvel está com a documentação em dia para financiar.'}</span><small>Anunciante, 21/10/26 8h19</small></div></div>
          <div class="pt-msg me"><span>Moro nesse bairro há 18 anos e é extremamente silencioso, realmente.</span><small>Vinicius Alves, 27/10/26 9h31</small></div>
        </div>
        <form class="pt-row" id="im-ask"><input placeholder="Ex.: o portão é automático? É necessário fiador?" aria-label="Sua pergunta"><button class="pt-btn pt-btn-green" type="submit">Perguntar</button></form></section>
      <section class="pt-sec"><h2 class="pt-h2">Preço e contato</h2>
        <div class="pt-pricebar"><div class="pt-pb-an"><small>Anúncio criado por</small>${avatar(im.an)}<b>${esc(an.n)}</b><span class="pt-pb-tag">${esc(an.tipo)}</span></div>
          <div class="pt-pb-r"><span class="pt-eyebrow g">${fin?'Aluguel':'Venda'} · ${esc(im.tipo)}</span><div class="pt-pb-v"><b>${fin?'Total por mês':'Valor de venda'}</b><strong>${fin?brl(T.total(im)):brl(im.preco)}</strong></div><div class="pt-pb-v sm"><span>${fin?'Aluguel + condomínio + IPTU':'IPTU'}</span><span>${fin?breakTxt(im):brl(im.iptu)}</span></div>
          <div class="pt-pb-acts"><button class="pt-btn pt-btn-lilac" type="button" data-share>${ic('i-share','i-20')}Enviar para alguém</button><button class="pt-btn pt-btn-green" type="button" data-contato="${esc(im.tit)}" data-sub="${esc(an.n)}">Entrar em contato ${ic('i-arrow','i-20')}</button><button class="pt-round" type="button" aria-label="WhatsApp" data-soon="Abriria o WhatsApp do anunciante.">${ic('i-wa','i-24')}</button></div></div></div>
        <div class="pt-meta">Última verificação de atualização há ${im.dias} ${plural(im.dias,'dia','dias')} · publicado em 06/11/2026<br>Anúncio de <b>${esc(an.n)}</b><br>Fonte: integração automática com o sistema do anunciante<br>Código ValeCasa: ${7810000+im.id} · código do anunciante: ${6000+im.id}</div></section>
      <section class="pt-sec">${secH('Imóveis perto deste', `Em ${esc(im.bairro)} e arredores`)}${rail('im-perto', perto.map(i=>cardImovel(i)).join(''), 'pt-rail-4')}</section>
    </div>`;
    mount(html, {hdr:'light', nav:fin?'alugar':'comprar', title:im.tit});
    // mercado
    const mk = k => k==='media'
      ? `<div class="pt-stats3"><div><span>${im.tipo==='Terreno'?'Este terreno':'Este imóvel'}</span><b>${m2?brl(m2)+'/m²':'—'}</b>${m2?`<em>${dif(m2,m2b)} do bairro</em>`:''}</div><div><span>Média do bairro</span><b>${brl(m2b)}/m²</b><em>${dif(m2b,m2c)} da cidade</em></div><div class="pt-stat-c"><span>R$/m² média<br><b>${esc(c.n)}</b></span><b>${brl(m2c)}/m²</b></div></div>`
      : (()=>{ const r=R(im.id), v=[...Array(12)].map((_,i)=>m2b*(.9+i*.012+r()*.03)), mx=Math.max(...v), mn=Math.min(...v); const pts=v.map((y,i)=>`${30+i*60},${170-(y-mn)/(mx-mn||1)*130}`).join(' ');
          return `<svg class="pt-chart" viewBox="0 0 720 200" role="img" aria-label="Preço médio do m² no bairro nos últimos 12 meses"><polyline points="${pts}" fill="none" stroke="var(--vc-purple-600)" stroke-width="3"/>${v.map((y,i)=>`<circle cx="${30+i*60}" cy="${170-(y-mn)/(mx-mn||1)*130}" r="4" fill="var(--vc-purple-600)"/>`).join('')}${['dez','fev','abr','jun','ago','out'].map((t,i)=>`<text x="${30+i*120}" y="195" font-size="12" fill="var(--ink-3)">${t}</text>`).join('')}</svg>`; })();
    $('#im-mk-b').innerHTML = mk('media');
    $('#im-mk').addEventListener('click', e=>{ const b=e.target.closest('[data-mk]'); if(!b) return; $$('[data-mk]').forEach(x=>x.setAttribute('aria-pressed', x===b)); $('#im-mk-b').innerHTML=mk(b.dataset.mk); });
    $('#im-map-t').addEventListener('click', e=>{ const b=e.target.closest('[data-mt]'); if(!b) return; $$('[data-mt]').forEach(x=>x.setAttribute('aria-selected', x===b)); $('#im-map').innerHTML = b.dataset.mt==='street' ? `<div class="pt-street">${img('cid-rua-sol','Vista da rua')}<span>${ic('i-eye','i-20')} Vista aproximada da rua · ${esc(im.bairro)}</span></div>` : mapa(im.id, b.dataset.mt, im.bairro); });
    $$('.pt-gal [data-foto]').forEach(b=>b.addEventListener('click',()=>T.fotos(im.fotos, +b.dataset.foto, im.tit)));
    $$('[data-rate]').forEach(g=>g.addEventListener('click', e=>{ const b=e.target.closest('[data-st]'); if(!b) return; const n=+b.dataset.st; $$('[data-st]',g).forEach(x=>x.classList.toggle('on', +x.dataset.st<=n)); }));
    $('#im-obs-go').addEventListener('click',()=>{ $('#im-obs').value=''; VC.toast('Obrigado! Sua avaliação ajuda a melhorar os anúncios.'); });
    $('#im-ask').addEventListener('submit', e=>{ e.preventDefault(); const i=e.target.querySelector('input'), t=i.value.trim(); if(!t) return; $('#im-chat').insertAdjacentHTML('beforeend', `<div class="pt-msg me new"><span>${esc(t)}</span><small>Você, agora · aguardando moderação</small></div>`); i.value=''; });
  }
  const breakTxt = im => [im.preco,im.cond,im.iptu].filter(Boolean).map(brl).join(' + ');

  /* ======================= SIMULADOR (lançamentos) ======================= */
  function simHTML(id, valor, meses){
    const row = (k,l,min,max,step,v,help) => `<div class="pt-sim-row"><div class="pt-sim-rh"><b>${l}</b><span data-o="${k}"></span></div><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-k="${k}" aria-label="${l}">${help?`<small>${help}</small>`:''}</div>`;
    return `<div class="pt-sim" id="${id}"><div class="pt-sim-l">
      ${row('v','Valor do imóvel',150000,1500000,1000,valor)}
      ${row('s','Sinal na assinatura',5,30,1,10,'Pago à vista quando você assina o contrato.')}
      ${row('o','Pago durante a obra',0,40,1,20,'Dividido em parcelas mensais até as chaves.')}
      ${row('m','Meses até as chaves',6,48,1,meses)}</div>
      <div class="pt-sim-r"><span>Parcela mensal durante a obra</span><div class="pt-sim-big"><b data-o="parc"></b><small>/mês</small></div>
        <div class="pt-sim-bar"><i class="y"></i><i class="g"></i><i class="p"></i></div>
        <ul><li><i class="y"></i><div><b>Sinal na assinatura</b><small data-o="s2"></small></div><b data-o="sv"></b></li><li><i class="g"></i><div><b>Parcelas da obra</b><small data-o="o2"></small></div><b data-o="ov"></b></li><li><i class="p"></i><div><b>Financiamento na entrega</b><small data-o="f2"></small></div><b data-o="fv"></b></li></ul>
        <p>Simulação ilustrativa. Durante a obra as parcelas são corrigidas pelo INCC; depois das chaves, pela taxa do banco (aqui, 11,5% ao ano em 30 anos).</p></div></div>`;
  }
  function simBind(root){
    const g = k => +$(`[data-k="${k}"]`,root).value, o = (k,t) => { const e=$(`[data-o="${k}"]`,root); if(e) e.textContent=t; };
    const up = () => {
      const v=g('v'), s=g('s'), ob=g('o'), m=g('m'), sv=v*s/100, ov=v*ob/100, fv=v-sv-ov, parc=ov/m, i=Math.pow(1.115,1/12)-1, pmt=fv*i/(1-Math.pow(1+i,-360));
      o('v',brl(v)); o('s',`${s}% · ${brl(sv)}`); o('o',`${ob}% · ${brl(ov)}`); o('m',`${m} meses`);
      o('parc',brl(parc)); o('sv',brl(sv)); o('s2',`${s}% do valor`); o('ov',`${m} × ${brl(parc)}`); o('o2',`${ob}% do valor, ${brl(ov)} no total`); o('fv',brl(fv)); o('f2',`Parcela do banco estimada em ${brl(pmt)}/mês`);
      const bar=$('.pt-sim-bar',root).children; bar[0].style.flex=s; bar[1].style.flex=ob||.001; bar[2].style.flex=100-s-ob;
      $$('input[type=range]',root).forEach(r=>r.style.setProperty('--p', ((r.value-r.min)/(r.max-r.min)*100)+'%'));
    };
    root.addEventListener('input', up); up();
  }

  /* ======================= LANÇAMENTOS ======================= */
  function lancamentos(){
    const c=C(), L=T.lancs();
    const html = `<section class="pt-lhero"><div class="pt-lhero-bg">${img('cid-serra','')}</div><div class="pt-wrap pt-lhero-in">
        <span class="pt-tag-l">Lançamento</span><h1>Lançamentos em ${esc(c.n)}</h1><p>Uma área só para imóveis novos: na planta, em obras ou prontos para morar.</p></div></section>
      <div class="pt-wrap">
        <div class="pt-ltabs" role="group" aria-label="Tipo">${[['','Todos','i-search'],['Casas','Casas','vc-tipo-casa'],['Apartamentos','Apartamentos','vc-tipo-apartamento'],['Loteamentos','Loteamentos','vc-tipo-terreno-lote']].map(([k,l,i],j)=>`<button type="button" data-lt="${k}" aria-pressed="${!j}">${ic(i,'i-24')}<b>${l}</b></button>`).join('')}</div>
        <form class="pt-lsearch" id="l-s"><label class="pt-input">${ic('i-pin','i-20')}<input placeholder="Bairro, rua ou nome do empreendimento" aria-label="Bairro, rua ou nome do empreendimento"></label><button class="pt-btn pt-btn-green" type="submit">Buscar ${ic('i-search','i-20')}</button></form>
        <div class="pt-bu-res"><h2 id="l-n"></h2><label class="pt-sort">Ordenar<select id="l-sort"><option value="new">Mais recentes</option><option value="pmin">Menor preço</option><option value="ent">Entrega mais próxima</option></select></label></div>
        <div class="pt-chips" id="l-fase">${[['','Todas as fases'],['planta','Lançamento'],['breve','Breve lançamento'],['obras','Em obras'],['pronto','Pronto para morar']].map(([k,l],i)=>`<button type="button" class="pt-chip" data-lf="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
        <div id="l-list"></div>
      </div>
      <section class="pt-tl"><div class="pt-wrap"><span class="pt-eyebrow">Linha do tempo</span><h2>Quando cada um fica pronto</h2><p>Planeje a mudança pela data de entrega das chaves. Clique no nome para abrir o empreendimento.</p>
        <div class="pt-tl-box">${timeline(L)}</div></div></section>
      <section class="pt-sec pt-wrap"><span class="pt-eyebrow">Simulador</span><h2 class="pt-h2">Quanto fica a parcela na planta?</h2><p class="pt-lead">Na compra na planta você paga um sinal, parcelas mensais durante a obra e financia o resto quando recebe as chaves.</p>
        ${simHTML('l-sim', T.escala(412000,'venda'), 24)}</section>`;
    mount(html, {hdr:'over', nav:'lancamentos', title:'Lançamentos'});
    let tipo='', fase='', q='', sort='new', lim=12;
    const draw = () => {
      let X=L.filter(l=>(!tipo||l.tipo===tipo)&&(!fase||l.fase===fase)&&(!q||norm(l.nome+' '+l.bairro).includes(q)));
      if(sort==='pmin') X=X.slice().sort((a,b)=>a.preco-b.preco); if(sort==='ent') X=X.slice().sort((a,b)=>(a.ent[0]*12+a.ent[1])-(b.ent[0]*12+b.ent[1]));
      $('#l-n').innerHTML = `<b>${X.length} ${plural(X.length,'lançamento','lançamentos')}</b> em ${esc(c.n)}`;
      const a=X.slice(0,Math.min(lim,8)), b=X.slice(8,lim);
      $('#l-list').innerHTML = X.length ? `<div class="pt-grid4">${a.map(cardLanc).join('')}</div>${X.length>4?`<div class="pt-sec-ad">${ad()}</div>`:''}${b.length?`<div class="pt-grid4">${b.map(cardLanc).join('')}</div>`:''}${X.length>lim?`<div class="pt-center"><span class="pt-muted">Mostrando ${lim} de ${X.length} lançamentos</span><button class="pt-btn pt-btn-out" id="l-more" type="button">Carregar mais ${ic('i-chev','i-20')}</button></div>`:''}`
        : `<div class="pt-emptybox">${ic('i-building','i-24')}<b>Nenhum lançamento com esses filtros em ${esc(c.n)}.</b><p>Tente outra fase ou outro tipo.</p></div>`;
      const m=$('#l-more'); if(m) m.addEventListener('click',()=>{ lim+=8; draw(); });
    };
    $('.pt-ltabs').addEventListener('click', e=>{ const b=e.target.closest('[data-lt]'); if(!b) return; tipo=b.dataset.lt; $$('[data-lt]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); });
    $('#l-fase').addEventListener('click', e=>{ const b=e.target.closest('[data-lf]'); if(!b) return; fase=b.dataset.lf; $$('[data-lf]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); });
    $('#l-s').addEventListener('submit', e=>{ e.preventDefault(); q=norm(e.target.querySelector('input').value.trim()); draw(); });
    $('#l-sort').addEventListener('change', e=>{ sort=e.target.value; draw(); });
    draw(); simBind($('#l-sim'));
  }
  function timeline(L){
    const a0=2026, anos=4, pos = ([a,m]) => ((a-a0)*12+(m-1))/(anos*12)*100;
    const X = L.filter(l=>l.ent[0]>=a0 && l.ent[0]<a0+anos).sort((a,b)=>pos(a.ent)-pos(b.ent));
    return `<div class="pt-tl-track">${[0,1,2,3].map(i=>`<span class="pt-tl-y" style="left:${i*25}%">${a0+i}</span>`).join('')}
      <span class="pt-tl-today" style="left:${pos(HOJE)}%"><b>Hoje · ${mesAno(HOJE)}</b></span>
      ${X.map((l,i)=>{ const p=pos(l.ent), done=pos(l.ent)<=pos(HOJE), up=i%2===0, lv=Math.floor(i/2)%3; return `<a class="pt-tl-m ${up?'up':'dn'} lv${lv} ${done?'done':''}" href="#lancamento-${l.id}" style="left:${p}%"><i></i><span><b>${esc(l.nome)}</b><small>${done?'Entregue em':'Entrega'} ${mesAno(l.ent)}</small></span></a>`; }).join('')}</div>`;
  }

  /* ======================= LANÇAMENTO (anúncio) ======================= */
  function lancamentoPage(m){
    const l=T.lanc(m[1]); if(!l){ VC.go('lancamentos'); return; }
    const c=C(), cons=P.CONS[l.cons], g=D.bairros[l.b], s=bslug(g.n);
    const apto=P.AREAS.apto, cond=P.AREAS.cond, all=[[l.foto,'Fachada']].concat(apto,cond);
    const meses = Math.max(6, (l.ent[0]-HOJE[0])*12+(l.ent[1]-HOJE[1]));
    const pct = {pronto:100, obras:l.id.length%2?42:63, planta:6, breve:0}[l.fase];
    const etapas = [['Fundação',Math.min(100,pct*2.6)],['Estrutura',Math.min(100,pct*1.55)],['Alvenaria',Math.max(0,Math.min(100,pct*1.2-20))],['Instalações',Math.max(0,Math.min(100,pct-32))],['Acabamento',Math.max(0,pct-60)*2.5]].map(([n,v])=>[n,Math.round(Math.min(100,v))]);
    const metr = l.ar.split(/ a | e /).map(x=>+x).filter(Boolean); const plantas=[...new Set([metr[0], metr[0]&&metr[1]?Math.round((metr[0]*2+metr[1])/3):0, metr[1]&&Math.round((metr[0]+metr[1]*2)/3), metr[1]].filter(Boolean))];
    const sim = P.L.filter(x=>x.id!==l.id); const semelh = T.lancs().filter(x=>x.id!==l.id).sort((a,b)=>Math.abs(a.preco-l.preco)-Math.abs(b.preco-l.preco)).slice(0,4);
    const anunciante = P.IMOB[l.id.length%P.IMOB.length];
    const coms = ['varanda-gourmet','closet','piso-frio','armario-embutido','cozinha-americana','vista-panoramica','ar-condicionado','lavabo'];
    const comsC = ['piscina','academia','playground','espaco-gourmet','portaria-24h','elevador','bicicletario','sauna','brinquedoteca','pet-place'];
    const carousel = (id, L) => `<div class="pt-car" id="${id}"><div class="pt-tabs pt-tabs-c" role="tablist"><button type="button" aria-selected="true">${ic('i-photo','i-20')}Galeria</button><button type="button" data-soon="O tour virtual 360° abre aqui no site final.">${ic('i-tour','i-20')}Tour virtual</button><button type="button" data-soon="O vídeo do empreendimento abre aqui no site final.">${ic('i-video','i-20')}Vídeo</button></div>
      <div class="pt-car-st"><button class="pt-round" type="button" data-cv="-1" aria-label="Foto anterior">${ic('i-chev-l','i-20')}</button><figure>${img(L[0][0],L[0][1])}<button type="button" class="pt-expand" aria-label="Tela cheia" data-cfull>${ic('i-expand','i-20')}</button></figure><button class="pt-round" type="button" data-cv="1" aria-label="Próxima foto">${ic('i-chev-r','i-20')}</button></div>
      <p class="pt-car-cap"><b>${esc(L[0][1])}</b> <span>1 de ${L.length}</span></p></div>`;
    const html = `<div class="pt-wrap pt-la">
      <div class="pt-la-hero">${img(l.lote?'cid-arvores':l.tipo==='Casas'?l.foto:['lz-varanda','lz-living-serra','lz-piscina','lz-rooftop','lz-cobertura','lz-salao'][P.L.findIndex(x=>x.id===l.id)%6], l.nome)}${T.consLogo(l.cons,'pt-cons big')}<div class="pt-la-acts"><button class="pt-round w" type="button" data-share aria-label="Compartilhar">${ic('i-share','i-20')}</button>${T.favBtn('l:'+l.id,'pt-round w')}</div>
        <button class="pt-btn pt-btn-white pt-btn-sm pt-la-all" type="button" data-lfoto="0">Ver as ${all.length} fotos ${ic('i-photo','i-20')}</button><button class="pt-round w pt-la-exp" type="button" data-lfoto="0" aria-label="Tela cheia">${ic('i-expand','i-20')}</button></div>
      <div class="pt-im-g">
        <div class="pt-im-main">
          <nav class="pt-crumbs" aria-label="Você está em"><a href="#inicio">${esc(c.n)}</a>›<a href="#bairro-${s}">${esc(l.bairro)}</a>›<a href="#lancamentos">Lançamentos</a>›<span>${l.tipo==='Casas'?'Casa':l.lote?'Loteamento':'Apartamento'}</span></nav>
          <span class="pt-tag-l">Lançamento</span><h1 class="pt-la-n">${esc(l.nome)}</h1><p class="pt-la-sl">${esc(l.slogan)}</p>
          <a class="pt-loc lg" href="#bairro-${s}">${ic('i-pin','i-20')}${esc(l.rua||'Rua Doutor Martiniano')}, ${esc(l.bairro)} · ${esc(c.n)}</a>
          <div class="pt-ats sm">${[['i-crane',FASE[l.fase].replace(' para morar',''),'Fase'],...(l.lote?[['i-area',l.ar+' m²','Lotes']]:[['i-bed',l.q,'Quartos'],['i-bed','até 2','Suítes'],['i-bath',l.q.includes('4')?'3':'2','Banheiros'],['i-car',l.v.replace(/ vagas?/,'').replace('sem','0'),'Vagas'],['i-area',l.ar.replace(' a ','–')+' m²','Área']])].map(([i,b,s])=>`<div class="pt-at">${ic(i,'i-20')}<b>${esc(b)}</b><span>${s}</span></div>`).join('')}</div>
          <h2 class="pt-h3">Navegue pelo empreendimento</h2>
          <div class="pt-nav3">${[['la-apto',apto[0][0],l.lote?'Os lotes':'O apartamento'],['la-cond',cond[0][0],'O condomínio'],['la-reg',P.AREAS.regiao[0],'A região']].map(([h,f,t])=>`<a href="#${h}" data-goto="${h}">${img(f,t)}<b>${t}</b></a>`).join('')}</div>
        </div>
        <aside class="pt-im-side"><div class="pt-pcard pt-lp">
          <span>A partir de</span><b class="pt-lp-v">${brl(l.preco)}</b><small>Preço de tabela · ${mesAno(HOJE)}</small>
          <div class="pt-lp-2"><div><small>Entrega</small><b>${l.fase==='pronto'?'Pronto':mesAno(l.ent)}</b></div><div class="g"><small>Disponíveis</small><b>${l.disp} de ${l.un}</b></div></div>
          <button class="pt-btn pt-btn-purple pt-btn-block" type="button" data-contato="${esc(l.nome)}" data-sub="${esc(cons.n)}">Entrar em contato</button>
          <button class="pt-btn pt-btn-out pt-btn-block" type="button" data-goto="la-pag">Simular a parcela</button>
          <button class="pt-linkish c" type="button" data-share>Enviar para alguém ${ic('i-share','i-12')}</button></div></aside>
      </div>
      <section class="pt-la-sec" id="la-apto"><h2 class="pt-h-ic">${ic('i-home','i-24')}${l.lote?'Os lotes':'O apartamento'}</h2><p class="pt-sub">${l.lote?'Lotes de '+l.ar+' m², com infraestrutura completa':'Plantas de '+l.ar+' m², '+(l.q.includes('a')?'de ':'com ')+l.q+' quartos'}</p>
        <p class="pt-lead">Living estendido, sala de TV reservada e suítes amplas, com destaque para a suíte master com closet e banheiro duplo. Varanda gourmet com vista para a serra e piso de madeira nos quartos.</p>
        ${carousel('la-c1', apto)}
        <h3 class="pt-h3">Comodidades ${l.lote?'dos lotes':'do apartamento'}</h3><ul class="pt-coms c4">${coms.map(k=>{ const x=VC.com(k); return `<li>${ic(x.i,'i-24')}${esc(x.n)}</li>`; }).join('')}</ul>
        <h3 class="pt-h3">Plantas</h3>
        <div class="pt-plan"><div class="pt-plan-img">${img('planta','Planta do apartamento')}<button type="button" class="pt-expand" data-pfull aria-label="Ver planta em tela cheia">${ic('i-expand','i-20')}</button></div>
          <div><span class="pt-eyebrow s">Escolha a metragem</span><div class="pt-chips" id="la-pl">${plantas.map((p,i)=>`<button type="button" class="pt-chip" data-pl="${p}" aria-pressed="${!i}">${p} m²</button>`).join('')}</div>
            <div class="pt-plan-info" id="la-pli"></div><button class="pt-btn pt-btn-out" type="button" data-pfull>Ver planta em tela cheia ${ic('i-expand','i-20')}</button></div></div>
        <button class="pt-top" type="button" data-top>Voltar ao topo ${ic('i-arrow-up','i-20')}</button></section>
      ${l.lote?'':`<section class="pt-la-sec" id="la-esp"><h2 class="pt-h-ic">${ic('i-building','i-24')}Espelho de vendas</h2><p class="pt-sub">Escolha a sua unidade · ${l.disp} de ${l.un} disponíveis</p>
        <div class="pt-esp"><div class="pt-esp-l"><div class="pt-esp-h"><div class="pt-seg pt-seg-s" id="la-ev"><button type="button" data-ev="3d" aria-pressed="true">${ic('i-building','i-20')}Prédio 3D</button><button type="button" data-ev="grade" aria-pressed="false">${ic('i-list','i-20')}Grade</button></div>
          <div class="pt-legend"><span><i class="d"></i>Disponível</span><span><i class="r"></i>Reservada</span><span><i class="v"></i>Vendida</span></div></div>
          <div id="la-evb"></div></div>
          <div class="pt-unit" id="la-unit"></div></div></section>`}
      <section class="pt-la-sec pt-tint" id="la-cond"><div class="pt-wrap0"><h2 class="pt-h-ic">${ic('i-building','i-24')}O condomínio</h2><p class="pt-sub">Lazer completo, portaria 24h e 2 torres</p>
        <p class="pt-lead">Piscina com raia, academia equipada, salão de festas e espaço gourmet no térreo. Segurança com portaria 24 horas e controle de acesso por biometria.</p>
        ${carousel('la-c2', cond)}
        <h3 class="pt-h3">Características do condomínio</h3><ul class="pt-coms c5 pt-box-w">${comsC.map(k=>{ const x=VC.com(k); return `<li>${ic(x.i,'i-24')}${esc(x.n)}</li>`; }).join('')}</ul>
        <button class="pt-top" type="button" data-top>Voltar ao topo ${ic('i-arrow-up','i-20')}</button></div></section>
      <section class="pt-la-sec pt-tint" id="la-obra"><h2 class="pt-h-ic">${ic('i-crane','i-24')}Andamento da obra</h2><p class="pt-sub">Atualizado pela construtora em 30/out/2026</p>
        <div class="pt-obra"><div class="pt-donut" style="--p:${pct}"><b>${pct}%</b><span>da obra</span></div>
          <div><div class="pt-bars">${etapas.map(([n,v],i)=>`<div class="${v===100?'done':''}"><span>${n}</span><b>${v}%</b><i style="--w:${v}%"></i></div>`).join('')}</div>
          <ol class="pt-marcos">${[['Lançamento',mesAno([l.ent[0]-2,3]),1],['Início das obras',mesAno([l.ent[0]-2,6]),pct>0],['Estrutura concluída',pct>=60?'Concluída':'Em andamento',pct>=60],['Entrega das chaves',mesAno(l.ent),pct>=100]].map(([t,d,ok])=>`<li class="${ok?'ok':''}"><i></i><b>${t}</b><span>${d}</span></li>`).join('')}</ol></div></div></section>
      <section class="pt-la-sec" id="la-reg"><h2 class="pt-h-ic">${ic('i-pin','i-24')}A região</h2><p class="pt-sub">${esc(l.bairro)}, perto do Centro e da Dutra</p>
        <div class="pt-reg"><div><h3>${esc(l.bairro)}</h3><p>${esc(T.reescreve(g.vibe))}</p><a class="pt-btn pt-btn-out pt-btn-sm" href="#bairro-${s}">Conheça o bairro ${ic('i-arrow','i-20')}</a></div>
          <div class="pt-mosaic">${P.AREAS.regiao.map(f=>`<button type="button" data-rfoto="${f}">${img(f,'')}</button>`).join('')}</div></div>
        <h3 class="pt-h3">Explore o mapa e os pontos de interesse</h3><div class="pt-mapbox lg">${mapa(l.b+40,'mapa',l.bairro)}</div>
        <button class="pt-top" type="button" data-top>Voltar ao topo ${ic('i-arrow-up','i-20')}</button></section>
      <section class="pt-la-sec" id="la-pag"><h2 class="pt-h-ic">${ic('i-calc','i-24')}Pagamento</h2><p class="pt-sub">${l.fase==='pronto'?'Pronto para morar: dá para financiar direto.':`Faltam ${meses} meses para as chaves. Ajuste o sinal e quanto pagar durante a obra.`}</p>
        ${simHTML('la-sim', l.preco, meses)}
        <div class="pt-grid4 pt-checks">${[['Sinal a partir de 5%','Na assinatura do contrato com a construtora.'],['Correção pelo INCC','Só durante a obra, até a entrega das chaves.'],['FGTS no financiamento','Pode usar para dar entrada ou amortizar.'],['Financiamento bancário','Na entrega, com o banco que você escolher.']].map(([t,p])=>`<div>${ic('i-check-s','i-24')}<b>${t}</b><p>${p}</p></div>`).join('')}</div></section>
      <section class="pt-la-sec"><h2 class="pt-h2">Interessado? Vamos conversar.</h2>
        <div class="pt-talk"><div>${T.consLogo(l.cons,'pt-cons big')}<h3>${esc(l.nome)}</h3><p>${esc(cons.n)} · ${esc(l.bairro)}, ${esc(c.n)}</p></div>
          <div class="pt-talk-c"><b>Como prefere o contato?</b><button class="pt-btn pt-btn-green pt-btn-block" type="button" data-soon="Abriria o WhatsApp do plantão de vendas.">Chamar no WhatsApp ${ic('i-wa','i-20')}</button><button class="pt-btn pt-btn-out pt-btn-block" type="button" data-soon="Ligaria para o plantão: (12) 3122-0000.">Ligar para o plantão ${ic('i-phone','i-20')}</button><button class="pt-linkish c" type="button" data-share>Enviar para alguém ${ic('i-share','i-12')}</button></div></div></section>
      <section class="pt-la-sec pt-cred"><div><span class="pt-eyebrow s">Anúncio criado por</span>${cardImob(anunciante)}</div><div><span class="pt-eyebrow s">Realização e construção</span><a class="pt-pc pt-pc-imob" href="#lancamentos">${T.consLogo(l.cons,'pt-imob-logo cons')}<b>${esc(cons.n)}</b><span class="pt-pill">${sim.filter(x=>x.cons===l.cons).length+1} lançamentos</span>${ic('i-arrow','pt-pc-go')}</a></div>
        <p>Todas as informações são de responsabilidade do anunciante, ${esc(anunciante.n)}. O ValeCasa apenas disponibiliza o espaço.</p></section>
      <div class="pt-sec-ad">${ad()}</div>
      <section class="pt-sec">${secH('Lançamentos semelhantes', `Na mesma faixa de preço, em ${esc(c.n)}`, '#lancamentos')}<div class="pt-grid4">${semelh.map(cardLanc).join('')}</div></section>
    </div>`;
    mount(html, {hdr:'light', nav:'lancamentos', title:l.nome});
    const main=$('#main');
    main.addEventListener('click', e=>{
      const gt=e.target.closest('[data-goto]'); if(gt){ e.preventDefault(); const t=document.getElementById(gt.dataset.goto); if(t) t.scrollIntoView({behavior:'smooth'}); return; }
      if(e.target.closest('[data-top]')){ window.scrollTo({top:0,behavior:'smooth'}); return; }
      const lf=e.target.closest('[data-lfoto]'); if(lf){ T.fotos(all, 0, l.nome); return; }
      const rf=e.target.closest('[data-rfoto]'); if(rf){ T.fotos(P.AREAS.regiao, P.AREAS.regiao.indexOf(rf.dataset.rfoto), l.bairro); return; }
      if(e.target.closest('[data-pfull]')){ T.fotos([['planta','Planta tipo']], 0, l.nome); return; }
    });
    // carrosséis
    [['la-c1',apto],['la-c2',cond]].forEach(([id,L])=>{ const el=$('#'+id); if(!el) return; let k=0; const draw=()=>{ $('figure img',el).src=IMG(L[k][0]); $('.pt-car-cap',el).innerHTML=`<b>${esc(L[k][1])}</b> <span>${k+1} de ${L.length}</span>`; };
      el.addEventListener('click', e=>{ const b=e.target.closest('[data-cv]'); if(b){ k=(k+ +b.dataset.cv+L.length)%L.length; draw(); } if(e.target.closest('[data-cfull]')) T.fotos(L,k,l.nome); }); });
    // plantas
    const plI = p => { const q = p<60?2:p<100?3:4; $('#la-pli').innerHTML = `<b>${l.lote?'Lote':'Apartamento tipo'} · ${p} m²</b>${l.lote?`<span>${ic('i-area','i-20')}Frente de ${Math.round(p/25)} m</span>`:`<span>${ic('i-bed','i-20')}${q} quartos</span><span>${ic('i-bed','i-20')}${q>2?2:1} ${q>2?'suítes':'suíte'}</span><span>${ic('i-bath','i-20')}${q} banheiros</span><span>${ic('i-car','i-20')}${q>3?3:q-1||1} ${q>2?'vagas':'vaga'}</span>`}`; };
    plI(plantas[0]); $('#la-pl').addEventListener('click', e=>{ const b=e.target.closest('[data-pl]'); if(!b) return; $$('[data-pl]').forEach(x=>x.setAttribute('aria-pressed',x===b)); plI(+b.dataset.pl); });
    // espelho de vendas
    if(!l.lote){
      const andares = l.un>=120?15:l.un>=90?12:10, finais = Math.ceil(l.un/andares), r=R(l.un+l.b);
      const U=[]; for(let a=andares;a>=1;a--) for(let f=1;f<=finais;f++){ const x=r(); U.push({a,f,st: x<l.disp/l.un?'d': x<l.disp/l.un+.08?'r':'v'}); }
      const unit = u => { const area = metr[0] ? Math.round(metr[0] + (metr[metr.length-1]-metr[0])*(u.a/andares)) : 70, preco = Math.round(l.preco*(area/(metr[0]||area))*(1+u.a*.008)/1000)*1000;
        $('#la-unit').innerHTML = `<span class="pt-ust ${u.st}"><i></i>${({d:'Disponível',r:'Reservada',v:'Vendida'})[u.st]}</span><span class="pt-eyebrow">${u.a}º andar · final 0${u.f}</span><h3>${u.a>=andares-1?'Cobertura ':'Apartamento '}${u.a}0${u.f}</h3><p>${area} m², ${area<60?2:area<100?3:4} quartos e ${area>100?3:area>60?2:1} ${area>60?'vagas':'vaga'}. ${u.f<=2?'Sol da manhã':'Sol da tarde'} e vista para a serra.</p><hr><small>Preço de tabela</small><b class="pt-unit-v">${brl(preco)}</b>
          <div class="pt-row">${u.st==='d'?`<button class="pt-btn pt-btn-green pt-btn-sm" type="button" data-contato="${esc(l.nome)} · unidade ${u.a}0${u.f}" data-sub="${esc(cons.n)}">Quero esta unidade</button><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-goto="la-pag">Simular esta</button>`:`<button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-soon="Avisamos você se esta unidade voltar a ficar disponível.">Avise-me se liberar</button>`}</div>`;
        $$('#la-evb [data-u]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.u===u.a+'-'+u.f)); };
      const ev = k => { $('#la-evb').innerHTML = k==='3d' ? `<div class="pt-esp3d">${img('espelho3d','Prédio em 3D com as unidades coloridas pela situação')}<span class="pt-esp-hint">Arraste para girar · clique numa unidade</span><a class="pt-btn pt-btn-white pt-btn-sm" href="../index.html#lancamento-8" target="_blank" rel="noopener">Abrir o espelho 3D interativo ${ic('i-expand','i-20')}</a></div>`
          : `<div class="pt-grade" style="--f:${finais}">${U.map(u=>`<button type="button" class="${u.st}" data-u="${u.a}-${u.f}" aria-label="Unidade ${u.a}0${u.f}, ${({d:'disponível',r:'reservada',v:'vendida'})[u.st]}">${u.a}0${u.f}</button>`).join('')}</div>`; };
      ev('3d'); unit(U.find(u=>u.st==='d')||U[0]);
      $('#la-ev').addEventListener('click', e=>{ const b=e.target.closest('[data-ev]'); if(!b) return; $$('[data-ev]').forEach(x=>x.setAttribute('aria-pressed',x===b)); ev(b.dataset.ev); });
      $('#la-evb').addEventListener('click', e=>{ const b=e.target.closest('[data-u]'); if(b){ const [a,f]=b.dataset.u.split('-').map(Number); unit(U.find(u=>u.a===a&&u.f===f)); } else if(e.target.closest('.pt-esp3d img')){ $('[data-ev="grade"]').click(); } });
    }
    simBind($('#la-sim'));
  }

  /* ======================= BAIRROS (página inicial da área) ======================= */
  function bairrosHome(){
    const c=C(), I=T.imoveis();
    const lista = c.bairros.map((n,i)=>{ const g=D.bairros[i].n, o=AV.by(g); return {n, g, s:bslug(g), foto:BFOTO[i%BFOTO.length], media:T.mediaBairro(g), qtd:I.filter(x=>x.bairroG===g).length*7+((i*13)%40)+12, nota:o&&o.show, rel:o?o.n:0, vibe:D.bairros[i].vibe}; });
    const rank = lista.slice().sort((a,b)=>(b.nota||0)-(a.nota||0) || b.qtd-a.qtd);
    const destB = lista.slice().sort((a,b)=>I.filter(x=>x.bairroG===b.g).length-I.filter(x=>x.bairroG===a.g).length)[0];
    const imsB = I.filter(x=>x.bairroG===destB.g).slice(0,3);
    const html = `<section class="pt-bhero"><div class="pt-bhero-bg">${img('cid-aerea','')}</div><div class="pt-wrap pt-bhero-in">
        <button type="button" class="pt-citychip" data-city>${ic('i-pin','i-20')}${esc(c.n)}-SP ${ic('i-chev','i-12')}</button>
        <h1>Encontre o bairro certo pra você</h1><p>Conheça o jeito de cada bairro, os números da região, as escolas e os imóveis antes de decidir.</p>
        <form class="pt-bsearch" id="b-s" autocomplete="off"><label>${ic('i-search','i-20')}<input placeholder="Procure ${esc(c.bairros[0])}, ${esc(c.bairros[5])}…" aria-label="Nome do bairro" list="b-dl"></label><datalist id="b-dl">${c.bairros.map(b=>`<option value="${esc(b)}">`).join('')}</datalist><button class="pt-btn pt-btn-purple" type="submit">Buscar</button></form>
      </div></section>
      <div class="pt-wrap pt-bcards-w">${rail('b-cards', lista.map((b,i)=>`<a class="pt-btall" href="#bairro-${b.s}">${img(b.foto,b.n)}<b>${esc(b.n)}</b><span><strong>${b.qtd} imóveis</strong>${brl(b.media)} média</span></a>`).join(''), 'pt-rail-tall')}</div>
      <div class="pt-wrap pt-bquick">${[['comparar','i-adjust','Comparar bairros','Lado a lado, até 3 bairros'],['avaliar','i-star','Avaliar meu bairro','Conte como é morar aí'],['metodologia','i-shield','Como avaliamos','De onde vêm as notas']].map(([h,i,t,p])=>`<a href="#${h}">${ic(i,'i-24')}<div><b>${t}</b><span>${p}</span></div>${ic('i-arrow','i-20')}</a>`).join('')}</div>
      <section class="pt-sec pt-wrap"><div class="pt-sec-h"><div><h2 class="pt-h1">Explore a região</h2><p>Fotos de quem mora: praças, cantinhos e ruas arborizadas de ${esc(c.n)}.</p></div></div>
        <div class="pt-masonry">${['lz-piscina-raia','lz-jacaranda','lz-jardim','im-casa-espanhola','lz-living-serra','lz-hall2','lz-brinquedoteca','cid-rua-arvores','lz-playground','lz-bar','cid-por-do-sol','im-patio'].map((f,i)=>`<button type="button" data-mfoto="${i}">${img(f,'')}</button>`).join('')}<button type="button" class="pt-mexp" data-mfoto="0" aria-label="Ver todas as fotos">${ic('i-expand','i-20')}</button></div></section>
      <section class="pt-sec pt-wrap"><div class="pt-sec-h"><div><h2 class="pt-h1">Ranking dos bairros</h2><p>Notas de moradores verificados. Só ganha nota o bairro com 5 avaliações ou mais.</p></div><a class="pt-more" href="#metodologia">Como avaliamos ${ic('i-arrow','i-20')}</a></div>
        <ol class="pt-rank" id="b-rank">${rank.map((b,i)=>`<li ${i>=8?'hidden':''}><a href="#bairro-${b.s}"><span class="pt-rank-n">${i+1}</span>${img(b.foto,'')}<div><b>${esc(b.n)}</b><small>${esc(T.reescreve(b.vibe))}</small></div><span class="pt-rank-s">${b.nota?`${stars(b.nota)}<b>${String(b.nota).replace('.',',')}</b><small>${b.rel} avaliações</small>`:`<small>${b.rel?b.rel+' '+plural(b.rel,'relato','relatos'):'Sem avaliações'} · ainda sem nota</small>`}</span><span class="pt-rank-m"><small>Média</small><b>${brl(b.media)}</b></span>${ic('i-chev-r','i-20')}</a></li>`).join('')}</ol>
        <div class="pt-center"><button class="pt-btn pt-btn-out" type="button" id="b-all">Ver os ${lista.length} bairros ${ic('i-chev','i-20')}</button></div></section>
      <section class="pt-experts"><div class="pt-wrap"><h2 class="pt-h1">Experts na região</h2><p>Conheça os principais profissionais atuando em ${esc(c.n)}</p>
        <div class="pt-grid4">${P.COR.slice(0,4).map((p,i)=>`<div class="pt-exp"><span class="pt-ring">${img(p.foto,p.n)}</span><b>${esc(p.n)}</b><span>${p.imoveis} imóveis</span><span class="pt-exp-s">${ic('i-star','i-12 pt-sun')}<b>${String(p.nota).replace('.',',')}</b> ${p.anos} anos de experiência</span><button class="pt-btn pt-btn-ink pt-btn-block pt-btn-sm" type="button" ${i%2?`data-soon="O perfil completo do corretor entra na próxima versão."`:`data-contato="${esc(p.n)}" data-sub="Corretor em ${esc(c.n)}"`}>${i%2?'Ver perfil':'Falar com corretor'}</button></div>`).join('')}</div></div></section>
      <section class="pt-sec pt-wrap"><div class="pt-sec-h"><div><h2 class="pt-h1">Imóveis em ${esc(destB.n)}</h2><p>Casas e apartamentos que acabaram de chegar ao ValeCasa.</p></div><a class="pt-more" href="#bairro-${destB.s}">Ver o bairro ${ic('i-arrow','i-20')}</a></div>
        <div class="pt-grid3">${imsB.map(im=>`<a class="pt-bigc" href="#imovel-${im.id}"><div class="pt-ic-ph">${img(im.fotos[0],im.tit)}${T.favBtn('i:'+im.id)}</div><div class="pt-bigc-b"><div class="pt-row sb"><b>${T.precoI(im)}</b>${im.dias<=5?'<span class="pt-new">Novo no ValeCasa</span>':''}</div><span>${esc(im.tit)}</span>${T.specsI(im)}</div></a>`).join('')}</div></section>`;
    mount(html, {hdr:'sub-bairros', nav:'bairros', title:'Bairros'});
    $('#b-s').addEventListener('submit', e=>{ e.preventDefault(); const v=norm(e.target.querySelector('input').value.trim()); const b=lista.find(x=>norm(x.n)===v) || lista.find(x=>v && norm(x.n).includes(v)); if(b) location.hash='bairro-'+b.s; else VC.toast(`Não achei esse bairro em ${c.n}. Tente outro nome.`); });
    $('#b-all').addEventListener('click', e=>{ $$('#b-rank li').forEach(li=>li.hidden=false); e.currentTarget.remove(); });
    const M=['lz-piscina-raia','lz-jacaranda','lz-jardim','im-casa-espanhola','lz-living-serra','lz-hall2','lz-brinquedoteca','cid-rua-arvores','lz-playground','lz-bar','cid-por-do-sol','im-patio'];
    $$('[data-mfoto]').forEach(b=>b.addEventListener('click',()=>T.fotos(M, +b.dataset.mfoto, 'Explore a região')));
  }

  /* ======================= COLEÇÕES ======================= */
  function colecoesHome(){
    const html = `<section class="pt-colhero"><div class="pt-wrap"><div class="pt-colbrand"><span>Coleções</span><i></i>${T.MARK}</div><p>Imóveis selecionados para você que sabe o que quer, em ${esc(C().n)}</p></div></section>
      <section class="pt-sec pt-wrap"><div class="pt-colgrid">${P.COLECOES.map(cardColecao).join('')}</div></section>`;
    mount(html, {hdr:'over', nav:'colecoes', title:'Coleções'});
  }
  function colecaoPage(m){
    const co=P.COLECOES.find(x=>x.id===m[1]); if(!co){ VC.go('colecoes'); return; }
    let fin='todos';
    const base = T.imoveis().filter(co.f);
    const html = `<section class="pt-colhero foto"><div class="pt-colhero-bg">${img(co.foto,'')}</div><div class="pt-wrap"><a class="pt-colbrand" href="#colecoes"><span>Coleções</span><i></i>${T.MARK}</a></div>
      <div class="pt-colbox" style="--c:${co.cor};--ink:${co.ink||'#fff'}"><h1>${esc(co.n)}</h1><p>${esc(co.txt)}</p></div></section>
      <div class="pt-wrap"><div class="pt-colbar"><div class="pt-seg" id="co-fin" role="group" aria-label="Finalidade"><button type="button" data-cf="todos" aria-pressed="true">Todos</button><button type="button" data-cf="venda" aria-pressed="false">Comprar</button><button type="button" data-cf="aluguel" aria-pressed="false">Alugar</button></div><span id="co-n" class="pt-muted"></span></div>
        <div class="pt-grid4" id="co-list"></div>
        <section class="pt-sec">${secH('Outras coleções','', '#colecoes')}${rail('co-mais', P.COLECOES.filter(x=>x.id!==co.id).map(cardColecao).join(''), 'pt-rail-col')}</section></div>`;
    mount(html, {hdr:'over', nav:'colecoes', title:'Coleção '+co.n});
    const draw = () => { const L=base.filter(i=>fin==='todos'||i.fin===fin); $('#co-n').textContent = `${L.length} ${plural(L.length,'imóvel','imóveis')} nesta coleção em ${C().n}`; $('#co-list').innerHTML = L.map(i=>cardImovel(i)).join('') || `<p class="pt-empty">Nada nesta coleção com esse filtro em ${esc(C().n)}.</p>`; };
    $('#co-fin').addEventListener('click', e=>{ const b=e.target.closest('[data-cf]'); if(!b) return; fin=b.dataset.cf; $$('[data-cf]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); });
    draw();
  }

  /* ======================= VÍDEOS ======================= */
  const TIPOV = [['casa','Casa'],['apartamento','Apartamento'],['terreno-lote','Terreno / Lote'],['sobrado','Sobrado'],['fazenda-sitio','Fazenda / Sítio'],['casa-de-condominio','Casa de condomínio'],['casa-de-vila','Casa de vila'],['cobertura','Cobertura'],['kitnet','Kitnet']];
  const alvo = v => v.lanc ? T.lanc(v.lanc) : T.imovel(v.im);
  const tipoV = v => { if(v.lanc){ const l=P.L.find(x=>x.id===v.lanc); return l.tipo==='Casas'?'casa-de-condominio':l.lote?'terreno-lote':/cobertura/i.test(v.t)?'cobertura':'apartamento'; } const im=D.imoveis.find(x=>x.id===v.im); return ({Casa:'casa',Sobrado:'sobrado',Apartamento:'apartamento',Kitnet:'kitnet',Chácara:'fazenda-sitio',Terreno:'terreno-lote'})[im&&im.tipo]||'casa'; };
  const vids = () => P.VIDEOS.filter(v=>alvo(v));
  function videosHome(){
    const c=C(), V=vids(), d=V.find(v=>v.id===13)||V[0], dc=T.corr(d.cor);
    const html = `<section class="pt-vband"><div class="pt-wrap pt-vcity"><span class="pt-vpin">${ic('vc-busca-cidade','i-24')}</span><div><h1>${esc(c.n)}</h1><button type="button" data-city>Trocar cidade ${ic('i-chev','i-12')}</button></div></div>
        <div class="pt-wrap">${rail('v-tipos', TIPOV.map(([k,l])=>`<button type="button" class="pt-vt" data-vt="${k}" aria-pressed="false">${ic('vc-tipo-'+k,'i-24')}<span>${l}</span></button>`).join(''), 'pt-rail-vt')}</div></section>
      <div class="pt-wrap">
        <form class="pt-vsearch" id="v-s"><span class="pt-vs-mark">${T.MARK}</span><input placeholder="Casa moderna, piscina, ${esc(c.bairros[4])}…" aria-label="Buscar vídeos"><button type="submit" aria-label="Buscar">${ic('i-search','i-20')}</button></form>
        <a class="pt-vfeat" href="#video-${d.id}">${img(d.foto,d.t)}<h2>Destaques ValeCasa</h2><span class="pt-play big">${ic('i-play','i-24')}</span>
          <div class="pt-vfeat-i"><span class="pt-vby">${img(dc.foto,dc.n,'pt-av sm')}${esc(dc.curto)}</span><b>${esc(d.t)}</b></div>
          <div class="pt-vfeat-s"><span><b>${d.views}</b>views</span><span><b>${d.likes}</b>curtidas</span><span><b>${d.dur}</b>tempo</span></div></a>
        <section class="pt-sec"><h2 class="pt-h1">Corretores com vídeo novo</h2>${rail('v-cor', P.COR.concat(P.COR).slice(0,12).map((p,i)=>`<button type="button" class="pt-story" data-vc="${p.id}">${img(p.foto,p.n)}<span>${esc(p.curto.split(' ')[0])}</span></button>`).join(''), 'pt-rail-st')}</section>
        <section class="pt-sec"><h2 class="pt-h1">Curtinhas</h2><p class="pt-sub">Um minuto em cada bairro de ${esc(c.n)}.</p>${rail('v-sh', P.SHORTS.map((f,i)=>{ const b=c.bairros[i], g=D.bairros[i].n; return `<button type="button" class="pt-short" data-sh="${i}">${img(f,b)}<b>${esc(b)}</b><span>Média<strong>${brl(T.mediaBairro(g))}</strong></span></button>`; }).join(''), 'pt-rail-sh')}</section>
        <section class="pt-sec"><div class="pt-sec-h"><div><h2 class="pt-h1">Vídeos</h2></div><span class="pt-muted" id="v-n"></span></div>
          <div class="pt-filters" id="v-f">${['Fase da obra','Tipo de imóvel','Quartos e banheiros','Preço','Área (m²)','Espaços','Comodidades'].map(l=>`<button type="button" class="pt-fchip" data-soon="Esse filtro não faz parte deste protótipo. Use os tipos de imóvel lá em cima.">${l}${ic('i-chev','i-12')}</button>`).join('')}<button type="button" class="pt-clear" id="v-clear" hidden>Limpar filtros</button></div>
          <div id="v-list"></div></section>
      </div>`;
    mount(html, {hdr:'sub-videos', nav:'videos', title:'Vídeos'});
    let tipo='', q='', cor='', lim=16;
    const draw = () => {
      const X = V.filter(v=>(!tipo||tipoV(v)===tipo)&&(!cor||v.cor===cor)&&(!q||norm(v.t+' '+(alvo(v).bairro||'')).includes(q)));
      $('#v-n').textContent = `${X.length} ${plural(X.length,'vídeo','vídeos')} em ${c.n}`; $('#v-clear').hidden = !(tipo||q||cor);
      const a=X.slice(0,8), b=X.slice(8,lim);
      $('#v-list').innerHTML = X.length ? `<div class="pt-grid4">${a.map(cardVideo).join('')}</div>
        <div class="pt-vpromo"><div><span><b>Corretor</b>, você tem um lugar pra brilhar!</span><h3>Vídeos <b>ValeCasa</b></h3><button class="pt-btn pt-btn-green" type="button" data-anunciar>Postar agora</button></div>${ic('i-video','pt-vpromo-ic')}</div>
        ${b.length?`<div class="pt-grid4">${b.map(cardVideo).join('')}</div>`:''}<div class="pt-sec-ad">${ad()}</div>
        ${X.length>lim?`<div class="pt-center"><button class="pt-btn pt-btn-out" id="v-more" type="button">Carregar mais ${ic('i-chev','i-20')}</button></div>`:''}`
        : `<div class="pt-emptybox">${ic('i-video','i-24')}<b>Ainda não tem vídeo desse tipo em ${esc(c.n)}.</b><p>Escolha outro tipo de imóvel.</p></div>`;
      const m=$('#v-more'); if(m) m.addEventListener('click',()=>{ lim+=8; draw(); });
    };
    $('#v-tipos').addEventListener('click', e=>{ const b=e.target.closest('[data-vt]'); if(!b) return; tipo = tipo===b.dataset.vt ? '' : b.dataset.vt; $$('[data-vt]').forEach(x=>x.setAttribute('aria-pressed', x.dataset.vt===tipo)); draw(); });
    $('#v-cor').addEventListener('click', e=>{ const b=e.target.closest('[data-vc]'); if(!b) return; cor = cor===b.dataset.vc ? '' : b.dataset.vc; $$('[data-vc]').forEach(x=>x.classList.toggle('on', x.dataset.vc===cor)); draw(); document.getElementById('v-list').scrollIntoView({behavior:'smooth',block:'start'}); });
    $('#v-s').addEventListener('submit', e=>{ e.preventDefault(); q=norm(e.target.querySelector('input').value.trim()); draw(); });
    $('#v-clear').addEventListener('click', ()=>{ tipo=q=cor=''; $$('[data-vt]').forEach(x=>x.setAttribute('aria-pressed','false')); $$('[data-vc]').forEach(x=>x.classList.remove('on')); $('#v-s input').value=''; draw(); });
    $('#v-sh').addEventListener('click', e=>{ const b=e.target.closest('[data-sh]'); if(b) short(+b.dataset.sh); });
    draw();
  }
  function short(i){
    const c=C(), b=c.bairros[i], g=D.bairros[i].n, f=P.SHORTS[i];
    const el = VC.modal(`<div class="pt-shm"><button class="x-btn" type="button" data-close aria-label="Fechar">${ic('i-x','i-24')}</button><div class="pt-shm-v">${img(f,b)}<div class="pt-shm-bar"><i></i></div><div class="pt-shm-t"><b>Um minuto no ${esc(b)}</b><span>Média ${brl(T.mediaBairro(g))} · ${esc(c.n)}</span><a class="pt-btn pt-btn-green pt-btn-sm" href="#bairro-${bslug(g)}" data-close>Conhecer o bairro ${ic('i-arrow','i-20')}</a></div></div></div>`, {lightbox:true});
    el.classList.add('pt-shm-bg');
  }
  function videoPage(m){
    const v=P.VIDEOS.find(x=>x.id===+m[1]), a=v&&alvo(v); if(!a){ VC.go('videos'); return; }
    const c=C(), p=T.corr(v.cor), isL=!!v.lanc;
    const frames = [v.foto].concat(isL ? P.AREAS.apto.slice(0,3).map(x=>x[0]).concat(P.AREAS.cond.slice(0,2).map(x=>x[0])) : a.fotos.slice(0,5)).filter((x,i,arr)=>arr.indexOf(x)===i);
    const [mm,ss]=v.dur.split(':').map(Number), dur=mm*60+ss;
    const prox = vids().filter(x=>x.id!==v.id).slice(0,8);
    const html = `<div class="pt-wrap pt-vp"><div class="pt-vp-main">
        <div class="pt-player" id="vp" data-state="pause">${frames.map((f,i)=>`<div class="pt-fr ${i?'':'on'}">${img(f,'')}</div>`).join('')}
          <button type="button" class="pt-play big" id="vp-play" aria-label="Assistir">${ic('i-play','i-24')}</button>
          <div class="pt-ctrl"><button type="button" id="vp-pp" aria-label="Assistir ou pausar">${ic('i-play','i-20')}</button><span id="vp-t">0:00 / ${v.dur}</span><div class="pt-prog" id="vp-prog"><i></i></div><button type="button" data-soon="Som desligado no protótipo.">${ic('i-sound','i-20')}</button><button type="button" id="vp-fs" aria-label="Tela cheia">${ic('i-expand','i-20')}</button></div></div>
        <h1 class="pt-vp-t">${esc(v.t)}</h1>
        <div class="pt-vp-meta"><span>${v.views} visualizações · há ${v.dias} ${plural(v.dias,'dia','dias')}</span><div class="pt-row"><button type="button" class="pt-btn pt-btn-out pt-btn-sm" data-like aria-pressed="false">${ic('i-heart','i-20')}<span>${parseInt(v.likes)}</span></button><button type="button" class="pt-btn pt-btn-out pt-btn-sm" data-share>${ic('i-share','i-20')}Compartilhar</button></div></div>
        <div class="pt-vp-by">${img(p.foto,p.n,'pt-av')}<div><b>${esc(p.n)}</b><span>Corretor em ${esc(c.n)} · ${p.imoveis} imóveis</span></div><button class="pt-btn pt-btn-ink pt-btn-sm" type="button" data-contato="${esc(isL?a.nome:a.tit)}" data-sub="${esc(p.n)}">Falar com corretor</button></div>
        <a class="pt-vp-ad" href="#${isL?'lancamento-'+a.id:'imovel-'+a.id}"><div class="pt-vp-ad-ph">${img(isL?a.foto:a.fotos[0], isL?a.nome:a.tit)}</div><div><span class="pt-eyebrow">${isL?'Lançamento · '+FASE[a.fase]:(a.fin==='aluguel'?'Aluguel':'Venda')+' · '+a.tipo}</span><b>${esc(isL?a.nome:a.tit)}</b><span class="pt-loc">${ic('i-pin','i-12')}${esc(a.bairro)} · ${esc(c.n)}</span>${isL?T.specsL(a):T.specsI(a)}<strong>${isL?'A partir de '+brl(a.preco):T.precoI(a)}</strong></div><span class="pt-btn pt-btn-green">Ver anúncio do imóvel ${ic('i-arrow','i-20')}</span></a>
        <p class="pt-vp-d">${isL?`Tour gravado no ${esc(a.nome)}, em ${esc(a.bairro)}. Mostramos ${esc(v.t.toLowerCase())} e contamos o que tem por perto.`:`Visita gravada com ${esc(p.curto)}. ${esc(a.nota||'')}`} Gravado em ${esc(c.n)} em outubro de 2026.</p>
      </div>
      <aside class="pt-vp-side"><h2 class="pt-h3">Próximos vídeos</h2>${prox.map(x=>`<a class="pt-vmini" href="#video-${x.id}"><span class="pt-vmini-ph">${img(x.foto,x.t)}<span class="pt-dur">${x.dur}</span></span><div><b>${esc(x.t)}</b><span>${esc(T.corr(x.cor).curto)}</span><span>${x.views} views</span></div></a>`).join('')}</aside></div>`;
    mount(html, {hdr:'sub-videos', nav:'videos', title:v.t});
    // player simulado: troca as cenas no tempo do vídeo (acelerado 6×)
    const pl=$('#vp'), fr=$$('.pt-fr',pl), bar=$('#vp-prog i'); let t=0, timer=null;
    const fmt = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
    const tick = () => { t=Math.min(dur, t+.6); const k=Math.min(fr.length-1, Math.floor(t/dur*fr.length)); fr.forEach((f,i)=>f.classList.toggle('on', i===k)); bar.style.width=(t/dur*100)+'%'; $('#vp-t').textContent=`${fmt(t)} / ${v.dur}`; if(t>=dur){ stop(); t=0; } };
    const play = () => { pl.dataset.state='play'; $('#vp-pp').innerHTML=ic('i-pause','i-20'); timer=setInterval(tick,100); };
    const stop = () => { pl.dataset.state='pause'; $('#vp-pp').innerHTML=ic('i-play','i-20'); clearInterval(timer); };
    $('#vp-play').addEventListener('click', play); $('#vp-pp').addEventListener('click', ()=>pl.dataset.state==='play'?stop():play());
    $('#vp-prog').addEventListener('click', e=>{ const r=e.currentTarget.getBoundingClientRect(); t=(e.clientX-r.left)/r.width*dur; tick(); });
    $('#vp-fs').addEventListener('click', ()=>{ if(pl.requestFullscreen) pl.requestFullscreen(); });
    VC.onCleanup(()=>clearInterval(timer));
  }

  /* ======================= ROTAS ======================= */
  VC.route(/^inicio$/, home);
  VC.route(/^busca$/, busca);
  VC.route(/^comprar$/, ()=>{ T.setS(Object.assign(T.S0(),{fin:'venda'})); history.replaceState(null,'','#busca'); busca(); });
  VC.route(/^alugar$/, ()=>{ T.setS(Object.assign(T.S0(),{fin:'aluguel'})); history.replaceState(null,'','#busca'); busca(); });
  VC.route(/^imovel-(\d+)$/, imovelPage);
  VC.route(/^lancamentos$/, lancamentos);
  VC.route(/^lancamento-([a-z0-9-]+)$/, lancamentoPage);
  VC.route(/^bairros$/, bairrosHome);
  VC.route(/^colecoes$/, colecoesHome);
  VC.route(/^colecao-([a-z0-9-]+)$/, colecaoPage);
  VC.route(/^videos$/, videosHome);
  VC.route(/^video-(\d+)$/, videoPage);
})();
