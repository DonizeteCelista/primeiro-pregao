/* =====================================================================
   DESENHO.JS  —  ferramentas de desenhar no gráfico
   Linha, linha horizontal, retângulo e seta. Cada desenho guarda o
   momento e o preço, então fica no lugar em qualquer tempo de gráfico.
   Salvo em E.desenhos[empresa] = [{t:tipo, p:[[momento,preço],...], c:cor, f:cor de dentro}]
   ===================================================================== */
/* a cor 0 acompanha o tema (escura no claro, clara no escuro) */
const CORES_DES=['var(--ink)','#e0483e','#f08a24','#d9ab00','#1f9d63','#1f9fb5','#3f6fe0','#8a55d6','#d6499b','#8a8a8f'];
const FERR=[['linha','tracoLinha','Linha'],['hor','tracoHor','Linha horizontal'],['ret','tracoRet','Retângulo'],['seta','tracoSeta','Seta']];
const DENTRO=.16;                                  // transparência da cor de dentro: as velas continuam aparecendo

/* ---------- 1. NO GRÁFICO: lugar, toque e pintura ---------- */
Object.assign(Grafico.prototype,{
  _ini(i){const v=this.velas[i];return v.d*SEG_DIA+(v.s||0);},
  _dur(){return this.tempo.dias?this.tempo.dias*SEG_DIA:this.tempo.s;},
  /* momento -> x na tela, e x -> momento (encaixa na vela mais perto) */
  _xDe(m){const n=this.velas.length,D=this._dur();let i;if(m>=this._ini(n-1))i=n-1+(m-this._ini(n-1))/D;else if(m<=this._ini(0))i=(m-this._ini(0))/D;
    else{let a=0,b=n-1;while(b-a>1){const k=(a+b)>>1;this._ini(k)<=m?a=k:b=k;}i=a+(m-this._ini(a))/(this._ini(b)-this._ini(a));}
    return this.W-this.EIXO-(n-1-this.off-i+.9)*this.larg;},
  _mDe(x){const n=this.velas.length,i=Math.round((x-(this.W-this.EIXO))/this.larg+n-1-this.off+.9);return i>n-1?this._ini(n-1)+(i-n+1)*this._dur():i<0?this._ini(0)+i*this._dur():this._ini(i);},
  _vDe(y){return Math.max(.01,cent(this.precoEm(y)));},
  /* cantos que dá pra puxar */
  _cantos(d){const q=d.p.map(([m,v])=>({x:this._xDe(m),y:this.y(v)}));if(d.t=='hor')return[];if(d.t=='ret')return[q[0],q[1],{x:q[0].x,y:q[1].y},{x:q[1].x,y:q[0].y}];return q;},
  desEm(p){for(let i=this.desenhos.length-1;i>=0;i--){const d=this.desenhos[i];if(d.t=='hor'){if(Math.abs(this.y(d.p[0][1])-p.y)<10)return d;continue;}
      const[a,b]=this._cantos(d);if(d.t=='ret'){const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);if(p.x<x0-9||p.x>x1+9||p.y<y0-9||p.y>y1+9)continue;if(d.f!=null||p.x<x0+9||p.x>x1-9||p.y<y0+9||p.y>y1-9)return d;continue;}
      const dx=b.x-a.x,dy=b.y-a.y,k=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(p.x-a.x-k*dx,p.y-a.y-k*dy)<11)return d;}return null;},
  _desPega(p){if(p.x>this.W-this.EIXO||p.y>this.topo+this.alt+8)return false;
    if(this.ferr){const q=[this._mDe(p.x),this._vDe(p.y)],d={t:this.ferr,p:[q],c:this.corDes,f:this.ferr=='ret'?this.dentroDes:null};if(d.t!='hor')d.p.push([...q]);this.desenhos.push(d);this.sel=d;this.arr={des:d,novo:1,k:1,ini:p};return true;}
    if(this.sel){const k=this._cantos(this.sel).findIndex(c=>Math.hypot(c.x-p.x,c.y-p.y)<16);if(k>=0){this.arr={des:this.sel,k,ini:p};return true;}}
    const d=this.desEm(p);this.sel=d;this.aoDes?.();if(!d)return false;
    this.arr={des:d,k:'tudo',ini:p,org:d.p.map(([m,v])=>[this._xDe(m),this.y(v)])};return true;},
  _desMove(p){const{des:d,k,ini,org}=this.arr;p={x:Math.min(p.x,this.W-this.EIXO-2),y:Math.max(this.topo-8,Math.min(this.topo+this.alt+4,p.y))};
    if(k=='tudo'){if(Math.hypot(p.x-ini.x,p.y-ini.y)<4&&!this.arr.foi)return;this.arr.foi=1;d.p=org.map(([x,y])=>[this._mDe(x+p.x-ini.x),this._vDe(y+p.y-ini.y)]);return;}
    if(Math.hypot(p.x-ini.x,p.y-ini.y)>6)this.arr.foi=1;const m=this._mDe(p.x),v=this._vDe(p.y);
    if(d.t=='hor')d.p[0]=[m,v];else if(k<2)d.p[k]=[m,v];else if(k==2){d.p[0][0]=m;d.p[1][1]=v;}else{d.p[1][0]=m;d.p[0][1]=v;}},
  /* soltou: um toque sem arrastar não vira desenho (menos a linha horizontal) */
  _desSolta(desiste){const{des:d,novo,foi}=this.arr;if(novo){if(desiste||(!foi&&d.t!='hor')){this.desenhos.splice(this.desenhos.indexOf(d),1);this.sel=null;if(!desiste)this.aoDes?.('curto');return;}this.ferr=null;}this.aoDes?.('salvar');},
  pintaDes(fase,area,base,C){if(!this.desenhos?.length)return;const x=this.x,cor=i=>i?CORES_DES[i]:C.ink;x.save();x.beginPath();x.rect(0,0,area,base);x.clip();x.lineCap='round';x.lineJoin='round';
    for(const d of this.desenhos){const q=d.p.map(([m,v])=>({x:this._xDe(m),y:this.y(v)})),[a,b]=q;
      if(fase=='fundo'){if(d.t=='ret'&&d.f!=null){x.fillStyle=cor(d.f);x.globalAlpha=DENTRO;x.fillRect(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(b.x-a.x),Math.abs(b.y-a.y));x.globalAlpha=1;}continue;}
      const sel=this.modoDes&&this.sel===d;x.strokeStyle=x.fillStyle=cor(d.c);x.lineWidth=sel?3:2;x.beginPath();
      if(d.t=='hor'){x.moveTo(0,a.y);x.lineTo(area,a.y);x.stroke();}
      else if(d.t=='ret'){x.strokeRect(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(b.x-a.x),Math.abs(b.y-a.y));}
      else{x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(d.t=='seta'&&Math.hypot(b.x-a.x,b.y-a.y)>3){const g=Math.atan2(b.y-a.y,b.x-a.x);x.beginPath();x.moveTo(b.x+Math.cos(g)*3,b.y+Math.sin(g)*3);for(const s of[2.62,-2.62])x.lineTo(b.x+Math.cos(g+s)*14,b.y+Math.sin(g+s)*14);x.closePath();x.fill();}}
      if(sel)for(const c of this._cantos(d)){x.fillStyle=C.bg;x.lineWidth=2;x.beginPath();x.rect(c.x-5,c.y-5,10,10);x.fill();x.stroke();}}
    x.restore();}
});

/* ---------- 2. BARRA DE FERRAMENTAS ---------- */
const Des={
  lista:a=>{E.desenhos=E.desenhos||{};return E.desenhos[a]=E.desenhos[a]||[];},
  abrir(sel=null){const g=Emp.g;if(!g||Emp.fase!='livre')return;g.modoDes=true;g.sel=sel;g.ferr=sel?null:'linha';this.pinta();
    if(!sel&&!E.est.desenhou)toast('Arraste no gráfico pra desenhar. Depois toque no desenho pra mover, mudar a cor ou apagar.',{i:'lapis',ms:5200});},
  fechar(){const g=Emp.g;if(!g||!g.modoDes)return;g.modoDes=false;g.ferr=g.sel=null;this.pinta();},
  pinta(){const g=Emp.g,l=$('#ferr');if(!g||!l)return;l.parentNode.classList.toggle('desenhando',!!g.modoDes);if(!g.modoDes){l.innerHTML='';return;}
    const d=g.sel,c=d?d.c:g.corDes,f=d?d.f:g.dentroDes;
    l.innerHTML=FERR.map(([k,i,n])=>`<button class="redondo ${g.ferr==k?'on':''}" data-a="ferr" data-k="${k}" aria-label="${n}" title="${n}" aria-pressed="${g.ferr==k}">${ic(i,21)}</button>`).join('')+`<button class="redondo" data-a="corDes" aria-label="Cores" title="Cores"><i class="amostra" style="border-color:${CORES_DES[c]}">${f!=null&&(!d||d.t=='ret')?`<i style="background:${CORES_DES[f]}"></i>`:''}</i></button><button class="redondo" data-a="apagaDes" aria-label="Apagar desenho" title="Apagar desenho">${ic('lixeira',21)}</button><button class="bt" data-a="fechaDes">Pronto</button>`;},
  cores(){const g=Emp.g,d=g.sel,c=d?d.c:g.corDes,f=d?d.f:g.dentroDes,nomes=['Padrão','Vermelho','Laranja','Amarelo','Verde','Azul-claro','Azul','Roxo','Rosa','Cinza'];
    const l=(k,at)=>CORES_DES.map((h,i)=>`<button class="${at===i?'on':''}" style="background:${h}" data-a="pegaCor" data-k="${k}" data-i="${i}" aria-label="${nomes[i]}" title="${nomes[i]}"></button>`).join('');
    folha(`<h1>Cores do desenho</h1><h3>Linha ou borda</h3><div class="cores">${l('c',c)}</div>${!d||d.t=='ret'?`<h3>Dentro do retângulo</h3><div class="cores">${l('f',f)}</div><button class="chip ${f==null?'on':''}" data-a="pegaCor" data-k="f" data-i="">Sem cor dentro</button><p class="peq mut">A cor de dentro fica transparente, pra você continuar vendo as velas.</p>`:''}<button class="bt" data-a="fecharFolha">Pronto</button>`);}
};
AC.desenhar=()=>Emp.g.modoDes?Des.fechar():Des.abrir();AC.fechaDes=()=>Des.fechar();
AC.ferr=d=>{const g=Emp.g;g.ferr=g.ferr==d.k?null:d.k;g.sel=null;Som.tocar('toque');Des.pinta();};
AC.corDes=()=>Des.cores();
AC.pegaCor=d=>{const g=Emp.g,v=d.i===''?null:+d.i;if(g.sel)g.sel[d.k]=v;g[d.k=='c'?'corDes':'dentroDes']=v;E.aj.corDes=g.corDes;E.aj.dentroDes=g.dentroDes;salvar();Des.cores();Des.pinta();};
AC.apagaDes=()=>{const g=Emp.g,l=g.desenhos;if(!l.length)return toast('Não há nenhum desenho neste gráfico.',{i:'lapis',ms:1800});
  if(!g.sel)return folha(`<h1>Apagar todos os desenhos?</h1><p>Pra apagar só um, feche esta janela e toque no desenho antes.</p><button class="bt cai" data-a="apagaTodos">Apagar todos</button><button class="bt calmo" data-a="fecharFolha">Cancelar</button>`);
  const d=g.sel,i=l.indexOf(d);l.splice(i,1);g.sel=null;salvar();Des.pinta();desfazer('Desenho apagado.',()=>{if(!l.includes(d))l.splice(i,0,d);});};
AC.apagaTodos=()=>{const l=Emp.g.desenhos,c=[...l];l.length=0;Emp.g.sel=null;salvar();fecharFolha();Des.pinta();desfazer('Desenhos apagados.',()=>l.push(...c));};
