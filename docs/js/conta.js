/* =====================================================================
   CONTA.JS  —  o jogador: dinheiro, ordens, stop/alvo, imposto, nível,
   missões, medalhas, castigo e salvamento.
   ===================================================================== */
const CHAVE='primeiro-pregao-v1', CHAVE_ANTIGA='quati-na-bolsa-v1';
let E=null;                                   // E = estado salvo do jogador
const ouvintes=[];                            // a tela se inscreve aqui pra receber avisos
const evento=(tipo,d={})=>ouvintes.forEach(f=>f(tipo,d));
const hojeReal=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const R$=(v,sinal)=>{const s=Math.abs(v).toLocaleString(LOC,{minimumFractionDigits:2,maximumFractionDigits:2});const neg=v<=-.005;return(neg?'−':sinal?'+':'')+'R$\u00a0'+s;};
const pct=(v,c=2)=>(v<=-.005?'−':'+')+Math.abs(v).toLocaleString(LOC,{minimumFractionDigits:c,maximumFractionDigits:c})+'%';

const AJUSTES_PADRAO=()=>({...CONFIG.TAXAS,corretora:'digital',tema:'dia',visual:2,som:true,vibrar:true,cores:'verde',letra:1,pausarEvento:true,pedirProtecao:true,freio:null,stop:null,alvo:null,corDes:6,dentroDes:6,tempoDia:'5m',tempoSwing:'D',medias:false,bandas:false,ifr:false,volume:true,estilo:'velas',online:true});

/* ---------- 1. CRIAR, SALVAR E CARREGAR ---------- */
function criarPerfil({nome,tipo,avatar,genero}){
  E={v:1,uid:Math.random().toString(36).slice(2,10)+Date.now().toString(36),perfil:{nome,tipo,avatar,genero:genero||'n',insig:'novato',desde:hojeReal()},sem:Math.floor(Math.random()*2e9),t:{d:0,s:0},fechado:false,
     caixa:0,reserva:0,disc:50,sem7:{ops:0,falhas:0,cota:1},leve:-9999,forca:-9999,desenhos:{},ano:anoNovo(0),decl:[],irPend:0,cotas:0,depositos:0,cotaPico:1,pos:[],ordens:[],hist:[],curva:[],prox:1,xp:0,est:{},medalhas:{},insignias:{novato:1},aulas:{},certs:{},
     fisco:{dt:0,ac:0,fi:0,et:0,vend:0,pDt:0,pAc:0,pFi:0,devido:0,mes:0},login:{data:'',seq:0},missoes:{data:'',l:[]},castigo:null,favs:[],riscos:{},alertas:[],lidas:{},avisos:[],aj:AJUSTES_PADRAO(),tour:0,diaIni:0,ult:{}};
  Motor.iniciar(E.sem,0,E.leve,E.forca);depositar(CONFIG.BOAS_VINDAS,'Boas-vindas');E.diaIni=pat();curva();salvar();
}
/* o que entra na próxima declaração de imposto */
const anoNovo=d=>({d0:d,compras:0,vendas:0,ops:0,ganhos:0,perdas:0,divs:0,rende:0,taxas:0,imposto:0});
let podeSalvar=true;
function salvar(){if(!E||!podeSalvar)return;try{localStorage.setItem(CHAVE,JSON.stringify(E));}catch(e){evento('erro',{txt:'Não consegui salvar. O espaço do aparelho pode estar cheio.'});}}
function carregar(){let s=null;try{s=localStorage.getItem(CHAVE)||localStorage.getItem(CHAVE_ANTIGA);}catch(e){}if(!s)return false;return abrirSalvo(s);}
/* traz jogos salvos da versão 1.0 pro formato novo */
function atualizarSalvo(x){const t={tartaruga:'cauteloso',capivara:'equilibrado',quati:'curioso',onca:'arrojado'},v=['quati','tartaruga','capivara','onca','tucano','tatu','lobo','arara','sagui','coruja'];x.perfil.tipo=t[x.perfil.tipo]||x.perfil.tipo;const i=v.indexOf(x.perfil.avatar);if(i>=0)x.perfil.avatar='p'+(i+1);
  /* versão 1.2: avatares novos, disciplina e reserva */
  if(!avOk(x.perfil.avatar))x.perfil.avatar=avSorteia(x.perfil.genero||'n',rng(x.sem||1,77));
  if(x.disc==null){x.disc=50;x.reserva=0;x.sem7={ops:0,falhas:0,cota:1};x.leve=x.t.d+HIST+1;}
  if(x.aj&&x.aj.visual!=2){x.aj.visual=2;x.aj.tema='dia';}
  /* versão 1.3: novo ritmo do dia (a partir do próximo pregão) e desenhos */
  if(x.forca==null)x.forca=x.t.d+HIST+1;if(!x.desenhos)x.desenhos={};
  /* versão 1.4: declaração de imposto. Refaz as contas do que já foi jogado */
  if(!Array.isArray(x.decl))x.decl=[];if(!x.ano){const a=x.ano=anoNovo(0),e=x.est||{};for(const h of x.hist||[]){const c=h.q*h.pe,v=h.q*h.ps;a.compras+=h.dir>0?c:v;a.vendas+=h.dir>0?v:c;a.ops++;if(h.lucro>0)a.ganhos+=h.lucro;else a.perdas-=h.lucro;a.taxas+=h.custo||0;}
    for(const p of x.pos||[]){if(p.dir>0)a.compras+=p.q*p.pm;else a.vendas+=p.q*p.pm;a.taxas+=p.custo||0;}a.divs=e.divTotal||0;a.imposto=e.impostoTotal||0;}
  for(const k in x.riscos||{})x.riscos[k]=x.riscos[k].filter(r=>r.al);}
function abrirSalvo(s){try{const x=JSON.parse(s);if(x&&x.perfil)atualizarSalvo(x);if(!x||!x.perfil||!x.t||!Array.isArray(x.pos)||!isFinite(x.caixa)||!PERFIS[x.perfil.tipo])return false;x.aj={...AJUSTES_PADRAO(),...x.aj};E=x;Motor.iniciar(E.sem,E.t.d,E.leve,E.forca);
  if(E.fechado||E.t.s>=SEG_DIA){E.t.s=SEG_DIA;E.fechado=true;proximoDia();}          // o jogo sempre começa com o pregão aberto
  return true;}catch(e){return false;}}

/* ---------- 2. DINHEIRO ---------- */
const preco=a=>Motor.preco(a,E.t.d,E.t.s);
const valorPos=(p,pr=preco(p.a))=>p.dir>0?p.q*pr:p.q*(2*p.pm-pr);
const lucroPos=(p,pr=preco(p.a))=>p.dir*(pr-p.pm)*p.q;
const pat=()=>E.caixa+(E.reserva||0)+E.pos.reduce((s,p)=>s+valorPos(p),0);
const reservado=()=>E.ordens.reduce((s,o)=>s+o.q*o.preco+custo(o.q*o.preco,o.modo=='dt'),0);
const livre=()=>Math.max(0,cent(E.caixa-reservado()));
const cota=()=>E.cotas>0?Math.max(.01,pat()/E.cotas):1;       // valor da cota: mede o rendimento sem contar os presentes
const rentab=()=>(cota()-1)*100;
function depositar(v,motivo){const c=cota();E.cotas+=v/c;E.caixa=cent(E.caixa+v);E.depositos=cent(E.depositos+v);E.diaIni+=v;evento('dinheiro',{v,motivo});}
const custo=(valor,mesmoDia)=>{const t=E.aj;return cent(t.corretagem+valor*(mesmoDia?t.bolsaDia:t.bolsaNormal)/100);};
function curva(){E.curva.push([E.t.d,cent(pat()),+cota().toFixed(4)]);if(E.curva.length>700)E.curva=E.curva.filter((_,i)=>i%2==0||i>500);}
const soma=(k,n=1)=>E.est[k]=(E.est[k]||0)+n;
const maximo=(k,v)=>{if(!(E.est[k]>=v))E.est[k]=v;};

/* ---------- 3. FREIO: avisa quem está indo rápido demais ---------- */
const limiteFreio=()=>E.aj.freio==null?PERFIS[E.perfil.tipo].freio:E.aj.freio;
function checarFreio(a,valor,modo){
  const lim=limiteFreio();if(!lim)return null;
  const ja=E.pos.filter(p=>p.a==a).reduce((s,p)=>s+valorPos(p),0),f=(ja+valor)/pat()*100;
  if(f>90&&!E.aulas['m6-1'])return{tipo:'bloqueio',f};
  if(f>lim+.5)return{tipo:'muito',f,lim};
  if(modo=='dt'){const h=E.hist.filter(x=>x.d1==E.t.d&&x.modo=='dt');
    if(h.length>=10)return{tipo:'demais',n:h.length};
    const u=h[0];if(u&&u.lucro<0&&E.t.s-u.s1<300)return{tipo:'vinganca'};}
  return null;
}

/* ---------- 3b. DISCIPLINA (0 a 100) ----------
   Sobe com operações pequenas, stop e reserva. Cai com exagero.
   Ela multiplica o XP: de 0,4x (sem cuidado) até 1,6x (exemplar). */
const DISC={stop:2,semStop:-3,pequena:2,limite:1,exagero:-8,tudo:-14,vinganca:-6,demais:-4,tirouStop:-3,reserva:1,semReserva:-2,aula:2,semana:4};
function disciplina(k){const a=E.disc;E.disc=Math.max(0,Math.min(100,a+DISC[k]));maximo('maxDisc',E.disc);if(DISC[k]<-2){E.sem7.falhas++;evento('disciplina',{k,d:DISC[k]});}}
const multXP=()=>.4+E.disc*.012;
/* quanto o tamanho da operação vale em XP */
const pesoTam=f=>f<=15?1.6:f<=30?1.3:f<=(limiteFreio()||55)?1:f<=90?.35:.1;
/* dinheiro separado, que rende um pouco por dia de pregão */
const RENDE=.0003;
function guardar(v){v=cent(Math.min(v,livre()));if(!(v>0))return 0;E.caixa=cent(E.caixa-v);E.reserva=cent(E.reserva+v);soma('guardou');maximo('maxReserva',E.reserva);conferir();salvar();return v;}
function resgatar(v){v=cent(Math.min(v,E.reserva));if(!(v>0))return 0;E.reserva=cent(E.reserva-v);E.caixa=cent(E.caixa+v);salvar();return v;}
/* quem escolheu "descobrir depois" recebe o estilo depois de 10 operações */
function descobrirPerfil(){if(E.perfil.tipo!='auto'||est('ops')<10)return;const h=E.hist.slice(0,15),m=f=>h.reduce((s,x)=>s+f(x),0)/h.length,fr=m(x=>x.frac||30),st=m(x=>x.stop?Math.min(12,Math.abs(x.pe-x.stop)/x.pe*100*(x.modo=='dt'?2.5:1)):11),p=fr/18+st/3;
  E.perfil.tipo=p<1.9?'cauteloso':p<3.2?'equilibrado':p<5?'curioso':'arrojado';evento('perfil',{fr:Math.round(fr),semStop:h.filter(x=>!x.stop).length,n:h.length});}

/* ---------- 4. COMPRAR ---------- */
function abrir(a,modo,dir,q,pr,via='agora',stop=null,alvo=null){
  const v=q*pr,c=custo(v,modo=='dt');
  if(E.castigo)return{erro:'Você está numa pausa pra estudo. Conclua uma aula pra voltar a operar.'};
  if(!(q>=1))return{erro:'Escolha pelo menos 1 ação.'};
  if(modo=='dt'&&E.t.s>=28200)return{erro:'Day trade só até 16h50. Falta pouco pro fim do pregão.'};
  if(v+c>(via=='agora'?livre():E.caixa)+.001)return{erro:'O dinheiro livre não cobre essa operação com as taxas.'};
  let p=E.pos.find(p=>p.a==a&&p.modo==modo);
  if(p&&p.dir!=dir)return{erro:'Você já tem uma operação aberta no sentido contrário nessa empresa.'};
  E.caixa=cent(E.caixa-v-c);E.ano[dir>0?'compras':'vendas']+=v;E.ano.taxas+=c;
  if(p){p.pm=(p.pm*p.q+v)/(p.q+q);p.q+=q;p.custo+=c;p.n++;p.du=E.t.d;if(stop)p.stop=stop;if(alvo)p.alvo=alvo;}
  else{p={id:E.prox++,a,modo,dir,q,pm:pr,custo:c,stop,alvo,d0:E.t.d,du:E.t.d,s0:E.t.s,n:1,q0:q,nota:''};E.pos.push(p);}
  E.est.emp=E.est.emp||{};E.est.emp[a]=1;maximo('maxSetores',new Set(E.pos.map(p=>ATIVOS[p.a].setor)).size);
  {const f=E.pos.filter(x=>x.a==a).reduce((s,x)=>s+valorPos(x,pr),0)/pat()*100,l=limiteFreio()||55;p.frac=Math.max(p.frac||0,f);if(f>90)disciplina('tudo');else if(f>l+1)disciplina('exagero');else disciplina(f<=15?'pequena':'limite');
   const d=E.hist.filter(x=>x.d1==E.t.d&&x.modo=='dt');if(modo=='dt'&&d.length>=10)disciplina('demais');if(modo=='dt'&&d[0]&&d[0].lucro<0&&E.t.s-d[0].s1<300)disciplina('vinganca');}
  if(via!='agora')soma('limites');
  E.ult[a]=E.t.d;evento('compra',{p,q,pr,via});conferir();salvar();return{p,c};
}
/* Ordem que espera o preço */
function criarOrdem(a,modo,dir,q,pr){
  const v=q*pr;if(E.castigo)return{erro:'Você está numa pausa pra estudo. Conclua uma aula pra voltar a operar.'};if(v+custo(v,modo=='dt')>livre()+.001)return{erro:'O dinheiro livre não cobre essa operação com as taxas.'};
  if(modo=='dt'&&E.t.s>=28200)return{erro:'Day trade só até 16h50. Falta pouco pro fim do pregão.'};
  const at=preco(a),o={id:E.prox++,a,modo,dir,q,preco:pr,lado:pr<=at?-1:1,d:E.t.d};E.ordens.push(o);evento('ordem',{o});salvar();return{o};
}
const cancelarOrdem=id=>{E.ordens=E.ordens.filter(o=>o.id!=id);salvar();};

/* ---------- 5. VENDER (encerrar) ---------- */
function fechar(p,q,pr,motivo='manual'){
  q=Math.min(q,p.q);const mesmoDia=p.d0==E.t.d,bruto=valorPos({...p,q},pr),c=custo(q*pr,mesmoDia),ce=p.custo*q/p.q;
  E.caixa=cent(E.caixa+bruto-c);const lucro=cent(p.dir*(pr-p.pm)*q-c-ce),pc=lucro/(p.pm*q)*100;
  p.custo-=ce;p.q-=q;if(p.q<=0)E.pos=E.pos.filter(x=>x!==p);
  /* anota pro imposto */
  {const A=E.ano;A[p.dir>0?'vendas':'compras']+=q*pr;A.ops++;A.taxas+=c;if(lucro>0)A.ganhos+=lucro;else A.perdas-=lucro;}
  const s=ATIVOS[p.a].setor,F=E.fisco;if(mesmoDia)F.dt+=lucro;else if(s=='fii')F.fi+=lucro;else if(s=='etf')F.et+=lucro;else F.ac+=lucro;if(!mesmoDia&&s!='fii'&&s!='etf')F.vend+=q*pr;
  const h={id:E.prox++,a:p.a,modo:p.modo,dir:p.dir,q,pe:p.pm,ps:pr,lucro,pc,d0:p.d0,s0:p.s0,d1:E.t.d,s1:E.t.s,motivo,stop:p.stop,alvo:p.alvo,nota:p.nota||'',frac:Math.round(p.frac||0),custo:cent(c+ce)};
  E.hist.unshift(h);if(E.hist.length>400)E.hist.pop();
  /* contadores */
  soma('ops');soma(p.modo);maximo('maiorPrazo',E.t.d-p.d0);if(p.stop)soma('comStop');
  if(lucro>0){soma('ganhos');soma('seq');maximo('melhorSeq',est('seq'));if(p.dir<0)soma('vendidoGanho');}else if(lucro<0)E.est.seq=0;
  soma('lucroTotal',lucro);if(motivo=='stop')soma('stops');if(motivo=='alvo')soma('alvos');
  /* experiência: disciplina vale mais que sorte. Depois de 12 no dia, quase não rende */
  const nd=E.hist.filter(x=>x.d1==E.t.d).length;const pw=pesoTam(p.frac||30);let x=nd>12?1:Math.max(1,Math.round((8+(p.stop?10:0)+(p.alvo?4:0)+(lucro>0?8:0))*pw*multXP()));
  disciplina(p.stop?'stop':'semStop');E.sem7.ops++;if((p.frac||99)<=15)soma('pequenas');descobrirPerfil();
  ganharXP(x);evento('venda',{h,x});checarCastigo();conferir();conferirIR();salvar();return h;
}

/* ---------- 6. O TEMPO PASSA ---------- */
function processar(pi,ini=false){
  for(const o of[...E.ordens]){const y=Motor.caminho(o.a,E.t.d+HIST)[pi];
    if(o.lado<0?y<=o.preco:y>=o.preco){cancelarOrdem(o.id);const r=abrir(o.a,o.modo,o.dir,o.q,cent(y),'linha');if(r.erro)evento('aviso',{txt:`A ordem de ${ATIVOS[o.a].nome} foi cancelada. ${r.erro}`});else evento('disparo',{tipo:'ordem',a:o.a});}}
  for(const p of[...E.pos]){const y=cent(Motor.caminho(p.a,E.t.d+HIST)[pi]);
    if(p.stop&&(p.dir>0?y<=p.stop:y>=p.stop)){const h=fechar(p,p.q,y,'stop');evento('disparo',{tipo:'stop',h,a:p.a});}
    else if(p.alvo&&(p.dir>0?y>=p.alvo:y<=p.alvo)){const h=fechar(p,p.q,y,'alvo');evento('disparo',{tipo:'alvo',h,a:p.a});}
    else if(p.dir<0&&2*p.pm-y<=p.pm*.1){const h=fechar(p,p.q,y,'margem');evento('disparo',{tipo:'margem',h,a:p.a});}}
  for(const al of[...E.alertas]){const y=Motor.caminho(al.a,E.t.d+HIST)[pi];if(al.lado<0?y<=al.preco:y>=al.preco){E.alertas=E.alertas.filter(x=>x!==al);evento('alerta',{al});}}
}
function passarTempo(seg){
  if(E.fechado)return;const s0=E.t.s,s1=Math.min(SEG_DIA,s0+seg),p0=Math.floor(s0/PASSO),p1=Math.floor(s1/PASSO);
  if(E.pos.length||E.ordens.length||E.alertas.length)for(let p=p0+1;p<=p1;p++){E.t.s=p*PASSO;processar(p);if(p==5700)zerarDia();if(parar){parar=false;return;}}
  E.t.s=s1;
  for(const n of Motor.nots[E.t.d+HIST])if(n.min*60>s0&&n.min*60<=s1)evento('noticia',{n});
  if(s1>=SEG_DIA)fimDoDia();
}
let parar=false;                              // a tela liga isto pra congelar o tempo quando algo acontece
function zerarDia(){for(const p of E.pos.filter(p=>p.modo=='dt')){const h=fechar(p,p.q,cent(Motor.caminho(p.a,E.t.d+HIST)[5700]),'fim do dia');evento('disparo',{tipo:'fim',h,a:p.a});}E.ordens=E.ordens.filter(o=>o.modo!='dt');}
function fimDoDia(){E.t.s=SEG_DIA;E.fechado=true;soma('dias');
  if(E.pos.length){const so=(E.caixa+E.reserva)/pat();if(so>=.2)disciplina('reserva');else if(so<.05)disciplina('semReserva');}
  if(E.t.d%5==4){const w=E.sem7;if(w.ops>0&&!w.falhas&&cota()>=w.cota*.95){soma('semanas');disciplina('semana');ganharXP(30);evento('semana',{});}E.sem7={ops:0,falhas:0,cota:cota()};}curva();const ops=E.hist.filter(h=>h.d1==E.t.d);checarCastigo();conferir();salvar();evento('fimDia',{res:pat()-E.diaIni,ops});}
function proximoDia(){
  if(E.reserva>0){E.ano.rende+=E.reserva*RENDE;E.reserva=+(E.reserva*(1+RENDE)).toFixed(4);}
  E.t.d++;E.t.s=0;E.fechado=false;const i=E.t.d+HIST;Motor.estender(E.t.d);Motor.limparDia(i);
  let tot=0;for(const dv of Motor.divs[i])for(const p of E.pos)if(p.a==dv.a){const v=cent(dv.val*p.q);if(p.dir>0){E.caixa=cent(E.caixa+v);tot+=v;soma('divs');}else E.caixa=cent(E.caixa-v);}
  if(tot>0){soma('divTotal',tot);E.ano.divs+=tot;evento('dividendo',{v:tot});}
  if(E.t.d%21==0)leao();
  E.diaIni=pat();if(E.pos.length||E.ordens.length)processar(0);conferir();conferirIR();salvar();evento('novoDia',{});
}

/* ---------- 7. IMPOSTO (fim de cada mês do jogo = 21 pregões) ---------- */
function calcLeao(){const F=E.fisco,t=E.aj,isento=F.vend<=t.isencaoMes;let base={dt:Math.max(0,F.dt-F.pDt),ac:Math.max(0,(isento?0:F.ac)+F.et-F.pAc),fi:Math.max(0,F.fi-F.pFi)};
  const imp=cent(base.dt*t.irDia/100+base.ac*t.irNormal/100+base.fi*t.irFundoImob/100);return{base,imp,isento};}
function leao(){const F=E.fisco,{imp,isento}=calcLeao();
  F.pDt=Math.max(0,F.pDt-F.dt);const com=(isento&&F.ac>0?0:F.ac)+F.et;F.pAc=Math.max(0,F.pAc-com);F.pFi=Math.max(0,F.pFi-F.fi);F.dt=F.ac=F.et=F.fi=F.vend=0;F.devido=cent(F.devido+imp);
  if(F.devido>=10){const v=Math.min(F.devido,Math.max(0,E.caixa));E.caixa=cent(E.caixa-v);F.devido=cent(F.devido-v);if(v>0){soma('impostos');soma('impostoTotal',v);E.ano.imposto+=v;evento('leao',{v,resta:F.devido});}}   // abaixo de R$ 10 acumula, como na vida real
}

/* ---------- 8. EXPERIÊNCIA E NÍVEL ---------- */
function nivel(xp=E.xp){let n=1;while(xp>=xpDoNivel(n)&&n<99){xp-=xpDoNivel(n);n++;}return{n,xp,falta:xpDoNivel(n),titulo:tituloNivel(n)};}
function ganharXP(x){const a=nivel().n;E.xp+=x;const b=nivel().n;if(b>a)evento('nivel',{n:b,abriu:Object.keys(LIBERA).filter(k=>LIBERA[k]>a&&LIBERA[k]<=b)});}
const liberado=k=>nivel().n>=(LIBERA[k]||0);
/* confere medalhas, insígnias e missões */
function conferir(){
  maximo('maxPat',pat());if(E.cotas)maximo('maxRent',rentab());
  for(const m of MEDALHAS)if(!E.medalhas[m.id]){const[f,t]=m.v();if(f>=t){E.medalhas[m.id]=E.t.d+1;evento('medalha',{m});ganharXP({bronze:15,prata:35,ouro:80,diamante:200}[m.metal]);}}
  for(const i of INSIGNIAS)if(!E.insignias[i.id]&&i.ok()){E.insignias[i.id]=1;evento('insignia',{i});}
  for(const x of E.missoes.l)if(!x.ok){const m=MISSOES.find(k=>k.id==x.id);if(est(m.k)-x.base>=m.n){x.ok=1;soma('missoes');depositar(m.r,'Missão');evento('missao',{m});ganharXP(m.xp);}}
}

/* ---------- 9. PRESENTE DIÁRIO E MISSÕES ---------- */
const temPresente=()=>E.login.data<hojeReal();             // só anda pra frente: voltar o relógio não adianta
const valorPresente=()=>{const s=proxSeq();return s%7==0?CONFIG.LOGIN_7_DIAS:CONFIG.LOGIN_DIARIO;};
function proxSeq(){const o=new Date();o.setDate(o.getDate()-1);const y=o.getFullYear()+'-'+String(o.getMonth()+1).padStart(2,'0')+'-'+String(o.getDate()).padStart(2,'0');return E.login.data==y?E.login.seq+1:1;}
function pegarPresente(){if(!temPresente())return 0;const v=valorPresente();E.login.seq=proxSeq();E.login.data=hojeReal();maximo('melhorLogin',E.login.seq);depositar(v,'Presente do dia');conferir();salvar();return v;}
function sortearMissoes(){const h=hojeReal();if(E.missoes.data==h)return;const r=rng(E.sem,...h.split('-').map(Number)),l=[...MISSOES];E.missoes={data:h,l:[]};while(E.missoes.l.length<3){const m=l.splice(Math.floor(r()*l.length),1)[0];E.missoes.l.push({id:m.id,base:est(m.k)});}salvar();}

/* ---------- 10. PAUSA PRA ESTUDO ---------- */
function checarCastigo(){
  if(E.castigo)return;const c=cota();if(c>E.cotaPico)E.cotaPico=c;
  if(pat()<5&&E.depositos>0)E.castigo={tipo:'quebrou',n:est('aulasTot')};
  else if(1-c/E.cotaPico>=.3)E.castigo={tipo:'queda',n:est('aulasTot'),q:(1-c/E.cotaPico)*100};
  if(E.castigo){E.ordens=[];evento('castigo',{});}
}
function sairDoCastigo(){if(!E.castigo||est('aulasTot')<=E.castigo.n)return false;const t=E.castigo.tipo;E.castigo=null;E.cotaPico=cota();soma('voltas');if(t=='quebrou'){depositar(CONFIG.RECOMECO,'Recomeço');E.cotaPico=cota();}conferir();salvar();evento('livre',{t});return true;}
function concluirAula(id){const nova=!E.aulas[id];E.aulas[id]=1;soma('aulasTot');if(nova)disciplina('aula');ganharXP(nova?40:6);conferir();salvar();return nova;}

/* ---------- 11. CALENDÁRIO DO JOGO ---------- */
const SEMANA=['segunda','terça','quarta','quinta','sexta'];
const diaSemana=d=>SEMANA[((d%5)+5)%5];
const hora=s=>{const m=Math.floor(s/60)+540;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};
const nomeDia=d=>d>=0?`dia ${d+1}`:`${-d} ${d==-1?'dia':'dias'} antes`;
