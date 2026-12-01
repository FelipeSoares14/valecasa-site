/* ValeCasa · protótipo v2 · Área do usuário (pessoa física), a partir do canvas "ValeCasa — Área do usuário".
   Login de protótipo (Google, Apple ou código por e-mail), tudo guardado só no navegador.
   Rotas: #conta (Início) · #conta-favoritos · #conta-buscas · #conta-contatos · #conta-historico
          #conta-bairros · #conta-quanto · #conta-perfil · #conta-config */
(function(){
  const {D,$,$$,esc,ic,th,brl,brlK,norm,plural,store} = VC;
  const T = window.PT, P = T.P, AV = window.VCAval;
  const {img, C} = T;
  const B = i => C().bairros[i], BG = i => D.bairros[i].n, bslug = i => AV.slug(BG(i));
  const DIA = 864e5, agora = () => Date.now();
  const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'], SEM = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  function quando(ms, longo){
    const d=new Date(ms), h=new Date(); const dd=Math.floor((new Date(h.toDateString())-new Date(d.toDateString()))/DIA);
    if(dd<=0) return longo ? 'Hoje, '+d.getHours()+'h'+String(d.getMinutes()).padStart(2,'0') : 'Hoje';
    if(dd===1) return longo ? 'Ontem, '+d.getHours()+'h'+String(d.getMinutes()).padStart(2,'0') : 'Ontem';
    if(dd<7) return `${SEM[d.getDay()]}, ${d.getDate()} ${MES[d.getMonth()]}`;
    return `${d.getDate()} ${MES[d.getMonth()]}`;
  }
  const primeiro = u => (u.nome||'').split(' ')[0];
  const get = (k,d) => store.get('pt:'+k, d), set = (k,v) => store.set('pt:'+k, v);

  /* ================= dados de exemplo da conta ================= */
  const FREQ = [['hora','Na hora'],['diario','Diário'],['semanal','Semanal'],['off','Desligado']];
  const FREQ_HELP = {hora:'Você recebe um aviso assim que entrar imóvel novo.', diario:'Um resumo por dia, às 8h, só se tiver novidade.', semanal:'Um resumo toda segunda, só se tiver novidade.', off:'Os novos continuam aparecendo no Início, sem aviso.'};
  function seedMarina(){
    if(get('seed')) return;
    const casas = D.imoveis.filter(i=>i.fin==='venda' && i.tipo==='Casa').map(i=>i.id), aps = D.imoveis.filter(i=>i.fin==='aluguel' && i.tipo!=='Comercial').map(i=>i.id);
    T.setFavs([...new Set(T.favsList().concat(['i:'+casas[1],'i:'+casas[3],'i:132','i:'+aps[1],'i:'+casas[5],'i:'+aps[4],'i:'+casas[2],'l:village-tulipa','i:102','i:116']))]);
    set('buscas', [
      {id:'a', fin:'venda', tipos:['Casa'], quartos:3, pmax:480000, b:[1,2,4], viz:true, freq:'hora', novos:8, total:142},
      {id:'b', fin:'aluguel', tipos:['Apartamento'], quartos:2, pmax:2500, b:[0], viz:false, freq:'diario', novos:4, total:37, nome:'Apto no Centro'},
      {id:'c', fin:'venda', tipos:['Casa'], quartos:0, pmax:520000, b:[], viz:false, freq:'off', novos:0, total:19, nome:'Casa com quintal', extra:'Quintal'}]);
    set('pastas', [{id:'visitar', nome:'Opções pra visitar', com:[{n:'Carlos Souza', perm:'edit'}], itens:['i:'+casas[1],'i:132','i:'+casas[2]]}, {id:'escola', nome:'Perto da escola', com:[], itens:['i:'+casas[3],'i:'+aps[4]]}]);
    set('notas', {['i:'+casas[1]]:{t:'Cozinha pequena, mas o quintal compensa.', por:'Carlos, em Opções pra visitar'}, ['i:'+casas[3]]:{t:'Fica a 5 min da escola das crianças.', por:'Você, em Perto da escola'}});
    const st=['visit','wait','deal','none','drop'], canal=['WhatsApp','Formulário do site','WhatsApp','Ligação','WhatsApp'], dias=[1,3,9,15,25];
    set('contatos', [casas[1],132,casas[2],aps[1],casas[4]].map((id,k)=>({id, when:agora()-dias[k]*DIA, canal:canal[k], st:st[k]})).concat(get('contatos',[])));
    set('vistos', [[aps[1],.1],[casas[5],.2],[132,1.1],[casas[2],1.2],[casas[3],1.3],[casas[4],3.1],[aps[4],3.2],[casas[1],3.3]].map(([id,d])=>({id, t:agora()-d*DIA})).concat(get('vistos',[])));
    set('quanto', {mode:'buy', renda:10500, entrada:100000, fgts:35000, prazo:30, feita:agora()-2*DIA});
    set('seguindo', [1,2,4]); set('minhaNota', {n:4, txt:'Rua tranquila, padaria boa na esquina. Ônibus pro Centro passa de 20 em 20 minutos.', tags:['Tranquilo','Bom pra crianças','Comércio perto']});
    set('seed', 1);
  }

  /* conta nova começa vazia de verdade */
  const DADOS = ['buscas','pastas','notas','contatos','quanto','seguindo','minhaNota','seed','vistos','notif'];
  function zeraConta(){ T.setFavs([]); DADOS.forEach(k=>{ try{ localStorage.removeItem('vc:pt:'+k); }catch(e){} }); set('limpo', 2); }
  { const u0=T.user(); if(u0 && u0.novo && get('limpo',0)<2) zeraConta(); }

  /* ================= login ================= */
  const GOOGLE = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;
  const APPLE = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`;
  let destino = null;
  function login(o={}){
    destino = o.ir || null;
    const el = VC.modal(`<div class="pt-login" id="lg"></div>`, {label:'Entrar no ValeCasa'});
    el.querySelector('.modal').classList.add('pt-login-m');
    const passo1 = () => { $('#lg',el).innerHTML = `<button class="x-btn pt-login-x" type="button" data-close aria-label="Fechar">${ic('i-x','i-20')}</button>
        <span class="pt-login-mark">${T.MARK}</span>
        <h2>${esc(o.titulo||'Entre no ValeCasa')}</h2>
        <p class="pt-login-sub">${esc(o.sub||`Salve imóveis, receba aviso de imóvel novo e acompanhe seus contatos em ${C().n}.`)}</p>
        <div class="pt-login-sso"><button class="pt-sso" type="button" data-sso="google">${GOOGLE}<span>Continuar com Google</span></button>
        <button class="pt-sso apple" type="button" data-sso="apple">${APPLE}<span>Continuar com Apple</span></button></div>
        <div class="pt-or"><span>ou</span></div>
        <form id="lg-f" novalidate><label class="pt-field"><span>E-mail</span><input id="lg-e" type="email" autocomplete="email" inputmode="email" placeholder="seu@email.com"></label>
        <button class="pt-btn pt-btn-green pt-btn-block" type="submit">Continuar com e-mail</button></form>
        <p class="pt-login-legal">Não precisa de senha: a gente manda um código pro seu e-mail. Ao continuar, você concorda com os <a href="#inicio" data-soon="Os termos de uso entram no site final.">Termos de uso</a> e a <a href="#inicio" data-soon="A política de privacidade entra no site final.">Política de privacidade</a>.</p>
        <p class="pt-login-dica">${ic('i-info','i-20')}<span>Protótipo: use <b>marina.souza@email.com</b> (ou Google/Apple) para ver uma conta já em uso. Qualquer outro e-mail abre a primeira visita.</span></p>`;
      $('#lg-f',el).addEventListener('submit', e=>{ e.preventDefault(); const i=$('#lg-e',el), v=i.value.trim().toLowerCase(); if(!/^\S+@\S+\.\S{2,}$/.test(v)){ VC.fieldErr(i,'Esse e-mail parece incompleto. Confere se tem o @ e o final, tipo .com.'); return; } passo2(v); });
    };
    const passo2 = email => { $('#lg',el).innerHTML = `<button class="pt-linkish pt-login-back" type="button" id="lg-back">${ic('i-arrow-l','i-12')} Usar outro e-mail</button>
        <h2>Confira seu e-mail</h2><p class="pt-login-sub">Mandamos um código de 6 números para <b>${esc(email)}</b>. Ele vale por 10 minutos.</p>
        <div class="pt-code" role="group" aria-label="Código de 6 números">${[0,1,2,3,4,5].map(k=>`<input inputmode="numeric" maxlength="1" autocomplete="${k?'off':'one-time-code'}" aria-label="Número ${k+1}" data-cd="${k}">`).join('')}</div>
        <button class="pt-btn pt-btn-green pt-btn-block" type="button" id="lg-ok" disabled>Entrar</button>
        <button class="pt-linkish c" type="button" data-soon="Mandamos um código novo. (Protótipo: nada foi enviado de verdade.)">Não chegou? Reenviar código</button>
        <p class="pt-login-dica">${ic('i-info','i-20')}<span>Protótipo: qualquer código de 6 números serve.</span></p>`;
      const cds=$$('[data-cd]',el), ok=$('#lg-ok',el), full=()=>cds.every(c=>/\d/.test(c.value));
      cds[0].focus();
      cds.forEach((c,k)=>{ c.addEventListener('input',()=>{ c.value=c.value.replace(/\D/g,'').slice(-1); if(c.value && cds[k+1]) cds[k+1].focus(); ok.disabled=!full(); if(full()) ok.focus(); });
        c.addEventListener('keydown',e=>{ if(e.key==='Backspace' && !c.value && cds[k-1]) cds[k-1].focus(); });
        c.addEventListener('paste',e=>{ const t=(e.clipboardData.getData('text')||'').replace(/\D/g,''); if(t.length>=6){ e.preventDefault(); cds.forEach((x,j)=>x.value=t[j]); ok.disabled=false; ok.focus(); } }); });
      ok.addEventListener('click',()=>entrar('email', email));
      $('#lg-back',el).addEventListener('click', passo1);
    };
    el.addEventListener('click', e=>{ const b=e.target.closest('[data-sso]'); if(!b || b.disabled) return; const v=b.dataset.sso; $$('[data-sso]',el).forEach(x=>x.disabled=true); b.classList.add('wait'); b.querySelector('span').textContent = v==='google'?'Conectando com o Google…':'Conectando com a Apple…'; setTimeout(()=>entrar(v), 900); });
    passo1();
  }
  function entrar(via, email){
    let u;
    if(via!=='email' || /^marina/.test(email)){
      u = {nome:'Marina Souza', email: via==='google'?'marina.souza@gmail.com':via==='apple'?'marina.s7k2@privaterelay.appleid.com':email, tel:'(12) 98123-4567', mora:3, neg:'buy', quando:'Nos próximos 3 meses', interesse:[1,2,4], via, novo:false};
      seedMarina();
    } else {
      const partes=email.split('@')[0].split(/[._-]+/).filter(Boolean).map(p=>p.charAt(0).toUpperCase()+p.slice(1));
      u = {nome: partes.slice(0,2).join(' ') || 'Você', email, tel:'', mora:null, neg:'buy', quando:'Só estou olhando', interesse:[], via, novo:true};
      zeraConta(); // primeira visita: nada de vestígio de navegação anterior
    }
    set('user', u); set('saiu', 0); VC.closeModal();
    VC.toast(`Oi, ${primeiro(u)}! Você entrou com ${via==='google'?'o Google':via==='apple'?'a Apple':'seu e-mail'}.`);
    const ir = destino; destino=null;
    if(ir && location.hash!=='#'+ir) location.hash=ir; else VC.render();
  }
  function sair(){ try{ localStorage.removeItem('vc:pt:user'); }catch(e){} set('saiu', 1); VC.closeModal(); VC.toast('Você saiu da sua conta.'); if(location.hash==='#inicio') VC.render(); else location.hash='inicio'; }
  /* versão "conta da Marina": já abre logada no Início · pessoa física (window.PT_MODO, posto por empacotar.py --marina) */
  if(window.PT_MODO==='marina'){
    if(!T.user() && !get('saiu',0)){ seedMarina(); set('user', {nome:'Marina Souza', email:'marina.souza@email.com', tel:'(12) 98123-4567', mora:3, neg:'buy', quando:'Nos próximos 3 meses', interesse:[1,2,4], via:'email', novo:false}); }
    if(T.user() && (!location.hash || location.hash==='#inicio')) history.replaceState(null,'','#conta');
  }
  T.login = login;
  document.addEventListener('click', e=>{
    const l=e.target.closest('[data-ptlogin]'); if(l){ e.preventDefault(); VC.closeModal(); login({ir:'conta'}); return; }
    if(e.target.closest('[data-sair]')){ e.preventDefault(); sair(); }
    const tg=e.target.closest('[data-utg]'); if(tg){ const u=$('.pt-u'), f=!u.classList.contains('fechado'); u.classList.toggle('fechado', f); const h=$('.pt-hdr'); if(h) h.classList.toggle('menu-fechado', f); set('menuFechado', f?1:0); tg.setAttribute('aria-expanded', !f); tg.setAttribute('aria-label', f?'Abrir o menu':'Recolher o menu'); tg.title = f?'Abrir o menu':'Recolher o menu'; }
  });

  /* ================= moldura da área ================= */
  const MENU = [['','Início','i-grid'],['favoritos','Favoritos','i-heart'],['buscas','Buscas salvas','i-search'],['contatos','Contatos','i-chat'],['historico','Histórico','i-clock'],['bairros','Bairros','i-pin'],['quanto','Quanto posso pagar','i-calc']];
  const CONTA = [['perfil','Perfil','i-user'],['config','Configurações','i-adjust']];
  const subtitulo = u => u.novo ? 'Conta nova' : ({buy:'Procurando casa pra comprar', rent:'Procurando imóvel pra alugar', both:'Procurando imóvel'})[u.neg||'buy'];
  function moldura(sec, titulo, sub, corpo, acao=''){
    const u=T.user(), novos=get('buscas',[]).reduce((a,b)=>a+(b.novos||0),0);
    const link = ([k,l,i]) => `<a href="#conta${k?'-'+k:''}" title="${l}" ${sec===k?'aria-current="page"':''}>${ic(i,'i-20')}<span>${l}</span>${k==='buscas'&&novos?`<em>${novos}</em>`:''}</a>`;
    const fechado = !!get('menuFechado',0);
    return `<div class="pt-u ${fechado?'fechado':''}"><aside class="pt-u-side" aria-label="Minha conta">
        <button type="button" class="pt-u-tg" data-utg aria-expanded="${!fechado}" aria-label="${fechado?'Abrir o menu':'Recolher o menu'}" title="${fechado?'Abrir o menu':'Recolher o menu'}">${ic('i-chev-l','i-20')}</button>
        <div class="pt-u-me"><span class="pt-avatar lg">${esc(T.inicial(u))}</span><div><b>${esc(u.nome)}</b><span>${esc(subtitulo(u))}</span></div></div>
        <nav class="pt-u-nav" aria-label="Minha busca"><span class="pt-u-lbl">Minha busca</span>${MENU.map(link).join('')}</nav>
        <nav class="pt-u-nav" aria-label="Conta"><span class="pt-u-lbl">Conta</span>${CONTA.map(link).join('')}<button type="button" data-sair title="Sair">${ic('i-arrow-l','i-20')}<span>Sair</span></button></nav>
        <div class="pt-u-promo"><b>Tem um imóvel em ${esc(C().curta)}?</b><span>Aqui o destaque é de quem faz o melhor anúncio, não de quem paga mais.</span><button type="button" class="pt-btn pt-btn-green pt-btn-sm" data-anunciar>Anunciar imóvel</button></div>
      </aside>
      <div class="pt-u-main"><header class="pt-u-h"><div><h1>${titulo}</h1>${sub?`<p>${sub}</p>`:''}</div>${acao}</header>${corpo}
      <footer class="pt-u-foot"><span>ValeCasa · O jeito certo de procurar imóveis.</span><a href="#metodologia">Ajuda</a><a href="#inicio" data-soon="A política de privacidade entra no site final.">Privacidade</a></footer></div></div>`;
  }
  const mount = (html, title) => { VC.mount('pt', html, {hdr:'light', nav:'', title});
    // na área do usuário o cabeçalho ocupa a largura toda, alinhado ao menu lateral e ao conteúdo
    const h=$('.pt-hdr'); if(h && $('.pt-u')) h.classList.add('is-app', ...($('.pt-u.fechado')?['menu-fechado']:[]));
    // links de canto dos cards (Ver todos, Gerenciar...) em tinta neutra com seta, como os "Ver todos" do portal
    $$('.pt-u-bh>a, .pt-u-q>a').forEach(a=>{ if(!a.querySelector('svg')) a.insertAdjacentHTML('beforeend', ic('i-arrow','i-12')); }); };
  function portao(sec){
    mount(`<section class="pt-wrap pt-u-gate"><span class="pt-login-mark">${T.MARK}</span><h1>Sua área no ValeCasa</h1><p>Entre para ver seus favoritos, buscas salvas, contatos e quanto você pode pagar. Leva menos de um minuto.</p><button class="pt-btn pt-btn-green pt-btn-lg" type="button" id="u-gate">Entrar ou criar conta</button></section>`, 'Minha conta');
    $('#u-gate').addEventListener('click', ()=>login({ir: location.hash.slice(1)}));
    login({ir: location.hash.slice(1)});
  }

  /* ================= peças ================= */
  function itemFav(k){
    const [t,id]=k.split(':');
    if(t==='i'){ const im=T.imovel(id); if(!im) return null;
      const tag = im.antes ? ['↓ Baixou '+brlK(im.antes-im.preco).replace('R$ ','R$ '),'g'] : im.id%5===0 ? ['Fotos novas','p'] : im.id%11===0 && im.id!==132 ? ['Saiu do ar','x'] : null;
      return {k, href:'#imovel-'+im.id, foto:im.fotos[0], fin:im.fin, tit:`${im.tipo} · ${im.bairro}`, preco:T.precoI(im).replace(/<small>.*<\/small>/,'/total'), old:im.antes?brl(im.antes):'', attrs:attrs(im), tag, saiu:tag&&tag[1]==='x', valor:T.total(im), t:im.dias};
    }
    const l=T.lanc(id); if(!l) return null;
    return {k, href:'#lancamento-'+l.id, foto:l.foto, fin:'venda', tit:`Lançamento · ${l.nome}`, preco:'A partir de '+brl(l.preco), old:'', attrs:`${l.q} quartos · ${l.ar} m² · ${T.FASE[l.fase]}`, tag:['Lançamento','p'], valor:l.preco, t:5, lanc:true, bairro:l.bairro, curto:brl(l.preco)};
  }
  const attrs = im => [im.q?im.q+' '+plural(im.q,'quarto','quartos'):'', im.v?im.v+' '+plural(im.v,'vaga','vagas'):'', im.a?im.a+' m²':(im.at?im.at+' m²':'')].filter(Boolean).join(' · ');
  const favItems = () => T.favsList().map(itemFav).filter(Boolean);
  const pastas = () => get('pastas',[]);
  const pastaDe = k => pastas().find(p=>p.itens.includes(k));
  const mini = (foto, cls='') => `<span class="pt-u-thumb ${cls}">${img(foto,'')}</span>`;
  const stars = (n, btn) => `<span class="pt-u-stars" ${btn?'role="group" aria-label="Sua nota"':''}>${[1,2,3,4,5].map(i=>btn?`<button type="button" data-nota="${i}" aria-label="Nota ${i} de 5" class="${i<=n?'on':''}">${ic('i-star')}</button>`:ic('i-star', i<=Math.round(n)?'on':'')).join('')}</span>`;
  const seg = (attr, L, cur) => `<div class="pt-u-seg" role="group">${L.map(([k,l])=>`<button type="button" ${attr}="${k}" aria-pressed="${cur===k}">${l}</button>`).join('')}</div>`;
  function cardNovo(im){ return `<a class="pt-u-card" href="#imovel-${im.id}"><span class="pt-u-ph">${img(im.fotos[0], im.tit)}<span class="pt-u-tag n">Novo</span>${T.favBtn('i:'+im.id)}</span><span class="pt-hood">${esc(im.tipo)} · ${esc(im.bairro)}</span><b>${T.precoI(im)}</b><span class="pt-u-at">${attrs(im)}</span></a>`; }
  function quantoCalc(q){
    const parcela=q.renda*.3, i=Math.pow(1.11,1/12)-1, n=q.prazo*12, fin=parcela*(1-Math.pow(1+i,-n))/i;
    return {parcela, fin, maxBuy: Math.round((fin+q.entrada+q.fgts)/5000)*5000, maxRent: Math.round(parcela/50)*50};
  }
  const Q0 = {mode:'buy', renda:10500, entrada:100000, fgts:35000, prazo:30};
  function nomeBusca(b){ if(b.nome) return b.nome; const t=(b.tipos.length===1?b.tipos[0]:'Imóvel'); return `${t}${b.quartos?' '+b.quartos+' quartos':''}${b.pmax?' até '+(b.fin==='aluguel'?brl(T.escala(b.pmax,'aluguel')):brlK(T.escala(b.pmax,'venda'))):''}`; }
  function bateBusca(b){ return T.imoveis().filter(im=>im.fin===b.fin && (!b.tipos.length || b.tipos.includes(im.tipo)) && im.q>=(b.quartos||0) && (!b.pmax || T.total(im)<=T.escala(b.pmax,b.fin)) && (!b.b.length || b.viz || b.b.map(B).includes(im.bairro))); }
  function verBusca(b){ T.buscar({fin:b.fin, tipos:b.tipos.slice(), quartos:b.quartos, pmax:b.pmax?T.escala(b.pmax,b.fin):null, bairro: b.b.length===1 && !b.viz ? B(b.b[0]) : null}); }

  /* ================= Início ================= */
  function inicio(){
    const u=T.user(), c=C(), F=favItems(), buscas=get('buscas',[]), cont=contatosList(), V=get('vistos',[]).map(v=>T.imovel(v.id)).filter(Boolean), q=get('quanto',null);
    const novosTot=buscas.reduce((a,b)=>a+(b.novos||0),0), baixou=F.filter(f=>f.tag&&f.tag[1]==='g').length;
    const passos=[buscas.length>0, F.length>0, u.mora!=null, !!q];
    if(u.novo && passos.filter(Boolean).length<4) return primeiraVisita(u, passos, F);
    const novos = T.imoveis().filter(im=>im.fin==='venda' && im.tipo==='Casa').sort((a,b)=>a.dias-b.dias).slice(0,3);
    const qc = q ? quantoCalc(q) : null;
    const corpo = `<section class="pt-u-stats" aria-label="Resumo">
        <a href="#conta-buscas" class="pt-u-stat hero"><span class="pt-u-sic">${ic('i-bell','i-24')}</span><span class="pt-u-lbl">Novos nas suas buscas</span><b>${novosTot}</b><small>${novosTot?'5 chegaram desde terça':'Nada novo desde terça'}</small></a>
        <a href="#conta-favoritos" class="pt-u-stat"><span class="pt-u-sic">${ic('i-heart','i-24')}</span><span class="pt-u-lbl">Favoritos</span><b>${F.length}</b><small class="${baixou?'g':''}">${baixou?`↓ ${baixou} ${plural(baixou,'baixou','baixaram')} de preço`:'Tudo igual nos seus favoritos'}</small></a>
        <a href="#conta-contatos" class="pt-u-stat"><span class="pt-u-sic">${ic('i-chat','i-24')}</span><span class="pt-u-lbl">Contatos feitos</span><b>${cont.length}</b><small>${cont.length?'O último foi '+quando(cont[0].when).toLowerCase():'Nenhum ainda'}</small></a>
        <a href="#conta-quanto" class="pt-u-stat"><span class="pt-u-sic">${ic('i-calc','i-24')}</span><span class="pt-u-lbl">Você pode pagar até</span><b>${qc?brlK(qc.maxBuy).replace(' mil',' mil'):'—'}</b><small>${qc?'Estimativa com '+brlK(q.entrada)+' de entrada':'Fazer a conta'}</small></a>
      </section>
      <div class="pt-u-row r21">
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Novidades das suas buscas</h2><a href="#conta-buscas">Ver os ${novosTot}</a></div>
          <div class="pt-chips sm" id="u-nb">${[['', 'Todas · '+novosTot]].concat(buscas.filter(b=>b.novos).map(b=>[b.id, nomeBusca(b)+' · '+b.novos])).map(([k,l],i)=>`<button type="button" class="pt-chip" data-nb="${k}" aria-pressed="${!i}">${esc(l)}</button>`).join('')}</div>
          <div class="pt-u-g3" id="u-nb-l">${novos.map(cardNovo).join('')}</div></section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Nos seus favoritos</h2><a href="#conta-favoritos">Ver todos</a></div>
          ${F.length ? `<ul class="pt-u-list">${F.slice(0,4).map(f=>`<li><a href="${f.href}">${f.lanc?`<span class="pt-u-thumb has-tag">${img(f.foto,'')}<em>Lançamento</em></span>`:mini(f.foto, f.saiu?'gray':'')}<span><span class="pt-hood">${esc(f.lanc?f.bairro:f.tit.split(' · ')[1])}</span><b>${f.lanc?`<small>a partir de</small> ${f.curto}`:f.preco}</b></span>${f.tag&&!f.lanc?`<em class="pt-u-chip ${f.tag[1]}">${esc(f.tag[0])}</em>`:''}</a></li>`).join('')}</ul>` : vazio('Toque no coração pra guardar imóveis aqui.','Quando um deles baixar de preço, você fica sabendo.','#busca','Buscar imóveis')}</section>
      </div>
      <div class="pt-u-row r3">
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Buscas salvas</h2><a href="#conta-buscas">Gerenciar</a></div>
          <ul class="pt-u-list">${buscas.map(b=>`<li><a href="#conta-buscas"><span><b>${esc(nomeBusca(b))}</b><small>${({hora:'Alerta na hora',diario:'Alerta diário',semanal:'Alerta semanal',off:'Alerta desligado'})[b.freq]}${b.b.length?' · '+esc(b.b.map(B).slice(0,2).join(' e ')):''}</small></span><em class="pt-u-chip ${b.novos?'y':''}">${b.novos?b.novos+' novos':'nada novo'}</em></a></li>`).join('')}</ul></section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Pastas</h2><a href="#conta-favoritos">+ Nova pasta</a></div>
          <ul class="pt-u-list">${pastas().map(p=>`<li><a href="#conta-favoritos">${mosaico(p)}<span><b>${esc(p.nome)}</b><small>${p.itens.length} imóveis · ${p.com.length?'você e '+esc(p.com.map(x=>x.n.split(' ')[0]).join(', ')):'só você'}</small></span>${avatares(p)}</a></li>`).join('')}</ul>
          <button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-convidar="${esc((pastas()[0]||{}).id||'')}">Convidar alguém</button></section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Bairros</h2><a href="#conta-bairros">Ver bairros</a></div>
          <p class="pt-u-p">Como é morar no <b class="c">${esc(B(u.mora??3))}</b>? Sua nota ajuda quem tá procurando.</p>${stars((get('minhaNota',{n:0})).n, true)}
          <div class="pt-u-q"><span>Pergunta nova no <b class="c">${esc(B(2))}</b></span><p>“A rua do mercado alaga quando chove forte?”</p><a href="#bairro-${bslug(2)}/perguntas">Responder</a></div></section>
      </div>
      <div class="pt-u-row r21">
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Contatos feitos</h2><a href="#conta-contatos">Ver todos</a></div>${tabelaContatos(cont.slice(0,3), true)}</section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Vistos recentemente</h2><a href="#conta-historico">Histórico</a></div>
          <div class="pt-u-g2">${V.slice(0,4).map(im=>`<a class="pt-u-seen" href="#imovel-${im.id}">${mini(im.fotos[0])}<span class="pt-hood">${esc(im.bairro)}</span><b>${T.precoI(im)}</b></a>`).join('') || '<p class="pt-u-p">Os imóveis que você abrir aparecem aqui.</p>'}</div></section>
      </div>`;
    mount(moldura('', `Oi, ${esc(primeiro(u))}`, 'Sua busca desde terça, num lugar só.', corpo), 'Minha conta');
    $('#u-nb').addEventListener('click', e=>{ const b=e.target.closest('[data-nb]'); if(!b) return; $$('[data-nb]').forEach(x=>x.setAttribute('aria-pressed',x===b)); const bb=buscas.find(x=>x.id===b.dataset.nb); const L = bb ? bateBusca(bb).sort((a,c)=>a.dias-c.dias).slice(0,3) : novos; $('#u-nb-l').innerHTML = L.map(cardNovo).join('') || '<p class="pt-u-p">Nada novo nessa busca desde terça.</p>'; });
    ligaNota();
  }
  function primeiraVisita(u, passos, F){
    const c=C(), feitos=passos.filter(Boolean).length;
    const novos=T.imoveis().slice().sort((a,b)=>a.dias-b.dias).slice(0,3);
    const P4=[['Salve sua primeira busca','A gente avisa quando entrar imóvel novo.','Fazer uma busca','data-novabusca','i-bell'],['Guarde um imóvel no coração','Seus favoritos e as mudanças de preço aparecem aqui.','Buscar imóveis','href="#busca"','i-heart'],['Conte como é seu bairro',`Sua nota ajuda quem está procurando casa em ${c.curta}.`,'Escolher meu bairro','data-umora','i-pin'],['Descubra quanto você pode pagar','Leva 1 minuto. O valor fica só com você.','Fazer a conta','href="#conta-quanto"','i-calc']];
    const corpo = `<section class="pt-u-box pt-u-steps" aria-label="Primeiros passos"><div class="pt-u-bh"><h2>Primeiros passos</h2></div>
        <div class="pt-u-g4">${P4.map(([t,p,a,at,i],k)=>`<${at.startsWith('href')?'a':'button type="button"'} ${at} class="pt-u-step ${passos[k]?'ok':''}"><span class="pt-u-sic">${ic(passos[k]?'i-check-s':i,'i-24')}</span><b>${t}</b><span>${p}</span><em>${passos[k]?'Feito':a}</em></${at.startsWith('href')?'a':'button'}>`).join('')}</div></section>
      <div class="pt-u-row r21">
        <section class="pt-u-box"><div class="pt-u-bh"><div><h2>Imóveis novos em ${esc(c.curta)}</h2><small class="pt-muted">Salve uma busca pra ver só o que combina com você.</small></div><a href="#busca">Ver todos</a></div><div class="pt-u-g3">${novos.map(cardNovo).join('')}</div></section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Nos seus favoritos</h2></div>${F.length?`<ul class="pt-u-list">${F.slice(0,4).map(f=>`<li><a href="${f.href}">${mini(f.foto)}<span><span class="pt-hood">${esc(f.tit.split(' · ')[1])}</span><b>${f.preco}</b></span></a></li>`).join('')}</ul>`:vazio('Toque no coração pra guardar imóveis aqui.','Quando um deles baixar de preço, você fica sabendo.','#busca','Buscar imóveis')}</section>
      </div>
      <div class="pt-u-row r3">
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Buscas salvas</h2></div><p class="pt-u-p">Na página de resultados, toque em <b>Salvar busca</b>. Ou crie uma agora, com os filtros que você quiser.</p><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-novabusca>+ Nova busca</button></section>
        <section class="pt-u-box"><div class="pt-u-bh"><h2>Pastas</h2></div><p class="pt-u-p">Pastas servem pra separar seus favoritos e decidir junto com quem vai morar com você.</p><a class="pt-btn pt-btn-out pt-btn-sm" href="#busca">Comece guardando um imóvel</a></section>
        <section class="pt-u-box" id="u-mora"><div class="pt-u-bh"><h2>Bairros</h2></div><label class="pt-field"><span>Em que bairro você mora? Depois você conta como é morar aí.</span><select id="u-mora-s"><option value="">Escolha o bairro</option>${c.bairros.map((b,i)=>`<option value="${i}">${esc(b)}</option>`).join('')}<option value="-1">Moro fora de ${esc(c.n)}</option></select></label><button class="pt-btn pt-btn-green pt-btn-sm" type="button" id="u-mora-ok">Continuar</button></section>
      </div>`;
    mount(moldura('', `Oi, ${esc(primeiro(u))}`, 'Que bom ter você aqui. Em quatro passos sua busca fica pronta.', corpo), 'Minha conta');
    $$('[data-umora]').forEach(b=>b.addEventListener('click',()=>{ $('#u-mora').scrollIntoView({behavior:'smooth',block:'center'}); $('#u-mora-s').focus({preventScroll:true}); }));
    $('#u-mora-ok').addEventListener('click',()=>{ const v=$('#u-mora-s').value; if(v===''){ VC.toast('Escolhe um bairro da lista.'); return; } const uu=T.user(); uu.mora=+v<0?null:+v; set('user',uu); if(+v>=0) location.hash='avaliar-'+bslug(+v); else VC.render(); });
  }
  const vazio = (t,p,href,cta) => `<div class="pt-u-empty"><b>${t}</b><span>${p}</span><a class="pt-btn pt-btn-out pt-btn-sm" href="${href}">${cta}</a></div>`;
  const mosaico = p => `<span class="pt-u-mos" aria-hidden="true">${[0,1,2,3].map(j=>{ const f=p.itens[j] && itemFav(p.itens[j]); return f?img(f.foto,''):'<i></i>'; }).join('')}</span>`;
  const avatares = p => `<span class="pt-u-avs"><span class="pt-avatar sm">${esc(T.inicial(T.user()))}</span>${p.com.map(x=>`<span class="pt-avatar sm g">${esc(x.n.charAt(0))}</span>`).join('')}</span>`;
  function ligaNota(){ $$('[data-nota]').forEach(b=>b.addEventListener('click',()=>{ const n=+b.dataset.nota, m=get('minhaNota',{n:0,txt:'',tags:[]}); m.n=n; set('minhaNota',m); $$('[data-nota]').forEach(x=>x.classList.toggle('on', +x.dataset.nota<=n)); VC.toast(`Nota ${n} de 5 guardada. Quer contar mais? Toque em Ver bairros.`); })); }

  /* ================= Favoritos ================= */
  function favoritos(){
    let tab='todos', ord='rec';
    const corpo = `<section><h2 class="pt-u-h2">Pastas</h2><div class="pt-u-folders" id="u-pastas"></div></section>
      <section><div class="pt-u-bh"><h2 class="pt-u-h2">Todos os favoritos</h2><div class="pt-row">${seg('data-ft',[['todos','Todos'],['venda','Comprar'],['aluguel','Alugar']],'todos')}<label class="pt-sort">Ordenar<select id="u-ord"><option value="rec">Mais recentes</option><option value="pmin">Menor preço</option><option value="mud">Mudou de preço</option></select></label></div></div>
      <div class="pt-u-g4" id="u-favs"></div></section>`;
    const F0=favItems();
    mount(moldura('favoritos','Favoritos', `${F0.length} ${plural(F0.length,'imóvel salvo','imóveis salvos')}, ${pastas().length} ${plural(pastas().length,'pasta','pastas')}.${F0.filter(f=>f.tag&&f.tag[1]==='g').length?' Alguns baixaram de preço esta semana.':''}`, corpo, `<button class="pt-btn pt-btn-out" type="button" data-novapasta>+ Nova pasta</button>`), 'Favoritos');
    const drawPastas = () => { $('#u-pastas').innerHTML = pastas().map(p=>`<article class="pt-u-folder">${mosaico(p)}<div class="pt-row sb"><span><b>${esc(p.nome)}</b><small>${p.itens.length} imóveis</small></span></div><div class="pt-row sb">${avatares(p)}<span class="pt-muted">${p.com.length?'Você e '+esc(p.com.map(x=>x.n.split(' ')[0]).join(', ')):'Só você'}</span><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-convidar="${p.id}">Convidar</button></div></article>`).join('') + `<button type="button" class="pt-u-folder nova" data-novapasta><span aria-hidden="true">+</span><b>Nova pasta</b><small>Ex.: “Perto do trabalho”, “Pra mostrar pra minha mãe”</small></button>`; };
    const draw = () => {
      let L=favItems().filter(f=>tab==='todos'||f.fin===tab);
      if(ord==='pmin') L.sort((a,b)=>a.valor-b.valor); if(ord==='mud') L.sort((a,b)=>(b.old?1:0)-(a.old?1:0));
      const notas=get('notas',{});
      $('#u-favs').innerHTML = L.map(f=>{ const p=pastaDe(f.k), n=notas[f.k]; return `<article class="pt-u-fav ${f.saiu?'off':''}"><a class="pt-u-ph" href="${f.href}">${img(f.foto,f.tit)}${f.tag?`<span class="pt-u-tag ${f.tag[1]}">${esc(f.tag[0])}</span>`:''}</a>${T.favBtn(f.k)}
        <a class="pt-u-fb" href="${f.href}"><span class="pt-hood">${esc(f.tit)}</span><span><b>${f.preco}</b>${f.old?` <s>${f.old}</s>`:''}</span><span class="pt-u-at">${esc(f.attrs)}</span></a>
        ${n?`<p class="pt-u-note">“${esc(n.t)}”<small>${esc(n.por)}</small></p>`:''}
        <div class="pt-u-ff"><label><span class="sr">Pasta</span><select data-pasta="${f.k}"><option value="">Sem pasta</option>${pastas().map(pp=>`<option value="${pp.id}" ${p&&p.id===pp.id?'selected':''}>${esc(pp.nome)}</option>`).join('')}</select></label><button type="button" class="pt-linkish c" data-nota-de="${f.k}">${n?'Editar nota':'+ Nota'}</button></div></article>`; }).join('') || `<div class="pt-u-empty wide"><b>Nenhum favorito ${tab==='venda'?'pra comprar':tab==='aluguel'?'pra alugar':''} ainda.</b><span>Toque no coração de qualquer imóvel pra guardar aqui.</span><a class="pt-btn pt-btn-out pt-btn-sm" href="#busca">Buscar imóveis</a></div>`;
    };
    drawPastas(); draw();
    $('#main').addEventListener('click', e=>{ const t=e.target.closest('[data-ft]'); if(t){ tab=t.dataset.ft; $$('[data-ft]').forEach(x=>x.setAttribute('aria-pressed',x===t)); draw(); }
      if(e.target.closest('.pt-u-fav [data-ptfav]')) setTimeout(()=>{ draw(); }, 0);
      const nd=e.target.closest('[data-nota-de]'); if(nd) notaModal(nd.dataset.notaDe, draw); });
    $('#u-ord').addEventListener('change', e=>{ ord=e.target.value; draw(); });
    $('#main').addEventListener('change', e=>{ const s=e.target.closest('[data-pasta]'); if(!s) return; const L=pastas().map(p=>Object.assign({},p,{itens:p.itens.filter(k=>k!==s.dataset.pasta)})); const p=L.find(x=>x.id===s.value); if(p) p.itens.unshift(s.dataset.pasta); set('pastas',L); drawPastas(); VC.toast(p?`Guardado em “${p.nome}”.`:'Tirado da pasta.'); });
    T.redrawPastas = drawPastas;
  }
  function notaModal(k, depois){
    const n=get('notas',{})[k], f=itemFav(k);
    const el=VC.modal(`${VC.mh(n?'Editar nota':'Nova nota', esc(f?f.tit:''))}<div class="modal-b"><label class="pt-field"><span>Sua nota</span><textarea id="u-nt" rows="3" placeholder="Ex.: a cozinha é pequena, mas o quintal compensa.">${esc(n?n.t:'')}</textarea></label><p class="pt-muted">Quem está na mesma pasta também vê.</p><button class="pt-btn pt-btn-green" type="button" id="u-nt-ok">Salvar nota</button></div>`, {label:'Nota'});
    $('#u-nt-ok',el).addEventListener('click',()=>{ const N=get('notas',{}), v=$('#u-nt',el).value.trim(), p=pastaDe(k); if(v) N[k]={t:v, por:'Você'+(p?', em '+p.nome:'')}; else delete N[k]; set('notas',N); VC.closeModal(); depois&&depois(); });
  }
  function novaPasta(){
    const el=VC.modal(`${VC.mh('Nova pasta','Pra separar favoritos e decidir junto com quem vai morar com você.')}<div class="modal-b"><label class="pt-field"><span>Nome da pasta</span><input id="u-np" placeholder="Ex.: Perto do trabalho"></label><button class="pt-btn pt-btn-green" type="button" id="u-np-ok">Criar pasta</button></div>`, {label:'Nova pasta'});
    const ok=()=>{ const v=$('#u-np',el).value.trim(); if(!v){ VC.fieldErr($('#u-np',el),'Dá um nome pra pasta.'); return; } const L=pastas(); L.push({id:'p'+agora(), nome:v, com:[], itens:[]}); set('pastas',L); VC.closeModal(); VC.toast(`Pasta “${v}” criada. Escolha a pasta em cada favorito.`); VC.render(); };
    $('#u-np-ok',el).addEventListener('click',ok); $('#u-np',el).addEventListener('keydown',e=>{ if(e.key==='Enter') ok(); });
  }
  function convidar(id){
    const p=pastas().find(x=>x.id===id) || pastas()[0]; if(!p){ VC.toast('Crie uma pasta primeiro.'); return; }
    let perm='edit';
    const el=VC.modal(`<div id="cv"></div>`, {label:'Convidar para a pasta'});
    const form = () => { $('#cv',el).innerHTML = `${VC.mh(`Convidar para “${esc(p.nome)}”`,'Quem você convidar vê os imóveis da pasta e as notas. Suas buscas e quanto você pode pagar continuam só com você.')}<div class="modal-b">
        <label class="pt-field"><span>E-mail ou WhatsApp</span><input id="cv-c" placeholder="nome@email.com ou (12) 98123-4567"></label>
        <div class="pt-field"><span>O que essa pessoa pode fazer</span>${seg('data-perm',[['view','Só ver'],['edit','Ver e editar']],perm)}<small class="pt-muted" id="cv-h"></small></div>
        <div class="pt-u-who"><span class="pt-u-lbl">Quem já está na pasta</span><div><span class="pt-avatar sm">${esc(T.inicial(T.user()))}</span><span><b>${esc(T.user().nome)} (você)</b><small>Criou a pasta</small></span></div>${p.com.map(x=>`<div><span class="pt-avatar sm g">${esc(x.n.charAt(0))}</span><span><b>${esc(x.n)}</b><small>${x.perm==='edit'?'Pode ver e editar':'Só vê'}</small></span></div>`).join('')}</div>
        <div class="pt-row sb"><button class="pt-linkish c" type="button" data-share>${ic('i-share','i-12')} Copiar link da pasta</button><span class="pt-row"><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-close>Cancelar</button><button class="pt-btn pt-btn-green pt-btn-sm" type="button" id="cv-go">Enviar convite</button></span></div></div>`;
      const h=()=>{ $('#cv-h',el).textContent = perm==='edit'?'Pode adicionar e tirar imóveis e escrever notas. Pra editar, precisa entrar com uma conta ValeCasa.':'Vê os imóveis e as notas, mas não muda nada na pasta.'; }; h();
      $('#cv',el).addEventListener('click', e=>{ const b=e.target.closest('[data-perm]'); if(b){ perm=b.dataset.perm; $$('[data-perm]',el).forEach(x=>x.setAttribute('aria-pressed',x===b)); h(); } });
      $('#cv-go',el).addEventListener('click',()=>{ const v=$('#cv-c',el).value.trim(); if(v.length<6){ VC.fieldErr($('#cv-c',el),'Coloca o e-mail ou o WhatsApp de quem você quer chamar.'); return; }
        const nm=v.includes('@')?v.split('@')[0].split(/[._-]/)[0]:'Convidado'; const nome=nm.charAt(0).toUpperCase()+nm.slice(1);
        const L=pastas(); L.find(x=>x.id===p.id).com.push({n:nome, perm}); set('pastas',L);
        $('#cv',el).innerHTML = `${VC.mh('Pronto, convite enviado')}<div class="modal-b">${VC.okState(`${esc(nome)} recebe um link`, 'Dá pra ver os imóveis da pasta mesmo sem conta.')}</div>`; T.redrawPastas && T.redrawPastas(); });
    };
    form();
  }

  /* ================= Buscas salvas + Nova busca ================= */
  function buscas(){
    const L=get('buscas',[]), tot=L.reduce((a,b)=>a+(b.novos||0),0);
    const corpo = `${L.map(b=>`<article class="pt-u-box pt-u-busca"><div class="pt-u-bl"><div class="pt-row"><h2>${esc(nomeBusca(b))}</h2><em class="pt-u-chip ${b.novos?'y':''}">${b.novos?b.novos+' novos':'nada novo'}</em></div>
        <div class="pt-u-filt">${[b.fin==='venda'?'Comprar':'Alugar', ...b.tipos, b.quartos?b.quartos+'+ quartos':'', b.pmax?'Até '+(b.fin==='aluguel'?brl(T.escala(b.pmax,'aluguel')):brlK(T.escala(b.pmax,'venda'))):'', b.extra||''].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')}${(b.b.length?b.b.map(B):['Qualquer bairro']).map(t=>`<span class="c">${esc(t)}</span>`).join('')}${b.viz?'<span>+ vizinhos</span>':''}</div>
        <small class="pt-muted">${(n=>n+" "+plural(n,"imóvel bate","imóveis batem"))(bateBusca(b).length || b.total)} com essa busca hoje</small>
        <div class="pt-row pt-u-bacts"><button type="button" class="pt-btn pt-btn-green pt-btn-sm" data-ver="${b.id}">Ver imóveis</button><button type="button" class="pt-u-bact" data-editar="${b.id}">${ic('i-adjust','i-20')}Editar filtros</button><button type="button" class="pt-u-bact" data-renomear="${b.id}">${ic('i-pencil','i-20')}Renomear</button><button type="button" class="pt-u-bact del" data-excluir="${b.id}">${ic('i-trash','i-20')}Excluir</button></div></div>
        <div class="pt-u-br"><span class="pt-u-lbl">Me avisar</span>${seg('data-freq-'+b.id, FREQ, b.freq)}<small class="pt-muted">${FREQ_HELP[b.freq]}</small></div></article>`).join('') || `<div class="pt-u-empty wide"><b>Nenhuma busca salva ainda.</b><span>Salve uma busca e a gente te avisa quando entrar imóvel novo.</span><button class="pt-btn pt-btn-green pt-btn-sm" type="button" data-novabusca>+ Nova busca</button></div>`}
      <section class="pt-u-tip"><span class="pt-btn pt-btn-out pt-btn-sm" aria-hidden="true">${ic('i-bell','i-20')} Salvar busca</span><p><b>Dica:</b> filtrou e gostou do resultado? Toque em Salvar busca na própria página de resultados. Dá pra salvar até 10 buscas.</p></section>`;
    mount(moldura('buscas','Buscas salvas', tot?`A gente te avisa quando entrar imóvel novo. ${tot} chegaram desde terça.`:'A gente te avisa quando entrar imóvel novo.', corpo, `<button class="pt-btn pt-btn-green" type="button" data-novabusca>+ Nova busca</button>`), 'Buscas salvas');
    $('#main').addEventListener('click', e=>{
      const L=get('buscas',[]), fb=e.target.closest('button');
      if(!fb) return; const a=[...fb.attributes].find(x=>x.name.startsWith('data-freq-'));
      if(a){ const b=L.find(x=>x.id===a.name.slice(10)); b.freq=a.value; set('buscas',L); VC.render(); return; }
      const id = fb.dataset.ver || fb.dataset.editar || fb.dataset.renomear || fb.dataset.excluir; if(!id) return; const b=L.find(x=>x.id===id);
      if(fb.dataset.ver) verBusca(b);
      else if(fb.dataset.editar) novaBusca(b);
      else if(fb.dataset.renomear){ const el=VC.modal(`${VC.mh('Renomear busca')}<div class="modal-b"><label class="pt-field"><span>Nome</span><input id="u-rn" value="${esc(nomeBusca(b))}"></label><button class="pt-btn pt-btn-green" type="button" id="u-rn-ok">Salvar</button></div>`,{label:'Renomear'}); $('#u-rn-ok',el).addEventListener('click',()=>{ b.nome=$('#u-rn',el).value.trim()||null; set('buscas',L); VC.closeModal(); VC.render(); }); }
      else if(fb.dataset.excluir){ if(fb.dataset.ok){ set('buscas',L.filter(x=>x!==b)); VC.toast('Busca excluída.'); VC.render(); } else { fb.dataset.ok=1; fb.textContent='Confirmar exclusão'; fb.classList.add('pt-danger'); } }
    });
  }
  function novaBusca(ed){
    const q=get('quanto',null), qc=q?quantoCalc(q):null;
    const s = ed ? JSON.parse(JSON.stringify(ed)) : {id:'n'+agora(), fin:'venda', tipos:['Casa'], quartos:3, pmax: qc?qc.maxBuy:480000, b:[], viz:true, freq:'hora', novos:0};
    if(!ed && T.user().mora!=null) s.b=[T.user().mora];
    const TIPOS=['Casa','Apartamento','Sobrado','Terreno','Chácara','Kitnet'];
    const el=VC.modal(`<div id="nb"></div>`, {label:'Nova busca'}); el.querySelector('.modal').classList.add('pt-modal-wide');
    const draw = (feito) => {
      const n=bateBusca(s).length, nome=nomeBusca(Object.assign({},s,{nome:s.nomeEd||null}));
      if(feito){ $('#nb',el).innerHTML = `${VC.mh('Busca salva')}<div class="modal-b">${VC.okState(`“${esc(nome)}” está nas suas buscas`, s.freq==='off'?'Os imóveis novos aparecem no seu Início, sem aviso.':'A gente te avisa '+({hora:'assim que entrar imóvel novo',diario:'com um resumo por dia',semanal:'com um resumo por semana'})[s.freq]+'.').replace('<button class="btn btn-outline btn-sm" type="button" data-close>Fechar</button>',`<span class="pt-row"><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-close>Concluir</button><button class="pt-btn pt-btn-green pt-btn-sm" type="button" id="nb-ver">Ver os ${n} imóveis</button></span>`)}</div>`; const v=$('#nb-ver',el); if(v) v.addEventListener('click',()=>{ VC.closeModal(); verBusca(s); }); return; }
      $('#nb',el).innerHTML = `${VC.mh(ed?'Editar busca':'Nova busca','Diz o que você procura. A gente te avisa quando entrar imóvel novo.')}<div class="modal-b pt-nb">
        ${seg('data-nfin',[['venda','Comprar'],['aluguel','Alugar']],s.fin)}
        <div class="pt-field"><span>Tipo de imóvel</span><div class="pt-chips sm">${TIPOS.map(t=>`<button type="button" class="pt-chip" data-ntipo="${t}" aria-pressed="${s.tipos.includes(t)}">${t}</button>`).join('')}</div></div>
        <div class="pt-field"><span>Bairros</span><div class="pt-u-tagin">${s.b.map(i=>`<span class="c">${esc(B(i))}<button type="button" data-nrm="${i}" aria-label="Tirar ${esc(B(i))}">×</button></span>`).join('')}<select id="nb-add" aria-label="Adicionar bairro"><option value="">+ Adicionar bairro</option>${C().bairros.map((b,i)=>s.b.includes(i)?'':`<option value="${i}">${esc(b)}</option>`).join('')}</select></div>
          <label class="pt-check"><input type="checkbox" id="nb-viz" ${s.viz?'checked':''}> Incluir bairros vizinhos</label></div>
        <div class="pt-u-2c"><label class="pt-field"><span>${s.fin==='venda'?'Preço máximo':'Aluguel máximo (total)'}</span><select id="nb-p">${(s.fin==='venda'?[250000,350000,480000,600000,800000,1200000,0]:[1000,1500,2000,2500,3500,5000,0]).map(v=>`<option value="${v}" ${v===s.pmax?'selected':''}>${v?'Até '+(s.fin==='venda'?brlK(T.escala(v,'venda')):brl(T.escala(v,'aluguel'))):'Qualquer valor'}</option>`).join('')}${qc&&s.fin==='venda'&&![250000,350000,480000,600000,800000,1200000].includes(qc.maxBuy)?`<option value="${qc.maxBuy}" ${qc.maxBuy===s.pmax?'selected':''}>Até ${brlK(qc.maxBuy)} (sua conta)</option>`:''}</select>${s.fin==='venda'?`<small class="pt-muted">${qc?'Usamos o valor do seu <a href="#conta-quanto" data-close>Quanto posso pagar</a>.':'Não sabe? Faça a conta em <a href="#conta-quanto" data-close>Quanto posso pagar</a>.'}</small>`:''}</label>
          <div class="pt-field"><span>Quartos</span>${seg('data-nq',[[0,'Todos'],[1,'1+'],[2,'2+'],[3,'3+'],[4,'4+']].map(([a,b])=>[String(a),b]),String(s.quartos))}</div></div>
        <label class="pt-field"><span>Nome da busca</span><input id="nb-nome" value="${esc(s.nomeEd||nomeBusca(Object.assign({},s,{nome:null})))}"><small class="pt-muted">Sugerimos um nome a partir dos filtros. Pode trocar.</small></label>
        <div class="pt-field"><span>Me avisar</span>${seg('data-nfreq',FREQ,s.freq)}</div>
        <div class="pt-row sb"><span class="pt-muted"><b class="pt-u-big">${n}</b> ${plural(n,"imóvel bate","imóveis batem")} com isso hoje</span><span class="pt-row"><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-close>Cancelar</button><button class="pt-btn pt-btn-green pt-btn-sm" type="button" id="nb-ok">Salvar busca</button></span></div></div>`;
    };
    el.addEventListener('click', e=>{
      const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
      if(d.nfin){ s.fin=d.nfin; s.pmax = s.fin==='venda' ? (qc?qc.maxBuy:480000) : 2500; draw(); }
      else if(d.ntipo){ s.tipos = s.tipos.includes(d.ntipo) ? s.tipos.filter(t=>t!==d.ntipo) : s.tipos.concat(d.ntipo); draw(); }
      else if(d.nrm){ s.b=s.b.filter(i=>i!==+d.nrm); draw(); }
      else if(d.nq!=null){ s.quartos=+d.nq; draw(); }
      else if(d.nfreq){ s.freq=d.nfreq; draw(); }
      else if(b.id==='nb-ok'){ const nm=$('#nb-nome',el).value.trim(); s.nome = nm && nm!==nomeBusca(Object.assign({},s,{nome:null})) ? nm : (ed&&ed.nome&&nm===ed.nome?nm:null); delete s.nomeEd; s.total=bateBusca(s).length;
        const L=get('buscas',[]).filter(x=>x.id!==s.id); L.unshift(s); set('buscas',L.slice(0,10)); draw(true); $$('[data-close]',el).forEach(x=>x.addEventListener('click',()=>setTimeout(()=>{ if(/^#conta/.test(location.hash)) VC.render(); },0))); }
    });
    el.addEventListener('change', e=>{ if(e.target.id==='nb-add' && e.target.value!==''){ s.b.push(+e.target.value); draw(); } if(e.target.id==='nb-viz'){ s.viz=e.target.checked; draw(); } if(e.target.id==='nb-p'){ s.pmax=+e.target.value; draw(); } });
    el.addEventListener('input', e=>{ if(e.target.id==='nb-nome') s.nomeEd=e.target.value; });
    draw();
  }
  document.addEventListener('click', e=>{
    if(e.target.closest('[data-novabusca]')){ e.preventDefault(); if(!T.user()){ login({ir:'conta-buscas'}); return; } novaBusca(); }
    if(e.target.closest('[data-novapasta]')){ e.preventDefault(); novaPasta(); }
    const c=e.target.closest('[data-convidar]'); if(c){ e.preventDefault(); convidar(c.dataset.convidar); }
  });

  /* ================= Contatos ================= */
  const ST = [['none','+ Marcar'],['wait','Esperando retorno'],['visit','Visitei'],['deal','Negociando'],['drop','Descartei']];
  function contatosList(){
    return get('contatos',[]).map((c,k)=>{
      const hid = !c.id && /^imovel-(\d+)$/.test(c.hash||'') ? +c.hash.slice(7) : c.id;
      const im = hid ? T.imovel(hid) : null, l = !im && /^lancamento-/.test(c.hash||'') ? T.lanc(c.hash.slice(11)) : null;
      const an = im ? (D.corretores[im.an]||D.corretores.prop) : null;
      return {k, st:c.st||'none', when:c.when, canal:c.canal||'Formulário do site', foto: im?im.fotos[0] : l?l.foto : 'cid-rua-sol', tit: im?`${im.tipo} · ${im.bairro}` : (l?'Lançamento · '+l.nome : c.t), preco: im?T.precoI(im).replace(/<small>.*<\/small>/,'/total'):(l?'A partir de '+brl(l.preco):''), at: im?attrs(im):'', who: an ? an.n.split(' ')[0] : (c.who||'Anunciante'), emp: an ? (an.agencia?an.n:an.tipo) : (c.who&&c.who.includes(' ')?c.who:''), href: im?'#imovel-'+im.id : '#'+(c.hash||'busca')};
    }).sort((a,b)=>b.when-a.when);
  }
  function tabelaContatos(L, curto){
    if(!L.length) return `<p class="pt-u-p">Quando você chamar um anunciante, o contato aparece aqui.</p>`;
    return `<div class="pt-u-tbl" role="table"><div class="pt-u-tr h" role="row"><span>Imóvel</span><span>Anunciante</span><span>Quando</span><span>Andamento</span>${curto?'':'<span></span>'}</div>
      ${L.map(c=>`<div class="pt-u-tr ${c.st==='drop'?'off':''}" role="row"><a href="${c.href}" class="pt-u-ti">${mini(c.foto)}<span><span class="pt-hood">${esc(c.tit)}</span><b>${c.preco}</b>${curto?'':`<small>${esc(c.at)}</small>`}</span></a>
        <span><b>${esc(c.who)}</b><small>${esc(c.emp?c.emp+' · ':'')}${esc(c.canal)}</small></span><span>${quando(c.when)}</span>
        <label class="pt-u-st s-${c.st}"><span class="sr">Andamento</span><i class="pt-u-dot" aria-hidden="true"></i><select data-st="${c.k}">${ST.map(([v,l])=>`<option value="${v}" ${v===c.st?'selected':''}>${l}</option>`).join('')}</select></label>
        ${curto?'':`<span class="pt-u-ta"><button type="button" class="pt-linkish c" data-soon="Abriria o ${c.canal==='Ligação'?'telefone':'WhatsApp'} de ${esc(c.who)}.">${c.canal==='Ligação'?'Ver telefone':c.canal==='WhatsApp'?'Chamar no WhatsApp':'Mandar outra mensagem'}</button></span>`}</div>`).join('')}</div>`;
  }
  document.addEventListener('change', e=>{ const s=e.target.closest('[data-st]'); if(!s) return; const L=get('contatos',[]); L[+s.dataset.st].st=s.value; set('contatos',L); s.parentNode.className='pt-u-st s-'+s.value; s.closest('.pt-u-tr').classList.toggle('off', s.value==='drop'); if(location.hash==='#conta-contatos') VC.render(); });
  function contatos(){
    let f='all'; const corpo = `<div class="pt-chips sm" id="u-cf"></div><section class="pt-u-box" id="u-ct"></section><p class="pt-muted">O andamento é só seu: o anunciante não vê. Contatos sem marcação há mais de 30 dias ganham a pergunta “Ainda tem interesse?” no Início.</p>`;
    mount(moldura('contatos','Contatos','Os anunciantes que você chamou. A conversa acontece no WhatsApp ou no e-mail, então marque aqui em que pé está cada um.', corpo), 'Contatos');
    const draw = () => { const L=contatosList(); $('#u-cf').innerHTML = [['all','Todos']].concat(ST.slice(1)).map(([k,l])=>`<button type="button" class="pt-chip" data-cf="${k}" aria-pressed="${f===k}">${l} · ${k==='all'?L.length:L.filter(c=>c.st===k).length}</button>`).join(''); const X=L.filter(c=>f==='all'||c.st===f); $('#u-ct').innerHTML = X.length?tabelaContatos(X):`<p class="pt-u-p">${L.length?'Nenhum contato com esse andamento.':'Você ainda não chamou nenhum anunciante. Quando chamar, o contato aparece aqui.'}</p>`; };
    draw(); $('#u-cf').addEventListener('click', e=>{ const b=e.target.closest('[data-cf]'); if(b){ f=b.dataset.cf; draw(); } });
  }

  /* ================= Histórico ================= */
  function historico(){
    let tab='seen';
    const corpo = `${seg('data-ht',[['seen','Imóveis vistos'],['searches','Buscas recentes']],'seen')}<div id="u-hist"></div>`;
    mount(moldura('historico','Histórico','O que você viu e buscou nos últimos 30 dias. Só você vê.', corpo, `<button class="pt-btn pt-btn-out" type="button" id="u-limpa">Limpar histórico</button>`), 'Histórico');
    const draw = () => {
      if(tab==='seen'){ const V=get('vistos',[]).filter(v=>T.imovel(v.id)); const grupos={}; V.forEach(v=>{ const g=quando(v.t); (grupos[g]=grupos[g]||[]).push(v); });
        $('#u-hist').innerHTML = Object.keys(grupos).length ? Object.entries(grupos).map(([g,L])=>`<section><h2 class="pt-u-h2">${g}</h2><div class="pt-u-g4">${L.map(v=>{ const im=T.imovel(v.id); return `<article class="pt-u-fav"><a class="pt-u-ph" href="#imovel-${im.id}">${img(im.fotos[0],im.tit)}</a>${T.favBtn('i:'+im.id)}<a class="pt-u-fb" href="#imovel-${im.id}"><span class="pt-hood">${esc(im.tipo)} · ${esc(im.bairro)}</span><b>${T.precoI(im)}</b><small class="pt-muted">Visto às ${new Date(v.t).getHours()}h${String(new Date(v.t).getMinutes()).padStart(2,'0')}</small></a></article>`; }).join('')}</div></section>`).join('') : `<div class="pt-u-empty wide"><b>Nada por aqui.</b><span>Os imóveis que você abrir aparecem nesta lista por 30 dias.</span><a class="pt-btn pt-btn-out pt-btn-sm" href="#busca">Buscar imóveis</a></div>`;
      } else { const S=T.user().novo?[]:[[['Comprar','Casa','3+ quartos','Até '+brlK(T.escala(480000,'venda'))],[1],'Hoje, 14h15',true],[['Comprar','Casa','Com piscina'],[11],'Ontem, 20h05'],[['Alugar','Apartamento','Até '+brl(T.escala(2500,'aluguel'))],[0,12],'Ontem, 19h50'],[['Comprar','Terreno'],[11],'Segunda, 23 nov']];
        $('#u-hist').innerHTML = !S.length ? `<div class="pt-u-empty wide"><b>Nenhuma busca recente.</b><span>As buscas que você fizer aparecem aqui por 30 dias.</span><a class="pt-btn pt-btn-out pt-btn-sm" href="#busca">Buscar imóveis</a></div>` : `<section class="pt-u-box"><ul class="pt-u-list">${S.map(([t,b,w,salva],k)=>`<li><div class="pt-u-hs"><span class="pt-u-filt">${t.map(x=>`<span>${esc(x)}</span>`).join('')}${b.map(i=>`<span class="c">${esc(B(i))}</span>`).join('')}</span><small class="pt-muted">${w}</small></div><span class="pt-row"><button type="button" class="pt-linkish c" data-hbusca="${k}">Buscar de novo</button>${salva?'<em class="pt-u-chip">Já está salva</em>':'<button type="button" class="pt-linkish c" data-novabusca>Salvar busca</button>'}</span></li>`).join('')}</ul></section>`;
        $$('[data-hbusca]').forEach(b=>b.addEventListener('click',()=>{ const [t,bb]=S[+b.dataset.hbusca]; T.buscar({fin:t[0]==='Alugar'?'aluguel':'venda', tipos:[t[1]], bairro:B(bb[0])}); }));
      }
    };
    draw();
    $('#main').addEventListener('click', e=>{ const t=e.target.closest('[data-ht]'); if(t){ tab=t.dataset.ht; $$('[data-ht]').forEach(x=>x.setAttribute('aria-pressed',x===t)); draw(); } });
    $('#u-limpa').addEventListener('click', e=>{ const b=e.currentTarget; if(!b.dataset.ok){ b.dataset.ok=1; b.textContent='Confirmar: apagar tudo'; b.classList.add('pt-danger'); return; } set('vistos',[]); VC.toast('Histórico apagado.'); VC.render(); });
  }

  /* ================= Bairros ================= */
  function bairros(){
    const u=T.user(), m=get('minhaNota',{n:0,txt:'',tags:[]}), seg0=get('seguindo',[]);
    let qt='mine';
    const corpo = `${u.mora!=null?`<section class="pt-u-box pt-u-mora"><div><span class="pt-u-lbl">Onde você mora</span><h2>${esc(B(u.mora))}</h2><span class="pt-muted">Sua nota</span>${stars(m.n,true)}</div>
        <div>${m.txt?`<p class="pt-u-quote">“${esc(m.txt)}”</p>`:'<p class="pt-u-p">Você ainda não contou como é morar aí.</p>'}<div class="pt-u-filt">${(m.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
        <span class="pt-row"><a class="pt-btn pt-btn-out pt-btn-sm" href="#avaliar-${bslug(u.mora)}">${m.txt?'Editar avaliação':'Avaliar o bairro'}</a>${m.txt&&!u.novo?'<small class="pt-muted">12 pessoas acharam útil</small>':''}</span></div></section>`
        : `<section class="pt-u-box"><p class="pt-u-p">Conte em que bairro você mora no seu <a href="#conta-perfil">Perfil</a> para avaliar como é morar aí.</p></section>`}
      <section class="pt-u-box"><div class="pt-u-bh"><h2>Perguntas e respostas</h2>${seg('data-qt',[['mine','Minhas perguntas'],['ans','Minhas respostas']],'mine')}</div><ul class="pt-u-list" id="u-qs"></ul></section>
      <section><div class="pt-u-bh"><div><h2 class="pt-u-h2">Bairros que você acompanha</h2><small class="pt-muted">Você recebe perguntas novas e imóveis novos desses bairros.</small></div></div>
        <div class="pt-u-g3">${seg0.map(i=>{ const o=AV.by(BG(i)), nota=o&&o.show; return `<article class="pt-u-box pt-u-bf"><div class="pt-row sb"><b>${esc(B(i))}</b>${nota?`<span class="pt-row">${stars(nota)}<b>${String(nota).replace('.',',')}</b></span>`:''}</div><small class="pt-muted">${o?o.n:0} avaliações</small><div class="pt-u-filt">${(o&&o.tags||[]).slice(0,2).map(([t])=>`<span>${esc(t)}</span>`).join('')}</div><span class="pt-u-chip ${i===2?'y':''}">${i===1?'1 pergunta nova · 8 imóveis novos':i===2?'2 respostas novas pra você':'Nada novo desde terça'}</span><span class="pt-row"><a class="pt-linkish c" href="#bairro-${bslug(i)}">Ver bairro</a><button type="button" class="pt-linkish" data-unf="${i}">Deixar de acompanhar</button></span></article>`; }).join('')}
          <label class="pt-u-box pt-u-add"><span aria-hidden="true">+</span><b>Acompanhar outro bairro</b><select id="u-seg"><option value="">Escolha o bairro</option>${C().bairros.map((b,i)=>seg0.includes(i)?'':`<option value="${i}">${esc(b)}</option>`).join('')}</select></label></div></section>`;
    mount(moldura('bairros','Bairros','Quem mora conta como é. Suas avaliações, perguntas e os bairros que você acompanha.', corpo, `<a class="pt-btn pt-btn-out" href="#bairro-${bslug(u.mora??2)}/perguntas">Fazer uma pergunta</a>`), 'Bairros');
    const Q = () => u.novo ? [] : qt==='mine' ? [[2,'perguntou há 2 dias','A rua do mercado alaga quando chove forte?','“Só na esquina, e escoa rápido.” — Ana, moradora há 6 anos','2 respostas novas','y'],[1,'perguntou dia 18 nov','Tem escola estadual perto da praça?','4 respostas','respondida','']]
      : [[u.mora??3,'você respondeu ontem','O bairro é seguro pra caminhar à noite?','“Nas ruas principais sim, bem iluminadas.” — você','5 acharam útil',''],[u.mora??3,'você respondeu dia 10 nov','Tem feira livre no bairro?','“Toda quinta de manhã, na praça.” — você','3 acharam útil','']];
    const draw = () => { $('#u-qs').innerHTML = !Q().length ? `<li class="pt-u-p">${qt==='mine'?'Você ainda não fez nenhuma pergunta. Na página de cada bairro, quem mora lá responde.':'Você ainda não respondeu nenhuma pergunta.'}</li>` : Q().map(([i,w,t,s,bd,c])=>`<li><a href="#bairro-${bslug(i)}/perguntas"><span><small><b class="c">${esc(B(i))}</b> · ${w}</small><b>${t}</b><small>${s}</small></span><em class="pt-u-chip ${c}">${bd}</em></a></li>`).join(''); };
    draw(); ligaNota();
    $('#main').addEventListener('click', e=>{ const t=e.target.closest('[data-qt]'); if(t){ qt=t.dataset.qt; $$('[data-qt]').forEach(x=>x.setAttribute('aria-pressed',x===t)); draw(); } const uf=e.target.closest('[data-unf]'); if(uf){ set('seguindo', get('seguindo',[]).filter(x=>x!==+uf.dataset.unf)); VC.render(); } });
    $('#u-seg').addEventListener('change', e=>{ if(e.target.value==='') return; set('seguindo', get('seguindo',[]).concat(+e.target.value)); VC.toast(`Agora você acompanha o ${B(+e.target.value)}.`); VC.render(); });
  }

  /* ================= Quanto posso pagar ================= */
  function quanto(){
    const q=Object.assign({}, Q0, get('quanto',{}));
    const corpo = `<div class="pt-u-calc"><section class="pt-u-box" id="u-qin"></section><section class="pt-u-res" id="u-qres" aria-live="polite"></section></div>
      <div class="pt-u-g3">${[['Guarde uns 5% para os custos','ITBI, escritura e registro costumam somar de 4% a 5% do valor do imóvel.'],['Simule no banco antes de visitar','Com a simulação na mão, você negocia com mais segurança.'],['A conta fica salva só pra você','Ela aparece no seu Início e preenche o preço das buscas novas. Dá pra refazer quando quiser.']].map(([t,p])=>`<div class="pt-u-tipc">${ic('i-check-s','i-20')}<b>${t}</b><span>${p}</span></div>`).join('')}</div>`;
    mount(moldura('quanto','Quanto posso pagar','Uma conta rápida pra você buscar na faixa certa. Esses números ficam só com você e nunca vão para o anunciante.', corpo), 'Quanto posso pagar');
    const rng = (id,l,v,min,max,step,help) => `<div class="pt-sim-row"><div class="pt-sim-rh"><label for="${id}"><b>${l}</b></label><span>${brl(v)}</span></div><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${v}" style="--p:${(v-min)/(max-min)*100}%"><small>${help}</small></div>`;
    const drawIn = () => { const buy=q.mode==='buy';
      $('#u-qin').innerHTML = `<div class="pt-sim pt-u-sim">${seg('data-qm',[['buy','Comprar'],['rent','Alugar']],q.mode)}
        ${rng('q-renda','Renda da família por mês',q.renda,2000,40000,500,'Some a renda de quem vai dividir as contas.')}
        ${buy?rng('q-entrada','Entrada',q.entrada,0,500000,5000,'O dinheiro que você já tem guardado pra dar de entrada.')+rng('q-fgts','FGTS',q.fgts,0,300000,5000,'Se for usar o FGTS, coloque o saldo aqui. Pode deixar em zero.')+`<div class="pt-field"><span>Prazo do financiamento</span>${seg('data-qp',[['20','20 anos'],['30','30 anos'],['35','35 anos']],String(q.prazo))}</div>`:''}</div>`; };
    const drawRes = () => { const buy=q.mode==='buy', r=quantoCalc(q);
      const nI = T.imoveis().filter(im=>buy ? im.fin==='venda' && im.preco<=r.maxBuy : im.fin==='aluguel' && T.total(im)<=r.maxRent).length + (buy?T.lancs().filter(l=>l.preco<=r.maxBuy).length:0);
      $('#u-qres').innerHTML = `<span class="pt-u-lbl">${buy?'Você consegue imóveis de até':'Um aluguel confortável é de até'}</span><b class="pt-u-qv">${buy?brlK(r.maxBuy):brl(r.maxRent)+'/total'}</b><span>${buy?`Com parcela de ${brl(r.parcela)} por mês em ${q.prazo} anos.`:'Contando aluguel, condomínio e IPTU juntos.'}</span>
        ${buy?`<div class="pt-sim-bar"><i class="p" style="flex:${r.fin}"></i><i class="g" style="flex:${q.entrada||.001}"></i><i class="y" style="flex:${q.fgts||.001}"></i></div><ul class="pt-u-leg"><li><i class="p"></i>Financiado ${brlK(r.fin)}</li><li><i class="g"></i>Entrada ${brlK(q.entrada)}</li><li><i class="y"></i>FGTS ${brlK(q.fgts)}</li></ul>`:''}
        <button class="pt-btn pt-btn-green" type="button" id="q-ver">${buy?'Ver imóveis até '+brlK(r.maxBuy):'Ver aluguéis até '+brl(r.maxRent)}</button><small>${nI} ${buy?'imóveis à venda':'aluguéis'} em ${esc(C().curta)} nessa faixa hoje</small>
        <p>${buy?'É uma estimativa, não aprovação de crédito. Usamos parcela de até 30% da renda e juros de 11% ao ano. O banco vai olhar também seu histórico e outras dívidas.':'É uma estimativa. Usamos até 30% da renda da família para o total do aluguel.'}</p>`;
      $('#q-ver').addEventListener('click',()=>T.buscar(buy?{fin:'venda', pmax:r.maxBuy}:{fin:'aluguel', pmax:r.maxRent}));
      set('quanto', Object.assign({}, q, {feita:agora()}));
    };
    drawIn(); drawRes();
    $('#u-qin').addEventListener('input', e=>{ const k=e.target.id.replace('q-',''); if(!(k in q)) return; q[k]=+e.target.value; const sp=e.target.closest('.pt-sim-row').querySelector('.pt-sim-rh span'); sp.textContent=brl(q[k]); e.target.style.setProperty('--p',(e.target.value-e.target.min)/(e.target.max-e.target.min)*100+'%'); drawRes(); });
    $('#u-qin').addEventListener('click', e=>{ const m=e.target.closest('[data-qm]'), p=e.target.closest('[data-qp]'); if(m){ q.mode=m.dataset.qm; drawIn(); drawRes(); } if(p){ q.prazo=+p.dataset.qp; $$('[data-qp]').forEach(x=>x.setAttribute('aria-pressed',x===p)); drawRes(); } });
  }

  /* ================= Perfil ================= */
  function perfil(){
    const u=T.user(), q=get('quanto',null), qc=q?quantoCalc(q):null; let neg=u.neg||'buy', interesse=(u.interesse||[]).slice();
    const corpo = `<div class="pt-u-2c top"><section class="pt-u-box"><h2 class="pt-u-h2">Seus dados</h2><p class="pt-muted">Usados pra preencher o contato com anunciantes, pra você não digitar de novo.</p>
        <div class="pt-row"><span class="pt-avatar xl">${esc(T.inicial(u))}</span><button class="pt-btn pt-btn-out pt-btn-sm" type="button" data-soon="Trocar a foto entra no site final.">Trocar foto</button></div>
        <label class="pt-field"><span>Nome</span><input id="pf-nome" value="${esc(u.nome)}" autocomplete="name"></label>
        <label class="pt-field"><span>WhatsApp <small class="pt-muted">(opcional)</small></span><input id="pf-tel" value="${esc(u.tel||'')}" inputmode="tel" placeholder="(12) 9 0000-0000"></label>
        <label class="pt-field"><span>E-mail</span><input id="pf-email" value="${esc(u.email)}" readonly><small class="pt-muted">Pra trocar o e-mail, vá em <a href="#conta-config">Configurações › Segurança</a>.</small></label>
        <label class="pt-field"><span>Onde você mora</span><select id="pf-mora">${C().bairros.map((b,i)=>`<option value="${i}" ${u.mora===i?'selected':''}>${esc(b)}</option>`).join('')}<option value="-1" ${u.mora==null?'selected':''}>Moro fora de ${esc(C().n)}</option></select><small class="pt-muted">Pra gente te convidar a contar como é o seu bairro.</small></label></section>
      <section class="pt-u-box"><h2 class="pt-u-h2">O que você procura</h2><p class="pt-muted">Tudo opcional. Nos ajuda a recomendar imóveis e bairros que combinam com você.</p>
        <div class="pt-field"><span>Você quer</span><span id="pf-neg">${seg('data-pn',[['buy','Comprar'],['rent','Alugar'],['both','Tanto faz']],neg)}</span></div>
        <div class="pt-field"><span>Bairros de interesse</span><div class="pt-u-tagin" id="pf-int"></div></div>
        <label class="pt-field"><span>Quando pretende se mudar</span><select id="pf-q">${['Nos próximos 3 meses','Em até 6 meses','Em até 1 ano','Só estou olhando'].map(o=>`<option ${u.quando===o?'selected':''}>${o}</option>`).join('')}</select></label>
        <a class="pt-u-qcard" href="#conta-quanto"><span class="pt-u-lbl">Quanto posso pagar</span><b>${qc?'Até '+brlK(qc.maxBuy):'Ainda não fez a conta'}</b><small>${qc?'Só você vê · conta feita '+quando(q.feita||agora()).toLowerCase():'Leva 1 minuto'}</small><em>${qc?'Refazer a conta':'Fazer a conta'} →</em></a></section></div>
      <div class="pt-u-save"><button class="pt-btn pt-btn-out" type="button" id="pf-desc">Descartar</button><button class="pt-btn pt-btn-green" type="button" id="pf-ok">Salvar alterações</button></div>`;
    mount(moldura('perfil','Perfil','Seus dados só aparecem quando você entra em contato com um anunciante.', corpo), 'Perfil');
    const drawInt = () => { $('#pf-int').innerHTML = interesse.map(i=>`<span class="c">${esc(B(i))}<button type="button" data-pi="${i}" aria-label="Tirar ${esc(B(i))}">×</button></span>`).join('') + `<select id="pf-add" aria-label="Adicionar bairro"><option value="">+ Adicionar</option>${C().bairros.map((b,i)=>interesse.includes(i)?'':`<option value="${i}">${esc(b)}</option>`).join('')}</select>`; };
    drawInt();
    $('#main').addEventListener('click', e=>{ const n=e.target.closest('[data-pn]'); if(n){ neg=n.dataset.pn; $$('[data-pn]').forEach(x=>x.setAttribute('aria-pressed',x===n)); } const r=e.target.closest('[data-pi]'); if(r){ interesse=interesse.filter(i=>i!==+r.dataset.pi); drawInt(); } });
    $('#main').addEventListener('change', e=>{ if(e.target.id==='pf-add' && e.target.value!==''){ interesse.push(+e.target.value); drawInt(); } });
    $('#pf-desc').addEventListener('click', ()=>VC.render());
    $('#pf-ok').addEventListener('click', ()=>{ const nm=$('#pf-nome').value.trim(); if(!nm){ VC.fieldErr($('#pf-nome'),'Coloca seu nome.'); return; } const m=+$('#pf-mora').value; set('user', Object.assign({}, T.user(), {nome:nm, tel:$('#pf-tel').value.trim(), mora:m<0?null:m, neg, interesse, quando:$('#pf-q').value})); VC.toast('Alterações salvas.'); VC.render(); });
  }

  /* ================= Configurações ================= */
  function config(){
    const u=T.user(); let tab='notif';
    const NOT=[['buscas','Imóveis novos nas buscas salvas','No ritmo que você escolheu em cada busca.'],['preco','Mudanças nos favoritos','Preço que baixou ou subiu, fotos novas, anúncio que saiu do ar.'],['pastas','Atividade nas pastas compartilhadas','Quando alguém adiciona um imóvel ou escreve uma nota.'],['bairro','Perguntas e respostas de bairro','Respostas às suas perguntas e perguntas nos bairros que você acompanha.'],['nov','Novidades do ValeCasa','Recursos novos e dicas. No máximo uma vez por mês.']];
    const on = Object.assign({buscasE:1,buscasA:1,precoE:1,precoA:1,pastasA:1,bairroE:1,bairroA:1}, get('notif',{}));
    const sw = (k,l) => `<button type="button" class="pt-sw" role="switch" aria-checked="${!!on[k]}" aria-label="${esc(l)}" data-sw="${k}"><span></span></button>`;
    const via = {google:'Google', apple:'Apple', email:'código por e-mail'}[u.via||'email'];
    const corpo = `${seg('data-ct',[['notif','Notificações'],['sec','Segurança'],['priv','Privacidade']],'notif')}<div id="u-cfg"></div>`;
    mount(moldura('config','Configurações','Avisos, acesso à conta e o que a gente guarda sobre você.', corpo), 'Configurações');
    const draw = () => {
      $('#u-cfg').innerHTML = tab==='notif' ? `<section class="pt-u-box"><div class="pt-u-ntbl"><span class="pt-u-lbl">Aviso</span><span class="pt-u-lbl">E-mail</span><span class="pt-u-lbl">No app</span>${NOT.map(([k,t,h])=>`<span><b>${t}</b><small>${h}</small></span>${sw(k+'E',t+' por e-mail')}${sw(k+'A',t+' no app')}`).join('')}</div><p class="pt-muted">A frequência dos alertas de cada busca fica em <a href="#conta-buscas">Buscas salvas</a>.</p></section>`
        : tab==='sec' ? `<section class="pt-u-box"><h2 class="pt-u-h2">E-mail e acesso</h2><p class="pt-muted">Você entra ${u.via==='email'||!u.via?'com um código de 6 números enviado pro seu e-mail':'com sua conta '+via+'. Também dá pra entrar com um código enviado pro seu e-mail'}.</p>
            <div class="pt-u-line"><span><b>${esc(u.email)}</b><small class="ok">Confirmado</small></span><button class="pt-linkish c" type="button" data-soon="Trocar o e-mail entra no site final.">Trocar e-mail</button></div>
            <div class="pt-u-line"><span><b>Contas conectadas</b><small>${u.via==='google'?'Google conectado':u.via==='apple'?'Apple conectada':'Nenhuma ainda'}</small></span><button class="pt-linkish c" type="button" data-soon="Conectar outra conta entra no site final.">${u.via==='google'?'Conectar Apple':'Conectar Google'}</button></div></section>
          <section class="pt-u-box"><h2 class="pt-u-h2">Aparelhos conectados</h2><p class="pt-muted">Não reconhece algum? Desconecte.</p>
            <div class="pt-u-line"><span><b>Este navegador</b><small>${esc(C().n)} · agora</small></span><em class="pt-u-chip g">Este aparelho</em></div>
            ${u.novo?'':`<div class="pt-u-line" id="u-dev2"><span><b>App ValeCasa no Android</b><small>${esc(C().n)} · ontem</small></span><button class="pt-linkish c" type="button" id="u-desc">Desconectar</button></div>`}</section>`
        : `<section class="pt-u-box"><h2 class="pt-u-h2">O que a gente guarda</h2>${[['Quanto posso pagar','Renda, entrada e FGTS ficam só com você. Nunca vão para anunciantes.','Apagar a conta feita','data-apaga="quanto"'],['Histórico','Imóveis vistos e buscas dos últimos 30 dias.','Ver histórico','href="#conta-historico"'],['Cookies','Só os essenciais estão ligados. Os de análise ajudam a melhorar o site.','Mudar preferências','data-soon="As preferências de cookies entram no site final."'],['Seus dados','Uma cópia de tudo que você guardou no ValeCasa.','Pedir uma cópia','data-soon="No site final, a cópia chega por e-mail em até 24 horas."']].map(([t,p,a,at])=>`<div class="pt-u-line"><span><b>${t}</b><small>${p}</small></span>${at.startsWith('href')?`<a class="pt-linkish c" ${at}>${a}</a>`:`<button type="button" class="pt-linkish c" ${at}>${a}</button>`}</div>`).join('')}</section>
          <section class="pt-u-box pt-u-del"><h2 class="pt-u-h2">Excluir conta</h2><p class="pt-muted">Apaga seus favoritos, pastas, buscas, avaliações e contatos. Pastas compartilhadas continuam com quem você convidou. Não dá pra desfazer.</p><button class="pt-btn pt-btn-out pt-danger-o" type="button" id="u-del">Excluir minha conta</button></section>`;
      if(tab==='sec' && $('#u-desc')){ $('#u-desc').addEventListener('click',()=>{ $('#u-dev2').remove(); VC.toast('Aparelho desconectado.'); }); }
      if(tab==='priv'){ $('#u-del').addEventListener('click', e=>{ const b=e.currentTarget; if(!b.dataset.ok){ b.dataset.ok=1; b.textContent='Sim, excluir tudo'; b.classList.add('pt-danger'); return; } localStorage.removeItem('vc:pt:user'); zeraConta(); VC.toast('Conta excluída. (Protótipo: só apagamos os dados deste navegador.)'); location.hash='inicio'; }); }
    };
    draw();
    $('#main').addEventListener('click', e=>{ const t=e.target.closest('[data-ct]'); if(t){ tab=t.dataset.ct; $$('[data-ct]').forEach(x=>x.setAttribute('aria-pressed',x===t)); draw(); }
      const s=e.target.closest('[data-sw]'); if(s){ on[s.dataset.sw]=on[s.dataset.sw]?0:1; set('notif',on); s.setAttribute('aria-checked', !!on[s.dataset.sw]); }
      const a=e.target.closest('[data-apaga]'); if(a){ localStorage.removeItem('vc:pt:quanto'); VC.toast('Conta de Quanto posso pagar apagada.'); } });
  }

  /* ================= rotas ================= */
  const PAG = {'':inicio, favoritos, buscas, contatos, historico, bairros, quanto, perfil, config};
  VC.route(/^conta(?:-([a-z]+))?$/, m=>{ const f=PAG[m[1]||'']; if(!f){ VC.go('conta'); return; } if(!T.user()){ portao(); return; } f(); });
})();
