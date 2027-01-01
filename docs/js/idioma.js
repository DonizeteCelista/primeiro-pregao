/* =====================================================================
   IDIOMA.JS  —  português, inglês e espanhol
   O jogo é escrito em português. Nos outros idiomas, este arquivo troca
   cada texto que aparece na tela pelo da pasta "idiomas".
   Nas traduções, # é um número ou valor e @ é o nome de uma empresa.
   ===================================================================== */
const IDIOMA=(()=>{let l=null;try{l=localStorage.getItem('pregao-idioma');}catch(e){}if(['pt','en','es'].includes(l))return l;const n=(navigator.language||'pt').slice(0,2);return n=='en'||n=='es'?n:'pt';})();
const LOC={pt:'pt-BR',en:'en-US',es:'es-AR'}[IDIOMA], VG=IDIOMA=='en'?'.':',';
const IDIOMAS={};                                  // preenchido pelos arquivos em js/idiomas
let tr=s=>s;
function ligarIdioma(){
  document.documentElement.lang=IDIOMA=='pt'?'pt-BR':IDIOMA;const L=IDIOMAS[IDIOMA];if(!L)return;
  /* 1. textos dos dados, na mesma ordem dos arquivos em português */
  const lista=(nome,pega)=>{const l=L[nome].trim().split('\n');let i=0;pega(()=>l[i++]);if(i!=l.length)console.warn('idioma',nome,i,l.length);};
  lista('empresas',n=>ATIVOS.forEach(A=>{A.desc=n();}));
  lista('setores',n=>Object.values(SETORES).forEach(s=>{s[0]=n();}));
  lista('curso',n=>{for(const m of CURSO){m.nome=n();m.desc=n();for(const a of m.aulas){a.t=n();a.p=a.p.map(()=>n());a.q.forEach(q=>{q[0]=n();q[1]=n().split(' | ');q[3]=n();});}PROVA_EXTRA[m.id].forEach(q=>{q[0]=n();q[1]=n().split(' | ');q[3]=n();});}});
  lista('noticias',n=>{for(const k in NOTICIAS)NOTICIAS[k]=NOTICIAS[k].map(()=>n());});
  lista('perfis',n=>Object.values(PERFIS).forEach(p=>{p.nome=n();p.frase=n();p.desc=n();}));
  lista('titulos',n=>TITULOS.forEach(t=>{t[1]=n();}));
  lista('medalhas',n=>MEDALHAS.forEach(m=>{[m.nome,m.desc]=n().split(' | ');}));
  lista('insignias',n=>INSIGNIAS.forEach(m=>{[m.nome,m.como]=n().split(' | ');}));
  lista('missoes',n=>MISSOES.forEach(m=>{m.txt=n();}));
  lista('dicionario',n=>{DICIONARIO.forEach(d=>{[d[0],d[1]]=n().split('|');});DICIONARIO.sort((a,b)=>a[0].localeCompare(b[0],IDIOMA));});
  lista('dicas',n=>DICAS.forEach((_,i)=>{DICAS[i]=n();}));
  lista('padroes',n=>PADROES.forEach(p=>{[p[0],p[2]]=n().split(' | ');}));
  /* 2. textos das telas */
  const D=new Map(L.telas.trim().split('\n').map(l=>l.split(' = '))),cache=new Map(),NUM=/[−+]?R\$[\s\u00a0]?\d(?:[\d.,]*\d)?|[−+]?\d(?:[\d.,:]*\d)?%?/g,EMP=new RegExp(ATIVOS.map(A=>A.nome).sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
  const regras=[...D].filter(([k])=>k.includes('*')).map(([k,v])=>[new RegExp('^'+k.split('*').map(x=>x.replace(/[.+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$'),v]);
  /* acha a tradução de um texto já sem números (#) e sem nomes (@); o * vale por qualquer pedaço */
  const acha=k=>{if(D.has(k))return D.get(k);for(const[re,v]of regras){const m=k.match(re);if(m){let i=1;return v.replace(/\*/g,()=>{const x=m[i++];return acha(x)??x;});}}return null;};
  const busca=s=>{if(D.has(s))return D.get(s);const ns=[],es=[],k=s.replace(NUM,m=>{ns.push(m);return'#';});let r=D.get(k);if(r==null)r=acha(k.replace(EMP,m=>{es.push(m);return'@';}));if(r==null)return null;let a=0,b=0;return r.replace(/#/g,()=>ns[a++]??'').replace(/@/g,()=>es[b++]??'');};
  tr=s=>{if(typeof s!='string'||!/[A-Za-zÀ-ú]{2}/.test(s))return s;let r=cache.get(s);if(r!==undefined)return r;const t=s.trim(),x=t.replace(/\s+/g,' '),m=busca(x);r=m==null?s:s.slice(0,s.indexOf(t))+m+s.slice(s.indexOf(t)+t.length);if(m==null&&window.FALTA)window.FALTA.add(x);if(cache.size>4000)cache.clear();cache.set(s,r);return r;};
  /* 3. traduz tudo que entra na tela, antes de aparecer */
  const pronto=new WeakMap(),no=n=>{const s=n.nodeValue;if(pronto.get(n)===s)return;const r=tr(s);pronto.set(n,r);if(r!==s)n.nodeValue=r;};
  const anda=e=>{if(e.nodeType==3){if(!e.parentElement?.closest('[translate=no],textarea,script,style'))no(e);return;}if(e.nodeType!=1||e.closest('[translate=no]'))return;
    const w=document.createTreeWalker(e,5,{acceptNode:n=>n.nodeType==1&&n.getAttribute('translate')=='no'?2:1});for(let n=w.currentNode;n;n=w.nextNode()){if(n.nodeType==3)no(n);else for(const a of['placeholder','aria-label','alt']){const v=n.getAttribute&&n.getAttribute(a);if(v){const r=tr(v);if(r!==v)n.setAttribute(a,r);}}}};
  new MutationObserver(l=>{for(const m of l){if(m.type=='characterData')anda(m.target);else m.addedNodes.forEach(anda);}}).observe(document.getElementById('app'),{subtree:true,childList:true,characterData:true});
  anda(document.getElementById('app'));
}
