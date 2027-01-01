// Floating rules (i) button for every TicTicTic game
(function(){
  const RULES={
    pachisi:['Pachisi — How to play','2–4 players, team or solo. Tap the cowries to throw: 6 open = 25, 1 open = 10, 0 open = 6, otherwise the open count. 6, 10 and 25 give a bonus turn.','Any throw can bring a horse out of the centre. Horses travel from the centre, out along their colour column, around the board, and back to the centre. Exact throw needed to enter.','Land on an opponent to capture them back to the centre. Castles (+) are safe. Two of your team on one square make a blockade.','Team mode: Yellow+Blue vs Red+Green. First team (or player) to bring all horses home wins.'],
    baghchal:['Bagh-Chal — How to play','Goats place 20 goats one by one; after each goat, a tiger moves. Then both move one step along the lines.','A tiger captures by jumping over a goat into an empty point.','Tigers win by capturing 5 goats. Goats win by trapping all 4 tigers so they cannot move.'],
    navakankari:['Navakankari — How to play','Each player has 9 pieces. First place them one by one on empty points.','Three of your pieces in a line is a mill (navakankari): remove one opponent piece. A piece inside a mill cannot be removed unless all opponent pieces are in mills.','Then move one step along a line. With only 3 pieces left, you may fly to any empty point.','Win by reducing your opponent below 3 pieces, or blocking all their moves.'],
    kattam:['Kattam Vilayattu — How to play','Each player has 9 pieces. First place them one by one on empty points.','Three of your pieces in a line: remove one opponent piece. A piece inside a line of three cannot be removed unless all opponent pieces are in lines.','Then move one step along a line. With only 3 pieces left, you may fly to any empty point.','Win by reducing your opponent below 3 pieces, or blocking all their moves.'],
    ashtachamma:['Ashta Chamma — How to play','Tap the cowries to throw: 1–4, or 8 when all are closed. Move one glowing pawn.','Pawns travel the outer ring, then the inner ring, then home to the centre. Exact throw needed to enter home.','Land on an opponent to capture them back to start and throw again. Throwing 8 also gives another throw. Cross (✕) squares are safe.','First to bring all 4 pawns home wins.'],
    slidepic:['SlidePic — How to play','Slide the tiles into the empty space to rebuild the picture. Fewer moves and less time means more score.','Play Together: same picture and shuffle for both friends. First to finish wins the level; the other gets points for correctly placed pieces. Both tap Ready for the next level.'],
    blockcrash:['Blockcrash — How to play','Two players share one board. Swap blocks to match 3 or more. Red player scores red blocks, Blue scores blue.','Match 4 to blast a row or column, match 5 to clear a colour. Big combos can freeze your opponent. Reach the round target or score more before time ends.'],
    arrow:['Arrow Escape — How to play','Tap an arrow. If no arrow blocks its path, it flies out of the board.','If blocked, it shakes and you lose 2 points. Clear all arrows to finish the level.','Faster finish and fewer wrong taps mean a bigger bonus. Score goes to the leaderboard.'],
    chain:['Chain Reaction — How to play','Tap a cell to add your orb. Corners hold 1 orb, edges 2, middle cells 3.','One more than the limit and the cell explodes into its neighbours, turning their orbs your colour. Explosions can chain!','Last colour left on the board wins.','Play online with a code or friends, add bots, or Pass & Play with 2-10 people on one phone. If someone leaves, the game stays saved and they can resume.'],
    connect4:['Connect 4 — How to play','Tap a column and your disc drops in.','First to connect 4 discs in a line — across, up-down, or diagonal — wins.','2 players play on a 7x6 board, 3-4 players on a bigger 9x7 board.','If someone leaves by mistake, the game stays saved. Others wait a bit, and the host can skip their turn after a minute. They can resume anytime.'],
    ticpic:['TicPic — How to play','One player draws the secret word, everyone else types guesses. Faster guess, more points.','The drawer also scores when someone guesses right. Each round is 60 seconds.','Everyone draws twice. Highest score at the end wins.'],
    sling:['Sling Puck — How to play','Fling your pucks through the centre gap to the opponent side. First to clear all pucks from your side wins the round. Both players tap Ready for the next round.']
  };
  const page=(location.pathname.split('/').pop()||'').replace('.html','');
  const r=RULES[page];
  if(!r)return;

  // Stylish uniform header: game logo + gradient name
  const LOGOS={
    sling:'<circle cx="20" cy="20" r="17" fill="#fef3c7"/><circle cx="14" cy="14" r="4" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="27" cy="27" r="4" fill="#111"/><line x1="6" y1="31" x2="34" y2="31" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>',
    blockcrash:'<rect x="4" y="4" width="14" height="14" rx="3" fill="#ef4444"/><rect x="22" y="4" width="14" height="14" rx="3" fill="#38bdf8"/><rect x="4" y="22" width="14" height="14" rx="3" fill="#facc15"/><rect x="22" y="22" width="14" height="14" rx="3" fill="#fb7185"/>',
    slidepic:'<rect x="4" y="4" width="15" height="15" rx="3" fill="#f59e0b"/><rect x="21" y="4" width="15" height="15" rx="3" fill="#38bdf8"/><rect x="4" y="21" width="15" height="15" rx="3" fill="#a855f7"/><rect x="21" y="21" width="15" height="15" rx="3" fill="none" stroke="#fff" stroke-dasharray="4 3" stroke-width="2"/>',
    pachisi:'<path d="M20 3 L25 15 L37 20 L25 25 L20 37 L15 25 L3 20 L15 15 Z" fill="#dc2626"/><circle cx="20" cy="20" r="5" fill="#facc15"/>',
    baghchal:'<circle cx="20" cy="20" r="17" fill="#f59e0b"/><path d="M10 12 L14 20 M20 8 L20 18 M30 12 L26 20" stroke="#111" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="25" r="2.4" fill="#111"/><circle cx="26" cy="25" r="2.4" fill="#111"/>',
    navakankari:'<rect x="5" y="5" width="30" height="30" fill="none" stroke="#fde68a" stroke-width="2.5"/><rect x="13" y="13" width="14" height="14" fill="none" stroke="#fde68a" stroke-width="2.5"/><circle cx="5" cy="5" r="4" fill="#f59e0b"/><circle cx="35" cy="35" r="4" fill="#fff"/>',
    kattam:'<rect x="5" y="5" width="30" height="30" fill="none" stroke="#fde68a" stroke-width="2.5"/><rect x="13" y="13" width="14" height="14" fill="none" stroke="#fde68a" stroke-width="2.5"/><circle cx="20" cy="5" r="4" fill="#facc15"/><circle cx="20" cy="35" r="4" fill="#fff"/>',
    ashtachamma:'<rect x="5" y="5" width="30" height="30" rx="4" fill="#fdf6e9"/><path d="M8 8 L14 14 M14 8 L8 14" stroke="#b91c1c" stroke-width="2.5"/><circle cx="20" cy="20" r="5" fill="#facc15"/><circle cx="29" cy="29" r="4" fill="#2563eb"/>',
    arrow:'<path d="M8 28 Q8 10 24 10 L30 10" stroke="#fbbf24" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 4 L36 10 L26 16 Z" fill="#fbbf24"/><path d="M32 18 Q32 34 18 34" stroke="#f472b6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 28 L10 34 L20 40 Z" fill="#f472b6"/>',
    chain:'<circle cx="12" cy="12" r="6" fill="#ef4444"/><circle cx="28" cy="12" r="6" fill="#3b82f6"/><circle cx="20" cy="22" r="7" fill="#f5c542"/><circle cx="10" cy="30" r="5" fill="#22c55e"/><circle cx="30" cy="30" r="5" fill="#a855f7"/>',
    connect4:'<rect x="4" y="6" width="32" height="28" rx="5" fill="#2563eb"/><circle cx="12" cy="14" r="4" fill="#ef4444"/><circle cx="20" cy="14" r="4" fill="#f5c542"/><circle cx="28" cy="14" r="4" fill="#141433"/><circle cx="12" cy="24" r="4" fill="#f5c542"/><circle cx="20" cy="24" r="4" fill="#ef4444"/><circle cx="28" cy="24" r="4" fill="#ef4444"/>',
    ticpic:'<rect x="3" y="5" width="34" height="25" rx="5" fill="#fff"/><path d="M8 24 Q15 12 22 20 T34 14" stroke="#0284c7" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M12 37 L22 29 L26 33 L17 39 Z" fill="#fb7185"/>'
  };
  const h1=document.querySelector('h1');
  if(h1&&LOGOS[page]){
    const name=h1.textContent.replace(/[^A-Za-z\- ]/g,'').trim();
    h1.innerHTML='<svg width="42" height="42" viewBox="0 0 40 40" style="vertical-align:-9px;margin-right:8px">'+LOGOS[page]+'</svg>'+
      '<span style="background:linear-gradient(90deg,#38bdf8,#facc15,#fb7185);-webkit-background-clip:text;background-clip:text;color:transparent">'+name+'</span>';
  }

  // Minimal landing: hide long description, join code behind "Have a code?"
  const lobby=document.getElementById('lobby');
  if(lobby){
    const desc=lobby.querySelector('p');if(desc)desc.style.display='none';
    const joinCode=document.getElementById('joinCode');
    const joinBtn=document.getElementById('joinBtn');
    if(joinCode&&joinBtn&&!document.getElementById('haveCodeLink')){
      const orDiv=[...lobby.children].find(el=>el.textContent.trim()==='— or —');
      if(orDiv)orDiv.style.display='none';
      const wrap=document.createElement('div');
      wrap.style.cssText='display:none;margin-top:12px';
      joinCode.parentNode.insertBefore(wrap,joinCode);
      wrap.appendChild(joinCode);wrap.appendChild(joinBtn);
      const link=document.createElement('a');
      link.id='haveCodeLink';link.href='#';link.textContent='Have a code?';
      link.style.cssText='display:block;margin-top:12px;color:#38bdf8;font-weight:700;text-decoration:none';
      wrap.parentNode.insertBefore(link,wrap);
      link.onclick=e=>{e.preventDefault();wrap.style.display=wrap.style.display==='none'?'block':'none';};
    }
  }

  // Resume after accidental close: remember last room, offer Resume on landing
  const roomParam=new URLSearchParams(location.search).get('room');
  if(roomParam)localStorage.setItem('tttLastRoom_'+page,roomParam);
  setInterval(()=>{const el=document.getElementById('roomCodeShow');if(el&&el.textContent.trim())localStorage.setItem('tttLastRoom_'+page,el.textContent.trim());},2000);
  const lastRoom=localStorage.getItem('tttLastRoom_'+page);
  if(lastRoom&&!roomParam&&lobby){
    const rb=document.createElement('button');
    rb.textContent='Resume Game '+lastRoom;
    rb.style.cssText='display:block;margin:12px auto 0;padding:13px 26px;border:none;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;cursor:pointer';
    rb.onclick=()=>{location.href=page+'.html?room='+lastRoom;};
    lobby.appendChild(rb);
  }
  const btn=document.createElement('button');
  btn.textContent='i';
  btn.setAttribute('aria-label','Game rules');
  btn.style.cssText='position:fixed;right:16px;bottom:162px;width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.6);background:linear-gradient(135deg,#38bdf8,#facc15 55%,#fb7185);color:#1e1b4b;font-size:1.3rem;font-weight:900;font-style:italic;cursor:pointer;z-index:55;box-shadow:0 6px 18px rgba(0,0,0,.45)';
  const pop=document.createElement('div');
  pop.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.72);display:none;align-items:center;justify-content:center;z-index:70;padding:20px';
  pop.innerHTML='<div style="background:#1e293b;border:1px solid rgba(255,255,255,.15);border-radius:24px;padding:24px;max-width:400px;width:100%;color:#fff;font-family:system-ui,sans-serif;max-height:82dvh;overflow:auto">'
    +'<h2 style="margin:0 0 12px">'+r[0]+'</h2>'
    +r.slice(1).map(p=>'<p style="color:#cbd5e1;line-height:1.55;margin:0 0 10px">'+p+'</p>').join('')
    +'<button id="rulesClose" style="background:#16a34a;color:#fff;border:none;border-radius:999px;padding:12px 26px;font-weight:800;cursor:pointer;margin-top:6px">Got it</button></div>';
  document.body.appendChild(btn);
  document.body.appendChild(pop);
  // Home button: no emoji, stacked above the i button on the right
  const home=document.querySelector('a[href*="index.html"]');
  if(home){
    home.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-label="Home"><path d="M3 11.5 L12 3 L21 11.5" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10 V20 H18 V10" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="10" y="14.5" width="4" height="5.5" rx="1" fill="#1e1b4b"/></svg>';home.setAttribute('aria-label','Home');
    home.style.cssText='box-sizing:border-box;padding:0;margin:0;position:fixed;right:16px;bottom:228px;z-index:55;width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:linear-gradient(135deg,rgba(56,189,248,.85),rgba(250,204,21,.85) 55%,rgba(251,113,133,.85));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 22px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none';
    home.style.setProperty('width','54px','important');home.style.setProperty('height','54px','important');home.style.setProperty('padding','0','important');home.style.setProperty('min-width','54px','important');home.style.setProperty('max-width','54px','important');home.style.setProperty('min-height','54px','important');home.style.setProperty('max-height','54px','important');home.style.setProperty('flex','none','important');
  }
  btn.onclick=()=>{pop.style.display='flex';};
  pop.onclick=e=>{if(e.target===pop)pop.style.display='none';};
  pop.querySelector('#rulesClose').onclick=()=>{pop.style.display='none';};
})();
