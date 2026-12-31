/* SOM.JS — sonzinhos feitos na hora, sem nenhum arquivo de áudio */
const Som={ctx:null,
  nota(f,t=.12,quando=0,tipo='triangle',v=.12){try{this.ctx=this.ctx||new(window.AudioContext||window.webkitAudioContext)();const c=this.ctx;if(c.state=='suspended')c.resume();const o=c.createOscillator(),g=c.createGain(),i=c.currentTime+quando;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,i);g.gain.linearRampToValueAtTime(v,i+.01);g.gain.exponentialRampToValueAtTime(.0001,i+t);o.connect(g).connect(c.destination);o.start(i);o.stop(i+t+.02);}catch(e){}},
  tocar(n){if(E&&!E.aj.som)return;const N=this.nota.bind(this);
    ({toque:()=>N(620,.05,0,'sine',.05),compra:()=>{N(440,.1);N(660,.14,.08);},ganho:()=>{N(523,.12);N(659,.12,.1);N(784,.22,.2);},perda:()=>{N(330,.16);N(247,.26,.14);},nivel:()=>[523,659,784,1047].forEach((f,i)=>N(f,.22,i*.1)),medalha:()=>[784,988,1175].forEach((f,i)=>N(f,.2,i*.09,'sine')),certo:()=>{N(700,.1);N(930,.14,.08);},errado:()=>N(200,.25,0,'square',.05),sino:()=>{N(1200,.5,0,'sine',.1);N(1810,.4,0,'sine',.05);N(1200,.5,.35,'sine',.1);},aviso:()=>{N(520,.12);N(520,.12,.16);},moeda:()=>{N(988,.08,0,'square',.05);N(1319,.25,.08,'square',.05);}}[n]||(()=>{}))();},
  vibrar(ms=20){if(E&&E.aj.vibrar&&navigator.vibrate)try{navigator.vibrate(ms);}catch(e){}}
};
