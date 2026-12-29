// Ground decisions use sensed contacts and the same combat/interaction APIs as a human.
// No actor locations are retained in memory after line of sight is lost.
const {abs,sin,cos,max,min,atan2,hypot,random:rand,PI}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),sq=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2,
 dist=(a,b)=>Math.sqrt(sq(a,b)), yawTo=(a,b)=>atan2(a.x-b.x,a.z-b.z),
 turn=d=>atan2(sin(d),cos(d)), eye=a=>({x:a.x,y:a.y+a.eye,z:a.z}),
 offset=(a,dx,dz)=>({x:a.x+dx,z:a.z+dz,y:a.y}), stand=a=>a.phase==='ground'&&a.hp>0,
 alive=a=>a.hp>0&&['ground','chute','dive'].includes(a.phase);
const roles=[
 // preferred range, strafe bias, aim steadiness, search radius for supplies
 [13,.41,1.03,30], [28,.43,.94,42], [21,.46,.98,76], [48,.23,1.27,40],
 [38,.22,1.14,40], [6,.22,.93,36], [19,1.17,1.02,43], [18,.47,.96,70],
 [15,.55,1.07,35], [24,.41,.77,58]
];

// A small pooled navigation grid is rebuilt from live geometry only on obstruction.
// Walls removed by combat disappear from the next search. Passage through doors is allowed.
const R=24,N=2*R+1,L=N*N,start=R*N+R,scale=.81;
const solid=new Uint8Array(L),cost=new Float32Array(L),priority=new Float32Array(L),
 parent=new Int16Array(L),open=new Int16Array(L),status=new Uint8Array(L);
const moves=[1,-1,N,-N,1+N,-1+N,1-N,-1-N];
function barrier(b,y){
 return b.kind!=='door'&&(b.kind!=='stairs'||b.y2-b.y1>1.5)&&b.y2>y+.64&&b.y1<y+1.68;
}
function route(W,a,dest){
 const x0=a.x-R*scale,z0=a.z-R*scale;
 solid.fill(0);status.fill(0);cost.fill(Infinity);
 for(const b of W.query(a.x,a.z,R*scale+.42)){
  if(!barrier(b,a.y)&&!(b.kind==='stairs'&&b.y2>a.y+.54&&b.y1<a.y+1.69))continue;
  // Never occupy the agent's current free row with an inflated wall. The
  // opposite margin still seals sub-cell walls so the route cannot tunnel.
  const xb=b.x1-a.x>.293&&b.x1-a.x<.48?.287:.48,xe=a.x-b.x2>.293&&a.x-b.x2<.48?.287:.48;
  const zb=b.z1-a.z>.293&&b.z1-a.z<.48?.287:.48,ze=a.z-b.z2>.293&&a.z-b.z2<.48?.287:.48;
  const i=max(0,Math.ceil((b.x1-x0-xb)/scale)),k=min(N-1,Math.floor((b.x2-x0+xe)/scale));
  if(i>k)continue;
  const j=max(0,Math.ceil((b.z1-z0-zb)/scale)),end=min(N-1,Math.floor((b.z2-z0+ze)/scale));
  for(let t=j;t<=end;t++)solid.fill(1,t*N+i,t*N+k+1)
 }
 solid[start]=0;
 const X=(dest.x-x0)/scale,Z=(dest.z-z0)/scale;
 let count=1,best=start,bestH=Infinity,budget=720;
 open[0]=start;cost[start]=0;priority[start]=0;
 while(count&&budget--){
  let p=0;
  for(let j=1;j<count;j++)if(priority[open[j]]<priority[open[p]])p=j;
  const k=open[p],i=k%N,j=(k/N)|0;
  open[p]=open[--count];status[k]=2;
  const h=(X-i)**2+(Z-j)**2;
  if(h<bestH){best=k;bestH=h}
  if(h<1.1||((!i||!j||i===N-1||j===N-1)&&best===k))break;
  for(let l=0;l<8;l++){
   const q=k+moves[l];
   if(q<0||q>=L||abs(q%N-i)>1||solid[q]||status[q]===2)continue;
   if(l>=4&&(solid[j*N+q%N]||solid[q-q%N+i]))continue;
   const g=cost[k]+(l>=4?1.4142:1);
   if(g>=cost[q])continue;
   parent[q]=k;cost[q]=g;priority[q]=g+1.18*Math.sqrt((X-q%N)**2+(Z-((q/N)|0))**2);
   if(!status[q]){open[count++]=q;status[q]=1}
  }
 }
 const path=[];
 let dir=0;
 for(let u=best;u!==start;u=parent[u]){
  const step=u-parent[u];
  if(step!==dir)path.push({x:x0+u%N*scale,z:z0+((u/N)|0)*scale});
  dir=step
 }
 return path
}

function sense(G,a,m,expert){
 const t=G.time,C=G.combat,from=eye(a),role=a.personality;
 let target=null,best=Infinity,heard=null,noise=0;
 const yaw=a.yaw,radar=a.advanced>t?370:a.uav>t?190:a.scan>t?58:0;
 const sight=(role===3||role===4?138:94)*(G.weather==='fog'?.64:1)*(1-a.haze*.5);
 for(const b of G.actors){
  if(b.team===a.team||!alive(b))continue;
  const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,d2=dx*dx+dz*dz+dy*dy;
  if(d2>max(sight*sight,radar*radar))continue;
  const d=Math.sqrt(d2);
  const pulse=a.jam<=t&&d<radar;
  const sound=t-b.fired<.63&&d<78||d<13&&stand(b)&&(b.vx*b.vx+b.vz*b.vz>22);
  if((pulse||sound)&&1/(d+1)>noise){
   heard=b;noise=1/(d+1);
  }
  if(d>sight||a.flash>t||(!pulse&&!sound&&d>8&&t-a.wounded>1.7&&-sin(yaw)*dx-cos(yaw)*dz<.23*d))continue;
  const score=d*(a.target===b?.63:1)*(role===8&&a.lastKiller===b?.49:1)*(b.phase==='dive'?1.9:1);
  if(score>=best)continue;
  if(C.visible(from,eye(b))){best=score;target=b}
 }
 if(target){
  if(target!==a.target)m.react=t+(.57-.43*expert)*(.72+rand()*.58);
  a.seen={x:target.x,y:target.y,z:target.z,t};
  if(G.teamSize>1&&t>m.share){
   m.share=t+.72;
   for(const ally of G.actors)if(ally!==a&&ally.team===a.team&&stand(ally)&&sq(a,ally)<12100&&!ally.target)ally.seen={...a.seen};
  }
 }else if(heard&&(!a.seen||t-a.seen.t>.45)){
  const fuzz=radar?2:7;
  a.seen={x:heard.x+(rand()-.5)*fuzz,z:heard.z+(rand()-.5)*fuzz,y:heard.y,t}
 }else if(a.seen&&(t-a.seen.t>5.8||sq(a,a.seen)<3))a.seen=null;
 a.target=target;
 return target
}
function shelter(G,a,b){
 const W=G.world;
 let best=Infinity,dest=null;
 for(const box of W.query(a.x,a.z,10)){
  if(box.y2<a.y+1||box.y1>a.y+1.5||['stairs','glass','door','tree'].includes(box.kind))continue;
  const sx=(box.x1+box.x2)/2,sz=(box.z1+box.z2)/2;
  const p={x:clamp(a.x,box.x1,box.x2),y:a.y,z:clamp(a.z,box.z1,box.z2)};
  if(abs(sx-b.x)>abs(sz-b.z))p.x=sx>b.x?box.x2+.73:box.x1-.73;
  else p.z=sz>b.z?box.z2+.73:box.z1-.73;
  const d=sq(a,p);
  if(d>112||d>=best||W.query(p.x,p.z,.3).some(c=>barrier(c,p.y)))continue;
  if(!G.combat.visible(eye(b),{x:p.x,y:p.y+.9,z:p.z})){best=d;dest=p}
 }
 return dest;
}
function provisions(G,a,m,gun){
 const t=G.time,C=G.combat;
 if(a.hp<=57&&a.meds)C.heal(a);else if(a.armor<=53&&a.plates)C.plate(a);
 if(gun.ammo===0||(!a.target&&gun.ammo<gun.max*.65)){
  if(gun.reserve)C.reload(a);
  else{
   let s=a.guns.findIndex(g=>g&&(g.ammo||g.reserve));if(s!==-1)C.select(a,s)
  }
 }
 if(a.support&&m.support<t){
  m.support=t+1;
  if(a.support.includes('UAV')||a.support==='Recon drone'||a.support==='Loadout drop')C.support(a,a);
  else if(a.target){
   if(a.support==='Portable cover')C.support(a);
   else if(sq(a,a.target)>625)C.support(a,offset(a.target,a.target.vx*1.4,a.target.vz*1.4))
  }
 }
 if(t>m.check){
  m.check=t+.39+rand()*.26;
  if(a.target&&sq(a,a.target)<400)return;
  if(C.crates.some(p=>!p.open&&!p.dead&&sq(a,p)<10.2&&abs(a.y-p.y)<3)){
   if(C.interact(a)==='crate'){m.wait=t+.59;m.loot=null}
  }
  if(a.cash>=500&&C.shops.some(p=>sq(a,p)<12.25&&abs(a.y-p.y)<3)){
   const slot=a.armor<70?0:gun.reserve<42?1:gun.tier<4&&a.cash>=1000?3:!a.support&&a.cash>=4500?10:
    !a.support&&a.cash>=3000?7:!a.meds?2:a.plates<2?0:4;
   C.buy(a,slot);m.shop=null;m.spent=t
  }
 }
}
function supplies(G,a,m){
 const t=G.time,role=a.personality,C=G.combat;
 if(m.loot?.open||m.loot?.used||m.loot?.dead)m.loot=null;
 if(t<m.search)return m.shop||m.loot;
 m.search=t+.88+rand()*.39;
 let best=roles[role][3]**2,loot=null,shop=null;
 const usable=v=>sq(G.zone,v)<G.zone.r*G.zone.r;
 const wants=a.cash>=1000&&(a.guns[a.slot].tier<4||!a.plates||a.cash>=3000&&!a.support);
 if(wants&&t-m.spent>9){
  for(const p of C.shops){
   const d=sq(a,p);
   if(d<best&&usable(p)){best=d;shop=p}
  }
 }
 for(const p of C.crates){
  if(p.open||p.dead||p.falling||p===m.avoid)continue;
  const d=sq(a,p)+9*(a.y-p.y)**2;
  if(d>=best||!usable(p))continue;
  if(abs(a.y-p.y)>3.1&&role!==4)continue;
  best=d;loot=p;shop=null
 }
 for(const p of C.items){
  if(p.used||p.target||!['kit','cash','ammo','plates'].includes(p.key)||a.guns[a.slot].reserve>=270&&p.key==='ammo')continue;
  const d=sq(a,p)+5*(a.y-p.y)**2;
  if(d>=best||d>330||!usable(p)||p===m.avoid)continue;
  best=d;loot=p;shop=null
 }
 if(loot!==m.loot)m.discovered=t;
 if(t-m.discovered>11){m.avoid=loot;loot=null}
 m.loot=loot;m.shop=shop;
 return shop||loot
}
function roam(G,a,m){
 const t=G.time,zone=G.zone,role=a.personality;
 if(G.mode==='training'){
  if(!m.dest||t>=m.change||sq(m.dest,a)<5){
   m.dest={x:rand()*64-32,z:rand()*54+1};m.change=t+6
  }
  return m.dest
 }
 if(a.seen&&t-a.seen.t<5.8)return a.seen;
 if(G.teamSize>1){
  if(a.team===0&&G.waypoint&&sq(a,G.waypoint)>65&&dist(G.waypoint,zone)<zone.r)return G.waypoint;
  const leader=G.actors.find(b=>b.team===a.team&&stand(b));
  if(leader&&leader!==a&&sq(a,leader)>196)return offset(leader,5*cos(a.id*2),5*sin(a.id*2));
 }
 const item=supplies(G,a,m);if(item)return item;
 if(G.event&&G.event.type!=='storm'&&(role===7||role===0||sq(a,G.event)<150**2)&&dist(G.event,zone)<zone.r*.88)return G.event;
 if(!m.dest||t>m.change||sq(m.dest,a)<18||sq(m.dest,zone)>(zone.r*.9)**2){
  m.change=t+9+rand()*11;
  const d=dist(zone,a),angle=rand()*PI*2;
  let dest=null,best=Infinity;
  for(const p of G.world.pois){
   const z=dist(p,zone),q=dist(a,p);
   if(q<43||z>zone.r*.82)continue;
   const f=q*(.79+rand()*.64)+z*(role===0?.54:.22);
   if(f<best){best=f;dest=p}
  }
  if(role===4&&d<zone.r*.77&&t-a.land<24){
   const roof=G.world.buildings.find(p=>p.h>7&&sq(a,p)<34**2&&p.roof>a.y+2);
   if(roof)m.dest={x:roof.x,y:roof.roof,z:roof.z}
   else m.dest=null
  }else m.dest=null;
  if(!m.dest){
   const r=dest?20:min(50,zone.r*.51);
   m.dest=offset(dest||zone,r*cos(angle),r*sin(angle))
  }
 }
 return m.dest
}
// Route between building levels using the actual stair aperture.
function stairGoal(W,a,dest,m){
 if(dest.y==null)return dest;
 const building=W.buildings.find(b=>abs(b.x-a.x)<b.w/2&&abs(b.z-a.z)<b.d/2&&a.y<=b.roof+.5);
 if(!building||abs(a.y-dest.y)<.43||abs(dest.x-building.x)>building.w/2||abs(dest.z-building.z)>building.d/2)return dest;
 const up=dest.y>a.y, x=building.stairX, s=building.stairStart, e=building.stairEnd;
 const onStair=abs(a.x-x)<1.14&&a.z>s-.43&&a.z<e+.43;
 const entrance=up?s-.68:e+.68;
 if(onStair||abs(a.x-x)<.8&&abs(a.z-entrance)<1.3){
  m.path=[];return {x,z:up?e+.73:s-.73};
 }
 return {x,z:entrance}
}
function steer(G,a,m,dest,combat){
 const t=G.time,W=G.world;
 if(a.stuck>.36&&W.unstick(a)){m.path=[];m.routeAt=t}
 if(t>(m.observe||0)){
  if(m.lastPos&&sq(a,m.lastPos)>2)a.stuck=Math.min(a.stuck,.1);
  else if(a.stuck>1.08){m.path=[];m.routeAt=t}
  m.lastPos={x:a.x,z:a.z};m.observe=t+1.22
 }
 if(!dest||m.wait>t){a.brainX=0;a.brainZ=0;return}
 if(!combat)dest=stairGoal(W,a,dest,m);
 const d=dist(a,dest);
 if(d<.6){a.brainX=0;a.brainZ=0;return}
 if(m.path.length&&(t>m.until||sq(dest,m.to)>18*18))m.path=[];
 if(m.path.length===0&&t>=m.routeAt&&d>1.1){
  const x=a.x+(dest.x-a.x)*min(1,1.48/d),z=a.z+(dest.z-a.z)*min(1,1.48/d);
  if(a.stuck>.24||W.query(x,z,.36).some(b=>barrier(b,a.y))){
   m.path=route(W,a,dest);
   m.to={x:dest.x,z:dest.z};m.routeAt=t+.83;
   m.until=t+(combat?1.4:5.25);
   if(!m.path.length){
    const k=yawTo(a,dest)+(a.id%2===0?1.60:-1.60);
    m.path=[offset(a,3.34*sin(k),3.34*cos(k))];m.until=t+.63;
   }
  }
 }
 while(m.path.length&&sq(a,m.path.at(-1))<.45)m.path.pop();
 const goal=m.path.at(-1)||dest;
 const range=max(.43,(a.think-t+.048)*(a.fast?9:5.8),dist(a,goal));
 a.brainX=(goal.x-a.x)/range;a.brainZ=(goal.z-a.z)/range;
 if(!combat){
  const yaw=yawTo(a,goal);
  a.yaw+=clamp(turn(yaw-a.yaw),-.97,.97);
  a.pitch*=.44;
 }
}
export function thinkBot(G,a){
 const t=G.time,W=G.world,C=G.combat,training=G.mode==='training',role=a.personality;
 if(!a.memory||a.memory.life!==a.redeploys){
  a.memory={life:a.redeploys,react:0,share:0,support:0,check:0,wait:0,spent:-25,search:0,change:0,
   path:[],routeAt:0,until:0,hide:0,burst:0,strafe:rand()>.5?1:-1,reverse:0,flee:0,grenade:0}
 }
 const m=a.memory,difficulty=G.options.difficulty??2;
 const expert=clamp((.15+difficulty*.202)*a.skill*roles[role][2],.06,1);
 const far=sq(a,G.player)>150*150;
 a.think=t+(far&&!a.target?.273:.114)+rand()*.023;
 a.wantsFire=false;a.fast=false;a.stance=0;
 const b=training?null:sense(G,a,m,expert),gun=C.info(a);
 if(!training)provisions(G,a,m,gun);
 const zone=G.zone,dz=dist(zone,a),edge=zone.r-dz;
 const unsafe=!training&&edge<min(zone.r*.32,26+9*(1-expert));
 let goal;
 if(b){
  const d=dist(a,b),g=G.mode==='realistic'?15.5:9.81;
  // Estimate lead and compensate for gravity, paint drag and lateral wind.
  const flight=hypot(d,b.y-a.y)/gun.velocity;
  const travel=flight*(1+flight*(G.mode==='realistic'?.12:.055));
  const anticipation=(travel+.055)*(.43+.61*expert);
  const tx=b.x+b.vx*anticipation-(G.weather==='rain'?1.38:.34)*travel**2,
   tz=b.z+b.vz*anticipation,ty=b.y+b.eye*(.58+.18*expert)+b.vy*anticipation+g*travel**2*.5;
  const difficultySpread=(.006+(1-expert)**2*.044)*(1+min(2,5/max(1,d)));
  const err=(rand()-rand())*difficultySpread;
  const aim=atan2(a.x-tx,a.z-tz)+err;
  const delta=turn(aim-a.yaw);
  a.yaw+=clamp(delta,-.54-expert*.38,.54+expert*.38);
  a.pitch=clamp(atan2(ty-a.y-a.eye,hypot(a.x-tx,a.z-tz))+(.5-rand())*difficultySpread-.003,-1.44,1.44);
  if(m.reverse<t){m.reverse=t+.82+rand()*1.56;m.strafe=-m.strafe}
  if(m.burst<t){m.burst=t+.7+rand()*.96;m.pause=m.burst-.09-rand()*.29}
  a.wantsFire=t>=m.react&&abs(delta)<.38&&t<m.pause&&b.protect<=t;
  if(a.wantsFire&&a.grenades&&t>m.grenade&&d>18&&d<35&&rand()<.025){C.grenade(a);m.grenade=t+12}
  const seeking=(a.hp<51||a.reloadEnd>t||(a.armor<25&&role===1));
  if(seeking&&t>m.hide){m.hide=t+1.65;m.cover=shelter(G,a,b)}
  if(seeking&&m.cover)goal=m.cover;
  else{
   const move=seeking?-1:clamp((d-roles[role][0])/9,-.65,1),side=m.strafe*roles[role][1];
   const dx=(b.x-a.x)/max(d,.1),dz=(b.z-a.z)/max(d,.1);
   goal=offset(a,6*(move*dx+side*dz),6*(move*dz-side*dx));
  }
  a.stance=+(seeking&&!!m.cover&&sq(a,m.cover)<2||d>35&&role===3);
  if(d>35&&!a.wantsFire)a.fast=true;
 }else{
  goal=roam(G,a,m);
  a.fast=!training&&dist(a,goal)>13;
 }
 if(unsafe){
  goal=zone;a.fast=true;a.stance=0;m.wait=0;
 }
 if(!training){
  for(const p of C.fires)if(sq(a,p)<15&&abs(a.y-p.y)<2){goal=offset(a,(a.x-p.x)*3,(a.z-p.z)*3);a.fast=true;break}
  for(const p of C.raids)if(sq(a,p)<166&&t-p.start<3){
   const d=max(.1,dist(a,p));goal=offset(a,16*(a.x-p.x)/d,16*(a.z-p.z)/d);a.fast=true;break;
  }
 }
 steer(G,a,m,goal,!!b);
 if(training){a.brainX*=.44;a.brainZ*=.44}
}
