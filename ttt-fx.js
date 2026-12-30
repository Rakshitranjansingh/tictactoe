// TicTicTic shared sound + haptics for every game
(function(){
  let ctx=null;
  function ac(){
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!ctx)ctx=new AC();
      if(ctx.state==='suspended')ctx.resume();
      return ctx;
    }catch(e){return null;}
  }
  function tone(freq,dur,type,vol,delay){
    const c=ac();if(!c)return;
    const o=c.createOscillator(),g=c.createGain();
    o.type=type||'sine';o.frequency.value=freq;
    const t=c.currentTime+(delay||0);
    g.gain.setValueAtTime(vol||0.08,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.02);
  }
  window.tttSound={
    tap(){tone(660,0.07,'sine',0.05);},
    cowrie(){for(let k=0;k<6;k++)tone(1800+Math.random()*1400,0.05,'square',0.05,k*0.07+Math.random()*0.03);},
    move(){tone(440,0.09,'triangle',0.07);},
    capture(){tone(220,0.16,'sawtooth',0.09);tone(160,0.2,'sawtooth',0.07,0.08);},
    win(){[523,659,784,1046].forEach((f,i)=>tone(f,0.22,'triangle',0.1,i*0.13));},
    lose(){[392,330,262].forEach((f,i)=>tone(f,0.24,'triangle',0.09,i*0.15));}
  };
  window.tttBuzz=function(ms){try{navigator.vibrate&&navigator.vibrate(ms||40);}catch(e){}};
  document.addEventListener('click',e=>{
    if(e.target.closest('button,.card,.chip,.big-btn')){window.tttSound.tap();window.tttBuzz(15);}
  },true);
})();
