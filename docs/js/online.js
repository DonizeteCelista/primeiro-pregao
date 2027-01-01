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
  /* ---- conta Google (só na versão do navegador; precisa do Firebase, veja o LEIA-ME) ---- */
  podeGoogle:()=>!!(CONFIG.FIREBASE_CHAVE&&CONFIG.FIREBASE_DOMINIO)&&!window.Capacitor?.isNativePlatform?.()&&location.protocol.startsWith('http'),user:null,_auth:null,
  _script:u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>no(new Error('rede'));document.head.append(e);}),
  async abrirAuth(){if(this._auth)return this._auth;const b='https://www.gstatic.com/firebasejs/10.14.1/firebase-';if(!window.firebase){await this._script(b+'app-compat.js');await this._script(b+'auth-compat.js');}
    window.firebase.initializeApp({apiKey:CONFIG.FIREBASE_CHAVE,authDomain:CONFIG.FIREBASE_DOMINIO});this._auth=window.firebase.auth();await new Promise(r=>{const un=this._auth.onAuthStateChanged(u=>{this.user=u;un();r();});});return this._auth;},
  async entrarGoogle(){const a=await this.abrirAuth();const r=await a.signInWithPopup(new window.firebase.auth.GoogleAuthProvider());this.user=r.user;localStorage.setItem('pregao-google','1');return r.user;},
  async sairGoogle(){const a=await this.abrirAuth();await a.signOut();this.user=null;localStorage.removeItem('pregao-google');},
  async _salvoUrl(){return`${CONFIG.FIREBASE_URL}/salvos/${this.user.uid}.json?auth=${await this.user.getIdToken()}`;},
  async lerSalvo(){if(!this.user||!CONFIG.FIREBASE_URL)return null;return this._json(await this._salvoUrl());},
  /* não grava por cima de um jogo mais avançado, feito em outro aparelho */
  async mandarSalvo(forca){if(!this.user||!E||!CONFIG.FIREBASE_URL)return;if(!forca){const n=await this.lerSalvo();if(n&&n.xp>E.xp)return;}await this._json(await this._salvoUrl(),{method:'PUT',body:JSON.stringify({xp:E.xp,em:{'.sv':'timestamp'},dados:JSON.stringify(E)})});},
  async _ficha(){if(this.user)return{uid:this.user.uid,ficha:await this.user.getIdToken()};let a=null;try{a=JSON.parse(localStorage.getItem('pregao-ficha'));}catch(e){}
    if(a&&a.ate>Date.now()+60000)return a;
    if(a&&a.renova){const r=await this._json('https://securetoken.googleapis.com/v1/token?key='+CONFIG.FIREBASE_CHAVE,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.renova)});a={uid:r.user_id,ficha:r.id_token,renova:r.refresh_token,ate:Date.now()+r.expires_in*1000};}
    else{const r=await this._json('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+CONFIG.FIREBASE_CHAVE,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});a={uid:r.localId,ficha:r.idToken,renova:r.refreshToken,ate:Date.now()+r.expiresIn*1000};}
    localStorage.setItem('pregao-ficha',JSON.stringify(a));return a;},
  async enviar(){if(!this.ligado()||!E||!E.aj.online)return;const a=await this._ficha();const n=nivel();
    await this._json(`${CONFIG.FIREBASE_URL}/ranking/${a.uid}.json?auth=${a.ficha}`,{method:'PUT',body:JSON.stringify({nome:E.perfil.nome,avatar:E.perfil.avatar,insig:E.perfil.insig,nivel:n.n,xp:E.xp,pat:cent(pat()),rent:+rentab().toFixed(2),disc:Math.round(E.disc),em:{'.sv':'timestamp'}})});this.uid=a.uid;},
  async buscar(campo){if(!this.ligado())return[];const r=await this._json(`${CONFIG.FIREBASE_URL}/ranking.json?orderBy="${campo}"&limitToLast=200`);
    return Object.entries(r||{}).map(([id,x])=>({id,nome:String(x.nome||'').slice(0,16),avatar:avOk(x.avatar)?x.avatar:'v0010000000',insig:String(x.insig||''),nivel:+x.nivel||1,xp:+x.xp||0,pat:+x.pat||0,rent:+x.rent||0,disc:+x.disc||0,eu:id==this.uid}));},
  /* novidades.json: {"aviso":"texto","presente":{"id":"natal","valor":20}} */
  async novidades(){if(!CONFIG.NOVIDADES_URL)return null;try{return await this._json(CONFIG.NOVIDADES_URL+'?t='+Math.floor(Date.now()/600000));}catch(e){return null;}}
};
/* Adversários simulados: 180, sempre os mesmos, com pequenas mudanças a cada dia real */
function robos(){const l=[],usados={},hoje=Math.floor(Date.now()/864e5);for(let i=0;l.length<180;i++){const r=rng(9177,i),nome=fazNick(r);if(nome.length<4||usados[nome])continue;usados[nome]=1;
  const f=r(),z=Math.sin(hoje*.21+i)*.03+Math.sin(hoje*.07+i*2)*.05,n=1+Math.floor(f**2.2*46);let xp=0;for(let k=1;k<n;k++)xp+=xpDoNivel(k);
  l.push({id:'r'+i,robo:true,nome,avatar:avSorteia('mfn'[Math.floor(r()*3)],r),insig:n>=30?'n30':n>=20?'n20':n>=10?'n10':n>=5?'n5':'novato',nivel:n,xp:xp+Math.floor(r()*200),pat:cent((45+f**3*18000+r()*160)*(1+z)),rent:+((r()+r()+f-1.35)*42+z*60).toFixed(2),disc:Math.round(Math.min(99,18+f*55+r()*30))});}
  return l;}
