/* =====================================================================
   TELAS-MENU.JS  —  base das telas, menu inicial, perfil, presente,
   missões e ajustes
   ===================================================================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={};                                   // T.nome = função que desenha a tela
const AC={};                                  // AC.nome = o que cada botão faz (data-a="nome")
const S={tela:'inicio',arg:null,pilha:[],modo:'dt',pausado:true,vel:1,pulando:false,travado:false};
const JOGO=['mercado','carteira','noticias','diario','empresa'];   // telas onde o tempo anda

function ir(tela,arg=null,volta=true){
  if(S.sair)S.sair();S.sair=null;if(volta&&S.tela!=tela)S.pilha.push([S.tela,S.arg]);
  S.tela=tela;S.arg=arg;fecharFolha();$('#app').classList.toggle('cheia',tela=='inicio');$('#tela').innerHTML='';T[tela](arg);abas();const r=$('.rola');if(r)r.scrollTop=0;
}
function voltar(){if($('#guia').classList.contains('on'))return true;if($('#folha').classList.contains('on')){if(!S.travado)fecharFolha();return true;}
  if(S.tela=='empresa'&&Emp.fase!='livre'){Emp.cancelar();return true;}
  const p=S.pilha.pop();if(p){ir(p[0],p[1],false);return true;}if(S.tela!='inicio'){ir('inicio',null,false);return true;}return false;}
AC.voltar=()=>voltar();AC.ir=d=>ir(d.t,d.arg??null);AC.inicio=()=>{S.pilha=[];ir('inicio',null,false);};
const topo=(t,extra='')=>`<header class="topo"><button class="redondo" data-a="voltar" aria-label="Voltar">${ic('voltar')}</button><h1>${t}</h1>${extra}</header>`;
function abas(){const l=[['mercado','Mercado','mercado'],['carteira','Carteira','carteira'],['noticias','Notícias','noticia'],['diario','Diário','diario']];
  $('#abas').innerHTML=JOGO.includes(S.tela)&&S.tela!='empresa'?l.map(([t,n,i])=>`<button data-a="aba" data-t="${t}" class="${S.tela==t?'on':''}">${ic(i,24)}${n}</button>`).join(''):'';}
AC.aba=d=>{if(d.t!=S.tela){ir(d.t,null,false);}};

/* ---------- folha (janela que sobe) e avisos ---------- */
function folha(html,{travada=false,ao=null}={}){S.travado=travada;S.aoFechar=ao;const f=$('#folha');f.innerHTML=`<div class="fl" role="dialog">${html}</div>`;f.classList.add('on');}
function fecharFolha(){const f=$('#folha');if(!f.classList.contains('on'))return;f.classList.remove('on');f.innerHTML='';S.travado=false;const a=S.aoFechar;S.aoFechar=null;if(a)a();proximaFesta();}
AC.fecharFolha=()=>fecharFolha();
function toast(t,{b='',i='info',ms=3400,a=null,d={}}={}){const e=document.createElement('button');e.className='toast';e.innerHTML=`${i.startsWith('<')?i:ic(i,24)}<span>${b?`<b>${b}</b>`:''}${t}</span>`;e.onclick=()=>{e.remove();if(a)AC[a](d);};const c=$('#toasts');c.append(e);while(c.children.length>2)c.firstChild.remove();setTimeout(()=>e.remove(),ms);}
/* festas entram na fila pra não aparecerem todas de uma vez */
const festas=[];function festa(html){festas.push(html);if(!$('#folha').classList.contains('on')&&!S.pulando)proximaFesta();}
function proximaFesta(){if(festas.length&&!$('#folha').classList.contains('on')&&!$('#guia').classList.contains('on')&&!(S.tela=='empresa'&&Emp.fase!='livre'))folha(festas.shift());}

/* ---------- guia: aponta pra uma parte da tela e explica ---------- */
function guiar(ch,passos){E.guias=E.guias||{};if(E.guias[ch])return;E.guias[ch]=1;let i=0;const g=$('#guia');const mostra=()=>{const p=passos[i],el=p&&$(p[0]);if(!p){g.classList.remove('on');g.innerHTML='';salvar();proximaFesta();return;}if(!el){i++;return mostra();}
    const A=$('#app').getBoundingClientRect(),r=el.getBoundingClientRect(),y=r.top-A.top,baixo=y+r.height/2<A.height*.5,alt=Math.min(r.height,A.height*.42);
    g.innerHTML=`<div class="foco" style="left:${r.left-A.left-5}px;top:${y-5}px;width:${r.width+10}px;height:${alt+10}px"></div><div class="fala" style="${baixo?`top:${y+alt+20}px`:`bottom:${A.height-y+20}px`}"><div><h3>${p[1]}</h3><p>${p[2]}</p></div><button class="bt baixo" id="gprox">${i==passos.length-1?'Entendi':'Próximo'}</button></div>`;g.classList.add('on');{const f=$('.fala');f.style.top=Math.max(12,Math.min(A.height-f.offsetHeight-12,f.offsetTop))+'px';f.style.bottom='auto';}$('#gprox').onclick=()=>{Som.tocar('toque');i++;mostra();};};setTimeout(mostra,350);}

/* ---------- MENU INICIAL ---------- */
/* A montanha da frente é o desenho do dinheiro do jogador. */
function cena(){
  const dia=E&&E.aj.tema=='dia',L=400,A=330;let c=E?E.curva.slice(-26).map(x=>x[1]):[];const real=c.length>=4;if(real)c.push(pat());else c=[3,4,3.6,5,4.7,6.2,5.8,7.4,8.6];
  const mn=Math.min(...c),mx=Math.max(...c),fx=mx-mn||1,fim=300,pt=c.map((v,i)=>[i/(c.length-1)*fim,A-52-(v-mn)/fx*82]);const u=pt[pt.length-1];
  const cr=dia?{a:'#58b4e0',b:'#bfe6f2',s:'#ffd45e',m1:'#8cc6d8',m2:'#5a9fba',m3:'#24708f',f:'#17566f'}:{a:'#101b36',b:'#3c5f95',s:'#ffe7a8',m1:'#365588',m2:'#264472',m3:'#1c3560',f:'#16243f'};
  const est=dia?'':Array.from({length:26},(_,i)=>{const r=rng(9,i);return`<circle cx="${r()*400}" cy="${r()*170}" r="${.6+r()*1.1}" fill="#fff" opacity="${.35+r()*.5}"/>`;}).join('');
  return `<svg class="ceu" viewBox="0 0 ${L} ${A}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cr.a}"/><stop offset="1" stop-color="${cr.b}"/></linearGradient></defs><rect width="${L}" height="${A}" fill="url(#ceu)"/>${est}
  <circle cx="56" cy="176" r="24" fill="${cr.s}"/>${dia?'':`<circle cx="66" cy="169" r="21" fill="#24406f"/>`}
  <path d="M0 230l50-42 34 22 62-62 50 48 38-24 60 50 52-36 54 40v110H0z" fill="${cr.m1}"/><path d="M0 268l42-34 50 26 58-48 44 34 66-20 50 34 44-22 46 26v70H0z" fill="${cr.m2}"/>
  <path d="M0 ${A}L${pt.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}L340 ${u[1]+26}L372 ${u[1]+18}L400 ${u[1]+44}V${A}z" fill="${cr.m3}"/><path d="M${pt.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="#ffbe45" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/>
  <g transform="translate(${u[0]-21} ${u[1]-45})">${E?avatar(E.perfil.avatar,42):'<path d="M21 45V8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 8h22l-6 7 6 7H22z" fill="#ffbe45"/>'}</g></svg>`;}
T.inicio=()=>{
  if(!E){$('#tela').innerHTML=`<div class="cena" style="height:58%">${cena()}${logo()}</div><div class="menu" style="justify-content:center"><p class="meio licao">Aprenda a operar na bolsa na prática, com empresas fictícias e dinheiro virtual.</p><button class="bt jogar" data-a="ir" data-t="criar">Criar perfil</button><button class="txtbt" style="justify-content:center" data-a="trazer">Já tenho um jogo salvo</button></div>`;return;}
  const n=nivel(),pr=temPresente(),r=rentab();
  const item=(t,i,nome,b)=>`<button data-a="ir" data-t="${t}">${ic(i,30)}${nome}${b?'<span class="bola"></span>':''}</button>`;
  $('#tela').innerHTML=`<div class="cena">${cena()}${logo()}</div><div class="menu">
   <button class="lin" data-a="ir" data-t="perfil" aria-label="Ver meu perfil">${avatar(E.perfil.avatar,56)}<span class="cresce"><span class="lin" style="gap:6px"><b class="g" style="font-size:1.25rem">${esc(E.perfil.nome)}</b>${insignia(E.perfil.insig,22)}</span><span class="peq mut" style="font-family:Nunito;font-weight:600">Nível ${n.n}, ${n.titulo}</span><span class="barra" style="display:block;height:7px;margin-top:4px"><i style="width:${n.xp/n.falta*100}%"></i></span></span><span class="dir"><b class="g" style="font-size:1.25rem">${R$(pat())}</b><br><span class="peq ${r>=0?'up':'dn'}" style="font-family:Nunito;font-weight:800">${pct(r)}</span></span></button>
   ${pr?`<button class="bt calmo" data-a="presente">${ic('presente',24)} Pegar presente de ${R$(valorPresente())}</button>`:''}
   ${E.castigo?`<button class="bt cai" data-a="verCastigo">${ic('escola',24)} Estudar pra voltar a operar</button>`:''}
   <button class="bt jogar" data-a="jogar">Jogar</button>
   <div class="grade">${item('escola','escola','Escola')}${item('ranking','ranking','Ranking')}${item('missoes','missao','Missões',E.missoes.l.some(m=>!m.ok))}${item('treino','treino','Treino')}${item('conquistas','medalha','Conquistas')}${item('ferramentas','calc','Ferramentas')}</div>
   <div class="lin entre"><button class="txtbt" data-a="ir" data-t="ajustes">${ic('ajustes',20)} Ajustes</button><button class="txtbt" data-a="ajuda">${ic('info',20)} Como jogar</button></div></div>`;
};
AC.presente=()=>{const seq=proxSeq(),v=pegarPresente();if(!v)return;Som.tocar('moeda');Som.vibrar(40);const k=(seq-1)%7;
  folha(`<h1 class="meio">Mais ${R$(v)} pra investir</h1><div class="dias7">${Array.from({length:7},(_,i)=>`<div class="${i<=k?'on':''}">Dia ${i+1}<br>${i==6?CONFIG.LOGIN_7_DIAS:CONFIG.LOGIN_DIARIO}</div>`).join('')}</div><p class="meio mut">${seq%7==0?'Semana completa! Amanhã a contagem recomeça.':'Volte amanhã pra continuar a sequência. No 7º dia o presente dobra.'}</p><button class="bt" data-a="fecharFolha">Guardar</button>`,{ao:()=>S.tela=='inicio'&&T.inicio()});};
AC.jogar=()=>{const l=(m,i,t,d,x)=>`<button class="caixa lin" data-a="modo" data-m="${m}"><span style="color:var(--ambt)">${ic(i,38)}</span><span class="cresce"><h2>${t}</h2><span style="font:500 .96rem/1.4 Nunito">${d}</span></span></button>`;
  folha(`<h1>Como você quer jogar?</h1>${l('dt','raio','Day trade','Abre e encerra no mesmo dia. Movimentos rápidos e decisões em minutos.')}${l('sw','calendario','Swing trade','Segura por dias, semanas ou meses. O tempo passa mais rápido.')}<p class="peq mut">É o mesmo dinheiro e as mesmas empresas. Dá pra trocar quando quiser.</p>`);};
AC.modo=d=>{S.modo=d.m;S.vel=d.m=='dt'?E.aj.velDt:E.aj.velSw;S.pausado=false;if(E.fechado)proximoDia();S.pilha=[['inicio',null]];ir('mercado',null,false);};
AC.ajuda=()=>folha(`<h1>Como jogar</h1><div class="pilha licao" style="font-size:1.05rem"><p><b>1.</b> Toque em Jogar, escolha um modo e abra uma empresa.</p><p><b>2.</b> Compre se acha que vai subir. Venda se acha que vai cair. Dá pra entrar no preço de agora ou arrastar uma linha até o preço que você quer.</p><p><b>3.</b> Arraste a linha vermelha (stop) e a verde (alvo). Elas encerram a operação por você. O x na linha cancela.</p><p><b>4.</b> No relógio lá em cima você pausa, muda a velocidade ou pula o tempo.</p><p><b>5.</b> Todo dia tem R$ 50 de presente. Cuide bem: não tem outro jeito fácil de ganhar dinheiro.</p><p><b>6.</b> Perdeu muito? A Escola abre a porta de volta.</p></div><button class="bt calmo" data-a="reverGuia">Ver as dicas de novo durante o jogo</button><button class="bt" data-a="fecharFolha">Entendi</button><p class="peq mut meio">${CONFIG.NOME} ${CONFIG.VERSAO}. Empresas inventadas e dinheiro virtual. Não é recomendação de investimento.</p>`);
AC.reverGuia=()=>{E.guias={};salvar();fecharFolha();toast('As dicas vão aparecer de novo.',{i:'certo'});};

/* ---------- CRIAR PERFIL (só uma vez) ---------- */
let novo={};
T.criar=()=>{if(E)return ir('inicio',null,false);novo={etapa:0,resp:[],nome:novo.nome||'',avatar:null};passoCriar();};
function passoCriar(){const e=novo.etapa;let h='';
  if(e==0)h=`<h1>Como quer ser chamado?</h1><p class="mut">Esse nome aparece no ranking e não dá pra trocar depois. Use um apelido, não o nome completo.</p><input id="nome" maxlength="16" placeholder="Seu apelido" autocomplete="off" value="${esc(novo.nome)}"><button class="bt" data-a="criarNome">Continuar</button>`;
  else if(e<=QUIZ_PERFIL.length){const q=QUIZ_PERFIL[e-1];h=`<div class="barra"><i style="width:${(e-1)/4*100}%"></i></div><h1>${q[0]}</h1><div class="pilha">${q[1].map((o,i)=>`<button class="op" data-a="criarResp" data-i="${i}">${o}</button>`).join('')}</div>`;}
  else{const p=PERFIS[novo.tipo];h=`<div style="display:grid;justify-items:center;gap:10px;text-align:center">${selo(p.icone,104)}<h1>Perfil ${p.nome}</h1><p class="g" style="font-size:1.1rem;color:var(--ambt)">${p.frase}</p><p>${p.desc}</p></div>
    <div class="fila" style="padding:0;justify-content:center;flex-wrap:wrap">${Object.keys(PERFIS).map(k=>`<button class="chip ${k==novo.tipo?'on':''}" data-a="criarTipo" data-k="${k}">${PERFIS[k].nome}</button>`).join('')}</div>
    <h3>Escolha sua foto</h3><div class="avs">${Object.keys(AVATARES).map(k=>`<button class="${k==novo.avatar?'on':''}" data-a="criarAv" data-k="${k}">${avatar(k,54)}</button>`).join('')}</div><button class="bt" data-a="criarFim">Começar com ${R$(CONFIG.BOAS_VINDAS)}</button>`;}
  $('#tela').innerHTML=topo('Criar perfil')+`<div class="rola pilha" style="align-content:start;gap:18px">${h}</div>`;const n=$('#nome');if(n){n.focus();n.onkeydown=x=>{if(x.key=='Enter')AC.criarNome();};}}
AC.criarNome=()=>{const n=$('#nome').value.trim().replace(/\s+/g,' ');if(n.length<2)return toast('Escreva um apelido com pelo menos 2 letras.');novo.nome=n;novo.etapa=1;passoCriar();};
AC.criarResp=d=>{novo.resp.push(+d.i);novo.etapa++;if(novo.etapa>4){const s=novo.resp.reduce((a,b)=>a+b,0);novo.tipo=['cauteloso','equilibrado','curioso','arrojado'][s<=2?0:s<=5?1:s<=8?2:3];novo.avatar='p1';}passoCriar();};
AC.criarTipo=d=>{novo.tipo=d.k;passoCriar();};AC.criarAv=d=>{novo.avatar=d.k;passoCriar();};
AC.criarFim=()=>{criarPerfil(novo);sortearMissoes();tema();Som.tocar('nivel');S.pilha=[];ir('inicio',null,false);};

/* ---------- PERFIL ---------- */
T.perfil=()=>{const n=nivel(),p=PERFIS[E.perfil.tipo],o=est('ops');const li=(a,b)=>`<div class="lin entre" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="mut">${a}</span><b>${b}</b></div>`;
  $('#tela').innerHTML=topo('Meu perfil')+`<div class="rola"><div style="display:grid;justify-items:center;gap:6px;text-align:center;padding-bottom:14px">${avatar(E.perfil.avatar,112)}<div class="lin" style="gap:7px"><h1>${esc(E.perfil.nome)}</h1>${insignia(E.perfil.insig,28)}</div><p class="mut">${p.nome}. ${p.frase}</p></div>
  <div class="caixa"><div class="lin entre"><h3>Nível ${n.n}, ${n.titulo}</h3><span class="mut peq">${n.xp} de ${n.falta} XP</span></div><div class="barra" style="margin-top:8px"><i style="width:${n.xp/n.falta*100}%"></i></div></div>
  <div style="padding:10px 0">${li('Patrimônio',R$(pat()))}${li('Recebeu de presentes e prêmios',R$(E.depositos))}${li('Rendimento',`<span class="${rentab()>=0?'up':'dn'}">${pct(rentab())}</span>`)}${li('Operações encerradas',o)}${li('Acertos',o?Math.round(est('ganhos')/o*100)+'%':'nenhuma ainda')}${li('Melhor sequência',est('melhorSeq'))}${li('Dividendos recebidos',R$(est('divTotal')))}${li('Aulas concluídas',`${aulasFeitas()} de 40`)}${li('Dias seguidos entrando',E.login.seq)}</div>
  <p class="peq mut">Rendimento mostra só o que suas escolhas geraram. Presentes não contam.</p><div class="sp"></div><h3>Trocar a foto</h3><div class="sp" style="height:8px"></div><div class="avs">${Object.keys(AVATARES).map(k=>`<button class="${k==E.perfil.avatar?'on':''}" data-a="trocaAv" data-k="${k}">${avatar(k,54)}</button>`).join('')}</div></div>`;};
AC.trocaAv=d=>{E.perfil.avatar=d.k;salvar();T.perfil();};

/* ---------- MISSÕES ---------- */
T.missoes=()=>{sortearMissoes();$('#tela').innerHTML=topo('Missões de hoje')+`<div class="rola pilha" style="align-content:start">${E.missoes.l.map(x=>{const m=MISSOES.find(k=>k.id==x.id),f=x.ok?m.n:Math.min(m.n,est(m.k)-x.base);return`<div class="caixa lin"><span style="color:${x.ok?'var(--up)':'var(--amb)'}">${ic(x.ok?'certo':'missao',30)}</span><div class="cresce"><h3>${m.txt}</h3><div class="barra" style="margin:7px 0 4px"><i style="width:${f/m.n*100}%"></i></div><span class="peq mut">${f} de ${m.n}</span></div><div class="dir g" style="font-weight:700">${R$(m.r)}<br><span class="mut peq">${m.xp} XP</span></div></div>`;}).join('')}<p class="mut peq">Três missões novas por dia. O prêmio cai sozinho na sua conta.</p></div>`;};

/* ---------- AJUSTES ---------- */
const CORRETORAS={digital:['Corretora digital','Corretagem zero. É o padrão.',{corretagem:0}],tradicional:['Corretora tradicional','Cobra R$ 4,90 por ordem.',{corretagem:4.9}],minha:['Minhas taxas','Você escolhe cada valor.',{}]};
T.ajustes=()=>{const a=E?E.aj:null;if(!a)return ir('inicio',null,false);
  const num=(k,t,d)=>`<label class="aj"><span class="cresce">${t}<br><span class="peq mut">${d}</span></span><input inputmode="decimal" data-aj="${k}" value="${String(a[k]).replace('.',',')}"></label>`;
  const chv=(k,t,d='')=>`<div class="aj"><span class="cresce">${t}${d?`<br><span class="peq mut">${d}</span>`:''}</span><button class="chave ${a[k]?'on':''}" role="switch" aria-checked="${!!a[k]}" aria-label="${t}" data-a="ajChave" data-k="${k}"></button></div>`;
  const esco=(k,t,l,d='')=>`<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div>${t}</div>${d?`<div class="peq mut">${d}</div>`:''}<div class="fila" style="padding:8px 0 0">${l.map(([v,n])=>`<button class="chip ${a[k]===v?'on':''}" data-a="ajEsc" data-k="${k}" data-v='${JSON.stringify(v)}'>${n}</button>`).join('')}</div></div>`;
  const pf=PERFIS[E.perfil.tipo];
  $('#tela').innerHTML=topo('Ajustes')+`<div class="rola"><h2>Corretora e taxas</h2><div class="pilha" style="padding:10px 0;gap:8px">${Object.entries(CORRETORAS).map(([k,c])=>`<button class="op ${a.corretora==k?'certa':''}" data-a="ajCorr" data-k="${k}"><b>${c[0]}</b><br><span class="peq mut">${c[1]}</span></button>`).join('')}</div>
  ${a.corretora=='minha'?num('corretagem','Corretagem','Reais por ordem')+num('bolsaNormal','Tarifa da bolsa, operação comum','% do valor')+num('bolsaDia','Tarifa da bolsa, mesmo dia','% do valor')+num('irNormal','Imposto, operação comum','% do lucro')+num('irDia','Imposto, mesmo dia','% do lucro')+num('irFundoImob','Imposto, fundo imobiliário','% do lucro')+num('isencaoMes','Vendas isentas por mês','Reais, só ações')+'<button class="txtbt" data-a="ajPadrao">Voltar pras taxas padrão</button>':`<p class="peq mut">Bolsa: ${String(a.bolsaNormal).replace('.',',')}% por ordem (${String(a.bolsaDia).replace('.',',')}% no mesmo dia). Imposto: ${a.irNormal}% sobre o lucro, ou ${a.irDia}% no mesmo dia. Ações com até ${R$(a.isencaoMes)} em vendas no mês são isentas.</p>`}
  <div class="sp"></div><h2>Segurança</h2>${esco('freio','Freio: avisar quando uma operação passar de',[[null,`Do meu perfil (${pf.freio}%)`],[30,'30%'],[50,'50%'],[70,'70%'],[0,'Desligado']],'Parte do seu dinheiro numa empresa só.')}${esco('stop','Stop sugerido',[[null,`Do meu perfil (${String(pf.stop).replace('.',',')}%)`],[1,'1%'],[2,'2%'],[5,'5%'],[8,'8%']])}${esco('alvo','Alvo sugerido',[[null,`Do meu perfil (${pf.alvo}%)`],[2,'2%'],[4,'4%'],[10,'10%'],[20,'20%']])}${chv('pedirProtecao','Pedir stop e alvo depois de comprar')}${chv('pausarEvento','Parar o tempo quando algo acontecer','Quando um stop, alvo ou ordem dispara')}
  <div class="sp"></div><h2>Velocidade inicial</h2>${esco('velDt','Day trade',VELS.map(v=>[v,v+'x']))}${esco('velSw','Swing trade',VELS.map(v=>[v,v+'x']))}
  <div class="sp"></div><h2>Aparência e som</h2>${esco('tema','Tema',[['noite','Noite'],['dia','Dia']])}${esco('cores','Cores do sobe e desce',[['verde','Verde e vermelho'],['azul','Azul e laranja']],'Azul e laranja ajuda quem confunde verde com vermelho.')}${esco('letra','Tamanho da letra',[[.92,'Menor'],[1,'Normal'],[1.12,'Maior'],[1.22,'Bem maior']])}${chv('som','Sons')}${chv('vibrar','Vibração')}
  <div class="sp"></div><h2>Ranking e jogo salvo</h2>${chv('online','Aparecer no ranking online',Online.ligado()?'Envia só apelido, foto, insígnia, nível, patrimônio e rendimento.':'O ranking online ainda não foi ligado nesta versão.')}
  <div class="dois" style="padding:14px 0"><button class="bt calmo baixo" data-a="copiaSalvo">Copiar meu jogo</button><button class="bt calmo baixo" data-a="trazer">Trazer um jogo</button></div><button class="txtbt" style="color:var(--dn)" data-a="apagar">Apagar tudo e recomeçar</button><p class="peq mut" style="padding-top:12px">${CONFIG.NOME} ${CONFIG.VERSAO}</p></div>`;
  $$('[data-aj]').forEach(i=>i.onchange=()=>{const v=parseFloat(i.value.replace(/\./g,m=>i.value.includes(',')?'':m).replace(',','.')),mx={corretagem:100,isencaoMes:1e9}[i.dataset.aj]||60;if(!(v>=0&&v<=mx)){toast(`Use um número entre 0 e ${mx}.`);i.value=String(E.aj[i.dataset.aj]).replace('.',',');return;}E.aj[i.dataset.aj]=v;salvar();toast('Taxa salva.',{i:'certo',ms:1500});});};
const refazAjustes=()=>{const y=$('.rola').scrollTop;T.ajustes();$('.rola').scrollTop=y;};
AC.ajChave=d=>{E.aj[d.k]=!E.aj[d.k];salvar();refazAjustes();};AC.ajEsc=d=>{E.aj[d.k]=JSON.parse(d.v);salvar();tema();refazAjustes();};
AC.ajCorr=d=>{E.aj.corretora=d.k;if(d.k!='minha')Object.assign(E.aj,CONFIG.TAXAS,CORRETORAS[d.k][2]);salvar();refazAjustes();};AC.ajPadrao=()=>{Object.assign(E.aj,CONFIG.TAXAS);salvar();refazAjustes();};
function tema(){const r=document.documentElement;r.dataset.tema=E?E.aj.tema:'noite';r.dataset.cores=E?E.aj.cores:'verde';r.style.setProperty('--letra',E?E.aj.letra:1);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=E&&E.aj.tema=='dia'?'#ffffff':'#16243f';}
AC.copiaSalvo=()=>{const t=JSON.stringify(E);folha(`<h1>Copiar meu jogo</h1><p>Guarde este texto num lugar seguro. Com ele você recupera o jogo em outro aparelho.</p><textarea rows="5" readonly id="salvo">${esc(t)}</textarea><button class="bt" data-a="copiar">Copiar texto</button>`);};
AC.copiar=async()=>{const t=$('#salvo');try{await navigator.clipboard.writeText(t.value);}catch(e){t.select();document.execCommand('copy');}toast('Copiado.',{i:'certo'});};
AC.trazer=()=>folha(`<h1>Trazer um jogo salvo</h1><p>${E?'O jogo atual será substituído. ':''}Cole aqui o texto que você copiou em Ajustes.</p><textarea rows="5" id="salvo"></textarea><button class="bt" data-a="trazerOk">Carregar</button><button class="bt calmo" data-a="fecharFolha">Cancelar</button>`);
AC.trazerOk=()=>{if(abrirSalvo($('#salvo').value.trim())){salvar();tema();sortearMissoes();S.pilha=[];ir('inicio',null,false);toast('Jogo carregado.',{i:'certo'});}else toast('Esse texto não é um jogo salvo válido. Copie de novo, inteiro.');};
AC.apagar=()=>folha(`<h1>Apagar tudo?</h1><p>Você perde perfil, dinheiro, nível, medalhas e certificados. Não dá pra desfazer.</p><button class="bt cai" data-a="apagarOk">Apagar tudo</button><button class="bt" data-a="fecharFolha">Manter meu jogo</button>`);
AC.apagarOk=()=>{podeSalvar=false;try{localStorage.removeItem(CHAVE);}catch(e){}E=null;podeSalvar=true;tema();S.pilha=[];ir('inicio',null,false);};
