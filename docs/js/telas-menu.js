/* =====================================================================
   TELAS-MENU.JS  —  base das telas, menu inicial, perfil, avatar,
   presente, missões e ajustes
   ===================================================================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={};                                   // T.nome = função que desenha a tela
const AC={};                                  // AC.nome = o que cada botão faz (data-a="nome")
const S={tela:'inicio',arg:null,pilha:[],modo:'dt',pausado:true,vel:1,pulando:false,travado:false};
const JOGO=['mercado','carteira','noticias','diario','empresa'];   // telas onde o tempo anda

function ir(tela,arg=null,volta=true){
  if(S.sair)S.sair();S.sair=null;if(volta&&S.tela!=tela)S.pilha.push([S.tela,S.arg]);
  S.tela=tela;S.arg=arg;fecharFolha();$('#app').classList.toggle('larga',tela=='empresa');$('#tela').innerHTML='';T[tela](arg);abas();const r=$('.rola');if(r)r.scrollTop=0;
}
function voltar(){if(Tut.on)return true;if($('#folha').classList.contains('on')){if(!S.travado)fecharFolha();return true;}
  if(S.tela=='empresa'&&Emp.fase!='livre'){Emp.cancelar();return true;}
  const p=S.pilha.pop();if(p){ir(p[0],p[1],false);return true;}if(S.tela!='inicio'){ir('inicio',null,false);return true;}return false;}
AC.voltar=()=>voltar();AC.ir=d=>ir(d.t,d.arg??null);AC.inicio=()=>{S.pilha=[];ir('inicio',null,false);};
const topo=(t,extra='')=>`<header class="topo"><button class="redondo" data-a="voltar" aria-label="Voltar">${ic('voltar')}</button><h1>${t}</h1>${extra}</header>`;
function abas(){const l=[['mercado','Mercado'],['carteira','Carteira'],['noticias','Notícias'],['diario','Diário']];
  $('#abas').innerHTML=JOGO.includes(S.tela)&&S.tela!='empresa'?l.map(([t,n])=>`<button data-a="aba" data-t="${t}" class="${S.tela==t?'on':''}">${n}</button>`).join(''):'';}
AC.aba=d=>{if(d.t!=S.tela){ir(d.t,null,false);}};

/* ---------- folha (janela que sobe) e avisos ---------- */
function folha(html,{travada=false,ao=null}={}){S.travado=travada;S.aoFechar=ao;const f=$('#folha');f.innerHTML=`<div class="fl" role="dialog">${html}</div>`;f.classList.add('on');}
function fecharFolha(){const f=$('#folha');if(!f.classList.contains('on'))return;f.classList.remove('on');f.innerHTML='';S.travado=false;const a=S.aoFechar;S.aoFechar=null;if(a)a();proximaFesta();}
AC.fecharFolha=()=>fecharFolha();
function toast(t,{b='',i='info',ms=3400,a=null,d={}}={}){if(Tut.on)return;const e=document.createElement('button');e.className='toast';e.innerHTML=`${i.startsWith('<')?i:ic(i,24)}<span>${b?`<b>${b}</b>`:''}${t}</span>`;e.onclick=()=>{e.remove();if(a)AC[a](d);};const c=$('#toasts');c.append(e);while(c.children.length>2)c.firstChild.remove();setTimeout(()=>e.remove(),ms);}
/* festas entram na fila pra não aparecerem todas de uma vez */
const festas=[];function festa(html){festas.push(html);if(!$('#folha').classList.contains('on')&&!S.pulando)proximaFesta();}
function proximaFesta(){if(festas.length&&!Tut.on&&!$('#folha').classList.contains('on')&&!(S.tela=='empresa'&&Emp.fase!='livre'))folha(festas.shift());}

/* ---------- MENU INICIAL ---------- */
/* A linha de cima da serra é o desenho do dinheiro do jogador. */
function cena(){let c=E?E.curva.slice(-26).map(x=>x[1]):[];if(c.length>=4)c.push(pat());else c=[3,3.5,3.2,4.3,3.9,5.1,4.7,6.4,5.9,7.6,8.7];const s=serra(c);
  return `<div class="cena"><div class="linguas" translate="no">${['pt','en','es'].map(l=>`<button data-a="idioma" data-l="${l}" class="${IDIOMA==l?'on':''}" aria-label="${{pt:'Português',en:'English',es:'Español'}[l]}">${l.toUpperCase()}</button>`).join('')}</div><div class="nome" translate="no">${CONFIG.NOME.replace(' ','<br>')}</div><svg class="serra" viewBox="0 0 480 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s.svg}${E?`<path d="M${s.x} ${s.y}v-14" stroke="var(--ink)" stroke-width="4"/><g transform="translate(${s.x-24} ${s.y-60})"><rect x="-3" y="-3" width="54" height="54" fill="var(--ink)"/>${avatar(E.perfil.avatar,48)}</g>`:''}</svg></div>`;}
AC.idioma=d=>{if(d.l==IDIOMA)return;salvar();try{localStorage.setItem('pregao-idioma',d.l);}catch(e){}location.reload();};
function meuLugar(k='pat'){const v=k=='pat'?pat():E.disc;return robos().filter(r=>r[k]>v).length+1;}
T.inicio=()=>{
  const g=Online.podeGoogle()&&!Online.user;
  if(!E){$('#tela').innerHTML=cena()+`<div class="menu"><p class="licao">Aprenda a operar na bolsa na prática, com empresas fictícias e dinheiro virtual.</p><button class="bt jogar" data-a="ir" data-t="criar">Começar</button>${g?'<button class="bt calmo" data-a="google">Entrar com Google</button>':''}<button class="txtbt" data-a="trazer">Já tenho um jogo salvo</button></div>`;return;}
  const n=nivel(),pr=temPresente(),r=rentab(),item=(t,nome,v)=>`<button data-a="ir" data-t="${t}"><b class="g">${nome}</b><span>${v}</span></button>`,mi=E.missoes.l.filter(m=>m.ok).length;
  $('#tela').innerHTML=cena()+`<div class="menu">
   <button class="lin entre" data-a="ir" data-t="perfil" aria-label="Ver meu perfil"><span><span class="lin" style="gap:6px"><b class="g" style="font-size:1.15rem" translate="no">${esc(E.perfil.nome)}</b>${insignia(E.perfil.insig,20)}</span><span class="mut">Nível ${n.n}, ${n.titulo}</span></span><span class="dir"><b class="g" style="font-size:1.25rem">${R$(pat())}</b><br><b class="${r>=0?'up':'dn'}">${pct(r)}</b></span></button>
   ${E.castigo?'<button class="bt cai" data-a="verCastigo">Estudar pra voltar a operar</button>':''}
   <div class="${pr?'dois':''}" style="${pr?'grid-template-columns:1.25fr 1fr':''}"><button class="bt jogar" data-a="jogar">Jogar</button>${pr?`<button class="bt jogar" style="background:var(--marca);color:#3a0b22;font-size:1rem" data-a="presente">Pegar ${R$(valorPresente())} de hoje</button>`:''}</div>
   <div class="indice">${item('escola','Escola',`${aulasFeitas()} de 40 aulas`)}${item('ranking','Ranking',`${meuLugar()}º lugar`)}${item('missoes','Missões',`${mi} de 3 feitas`)}${item('treino','Treino',`${est('treinoAcertos')} acertos`)}${item('conquistas','Conquistas',`${Object.keys(E.medalhas).length} de ${MEDALHAS.length}`)}${item('ferramentas','Ferramentas','Dicionário e contas')}</div>
   <div class="lin entre" style="border-top:1px solid var(--traco)"><button class="txtbt" data-a="ir" data-t="ajustes">Ajustes</button><button class="txtbt" data-a="ajuda">Como jogar</button></div></div>`;
};
AC.presente=()=>{const seq=proxSeq(),v=pegarPresente();if(!v)return;Som.tocar('moeda');Som.vibrar(40);const k=(seq-1)%7;
  folha(`<h1>Mais ${R$(v)} pra investir</h1><div class="dias7">${Array.from({length:7},(_,i)=>`<div class="${i<=k?'on':''}">Dia ${i+1}<br>${i==6?CONFIG.LOGIN_7_DIAS:CONFIG.LOGIN_DIARIO}</div>`).join('')}</div><p class="mut">${seq%7==0?'Semana completa. Amanhã a contagem recomeça.':'Volte amanhã pra continuar a sequência. No 7º dia o presente dobra.'}</p><button class="bt" data-a="guardarPresente" data-v="${v/2}">Guardar metade na Reserva</button><button class="bt calmo" data-a="fecharFolha">Deixar tudo livre</button><p class="peq mut">A Reserva rende um pouco todo dia e não corre o risco das ações.</p>`,{ao:()=>S.tela=='inicio'&&T.inicio()});};
AC.guardarPresente=d=>{const v=guardar(+d.v);fecharFolha();if(v)toast(`${R$(v)} na Reserva.`,{i:'cofre'});};
AC.jogar=()=>{const l=(m,t,d)=>`<button class="op" data-a="modo" data-m="${m}"><h2>${t}</h2><span style="font-weight:500">${d}</span></button>`;
  folha(`<h1>Como você quer jogar?</h1>${l('dt','Day trade','Abre e encerra no mesmo dia. Movimentos rápidos e decisões em minutos.')}${l('sw','Swing trade','Segura por dias, semanas ou meses. O tempo passa mais rápido.')}<p class="peq mut">É o mesmo dinheiro e as mesmas empresas. Dá pra trocar quando quiser.</p>`);};
AC.modo=d=>{S.modo=d.m;S.vel=d.m=='dt'?E.aj.velDt:E.aj.velSw;S.pausado=false;if(E.fechado)proximoDia();S.pilha=[['inicio',null]];ir('mercado',null,false);};
AC.ajuda=()=>folha(`<h1>Como jogar</h1><div class="pilha"><p>Compre se acha que vai subir. Venda se acha que vai cair.</p><p>Coloque sempre o stop e o alvo: eles encerram a operação por você.</p><p>Operações pequenas e com stop aumentam sua disciplina. Quanto maior a disciplina, mais XP você ganha em tudo.</p><p>Apostar tudo de uma vez derruba a disciplina, e subir de nível fica bem mais lento.</p><p>Todo dia tem presente em dinheiro. Cuide bem dele.</p></div><button class="bt" data-a="refazTut">Fazer o tutorial de 1 minuto</button><button class="bt calmo" data-a="fecharFolha">Fechar</button><p class="peq mut">${CONFIG.NOME} ${CONFIG.VERSAO}. Empresas fictícias e dinheiro virtual. Não é recomendação de investimento.</p>`);
AC.refazTut=()=>{fecharFolha();if(E.castigo)return AC.verCastigo();Tut.comecar();};

/* ---------- CRIAR PERFIL: duas telas e pronto ---------- */
let novo=null;
T.criar=()=>{if(E)return ir('inicio',null,false);novo=novo||{etapa:1,nome:'',genero:'n',tipo:'auto',ops:[]};if(!novo.ops.length)sorteiaOps();criar();};
function sorteiaOps(){novo.ops=Array.from({length:8},()=>avSorteia(novo.genero));novo.avatar=novo.ops[0];}
function criar(){const g=[['m','Homem'],['f','Mulher'],['n','Prefiro não dizer']];
  if(novo.etapa==1)$('#tela').innerHTML=topo('Criar perfil')+`<div class="rola pilha qd" style="align-content:start;gap:16px"><label><h3 style="padding-bottom:7px">Apelido</h3><input id="nome" maxlength="16" placeholder="Como vai aparecer no ranking" autocomplete="off" translate="no" value="${esc(novo.nome)}"></label>
    <div><h3 style="padding-bottom:7px">Você é</h3><div class="lin" style="gap:7px;flex-wrap:wrap">${g.map(([k,n])=>`<button class="chip ${novo.genero==k?'on':''}" data-a="cGen" data-k="${k}">${n}</button>`).join('')}</div></div>
    <div><h3 style="padding-bottom:9px">Avatar</h3><div class="avs">${novo.ops.map(o=>`<button class="${o==novo.avatar?'on':''}" data-a="cAv" data-k="${o}">${avatar(o,90)}</button>`).join('')}</div><div class="lin entre"><button class="txtbt" data-a="cSort">Ver outros</button><button class="txtbt" data-a="ir" data-t="avatar" data-arg="novo">Montar o meu</button></div></div>
    <button class="bt" data-a="cNext">Continuar</button></div>`;
  else $('#tela').innerHTML=topo('Seu estilo')+`<div class="rola pilha" style="align-content:start;gap:10px"><p>Que tipo de investidor você acha que é? Dá pra mudar depois.</p>${['cauteloso','equilibrado','curioso','arrojado','auto'].map(k=>`<button class="op ${novo.tipo==k?'sel':''}" data-a="cTipo" data-k="${k}"><b>${k=='auto'?'Descobrir depois':PERFIS[k].nome}</b><br><span class="mut" style="font-weight:500">${k=='auto'?'O jogo define pelo seu jeito de operar.':PERFIS[k].frase}</span></button>`).join('')}<button class="bt" style="margin-top:6px" data-a="cFim">Fazer minha primeira compra</button></div>`;
  const n=$('#nome');if(n){n.oninput=()=>{novo.nome=n.value;};n.onkeydown=x=>{if(x.key=='Enter')AC.cNext();};}}
const refaz=f=>{const y=$('.rola')?.scrollTop||0;f();const r=$('.rola');if(r)r.scrollTop=y;};
AC.cGen=d=>{novo.genero=d.k;sorteiaOps();refaz(criar);};AC.cAv=d=>{novo.avatar=d.k;refaz(criar);};AC.cSort=()=>{sorteiaOps();refaz(criar);};AC.cTipo=d=>{novo.tipo=d.k;refaz(criar);};
AC.cNext=()=>{const n=novo.nome.trim().replace(/\s+/g,' ');if(n.length<2){$('#nome').focus();return toast('Escreva um apelido com pelo menos 2 letras.');}novo.nome=n;novo.etapa=2;criar();};
AC.cFim=()=>{criarPerfil(novo);novo=null;pegarPresente();sortearMissoes();S.pilha=[];Tut.comecar();};

/* ---------- MONTAR AVATAR ---------- */
let Ma=null;const PARTES=[['rosto','Expressão',6],['pele','Pele',8],['corte','Cabelo',22],['corCab','Cor do cabelo',11],['barba','Barba',5],['oculos','Óculos',5],['extra','Acessório',7],['roupa','Roupa',8],['corRoupa','Cor da roupa',10],['fundo','Fundo',8]], ORDEM=['pele','corte','corCab','roupa','corRoupa','barba','oculos','extra','fundo','rosto'];
T.avatar=q=>{Ma={q,c:q=='novo'&&novo?novo.avatar:E.perfil.avatar,aba:Ma?.aba||'corte'};pintaMa();};
function pintaMa(){const i=ORDEM.indexOf(Ma.aba),p=PARTES.find(x=>x[0]==Ma.aba),v=parseInt(Ma.c[i+1],36),com=k=>Ma.c.slice(0,i+1)+k.toString(36)+Ma.c.slice(i+2),cor=AV[Ma.aba]&&Ma.aba!='corte';
  const f=$('#mfila')?.scrollLeft||0,y=$('.rola')?.scrollTop||0;
  $('#tela').innerHTML=topo('Montar avatar',`<button class="txtbt" data-a="maSort">Sortear</button>`)+`<div style="display:grid;place-items:center;background:var(--campo);padding:6px 0 18px">${avatar(Ma.c,170)}</div><div class="fila" id="mfila" style="border-bottom:1px solid var(--line);padding:6px 12px 0">${PARTES.map(x=>`<button class="chip ${x[0]==Ma.aba?'on':''}" data-a="maAba" data-k="${x[0]}">${x[1]}</button>`).join('')}</div>
  <div class="rola">${cor?`<div class="cores">${AV[Ma.aba].map((c,k)=>`<button class="${k==v?'on':''}" style="background:${c}" data-a="maSet" data-c="${com(k)}" aria-label="Cor ${k+1}"></button>`).join('')}</div>`:`<div class="avs">${Array.from({length:p[2]},(_,k)=>`<button class="${k==v?'on':''}" data-a="maSet" data-c="${com(k)}" aria-label="${AV.nomes[Ma.aba][k]}">${avatar(com(k),90)}</button>`).join('')}</div>`}</div><div class="painel"><button class="bt" data-a="maOk">Usar este avatar</button></div>`;
  $('#mfila').scrollLeft=f;$('.rola').scrollTop=y;}
AC.maAba=d=>{Ma.aba=d.k;pintaMa();$('.rola').scrollTop=0;};AC.maSet=d=>{Ma.c=d.c;pintaMa();};AC.maSort=()=>{Ma.c=avSorteia(E?E.perfil.genero:novo.genero);pintaMa();};
AC.maOk=()=>{if(Ma.q=='novo'&&novo){novo.avatar=Ma.c;if(!novo.ops.includes(Ma.c))novo.ops[0]=Ma.c;}else{E.perfil.avatar=Ma.c;salvar();}voltar();};

/* ---------- PERFIL ---------- */
const nomeDisc=d=>d>=85?'Exemplar':d>=65?'Cuidadosa':d>=40?'Regular':d>=20?'Arriscada':'Descuidada';
const linha2=(a,b)=>`<div class="lin entre" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="mut">${a}</span><b class="dir">${b}</b></div>`;
T.perfil=()=>{const n=nivel(),p=PERFIS[E.perfil.tipo],o=est('ops'),g=Online.podeGoogle();
  $('#tela').innerHTML=topo('Meu perfil')+`<div style="background:var(--campo);padding:4px 20px 18px" class="lin"><button data-a="ir" data-t="avatar" data-arg="perfil" aria-label="Trocar avatar">${avatar(E.perfil.avatar,104)}</button><div class="cresce"><div class="lin" style="gap:7px"><h1 translate="no">${esc(E.perfil.nome)}</h1>${insignia(E.perfil.insig,24)}</div><p>${p.nome}</p><button class="txtbt" style="min-height:34px" data-a="ir" data-t="avatar" data-arg="perfil">Trocar avatar</button></div></div><div class="rola">
  <div class="lin entre"><h2>Disciplina ${Math.round(E.disc)}</h2><b>${nomeDisc(E.disc)}</b></div><div class="barra" style="height:14px;margin:8px 0"><i style="width:${E.disc}%;background:var(--${E.disc>=40?'up':'dn'})"></i></div><p>Hoje todo XP vale <b>${multXP().toFixed(1).replace('.',VG)} vezes</b>.</p><button class="txtbt" data-a="verDisc">O que aumenta e o que diminui</button>
  <div class="sp"></div><div class="lin entre"><h2>Nível ${n.n}, ${n.titulo}</h2><span class="mut">${n.xp} de ${n.falta} XP</span></div><div class="barra" style="margin-top:8px"><i style="width:${n.xp/n.falta*100}%"></i></div>
  <div style="padding:12px 0">${linha2('Patrimônio',R$(pat()))}${linha2('Recebeu de presentes e prêmios',R$(E.depositos))}${linha2('Rendimento',`<span class="${rentab()>=0?'up':'dn'}">${pct(rentab())}</span>`)}${linha2('Operações encerradas',o)}${linha2('Acertos',o?Math.round(est('ganhos')/o*100)+'%':'nenhuma ainda')}${linha2('Melhor sequência',est('melhorSeq'))}${linha2('Dividendos recebidos',R$(est('divTotal')))}${linha2('Dias seguidos entrando',E.login.seq)}</div>
  <h2>Estilo</h2><p style="padding:6px 0">${p.desc}</p><button class="txtbt" data-a="mudaEstilo">Mudar estilo</button>
  ${g?`<div class="sp"></div><h2>Conta Google</h2>${Online.user?`<p style="padding:6px 0">Seu jogo está guardado na conta <b translate="no">${esc(Online.user.email||'')}</b>.</p><button class="txtbt" data-a="googleSair">Sair da conta</button>`:'<p style="padding:6px 0">Guarde seu jogo e continue em outro aparelho.</p><button class="bt calmo" data-a="google">Entrar com Google</button>'}`:''}</div>`;};
AC.verDisc=()=>{const l=(t,d)=>`<div class="lin entre" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>${t}</span><b class="${d>0?'up':'dn'}">${d>0?'+':'−'}${Math.abs(d)}</b></div>`;
  folha(`<h1>Disciplina</h1><p>Vai de 0 a 100 e multiplica todo o XP: de 0${VG}4 até 1${VG}6 vezes.</p><div>${l('Operação com até 15% do dinheiro',DISC.pequena)}${l('Encerrar uma operação que tinha stop',DISC.stop)}${l('Terminar o dia com 20% guardado ou livre',DISC.reserva)}${l('Aula nova na Escola',DISC.aula)}${l('Semana inteira dentro dos limites',DISC.semana)}${l('Encerrar uma operação sem stop',DISC.semStop)}${l('Tirar o stop no meio da operação',DISC.tirouStop)}${l('Passar de 10 day trades no dia',DISC.demais)}${l('Entrar de novo logo depois de perder',DISC.vinganca)}${l(`Passar de ${limiteFreio()||55}% do dinheiro numa empresa`,DISC.exagero)}${l('Colocar mais de 90% numa empresa',DISC.tudo)}</div><p class="mut peq">O tamanho também conta no XP de cada operação: até 15% do dinheiro vale 1${VG}6 vezes. Acima de 90%, só 0${VG}1.</p><button class="bt" data-a="fecharFolha">Entendi</button>`);};
AC.mudaEstilo=()=>folha(`<h1>Seu estilo</h1>${Object.keys(PERFIS).map(k=>`<button class="op ${E.perfil.tipo==k?'sel':''}" data-a="estiloOk" data-k="${k}"><b>${k=='auto'?'Descobrir jogando':PERFIS[k].nome}</b><br><span class="mut" style="font-weight:500">${PERFIS[k].frase}</span></button>`).join('')}`);
AC.estiloOk=d=>{E.perfil.tipo=d.k;salvar();fecharFolha();T.perfil();};
/* conta Google: entra, compara o jogo daqui com o da conta e pergunta qual fica */
AC.google=async()=>{try{await Online.entrarGoogle();const n=await Online.lerSalvo();if(n&&n.dados&&(!E||n.xp!=E.xp)){if(!E){abrirSalvo(n.dados);depoisDeAbrir();return toast('Jogo carregado.',{i:'certo'});}
    S.nuvem=n.dados;return folha(`<h1>Qual jogo você quer usar?</h1><p>Já existe um jogo guardado nessa conta.</p><button class="bt" data-a="nuvemUsa">O da conta, com ${n.xp} XP</button><button class="bt calmo" data-a="nuvemTroca">O deste aparelho, com ${E.xp} XP</button>`,{travada:true});}
    if(E)await Online.mandarSalvo();toast('Conta conectada.',{i:'certo'});T[S.tela](S.arg);}catch(e){if(!/popup-closed|cancelled/.test(e?.code||''))toast('Não consegui entrar com o Google agora. Tente de novo mais tarde.');}};
AC.nuvemUsa=()=>{abrirSalvo(S.nuvem);salvar();depoisDeAbrir();};AC.nuvemTroca=()=>{fecharFolha();Online.mandarSalvo(true).catch(()=>{});T[S.tela](S.arg);};
AC.googleSair=async()=>{try{await Online.mandarSalvo();await Online.sairGoogle();}catch(e){}T.perfil();};
function depoisDeAbrir(){tema();sortearMissoes();S.pilha=[];ir('inicio',null,false);}

/* ---------- MISSÕES ---------- */
T.missoes=()=>{sortearMissoes();$('#tela').innerHTML=topo('Missões de hoje')+`<div class="rola">${E.missoes.l.map(x=>{const m=MISSOES.find(k=>k.id==x.id),f=x.ok?m.n:Math.min(m.n,est(m.k)-x.base);return`<div style="padding:14px 0;border-bottom:1px solid var(--line)"><div class="lin entre"><h3>${m.txt}</h3><b class="g">${R$(m.r)}</b></div><div class="barra" style="margin:9px 0 6px"><i style="width:${f/m.n*100}%;${x.ok?'background:var(--up)':''}"></i></div><div class="lin entre mut"><span>${x.ok?'Feita':`${f} de ${m.n}`}</span><span>${m.xp} XP</span></div></div>`;}).join('')}<p class="mut" style="padding-top:14px">Três missões novas por dia. O prêmio cai sozinho na sua conta.</p></div>`;};

/* ---------- AJUSTES ---------- */
const CORRETORAS={digital:['Corretora digital','Corretagem zero. É o padrão.',{corretagem:0}],tradicional:['Corretora tradicional','Cobra R$ 4,90 por ordem.',{corretagem:4.9}],minha:['Minhas taxas','Você escolhe cada valor.',{}]};
const vn=x=>String(x).replace('.',VG);
T.ajustes=()=>{const a=E?E.aj:null;if(!a)return ir('inicio',null,false);
  const num=(k,t,d)=>`<label class="aj"><span class="cresce">${t}<br><span class="peq mut">${d}</span></span><input inputmode="decimal" data-aj="${k}" value="${vn(a[k])}"></label>`;
  const chv=(k,t,d='')=>`<div class="aj"><span class="cresce">${t}${d?`<br><span class="peq mut">${d}</span>`:''}</span><button class="chave ${a[k]?'on':''}" role="switch" aria-checked="${!!a[k]}" aria-label="${t}" data-a="ajChave" data-k="${k}"></button></div>`;
  const esco=(k,t,l,d='')=>`<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div>${t}</div>${d?`<div class="peq mut">${d}</div>`:''}<div class="fila" style="padding:8px 0 0">${l.map(([v,n])=>`<button class="chip ${a[k]===v?'on':''}" data-a="ajEsc" data-k="${k}" data-v='${JSON.stringify(v)}'>${n}</button>`).join('')}</div></div>`;
  const pf=PERFIS[E.perfil.tipo],vl=VELS.map(v=>[v,v+'x']);
  $('#tela').innerHTML=topo('Ajustes')+`<div class="rola"><h2>Idioma</h2><div class="fila" style="padding:8px 0 0" translate="no">${[['pt','Português'],['en','English'],['es','Español']].map(([k,n])=>`<button class="chip ${IDIOMA==k?'on':''}" data-a="idioma" data-l="${k}">${n}</button>`).join('')}</div>
  <div class="sp"></div><h2>Corretora e taxas</h2><div class="pilha" style="padding:10px 0;gap:8px">${Object.entries(CORRETORAS).map(([k,c])=>`<button class="op ${a.corretora==k?'sel':''}" data-a="ajCorr" data-k="${k}"><b>${c[0]}</b><br><span class="peq mut">${c[1]}</span></button>`).join('')}</div>
  ${a.corretora=='minha'?num('corretagem','Corretagem','Reais por ordem')+num('bolsaNormal','Tarifa da bolsa, operação comum','% do valor')+num('bolsaDia','Tarifa da bolsa, mesmo dia','% do valor')+num('irNormal','Imposto, operação comum','% do lucro')+num('irDia','Imposto, mesmo dia','% do lucro')+num('irFundoImob','Imposto, fundo imobiliário','% do lucro')+num('isencaoMes','Vendas isentas por mês','Reais, só ações')+'<button class="txtbt" data-a="ajPadrao">Voltar pras taxas padrão</button>':`<p class="peq mut">Bolsa: ${vn(a.bolsaNormal)}% por ordem (${vn(a.bolsaDia)}% no mesmo dia). Imposto: ${a.irNormal}% sobre o lucro, ou ${a.irDia}% no mesmo dia. Ações com até ${R$(a.isencaoMes)} em vendas no mês são isentas.</p>`}
  <div class="sp"></div><h2>Segurança</h2>${esco('freio','Avisar quando uma operação passar de',[[null,`Do meu estilo (${pf.freio}%)`],[30,'30%'],[50,'50%'],[70,'70%'],[0,'Desligado']],'Parte do seu dinheiro numa empresa só.')}${esco('stop','Stop sugerido',[[null,`Do meu estilo (${vn(pf.stop)}%)`],[1,'1%'],[2,'2%'],[5,'5%'],[8,'8%']])}${esco('alvo','Alvo sugerido',[[null,`Do meu estilo (${pf.alvo}%)`],[2,'2%'],[4,'4%'],[10,'10%'],[20,'20%']])}${chv('pedirProtecao','Pedir stop e alvo depois de comprar')}${chv('pausarEvento','Parar o tempo quando algo acontecer','Quando um stop, alvo ou ordem dispara')}
  <div class="sp"></div><h2>Velocidade inicial</h2>${esco('velDt','Day trade',vl)}${esco('velSw','Swing trade',vl)}
  <div class="sp"></div><h2>Aparência e som</h2>${esco('tema','Tema',[['dia','Claro'],['noite','Escuro']])}${esco('cores','Cores do sobe e desce',[['verde','Verde e vermelho'],['azul','Azul e laranja']],'Azul e laranja ajuda quem confunde verde com vermelho.')}${esco('letra','Tamanho da letra',[[.92,'Menor'],[1,'Normal'],[1.12,'Maior'],[1.22,'Bem maior']])}${chv('som','Sons')}${chv('vibrar','Vibração')}
  <div class="sp"></div><h2>Ranking e jogo salvo</h2>${chv('online','Aparecer no ranking online',Online.ligado()?'Envia só apelido, avatar, insígnia, nível, patrimônio, rendimento e disciplina.':'O ranking online ainda não foi ligado nesta versão.')}
  <div class="dois" style="padding:14px 0"><button class="bt calmo baixo" data-a="copiaSalvo">Copiar meu jogo</button><button class="bt calmo baixo" data-a="trazer">Trazer um jogo</button></div><button class="txtbt dn" data-a="apagar">Apagar tudo e recomeçar</button><p class="peq mut" style="padding-top:12px" translate="no">${CONFIG.NOME} ${CONFIG.VERSAO}</p></div>`;
  $$('[data-aj]').forEach(i=>i.onchange=()=>{const v=lerNum(i.value),mx={corretagem:100,isencaoMes:1e9}[i.dataset.aj]||60;if(!(v>=0&&v<=mx)){toast(`Use um número entre 0 e ${mx}.`);i.value=vn(E.aj[i.dataset.aj]);return;}E.aj[i.dataset.aj]=v;salvar();toast('Taxa salva.',{i:'certo',ms:1500});});};
/* entende 1.234,56 e 1234.56 */
const lerNum=s=>{s=String(s).trim();return parseFloat(s.includes(',')?s.replace(/\./g,'').replace(',','.'):s);};
const refazAjustes=()=>refaz(T.ajustes);
AC.ajChave=d=>{E.aj[d.k]=!E.aj[d.k];salvar();refazAjustes();};AC.ajEsc=d=>{E.aj[d.k]=JSON.parse(d.v);salvar();tema();refazAjustes();};
AC.ajCorr=d=>{E.aj.corretora=d.k;if(d.k!='minha')Object.assign(E.aj,CONFIG.TAXAS,CORRETORAS[d.k][2]);salvar();refazAjustes();};AC.ajPadrao=()=>{Object.assign(E.aj,CONFIG.TAXAS);salvar();refazAjustes();};
function tema(){const r=document.documentElement;r.dataset.tema=E?E.aj.tema:'dia';r.dataset.cores=E?E.aj.cores:'verde';r.style.setProperty('--letra',E?E.aj.letra:1);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=E&&E.aj.tema=='noite'?'#2b0819':'#b9e3cf';}
AC.copiaSalvo=()=>{const t=JSON.stringify(E);folha(`<h1>Copiar meu jogo</h1><p>Guarde este texto num lugar seguro. Com ele você recupera o jogo em outro aparelho.</p><textarea rows="5" readonly id="salvo" translate="no">${esc(t)}</textarea><button class="bt" data-a="copiar">Copiar texto</button>`);};
AC.copiar=async()=>{const t=$('#salvo');try{await navigator.clipboard.writeText(t.value);}catch(e){t.select();document.execCommand('copy');}toast('Copiado.',{i:'certo'});};
AC.trazer=()=>folha(`<h1>Trazer um jogo salvo</h1><p>${E?'O jogo atual será substituído. Cole aqui o texto que você copiou em Ajustes.':'Cole aqui o texto que você copiou em Ajustes.'}</p><textarea rows="5" id="salvo"></textarea><button class="bt" data-a="trazerOk">Carregar</button><button class="bt calmo" data-a="fecharFolha">Cancelar</button>`);
AC.trazerOk=()=>{if(abrirSalvo($('#salvo').value.trim())){salvar();depoisDeAbrir();toast('Jogo carregado.',{i:'certo'});}else toast('Esse texto não é um jogo salvo válido. Copie de novo, inteiro.');};
AC.apagar=()=>folha(`<h1>Apagar tudo?</h1><p>Você perde perfil, dinheiro, nível, medalhas e certificados. Não dá pra desfazer.</p><button class="bt cai" data-a="apagarOk">Apagar tudo</button><button class="bt" data-a="fecharFolha">Manter meu jogo</button>`);
AC.apagarOk=()=>{podeSalvar=false;try{localStorage.removeItem(CHAVE);localStorage.removeItem(CHAVE_ANTIGA);}catch(e){}E=null;podeSalvar=true;tema();S.pilha=[];ir('inicio',null,false);};
