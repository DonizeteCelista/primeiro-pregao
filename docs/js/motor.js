/* =====================================================================
   MOTOR.JS  —  o "mundo" da bolsa
   O preço de cada empresa nasce de uma semente (número) guardada no
   perfil. Mesma semente = mesma história. Assim o jogo tem anos de
   gráfico pra 118 ativos sem ocupar espaço no celular.

   Um dia tem 8 horas = 28.800 segundos, com um preço a cada 5 segundos.
   ===================================================================== */
const SEG_DIA=28800, PASSO=5, NP=SEG_DIA/PASSO, HIST=420;   // HIST = dias de história antes do dia 1
const VOL=[.004,.0065,.011,.0165,.024,.034];                 // agito diário por nível de risco

/* ---------- 1. SORTEIO COM SEMENTE ---------- */
function rng(...p){let h=2166136261;for(const x of p){h^=x|0;h=Math.imul(h,16777619);h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;}
  return()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const gauss=r=>{let u=r();if(u<1e-9)u=1e-9;return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*r());};
const cent=x=>Math.round(x*100)/100;

/* como na bolsa de verdade: abertura bem agitada, meio do dia calmo, fechamento agitado de novo.
   FORCA_V12 é o desenho antigo: vale só pros dias que o jogador já tinha visto. */
const FORCA=new Float32Array(NP+1).map((_,p)=>.55+1.75*(1-p/NP)**5+1.05*(p/NP)**7);
const FORCA_V12=new Float32Array(NP+1).map((_,p)=>.75+1.1*(1-p/NP)**6+.6*(p/NP)**8);

const Motor={
  sem:1, leveDesde:0, forcaDesde:0, ult:-1, ab:[], fe:[], idio:[], mercI:[], mercG:[], setI:[], nots:[], divs:[],
  camM:new Map(), cam:new Map(), oh:new Map(),

  /* ---------- 2. COMEÇO: monta os anos de história ---------- */
  iniciar(sem,dia,leveDesde=0,forcaDesde=-9999){
    this.leveDesde=leveDesde;this.forcaDesde=forcaDesde;this.sem=sem;this.ult=-1;this.cam.clear();this.camM.clear();this.oh.clear();
    const n=ATIVOS.length;this.ab=ATIVOS.map(()=>[]);this.fe=ATIVOS.map(()=>[]);this.idio=ATIVOS.map(()=>[]);
    this.mercI=[];this.mercG=[];this.setI=[];this.nots=[];this.divs=[];
    this.logM=0;this.reg={ate:-1,mu:0};this.tr=ATIVOS.map(()=>({ate:-1,mu:0}));this.setK=Object.keys(SETORES);
    this.estender(dia);
  },
  /* cria os dias até "dia" (dia pode ser negativo: é o passado) */
  estender(dia){const fim=dia+HIST;while(this.ult<fim)this._novoDia(++this.ult);},

  _novoDia(i){
    const S=this.sem,rm=rng(S,777,i);
    /* 2a. humor geral: fases boas e ruins que duram semanas */
    if(i>this.reg.ate){const x=rm();this.reg={ate:i+20+Math.floor(rm()*70),mu:x<.55?.0011:x<.8?0:-.0016};}
    let mg=gauss(rm)*.003, mi=this.reg.mu+gauss(rm)*.0075-this.logM*.004;
    /* 2b. notícias do dia */
    const nt=[];const add=(min,tipo,alvo,imp,seg,txt)=>nt.push({min,tipo,alvo,imp,seg,txt,i,id:i*100+nt.length});
    const pick=a=>a[Math.floor(rm()*a.length)];
    if(rm()<.09){const b=rm()<.5;add(20+Math.floor(rm()*380),b?'geralBom':'geralRuim','m',(b?1:-1)*(.006+rm()*.016),rm()*.6-.1,pick(NOTICIAS[b?'geralBom':'geralRuim']));}
    if(rm()<.3){const b=rm()<.5,k=pick(this.setK.filter(s=>s!='etf'&&s!='novas'&&s!='fii'));add(15+Math.floor(rm()*400),b?'setorBom':'setorRuim',k,(b?1:-1)*(.006+rm()*.014),rm()*.7-.15,pick(NOTICIAS[b?'setorBom':'setorRuim']).replace('{s}',SETORES[k][0].toLowerCase()));}
    for(let a=1;a<ATIVOS.length;a++){const A=ATIVOS[a];if(A.setor=='etf'||A.setor=='fii')continue;
      if((i+a*11)%63==0){const b=rm()<.36+A.saude*.055;add(3+Math.floor(rm()*8),b?'lucroBom':'lucroRuim',a,(b?1:-1)*VOL[A.risco]*(.8+rm()*1.9),rm()*.8-.25,pick(NOTICIAS[b?'lucroBom':'lucroRuim']).replace('{e}',A.nome));}}
    const q=2+Math.floor(rm()*4);
    for(let k=0;k<q;k++){let a=1+Math.floor(rm()*(ATIVOS.length-1));const A=ATIVOS[a];if(A.setor=='etf'||A.setor=='fii')continue;if(nt.some(n=>n.alvo===a))continue;
      const boato=rm()<.22,b=rm()<(boato?.5:.38+A.saude*.04);const t=boato?(b?'boatoBom':'boatoRuim'):(b?'boa':'ruim');
      add(12+Math.floor(rm()*440),t,a,(b?1:-1)*VOL[A.risco]*(.6+rm()*1.5),boato?-.4-rm()*.65:rm()*.95-.2,pick(NOTICIAS[t]).replace('{e}',A.nome));}
    /* 2b-2. notícias do dia a dia: movem pouco ou nada. Têm sorteio próprio, pra não mexer na história de quem já joga */
    const rl=rng(S,555,i),ql=3+Math.floor(rl()*5);
    for(let k=0;k<ql;k++){const a=1+Math.floor(rl()*(ATIVOS.length-1)),A=ATIVOS[a],m=8+Math.floor(rl()*460),g=rl()<.22,im=(rl()-.5)*.5,l=NOTICIAS[g?'leveGeral':A.setor=='fii'?'leveFundo':'leve'],tx=l[Math.floor(rl()*l.length)];
      if(!g&&(A.setor=='etf'||nt.some(n=>n.alvo===a)))continue;nt.push({min:m,tipo:g?'leveGeral':'leve',alvo:g?'m':a,imp:i<this.leveDesde?0:g?im*.003:im*VOL[A.risco],seg:0,txt:tx.replace('{e}',A.nome),i,id:i*100+nt.length});}
    nt.sort((x,y)=>x.min-y.min);this.nots[i]=nt;
    this.mercG[i]=mg;this.mercI[i]=mi;
    const nm=nt.filter(n=>n.alvo==='m').reduce((s,n)=>s+n.imp*(1+n.seg),0);this.logM+=mg+mi+nm;
    const st={};for(const k of this.setK)st[k]=gauss(rm)*.004;this.setI[i]=st;
    /* 2c. cada empresa */
    const dv=[];
    for(let a=0;a<ATIVOS.length;a++){
      const A=ATIVOS[a],r=rng(S,a*31+5,i),v=VOL[A.risco],t=this.tr[a];
      if(i>t.ate){t.ate=i+10+Math.floor(r()*45);t.mu=A.indice||A.setor=='etf'?0:gauss(r)*v*.13;}
      const ant=i?this.fe[a][i-1]:A.preco;
      const justo=Math.log(A.preco)+(A.saude-3)*.00028*i+A.beta*this.logM*.8;
      const puxa=A.indice?0:(justo-Math.log(ant))*.012;
      const seg=A.indice?0:A.setor=='etf'?.25:1;               // cestas quase não têm vida própria
      const gap=A.beta*mg+gauss(r)*v*.28*seg;
      let id=(t.mu+puxa+gauss(r)*v*.85*seg)+(A.indice||A.setor=='etf'?0:st[A.setor]);
      let ab=ant*Math.exp(gap);
      /* dividendos: fundos pagam todo mês, empresas a cada 63 ou 126 dias */
      if(A.div>0){const f=A.setor=='fii'?21:A.div>=5?63:126;if(i>0&&(i+a*5)%f==0){const val=cent(ant*A.div/100*f/252);if(val>=.01){ab-=val;dv.push({a,val});}}}
      ab=Math.max(.05,A.indice?ab:cent(ab));this.ab[a][i]=ab;this.idio[a][i]=id;
      const tot=id+A.beta*mi+this._impacto(a,i,NP);
      const f=ab*Math.exp(tot);this.fe[a][i]=Math.max(.05,A.indice?f:cent(f));
    }
    this.divs[i]=dv;
  },
  /* efeito das notícias em log até o passo p */
  _impacto(a,i,p){let s=0;const A=ATIVOS[a];for(const n of this.nots[i]){const w=n.alvo===a?1:n.alvo===A.setor?(A.setor=='etf'?0:1):n.alvo==='m'?A.beta:0;if(!w)continue;
      const p0=n.min*12;if(p<=p0)continue;const k=Math.min(1,(p-p0)/72);s+=w*n.imp*(k*(2-k)+n.seg*(p-p0)/(NP-p0));}return s;},

  /* ---------- 3. CAMINHO DO PREÇO DENTRO DO DIA (5.761 pontos) ---------- */
  _camMerc(i){let c=this.camM.get(i);if(c)return c;c=new Float32Array(NP+1);this._ponte(c,rng(this.sem,991,i),.006,this.mercI[i],i);if(this.camM.size>120)this.camM.clear();this.camM.set(i,c);return c;},
  /* passeio aleatório que termina exatamente no fechamento sorteado (sorteio embutido, por velocidade) */
  _ponte(c,r,vol,alvo,i){const s=vol/Math.sqrt(NP)*2,F=i>=this.forcaDesde?FORCA:FORCA_V12;let x=0,mom=0,h=(r()*4294967296)|0;const q=1/4294967296;c[0]=0;
    for(let p=1;p<=NP;p++){h=(Math.imul(h,1664525)+1013904223)|0;const u1=(h>>>0)*q;h=(Math.imul(h,1664525)+1013904223)|0;const u2=(h>>>0)*q;h=(Math.imul(h,1664525)+1013904223)|0;const u3=(h>>>0)*q;
      const f=s*F[p];mom=mom*.985+(u1+u2-1)*1.22*f;x+=mom*.022+(u2+u3+u3-1.5)*.8*f;c[p]=x;}
    const d=alvo-x;for(let p=1;p<=NP;p++)c[p]+=d*p/NP;},
  caminho(a,i,guardar=true){const k=a*100000+i;let c=this.cam.get(k);if(c)return c;
    const A=ATIVOS[a],m=this._camMerc(i);c=new Float32Array(NP+1);
    if(!A.indice)this._ponte(c,rng(this.sem,a*17+3,i,42),VOL[A.risco]*.85*(A.setor=='etf'?.3:1),this.idio[a][i],i);
    const ab=this.ab[a][i],ns=this.nots[i].filter(n=>n.alvo===a||n.alvo==='m'||n.alvo===A.setor);
    const nmin=ns.length?ns[0].min*12:0;
    for(let p=0;p<=NP;p++){let l=c[p]+A.beta*m[p];if(ns.length&&p>=nmin)l+=this._impacto(a,i,p);const y=ab*Math.exp(l);c[p]=A.indice?y:Math.max(.05,Math.round(y*100)/100);}
    if(guardar)this.cam.set(k,c);return c;},
  limparDia(i){for(const k of this.cam.keys())if(k%100000!=i)this.cam.delete(k);},

  /* ---------- 4. CONSULTAS ---------- */
  preco(a,dia,s){const c=this.caminho(a,dia+HIST),p=Math.min(NP,s/PASSO),j=Math.floor(p);const v=j>=NP?c[NP]:c[j]+(c[j+1]-c[j])*(p-j);return ATIVOS[a].indice?v:cent(v);},
  fechAnt(a,dia){const i=dia+HIST-1;return i>=0?this.fe[a][i]:ATIVOS[a].preco;},
  varDia(a,dia,s){return(this.preco(a,dia,s)/this.fechAnt(a,dia)-1)*100;},
  /* abertura, máxima, mínima e fechamento de um dia inteiro já passado */
  ohlc(a,i){const k=a*100000+i;let o=this.oh.get(k);if(o)return o;
    if(i<HIST-60){const r=rng(this.sem,a,i,8),ab=this.ab[a][i],f=this.fe[a][i],v=VOL[ATIVOS[a].risco]*ab*.75;o=[ab,Math.max(ab,f)+v*r()*r()*1.6,Math.max(.05,Math.min(ab,f)-v*r()*r()*1.6),f];this.oh.set(k,o);return o;} // passado distante: conta rápida
    const c=this.caminho(a,i,false);let h=-1e9,l=1e9;for(let p=0;p<=NP;p++){const y=c[p];if(y>h)h=y;if(y<l)l=y;}o=[c[0],h,l,c[NP]];this.oh.set(k,o);return o;},
  volume(a,chave,o,c,h,l,u,tam){const r=rng(this.sem,a,chave,9)();const A=ATIVOS[a];return(.35+r*.7+Math.min(4,(h-l)/o/VOL[A.risco]*Math.sqrt(8/tam)*1.2))*(1+1.2*Math.abs(u-.5)*2)*tam;},
  proxBalanco(a,dia){const A=ATIVOS[a];if(A.setor=='etf'||A.setor=='fii')return null;const i=dia+HIST;return(63-((i+a*11)%63))%63;},
  proxDiv(a,dia){const A=ATIVOS[a];if(!(A.div>0))return null;const f=A.setor=='fii'?21:A.div>=5?63:126,i=dia+HIST;const d=(f-((i+a*5)%f))%f;return d==0?f:d;},
  noticiasAte(dia,s,qtd=40){const r=[];for(let i=dia+HIST;i>=0&&r.length<qtd;i--){const l=this.nots[i];for(let k=l.length-1;k>=0;k--){if(i==dia+HIST&&l[k].min*60>s)continue;r.push(l[k]);}}return r;}
};

/* ---------- 5. TEMPOS GRÁFICOS ---------- */
const TEMPOS=[{id:'1m',n:'1 min',s:60,d:2},{id:'5m',n:'5 min',s:300,d:8},{id:'15m',n:'15 min',s:900,d:20},{id:'30m',n:'30 min',s:1800,d:30},{id:'1h',n:'1 hora',s:3600,d:45},{id:'5h',n:'5 horas',s:18000,d:100},{id:'D',n:'Diário',dias:1},{id:'S',n:'Semanal',dias:5},{id:'M',n:'Mensal',dias:21}];
/* Monta as velas de um ativo. A última é a que está se formando. */
class Velas{
  constructor(a,tempo){this.a=a;this.t=TEMPOS.find(t=>t.id==tempo)||TEMPOS[1];this.v=[];this.dia=null;this.j=0;}
  _passado(dia){const i0=dia+HIST;this.v=[];const t=this.t;
    if(t.dias){let g=null;for(let i=0;i<i0;i++){const o=Motor.ohlc(this.a,i),k=Math.floor((i-HIST)/t.dias);if(!g||g.k!=k){g={k,o:o[0],h:o[1],l:o[2],c:o[3],d:i-HIST,s:0,vol:0};this.v.push(g);}else{g.h=Math.max(g.h,o[1]);g.l=Math.min(g.l,o[2]);g.c=o[3];}g.vol+=Motor.volume(this.a,i,o[0],o[3],o[1],o[2],.5,8);}
      this.base=g&&g.k==Math.floor(dia/t.dias)?{...this.v.pop()}:null;}
    else for(let i=Math.max(0,i0-t.d);i<i0;i++)this._doDia(i,NP);
    this.fixas=this.v.length;this.dia=dia;this.j=0;this.dh=-1e9;this.dl=1e9;}
  _doDia(i,ate){const c=Motor.caminho(this.a,i,i==this.dia+HIST),n=this.t.s/PASSO;for(let p=0;p<ate;p+=n)this.v.push(this._vela(c,i,p,Math.min(p+n,ate)));}
  _vela(c,i,p,f){let h=-1e9,l=1e9;for(let k=p;k<=f;k++){const y=c[k];if(y>h)h=y;if(y<l)l=y;}const o=c[p],cc=c[f],u=p/NP,tam=(f-p)*PASSO/3600;return{o,h,l,c:cc,d:i-HIST,s:p*PASSO,vol:Motor.volume(this.a,i*6000+p,o,cc,h,l,u,Math.max(.01,tam))};}
  /* devolve todas as velas até o instante (dia,s) */
  ate(dia,s){if(this.dia!==dia)this._passado(dia);const c=Motor.caminho(this.a,dia+HIST),pr=Motor.preco(this.a,dia,s),p=Math.min(NP,Math.floor(s/PASSO)),t=this.t;
    if(t.dias){for(;this.j<=p;this.j++){const y=c[this.j];if(y>this.dh)this.dh=y;if(y<this.dl)this.dl=y;}
      const h=Math.max(this.dh,pr),l=Math.min(this.dl,pr),b=this.base,vv=Motor.volume(this.a,dia+HIST,c[0],pr,h,l,.5,8)*Math.max(.02,s/SEG_DIA);
      this.v.length=this.fixas;this.v.push(b?{...b,h:Math.max(b.h,h),l:Math.min(b.l,l),c:pr,vol:b.vol+vv}:{o:c[0],h,l,c:pr,d:dia,s:0,vol:vv});return this.v;}
    const n=t.s/PASSO;let feitas=this.v.length-this.fixas-1;if(feitas<0)feitas=0;this.v.length=this.fixas+feitas;
    for(let q=feitas*n;;q+=n){if(q+n<=p&&q+n<NP){this.v.push(this._vela(c,dia+HIST,q,q+n));continue;}const x=this._vela(c,dia+HIST,q,Math.min(NP,Math.max(q,p)));x.c=pr;x.h=Math.max(x.h,pr);x.l=Math.min(x.l,pr);this.v.push(x);break;}
    return this.v;}
}
