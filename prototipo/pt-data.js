/* ValeCasa · protótipo v2 (telas refeitas no Figma) · dados de exemplo, todos fictícios.
   O site inteiro mostra uma cidade por vez. A cidade escolhida fica salva e troca nomes, bairros, preços e listas.
   Os bairros das outras cidades usam a mesma estrutura dos 15 bairros de Guaratinguetá (data.js), na mesma ordem. */
window.PTData = (function(){
  const D = window.VCData;

  /* ---------- cidades ---------- */
  const CIDADES = [
    {id:'guaratingueta', n:'Guaratinguetá', curta:'Guará', f:1, nl:18, bairros:D.bairros.map(b=>b.n)},
    {id:'lorena', n:'Lorena', curta:'Lorena', f:.92, nl:12, bairros:['Centro','Vila Nunes','Cabelinha','Olaria','Vila Passos','Village das Palmeiras','Santa Edwiges','Vila Brito','Parque Rodovia','Vila Hepacaré','Mondesir','Cecap','Jardim Primavera','Vila Zélia','Nova Lorena']},
    {id:'aparecida', n:'Aparecida', curta:'Aparecida', f:.86, nl:8, bairros:['Centro','Ponte Alta','Itaguaçu','Santa Rita','Vila Mariana','Jardim São Paulo','Parque Santa Clara','Vila Ofélia','Residencial Santa Luzia','São Roque','Jardim Paraíba','Vila Brasil','Jardim Paraíso','Vila Marques','Aterrado']},
    {id:'pindamonhangaba', n:'Pindamonhangaba', curta:'Pinda', f:1.05, nl:16, bairros:['Centro','Moreira César','Araretama','Bosque da Princesa','Crispim','Mombaça','Cidade Nova','Vila São Benedito','Campo Alegre','Alto do Cardoso','Feital','Jardim Resende','Parque das Nações','Jardim Rosely','Castolira']},
    {id:'potim', n:'Potim', curta:'Potim', f:.7, nl:5, bairros:['Centro','Vila Cristina','Santa Terezinha','Vila Olímpia','Jardim Panorama','Recanto das Águas','Vila Rica','Rio Acima','Jardim Morumbi','Lagoinha','Vila Esperança','Portal de Potim','Jardim das Acácias','Vila Nova','Margem do Rio']},
    {id:'cunha', n:'Cunha', curta:'Cunha', f:.78, nl:4, bairros:['Centro','Vila Rica','Campos de Cunha','Cajuru','Bairro do Alto','Jardim Lavapés','Parque Primavera','Monjolo','Rio Abaixo','Vila Santa Rita','Jacuí','Vila Esperança','Jardim das Flores','Aparição','Sertãozinho']},
    {id:'canas', n:'Canas', curta:'Canas', f:.66, nl:3, bairros:['Centro','Vila Santa Luzia','Jardim Canas','Vila São Sebastião','Jardim Primavera','Residencial dos Pássaros','Parque das Árvores','Vila Industrial','Recanto do Vale','Vila Nova','Bom Jesus','Jardim das Palmeiras','Vila Rosa','Porto','Ribeirão']}
  ];
  const RUAS = ['Rua das Tulipas','Rua dos Girassóis','Rua das Margaridas','Avenida Presidente Vargas','Rua Doutor Martiniano','Rua São Francisco','Avenida João Pessoa','Rua Coronel Bento','Rua Floriano Peixoto','Rua das Palmeiras','Avenida Ariberto Pereira','Rua Quinze de Novembro'];

  /* ---------- construtoras (as mesmas do protótipo anterior) e anunciantes ---------- */
  const CONS = D.construtoras;
  const COR = [
    {id:'c2', n:'João Carlos Ribeiro', curto:'João Carlos', foto:'p-joao', imoveis:32, nota:4.9, anos:12},
    {id:'c3', n:'Cecília Mendes', curto:'Cecília Mendes', foto:'p-cecilia', imoveis:28, nota:4.8, anos:8},
    {id:'c4', n:'Rafael Toledo', curto:'Rafael Toledo', foto:'p-rapaz', imoveis:25, nota:4.8, anos:4},
    {id:'c5', n:'Cris Moriá', curto:'Cris Moriá', foto:'p-cris', imoveis:19, nota:4.7, anos:6},
    {id:'c6', n:'Jânio Viana', curto:'Jânio Viana', foto:'p-janio', imoveis:17, nota:4.7, anos:5},
    {id:'c1', n:'Márcia Chagas Albotelli', curto:'Márcia Chagas', foto:'p-marcia', imoveis:41, nota:4.9, anos:15},
    {id:'c7', n:'Roberto Siqueira', curto:'Roberto Siqueira', foto:'p-luiz', imoveis:54, nota:4.9, anos:22},
    {id:'c8', n:'Renata e Bruno Alves', curto:'Renata e Bruno', foto:'p-casal', imoveis:26, nota:4.8, anos:9}
  ];
  const IMOB = [
    {n:'Faria & Silva', sig:'F&S', cor:'#7A2E2E', imoveis:32},
    {n:'Vale Mais Imóveis', sig:'VM', cor:'#1E7A3C', imoveis:47},
    {n:'Casa Guará Imóveis', sig:'CG', cor:'#007F50', imoveis:29},
    {n:'Mantiqueira Imóveis', sig:'MI', cor:'#1F6FE0', imoveis:22},
    {n:'Ponte Velha Imóveis', sig:'PV', cor:'#E09200', imoveis:18},
    {n:'Estação Negócios Imobiliários', sig:'EN', cor:'#4D00AF', imoveis:35}
  ];

  /* ---------- fotos dos imóveis do data.js ---------- */
  const POOL = {
    Casa:['im-casa-quintal','im-casa-pedra','im-casa-amarela','im-casa-quintal2','im-casa-branca','im-casa-espanhola','im-casa-antiga','im-casa-piscina','im-rony-7','im-patio','im-piscina-quintal'],
    Sobrado:['im-sobrado-vermelho','im-casa-espanhola','im-casa-branca'],
    Apartamento:['im-sala-jantar','im-sala-amarela','im-sala-azul','im-predio-rosa','im-sala-estar','im-sacada','im-cozinha-americana','im-quarto'],
    Kitnet:['im-quarto-colorido','im-cozinha-azulejo','im-rony-5'],
    Chácara:['im-chacara','im-casa-piscina'],
    Terreno:['cid-arvores2','cid-arvores'],
    Comercial:['lz-hall','lz-lounge']
  };
  const INT = ['im-sala-estar','im-cozinha-americana','im-quarto','im-sala-azul','im-cozinha','im-quintal','im-sacada','im-sala-amarela','im-quarto-colorido','im-cozinha-azulejo'];
  const k = {};
  D.imoveis.forEach((im,i)=>{
    const p = POOL[im.tipo] || POOL.Casa; k[im.tipo]=(k[im.tipo]||0)+1;
    const capa = p[(k[im.tipo]-1)%p.length];
    const resto = [0,1,2,3].map(j=>INT[(i*3+j)%INT.length]).filter(x=>x!==capa);
    im.fotos = [capa].concat(resto);
  });
  // casa do protótipo da página de imóvel (Figma), anúncio da Márcia
  D.imoveis.unshift({id:132, fin:'venda', tipo:'Casa', bairro:'Jardim do Vale', preco:300000, cond:212, iptu:154, q:3, s:1, b:2, v:2, a:74, at:130,
    tit:'Casa em condomínio fechado sendo 3 dormitórios com 1 suíte!', tags:['condominio','quintal','pet'], cena:'casa', seed:31, dias:8, an:'c1', x:158, y:232,
    nota:'Condomínio pequeno, com portaria 24h e playground. Quintal gramado nos fundos.', esp:['Quintal','Suíte','Cozinha','Área de serviço'],
    com:['quintal','varanda-gourmet','portao','cozinha-americana','portaria-24h','espaco-gourmet','playground','jardim','quadra-poliesportiva','pet-place','churrasqueira','sistema-de-alarme'],
    fotos:['im-rony-1','im-rony-2','im-rony-3','im-rony-4','im-rony-5','im-rony-6','im-rony-7','im-rony-8','im-rony-9','im-rony-10','im-rony-11'],
    desc:'Casa térrea recém-reformada a duas quadras da praça do bairro. Garagem coberta, três quartos sendo uma suíte, sala ampla, cozinha integrada com armários e área de serviço. Piso frio em toda a casa, aquecimento solar e infraestrutura para ar-condicionado. Perto de mercado, farmácia e ponto de ônibus.'});

  /* ---------- lançamentos (nomes do Figma) ----------
     b = índice do bairro na lista da cidade · fase: planta | breve | obras | pronto */
  const L = [
    {id:'village-tulipa', nome:'Village Tulipa', slogan:'Viva o melhor da Vila', b:4, cons:'pietra', fase:'obras', tipo:'Apartamentos', q:'3 e 4', v:'2 vagas', ar:'45 a 67', preco:799000, ent:[2027,6], foto:'pr-tulipa', un:96, disp:31, dest:true},
    {id:'vertice', nome:'Vértice', slogan:'Compacto, perto de tudo', b:0, cons:'alvorada', fase:'planta', tipo:'Apartamentos', q:'2 e 3', v:'1 vaga', ar:'52 a 74', preco:349000, ent:[2028,11], foto:'lz-rooftop', un:120, disp:88},
    {id:'apogeu', nome:'Apogeu', slogan:'À altura das suas conquistas', b:4, cons:'serraazul', fase:'obras', tipo:'Apartamentos', q:'2 a 4', v:'3 vagas', ar:'72 a 204', preco:489000, ent:[2027,12], foto:'pr-vertice', un:120, disp:38, dest:true},
    {id:'mirante-do-vale', nome:'Mirante do Vale', slogan:'A serra da sua janela', b:2, cons:'mantiqueira', fase:'breve', tipo:'Apartamentos', q:'3', v:'2 vagas', ar:'88', preco:420000, ent:[2029,3], foto:'pr-d', un:64, disp:64},
    {id:'torres-do-parque', nome:'Torres do Parque', slogan:'Duas torres e um parque inteiro', b:1, cons:'pietra', fase:'obras', tipo:'Apartamentos', q:'3 e 4', v:'2 vagas', ar:'95 a 120', preco:512000, ent:[2028,3], foto:'pr-torres', un:144, disp:52},
    {id:'lounge-clube', nome:'Lounge Clube', slogan:'Pronto pra receber', b:0, cons:'alvorada', fase:'pronto', tipo:'Apartamentos', q:'2 e 3', v:'2 vagas', ar:'68 a 90', preco:610000, ent:[2026,8], foto:'pr-lounge', un:80, disp:9},
    {id:'reserva-paraiba', nome:'Reserva Paraíba', slogan:'Primeiro apê, sem aperto', b:4, cons:'mantiqueira', fase:'planta', tipo:'Apartamentos', q:'2', v:'1 vaga', ar:'48', preco:298000, ent:[2029,6], foto:'pr-reserva', un:160, disp:121},
    {id:'solar-das-palmeiras', nome:'Solar das Palmeiras', slogan:'Casa térrea com lazer de clube', b:12, cons:'paraiba', fase:'pronto', tipo:'Casas', q:'2 e 3', v:'2 vagas', ar:'68 a 92', preco:455000, ent:[2026,5], foto:'lz-piscina', un:48, disp:6, dest:true, rua:'Estrada das Pedrinhas'},
    {id:'altis-portal-das-colinas', nome:'Altis Portal das Colinas', slogan:'Ao lado da faculdade', b:11, cons:'serraazul', fase:'planta', tipo:'Apartamentos', q:'2 e 3', v:'1 vaga', ar:'55 a 70', preco:372000, ent:[2029,2], foto:'pr-altis', un:96, disp:70},
    {id:'jardim-das-figueiras', nome:'Jardim das Figueiras', slogan:'Verde por todos os lados', b:6, cons:'pietra', fase:'obras', tipo:'Apartamentos', q:'2 e 3', v:'1 vaga', ar:'50 a 66', preco:330000, ent:[2028,6], foto:'pr-figueiras', un:112, disp:47},
    {id:'bosque-dos-ipes', nome:'Bosque dos Ipês', slogan:'Rua arborizada, vida tranquila', b:5, cons:'mantiqueira', fase:'breve', tipo:'Apartamentos', q:'2', v:'1 vaga', ar:'45', preco:268000, ent:[2029,9], foto:'pr-a', un:72, disp:72},
    {id:'edificio-itaguara', nome:'Edifício Itaguará', slogan:'Endereço clássico do Centro', b:0, cons:'alvorada', fase:'pronto', tipo:'Apartamentos', q:'3', v:'2 vagas', ar:'102', preco:540000, ent:[2026,5], foto:'pr-e', un:40, disp:4},
    {id:'parque-das-paineiras', nome:'Parque das Paineiras', slogan:'Quatro torres, um bosque', b:12, cons:'mantiqueira', fase:'planta', tipo:'Apartamentos', q:'2 e 3', v:'1 vaga', ar:'49 a 63', preco:289000, ent:[2028,11], foto:'lz-jacaranda2', un:160, disp:131},
    {id:'estacao-studios', nome:'Estação Studios', slogan:'Studios a pé da Estação', b:0, cons:'alvorada', fase:'obras', tipo:'Apartamentos', q:'1', v:'sem vaga', ar:'28 a 36', preco:219000, ent:[2027,8], foto:'lz-hall', un:80, disp:22},
    {id:'residencial-california', nome:'Residencial Califórnia', slogan:'Três torres perto da escola', b:2, cons:'mantiqueira', fase:'obras', tipo:'Apartamentos', q:'2 e 3', v:'1 vaga', ar:'54 a 71', preco:315000, ent:[2027,3], foto:'lz-jardim', un:144, disp:39},
    {id:'alto-do-pedregulho', nome:'Alto do Pedregulho', slogan:'25 andares de vista', b:2, cons:'pietra', fase:'planta', tipo:'Apartamentos', q:'2 a 4', v:'2 vagas', ar:'65 a 180', preco:398000, ent:[2028,6], foto:'pr-ipes', un:100, disp:61},
    {id:'bosque-dos-pinheiros', nome:'Bosque dos Pinheiros', slogan:'Lotes de 250 a 600 m²', b:5, cons:'paraiba', fase:'obras', tipo:'Loteamentos', q:'Lotes', v:'', ar:'250 a 600', preco:159000, ent:[2027,9], foto:'cid-arvores', un:228, disp:96, lote:true},
    {id:'reserva-das-garcas', nome:'Reserva das Garças', slogan:'Condomínio de casas com lago', b:6, cons:'paraiba', fase:'pronto', tipo:'Casas', q:'3', v:'2 vagas', ar:'110 a 140', preco:690000, ent:[2026,8], foto:'im-casa-branca', un:48, disp:11}
  ];
  const AREAS = {
    apto:[['lz-living-serra','Living com vista para a serra'],['lz-varanda','Varanda gourmet'],['lz-salao','Sala integrada'],['lz-living','Living'],['im-quarto','Suíte'],['lz-cobertura','Cobertura']],
    cond:[['lz-piscina','Piscina'],['lz-academia','Academia'],['lz-brinquedoteca','Brinquedoteca'],['lz-rooftop','Rooftop'],['lz-playground','Playground'],['lz-piscina-coberta','Piscina coberta'],['lz-jacaranda','Alameda dos jacarandás'],['lz-hall','Hall de entrada'],['lz-gourmet','Espaço gourmet'],['lz-bar','Bar da piscina']],
    regiao:['lz-piscina-raia','lz-jacaranda2','lz-jardim','im-casa-espanhola','lz-living-serra','lz-bar','lz-hall2','lz-brinquedoteca']
  };

  /* ---------- coleções ---------- */
  const COLECOES = [
    {id:'grande-familia', n:'Grande Família', cor:'#E3874C', ink:'#1a0f08', foto:'co-familia', txt:'Casa com quarto pra todo mundo, quintal e mesa grande. Pra quem gosta de casa cheia no domingo.', f:im=>im.q>=3},
    {id:'romanticos', n:'Românticos', cor:'#33212A', foto:'co-romanticos', txt:'Cantinhos charmosos, varanda pra dois e luz de fim de tarde. Imóveis pra começar uma história.', f:im=>im.q<=2 && im.tipo!=='Comercial'},
    {id:'rua-tranquila', n:'Rua tranquila', cor:'#0D2414', foto:'co-rua-tranquila', txt:'Rua sem saída, pouco carro passando e vizinho que dá bom-dia. Silêncio garantido à noite.', f:im=>im.tags.includes('quintal')},
    {id:'tecnologia', n:'Tecnologia', cor:'#232220', foto:'co-tecnologia', txt:'Automação, energia solar e internet de fibra. Casa que trabalha por você.', f:im=>im.com.some(c=>/solar|alarme|automacao|elevador/.test(c))},
    {id:'vida-no-campo', n:'Vida no campo', cor:'#1E1E1E', foto:'co-campo', txt:'Chácaras e sítios perto da cidade, com asfalto até a porteira.', f:im=>/Chácara|Terreno/.test(im.tipo)||im.at>=500},
    {id:'natureza', n:'Natureza', cor:'#1B2A20', foto:'co-folhas', txt:'Mergulhar no verde e esquecer de tudo. Quem quer ficar longe da cidade e perto do ar puro, aqui está a lista de imóveis feita pra você.', f:im=>im.tags.some(t=>/quintal|vista|pet/.test(t))},
    {id:'noite-linda', n:'Noite linda', cor:'#0B1A2C', foto:'co-noite', txt:'Céu aberto, pouca luz de rua e varanda virada pro poente.', f:im=>im.tags.includes('vista')||im.at>=300},
    {id:'melhor-idade', n:'Melhor Idade', cor:'#8C7A5B', foto:'co-melhor-idade', txt:'Térreos, sem escada, perto de farmácia, mercado e posto de saúde.', f:im=>im.tipo==='Casa' && im.q<=3},
    {id:'pra-quem-planta', n:'Pra quem planta', cor:'#5A3B22', foto:'co-planta', txt:'Quintal com terra boa, sol da manhã e espaço pra horta.', f:im=>im.tags.includes('quintal')},
    {id:'arquitetura', n:'Arquitetura', cor:'#8E9FA8', foto:'co-arquitetura', txt:'Projetos assinados, pé-direito alto e linhas limpas.', f:im=>im.preco>=450000 && im.fin==='venda'},
    {id:'gatos', n:'Gatos', cor:'#7A5A3A', foto:'co-gatos', txt:'Janelas teladas, cantinhos de sol e condomínio que aceita bicho.', f:im=>im.tags.includes('pet')},
    {id:'casas-antigas', n:'Casas Antigas', cor:'#A37F63', foto:'co-casas-antigas', txt:'Casarões e casas de vila com história, perto do Centro histórico.', f:im=>im.tipo==='Casa'},
    {id:'vida-fitness', n:'Vida Fitness', cor:'#2E2317', foto:'co-fitness', txt:'Academia no prédio, pista de caminhada e parque a poucos minutos.', f:im=>im.com.some(c=>/academia|quadra|piscina/.test(c))},
    {id:'pra-quem-cozinha', n:'Pra quem Cozinha', cor:'#B8B6B0', ink:'#1a1a1a', foto:'co-cozinha', txt:'Cozinha grande, espaço gourmet e churrasqueira. Pra quem resolve tudo em volta da mesa.', f:im=>im.com.some(c=>/churrasqueira|gourmet|cozinha|pizza/.test(c))},
    {id:'vista-incrivel', n:'Vista incrível', cor:'#173459', foto:'co-vista', txt:'Varanda virada pra Mantiqueira e pôr do sol de cartão-postal.', f:im=>im.tags.includes('vista')||im.com.includes('vista-panoramica')}
  ];

  /* ---------- vídeos ---------- */
  const VIDEOS = [
    {id:1, t:'Tour pelo Village Tulipa', foto:'lz-varanda', dur:'3:12', views:'12,4 mil', likes:'1,1 mil', lanc:'village-tulipa', cor:'c2', dias:2},
    {id:2, t:'Por dentro do Lounge Clube', foto:'lz-lounge', dur:'2:45', views:'8,9 mil', likes:'740', lanc:'lounge-clube', cor:'c3', dias:4},
    {id:3, t:'Apartamento decorado do Apogeu', foto:'lz-living', dur:'4:08', views:'21,2 mil', likes:'2,3 mil', lanc:'apogeu', cor:'c4', dias:6},
    {id:4, t:'Jardim das Figueiras em obras', foto:'lz-jacaranda', dur:'1:56', views:'3,1 mil', likes:'210', lanc:'jardim-das-figueiras', cor:'c5', dias:1},
    {id:5, t:'Casa com piscina e área gourmet', foto:'im-casa-piscina', dur:'2:31', views:'15,7 mil', likes:'1,4 mil', im:106, cor:'c7', dias:3},
    {id:6, t:'Suíte master com closet', foto:'im-quarto', dur:'1:22', views:'6,3 mil', likes:'512', lanc:'apogeu', cor:'c4', dias:9},
    {id:7, t:'Piscina coberta aquecida', foto:'lz-piscina-coberta', dur:'0:58', views:'9,8 mil', likes:'1 mil', lanc:'torres-do-parque', cor:'c2', dias:5},
    {id:8, t:'Rua tranquila no Clube dos 500', foto:'cid-rua-arvores', dur:'2:04', views:'4,4 mil', likes:'380', im:106, cor:'c6', dias:7},
    {id:9, t:'Alameda dos jacarandás', foto:'lz-jacaranda2', dur:'1:40', views:'5,2 mil', likes:'470', lanc:'bosque-dos-ipes', cor:'c5', dias:12},
    {id:10, t:'Rooftop com vista pra serra', foto:'lz-rooftop', dur:'2:12', views:'11 mil', likes:'990', lanc:'vertice', cor:'c3', dias:8},
    {id:11, t:'Piscina iluminada à noite', foto:'lz-pool-night', dur:'1:15', views:'7,7 mil', likes:'688', lanc:'village-tulipa', cor:'c2', dias:10},
    {id:12, t:'Brinquedoteca e playground', foto:'lz-playground', dur:'1:48', views:'2,9 mil', likes:'164', lanc:'jardim-das-figueiras', cor:'c8', dias:13},
    {id:13, t:'Living com vista pra Mantiqueira', foto:'lz-living-serra', dur:'3:30', views:'18 mil', likes:'1,9 mil', lanc:'apogeu', cor:'c4', dias:15},
    {id:14, t:'Casa térrea com quintal', foto:'im-rony-1', dur:'2:20', views:'3,6 mil', likes:'240', im:132, cor:'c1', dias:3},
    {id:15, t:'Varanda com pôr do sol', foto:'lz-cobertura', dur:'1:05', views:'6,8 mil', likes:'590', lanc:'mirante-do-vale', cor:'c6', dias:6},
    {id:16, t:'Piscina com raia no rooftop', foto:'lz-rooftop2', dur:'1:32', views:'4,9 mil', likes:'402', lanc:'altis-portal-das-colinas', cor:'c3', dias:11},
    {id:17, t:'Cozinha planejada do zero', foto:'im-cozinha-americana', dur:'2:50', views:'5,5 mil', likes:'450', im:111, cor:'c7', dias:2},
    {id:18, t:'Fachada do Torres do Parque', foto:'pr-torres', dur:'1:10', views:'2,2 mil', likes:'130', lanc:'torres-do-parque', cor:'c5', dias:14},
    {id:19, t:'Playground do Jardim das Figueiras', foto:'lz-brinquedoteca', dur:'1:02', views:'1,8 mil', likes:'96', lanc:'jardim-das-figueiras', cor:'c8', dias:16},
    {id:20, t:'Sala de estar integrada', foto:'lz-salao', dur:'1:44', views:'3,9 mil', likes:'287', lanc:'lounge-clube', cor:'c3', dias:4},
    {id:21, t:'Studio decorado da Estação', foto:'im-quarto-colorido', dur:'1:20', views:'4,1 mil', likes:'330', lanc:'estacao-studios', cor:'c6', dias:9},
    {id:22, t:'Torre ao pôr do sol', foto:'pr-c', dur:'0:48', views:'2,6 mil', likes:'150', lanc:'residencial-california', cor:'c2', dias:18},
    {id:23, t:'Sacada com jardim vertical', foto:'im-sacada', dur:'1:12', views:'3,3 mil', likes:'260', im:102, cor:'c3', dias:7},
    {id:24, t:'Espaço gourmet do Reserva Paraíba', foto:'lz-gourmet', dur:'1:36', views:'2,4 mil', likes:'170', lanc:'reserva-paraiba', cor:'c5', dias:20}
  ];
  // o imóvel do vídeo abre com a mesma foto do vídeo (só o primeiro vídeo de cada imóvel define a capa)
  const capa = new Set();
  VIDEOS.filter(v=>v.im).forEach(v=>{ const im=D.imoveis.find(i=>i.id===v.im); if(!im || capa.has(im.id)) return; capa.add(im.id); im.fotos=[v.foto].concat(im.fotos.filter(f=>f!==v.foto)); });
  const SHORTS =['cid-rua-sol','cid-rua-arvores','cid-por-do-sol','cid-arvores','im-casa-quintal','cid-arvores2','cid-noite','lz-jacaranda','im-patio','im-sacada'];

  /* ---------- moradores (O que dizem) ---------- */
  const DIZEM = [
    {n:'Zélia Oliveira', foto:'p-zelia', perfil:'Moradora', ha:'há 1 ano', txt:'Um lugar animado e acolhedor, onde pessoas de todas as idades convivem e sentem que fazem parte da comunidade. Adoro morar aqui!', likes:3, cor:'lilas'},
    {n:'Gabriela Santos', foto:'p-gabriela', perfil:'Trabalha no bairro', ha:'há 1 ano', txt:'É fácil e tranquilo… Às vezes, dá vontade de pedir a quem usa mochila no ônibus lotado: tire das costas!', likes:8, cor:'creme'},
    {n:'Mateus Garcia Félix', foto:'p-mateus', perfil:'Morador', ha:'há 1 ano', txt:'É bem fácil, mas às vezes fica apertado. Vou de ônibus ao centro. Segundas e sextas são tranquilas. De terça a quinta, fica bem cheio no horário de pico, mas dá para encarar.', likes:0, cor:'lilas'},
    {n:'Luiz Márcio', foto:'p-luiz', perfil:'Morador', ha:'há 1 ano', txt:'O parque do outro lado da rua é muito frequentado. Há pessoas correndo todos os dias, um parquinho infantil popular e muitos tutores passeando com seus cães com respeito.', likes:0, cor:'verde'}
  ];

  const COMODOS = [['Sala de estar','im-sala-estar'],['Piscina','lz-piscina-raia'],['Quintal','im-quintal'],['Quarto infantil','lz-brinquedoteca'],['Sacada','im-sacada'],['Cozinha','im-cozinha-americana']];

  return {CIDADES, RUAS, CONS, COR, IMOB, L, AREAS, COLECOES, VIDEOS, SHORTS, DIZEM, COMODOS};
})();
