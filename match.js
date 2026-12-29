import {thinkBot} from './ai.js';
import {makeCombat} from './combat.js';
export const clamp=(n,l,h)=>Math.min(h,Math.max(l,n)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),angle=(a,b)=>Math.atan2(a.x-b.x,a.z-b.z),wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)),alive=a=>['ground','dive','chute'].includes(a.phase);
const rand=Math.random,pick=l=>l[Math.floor(rand()*l.length)],mix=(a,b,t)=>a+(b-a)*t,pos=a=>({x:a.x,y:a.y,z:a.z}),eye=a=>({x:a.x,y:a.y+a.eye,z:a.z});
const handles='Bishop Kestrel Fuse Palmer Slate Jupiter Brass Hex Sable Grit Echo Marlow Kilo Scout Vesper North Strata Carbon Comet Grizzly Lima Radio Tango Boxer Atlas Velvet Pax Flint Warden Ridge Juniper Cruz Raptor Pixel Orbit Solo Yarrow Polar Blitz Ember Logan Oak Voss'.split(' ');
const paints=[0xfc4361,0xffab15,0x99ec3a,0x30d5ff,0xb04dff,0x32faaa,0xff39b0];
export function createMatch(G){
 const W=G.world,A=G.actors=[],P=G.player={id:0},K=G.keys,O=G.options;
 const zone=G.zone={x:0,z:0,r:990},flight=G.flight={},U=G.ui;
 const C=G.combat=makeCombat(G);
 const findNearest=(a,list,r,ok=()=>true)=>{let q=null;for(const o of list){let d=dist(a,o);if(d<r&&ok(o)){r=d;q=o}}return q};
 const shops=G.shops=W.spawns.filter(s=>s.type==='shop');
 const liveTeams=()=>new Set(A.filter(a=>a.phase!=='dead').map(a=>a.team));
 function equip(a,redeploy){
  Object.assign(a,{vx:0,vy:0,vz:0,life:0,eye:1.62,stance:0,aim:0,phase:'plane',yaw:flight.yaw,pitch:-.18,grounded:false,
    target:null,seen:null,think:0,fired:-20,sprint:false,slide:0,protect:0,zip:null,ladder:null,ride:null,stuck:0,prone:false,landingShield:false,
    wounded:-5,brainX:0,brainZ:0,wantsFire:false,approach:null,detour:null,auto:0,step:0,haze:0,glide:0,openTime:-10,assist:null,land:-10});
  C.equip(a,redeploy);
 }
 function updateZone(){
  const t=G.time,inf=['endless','training'].includes(G.mode),f=inf?0:clamp(t/G.duration,0,1);
  zone.r=G.mode==='training'?995:G.mode==='endless'?305:5+958*Math.pow(1-f,1.35);
  zone.x=G.end.x*f+Math.sin(f*10)*82*Math.sin(Math.PI*f);
  zone.z=G.end.z*f+Math.sin(f*8)*98*Math.sin(Math.PI*f);
  zone.y=W.surface(zone.x,zone.z);zone.dps=3+f*f*19+Math.max(0,t-G.duration)*(!inf?1.5:0);
 }
 G.start=(quick=false)=>{
  const mode=O.mode,teamSize=mode==='duos'?2:mode==='squads'?4:1;
  const yaw=rand()*6.28;
  Object.assign(flight,{yaw,ux:Math.sin(yaw),uz:Math.cos(yaw),y:345,len:24,offset:0});
  const end=pick(W.pois.filter(p=>Math.hypot(p.x,p.z)<460))||W.pois[0];
  Object.assign(G,{mode,teamSize,drone:null,droneMark:null,win:false,reason:'',time:0,weather:O.weather,magnet:O.magnet,sale:0,duration:O.minutes*60,ended:false,spectate:null,
   end:{x:end.x+rand()*45-22,z:end.z+rand()*45-22},waypoint:null,place:0,xp:0,combo:1,chain:0,lastXP:-10,
   highCombo:1,locations:new Set(),event:null,nextEvent:48,feed:[],lastDeath:null,hitTime:-2,damageTime:-2,fragTime:-3,mark:null,
   eliminated:false,post:false,assistCount:0,sweep:0,radar:[],score:0,extra:0,shots:0,hits:0,longest:0,earned:0,gotCash:0,spent:0,
   streak:0,spot:'',quick,roll:0,zoom:1,tacEnd:0,toggled:false,lean:0,vehicleCam:false,airKills:0,topChain:0,escaped:false,lastShift:-2});
  W.reset();A.length=0;updateZone();G.resetVehicles();
  const cnt=mode==='training'?Math.min(12,O.count):O.count;
  for(let i=0;i<cnt;i++){
   let a=i?{id:i}:P;
   Object.assign(a,{team:Math.floor(i/teamSize),name:i?handles[(i-1)%handles.length]+(i>handles.length?Math.ceil(i/handles.length):''):'YOU',
    color:i?paints[i%paints.length]:O.paint,kills:0,redeploys:0,personality:i%10,skill:rand()*.3+.75,lastKiller:null,place:0});
   equip(a,false);
   const lead=A[a.team*teamSize],step=rand()*.94+.03,s=(step-.5)*1100,dest={x:flight.ux*s,z:flight.uz*s};
   const center=lead?lead.goal:findNearest(dest,W.pois,480)||dest;
   a.goal={x:center.x+rand()*92-46,z:center.z+rand()*92-46};
   a.jumpAt=lead?lead.jumpAt+rand()*.45:step*flight.len;
   if(a.team===0&&i)a.jumpAt=Infinity;
   a.x=flight.ux*-550;a.z=flight.uz*-550;a.y=flight.y;A.push(a);
  }
  C.reset();U.clear();G.clearKeys();
  if(quick||G.mode==='training'){
   flight.offset=11;
   for(const a of A){
    a.x=flight.ux*(a.jumpAt<10?(a.jumpAt-11)*46:0);a.z=flight.uz*(a.jumpAt<10?(a.jumpAt-11)*46:0);
    if(a.team===0||a.jumpAt<=11)jumpOut(a);
    if(G.mode==='training'){
     a.x=a.id?Math.cos(a.id*4)*36:0;a.z=30+Math.sin(a.id*3)*26;a.y=W.surface(a.x,a.z)+(a.id?0:78);
     a.phase=a.id?'ground':'dive';a.goal={x:0,z:0};a.yaw=0;a.cash=25000;
    }
   }
  }
 };
 function jumpOut(a){
  a.phase='dive';a.pitch=-.84;a.vy=-6;a.vx=flight.ux*7;a.vz=flight.uz*7;
  if(!a.id){if(G.waypoint||dist(a,zone)>330)a.yaw=angle(a,G.waypoint||zone);G.sound('jump',a);for(const b of A)if(b.id&&b.team===0){b.jumpAt=G.time+flight.offset+.15*b.id;b.goal=G.waypoint||{x:a.x,z:a.z}}}
 }
 function redeploy(a){
  equip(a,true);a.redeploys++;
  const d=Math.min(zone.r*.57,100),dir=rand()*6.28;
  let best=-1;
  for(let i=0;i<9;i++){
   let p={x:clamp(zone.x+d*Math.cos(dir+i*.7),-655,655),z:clamp(zone.z+d*Math.sin(dir+i*.7),-655,655)};
   let score=100;
   for(let b of A)if(alive(b)&&b.team!==a.team)score=Math.min(score,dist(p,b));
   if(score>best&&(!i||!W.water(p.x,p.z))){Object.assign(a,p);best=score}
  }
  a.y=W.surface(a.x,a.z)+clamp(zone.r*.46,13,G.mode==='resurgence'?60:125);
  a.phase='dive';a.pitch=-.71;a.yaw=angle(a,zone);a.goal={x:zone.x,z:zone.z};
  a.protect=G.time+1;a.landingShield=true;
  if(!a.id){G.note('REDEPLOYED  /  SMG EQUIPPED');G.sound('ready',a)}
 }
 G.reward=(xp,label)=>{
  if(G.post||G.eliminated)return;
  if(G.time-G.lastXP>4)G.chain=0;
  G.lastXP=G.time;G.chain++;G.combo=[1,1.5,2,3,4,5][Math.min(5,Math.floor(G.chain/4))];G.highCombo=Math.max(G.highCombo,G.combo);
  const amount=Math.round(xp*G.combo*(G.event?.type==='hot'&&dist(P,G.event)<90?2:1));G.xp+=amount;U.reward(amount,label,G.combo);
 };
 G.hit=(a,b,damage,kind)=>{
  b.wounded=G.time;
  if(a&&a!==b){if(a===P)b.assist=G.time;if(b.id)b.seen={...pos(a),t:G.time}}
  if(a===P&&b!==P){G.hitTime=G.time;G.hits++;G.damageLabel=Math.round(damage);G.hitKind=kind}
  if(b===P){G.damageTime=G.time;G.damageDir=a?angle(P,a):P.yaw}
 };
 G.kill=(v,k,kind='paint')=>{
  if(!alive(v))return;
  const back=v.life>0||G.mode==='endless'||G.mode==='training';
  if(v.ride){v.ride.driver=null;v.ride=null}
  C.drop(v);v.hp=0;v.phase=back?'waiting':'dead';v.died=G.time;v.returnAt=G.time+(G.mode==='resurgence'?1.3:2.45);
  v.death=pos(v);v.life=0;
  if(k&&k!==v&&k.team!==v.team){
   k.kills++;if(alive(k)){k.life++;k.cash+=650;if(k===P)G.gotCash+=650}
   if(k===P){
    G.reward(150,'ELIMINATION');G.hitTime=G.time;G.fragTime=G.time;G.fragName=v.name;
    let d=dist(P,v);G.longest=Math.max(d,G.longest);
    if(d>75)G.reward(100,'LONG RANGE');if(P.phase==='chute'){G.reward(200,'MIDAIR');G.airKills++}
    if(P.lastKiller===v)G.reward(100,'REVENGE');
    if(k.life===1){G.earned++;G.sound('ready',P);G.note('REDEPLOYMENT AVAILABLE')}
    const name=C.info(P)?.name||'Equipment';G.stats.weapons[name]=(G.stats.weapons[name]||0)+1;
   }
   if(v.assist!=null&&k!==P&&G.time-v.assist<8){G.assistCount++;G.reward(75,'ASSIST')}
  }
  v.lastKiller=k;G.feed.unshift({t:G.time,k:k?.name||String(kind).toUpperCase(),v:v.name,back});G.feed.length=Math.min(5,G.feed.length);
  if(!v.id){G.drone=null;G.lastDeath=v.death;G.sound('out',P);G.closeOverlay?.();if(!back)G.eliminated=true}
 };
 function finish(win,reason){
  if(G.ended)return;
  G.ended=true;G.reason=reason;G.win=win;
  if(G.post&&win&&G.teamSize>1){
   G.place=1;G.xp+=1500;G.teamWin()
  }
  if(win){G.eliminated=false;G.reward(1500,'VICTORY');G.sound('ready',P)}
  if(!G.post){G.place=win?1:liveTeams().size+(A.some(a=>a.team===0&&a.phase!=='dead')?0:1);G.post=true;G.record()}
  G.results();
 }
 function endCheck(){
  if(G.mode==='training'||G.mode==='endless')return;
  let teams=liveTeams();
  if(teams.size<=1){finish(teams.has(0),'Last team standing');return}
  if(G.time>=G.duration+40){
   let rank=[...teams].map(t=>({t,score:A.filter(a=>a.team===t).reduce((s,a)=>s+a.kills*1000+Math.max(0,a.hp)+Math.max(0,a.armor),0)})).sort((a,b)=>b.score-a.score||a.t-b.t);
   finish(rank[0].t===0,'Overtime • eliminations, then protection');return;
  }
  if(G.eliminated&&!G.post){G.post=true;G.win=false;G.place=teams.size+(teams.has(0)?0:1);G.record();G.results()}
 }
 function openChute(a){a.phase='chute';a.openTime=G.time;a.glide=a.yaw;if(!a.id)G.sound('jump',a)}
 function fly(a,dt){
  let p=!a.id,dive=a.phase==='dive';
  const gap=a.y-W.surface(a.x,a.z),projected=W.surface(clamp(a.x+a.vx*.5,-698,698),clamp(a.z+a.vz*.5,-698,698));
  if(dive&&Math.min(gap,a.y-projected)<Math.max(9,Math.max(0,-a.vy)*.15+a.vy*a.vy/82+5)){openChute(a);dive=false}
  let heading=a.yaw;
  if(!p){heading=a.yaw=angle(a,a.goal);a.pitch=-Math.atan2(gap,Math.max(2,dist(a,a.goal)))}
  if(!dive&&p){if(!K.look)a.glide=a.yaw;heading=a.glide}
  let forward=!p?clamp(dist(a,a.goal)/17,0,1):K.back?(dive?-.6:.04):K.forward?1:(dive?.5:.53);
  let side=p?(+!!K.right-!!K.left):0;
  const speed=dive?36:17,c=Math.cos(heading),s=Math.sin(heading),wind=G.weather==='rain'?2.7:1.3;
  const k=1-Math.exp(-(dive?2.3:3.2)*dt);
  a.vx=mix(a.vx,(-s*forward+c*side)*speed+wind*Math.sin(G.time*.55),k);a.vz=mix(a.vz,(-c*forward-s*side)*speed,k);
  const terminal=34-27*Math.sin(a.pitch);
  if(dive)a.vy-=dt*17*(1-(a.vy/Math.max(21,terminal))**2);
  else a.vy=Math.min(-2.7,a.vy+clamp((-5.6+((p&&K.back)?2:0)-a.vy)*6,-20,58)*dt);
  const tx=clamp(a.x+a.vx*dt,-696,696),tz=clamp(a.z+a.vz*dt,-696,696);
  if(W.surface(tx,tz)<a.y+1){a.x=tx;a.z=tz}else {a.vx*=.25;a.vz*=.25}
  a.y+=a.vy*dt;
  const floor=W.surface(a.x,a.z);
  if(a.y<=floor+.03){
   a.y=floor;W.unstick?.(a);a.vy=0;a.phase='ground';a.grounded=true;a.land=G.time;a.pitch=clamp(a.pitch,-.45,.5);
   a.protect=G.time+(a.landingShield?2:.85);a.landingShield=false;a.vx*=.28;a.vz*=.28;
   if(p){G.sound('land',P);G.note('FEET DOWN  /  FIND A SUPPLY CASE')}
  }
 }


 const blocking=(b,y,h)=>b.y2>y+.39&&b.y1<y+h;
 function stepAxis(a,ax,amt,canVault){
  const x=clamp(a.x+(ax==='x'?amt:0),-696,696),z=clamp(a.z+(ax==='z'?amt:0),-696,696);
  let y=a.y;
  if(a.ride&&(a.ride.boat?!W.water(x,z):W.surface(x,z,a.y+.42)<2))return false;
  for(const b of W.query(x,z,a.ride?.width||.295)){
   if(!blocking(b,y,a.eye+.15))continue;
   if(a.id&&b.kind==='door'||a.ride&&Math.abs(a.ride.speed)>9&&['glass','fence','wood','door'].includes(b.kind)){W.remove(b);G.sound('break',a);continue}
   if(canVault&&b.y2<y+1.53&&!W.query(x,z,.29).some(c=>blocking(c,b.y2,a.eye+.15))){
    y=b.y2;a.land=G.time;a.vy=1;
   }else return false;
  }
  a.x=x;a.z=z;a.y=y;return true;
 }
 function body(a,dt){
  const human=!a.id,ride=a.ride,k=human&&!G.drone?K:{},s=Math.sin(a.yaw),c=Math.cos(a.yaw);
  if(a.zip){
   const b=a.zip,dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,l=Math.hypot(dx,dz,dy),step=21*dt;
   if(l<step+.1){a.x=b.x;a.z=b.z;a.y=b.y;a.zip=null;a.vy=0}else{a.x+=dx/l*step;a.z+=dz/l*step;a.y+=dy/l*step}return;
  }
  if(a.ladder){
   a.y+=dt*(k.back?-4:4);a.vy=0;
   if(a.y>=a.ladder.top){
    a.x=a.ladder.x-1.16;a.y=a.ladder.top+.08;
    a.vy=0;a.ladder=null;W.unstick(a)
   }else if(a.y<a.ladder.bottom){a.vy=0;a.ladder=null}return;
  }
  const f=+!!k.forward-!!k.back,r=+!!k.right-!!k.left,l=Math.max(1,Math.hypot(f,r));
  let mx=human?(-s*f+c*r)/l:a.brainX,mz=human?(-c*f-s*r)/l:a.brainZ;
  const sliding=a.slide>G.time,swim=W.water(a.x,a.z)&&a.y<2.2;
  const stance=ride?0:human?k.crouch||sliding?1:a.prone?2:0:a.stance;
  if(stance>=a.stance||!W.query(a.x,a.z,.295).some(b=>blocking(b,a.y,[1.8,1.14,.62][stance])))a.stance=stance;
  a.eye=mix(a.eye,ride?ride.eye:swim?.91:[1.62,1.01,.48][a.stance],Math.min(1,dt*16));
  a.sprint=!!(human?(O.auto||G.toggled||k.sprint)&&f>0&&!k.fire&&!k.ads:a.fast);
  let rate=(swim?4:a.stance===2?1.9:a.stance?3:a.sprint?(human&&G.tacEnd>G.time?12:9):5.8)*(G.mode==='chaos'?1.24:1)*(C.info(a)?.speed||1)*(1-.37*a.aim);
  let accel=1-Math.exp(-(a.grounded?14:4)*dt);
  if(ride){
   ride.speed=clamp(ride.speed+dt*(f*17-ride.speed*(f?.53:2.2)),-10,ride.max*clamp(ride.hp/100,.32,1));
   ride.yaw-=r*dt*clamp(ride.speed/5,-1,1)*1.9;a.yaw-=r*dt*clamp(ride.speed/5,-1,1)*1.9;
   mx=-Math.sin(ride.yaw);mz=-Math.cos(ride.yaw);rate=ride.speed;accel=.24;
  }
  if(!sliding){a.vx=mix(a.vx,mx*rate,accel);a.vz=mix(a.vz,mz*rate,accel)}
  else{a.vx*=.985;a.vz*=.985}
  let vault=!ride&&(a.id?a.stuck>.1:k.jump);
  const x=a.x,z=a.z;
  let clearX=stepAxis(a,'x',a.vx*dt,vault),clearZ=stepAxis(a,'z',a.vz*dt,vault);
  if(ride){
   if((!clearX||!clearZ)&&Math.abs(ride.speed)>6){ride.hp-=Math.abs(ride.speed);ride.speed*=-.2;G.sound('land',a)}
   Object.assign(ride,pos(a));
  }
  if(a.id)a.stuck=(Math.abs(mx)+Math.abs(mz)>.4&&Math.hypot(a.x-x,a.z-z)<Math.abs(rate)*dt*.43)?a.stuck+dt:Math.max(0,a.stuck-dt*.4);
  let floor=ride?.boat?2:Math.max(swim?1.36:-1,W.surface(a.x,a.z,a.y+.42));
  if(!ride){for(const b of W.query(a.x,a.z,.294))if(b.y2<=a.y+.39)floor=Math.max(floor,b.y2);if(!clearX&&!clearZ)W.unstick?.(a)}
  if(!a.grounded&&a.vy>0){
   const head=a.y+a.eye+.18;
   for(let b of W.query(a.x,a.z,.27))if(b.y1>=head-.1&&b.y1<head+a.vy*dt+.03)a.vy=0;
  }
  a.vy-=dt*22;a.y+=a.vy*dt;
  if(a.y<=floor||(a.grounded&&a.y-floor<.43&&a.vy<0)){
   if(a.vy< -5){G.sound('land',a);a.land=G.time}
   a.y=floor;a.vy=0;a.grounded=true;
  }else{
   a.grounded=false;
   if(!ride&&a.vy< -6&&a.y-floor>6&&a.y>W.surface(a.x,a.z)+5)openChute(a);
  }
  if(a.grounded&&!ride){
   a.step+=Math.hypot(a.vx,a.vz)*dt;
   if(a.step>2){a.step=0;if(dist(a,P)<45)G.sound(swim?'swim':a.y-W.height(a.x,a.z)>.1?'metal':'foot',a)}
  }
 }
 function nearby(){
  if(P.ride)return ['Exit vehicle',()=>{
   const v=P.ride;v.driver=null;P.ride=null;P.vx=P.vz=0;
   for(const s of [1,-1]){
    const x=v.x+s*Math.cos(v.yaw)*(v.width+.75),z=v.z-s*Math.sin(v.yaw)*(v.width+.75);
    if(!W.query(x,z,.32).some(b=>blocking(b,P.y,1.8))){P.x=x;P.z=z;break}
   }
  }];
  if(P.zip||P.ladder)return null;
  // At shared poles, aim toward the desired building to choose the outgoing cable.
  let cable=null,best=-2;
  for(const l of W.zips)for(const e of [l.a,l.b]){
   if(dist(P,e)>1.66||Math.abs(P.y-e.y)>3.7)continue;
   const to=e===l.a?l.b:l.a,score=Math.cos(angle(P,to)-P.yaw);
   if(score>best){cable=to;best=score}
  }
  if(cable)return ['Ride zipline',()=>{
   P.zip={...cable,y:cable.y-1.77};P.vx=P.vy=P.vz=0;P.grounded=false;G.sound('jump',P)
  }];
  const prompt=C.prompt(P);
  if(prompt&&prompt.startsWith('E'))return [prompt,()=>{if(C.interact(P)==='shop')G.overlay('shop')}];
  let door=W.query(P.x,P.z,2.35).find(b=>b.kind==='door'&&blocking(b,P.y,1.5));
  if(door)return ['Open door',()=>{W.remove(door);G.sound('crate',P)}];
  let car=findNearest(P,G.vehicles,3.7,b=>!b.driver&&Math.abs(b.y-P.y)<3);
  if(car)return ['Drive '+car.name,()=>{P.ride=car;car.driver=P;P.yaw=car.yaw;P.pitch=-.17;Object.assign(P,pos(car))}];
  let ladder=findNearest(P,W.ladders,2,l=>P.y>l.bottom-1&&P.y<l.top-.5);
  if(ladder)return ['Climb ladder',()=>{P.ladder=ladder;P.x=ladder.x;P.z=ladder.z}];
  return prompt?[prompt,()=>C.swap(P)]:null;
 }
 G.context=nearby;
 G.lookAtPoint=()=>{
  let p=eye(P),prev=p;
  for(let i=1;i<500;i+=2){
   let q={x:p.x-Math.sin(P.yaw)*Math.cos(P.pitch)*i,y:p.y+Math.sin(P.pitch)*i,z:p.z-Math.cos(P.yaw)*Math.cos(P.pitch)*i};
   if(q.y<W.height(q.x,q.z)||!C.visible(prev,q))return prev;
   prev=q;
  }
  prev.y=W.surface(prev.x,prev.z);return prev;
 };
 G.action=key=>{
  if(key==='camera'&&!P.ride){
   const drone=C.props.find(o=>o.kind==='drone'&&!o.dead&&o.owner===P);
   if(drone){G.drone=G.drone?null:drone;G.clearKeys();return}
  }
  if(G.drone){
   if(key==='fire'||key==='ping'){
    const d=G.drone;
    let error=.16,mark;
    for(const b of A)if(b.team!==P.team&&alive(b)){
     const dd=dist(d,b);
     const e=Math.hypot(wrap(angle(d,b)-d.yaw),Math.atan2(b.y+b.eye-d.y,dd)-d.pitch);
     if(e<error&&dd<180&&C.visible({x:d.x-Math.sin(d.yaw),y:d.y-.2,z:d.z-Math.cos(d.yaw)},eye(b))){mark=b;error=e}
    }
    if(mark){G.droneMark={a:mark,until:G.time+6};G.waypoint=pos(mark);G.note('MARKED  /  '+mark.name);G.sound('uav',P)}
    else G.note('AIM AT A VISIBLE RIVAL')
   }
   return;
  }
  if(key==='ping'){G.waypoint=G.lookAtPoint();G.sound('uav',P);return}
  if(key==='jump'){
   if(P.phase==='plane')jumpOut(P);
   else if(P.phase==='dive')openChute(P);
   else if(P.zip||P.ladder){P.zip=P.ladder=null;P.vy=4}
   else if(P.phase==='ground'&&P.grounded&&!P.ride){P.vy=6.6;P.grounded=false;P.prone=false;G.sound('foot',P)}
   else if(P.phase==='ground'&&P.y-W.surface(P.x,P.z)>3.5)openChute(P);
  }
  if(key==='cut'&&P.phase==='chute'&&P.y-W.surface(P.x,P.z)>16)P.phase='dive';
  if(!alive(P))return;
  if(key==='sprint'){if(O.toggle)G.toggled=!G.toggled;if(G.time-G.lastShift<.4)G.tacEnd=G.time+3;G.lastShift=G.time}
  if(key==='camera')G.vehicleCam=!G.vehicleCam;
  if(key==='use'&&P.phase==='ground')nearby()?.[1]();
  if(key==='prone')P.prone=!P.prone;
  if(key==='crouch'&&P.grounded&&Math.hypot(P.vx,P.vz)>7&&P.slide<G.time-.5){P.slide=G.time+.66;P.vx*=1.7;P.vz*=1.7;G.sound('jump',P)}
  if(P.ride)return;
  if(key==='support'){C.support(P,G.waypoint||G.lookAtPoint());return}
  if(['one','two','three'].includes(key)){C.select(P,['one','two','three'].indexOf(key));return}
  if(['swap','reload','grenade','tactical','melee','mode','plate','heal'].includes(key))C[key](P);
 };


 function event(){
  const t=G.time,p=pick(W.pois.filter(p=>dist(p,zone)<zone.r*.8))||zone;
  const type=pick(['sale','hot','supply','cash','supply','storm']);
  G.nextEvent=t+(G.mode==='chaos'?31:69)+rand()*22;
  G.event={...pos(p),type,end:t+40,name:p.name||'Center flare'};
  if(type==='sale')G.sale=t+40;
  if(type==='supply'||type==='hot')for(let i=-1;i<=1;i++)C.dropCrate(p.x+i*15,p.z+7);
  G.note(({sale:'STATIONS  /  30% OFF',supply:'SUPPLY DROP',hot:'HOT ZONE  /  DOUBLE XP',cash:'CASH RUSH  /  $1800',storm:'PAINT STORM'})[type]+'  •  '+G.event.name);
 }
 G.step=dt=>{
  if(G.ended)return;
  const t=G.time+=dt;updateZone();
  if(t>G.nextEvent)event();
  if(G.event&&t>G.event.end)G.event=null;
  if(t-G.lastXP>4&&G.combo>1)G.combo=Math.max(1,G.combo-dt*2);
  const f=clamp((t+flight.offset)/flight.len,0,1);
  flight.x=(f-.5)*1100*flight.ux;flight.z=(f-.5)*1100*flight.uz;
  G.aboard=0;G.left=0;
  for(let a of A){
   if(a.phase==='dead')continue;
   G.left++;
   if(a.phase==='waiting'){if(t>=a.returnAt)redeploy(a);continue}
   if(a.phase==='plane'){
    a.x=flight.x;a.z=flight.z;a.y=flight.y;G.aboard++;
    if(f===1||a.id&&a.jumpAt<=t+flight.offset)jumpOut(a);
    continue;
   }
   if(a.phase==='ground'){
    if(a.id&&a.think<=t)thinkBot(G,a);
    body(a,dt);
   }else fly(a,dt);
   const outside=dist(a,zone)-zone.r;
   a.haze=clamp(a.haze+(outside>0?dt*.34:-dt*.8),0,1);
   if(outside>0&&G.mode!=='training'){
    a.hp-=zone.dps*dt*(a.mask>0?.45:1);
    if(a.mask>0)a.mask=Math.max(0,a.mask-dt);if(a.hp<=0){G.kill(a,null,'haze');continue}
    if(a===P&&Math.floor(t)>Math.floor(t-dt))G.sound('warning',P);
   }else if(a.haze>.1&&a===P)G.escaped=true;
   if(G.event?.type==='cash'&&dist(a,G.event)<65&&a.bank!==G.event){a.bank=G.event;a.cash+=1800;if(!a.id)G.gotCash+=1800;if(a===P)G.note('CASH RUSH  /  +$1800')}
   if(a.id===0&&a.phase==='ground'){
    let spot=findNearest(a,W.pois,95);
    if(spot&&!G.locations.has(spot)){G.gotCash+=250;G.locations.add(spot);G.reward(50,spot.name);a.cash+=250}
    G.spot=spot?.name||'Alder County';
   }
   let shoot=a.id?a.wantsFire:!G.drone&&(G.triggerPress||K.fire&&(!G.single||a.trigger!=="SINGLE")); if(!K.fire)G.single=false;
   a.aim=mix(a.aim,(a.id?a.target:!G.drone&&K.ads)&&!a.ride?1:0,dt*14);
   if(shoot&&!a.ride&&a.phase!=='dive'&&C.fire(a)){
    a.fired=t;a.protect=0;
    if(!a.id){G.shots++;G.single=true}
   }
  }
  G.triggerPress=false;G.lean=mix(G.lean,(+!!K.leanR-!!K.leanL),dt*10);
  C.step(dt);G.updateVehicles(dt);
  if(G.drone&&(G.drone.dead||G.drone.until<=t||!alive(P)))G.drone=null;
  if(G.droneMark&&(G.droneMark.until<t||!alive(G.droneMark.a)))G.droneMark=null;
  if(G.spectate&&G.spectate.phase==='dead')G.spectate=A.find(a=>a.team===P.team&&alive(a))||A.find(alive)||G.spectate;
  if(G.sweep<t){
   const adv=P.advanced>t,uav=P.uav>t,range=adv?370:uav?190:P.scan>t?58:0;
   G.radar=A.filter(a=>alive(a)&&a.team!==0&&(dist(a,P)<range||G.droneMark?.a===a)&&P.jam<=t).map(a=>({...pos(a),yaw:a.yaw,adv}));
   G.sweep=t+(adv?.35:uav?1.8:.4);
  }
  endCheck();
 };
 return G;
}
