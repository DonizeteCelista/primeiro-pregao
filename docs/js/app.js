/* =====================================================================
   APP.JS  —  liga tudo: cliques, avisos do jogo e o tempo correndo
   ===================================================================== */
/* ---------- 1. AVISOS QUE VÊM DA CONTA ---------- */
ouvintes.push((t,d)=>{
  const nome=a=>ATIVOS[a].nome,quieto=S.pulando;
  if(t=='erro'||t=='aviso')toast(d.txt);
  if(t=='compra'){Som.tocar('compra');Som.vibrar(25);if(d.via=='agora')toast(`${d.q} de ${nome(d.p.a)} a ${R$(d.pr)}`,{b:d.p.dir>0?'Comprado':'Aposta feita',i:'certo',ms:1900});}
  if(t=='venda'&&d.h.motivo=='manual'&&d.x>1)toast(`+${d.x} XP`,{i:'estrela',ms:1300});
  if(t=='disparo'){if(E.aj.pausarEvento||S.vel>=300){parar=true;S.parou=true;if(E.aj.pausarEvento&&!quieto){S.pausado=true;pintaPlay();}}
    if(d.tipo=='ordem'){const p=E.pos.find(p=>p.a==d.a);if(p)toast(`${p.dir>0?'Você comprou':'Aposta aberta em'} ${nome(d.a)} no preço que escolheu.`,{b:'Sua ordem aconteceu',i:'relogio',ms:6000,a:'abrePos',d:{id:p.id}});if(S.tela=='empresa'&&Emp.a==d.a&&p){if(E.aj.pedirProtecao&&!quieto&&!p.stop&&Emp.fase=='livre')proteger(p);else if(Emp.fase=='livre')Emp.painel();}}
    else{if(S.tela=='empresa'&&Emp.a==d.a){Emp.fase='livre';Emp.painel();}const h=d.h;if($('#folha').classList.contains('on')||quieto)toast(`${nome(d.a)}: ${R$(h.lucro,1)}`,{b:{stop:'Stop acionado',alvo:'Alvo alcançado',fim:'Fim do Bate-volta',margem:'Aposta encerrada'}[d.tipo],i:d.tipo=='alvo'?'alvo':'escudo',ms:6000,a:'anotar',d:{id:h.id}});else contarVenda(h);}
    if(JOGO.includes(S.tela)&&!quieto&&S.tela!='empresa')atualizar(true);}
  if(t=='alerta'){parar=true;S.parou=true;S.pausado=true;pintaPlay();for(const k in E.riscos)E.riscos[k].forEach(r=>{if(r.al==d.al.id)delete r.al;});Som.tocar('aviso');toast(`Chegou em ${R$(d.al.preco)}`,{b:nome(d.al.a),i:'sino',ms:6000,a:'empresa',d:{id:d.al.a}});}
  if(t=='noticia'&&!quieto&&S.vel<1800){const a=d.n.alvo,tenho=typeof a=='number'&&(E.pos.some(p=>p.a==a)||(S.tela=='empresa'&&Emp.a==a));if(tenho||a==='m')toast(d.n.txt,{i:'noticia',ms:5200,a:'noticia',d:{id:d.n.id}});if(S.tela=='noticias'&&!$('#folha').classList.contains('on'))T.noticias();}
  if(t=='dividendo'){Som.tocar('moeda');toast(`Caiu ${R$(d.v)} na sua conta.`,{b:'Dividendos',i:'coracao',ms:4200});}
  if(t=='leao')toast(`Imposto de ${R$(d.v)} pago.${d.resta?` Faltam ${R$(d.resta)} pro mês que vem.`:''}`,{b:'O Leão passou',i:'leao',ms:5200});
  if(t=='missao'){Som.tocar('medalha');toast(`${d.m.txt}: ${R$(d.m.r)} na conta.`,{b:'Missão cumprida',i:'missao',ms:4200});}
  if(t=='medalha'){Som.tocar('medalha');toast(d.m.desc,{b:`Medalha: ${d.m.nome}`,i:medalha(d.m.icone,d.m.metal,38),ms:4200,a:'verMed',d:{id:d.m.id}});}
  if(t=='insignia'&&d.i.id!='novato')toast('Escolha qual usar em Conquistas.',{b:`Insígnia: ${d.i.nome}`,i:insignia(d.i.id,32),ms:4200});
  if(t=='nivel'){Som.tocar('nivel');const N={media:'Médias no gráfico',ifr:'Força (IFR) no gráfico',bandas:'Bandas no gráfico',vendido:'Apostar na queda'};festa(`<div style="display:grid;justify-items:center;gap:8px;text-align:center">${bicho(E.perfil.avatar,120)}<h1 style="font-size:2rem">Nível ${d.n}</h1><p class="licao">Agora você é <b>${tituloNivel(d.n)}</b>.</p></div>${d.abriu.length?`<div class="caixa"><h3>Você liberou</h3>${d.abriu.map(k=>`<p>${N[k]}</p>`).join('')}</div>`:''}<button class="bt" data-a="fecharFolha">Continuar</button>`);}
  if(t=='castigo'){S.pausado=true;S.parou=true;parar=true;festas.unshift(cartaoCastigo());setTimeout(()=>{if(S.tela=='empresa')Emp.painel();if(!$('#folha').classList.contains('on'))proximaFesta();},50);}
  if(t=='fimDia'){S.fim=d;if(!quieto){if(S.vel>=7200)proximoDia();else resumoDia();}Online.enviar().catch(()=>{});}
  if(t=='novoDia'&&S.tela=='mercado'&&!quieto)listar();
});
function cartaoCastigo(){const c=E.castigo;if(!c)return'';return`<div style="display:grid;justify-items:center">${bicho('coruja',110)}</div><h1 class="meio">${c.tipo=='quebrou'?'O dinheiro acabou':'Hora de treinar um pouco'}</h1><p class="meio">${c.tipo=='quebrou'?'Acontece com quase todo mundo que começa. Aqui custou só dinheiro de mentira.':`Suas escolhas perderam ${Math.round(c.q)}% desde o melhor momento. Os bons param aqui, antes que piore.`}</p><p class="meio mut">Conclua uma aula com as perguntas e você volta a comprar${c.tipo=='quebrou'?`, com ${R$(CONFIG.RECOMECO)} de recomeço`:''}. Vender continua liberado.</p><button class="bt" data-a="aulaDireta" data-id="${aulaSugerida()}">Fazer uma aula agora</button><button class="bt calmo" data-a="fecharFolha">Depois</button>`;}
/* sugere primeiro proteção e cabeça fria, depois a primeira que faltar */
function aulaSugerida(){for(const m of['m4','m9','m6','m3','m5','m1','m2','m7','m8','m10'])for(let i=0;i<4;i++)if(!E.aulas[m+'-'+i])return m+'-'+i;return'm4-'+Math.floor(Math.random()*4);}
AC.verCastigo=()=>E.castigo&&folha(cartaoCastigo());

/* ---------- 2. CLIQUES ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled){if(e.target.id=='folha'&&!S.travado)fecharFolha();return;}const f=AC[b.dataset.a];if(f){if(b.matches('.chip,.item,.bt,.op,.grade button'))Som.tocar('toque');f(b.dataset,b);}});
document.addEventListener('keydown',e=>{if(e.key=='Escape')voltar();if(e.key==' '&&JOGO.includes(S.tela)&&!/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)){e.preventDefault();AC.play();}});

/* ---------- 3. O TEMPO ---------- */
let antes=0,ultTexto=0,ultSalvo=0;
function quadro(agora){
  requestAnimationFrame(quadro);const dt=Math.min(.25,(agora-antes)/1000);antes=agora;if(!E||!JOGO.includes(S.tela))return;
  /* o tempo só anda com a tela livre: nada muda enquanto você decide */
  const livreTela=!$('#folha').classList.contains('on')&&!$('#guia').classList.contains('on')&&!(S.tela=='empresa'&&Emp.fase=='proteger');
  if(!S.pausado&&livreTela&&!E.fechado)passarTempo(dt*S.vel);
  if(S.tela=='empresa')Emp.quadro();
  if(agora-ultTexto>(S.tela=='mercado'?500:200)){ultTexto=agora;atualizar();}
  if(agora-ultSalvo>8000){ultSalvo=agora;salvar();}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)salvar();});window.addEventListener('pagehide',()=>salvar());

/* ---------- 4. LIGAR O JOGO ---------- */
(async()=>{
  carregar();if(E)sortearMissoes();tema();T.inicio();$('#app').classList.add('cheia');requestAnimationFrame(quadro);
  document.fonts?.ready.then(()=>S.tela=='inicio'&&T.inicio());
  const P=window.Capacitor?.Plugins;if(P?.App)P.App.addListener('backButton',()=>{if(!voltar())P.App.exitApp();});   // botão voltar do Android
  if(E)Online.enviar().catch(()=>{});
  const n=await Online.novidades();if(n&&E){if(typeof n.aviso=='string'&&n.aviso&&E.ultAviso!=n.aviso){E.ultAviso=n.aviso;festa(`<h1>Novidade</h1><p class="licao">${esc(n.aviso)}</p><button class="bt" data-a="fecharFolha">Entendi</button>`);}
    const p=n.presente;E.pegos=E.pegos||{};if(p&&p.id&&p.valor>0&&p.valor<=500&&!E.pegos[p.id]){E.pegos[p.id]=1;depositar(+p.valor,'Presente');toast(`${R$(+p.valor)} de presente na sua conta.`,{i:'presente',ms:5000});}salvar();}
})();
