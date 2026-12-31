/* =====================================================================
   ONLINE.JS  —  ranking de verdade (Firebase) e novidades (GitHub)
   Se CONFIG.FIREBASE_URL estiver vazio, nada aqui é usado.
   Vai pra internet só: apelido, foto, insígnia, nível, xp, patrimônio
   e rendimento.
   ===================================================================== */
const Online={
  ligado:()=>!!(CONFIG.FIREBASE_URL&&CONFIG.FIREBASE_CHAVE),lista:null,erro:null,cache:0,
  async _json(u,o){const r=await fetch(u,o);if(!r.ok)throw new Error('HTTP '+r.status);return r.json();},
  /* cria uma identidade anônima, sem e-mail nem senha */
  async _ficha(){let a=null;try{a=JSON.parse(localStorage.getItem('pregao-ficha'));}catch(e){}
    if(a&&a.ate>Date.now()+60000)return a;
    if(a&&a.renova){const r=await this._json('https://securetoken.googleapis.com/v1/token?key='+CONFIG.FIREBASE_CHAVE,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.renova)});a={uid:r.user_id,ficha:r.id_token,renova:r.refresh_token,ate:Date.now()+r.expires_in*1000};}
    else{const r=await this._json('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+CONFIG.FIREBASE_CHAVE,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});a={uid:r.localId,ficha:r.idToken,renova:r.refreshToken,ate:Date.now()+r.expiresIn*1000};}
    localStorage.setItem('pregao-ficha',JSON.stringify(a));return a;},
  async enviar(){if(!this.ligado()||!E||!E.aj.online)return;const a=await this._ficha();const n=nivel();
    await this._json(`${CONFIG.FIREBASE_URL}/ranking/${a.uid}.json?auth=${a.ficha}`,{method:'PUT',body:JSON.stringify({nome:E.perfil.nome,avatar:E.perfil.avatar,insig:E.perfil.insig,nivel:n.n,xp:E.xp,pat:cent(pat()),rent:+rentab().toFixed(2),em:{'.sv':'timestamp'}})});this.uid=a.uid;},
  async buscar(campo){if(!this.ligado())return[];const r=await this._json(`${CONFIG.FIREBASE_URL}/ranking.json?orderBy="${campo}"&limitToLast=200`);
    return Object.entries(r||{}).map(([id,x])=>({id,nome:String(x.nome||'').slice(0,16),avatar:AVATARES[x.avatar]?x.avatar:'p1',insig:String(x.insig||''),nivel:+x.nivel||1,xp:+x.xp||0,pat:+x.pat||0,rent:+x.rent||0,eu:id==this.uid}));},
  /* novidades.json: {"aviso":"texto","presente":{"id":"natal","valor":20}} */
  async novidades(){if(!CONFIG.NOVIDADES_URL)return null;try{return await this._json(CONFIG.NOVIDADES_URL+'?t='+Math.floor(Date.now()/600000));}catch(e){return null;}}
};
/* Robôs da casa: sempre os mesmos 180, com pequenas mudanças a cada dia real */
function robos(){const l=[],usados={},hoje=Math.floor(Date.now()/864e5);for(let i=0;l.length<180;i++){const r=rng(4242,i);const nome=ROBO_A[Math.floor(r()*ROBO_A.length)]+' '+ROBO_B[Math.floor(r()*ROBO_B.length)];if(usados[nome])continue;usados[nome]=1;
  const f=r(),z=Math.sin(hoje*.21+i)*.03+Math.sin(hoje*.07+i*2)*.05,n=1+Math.floor(f**2.2*46),av=Object.keys(AVATARES);
  let xp=0;for(let k=1;k<n;k++)xp+=xpDoNivel(k);
  l.push({id:'r'+i,robo:true,nome,avatar:av[Math.floor(r()*av.length)],insig:n>=30?'n30':n>=20?'n20':n>=10?'n10':n>=5?'n5':'novato',nivel:n,xp:xp+Math.floor(r()*200),pat:cent((45+f**3*18000+r()*160)*(1+z)),rent:+((r()+r()+f-1.35)*42+z*60).toFixed(2)});}
  return l;}
