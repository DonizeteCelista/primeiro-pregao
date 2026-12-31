/* =====================================================================
   ARTE.JS  —  todos os desenhos do jogo (logo, fotos de perfil, ícones, medalhas)
   Tudo é SVG feito em código: não pesa, não perde qualidade e dá pra
   mudar a cor mexendo só aqui.
   ===================================================================== */

/* ---------- 1. ÍCONES (traço simples, 24x24) ---------- */
const ICONES = {
  voltar:'<path d="M15 5l-7 7 7 7"/>',
  fechar:'<path d="M6 6l12 12M18 6L6 18"/>',
  play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  pausa:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',
  pular:'<path d="M5 6v12l8-6zM14 6v12l8-6z" fill="currentColor" stroke-width="1"/>',
  escola:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V17c3 2.6 9 2.6 12 0v-5.500M22 9v6"/>',
  ranking:'<path d="M4 20v-7h5v7M9.500 20V5h5v15M15 20v-10h5v10M2 20h20"/>',
  treino:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  medalha:'<path d="M8 3l4 7 4-7"/><circle cx="12" cy="15.500" r="5.500"/><path d="M12 13.300l.8 1.500 1.600.2-1.200 1.100.3 1.700-1.500-.8-1.500.8.3-1.700-1.200-1.100 1.600-.2z" fill="currentColor" stroke-width=".6"/>',
  missao:'<path d="M5 21V4M5 5c4-3 8 3 14 0v9c-6 3-10-3-14 0"/>',
  ajustes:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>',
  mercado:'<path d="M7 4v3M7 14v4M17 6v3M17 16v4"/><rect x="4.500" y="7" width="5" height="7" rx="1.200"/><rect x="14.500" y="9" width="5" height="7" rx="1.200" fill="currentColor"/>',
  carteira:'<path d="M3 8a2 2 0 012-2h12v3"/><rect x="3" y="8" width="18" height="12" rx="2.500"/><circle cx="16.500" cy="14" r="1.300" fill="currentColor"/>',
  noticia:'<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7.500 9h6M7.500 12.500h6M7.500 16h4"/>',
  diario:'<path d="M6 3h11a2 2 0 012 2v16H7a2 2 0 01-2-2V4a1 1 0 011-1zM5 18a2 2 0 012-1h12M9 8h6M9 11.500h4"/>',
  estrela:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.800l-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z"/>',
  estrelaCheia:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.800l-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z" fill="currentColor"/>',
  busca:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  mais:'<path d="M12 5v14M5 12h14"/>', menos:'<path d="M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.200v.3"/>',
  linhas:'<path d="M3 15c3-8 5 2 9-4s5-5 9-5"/><path d="M3 19h18" stroke-dasharray="2 3"/>',
  escudo:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
  presente:'<rect x="4" y="10" width="16" height="10" rx="1.500"/><path d="M3 7h18v3.500H3zM12 7v13M12 7C9 7 7 6 7 4.500S10 2 12 7zM12 7c3 0 5-1 5-2.500S14 2 12 7z"/>',
  sino:'<path d="M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 20.500h4"/>',
  livro:'<path d="M12 6c-2-2-5-2.500-9-2.500V18c4 0 7 .5 9 2.500 2-2 5-2.500 9-2.500V3.500C17 3.500 14 4 12 6zM12 6v14"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M8.500 12h.1M12 12h.1M15.500 12h.1M8.500 16h.1M12 16h.1M15.500 16h.1" stroke-width="2.400"/>',
  cadeado:'<rect x="5" y="11" width="14" height="9.500" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  certo:'<path d="M5 12.500l4.500 4.500L19 7"/>',
  sobe:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>', desce:'<path d="M4 7l6 6 4-4 6 8M15 17h5v-5"/>',
  leao:'<path d="M5 3h14v18l-2.500-1.800L14 21l-2-1.800L10 21l-2.500-1.800L5 21zM9 8h6M9 12h6"/>',
  relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.500l3.500 2"/>',
  coracao:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500c0 3-2 6.500-9 11.500z"/>',
  globo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>',
  fogo:'<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-2 1-3.500 2-4.500.3 1.500 1 2.300 2 2.500C9.500 9 10 6 12 3z"/>',
  cofre:'<rect x="3.500" y="4" width="17" height="15" rx="2.500"/><circle cx="12" cy="11.500" r="3.600"/><path d="M12 7.900v1.500M12 13.600v1.500M6.500 19v2M17.500 19v2"/>',
  raio:'<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
  calendario:'<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 2.800v4M16 2.800v4M8 14.500h.1M12 14.500h.1M16 14.500h.1"/>',
  balanca:'<path d="M12 4v16M7 20h10M4 7h16M4 7l-2.500 7a3 3 0 005.500 0zM20 7l-2.500 7a3 3 0 005.500 0z"/>',
  alvo:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l8-8M17 4v3h3"/>',
  caixa:'<path d="M3.500 8L12 3.500 20.500 8v8.500L12 21l-8.500-4.500zM3.500 8L12 12.500 20.500 8M12 12.500V21"/>',
  lapis:'<path d="M4 20l1-4.500L16 4.500 19.500 8 8.500 19z"/>',
  certificado:'<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8h10M7 11.500h5"/><circle cx="16" cy="15.500" r="2.600"/><path d="M14.500 17.500V22l1.500-1 1.500 1v-4.500"/>'
};
function ic(nome, t=22){ return `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]||''}</svg>`; }

/* ---------- 2. FOTOS DE PERFIL (retratos, 100x100) ----------
   pele, cabelo, corte, roupa, fundo e detalhes. Pra criar outra foto,
   copie uma linha de AVATARES e troque as cores. */
const CORTES={
 curto:c=>['',`<path d="M29 45c-3-20 7-31 22-31 14 0 23 9 20 31-2-9-6-13-11-15-9 2-19 1-25-1-3 4-5 8-6 16z" fill="${c}"/>`],
 lado:c=>['',`<path d="M28 46c-4-22 8-33 24-33 15 0 23 12 20 33-2-6-3-12-8-17-8 1-20-1-27-7 0 8-6 13-9 24z" fill="${c}"/>`],
 longo:c=>[`<path d="M24 84c-3-20-3-36 1-50 4-14 14-21 25-21s21 7 25 21c4 14 4 30 1 50z" fill="${c}"/>`,`<path d="M29 50c-1-15 5-22 14-26 8 6 19 9 28 9 1 5 1 10 0 17 5-24-6-35-21-35S24 26 29 50z" fill="${c}"/>`],
 chanel:c=>[`<path d="M25 66c-4-14-4-25 0-35 4-12 14-18 25-18s21 6 25 18c4 10 4 21 0 35z" fill="${c}"/>`,`<path d="M30 46c0-10 2-15 4-18h32c2 3 4 8 4 18 5-22-5-31-20-31s-25 9-20 31z" fill="${c}"/>`],
 coque:c=>[`<circle cx="50" cy="12" r="10" fill="${c}"/>`,`<path d="M29 46c-3-20 6-31 21-31s24 11 21 31c-3-10-9-16-21-16s-18 6-21 16z" fill="${c}"/>`],
 cacheado:c=>[`<g fill="${c}"><circle cx="28" cy="34" r="12"/><circle cx="72" cy="34" r="12"/><circle cx="25" cy="50" r="11"/><circle cx="75" cy="50" r="11"/><circle cx="38" cy="20" r="13"/><circle cx="62" cy="20" r="13"/><circle cx="50" cy="16" r="12"/></g>`,`<path d="M30 42c2-8 8-13 20-13s18 5 20 13c2-14-6-24-20-24s-22 10-20 24z" fill="${c}"/>`],
 crespo:c=>['',`<path d="M28 42c-4-20 8-31 22-31s26 11 22 31c-3-7-5-10-9-12-8-2-18-2-26 0-4 2-6 5-9 12z" fill="${c}"/>`],
 calvo:c=>['',`<path d="M29 50c-3-6-2-14 1-17 1 5 1 10 0 16zM71 50c3-6 2-14-1-17-1 5-1 10 0 16z" fill="${c}"/>`]
};
function retrato(o){const[tras,frente]=CORTES[o.corte](o.cab),e='#22202a';
  return `${tras}<path d="M10 100c2-19 15-26 40-26s38 7 40 26z" fill="${o.roupa}"/>${o.gola?`<path d="M39 74l11 13 11-13 5 3-9 20H43l-9-20z" fill="#fff"/><path d="M47 87h6l3 13H44z" fill="${o.gola}"/>`:''}<path d="M42 62h16v13c-3 6-13 6-16 0z" fill="${o.pele}"/><path d="M42 66c5 4 11 4 16 0v5c-5 4-11 4-16 0z" fill="#000" opacity=".12"/>
  <circle cx="29" cy="47" r="4.500" fill="${o.pele}"/><circle cx="71" cy="47" r="4.500" fill="${o.pele}"/><path d="M50 21c14 0 21 9 21 24 0 15-9 25-21 25s-21-10-21-25c0-15 7-24 21-24z" fill="${o.pele}"/>
  ${o.barba?`<path d="M29 46c1 17 9 26 21 26s20-9 21-26c-2 7-5 10-9 10-4-2-20-2-24 0-4 0-7-3-9-10z" fill="${o.barba}"/><path d="M44 61c4 2 8 2 12 0" stroke="${o.pele}" stroke-width="2.500" stroke-linecap="round" fill="none"/>`:'<path d="M43 59c4 4 10 4 14 0" stroke="#8d3f3a" stroke-width="2.600" stroke-linecap="round" fill="none"/>'}
  <circle cx="41" cy="45" r="2.700" fill="${e}"/><circle cx="59" cy="45" r="2.700" fill="${e}"/><path d="M36.500 39.500c3-2 6-2 8.500-.5M55 39c2.500-1.500 5.500-1.500 8.500.5" stroke="${o.cab}" stroke-width="2.300" stroke-linecap="round" fill="none"/><path d="M50 46v6.500h-2.500" stroke="#000" opacity=".25" stroke-width="2" stroke-linecap="round" fill="none"/>
  ${frente}${o.oculos?`<g fill="none" stroke="${o.oculos}" stroke-width="2.300"><rect x="33.500" y="39.500" width="14" height="11" rx="4"/><rect x="52.500" y="39.500" width="14" height="11" rx="4"/><path d="M47.500 44h5"/></g>`:''}`;}
const AVATARES={
 p1:{nome:'Retrato 1',fundo:'#8fb8d9',pele:'#e9b98f',cab:'#3a2a22',corte:'curto',roupa:'#24406f',gola:'#c9553d'},
 p2:{nome:'Retrato 2',fundo:'#e8b98f',pele:'#c98a5e',cab:'#2a1c18',corte:'longo',roupa:'#1f6f5c'},
 p3:{nome:'Retrato 3',fundo:'#b9c98f',pele:'#7a4b33',cab:'#1d1614',corte:'crespo',roupa:'#e7e2d6',barba:'#1d1614'},
 p4:{nome:'Retrato 4',fundo:'#d8a9b5',pele:'#f0c8a4',cab:'#a8542f',corte:'chanel',roupa:'#3b3650',oculos:'#3b3650'},
 p5:{nome:'Retrato 5',fundo:'#a9b4d6',pele:'#e2ad82',cab:'#8c8f98',corte:'lado',roupa:'#3a4250',gola:'#2f7f9f',oculos:'#2b2f3a'},
 p6:{nome:'Retrato 6',fundo:'#f0cf7c',pele:'#8f5a3c',cab:'#231815',corte:'cacheado',roupa:'#b5473c'},
 p7:{nome:'Retrato 7',fundo:'#9fc7b8',pele:'#d79f74',cab:'#4a3527',corte:'calvo',roupa:'#4c6a3a',barba:'#4a3527'},
 p8:{nome:'Retrato 8',fundo:'#c7b3dc',pele:'#f2cfae',cab:'#d9b36a',corte:'coque',roupa:'#6a4a86'},
 p9:{nome:'Retrato 9',fundo:'#b8bcc4',pele:'#dba67c',cab:'#dfe1e6',corte:'chanel',roupa:'#285f7a',oculos:'#a04a3a'},
 p10:{nome:'Retrato 10',fundo:'#f2a98a',pele:'#edbf98',cab:'#17171d',corte:'lado',roupa:'#e7e2d6'}
};
function avatar(id,t=56){const b=AVATARES[id]||AVATARES.p1;return `<svg width="${t}" height="${t}" viewBox="0 0 100 100" role="img" aria-label="${b.nome}" class="avatar"><clipPath id="redondo"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#redondo)"><rect width="100" height="100" fill="${b.fundo}"/>${retrato(b)}</g></svg>`;}
/* ícone grande dentro de um círculo, usado nos avisos */
function selo(icone,t=84,cor='var(--sup2)'){return `<span style="display:grid;place-items:center;width:${t}px;height:${t}px;border-radius:50%;background:${cor};color:var(--ambt);flex:none">${ic(icone,Math.round(t*.52))}</span>`;}

/* ---------- 3. LOGO ----------
   O nome com três velas subindo no fim, como um gráfico. */
function logo(larg=300, cor='#fff'){
  return `<svg width="${larg}" viewBox="0 0 372 146" role="img" aria-label="${CONFIG.NOME}" class="logo"><g font-family="Gabarito,Nunito,sans-serif" fill="${cor}"><text x="6" y="44" font-size="42" font-weight="600">Primeiro</text><text x="2" y="124" font-size="94" font-weight="800" letter-spacing="-2">Pregão</text></g>
  <g stroke-width="4" stroke-linecap="round"><path d="M314 76v56" stroke="#2fbf86"/><path d="M336 44v66" stroke="#2fbf86"/><path d="M358 8v72" stroke="#ffbe45"/></g><rect x="307" y="88" width="14" height="32" rx="3" fill="#2fbf86"/><rect x="329" y="58" width="14" height="38" rx="3" fill="#2fbf86"/><rect x="351" y="20" width="14" height="44" rx="3" fill="#ffbe45"/></svg>`;
}

/* ---------- 4. MEDALHAS ---------- */
const METAIS={bronze:['#c9814a','#8f5226','#f0b98a'],prata:['#b9c4d3','#7c8aa0','#eef3f9'],ouro:['#ffc53d','#c98a08','#fff0b8'],diamante:['#6fd3ef','#2b8fb4','#e2faff']};
function medalha(icone,metal='bronze',t=64,ok=true){
  const [a,b,c]=ok?METAIS[metal]:['#8894a8','#6d7a90','#a6b1c2'];
  return `<svg width="${t}" height="${t}" viewBox="0 0 64 64" class="medalha${ok?'':' apagada'}" aria-hidden="true"><path d="M18 2h12l6 16H26zM46 2H34l-6 16h10z" fill="${ok?'#d6452f':'#7c879b'}"/><path d="M34 2h12L36 18l-4-6z" fill="${ok?'#2f7fd1':'#8b96aa'}"/>
  <circle cx="32" cy="38" r="22" fill="${b}"/><circle cx="32" cy="36.500" r="21" fill="${a}"/><circle cx="32" cy="36.500" r="16" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/>
  <g transform="translate(21 25.500) scale(.92)" fill="none" stroke="${ok?'#2a1c10':'#4d586b'}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" color="${ok?'#2a1c10':'#4d586b'}">${ICONES[icone]||''}</g></svg>`;
}
/* Insígnia: escudinho que aparece do lado do nome */
function insignia(i,t=26){const x=INSIGNIAS.find(k=>k.id===i);if(!x)return'';return `<svg width="${t}" height="${t}" viewBox="0 0 32 32" class="insig" role="img" aria-label="Insígnia ${x.nome}"><path d="M16 1l13 5v10c0 8-6 13-13 15C9 29 3 24 3 16V6z" fill="${x.cor}"/><path d="M16 1l13 5v10c0 8-6 13-13 15z" fill="#000" opacity=".12"/><g transform="translate(7.600 7) scale(.7)" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" color="#fff">${ICONES[x.icone]}</g></svg>`;}
