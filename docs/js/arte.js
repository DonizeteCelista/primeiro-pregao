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
  trofeu:'<path d="M7 4h10v6a5 5 0 01-10 0zM7 5.500H3.500C3.500 9 5 11 7.500 11M17 5.500h3.500C20.500 9 19 11 16.500 11M12 15v4M8 20h8"/>',
  lixeira:'<path d="M4.500 7h15M9 7V4h6v3M6.500 7l1 13.500h9l1-13.500M10 11v6M14 11v6"/>',
  tracoLinha:'<path d="M6 18L18 6"/><circle cx="5" cy="19" r="2" fill="currentColor"/><circle cx="19" cy="5" r="2" fill="currentColor"/>',
  tracoHor:'<path d="M2 12h20"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/>',
  tracoRet:'<rect x="3.500" y="6" width="17" height="12"/>',
  tracoSeta:'<path d="M5 19L18 6M9.500 5.500H18.500V14.500"/>',
  certificado:'<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8h10M7 11.500h5"/><circle cx="16" cy="15.500" r="2.600"/><path d="M14.500 17.500V22l1.500-1 1.500 1v-4.500"/>'
};
function ic(nome, t=22){ return `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${ICONES[nome]||''}</svg>`; }

/* ---------- 2. AVATARES ----------
   Cada avatar é um código curto: "v" + 10 letras/números, um pra cada
   parte do desenho (pele, cabelo, cor do cabelo, roupa...). Assim cabe
   em qualquer lugar e dá milhões de combinações. */
const AV={
 pele:['#f6d3b3','#edbd94','#dca077','#c58458','#a2663f','#7d4a2e','#5a3322','#f3c9b6'],
 corCab:['#17131a','#3b241b','#6b3f23','#a5652f','#d9a84e','#b8442a','#8f8c92','#e6e3df','#3f6fb5','#c0508a','#3f8f6a'],
 corRoupa:['#3a0b22','#1f5c49','#e9dfd2','#c8402f','#2f478f','#f0b92e','#5d6b3a','#23232a','#d88aa0','#7fb9c9'],
 fundo:['#b9e3cf','#ffe14a','#f3a98f','#c3b5ea','#9fcbe8','#e9dfd2','#e77f8c','#86b38b'],
 corte:{m:[0,1,2,3,4,5,6,7,8,9],f:[10,11,12,13,14,15,16,17,18,19,20,21,7],n:[0,1,2,3,6,7,8,9,10,12,13,14,17,18,19]}, nCorte:22,
 nomes:{corte:['Curto','De lado','Topete','Raspado','Careca','Calvo','Crespo','Dreads','Coque alto','Ondulado','Longo liso','Longo ondulado','Chanel','Franja','Coque','Rabo de cavalo','Tranças','Cacheado','Black power','Pixie','Turbante','Hijab'],roupa:['Camiseta','Gola V','Gravata','Blazer','Moletom','Gola alta','Regata','Listrada'],barba:['Sem barba','Cheia','Cavanhaque','Bigode','Por fazer'],oculos:['Sem óculos','Redondo','Quadrado','Escuro','Gatinho'],extra:['Nada','Brinco','Fone','Boné','Chapéu','Faixa','Argola'],rosto:['Sorriso','Sorriso e cílios','Risada','Risada e cílios','Sério','Sério e cílios']}
};
const CABELO=[
 c=>['',`<path d="M28 45c-4-21 6-32 22-32s26 11 22 32c-2-8-4-12-7-15-9 3-21 3-30 0-3 3-5 7-7 15z" fill="${c}"/>`],
 c=>['',`<path d="M27 47c-4-23 8-34 24-34s25 12 21 34c-2-7-4-12-8-16-11 2-22 0-28-5-1 8-6 12-9 21z" fill="${c}"/>`],
 c=>['',`<path d="M28 43c-3-13 2-21 10-25 1-9 19-13 28-4 8 4 9 17 6 29-1-6-3-10-6-13-10-3-21-3-31 0-3 3-6 7-7 13z" fill="${c}"/>`],
 c=>['',`<path d="M29 41c-1-16 8-23 21-23s22 7 21 23c-2-8-8-13-21-13s-19 5-21 13z" fill="${c}" opacity=".72"/>`],
 ()=>['','<path d="M38 25c4-3 9-4 13-3" stroke="#fff" opacity=".35" stroke-width="3" stroke-linecap="round" fill="none"/>'],
 c=>['',`<path d="M29 52c-4-6-3-15 1-19 1 6 1 12 0 19zM71 52c4-6 3-15-1-19-1 6-1 12 0 19z" fill="${c}"/>`],
 c=>['',`<path d="M27 43c-3-8-3-22 3-28 9-6 31-6 40 0 6 6 6 20 3 28-2-6-5-11-9-13-8-2-20-2-28 0-4 2-7 7-9 13z" fill="${c}"/>`],
 c=>[`<g stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M28 34l-5 40M34 30l-4 48M72 34l5 40M66 30l4 48M24 40l-5 24M76 40l5 24"/></g>`,`<path d="M27 44c-3-20 7-31 23-31s26 11 23 31c-5-10-11-15-23-15s-18 5-23 15z" fill="${c}"/><path d="M36 17l-3 13M44 14l-2 15M52 13v15M60 15l2 14" stroke="#000" opacity=".2" stroke-width="1.500"/>`],
 c=>[`<circle cx="50" cy="10" r="8.500" fill="${c}"/>`,`<path d="M29 41c-2-17 7-25 21-25s23 8 21 25c-4-9-10-13-21-13s-17 4-21 13z" fill="${c}"/>`],
 c=>[`<path d="M25 62c-5-10-4-36 4-44 10-8 32-8 42 0 8 8 9 34 4 44-8 4-42 4-50 0z" fill="${c}"/>`,`<path d="M28 48c-2-14 2-25 12-28 2 6 10 8 16 6 8-1 14 4 16 22 5-22-5-35-22-35S23 26 28 48z" fill="${c}"/>`],
 c=>[`<path d="M23 90c-4-22-4-44 1-58 4-12 15-19 26-19s22 7 26 19c5 14 5 36 1 58z" fill="${c}"/>`,`<path d="M29 50c-1-16 6-22 21-29 15 7 22 13 21 29 6-25-5-37-21-37S23 25 29 50z" fill="${c}"/>`],
 c=>[`<path d="M21 88c-5-5 0-10-2-17-3-7 3-11 2-18-2-22 11-40 29-40s31 18 29 40c-1 7 5 11 2 18-2 7 3 12-2 17-10 4-48 4-58 0z" fill="${c}"/>`,`<path d="M29 48c0-14 4-20 13-25 7 5 19 7 27 8 2 5 2 11 2 17 6-23-5-35-21-35S23 25 29 48z" fill="${c}"/>`],
 c=>[`<path d="M24 68c-4-15-4-27 1-38 5-11 14-17 25-17s20 6 25 17c5 11 5 23 1 38z" fill="${c}"/>`,`<path d="M30 46c0-10 2-14 4-17h32c2 3 4 7 4 17 6-22-4-33-20-33S24 24 30 46z" fill="${c}"/>`],
 c=>[`<path d="M23 86c-4-20-4-42 1-55 4-12 15-18 26-18s22 6 26 18c5 13 5 35 1 55z" fill="${c}"/>`,`<path d="M28 46c-4-22 6-33 22-33s26 11 22 33l-3-8c-12 3-26 3-38 0z" fill="${c}"/><path d="M40 20l-1 18M50 17v21M60 20l1 18" stroke="#000" opacity=".13" stroke-width="1.500"/>`],
 c=>[`<circle cx="50" cy="10" r="11" fill="${c}"/>`,`<path d="M29 46c-3-21 6-32 21-32s24 11 21 32c-2-11-8-18-21-18s-19 7-21 18z" fill="${c}"/>`],
 c=>[`<path d="M66 16c18-3 24 14 19 30-2 10 2 18-3 26-7-8-9-20-8-30-1-9-4-15-8-26z" fill="${c}"/>`,`<path d="M29 46c-3-21 6-32 21-32s24 11 21 32c-1-9-8-16-15-20-9 6-20 7-27 20z" fill="${c}"/>`],
 c=>[`<g fill="${c}">${[46,56,66,76,85].map((y,i)=>`<ellipse cx="${26-i*.6}" cy="${y}" rx="${6.5-i*.5}" ry="6.500"/><ellipse cx="${74+i*.6}" cy="${y}" rx="${6.5-i*.5}" ry="6.500"/>`).join('')}</g>`,`<path d="M28 47c-3-22 6-34 22-34s25 12 22 34c-3-10-9-17-22-22-13 5-19 12-22 22z" fill="${c}"/><path d="M50 13v12" stroke="#000" opacity=".2" stroke-width="1.500"/>`],
 c=>[`<g fill="${c}"><circle cx="27" cy="34" r="13"/><circle cx="73" cy="34" r="13"/><circle cx="23" cy="52" r="12"/><circle cx="77" cy="52" r="12"/><circle cx="25" cy="68" r="11"/><circle cx="75" cy="68" r="11"/><circle cx="38" cy="19" r="13"/><circle cx="62" cy="19" r="13"/><circle cx="50" cy="15" r="12"/></g>`,`<g fill="${c}"><circle cx="35" cy="27" r="8"/><circle cx="46" cy="23" r="8"/><circle cx="57" cy="23" r="8"/><circle cx="66" cy="28" r="7"/></g>`],
 c=>[`<circle cx="50" cy="35" r="33" fill="${c}"/>`,`<path d="M29 42c2-10 9-15 21-15s19 5 21 15c3-16-6-25-21-25s-24 9-21 25z" fill="${c}"/>`],
 c=>['',`<path d="M27 50c-4-25 6-37 23-37s27 12 23 37c-3-5-4-10-4-15-12 1-22-3-27-9-3 9-10 12-11 15-2 3-3 6-4 9z" fill="${c}"/>`],
 (c,r)=>[`<path d="M30 20C26 4 44-2 52 6c10-6 26 2 20 15z" fill="${r}"/>`,`<path d="M27 40C26 20 36 11 50 11s24 9 23 29c-6-8-14-11-23-11s-17 3-23 11z" fill="${r}"/><path d="M29 33c8-10 20-15 36-15M34 22c8 0 24 4 36 13" stroke="#000" opacity=".16" stroke-width="2" fill="none"/>`],
 (c,r)=>[`<path d="M18 100c-2-30-2-54 4-68 5-12 16-20 28-20s23 8 28 20c6 14 6 38 4 68z" fill="${r}"/>`,`<path fill-rule="evenodd" d="M50 10c18 0 27 14 27 36 0 20-10 34-27 34S23 66 23 46c0-22 9-36 27-36zm0 16c-13 0-18 9-18 21s7 23 18 23 18-11 18-23-5-21-18-21z" fill="${r}"/>`]
];
const ROUPA=[
 (c,p)=>`<path d="M8 100c2-19 15-25 30-27 3 8 21 8 24 0 15 2 28 8 30 27z" fill="${c}"/>`,
 (c,p)=>`<path d="M8 100c2-19 15-25 31-27l11 17 11-17c16 2 29 8 31 27z" fill="${c}"/>`,
 (c,p)=>`<path d="M8 100c2-19 15-25 42-27 27 2 40 8 42 27z" fill="#f4f1ea"/><path d="M40 72l10 11-9 8-7-15zM60 72L50 83l9 8 7-15z" fill="#fff" stroke="#cfc8bc"/><path d="M47 83h6l4 17H43z" fill="${c}"/>`,
 (c,p)=>`<path d="M30 75h40v25H30z" fill="#f4f1ea"/><path d="M8 100c2-19 14-25 30-28l10 28zM92 100c-2-19-14-25-30-28l-10 28z" fill="${c}"/><path d="M37 72l-6 14 12 14M63 72l6 14-12 14" stroke="#000" opacity=".25" stroke-width="2" fill="none"/>`,
 (c,p)=>`<path d="M8 100c2-19 13-25 24-27 2-5 34-5 36 0 11 2 22 8 24 27z" fill="${c}"/><path d="M32 73c3 12 33 12 36 0" stroke="#000" opacity=".22" stroke-width="4" fill="none"/><path d="M43 83v11M57 83v11" stroke="#fff" opacity=".8" stroke-width="2" stroke-linecap="round"/>`,
 (c,p)=>`<path d="M8 100c2-19 15-25 31-27V64h22v9c16 2 29 8 31 27z" fill="${c}"/><path d="M39 71h22" stroke="#000" opacity=".2" stroke-width="2"/>`,
 (c,p)=>`<path d="M8 100c2-19 15-25 42-27 27 2 40 8 42 27z" fill="${p}"/><path d="M27 100c0-10 3-20 7-26h4c2 14 22 14 24 0h4c4 6 7 16 7 26z" fill="${c}"/>`,
 (c,p)=>`<path d="M8 100c2-19 15-25 30-27 3 8 21 8 24 0 15 2 28 8 30 27z" fill="#f4f1ea"/><path d="M19 82h17M64 82h17M12 90h76M9 98h82" stroke="${c}" stroke-width="4"/>`
];
const d36=(s,i)=>parseInt(s[i+1],36)||0;
const avOk=s=>/^v[0-9a-z]{10}$/.test(s||'');
const avCod=a=>'v'+a.map(x=>x.toString(36)).join('');     // [pele,corte,corCab,roupa,corRoupa,barba,oculos,extra,fundo,rosto]
function retrato(s){
  const P=AV.pele[d36(s,0)%8],k=d36(s,1)%22,H=AV.corCab[d36(s,2)%11],RC=AV.corRoupa[d36(s,4)%10],b=d36(s,5)%5,o=d36(s,6)%5,x=d36(s,7)%7,ro=d36(s,9)%6,I='#231a22';
  const[tras,frente]=CABELO[k](H,RC),cil=ro%2,sob=k==4||k==20||k==21?(H=='#e6e3df'?'#8f8c92':H):H;
  const boca=ro<2?'<path d="M42 59c4 4.500 12 4.500 16 0" stroke="#8d3040" stroke-width="2.600" stroke-linecap="round" fill="none"/>':ro<4?'<path d="M41 57.500h18c-1 9-17 9-18 0z" fill="#7c2233"/><path d="M43 57.500h14v2.600H43z" fill="#fff"/>':'<path d="M43 60h14" stroke="#8d3040" stroke-width="2.600" stroke-linecap="round"/>';
  const barba=['',`<path d="M29 47c0 17 8 28 21 28s21-11 21-28c-2 6-5 9-8 9-5-3-21-3-26 0-3 0-6-3-8-9z" fill="${H}"/>`,`<path d="M40 56c6-3 14-3 20 0 1 9-3 18-10 18s-11-9-10-18z" fill="${H}"/>`,`<path d="M38 57c4-5 9-4 12-2 3-2 8-3 12 2-5 2-9 1-12-.5-3 1.500-7 2.500-12 .5z" fill="${H}"/>`,`<path d="M30 50c1 15 8 22 20 22s19-7 20-22c-2 5-4 7-7 7-5-3-21-3-26 0-3 0-5-2-7-7z" fill="${H}" opacity=".28"/>`][b];
  const oc=['','<g fill="none" stroke="#231a22" stroke-width="2.200"><circle cx="40.500" cy="45.500" r="7.500"/><circle cx="59.500" cy="45.500" r="7.500"/><path d="M48 45h4"/></g>','<g fill="none" stroke="#231a22" stroke-width="2.400"><path d="M32.500 39.500h15v11h-15zM52.500 39.500h15v11h-15zM47.500 43h5"/></g>','<g fill="#231a22"><path d="M31.500 40h17v5c0 5-4 7-8 7s-9-2-9-7zM51.500 40h17v5c0 5-5 7-9 7s-8-2-8-7z"/><path d="M47 40h6v2.500h-6z"/></g>','<g fill="none" stroke="#a52b45" stroke-width="2.400"><path d="M30.500 38.500c6 2 11 2 17 2 1 7-3 10-7 10s-8-3-10-12zM69.500 38.500c-6 2-11 2-17 2-1 7 3 10 7 10s8-3 10-12zM47.500 42.500h5"/></g>'][o];
  const ex=['','<g fill="#ffd24a"><circle cx="28" cy="54" r="2.200"/><circle cx="72" cy="54" r="2.200"/></g>','<path d="M26 46C24 18 36 8 50 8s26 10 24 38" stroke="#231a22" stroke-width="4" fill="none"/><path d="M21 40h8v15h-8zM71 40h8v15h-8z" fill="#c8402f"/>',`<path d="M27 33C26 14 37 9 50 9s24 5 23 24z" fill="${RC}"/><path d="M25 33c12-5 38-5 57 1 4 2 3 5-1 5-18-4-40-4-56-1z" fill="${RC}"/><path d="M25 34c15-4 38-4 55 1" stroke="#000" opacity=".25" stroke-width="2" fill="none"/>`,'<path d="M31 29c0-16 7-22 19-22s19 6 19 22z" fill="#d9a84e"/><path d="M12 32c20-9 56-9 76 0-20 5-56 5-76 0z" fill="#e5bb68"/><path d="M31 26c12-3 26-3 38 0" stroke="#3a0b22" stroke-width="4" fill="none"/>','<path d="M28 31c12-6 32-6 44 0v6c-12-6-32-6-44 0z" fill="#c8402f"/>','<g fill="none" stroke="#ffd24a" stroke-width="2"><circle cx="27" cy="57" r="5"/><circle cx="73" cy="57" r="5"/></g>'][x];
  const olho=(cx,l)=>`<ellipse cx="${cx}" cy="45.500" rx="2.700" ry="3.200" fill="${I}"/>${cil?`<path d="M${cx-4*l} 43.500c${2*l}-3 ${6*l}-3.500 ${8*l}-1l${2.5*l}-2" stroke="${I}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`:''}`;
  return `${x==3||x==4?tras.replace(/<circle cx="50" cy="1[0-5]"[^>]*>/,''):tras}${ROUPA[d36(s,3)%8](RC,P)}<path d="M41 60h18v13c-3 8-15 8-18 0z" fill="${P}"/><path d="M41 67c5 5 13 5 18 0v4c-5 5-13 5-18 0z" fill="#000" opacity=".13"/>${d36(s,3)%8==5?`<path d="M39 67h22v8H39z" fill="${RC}"/>`:''}
  ${k==21?'':`<ellipse cx="28.500" cy="48" rx="4" ry="5.500" fill="${P}"/><ellipse cx="71.500" cy="48" rx="4" ry="5.500" fill="${P}"/>`}<path d="M50 20c14 0 21 10 21 25s-9 26-21 26-21-11-21-26 7-25 21-25z" fill="${P}"/>${barba}${boca}
  <path d="M35.500 39.500c3-2.500 7-2.500 9.500-1M55 38.500c2.500-1.500 6.500-1.500 9.500 1" stroke="${sob}" stroke-width="${cil?2:2.700}" stroke-linecap="round" fill="none"/>${olho(40.5,-1)}${olho(59.5,1)}<path d="M50.500 47v6.500h-3" stroke="#000" opacity=".24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${frente}${oc}${ex}`;
}
function avatar(s,t=56){if(!avOk(s))s='v0010000000';return `<svg width="${t}" height="${t}" viewBox="0 0 100 100" class="avatar" role="img" aria-label="Foto de perfil" style="overflow:hidden"><rect width="100" height="100" fill="${AV.fundo[d36(s,8)%8]}"/>${retrato(s)}</svg>`;}
/* sorteia um avatar combinando com a escolha (m, f ou n) */
function avSorteia(g,r=Math.random){const n=x=>Math.floor(r()*x),c=AV.corte[g]||AV.corte.n,nat=r()<.88?n(6):6+n(5),m=g=='m'||(g!='f'&&r()<.5);
  const cr=n(10);let fu=n(8);if((cr==2&&fu==5)||(cr==5&&fu==1)||(cr==9&&fu==4))fu=0;
  return avCod([n(8),c[n(c.length)],nat,n(8),cr,m&&r()<.45?1+n(4):0,r()<.3?1+n(4):0,r()<.25?(m?[2,3,4,1][n(4)]:[1,6,2,5][n(4)]):0,fu,(r()<.6?0:r()<.7?2:4)+(m?0:1)]);}
/* ---------- 2b. CORPO INTEIRO (pódio) ----------
   Usa o mesmo retrato e completa com braços, tronco, pernas e sapatos.
   lugar: 0 = campeão com a champanhe, 1 = acena, 2 = mãos na cintura */
function corpo(s,lugar,solo){if(!avOk(s))s='v0010000000';const P=AV.pele[d36(s,0)%8],RC=AV.corRoupa[d36(s,4)%10],r=d36(s,3)%8,I='#231a22',cam='#f4f1ea';
  const calca=['#2b3350','#4a3a35','#23232a','#3f5068'][(d36(s,4)+d36(s,1))%4],sap=['#f4f1ea','#3a0b22','#c8402f'][d36(s,8)%3];
  const tronco=r==2||r==7?cam:RC,manga=r==2||r==7?cam:r==6?P:RC,longa=r>1&&r<6,id='cp'+lugar,metal=['#ffc53d','#c3ccd8','#cf8850'][lugar],mb=['#c98a08','#8490a3','#8f5226'][lugar];
  /* braço = ombro, cotovelo e mão; manga curta para no meio do braço */
  const br=(o,c,m)=>{const k=`M${o}L${c}L${m}`,ln=(d,cor,w)=>`<path d="${d}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;return ln(k,I,16.500)+(longa?ln(k,manga,14):ln(k,P,13.500)+ln(`M${o}L${o.split(' ').map((v,i)=>(+v*.35+ +c.split(' ')[i]*.65).toFixed(1)).join(' ')}`,manga,15))+`<circle cx="${m.split(' ')[0]}" cy="${m.split(' ')[1]}" r="7.500" fill="${P}"/>`;};
  const[esq,dir]=[[['22 86','4 72','2 46'],['78 86','97 74','100 48']],[['22 86','13 112','16 136'],['78 86','98 72','96 42']],[['22 86','4 108','25 126'],['78 86','96 108','75 126']]][lugar];
  const pernas=`<path d="M29 142h42l2 62H54l-4-44-4 44H27z" fill="${calca}"/><path d="M50 146v16" stroke="#000" opacity=".3" stroke-width="2"/><path d="M26 203h21v11H17c0-6 4-9 9-11zM74 203H53v11h30c0-6-4-9-9-11z" fill="${sap}" stroke="${I}" stroke-width="1.500"/>`;
  const meio=`<path d="M24 84h52l-2 62H26z" fill="${tronco}"/>${r==7?[106,116,126,136].map(y=>`<path d="M25 ${y}h50" stroke="${RC}" stroke-width="4"/>`).join(''):''}${r==3?`<path d="M43 84h14v62H43z" fill="${cam}"/><path d="M43 96v50M57 96v50" stroke="#000" opacity=".25" stroke-width="1.500"/>`:''}${r==2?`<path d="M46 98h8l3 28-7 8-7-8z" fill="${RC}"/>`:''}${r==4?'<path d="M35 122h30l4 18H31z" fill="#000" opacity=".16"/>':''}<path d="M26 143h48v4H26z" fill="${I}"/>`;
  const fita=`<path d="M35 77L50 112 65 77" stroke="${I}" stroke-width="7.500" fill="none"/><path d="M35 77L50 112 65 77" stroke="#3f6fe0" stroke-width="5" fill="none"/><circle cx="50" cy="118" r="10.500" fill="${mb}"/><circle cx="50" cy="117" r="9" fill="${metal}"/><text x="50" y="121.500" text-anchor="middle" font-family="Gothic Larga,sans-serif" font-size="11" fill="#3a0b22">${lugar+1}</text>`;
  /* champanhe: garrafa na mão direita, rolha voando e espuma */
  const gota=[[-34,-40,5],[-22,-58,4],[-8,-66,6],[6,-70,4],[18,-58,5],[30,-44,4],[-44,-22,4],[38,-24,5],[0,-48,7],[-16,-34,6],[14,-36,6]];
  const garrafa=lugar?'':`<g transform="translate(101 42) rotate(14)"><path d="M-7 12h14v-30c0-7-3.500-8-3.500-14v-9h-7v9c0 6-3.500 7-3.500 14z" fill="#1f5c49" stroke="${I}" stroke-width="1.500"/><path d="M-3.500-41h7v11h-7z" fill="#ffd24a"/><path d="M-7-14H7V2H-7z" fill="#f4f1ea"/><g class="espuma"><path d="M-4-41c-9-8-5-16 1-15 0-9 9-9 9-1 7 0 5 10-2 16z" fill="#fff" stroke="${I}" stroke-width="1"/>${gota.map(([x,y,t],i)=>`<circle style="--x:${x}px;--y:${y}px;animation-delay:${-i*.17}s" cx="0" cy="-46" r="${t*.72}" fill="${i%3?'#fff':'#ffe14a'}" stroke="${I}" stroke-width=".8"/>`).join('')}</g><rect class="rolha" x="-4" y="-98" width="8" height="10" rx="1.500" fill="#d9a46c" stroke="${I}" stroke-width="1.200" transform="rotate(24 0 -92)"/></g>`;
  const mao=lugar?'':`<circle cx="100" cy="48" r="7.500" fill="${P}"/>`;
  return `<svg class="${solo?'boneco':'corpo'}" viewBox="-28 ${lugar?-6:-72} 156 ${lugar?222:288}" aria-hidden="true"><defs><clipPath id="${id}"><path d="M-30-80h170V80H80v25H20V80H-30z"/></clipPath></defs>${pernas}${lugar==2?br(...esq)+br(...dir):''}${meio}<g clip-path="url(#${id})">${retrato(s)}</g>${lugar==2?'':br(...esq)+br(...dir)}${solo?'':fita}${garrafa}${mao}</svg>`;}
/* ícone grande, usado nos avisos */
function selo(icone,t=84){return `<span style="display:grid;place-items:center;width:${t}px;height:${t}px;background:var(--marca);color:#3a0b22;flex:none">${ic(icone,Math.round(t*.55))}</span>`;}

/* ---------- 3. CAPA ----------
   Gráfico de velas do menu. Cada vela é [abriu, fechou, mínima, máxima],
   medida de baixo pra cima num quadro de 480 por 300. */
const VELAS_CAPA=[[38,62,28,72],[62,48,38,72],[48,76,42,86],[76,62,52,90],[62,94,56,104],[94,80,68,106],[80,70,56,90],[70,106,64,118],[106,128,98,138],[128,108,96,140],[108,98,84,118],[98,134,90,144],[116,160,104,160]];
const VOL_CAPA=[16,12,20,13,26,15,11,30,24,20,13,28,40];
function capa(av){const H=300,x=i=>10+i*34,tr='stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"';let o='';
  for(const y of[60,110,160,210])o+=`<path d="M-700 ${H-y}H480" stroke="var(--ink)" stroke-width="1" opacity=".16"/>`;
  VOL_CAPA.forEach((v,i)=>o+=`<path d="M${x(i)-12} ${H}v-${v}h24v${v}z" fill="var(--ink)" opacity=".2"/>`);
  VELAS_CAPA.forEach(([a,f,mn,mx],i)=>{const c=f>=a?'var(--up)':'var(--dn)',t=Math.max(a,f),b=Math.min(a,f),w=i==12?17:11;o+=`<path d="M${x(i)} ${H-mx}V${H-mn}" ${tr} stroke-width="3.500"/><rect x="${x(i)-w}" y="${H-t}" width="${w*2}" height="${t-b}" fill="${c}" ${tr} stroke-width="2.500"/>`;});
  const m=VELAS_CAPA.map((v,i)=>{const l=VELAS_CAPA.slice(Math.max(0,i-3),i+1);return[x(i),H-l.reduce((s,k)=>s+k[1],0)/l.length-4];}).slice(0,12);let d=`M${m[0]}`;for(let i=1;i<m.length;i++){const[a,b]=m[i-1],[p,q]=m[i];d+=`C${a+17} ${b} ${p-17} ${q} ${p} ${q}`;}
  o+=`<path d="${d}" fill="none" ${tr} stroke-width="8"/><path d="${d}" fill="none" stroke="var(--marca)" stroke-width="4.500" stroke-linecap="round"/>`;
  const X=x(12),Y=H-160;
  o+=av?corpo(av,1,true).replace('<svg ',`<svg x="${X-43}" y="${Y-117}" width="86" height="122" `):`<path d="M${X} ${Y}v-74" ${tr} stroke-width="5"/><path d="M${X} ${Y-74}h-46l10 15-10 15h46z" fill="var(--marca)" ${tr} stroke-width="3"/>`;
  return`<svg class="capa" viewBox="0 0 480 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${o}</svg>`;}

/* ---------- 4. MEDALHAS ---------- */
const METAIS={bronze:['#c9814a','#8f5226','#f0b98a'],prata:['#b9c4d3','#7c8aa0','#eef3f9'],ouro:['#ffc53d','#c98a08','#fff0b8'],diamante:['#6fd3ef','#2b8fb4','#e2faff']};
function medalha(icone,metal='bronze',t=64,ok=true){
  const [a,b,c]=ok?METAIS[metal]:['#8894a8','#6d7a90','#a6b1c2'];
  return `<svg width="${t}" height="${t}" viewBox="0 0 64 64" class="medalha${ok?'':' apagada'}" aria-hidden="true"><path d="M18 2h12l6 16H26zM46 2H34l-6 16h10z" fill="${ok?'#3a0b22':'#9a8b92'}"/><path d="M34 2h12L36 18l-4-6z" fill="${ok?'#00775a':'#a99ca2'}"/>
  <circle cx="32" cy="38" r="22" fill="${b}"/><circle cx="32" cy="36.500" r="21" fill="${a}"/><circle cx="32" cy="36.500" r="16" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/>
  <g transform="translate(21 25.500) scale(.92)" fill="none" stroke="${ok?'#2a1c10':'#4d586b'}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" color="${ok?'#2a1c10':'#4d586b'}">${ICONES[icone]||''}</g></svg>`;
}
/* Insígnia: escudinho que aparece do lado do nome */
function insignia(i,t=26){const x=INSIGNIAS.find(k=>k.id===i);if(!x)return'';return `<svg width="${t}" height="${t}" viewBox="0 0 32 32" class="insig" role="img" aria-label="Insígnia ${x.nome}"><path d="M16 1l13 5v10c0 8-6 13-13 15C9 29 3 24 3 16V6z" fill="${x.cor}"/><path d="M16 1l13 5v10c0 8-6 13-13 15z" fill="#000" opacity=".12"/><g transform="translate(7.600 7) scale(.7)" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" color="#fff">${ICONES[x.icone]}</g></svg>`;}
