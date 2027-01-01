/* =====================================================================
   TUTORIAL.JS  —  a primeira compra, na prática, em cerca de 1 minuto.
   O jogador faz tudo de verdade: compra, arrasta o stop e o alvo.
   ===================================================================== */
const Tut={on:false,t:null,passo:'',mexeu:{},
  comecar(){
    /* escolhe uma empresa calma que caiba no bolso */
    const ok=ATIVOS.filter(A=>A.id&&A.risco<=2&&A.setor!='fii'&&A.setor!='etf'&&!E.pos.some(p=>p.a==A.id)),l=ok.filter(A=>preco(A.id)*2<=livre()*.3);
    if(E.fechado||E.t.s>=27000){if(!E.fechado){E.t.s=SEG_DIA;E.fechado=true;}proximoDia();}
    const A=(l.length?l:ok).sort((a,b)=>preco(b.id)-preco(a.id))[0];
    if(!A||preco(A.id)>livre()*.95){ir('mercado');return toast('Falta dinheiro livre pra fazer o tutorial agora.');}
    festas.length=0;S.modo='dt';S.vel=E.aj.velDt;S.pausado=false;S.pilha=[['inicio',null],['mercado',null]];this.mexeu={};this.passo='';this.pedir=E.aj.pedirProtecao;E.aj.pedirProtecao=true;E.aj.tempoDia='5m';
    $('#toasts').innerHTML='';ir('empresa',A.id,false);this.on=true;this.t=setInterval(()=>this.ver(),120);this.ver();},
  parar(fim){if(!this.on)return;this.on=false;clearInterval(this.t);E.aj.pedirProtecao=this.pedir;const g=$('#tut');g.className='';g.innerHTML='';E.tut=1;salvar();
    if(fim){Som.tocar('nivel');const novo=!E.est.tut;soma('tut');folha(`<h1>Sua primeira operação está no ar</h1><p>Agora é acompanhar. Se o preço encostar no alvo ou no stop, ela se encerra sozinha. Pra sair antes, toque em <b>Vender</b>.</p><p>Repare que você usou só uma parte do dinheiro. Operações pequenas e com stop rendem mais XP.</p><button class="bt" data-a="fecharFolha">Acompanhar</button>`,{ao:()=>{if(novo)ganharXP(30);}});}},
  /* descobre em que passo está olhando a própria tela */
  ver(){if(!this.on)return;if(S.tela!='empresa')return this.parar();const f=$('#folha').classList.contains('on');let p,alvo,tx,bt='';
    if(f&&$('#folha [data-a=agora]')){p='agora';alvo='#folha [data-a=agora]';tx=['Compre no preço de agora','A outra opção espera o preço chegar onde você quiser.'];}
    else if(f&&$('#qok')){p='qtd';alvo='#qok';tx=['Confirme a compra','Já deixei uma quantidade pequena. Dá pra mudar, de 1 em 1.'];}
    else if(Emp.fase=='proteger'){
      if(!this.mexeu.stop){p='stop';tx=['Arraste o stop','Se o preço cair até a linha vermelha, você sai e perde só o combinado.'];bt='Está bom assim';}
      else if(!this.mexeu.alvo){p='alvo';tx=['Agora o alvo','Se o preço subir até a linha verde, você sai com lucro.'];bt='Está bom assim';}
      else{p='ok';alvo='#painel [data-a=protOk]';tx=['Confirme','Aqui embaixo está quanto você arrisca e quanto pode ganhar.'];}}
    else if(!f&&Emp.pos())return this.parar(true);
    else if(!f){p='comprar';alvo='#painel [data-a=entrar][data-d="1"]';tx=['Vamos fazer sua primeira compra','O gráfico está ao vivo. Toque em Comprar.'];}
    else return;
    const A=$('#app').getBoundingClientRect();let r;
    if(p=='stop'||p=='alvo'){const l=Emp['_'+p],c=$('.gra canvas').getBoundingClientRect();if(!l||l.yt==null)return;r={left:c.left+4,top:c.top+l.yt-18,width:Math.min(c.width-66,420),height:36};}
    else{const e=$(alvo);if(!e)return;r=e.getBoundingClientRect();}
    this.sel=alvo;const g=$('#tut');
    if(p!=this.passo){this.passo=p;g.className='on';g.innerHTML=`<div class="alvo"></div><div class="fala"><div><h2>${tx[0]}</h2><p>${tx[1]}</p></div><div class="lin entre"><button class="txtbt" data-a="tutSai">Pular tutorial</button>${bt?`<button class="bt" data-a="tutBom">${bt}</button>`:''}</div></div>`;}
    const a=g.firstChild,b=g.lastChild,y=r.top-A.top,x=r.left-A.left;Object.assign(a.style,{left:x+'px',top:y+'px',width:r.width+'px',height:r.height+'px'});
    const h=b.offsetHeight,cima=y-h-22,t=p=='stop'||p=='alvo'?(y>A.height*.42?70:Math.min(A.height-h-12,y+r.height+90)):cima>8?cima:y+r.height+22;b.style.top=Math.max(8,Math.min(A.height-h-8,t))+'px';
    if(A.width>700){const w=Math.min(450,A.width-28);b.style.left=Math.max(14,Math.min(A.width-w-14,x))+'px';b.style.right='auto';b.style.width=Math.min(w,340)+'px';}},
  /* durante o tutorial, só o botão da vez funciona */
  deixa(el){return el.closest('#tut')||(this.sel&&el.closest(this.sel))||(this.passo=='qtd'&&el.closest('#folha')&&!el.closest('[data-a=fecharFolha]'));}
};
AC.tutSai=()=>{Tut.parar();if(Emp.fase=='proteger')AC.protOk();fecharFolha();};
AC.tutBom=()=>{Tut.mexeu[Tut.passo]=1;Tut.ver();};
