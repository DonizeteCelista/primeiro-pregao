/* =====================================================================
   ARTE.JS  —  todos os desenhos do jogo (logo, bichos, ícones, medalhas)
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
  leao:'<circle cx="12" cy="12" r="8.500" stroke-dasharray="3 2.200"/><circle cx="12" cy="12" r="5"/><path d="M10 11.300h.1M14 11.300h.1M10.500 14.200c1 .8 2 .8 3 0" />',
  relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.500l3.500 2"/>',
  coracao:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500c0 3-2 6.500-9 11.500z"/>',
  globo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>',
  fogo:'<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-2 1-3.500 2-4.500.3 1.500 1 2.300 2 2.500C9.500 9 10 6 12 3z"/>',
  cofre:'<rect x="3.500" y="4" width="17" height="15" rx="2.500"/><circle cx="12" cy="11.500" r="3.600"/><path d="M12 7.900v1.500M12 13.600v1.500M6.500 19v2M17.500 19v2"/>',
  raio:'<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
  tartaruga:'<path d="M4 15a7 7 0 0114 0zM18 13.500c1.500-1.500 3.500-.5 3 1.500h-3M7 15v2.500M15 15v2.500M11 8v7"/>',
  alvo:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l8-8M17 4v3h3"/>',
  caixa:'<path d="M3.500 8L12 3.500 20.500 8v8.500L12 21l-8.500-4.500zM3.500 8L12 12.500 20.500 8M12 12.500V21"/>',
  lapis:'<path d="M4 20l1-4.500L16 4.500 19.500 8 8.500 19z"/>',
  certificado:'<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8h10M7 11.500h5"/><circle cx="16" cy="15.500" r="2.600"/><path d="M14.500 17.500V22l1.500-1 1.500 1v-4.500"/>'
};
function ic(nome, t=22){ return `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]||''}</svg>`; }

/* ---------- 2. BICHOS (avatares, 100x100) ---------- */
const olho=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1b1a22"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.32}" fill="#fff"/>`;
const BICHOS = {
  quati:{nome:'Quati',fundo:'#ffc861',svg:`
    <circle cx="24" cy="30" r="12" fill="#7a4a2b"/><circle cx="76" cy="30" r="12" fill="#7a4a2b"/><circle cx="24" cy="30" r="6" fill="#f2dcc0"/><circle cx="76" cy="30" r="6" fill="#f2dcc0"/>
    <path d="M50 17c23 0 33 14 32 30-1 15-14 22-18 33-3 8-7 12-14 12s-11-4-14-12C32 69 19 62 18 47 17 31 27 17 50 17z" fill="#a4673a"/>
    <path d="M30 37c8-5 15 0 15 9s-6 15-12 13-13-16-3-22zM70 37c-8-5-15 0-15 9s6 15 12 13 13-16 3-22z" fill="#4b2c1c"/>
    <path d="M27 33c4-4 11-4 14 0M59 33c3-4 10-4 14 0" stroke="#f7e6cf" stroke-width="4.500" stroke-linecap="round" fill="none"/>
    <path d="M50 44c7 0 12 14 12 28 0 12-5 18-12 18s-12-6-12-18c0-14 5-28 12-28z" fill="#f2dcc0"/><path d="M50 40c4 0 7 12 7 26H43c0-14 3-26 7-26z" fill="#8a5330"/>
    <ellipse cx="50" cy="72" rx="8.500" ry="6.500" fill="#1b1a22"/><ellipse cx="47.500" cy="70" rx="2.400" ry="1.500" fill="#fff" opacity=".6"/><path d="M44 83c4 3 8 3 12 0" stroke="#4b2c1c" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${olho(35,47)}${olho(65,47)}`},
  tartaruga:{nome:'Tartaruga',fundo:'#8fd3c4',svg:`
    <path d="M10 92c0-30 16-46 40-46s40 16 40 46z" fill="#4c7a3a"/><path d="M28 92l8-26h28l8 26M36 66L24 60M64 66l12-6M50 66V47" stroke="#345728" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 12c18 0 27 12 27 27 0 16-12 25-27 25S23 55 23 39c0-15 9-27 27-27z" fill="#9ccb62"/>
    <path d="M40 18c3-3 7-4 10-4" stroke="#c6e59a" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${olho(38,37,5.5)}${olho(62,37,5.5)}<path d="M40 51c6 5 14 5 20 0" stroke="#345728" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="47" cy="44" r="1.300" fill="#345728"/><circle cx="53" cy="44" r="1.300" fill="#345728"/>`},
  capivara:{nome:'Capivara',fundo:'#a9d18e',svg:`
    <ellipse cx="29" cy="24" rx="8" ry="9" fill="#7d5231"/><ellipse cx="71" cy="24" rx="8" ry="9" fill="#7d5231"/>
    <path d="M50 18c20 0 29 10 30 26 1 10 3 16 3 26 0 13-14 20-33 20s-33-7-33-20c0-10 2-16 3-26 1-16 10-26 30-26z" fill="#b07a4a"/>
    <path d="M50 52c16 0 25 7 25 19 0 11-10 16-25 16s-25-5-25-16c0-12 9-19 25-19z" fill="#8c5c36"/>
    <ellipse cx="41" cy="62" rx="3" ry="4" fill="#3a2416"/><ellipse cx="59" cy="62" rx="3" ry="4" fill="#3a2416"/><path d="M50 68v7M40 78c5 3 15 3 20 0" stroke="#3a2416" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M27 42c3-2 8-2 11 0M62 42c3-2 8-2 11 0" stroke="#7d5231" stroke-width="5" stroke-linecap="round"/>${olho(33,45,4.5)}${olho(67,45,4.5)}`},
  onca:{nome:'Onça',fundo:'#f58f5b',svg:`
    <circle cx="24" cy="24" r="13" fill="#2c2119"/><circle cx="76" cy="24" r="13" fill="#2c2119"/><circle cx="25" cy="26" r="7" fill="#f3b04a"/><circle cx="75" cy="26" r="7" fill="#f3b04a"/>
    <path d="M50 14c25 0 36 15 36 35 0 24-15 39-36 39S14 73 14 49c0-20 11-35 36-35z" fill="#f3b04a"/>
    <path d="M50 56c13 0 21 6 21 15 0 10-9 16-21 16s-21-6-21-16c0-9 8-15 21-15z" fill="#fff3dc"/>
    <g fill="#2c2119"><circle cx="50" cy="21" r="3"/><circle cx="40" cy="25" r="3"/><circle cx="60" cy="25" r="3"/><circle cx="50" cy="31" r="2.500"/><circle cx="21" cy="50" r="3"/><circle cx="24" cy="60" r="3"/><circle cx="79" cy="50" r="3"/><circle cx="76" cy="60" r="3"/><circle cx="30" cy="33" r="2.500"/><circle cx="70" cy="33" r="2.500"/><path d="M42 58h16l-8 9z"/></g>
    <path d="M50 66v6M50 72c-3 5-10 5-12 1M50 72c3 5 10 5 12 1" stroke="#2c2119" stroke-width="3" fill="none" stroke-linecap="round"/>${olho(35,46,5.5)}${olho(65,46,5.5)}`},
  tucano:{nome:'Tucano',fundo:'#7fc4ea',svg:`
    <path d="M44 12c22 0 34 16 34 38 0 24-14 42-36 42S12 74 12 50c0-22 12-38 32-38z" fill="#22222c"/><path d="M40 46c14 0 22 10 20 24-2 12-9 18-20 18s-20-8-20-20c0-13 8-22 20-22z" fill="#fff6e6"/>
    <path d="M48 32c22-8 44-2 46 16 1 12-6 18-10 20 0-8-6-12-14-13-9-1-20 1-26-6-4-6-2-14 4-17z" fill="#ffa62b"/><path d="M84 68c4-2 11-8 10-20-1-6-3-9-6-12 1 10-2 16-6 20 2 3 2 7 2 12z" fill="#d6452f"/>
    <circle cx="37" cy="35" r="10" fill="#4fb3d9"/>${olho(38,35,5.5)}`},
  tatu:{nome:'Tatu',fundo:'#d9b8e0',svg:`
    <path d="M30 34C22 24 22 10 28 8c7-1 12 12 13 22zM70 34c8-10 8-24 2-26-7-1-12 12-13 22z" fill="#a98778"/>
    <path d="M12 78c0-32 16-50 38-50s38 18 38 50c0 8-76 8-76 0z" fill="#8a6a5c"/><path d="M20 58c18-8 42-8 60 0M15 70c22-8 48-8 70 0M29 45c13-6 29-6 42 0" stroke="#6b4f44" stroke-width="3.500" fill="none"/>
    <path d="M50 40c13 0 19 10 18 22-1 14-9 28-18 28s-17-14-18-28c-1-12 5-22 18-22z" fill="#e3c3b1"/><ellipse cx="50" cy="83" rx="5" ry="4" fill="#5b3b35"/>${olho(41,58,4.5)}${olho(59,58,4.5)}`},
  lobo:{nome:'Lobo-guará',fundo:'#bcd0e8',svg:`
    <path d="M18 44L16 4c10 2 22 14 26 24zM82 44l2-40C74 6 62 18 58 28z" fill="#2a1d1a"/><path d="M22 36l-1-22c6 3 12 10 14 16zM78 36l1-22c-6 3-12 10-14 16z" fill="#f4d9c4"/>
    <path d="M50 22c22 0 33 12 33 26 0 15-15 21-20 32-3 7-7 11-13 11s-10-4-13-11C32 69 17 63 17 48c0-14 11-26 33-26z" fill="#d9682f"/>
    <path d="M18 54c10-1 24 6 26 20 0 6 2 10 6 10s6-4 6-10c2-14 16-21 26-20-3 12-15 17-19 27-3 7-7 10-13 10s-10-3-13-10c-4-10-16-15-19-27z" fill="#fff1e3"/><ellipse cx="50" cy="78" rx="7" ry="5.500" fill="#1b1a22"/>${olho(36,48)}${olho(64,48)}`},
  arara:{nome:'Arara',fundo:'#ffe08a',svg:`
    <path d="M50 10c24 0 36 17 36 40S72 92 50 92 14 73 14 50s12-40 36-40z" fill="#2f7fd1"/><path d="M36 14c8-5 20-5 28 0-2 8-26 8-28 0z" fill="#2fae7a"/>
    <path d="M20 70c6 14 18 22 30 22s24-8 30-22c-10-6-50-6-60 0z" fill="#ffc93b"/><ellipse cx="32" cy="46" rx="13" ry="15" fill="#fff"/><ellipse cx="68" cy="46" rx="13" ry="15" fill="#fff"/>
    <path d="M50 38c13 0 17 12 14 24-2 9-7 14-10 20-3-1-5-3-6-6-6-2-13-9-13-20 0-10 4-18 15-18z" fill="#23232d"/>${olho(31,45)}${olho(69,45)}`},
  sagui:{nome:'Sagui',fundo:'#c9e27a',svg:`
    <path d="M22 50C2 48 4 20 24 26zM78 50c20-2 18-30-2-24z" fill="#fff"/><path d="M22 50C2 48 4 20 24 26zM78 50c20-2 18-30-2-24z" fill="none" stroke="#c9c2b6" stroke-width="2.500"/>
    <circle cx="50" cy="52" r="34" fill="#5b4a42"/><path d="M50 26c6 0 9 5 9 10 10-3 18 4 17 15-1 16-12 28-26 28S25 67 24 51c-1-11 7-18 17-15 0-5 3-10 9-10z" fill="#e9c9ac"/>
    <ellipse cx="50" cy="60" rx="4.500" ry="3" fill="#5b4a42"/><path d="M40 67c5 5 15 5 20 0" stroke="#5b4a42" stroke-width="3" fill="none" stroke-linecap="round"/>${olho(38,49,6)}${olho(62,49,6)}`},
  coruja:{nome:'Coruja',fundo:'#9db4f0',svg:`
    <path d="M50 14c10 0 22-8 30-6 2 10 4 20 4 40 0 28-14 44-34 44S16 76 16 48c0-20 2-30 4-40 8-2 20 6 30 6z" fill="#8a6844"/><path d="M30 74c4 10 12 15 20 15s16-5 20-15c-8-7-32-7-40 0z" fill="#ead7b5"/>
    <circle cx="34" cy="43" r="17" fill="#f5e8cf"/><circle cx="66" cy="43" r="17" fill="#f5e8cf"/><circle cx="34" cy="43" r="10" fill="#ffc53d"/><circle cx="66" cy="43" r="10" fill="#ffc53d"/>${olho(34,43,6)}${olho(66,43,6)}<path d="M44 52h12l-6 12z" fill="#e8872b"/>`}
};
function bicho(id,t=56,fundo=true){const b=BICHOS[id]||BICHOS.quati;return `<svg width="${t}" height="${t}" viewBox="0 0 100 100" role="img" aria-label="${b.nome}" class="bicho">${fundo?`<circle cx="50" cy="50" r="50" fill="${b.fundo}"/><g transform="translate(9 11) scale(.82)">${b.svg}</g>`:b.svg}</svg>`;}

/* ---------- 3. LOGO ----------
   A cauda anelada do quati sai do "Q" e sobe como um gráfico. */
function logo(larg=300, cor='#fff'){
  const c='M74 108 C 112 146 214 142 268 126 C 312 113 324 88 326 58 C 328 34 344 20 362 26 C 374 31 374 45 364 50';
  return `<svg width="${larg}" viewBox="0 0 390 178" role="img" aria-label="${CONFIG.NOME}" class="logo">
  <path d="${c}" fill="none" stroke="#a4673a" stroke-width="18" stroke-linecap="round"/>
  <path d="${c}" fill="none" stroke="#f2dcc0" stroke-width="18" stroke-dasharray="11 23" stroke-dashoffset="-22"/>
  <circle cx="364" cy="50" r="9" fill="#4b2c1c"/>
  <g font-family="'Sour Gummy',Nunito,sans-serif" fill="${cor}"><text x="4" y="98" font-size="112" font-weight="800" letter-spacing="-2">Quati</text>
  <text x="150" y="173" font-size="35" font-weight="700" letter-spacing="1">na Bolsa</text></g></svg>`;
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
