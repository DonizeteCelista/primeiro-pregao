/* Roda sozinho no GitHub, depois do "cap add android".
   Coloca o ícone do quati, trava a tela em pé e numera a versão. */
const fs=require('fs'),path=require('path');
const res='android/app/src/main/res', R='recursos/';
if(!fs.existsSync(res)){console.error('Pasta android não encontrada. Rode antes: npx cap add android');process.exit(1);}
/* 1. ícones: uma imagem grande, o Android reduz pros outros tamanhos */
for(const d of fs.readdirSync(res)){
  if(/^mipmap-.*dpi$/.test(d)&&d!='mipmap-anydpi-v26')for(const f of fs.readdirSync(path.join(res,d)))fs.unlinkSync(path.join(res,d,f));
  if(/^drawable/.test(d))for(const f of fs.readdirSync(path.join(res,d)))if(f=='splash.png')fs.unlinkSync(path.join(res,d,f));
}
const mx=res+'/mipmap-xxxhdpi/';fs.mkdirSync(mx,{recursive:true});
fs.copyFileSync(R+'icone-frente.png',mx+'ic_launcher_foreground.png');
fs.copyFileSync(R+'icone-192.png',mx+'ic_launcher.png');fs.copyFileSync(R+'icone-192.png',mx+'ic_launcher_round.png');
fs.writeFileSync(res+'/values/ic_launcher_background.xml','<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#FFBE45</color></resources>\n');
const adapt='<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>\n';
fs.mkdirSync(res+'/mipmap-anydpi-v26',{recursive:true});for(const n of['ic_launcher','ic_launcher_round'])fs.writeFileSync(`${res}/mipmap-anydpi-v26/${n}.xml`,adapt);
/* 2. tela de abertura: só a cor do jogo */
fs.mkdirSync(res+'/drawable',{recursive:true});fs.writeFileSync(res+'/drawable/splash.xml','<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android"><solid android:color="#16243F"/></shape>\n');
/* 3. tela sempre em pé */
const man='android/app/src/main/AndroidManifest.xml';let m=fs.readFileSync(man,'utf8');if(!m.includes('screenOrientation'))m=m.replace('<activity','<activity android:screenOrientation="portrait"');if(!m.includes('permission.VIBRATE'))m=m.replace('</manifest>','    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>');fs.writeFileSync(man,m);
/* 4. número da versão: cresce a cada APK, assim um instala por cima do outro */
const gr='android/app/build.gradle';let g=fs.readFileSync(gr,'utf8');const n=process.env.GITHUB_RUN_NUMBER||'1',v=require('../package.json').version;g=g.replace(/versionCode \d+/,`versionCode ${n}`).replace(/versionName "[^"]*"/,`versionName "${v}.${n}"`);fs.writeFileSync(gr,g);
console.log('Android pronto: versão',v+'.'+n);
