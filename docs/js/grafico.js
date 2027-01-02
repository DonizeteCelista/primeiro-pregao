/* =====================================================================
   GRAFICO.JS  —  o gráfico de velas (canvas)
   Arrastar = andar no tempo. Pinça, rodinha do mouse ou + e − = zoom.
   As linhas (compra, stop, alvo) são arrastadas com o dedo.
   ===================================================================== */
class Grafico{
  constructor(cv){this.cv=cv;this.x=cv.getContext('2d');this.larg=8;this.off=0;this.linhas=[];this.velas=[];this.dedos=new Map();this.arr=null;this.mira=null;this.tempo=TEMPOS[1];this.aoMover=null;this.desenhos=[];this.ferr=this.sel=null;this.modoDes=false;this.corDes=6;this.dentroDes=6;
    this.ro=new ResizeObserver(()=>this.medir());this.ro.observe(cv);this.medir();this._ligar();}
  fim(){this.ro.disconnect();}
  medir(){const r=this.cv.getBoundingClientRect(),d=window.devicePixelRatio||1;this.W=r.width;this.H=r.height;this.cv.width=r.width*d;this.cv.height=r.height*d;this.x.setTransform(d,0,0,d,0,0);this.EIXO=58;this.PE=20;}
  zoom(f,cx=null){const area=this.W-this.EIXO,c=cx==null?area:cx,ant=this.larg;this.larg=Math.max(1.6,Math.min(46,this.larg*f));const pos=(area-c)/ant+this.off;this.off=Math.max(-3,pos-(area-c)/this.larg);if(cx==null)this.off=Math.max(this.off,0);}
  aoVivo(){this.off=0;}
  y(p){return this.topo+(this.max-p)/(this.max-this.min)*this.alt;}
  precoEm(y){return this.max-(y-this.topo)/this.alt*(this.max-this.min);}

  /* ---------- toque e mouse ---------- */
  _pt(e){const r=this.cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
  /* o dedo está no x de alguma linha? */
  _xEm(p){return this.linhas.find(l=>l.bx&&p.x>=l.bx-4&&p.x<=l.bx+30&&Math.abs(p.y-l.yt)<=17);}
  _linhaEm(p){let m=null,md=24;for(const l of this.linhas){if(!l.move)continue;const d=Math.abs((l.yt??this.y(l.preco))-p.y),e=p.x<150||p.x>this.W-this.EIXO?0:6;if(d+e<md){md=d+e;m=l;}}return m;}
  _ligar(){const c=this.cv;let seg;
    c.addEventListener('pointerdown',e=>{try{c.setPointerCapture(e.pointerId);}catch(_){}const p=this._pt(e);this.dedos.set(e.pointerId,p);this.mira=null;
      if(this.dedos.size==1){if(this.modoDes&&this._desPega(p))return;const fx=this._xEm(p);if(fx){this.arr={fechar:fx};return;}const l=this._linhaEm(p);if(l){this.arr={l,dy:this.y(l.preco)-p.y};Som.vibrar(12);if(this.aoPegar)this.aoPegar(l);}else{this.arr={x:p.x,off:this.off};clearTimeout(seg);seg=setTimeout(()=>{if(this.arr&&!this.arr.l&&!this.arr.foi){this.mira=p;this.arr={mira:true};}},380);}}
      else if(this.dedos.size==2){clearTimeout(seg);if(this.arr?.des)this._desSolta(true);const[a,b]=[...this.dedos.values()];this.arr={pinca:Math.hypot(a.x-b.x,a.y-b.y),larg:this.larg};}});
    c.addEventListener('pointermove',e=>{const p=this._pt(e);
      if(!this.dedos.has(e.pointerId)){if(e.pointerType=='mouse'){this.mira=p;c.style.cursor=this.modoDes?(this.ferr?'crosshair':this.desEm(p)?'move':'default'):this._xEm(p)?'pointer':this._linhaEm(p)?'ns-resize':'crosshair';}return;}
      this.dedos.set(e.pointerId,p);const a=this.arr;if(!a)return;if(a.des)return this._desMove(p);
      if(a.l){this._levar(p);}
      else if(a.pinca&&this.dedos.size==2){const[q,w]=[...this.dedos.values()],d=Math.hypot(q.x-w.x,q.y-w.y);this.zoom(a.larg*d/a.pinca/this.larg,(q.x+w.x)/2);}
      else if(a.mira)this.mira=p;
      else if(a.x!=null){if(Math.abs(p.x-a.x)>5){a.foi=true;clearTimeout(seg);}if(a.foi)this.off=Math.max(-3,Math.min(this.velas.length-5,a.off+(p.x-a.x)/this.larg));}});
    const sai=e=>{clearTimeout(seg);this.dedos.delete(e.pointerId);if(this.arr?.des){this._desSolta(e.type!='pointerup');this.arr=null;return;}
      if(!this.modoDes&&this.arr?.x!=null&&!this.arr.foi&&e.type=='pointerup'&&this.aoTocarDes){const d=this.desEm(this._pt(e));if(d)setTimeout(()=>this.aoTocarDes(d),0);}if(this.arr?.l&&this.aoSoltar)this.aoSoltar(this.arr.l);const fx=this.arr?.fechar;if(fx&&e.type=='pointerup'&&this._xEm(this._pt(e))===fx&&this.aoFechar)setTimeout(()=>this.aoFechar(fx),0);this.arr=null;if(e.pointerType!='mouse')this.mira=null;};
    c.addEventListener('pointerup',sai);c.addEventListener('pointercancel',sai);c.addEventListener('pointerleave',()=>{if(!this.dedos.size)this.mira=null;});
    c.addEventListener('wheel',e=>{e.preventDefault();if(Math.abs(e.deltaX)>Math.abs(e.deltaY))this.off=Math.max(-3,this.off-e.deltaX/this.larg);else this.zoom(e.deltaY<0?1.12:.89,this._pt(e).x);},{passive:false});
    c.addEventListener('dblclick',()=>{if(this.modoDes)return;this.larg=8;this.off=0;});}
  _levar(p){const l=this.arr.l;const y=Math.max(this.topo+4,Math.min(this.topo+this.alt-4,p.y+this.arr.dy));this.arr.p=p;let v=cent(this.precoEm(y));if(l.lim)v=l.lim(v);if(v<=0)v=.01;if(v!=l.preco){l.preco=v;if(this.aoMover)this.aoMover(l);}}

  /* ---------- desenho ---------- */
  desenhar(velas,op={}){
    this.velas=velas;const x=this.x,W=this.W,H=this.H;if(!(W>40))return;const css=getComputedStyle(document.documentElement),C=k=>css.getPropertyValue(k).trim();
    const cor={up:C('--up'),dn:C('--dn'),mut:C('--mut'),line:C('--line'),ink:C('--ink'),bg:C('--bg'),amb:C('--amb'),azul:C('--azul'),notx:C('--notx'),noamb:C('--noamb')};
    x.clearRect(0,0,W,H);const area=W-this.EIXO,n=velas.length;
    const temIfr=op.ifr,altIfr=temIfr?Math.min(70,H*.18):0;this.topo=14;this.alt=H-this.PE-this.topo-altIfr-(op.volume?H*.1:6);
    const fimI=Math.min(n-1,Math.floor(n-1-this.off)),qt=Math.ceil(area/this.larg)+1,iniI=Math.max(0,fimI-qt);
    const px=i=>area-(n-1-this.off-i+.9)*this.larg;
    /* escala */
    let mn=1e9,mx=-1e9,mv=0;for(let i=iniI;i<=fimI;i++){const v=velas[i];if(v.l<mn)mn=v.l;if(v.h>mx)mx=v.h;if(v.vol>mv)mv=v.vol;}
    const meio=(mn+mx)/2,fx0=Math.max(mx-mn,meio*.004);
    for(const l of this.linhas)if(l.foco||Math.abs(l.preco-meio)<fx0*2.2){mn=Math.min(mn,l.preco);mx=Math.max(mx,l.preco);}
    let fx=Math.max(mx-mn,meio*.004);mn-=fx*.1;mx+=fx*.1;
    if(this.arr?.l){/* arrastando: escala parada; se chegar na borda, abre espaço */const p=this.arr.p;if(p){const g=(this.max-this.min)*.012;if(p.y<this.topo+16){this.max+=g;this._levar(p);}if(p.y>this.topo+this.alt-16&&this.min>.02){this.min=Math.max(.01,this.min-g);this._levar(p);}}}
    else if(this.max==null||this.chave!=op.chave||Math.abs(mx-this.max)>fx*3){this.min=mn;this.max=mx;this.chave=op.chave;}else{this.min+=(mn-this.min)*.25;this.max+=(mx-this.max)*.25;}
    /* grade e preços */
    x.font='600 11px Gothic,sans-serif';x.textBaseline='middle';const br=(this.max-this.min)/5,pot=10**Math.floor(Math.log10(br)),pas=[1,2,5,10].map(k=>k*pot).find(k=>k>=br)||br,dec=op.dec??2;
    x.lineWidth=1;for(let p=Math.ceil(this.min/pas)*pas;p<this.max;p+=pas){const y=Math.round(this.y(p))+.5;if(y<8||y>this.topo+this.alt)continue;x.strokeStyle=cor.line;x.globalAlpha=.55;x.beginPath();x.moveTo(0,y);x.lineTo(area,y);x.stroke();x.globalAlpha=1;x.fillStyle=cor.mut;x.textAlign='left';x.fillText(p.toLocaleString(LOC,{minimumFractionDigits:dec,maximumFractionDigits:dec}),area+8,y);}
    /* datas */
    x.textAlign='center';let ux=-99;for(let i=iniI;i<=fimI;i++){const v=velas[i],a=velas[i-1],X=px(i);if(X<24||X>area-20||X-ux<74)continue;const novo=a&&a.d!=v.d;let t;if(this.tempo.dias)t=v.d<0?`−${-v.d}d`:tr(`dia ${v.d+1}`);else if(novo)t=tr(diaSemana(v.d)).slice(0,3)+(v.d<0?'':' '+(v.d+1));else if(v.s%3600==0||this.larg*(3600/this.tempo.s)<30)t=hora(v.s);else continue;if(this.tempo.dias&&i%Math.ceil(80/this.larg))continue;x.fillStyle=novo&&!this.tempo.dias?cor.ink:cor.mut;x.fillText(t,X,H-9);ux=X;if(novo&&!this.tempo.dias){x.strokeStyle=cor.line;x.setLineDash([2,4]);x.beginPath();x.moveTo(X-this.larg/2,this.topo);x.lineTo(X-this.larg/2,H-this.PE);x.stroke();x.setLineDash([]);}}
    x.save();x.beginPath();x.rect(0,0,area,H);x.clip();
    /* volume */
    const baseV=H-this.PE-altIfr;if(op.volume)for(let i=iniI;i<=fimI;i++){const v=velas[i],h=v.vol/mv*H*.12;x.fillStyle=v.c>=v.o?cor.up:cor.dn;x.globalAlpha=.28;x.fillRect(px(i)-this.larg*.36,baseV-h,Math.max(1,this.larg*.72),h);}x.globalAlpha=1;
    this.pintaDes('fundo',area,baseV,cor);
    /* velas ou linha */
    if(op.estilo=='linha'){x.beginPath();for(let i=iniI;i<=fimI;i++){const X=px(i),y=this.y(velas[i].c);i==iniI?x.moveTo(X,y):x.lineTo(X,y);}x.strokeStyle=cor.amb;x.lineWidth=2.200;x.lineJoin='round';x.stroke();x.lineTo(px(fimI),baseV);x.lineTo(px(iniI),baseV);x.closePath();x.fillStyle=cor.amb;x.globalAlpha=.1;x.fill();x.globalAlpha=1;}
    else for(let i=iniI;i<=fimI;i++){const v=velas[i],X=px(i),up=v.c>=v.o,lw=Math.max(1,this.larg*.68);x.fillStyle=x.strokeStyle=up?cor.up:cor.dn;x.lineWidth=this.larg>5?1.700:1;x.beginPath();x.moveTo(X,this.y(v.h));x.lineTo(X,this.y(v.l));x.stroke();const y1=this.y(Math.max(v.o,v.c)),h=Math.max(1.500,this.y(Math.min(v.o,v.c))-y1);if(lw>5){x.beginPath();x.roundRect(X-lw/2,y1,lw,h,0);x.fill();}else x.fillRect(X-lw/2,y1,lw,h);}
    /* médias e bandas */
    const media=(per,co,esp=1.800)=>{x.beginPath();let s=0,k=0;for(let i=Math.max(0,iniI-per);i<=fimI;i++){s+=velas[i].c;k++;if(k>per){s-=velas[i-per].c;k--;}if(k<per||i<iniI)continue;const X=px(i),y=this.y(s/per);x._m?x.lineTo(X,y):x.moveTo(X,y);x._m=1;}x._m=0;x.strokeStyle=co;x.lineWidth=esp;x.stroke();};
    if(op.medias){media(9,cor.azul);media(21,'#d77fd0');}
    if(op.bandas){for(const sg of[1,-1]){x.beginPath();let on=0;for(let i=Math.max(20,iniI);i<=fimI;i++){let s=0,q=0;for(let k=i-19;k<=i;k++){s+=velas[k].c;q+=velas[k].c**2;}const m=s/20,dp=Math.sqrt(Math.max(0,q/20-m*m)),y=this.y(m+sg*2*dp);on?x.lineTo(px(i),y):x.moveTo(px(i),y);on=1;}x.strokeStyle='#8f9bd8';x.lineWidth=1.300;x.stroke();}}
    /* IFR */
    if(temIfr){const y0=H-this.PE-altIfr+6,h=altIfr-8,Y=v=>y0+(100-v)/100*h;x.strokeStyle=cor.line;for(const g of[30,70]){x.setLineDash([3,3]);x.beginPath();x.moveTo(0,Y(g));x.lineTo(area,Y(g));x.stroke();}x.setLineDash([]);x.beginPath();let g=0,p=0,on=0;for(let i=Math.max(1,iniI-60);i<=fimI;i++){const d=velas[i].c-velas[i-1].c;g=(g*13+Math.max(0,d))/14;p=(p*13+Math.max(0,-d))/14;if(i<iniI)continue;const v=p+g?100*g/(g+p):50;on?x.lineTo(px(i),Y(v)):x.moveTo(px(i),Y(v));on=1;}x.strokeStyle='#e08bd0';x.lineWidth=1.600;x.stroke();x.fillStyle=cor.mut;x.textAlign='left';x.fillText(tr('Força (IFR)'),6,y0+6);}
    x.restore();this.pintaDes('frente',area,baseV,cor);
    /* linhas de ordem */
    const ys=[];for(const l of[...this.linhas].sort((a,b)=>b.preco-a.preco)){const y=this.y(l.preco);let yt=y;for(const o of ys)if(Math.abs(yt-o)<25)yt=o+25;ys.push(yt);l.yt=yt;this._linha(l,y,yt,area,dec,cor);}
    const ult=velas[n-1];this._etiqueta(ult.c,ult.c>=ult.o?cor.up:cor.dn,null,area,dec,true);   // preço vivo sempre por cima
    /* mira */
    if(this.mira&&!this.arr?.l&&!this.arr?.des&&!(this.modoDes&&!this.ferr)&&this.mira.x<area){const m=this.mira,i=Math.max(0,Math.min(n-1,Math.round((m.x-area)/this.larg+n-1-this.off+.9))),v=velas[i],X=px(i);x.strokeStyle=cor.mut;x.setLineDash([3,4]);x.lineWidth=1;x.beginPath();x.moveTo(X,0);x.lineTo(X,H-this.PE);x.moveTo(0,m.y);x.lineTo(area,m.y);x.stroke();x.setLineDash([]);if(m.y>this.topo&&m.y<this.topo+this.alt)this._etiqueta(this.precoEm(m.y),cor.mut,null,area,dec);
      const f=k=>k.toLocaleString(LOC,{minimumFractionDigits:dec,maximumFractionDigits:dec}),t=[(this.tempo.dias?tr(nomeDia(v.d)):tr(nomeDia(v.d))+', '+hora(v.s)),tr('Abriu')+` ${f(v.o)}`,tr('Máxima')+` ${f(v.h)}`,tr('Mínima')+` ${f(v.l)}`,tr('Fechou')+` ${f(v.c)}`];const bx=X>area/2?8:area-118;x.fillStyle=cor.bg;x.globalAlpha=.92;x.beginPath();x.roundRect(bx,18,110,86,0);x.fill();x.globalAlpha=1;x.strokeStyle=cor.line;x.stroke();x.textAlign='left';t.forEach((s,k)=>{x.fillStyle=k?cor.ink:cor.mut;x.fillText(s,bx+9,31+k*15.500);});}
  }
  _etiqueta(p,co,txt,area,dec,vivo){const x=this.x,y=this.y(p);if(vivo){x.strokeStyle=co;x.globalAlpha=.6;x.setLineDash([2,3]);x.lineWidth=1;x.beginPath();x.moveTo(0,y);x.lineTo(area,y);x.stroke();x.setLineDash([]);x.globalAlpha=1;}
    x.fillStyle=co;x.beginPath();x.roundRect(area+2,y-10,this.EIXO-4,20,0);x.fill();x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--notx');x.font='800 11.500px Gothic,sans-serif';x.textAlign='center';x.fillText(p.toLocaleString(LOC,{minimumFractionDigits:dec,maximumFractionDigits:dec}),area+this.EIXO/2,y+.5);x.font='600 11px Gothic,sans-serif';}
  _linha(l,y,yt,area,dec,cor){const x=this.x,co=cor[l.cor]||l.cor,pega=this.arr?.l===l;x.strokeStyle=co;x.lineWidth=pega?2.500:1.600;if(!l.move)x.setLineDash([5,5]);x.beginPath();x.moveTo(0,y);x.lineTo(area,y);x.stroke();x.setLineDash([]);
    x.font='700 12.500px Gothic,sans-serif';const t=tr(l.txt||''),w=x.measureText(t).width+(l.move?32:18)+(l.x?24:0),esc=0;
    x.fillStyle=co;x.beginPath();x.roundRect(6,yt-13,w,26,0);x.fill();x.fillStyle=l.cor=='amb'?cor.noamb:l.cor=='mut'?cor.bg:cor.notx;x.textAlign='left';x.fillText(t,l.move?28:15,yt+.5);
    l.bx=null;if(l.x){const X=6+w-15;l.bx=6+w-26;x.strokeStyle=l.cor=='amb'?cor.noamb:l.cor=='mut'?cor.bg:cor.notx;x.lineWidth=2.200;x.lineCap='round';x.globalAlpha=.35;x.beginPath();x.moveTo(X-11,yt-8);x.lineTo(X-11,yt+8);x.stroke();x.globalAlpha=1;x.beginPath();x.moveTo(X-4,yt-4);x.lineTo(X+4,yt+4);x.moveTo(X+4,yt-4);x.lineTo(X-4,yt+4);x.stroke();x.lineCap='butt';}
    if(l.move){x.globalAlpha=.75;for(let i=-1;i<2;i++)x.fillRect(12,yt+i*4.500-.8,10,1.700);x.globalAlpha=1;}
    if(!l.semPreco){x.fillStyle=co;x.beginPath();x.roundRect(area+2,y-10,this.EIXO-4,20,0);x.fill();x.fillStyle=l.cor=='amb'?cor.noamb:l.cor=='mut'?cor.bg:cor.notx;x.font='800 11.500px Gothic,sans-serif';x.textAlign='center';x.fillText(l.preco.toLocaleString(LOC,{minimumFractionDigits:dec,maximumFractionDigits:dec}),area+this.EIXO/2,y+.5);}}
}
