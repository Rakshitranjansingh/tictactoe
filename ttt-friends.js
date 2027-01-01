// TicTicTic friends widget: floating icon + popup, online first, play together invites
(function(){
  function myCode(){
    let c=localStorage.getItem('tttFriendCode');
    if(!c){
      c='TTT-'+Math.random().toString(36).slice(2,6).toUpperCase();
      localStorage.setItem('tttFriendCode',c);
    }
    return c;
  }
  window.tttMyCode=myCode;
  async function api(path,opts){
    const r=await fetch(TTT_DB_URL+'/rest/v1/'+path,{...opts,headers:{...tttHeaders(),...(opts&&opts.headers)}});
    if(!r.ok)throw new Error(path+' '+r.status);
    const t=await r.text();return t?JSON.parse(t):null;
  }
  window.tttApi=api;
  async function heartbeat(){
    try{
      const rows=await api('ttt_players?device_id=eq.'+encodeURIComponent(tttDeviceId()),{method:'PATCH',
        headers:{Prefer:'return=representation'},
        body:JSON.stringify({friend_code:myCode(),name:tttPlayerName(),last_seen_at:new Date().toISOString()})});
      if(!rows||!rows.length){
        await api('ttt_players',{method:'POST',body:JSON.stringify({device_id:tttDeviceId(),friend_code:myCode(),name:tttPlayerName(),last_seen_at:new Date().toISOString()})});
      }
    }catch(e){}
  }
  // invite link: ?friend=CODE adds that friend
  async function handleInviteLink(){
    const code=new URLSearchParams(location.search).get('friend');
    if(code&&code!==myCode())await addFriend(code.trim().toUpperCase());
  }
  async function addFriend(code){
    if(!code||code===myCode())return false;
    let name=code;
    try{
      const rows=await api('ttt_players?friend_code=eq.'+encodeURIComponent(code)+'&select=name');
      if(rows&&rows[0])name=rows[0].name;
    }catch(e){}
    const rows=[
      {owner_code:myCode(),friend_code:code,friend_name:name,status:'accepted'},
      {owner_code:code,friend_code:myCode(),friend_name:tttPlayerName(),status:'accepted'}
    ];
    await api('ttt_friends?on_conflict=owner_code,friend_code',{method:'POST',
      headers:{'Prefer':'resolution=merge-duplicates'},body:JSON.stringify(rows)});
    return true;
  }
  async function loadFriends(){
    const rows=await api('ttt_friends?owner_code=eq.'+encodeURIComponent(myCode())+
      '&status=eq.accepted&select=friend_code,friend_name');
    if(!rows||!rows.length)return[];
    const codes=rows.map(r=>r.friend_code);
    let players=[];
    try{
      players=await api('ttt_players?friend_code=in.('+codes.map(encodeURIComponent).join(',')+
        ')&select=friend_code,name,last_seen_at');
    }catch(e){}
    const byCode={};players.forEach(p=>byCode[p.friend_code]=p);
    return rows.map(r=>{
      const p=byCode[r.friend_code];
      const online=p&&p.last_seen_at&&(Date.now()-new Date(p.last_seen_at).getTime()<90000);
      return{code:r.friend_code,name:(p&&p.name)||r.friend_name||r.friend_code,online:!!online};
    }).sort((a,b)=>(b.online-a.online)||a.name.localeCompare(b.name));
  }
  async function loadInvites(){
    try{
      return await api('ttt_invites?to_code=eq.'+encodeURIComponent(myCode())+
        '&status=eq.pending&select=*&order=created_at.desc&limit=5')||[];
    }catch(e){return[];}
  }
  async function playTogether(friend){
    const room='R'+Math.random().toString(36).slice(2,8).toUpperCase();
    const seed=Math.floor(Math.random()*1000000);
    await api('ttt_rooms',{method:'POST',body:JSON.stringify({
      room_code:room,game:(window.TTT_GAME||'slidepic'),host_code:myCode(),status:'waiting',seed:seed,
      config:{size:3}})});
    await api('ttt_room_players',{method:'POST',body:JSON.stringify({
      room_code:room,player_code:myCode(),player_name:tttPlayerName()})});
    await api('ttt_invites',{method:'POST',body:JSON.stringify({
      from_code:myCode(),from_name:tttPlayerName(),to_code:friend.code,
      kind:'game',game:(window.TTT_GAME||'slidepic'),room_code:room})});
    location.href=(window.TTT_GAME||'slidepic')+'.html?room='+room;
  }
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function build(){
    const btn=document.createElement('button');
    btn.id='friendsBtn';btn.setAttribute('aria-label','Friends');
    btn.style.cssText='position:fixed;right:16px;bottom:96px;z-index:60;width:54px;height:54px;border-radius:50%;'+
      'width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:linear-gradient(135deg,rgba(56,189,248,.85),rgba(250,204,21,.85) 55%,rgba(251,113,133,.85));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 22px rgba(0,0,0,.4);'+
      'display:flex;align-items:center;justify-content:center';
    btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8.5" r="3.4" fill="#fff"/>'+
      '<path d="M2.5 19.5c1.2-3.2 3.7-4.8 6.5-4.8s5.3 1.6 6.5 4.8" fill="#fff"/>'+
      '<circle cx="17" cy="9.5" r="2.8" fill="#fde68a"/><path d="M15.5 14.9c2.6-.2 4.9 1.3 6 4.6h-4.2c-.5-2-1.1-3.5-1.8-4.6z" fill="#fde68a"/></svg>';
    const pop=document.createElement('div');
    pop.id='friendsPop';
    pop.style.cssText='display:none;position:fixed;right:14px;bottom:160px;z-index:61;width:min(84vw,290px);'+
      'background:rgba(30,41,59,.55);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:18px;color:#f1f5f9;'+
      'box-shadow:0 18px 44px rgba(0,0,0,.5);font-family:system-ui,-apple-system,sans-serif';
    pop.innerHTML=
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">'+
      '<b style="font-size:1.05rem">Friends</b>'+
      '<button id="friendsClose" style="background:none;border:none;color:#94a3b8;font-size:1.2rem;cursor:pointer">✕</button></div>'+
      '<div id="friendsInvites"></div><div id="friendsList" style="max-height:46vh;overflow:auto"></div>'+
      '<div style="border-top:1px solid #334155;margin-top:14px;padding-top:14px">'+
      '<div style="color:#94a3b8;font-size:.85rem;margin-bottom:8px">Your code</div>'+
      '<div style="display:flex;gap:8px;align-items:center"><b id="myCode" style="flex:1;letter-spacing:1px">'+myCode()+'</b>'+
      '<button id="copyInvite" aria-label="Copy code" title="Copy code" style="padding:8px 12px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:rgba(255,255,255,.12);color:#fff;font-weight:700;cursor:pointer">⧉</button></div>'+
      '<div style="display:flex;gap:8px;margin-top:12px">'+
      '<input id="friendCodeInput" placeholder="Friend code" style="flex:1;padding:11px;border-radius:12px;border:2px solid #334155;background:#0f172a;color:#f1f5f9;text-transform:uppercase">'+
      '<button id="addFriendBtn" style="padding:11px 16px;border:none;border-radius:999px;background:#16a34a;color:#fff;font-weight:700;cursor:pointer">Add</button></div>'+
      '<div id="friendsMsg" style="color:#94a3b8;font-size:.85rem;margin-top:8px"></div>'+
      '<a href="./lobby.html" style="display:block;text-align:center;margin-top:14px;padding:13px;border-radius:999px;background:#16a34a;color:#fff;font-weight:900;text-decoration:none">👥 Game Room</a></div>';
    document.body.appendChild(btn);document.body.appendChild(pop);
    async function refresh(){
      const list=pop.querySelector('#friendsList');
      const inv=pop.querySelector('#friendsInvites');
      list.innerHTML='<div style="color:#94a3b8;text-align:center;padding:14px">Loading…</div>';
      try{
        const [friends,invites]=await Promise.all([loadFriends(),loadInvites()]);
        inv.innerHTML=invites.map(i=>
          '<div style="display:flex;gap:8px;align-items:center;background:rgba(22,163,74,.16);border:1px solid rgba(22,163,74,.5);'+
          'border-radius:14px;padding:10px 12px;margin-bottom:8px"><span style="flex:1"><b>'+esc(i.from_name||'Friend')+
          '</b> invited you</span><button data-join="'+esc(i.room_code)+'" data-game="'+esc(i.game||'slidepic')+'" data-invite="'+i.id+'" '+
          'style="padding:8px 14px;border:none;border-radius:999px;background:#16a34a;color:#fff;font-weight:700;cursor:pointer">Join</button></div>').join('');
        inv.querySelectorAll('[data-join]').forEach(b=>b.onclick=async()=>{
          try{await api('ttt_invites?id=eq.'+b.dataset.invite,{method:'PATCH',body:JSON.stringify({status:'accepted'})});}catch(e){}
          location.href=(b.dataset.game||'slidepic')+'.html?room='+b.dataset.join;
        });
        if(!friends.length){
          list.innerHTML='<div style="color:#94a3b8;text-align:center;padding:14px">No friends yet.<br>Add a friend with their code.</div>';
          return;
        }
        list.innerHTML=friends.map(f=>
          '<div data-play="'+esc(f.code)+'" data-name="'+esc(f.name)+'"'+
          ' style="display:flex;gap:10px;align-items:center;padding:10px 4px;cursor:pointer">'+
          '<span style="width:10px;height:10px;border-radius:50%;background:'+(f.online?'#22c55e':'#475569')+'"></span>'+
          '<span style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(f.name)+
          '<div style="color:#94a3b8;font-size:.78rem;font-weight:400">'+(f.online?'Online · tap to play':'Tap to play')+'</div></span>'+
          '</div>').join('');
        list.querySelectorAll('[data-play]').forEach(b=>b.onclick=async()=>{
          const msg=pop.querySelector('#friendsMsg');msg.textContent='Inviting '+b.dataset.name+'…';
          try{await playTogether({code:b.dataset.play,name:b.dataset.name});}
          catch(e){msg.textContent='Invite failed. Check internet and tap again.';}
        });
      }catch(e){
        list.innerHTML='<div style="color:#94a3b8;text-align:center;padding:14px">Could not load friends.</div>';
      }
    }
    btn.onclick=()=>{pop.style.display=pop.style.display==='none'?'block':'none';if(pop.style.display==='block')refresh();};
    window.tttOpenFriends=()=>{pop.style.display='block';refresh();};
    pop.querySelector('#friendsClose').onclick=()=>pop.style.display='none';
    pop.querySelector('#copyInvite').onclick=()=>{try{navigator.clipboard.writeText(myCode());}catch(e){} pop.querySelector('#friendsMsg').textContent='Code copied.';};
    pop.querySelector('#addFriendBtn').onclick=async()=>{
      const code=pop.querySelector('#friendCodeInput').value.trim().toUpperCase();
      const msg=pop.querySelector('#friendsMsg');
      if(!code){msg.textContent='Enter a friend code.';return;}
      try{
        await addFriend(code);
        msg.textContent='Friend added.';
        pop.querySelector('#friendCodeInput').value='';
        refresh();
      }catch(e){msg.textContent='Could not add. Check the code.';}
    };
  }
  let bannerFor=null;
  async function pollInvites(){
    const invites=await loadInvites();
    const inv=invites[0];
    let bar=document.getElementById('inviteBanner');
    if(!inv){if(bar)bar.remove();bannerFor=null;return;}
    if(bannerFor===inv.id&&bar)return;
    bannerFor=inv.id;
    if(bar)bar.remove();
    bar=document.createElement('div');bar.id='inviteBanner';
    bar.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:90;width:min(92vw,380px);'+
      'background:#14532d;border:1px solid #22c55e;border-radius:18px;padding:14px 16px;color:#fff;'+
      'box-shadow:0 12px 32px rgba(0,0,0,.5);text-align:center;font-family:inherit';
    bar.innerHTML='<div style="font-weight:800;margin-bottom:4px">'+esc(inv.from_name||'Your friend')+' invited you to play '+(inv.game==='baghchal'?'Bagh-Chal':inv.game==='navakankari'?'Navakankari':inv.game==='ashtachamma'?'Ashta Chamma':inv.game==='kattam'?'Kattam Vilayattu':inv.game==='pachisi'?'Pachisi':inv.game==='ticpic'?'TicPic':inv.game==='connect4'?'Connect4':inv.game==='chain'?'Chain Reaction':'SlidePic')+'</div>'+
      '<div style="display:flex;gap:10px;margin-top:10px">'+
      '<button id="inviteJoin" style="flex:1;padding:12px;border:none;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;cursor:pointer">Join Game</button>'+
      '<button id="inviteDecline" style="flex:1;padding:12px;border:none;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font-weight:700;cursor:pointer">Decline</button></div>';
    document.body.appendChild(bar);
    try{navigator.vibrate&&navigator.vibrate([80,60,80]);}catch(e){}
    bar.querySelector('#inviteJoin').onclick=async()=>{
      try{await api('ttt_invites?id=eq.'+inv.id,{method:'PATCH',body:JSON.stringify({status:'accepted'})});}catch(e){}
      location.href=(inv.game||'slidepic')+'.html?room='+inv.room_code;
    };
    bar.querySelector('#inviteDecline').onclick=async()=>{
      try{await api('ttt_invites?id=eq.'+inv.id,{method:'PATCH',body:JSON.stringify({status:'declined'})});}catch(e){}
      bar.remove();bannerFor=null;
    };
  }
  // Online friends beside the Add Bot button in a game waiting room
  async function renderOnlineFriends(){
    const btn=document.getElementById('addBotBtn');
    if(!btn)return;
    let box=document.getElementById('onlineFriendsBox');
    if(!box){box=document.createElement('div');box.id='onlineFriendsBox';
      box.style.cssText='margin-top:12px;text-align:center';
      btn.parentNode.insertBefore(box,btn.nextSibling);}
    try{
      const friends=(await loadFriends()).filter(f=>f.online);
      box.innerHTML='<div style="color:#94a3b8;font-size:.85rem;margin-bottom:8px">Online friends — tap to invite here</div>'+
        (friends.length?friends.map(f=>'<button data-invite-here="'+esc(f.code)+'" data-name="'+esc(f.name)+'" style="margin:4px;padding:10px 16px;border:none;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;cursor:pointer">● '+esc(f.name)+'</button>').join('')
        :'<div style="color:#64748b;font-size:.85rem">No friend online right now.</div>');
      box.querySelectorAll('[data-invite-here]').forEach(b=>b.onclick=async()=>{
        const code=((document.getElementById('roomCodeShow')||document.getElementById('roomCode')||{}).textContent||'').trim();
        if(!code){b.textContent='Create the game first';return;}
        b.textContent='Inviting…';
        try{
          await api('ttt_invites',{method:'POST',body:JSON.stringify({
            from_code:myCode(),from_name:tttPlayerName(),to_code:b.dataset.inviteHere,
            kind:'game',game:(window.TTT_GAME||'slidepic'),room_code:code.trim()})});
          b.textContent='Invited '+b.dataset.name;
        }catch(e){b.textContent='Failed, tap again';}
      });
    }catch(e){}
  }
  document.addEventListener('DOMContentLoaded',()=>{
    build();heartbeat();handleInviteLink();
    renderOnlineFriends();setInterval(renderOnlineFriends,15000);
    setInterval(heartbeat,30000);
    setTimeout(pollInvites,1200);
    setInterval(pollInvites,3000);
  });
})();
