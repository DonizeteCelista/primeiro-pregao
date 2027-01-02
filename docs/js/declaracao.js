/* =====================================================================
   DECLARACAO.JS  —  a declaração de Imposto de Renda do jogo
   A primeira chega depois de IR_PRIMEIRA operações encerradas. As outras,
   a cada IR_ANO pregões (um ano de bolsa tem perto de 252).
   E.ano  = o que aconteceu desde a última declaração
   E.decl = declarações já enviadas (os recibos)
   ===================================================================== */
const IR_PRIMEIRA=5, IR_ANO=252, IR_XP=60;

/* ---------- 1. CONTAS ---------- */
function irChegou(){if(!E||E.irPend)return false;const u=E.decl[E.decl.length-1];return u?E.t.d-u.d1>=IR_ANO:est('ops')>=IR_PRIMEIRA;}
function conferirIR(){if(irChegou()){E.irPend=1;evento('ir',{});}}
/* o documento é montado na hora, com os números de agora */
function dadosIR(){const a=E.ano;return{n:E.decl.length+1,d0:a.d0,d1:E.t.d,nome:E.perfil.nome,compras:cent(a.compras),vendas:cent(a.vendas),ops:a.ops,ganhos:cent(a.ganhos),perdas:cent(a.perdas),divs:cent(a.divs),rende:cent(a.rende),taxas:cent(a.taxas),pago:cent(a.imposto),falta:cent(E.fisco.devido+calcLeao().imp),
  bens:E.pos.map(p=>({a:p.a,q:p.q,v:cent(p.q*p.pm),dir:p.dir})),conta:cent(E.caixa),reserva:cent(E.reserva||0)};}

/* ---------- 2. O AVISO ---------- */
const cartaoIR=()=>`<div class="lin">${selo('leao',58)}<h1>Chegou a hora de declarar seu Imposto de Renda</h1></div><p class="licao">${E.decl.length?'Passou mais um ano de bolsa.':`Você já encerrou ${est('ops')} operações.`} Agora é contar pro governo o que você comprou, vendeu e ganhou.</p><p>O jogo já preencheu tudo. Você só confere, assina e envia.</p><button class="bt" data-a="irAbre">Ver minha declaração</button><button class="bt calmo" data-a="fecharFolha">Deixar pro próximo pregão</button>`;
let irFila=false;
function chamarIR(){if(!E?.irPend||irFila)return;irFila=true;festas.push(cartaoIR());setTimeout(()=>{if(!S.pulando)proximaFesta();},60);}

/* ---------- 3. O DOCUMENTO ---------- */
let Ass=null;                                  // assinatura: {t:[traços]} ou {nome:'...'}
const assSvg=a=>a.nome?`<svg viewBox="0 0 300 90" aria-hidden="true"><text x="150" y="58" text-anchor="middle" font-family="Gothic,sans-serif" font-style="italic" font-weight="500" font-size="34" fill="#2b3f9e">${esc(a.nome)}</text></svg>`:`<svg viewBox="0 0 300 90" aria-hidden="true"><path d="${a.t.map(l=>'M'+l.map(p=>(+p[0])+' '+(+p[1])).join('L')).join('')}" fill="none" stroke="#2b3f9e" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function papelIR(d,env){const li=(n,v,c='')=>`<div class="l"><span>${n}</span><b class="${c}">${v}</b></div>`,res=cent(d.ganhos-d.perdas);
  return`<div class="papel"><div class="cab"><b>Declaração de Imposto de Renda</b><span>Simulação do jogo, sem valor legal</span></div>
   ${li('Nome',`<span translate="no">${esc(d.nome)}</span>`)}${li('Período',`${nomeDia(d.d0)} a ${nomeDia(d.d1)}`)}
   <h3>Operações</h3>${li('Total comprado',R$(d.compras))}${li('Total vendido',R$(d.vendas))}${li('Operações encerradas',d.ops)}
   <h3>Resultado</h3>${li('Lucros',R$(d.ganhos),'up')}${li('Prejuízos',R$(-d.perdas),'dn')}${li('Resultado final',R$(res,1),res>=0?'up':'dn')}${li('Dividendos recebidos',R$(d.divs))}${li('Rendimento da Reserva',R$(d.rende))}
   <h3>Taxas e imposto</h3>${li('Taxas pagas',R$(d.taxas))}${li('Imposto já pago',R$(d.pago))}${li('Imposto a pagar no fim do mês',R$(d.falta))}
   <h3>O que você tem hoje</h3>${d.bens.map(b=>li(`${b.q} de ${ATIVOS[b.a].nome}`,R$(b.v))).join('')}${li('Dinheiro na conta',R$(d.conta))}${li('Reserva',R$(d.reserva))}
   ${env?`<div class="assinado">${assSvg(d.ass)}<span>Assinatura</span><i class="carimbo ${env=='agora'?'bate':''}">Enviada<small>Recibo nº ${String(d.n).padStart(3,'0')}</small></i></div>`:''}</div>`;}
const licaoIR='<div class="caixa"><h3>Na vida real</h3><p>No Brasil, quem vende mais de R$ 40 mil na bolsa em um ano, ou tem lucro com imposto a pagar, precisa declarar.</p><p style="margin-top:8px">A declaração é uma vez por ano. Já o imposto sobre o lucro é pago no mês seguinte ao da venda. Quem atrasa paga multa.</p><p class="peq mut" style="margin-top:8px">As regras mudam. Confira sempre no site da Receita Federal.</p></div>';
AC.irAbre=()=>{if(!E.irPend)return;S.aoFechar=null;irFila=false;Ass={t:[]};
  folha(papelIR(dadosIR())+`<div><div class="lin entre"><h3>Assine aqui</h3><button class="txtbt" data-a="irLimpa">Limpar</button></div><canvas id="assina" width="600" height="180" aria-label="Espaço pra assinar com o dedo ou o mouse"></canvas><button class="txtbt" data-a="irNome">Assinar com meu apelido</button></div><button class="bt" id="irok" data-a="irEnvia" disabled>Enviar Declaração IR</button><button class="txtbt" style="justify-content:center" data-a="fecharFolha">Terminar depois</button>`,{travada:true});
  const c=$('#assina'),pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*300),Math.round((e.clientY-r.top)/r.height*90)];};let l=null;
  c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(_){}if(Ass.nome)Ass={t:[]};l=[pt(e)];Ass.t.push(l);pintaAss();};
  c.onpointermove=e=>{if(!l||Ass.t.reduce((s,x)=>s+x.length,0)>900)return;const p=pt(e),u=l[l.length-1];if(Math.hypot(p[0]-u[0],p[1]-u[1])<2)return;l.push(p);pintaAss();};
  c.onpointerup=c.onpointercancel=()=>{l=null;pintaAss();};pintaAss();};
function pintaAss(){const c=$('#assina');if(!c)return;const x=c.getContext('2d');x.clearRect(0,0,600,180);x.strokeStyle='#b9a9b1';x.lineWidth=2;x.beginPath();x.moveTo(40,146);x.lineTo(560,146);x.stroke();x.strokeStyle=x.fillStyle='#2b3f9e';x.lineWidth=5.2;x.lineCap=x.lineJoin='round';
  if(Ass.nome){x.font='italic 500 68px Gothic,sans-serif';x.textAlign='center';x.fillText(Ass.nome,300,116,520);}
  else for(const l of Ass.t){x.beginPath();l.forEach((p,i)=>i?x.lineTo(p[0]*2,p[1]*2):x.moveTo(p[0]*2,p[1]*2));x.stroke();}
  /* um pontinho só não vale como assinatura */
  $('#irok').disabled=!(Ass.nome||Ass.t.reduce((s,l)=>s+l.slice(1).reduce((q,p,i)=>q+Math.hypot(p[0]-l[i][0],p[1]-l[i][1]),0),0)>45);}
AC.irLimpa=()=>{Ass={t:[]};pintaAss();};AC.irNome=()=>{Ass={nome:E.perfil.nome};pintaAss();};
AC.irEnvia=()=>{if(!E.irPend||!Ass)return;const d={...dadosIR(),ass:Ass,data:hojeReal()};E.decl.push(d);if(E.decl.length>30)E.decl.shift();E.irPend=0;E.ano=anoNovo(E.t.d);soma('declaracoes');salvar();Som.tocar('certo');Som.vibrar(40);S.travado=false;
  folha(`<h1>Declaração enviada</h1>${papelIR(d,'agora')}<p><b>+${IR_XP} XP.</b> O recibo fica guardado em Ferramentas, Minhas declarações.</p>${licaoIR}<button class="bt" data-a="fecharFolha">Continuar</button>`);ganharXP(IR_XP);conferir();salvar();const f=$('.fl');if(f)f.scrollTop=0;};

/* ---------- 4. RECIBOS ---------- */
T.declaracoes=()=>{const l=[...E.decl].reverse();$('#tela').innerHTML=topo('Minhas declarações')+`<div class="rola pilha" style="align-content:start">${E.irPend?'<button class="bt" data-a="irAbre">Ver minha declaração</button>':''}${l.length?`<div>${l.map(d=>`<button class="item" data-a="irVer" data-n="${d.n}"><span style="color:var(--ink)">${ic('certificado',32)}</span><span class="cresce"><b class="n">Recibo nº ${String(d.n).padStart(3,'0')}</b><span class="peq mut">${nomeDia(d.d0)} a ${nomeDia(d.d1)}</span></span></button>`).join('')}</div>`:E.irPend?'':'<p>A primeira declaração chega depois de 5 operações encerradas.</p>'}${licaoIR}</div>`;};
AC.irVer=d=>{const x=E.decl.find(k=>k.n==d.n);if(x)folha(papelIR(x,'sim')+'<button class="bt" data-a="fecharFolha">Fechar</button>');};
