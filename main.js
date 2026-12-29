import {engine} from './engine.js';
import {clamp,alive} from './match.js';
import {setupHud} from './hud.js';
import {setupAudio} from './audio.js';
const $=sel=>document.querySelector(sel),S=$('#screen'),home=$('#home'),canvas=$('#world'),status=$('#status'),qa=new URLSearchParams(location.search).get('qa')==='1';
const defaultKeys={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',fire:'Mouse0',ads:'Mouse2',sprint:'ShiftLeft',jump:'Space',crouch:'ControlLeft',prone:'KeyZ',reload:'KeyR',use:'KeyE',swap:'KeyF',grenade:'KeyG',tactical:'KeyQ',cut:'KeyX',melee:'KeyV',mode:'KeyB',one:'Digit1',two:'Digit2',three:'Digit3',plate:'Digit4',support:'Digit5',heal:'KeyH',map:'KeyM',inventory:'Tab',ping:'Mouse1',camera:'KeyC',leanL:'KeyJ',leanR:'KeyL',look:'KeyT'};
const labels='Forward|Back|Left|Right|Fire|Aim|Sprint|Jump / chute|Crouch / slide|Prone|Reload|Interact|Swap equipment|Paint grenade|Pulse scan|Cut chute|Melee tag|Fire mode|Primary|Secondary|Sidearm|Armor plate|Activate support|Heal|Tactical map|Inventory|Ping|Vehicle camera|Lean left|Lean right|Free look'.split('|');
const presets=['Performance','Balanced','High','Ultra'];
const modes={solo:'Solo Royale',duos:'Duos',squads:'Squads',resurgence:'Resurgence',chaos:'Extreme chaos',realistic:'Realistic paintball',endless:'Endless combat',training:'Training grounds'};
const weather={clear:'Late afternoon',morning:'Morning',noon:'High noon',gold:'Golden hour',sunset:'Sunset',overcast:'Overcast',drizzle:'Light rain',rain:'Heavy rain',fog:'Foggy morning',night:'Night'};
const O={mode:'solo',count:36,difficulty:2,minutes:15,weather:'clear',reflections:true,volume:.55,quality:1,res:1,dynamic:true,monitor:false,shadows:true,aa:false,fov:75,shake:.64,sens:1,adsSens:.66,magnet:3,auto:false,toggle:false,access:false,paint:0x29e0ed,particles:1,debris:1,persistence:120,viewRange:1,trees:1,mist:1,bodyLife:5,bindings:{...defaultKeys}};
const stats={xp:0,kills:0,wins:0,games:0,assists:0,hits:0,shots:0,longest:0,combo:1,returns:0,cash:0,history:[],weapons:{},badges:{}};
const G={options:O,stats,keys:{},running:false,ready:false,view:'',time:0},keys=G.keys;
if(qa)window.dz=G;
setupHud(G);setupAudio(G);
let db,loading=false,pending=null,last=0,acc=0,lastLock=0;
function persist(){
 if(!db)return;
 try{let tx=db.transaction('profile','readwrite');tx.objectStore('profile').put({stats,options:O},'current');tx.oncomplete=()=>$('#saveState').textContent='SAVED ON DEVICE';tx.onabort=noSave}catch{noSave()}
}
function noSave(){$('#saveState').textContent='SESSION ONLY  /  STORAGE UNAVAILABLE'}
function refreshRank(){$('#rank').textContent='LV '+String(1+Math.floor(stats.xp/1000)).padStart(2,'0')+'   /   '+(stats.xp%1000)+' XP'}
function init(){
 try{
 const req=indexedDB.open('dropzone-alder-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('profile');req.onerror=noSave;
 req.onsuccess=()=>{db=req.result;const data=db.transaction('profile').objectStore('profile').get('current');data.onsuccess=()=>{
  if(data.result&&!loading&&!G.running){Object.assign(stats,data.result.stats);Object.assign(O,data.result.options);refreshRank();config()}
  $('#saveState').textContent='ON-DEVICE PROFILE';
 }}
 }catch{noSave()}
 refreshRank();config()
}
const select=(name,label,items)=>'<label><span>'+label+'</span><select aria-label="'+label+'" data-opt="'+name+'">'+Object.entries(items).map(([k,v])=>'<option value="'+k+'" '+(String(O[name])===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
const options=(a,post='')=>Object.fromEntries(a.map(n=>[n,n+post]));
function config(){
 $('#config').innerHTML=select('mode','Match type',modes)+select('count','Competitors',options([12,24,36,48,64,100],' players'))+select('difficulty','AI skill',['Rookie','Casual','Normal','Veteran','Elite'])+select('minutes','Zone time',options([5,10,15,20,30],' min'))+select('weather','Conditions',weather)
}
const slider=(key,label,min,max,step)=>'<label><span>'+label+'</span><input type="range" data-opt="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+O[key]+'"><output>'+O[key]+'</output></label>';
const check=(key,label)=>'<label><span>'+label+'</span><input type="checkbox" data-opt="'+key+'" '+(O[key]?'checked':'')+'></label>';
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.opt;if(!k)return;
 O[k]=el.type==='checkbox'?el.checked:typeof O[k]==='number'?+el.value:el.value;
 if(el.type==='range')el.nextElementSibling.textContent=el.value;
 if(k==='quality'){O.res=[.77,1,1.1,1.25][O.quality];O.shadows=O.quality>=2;O.aa=O.quality>=2;O.particles=O.debris=O.mist=O.quality===0?.5:1;O.viewRange=O.quality===0?.85:1;O.trees=O.quality===0?.7:1;G.overlay('settings')}
 G.magnet=O.magnet;G.resize?.();persist()
});
const button=(key,label,main=false)=>'<button data-act="'+key+'" class="'+(main?'primary':'')+'">'+label+'</button>';
const statsRow=items=>'<div class="stats">'+Object.entries(items).map(([label,value])=>'<div><small>'+label+'</small><strong>'+value+'</strong></div>').join('')+'</div>';
const keyLabel=v=>v.replace('Key','').replace('Digit','').replace('Mouse0','LMB').replace('Mouse1','MMB').replace('Mouse2','RMB').replace('Left','');
const colors=[0x29e0ed,0xff692b,0xb2ee3b,0xef46c2,0xffc32a,0x8552ff];
function panel(type){
 let P=G.player,C=G.combat;
 switch(type){
  case 'settings':return '<h3>Display & performance</h3><div class="grid">'+select('quality','Graphics',presets)+slider('res','Resolution',.55,1.4,.05)+check('dynamic','Dynamic resolution')+check('monitor','Performance monitor')+check('shadows','Shadows on high / ultra')+check('aa','MSAA on next launch')+check('reflections','Sky reflections on high / ultra')+slider('bodyLife','Bodies • seconds',1,12,1)+slider('viewRange','View range',.65,1.3,.05)+slider('trees','Distant trees',.35,1.2,.05)+slider('particles','Paint bursts',.2,1.2,.1)+slider('debris','Debris',.25,1,.05)+slider('persistence','Paint • seconds',10,240,10)+slider('mist','Haze detail',.3,1,.1)+slider('shake','Camera motion',0,1,.05)+slider('fov','Field of view',60,100,1)+check('access','Yellow enemy pings')+'</div><h3>Handling & audio</h3><div class="grid">'+slider('sens','Mouse sensitivity',.15,3,.05)+slider('adsSens','Aim sensitivity',.1,1.5,.05)+slider('volume','Volume',0,1,.05)+slider('magnet','Pickup radius • m',2,4,.1)+check('auto','Automatic sprint')+check('toggle','Toggle sprint')+'</div><div class="actions">'+button('controls','Remap controls')+'</div>';
  case 'controls':return '<p>Jump from the ramp or pick Quick Drop. Steer with WASD. The canopy opens automatically above the first surface below you. Hold T to look around under canopy. Cut with X above 16 m. Double-tap sprint for a burst of speed.</p><p>Tag an opponent out to earn one return for this life. Extra eliminations give XP. Your gear drops where you fell. Every return starts with an SMG. In Endless and Training, returns are unlimited. Training rivals hold fire.</p><p>Open cases to attract supplies. Green $ stations sell upgrades and support. Set a waypoint on the map to aim a strike, or use your crosshair. Recon drones use WASD, Space to climb and Ctrl to descend. Click to mark an enemy. Press C to return to the player. Pulse scan reveals nearby opponents and puts out nearby fires. Follow the orange flare to avoid the red haze. After 40 seconds of overtime, eliminations and then remaining health and armor decide the winner.</p><h3>Choose a binding to change it</h3><div class="grid">'+Object.keys(defaultKeys).map((k,i)=>'<label><span>'+labels[i]+'</span><button data-bind="'+k+'">'+keyLabel(O.bindings[k])+'</button></label>').join('')+'</div><div class="actions">'+button('defaults','Reset bindings')+'</div>';
  case 'career':return statsRow({'Level':1+Math.floor(stats.xp/1000),'Wins':stats.wins,'Tags':stats.kills,'Assists':stats.assists,'Accuracy':Math.min(100,Math.round(100*stats.hits/Math.max(1,stats.shots)))+'%','Longest tag':Math.round(stats.longest)+' m','Best combo':'×'+stats.combo,'Most returns':stats.returns})+'<h3>Paint & marker finish</h3><div class="actions">'+colors.map((v,i)=>'<button title="Level '+(1+Math.max(0,i-1))+'" data-color="'+v+'" class="swatch '+(O.paint===v?'chosen':'')+'" style="--color:#'+v.toString(16)+'" '+(stats.xp<(i-1)*1000?'disabled':'')+'></button>').join('')+'</div><p>Two colors at level one. Unlock a new finish every 1,000 XP through level five.</p><h3>Badges</h3>'+['First tag','Five returns','Clean win','Airborne','Outrun the haze','Champion'].map(k=>'<span class="row">'+k+'<small>'+(stats.badges[k]?'Earned':'Locked')+'</small></span>').join('')+'<h3>Career cash  /  $'+stats.cash.toLocaleString()+'</h3><h3>Marker proficiency</h3>'+(Object.entries(stats.weapons).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<div class="row">'+k+'<span>'+v+' tags</span></div>').join('')||'Earn your first elimination.')+'<h3>Match history</h3>'+(stats.history.map(e=>'<div class="row">'+e+'</div>').join('')||'Your results will appear here.');
  case 'pause':return '<p>The match is paused. Click Resume to capture your mouse.</p><div class="actions">'+button('resume','Resume',true)+button('settings','Settings')+button('controls','Field guide')+button('restart','Restart')+button('home','Lobby')+'</div>';
  case 'map':return '<canvas id="map" width="800" height="800"></canvas><small>Click to ping   •   Right-click to clear   •   Scroll to zoom   •   $ Station   •   V Vehicle   •   Orange flare</small>';
  case 'inventory':return P.guns.map((g,i)=>'<div class="row"> '+(i+1)+'   '+(g?C.info(P,i).name+'  /  T'+(g.tier+1)+'    '+g.ammo+' + '+g.reserve:'Free slot')+'</div>').join('')+'<p>Armor plates × '+P.plates+'   /   Healing kits × '+P.meds+'   /   Paint grenades × '+P.grenades+'</p><p>Mask '+Math.ceil(P.mask)+' s   /   '+(P.support||'No active support')+'</p>';
  case 'shop':return '<div class="row"><strong class="mint">$'+P.cash.toLocaleString()+'</strong><small>Live combat   /   5 to use support</small></div><div class="goods">'+C.shop.map((o,i)=>'<button data-buy="'+i+'" class="'+(P.cash<o.price?'low':'')+'">'+o.name+' <span>$'+o.price+'</span></button>').join('')+'</div>';
  case 'results':return '<p>'+modes[G.mode]+'   /   Alder County    •    '+(G.ended?G.reason:'No redeployment earned this life')+'</p>'+statsRow({Placement:'#'+G.place,Eliminations:P.kills,Returns:P.redeploys,'XP earned':'+'+G.xp})+'<div class="actions">'+button('restart','R   /   Play again',true)+(!G.ended?button('spectate','Spectate'):'')+button('home','Lobby')+'</div>';
 }
}
const captions={settings:'Settings',career:'Career',map:'Tactical map',pause:'Paused',controls:'Field guide',inventory:'Equipment',shop:'Buy station'};
G.clearKeys=()=>{for(let k in keys)delete keys[k];G.triggerPress=G.single=false};
function unlock(){if(document.pointerLockElement)document.exitPointerLock()}
function lock(){
 if(qa||document.pointerLockElement||!G.running)return;
 lastLock=performance.now();try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
}
G.overlay=type=>{
 pending=null;G.view=type;G.clearKeys();S.dataset.view=type;S.hidden=false;
 const title=type==='results'?(G.win?'VICTORY':'ELIMINATED'):captions[type];
 S.innerHTML='<div class="panel"><div class="head"><h2>'+title+'</h2>'+(type==='results'?'':button('close',type==='pause'?'Resume':'Close  ×'))+'</div>'+panel(type)+'</div>';
 if(!['map','inventory'].includes(type))unlock();
 if(type==='map'){
  unlock();let el=$('#map');
  el.onclick=e=>{const r=el.getBoundingClientRect();G.clickMap((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
  el.oncontextmenu=()=>G.waypoint=null;
  el.onwheel=e=>{e.preventDefault();G.zoom=clamp(G.zoom*(e.deltaY<0?1.25:.8),1,4)};
 }
 if(type==='inventory')unlock();
};
G.showPlay=()=>{G.view='';G.frameTime=0;S.hidden=true;home.hidden=true;pending=null;last=performance.now();acc=0;G.clearKeys();lock()};
G.closeOverlay=()=>{if(['shop','inventory','map'].includes(G.view))G.showPlay()};
G.record=()=>{
 const p=G.player;
 stats.cash+=G.gotCash;stats.xp+=G.xp;stats.kills+=p.kills;stats.games++;stats.wins+=+G.win;stats.assists+=G.assistCount;stats.hits+=G.hits;stats.shots+=G.shots;
 stats.longest=Math.max(stats.longest,G.longest);stats.combo=Math.max(stats.combo,G.highCombo);stats.returns=Math.max(stats.returns,p.redeploys);
 stats.history.unshift('#'+G.place+'   •   '+modes[G.mode]+'    /    '+p.kills+' tags    /    +'+G.xp+' XP');stats.history.length=Math.min(stats.history.length,15);
 for(let [k,b] of Object.entries({'First tag':p.kills>0,'Five returns':p.redeploys>=5,'Clean win':G.win&&!G.spent,Airborne:G.airKills>0,'Outrun the haze':G.escaped,Champion:G.win}))if(b)stats.badges[k]=true;
 persist();refreshRank()
};
G.teamWin=()=>{
 stats.wins++;stats.xp+=1500;stats.badges.Champion=true;if(!G.spent)stats.badges['Clean win']=true;
 stats.history[0]='#1   •   '+modes[G.mode]+'    /    '+G.player.kills+' tags    /    +'+G.xp+' XP';
 persist();refreshRank()
};
G.results=()=>G.overlay('results');
function spectate(){
 const a=G.actors.filter(a=>a!==G.player&&alive(a)),i=a.indexOf(G.spectate);G.spectate=a[i+1]||a[0]||G.actors.find(b=>b.id&&b.phase!=='dead');G.showPlay()
}
async function start(quick){
 if(loading)return;loading=true;
 try{
  if(!G.ready){G.running=true;lock();status.hidden=false;status.textContent='PREPARING ALDER COUNTY…';await new Promise(res=>setTimeout(res,20));engine(G)}
  G.running=true;G.showPlay();if(!qa)G.unlockAudio();G.start(quick);G.step(1/60);G.render(1/60);G.ready=true;status.hidden=true;
  last=performance.now();acc=0;persist()
 }catch(e){G.running=false;unlock();home.hidden=false;status.hidden=false;status.textContent='Could not start • '+e.message;console.error(e)}
 finally{loading=false}
}
function close(){
 pending=null;
 if(!G.running){G.view='';S.hidden=true;return}
 if(['settings','controls'].includes(G.view)){G.overlay('pause');return}
 if(G.view!=='results')G.showPlay();
}
function lobby(){
 if(G.running&&['training','endless'].includes(G.mode)&&!G.post){G.place=1;G.win=false;G.record()}
 G.running=false;G.view='';S.hidden=true;home.hidden=false;unlock();G.clearKeys();config();G.ambience(false)
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const {act,tab,bind,buy,color}=b.dataset;
 if(b.id==='deploy'||b.id==='quick')return start(b.id==='quick');
 if(bind){pending=bind;b.textContent='Press key';return}
 if(tab&&tab!=='play')return G.overlay(tab);
 if(buy!=null){if(G.combat.buy(G.player,+buy))G.spent++;G.overlay('shop');return}
 if(color){O.paint=+color;persist();return G.overlay('career')}
 if(!act)return;
 if(act==='resume'||act==='close')close();
 else if(act==='home')lobby();
 else if(act==='restart')start(G.quick);
 else if(act==='spectate')spectate();
 else if(act==='defaults'){O.bindings={...defaultKeys};persist();G.overlay('controls')}
 else G.overlay(act);
};
function bindKey(code){
 if(code!=='Escape'){
  const duplicate=Object.keys(O.bindings).find(k=>O.bindings[k]===code);
  if(duplicate)O.bindings[duplicate]=O.bindings[pending];
  O.bindings[pending]=code;persist()
 }
 pending=null;G.overlay('controls')
}
function key(code,down){
 let k=Object.keys(O.bindings).find(k=>O.bindings[k]===code);
 if(!down){if(k)keys[k]=false;return}
 if(G.view==='results'){if(['KeyR','Space'].includes(code))start(G.quick);return}
 if(code==='Escape'){if(G.view)close();else if(G.running)G.overlay('pause');return}
 if(!G.running)return;
 if(G.view){if(k===G.view||k==='use'&&G.view==='shop')close();return}
 if(G.spectate){if(code==='Space')spectate();if(code==='KeyR')start(G.quick);return}
 if(k==='map'||k==='inventory'){G.overlay(k);return}
 if(k){keys[k]=true;if(k==='fire')G.triggerPress=true;G.action(k)}
}
document.addEventListener('keydown',e=>{
 if(pending){e.preventDefault();bindKey(e.code);return}
 if(loading||!G.running&&e.code!=='Escape')return;
 if(G.running&&!['settings','controls'].includes(G.view)&&!e.metaKey&&!e.altKey)e.preventDefault();
 if(!e.repeat)key(e.code,true)
});
document.addEventListener('keyup',e=>key(e.code,false));
document.addEventListener('mousedown',e=>{
 if(pending){e.preventDefault();bindKey('Mouse'+e.button);return}
 if(!G.running||G.view||loading||!G.player)return;
 if(!document.pointerLockElement&&!qa)lock();key('Mouse'+e.button,true)
});
document.addEventListener('mouseup',e=>key('Mouse'+e.button,false));
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('mousemove',e=>{
 if(!G.running||G.view||G.spectate||!G.player||loading)return;
 const p=G.drone||G.player,s=.0022*O.sens*(keys.ads?O.adsSens:1);
 p.yaw-=e.movementX*s;p.pitch=clamp(p.pitch-e.movementY*s,-1.51,1.48)
});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&G.running&&!G.view&&performance.now()-lastLock>150)G.overlay('pause')});
window.addEventListener('blur',()=>{G.clearKeys();if(G.running&&!G.view&&!qa)G.overlay('pause')});
window.addEventListener('resize',()=>G.resize?.());
function frame(now){
 requestAnimationFrame(frame);
 if(!G.running||loading||!G.ready)return;
 const active=['','map','inventory','shop'].includes(G.view);
 G.ambience(active);if(!active){last=now;return}
 G.frameTime=(now-last)/1000;const dt=clamp(G.frameTime,.001,.2);last=now;acc+=dt;
 while(acc>=1/60&&!G.ended){G.step(1/60);acc-=1/60;if(G.view==='results')break}
 G.render(dt)
}
init();if(!qa)requestAnimationFrame(frame);

