// TicTicTic shared Supabase helper (publishable key is public by design; RLS protects data)
const TTT_DB_URL='https://bfrmezyvfyzetzxdepdk.supabase.co';
const TTT_DB_KEY='sb_publishable_68W9NaVNNUrM4U5Hwl9owQ_6PGlChG6';
function tttHeaders(){return {'apikey':TTT_DB_KEY,'Authorization':'Bearer '+TTT_DB_KEY,'Content-Type':'application/json'};}
function tttDeviceId(){
  let d=localStorage.getItem('tttDeviceId');
  if(!d){d='dev-'+Date.now()+'-'+Math.random().toString(36).slice(2,10);localStorage.setItem('tttDeviceId',d);}
  return d;
}
function tttPlayer(){
  try{return JSON.parse(localStorage.getItem('tttPlayer')||'null');}catch(e){return null;}
}
function tttPlayerName(){
  const p=tttPlayer();
  return (p&&p.name)||localStorage.getItem('ticticticName')||'Player';
}
async function tttRegister(name,email){
  localStorage.setItem('tttPlayer',JSON.stringify({name:name,email:email||''}));
  localStorage.setItem('ticticticName',name);
  try{
    await fetch(TTT_DB_URL+'/rest/v1/ttt_players',{method:'POST',headers:{...tttHeaders(),'Prefer':'resolution=ignore-duplicates'},
      body:JSON.stringify({device_id:tttDeviceId(),name:name,email:email||null})});
  }catch(e){/* offline: local profile still saved */}
}
async function tttSubmitScore(game,score,moves,seconds,level){
  try{
    const r=await fetch(TTT_DB_URL+'/rest/v1/ttt_scores',{method:'POST',keepalive:true,headers:tttHeaders(),
      body:JSON.stringify({player_name:tttPlayerName(),game:game,score:score,moves:moves??null,seconds:seconds??null,level:level??null})});
    return r.ok;
  }catch(e){return false;}
}
async function tttSubmitMatch(game,winnerName,loserName,winnerScore,loserScore,roomCode){
  try{
    const r=await fetch(TTT_DB_URL+'/rest/v1/ttt_matches',{method:'POST',keepalive:true,headers:tttHeaders(),
      body:JSON.stringify({game:game,winner_name:winnerName,loser_name:loserName,
        winner_score:winnerScore??null,loser_score:loserScore??null,room_code:roomCode||null})});
    return r.ok;
  }catch(e){return false;}
}
async function tttLeaderboard(game,limit){
  const r=await fetch(TTT_DB_URL+'/rest/v1/ttt_scores?game=eq.'+game+
    '&select=player_name,score,moves,seconds,created_at&order=score.desc,created_at.asc&limit='+(limit||10),
    {headers:tttHeaders()});
  if(!r.ok)throw new Error('leaderboard '+r.status);
  return r.json();
}
async function tttOverall(limit){
  const r=await fetch(TTT_DB_URL+'/rest/v1/ttt_scores?select=player_name,game,score&order=score.desc&limit=500',
    {headers:tttHeaders()});
  if(!r.ok)throw new Error('overall '+r.status);
  const rows=await r.json(),best={};
  rows.forEach(x=>{
    best[x.player_name]=best[x.player_name]||{};
    if(!best[x.player_name][x.game]||x.score>best[x.player_name][x.game])
      best[x.player_name][x.game]=x.score;
  });
  return Object.entries(best).map(([name,games])=>({
    player_name:name,
    score:Object.values(games).reduce((a,b)=>a+b,0),
    games:games
  })).sort((a,b)=>b.score-a.score).slice(0,limit||10);
}
