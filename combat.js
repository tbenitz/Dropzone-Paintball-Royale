import * as T from 'three';
import {makeFX,rarity} from './effects.js';

const rand=Math.random,roll=n=>Math.floor(rand()*n),pick=a=>a[roll(a.length)],tau=Math.PI*2;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sq=x=>x*x;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const near=(a,b,r)=>sq(a.x-b.x)+sq(a.y-b.y)+sq(a.z-b.z)<r*r;
const point=(a,h)=>({x:a.x,y:a.y+h,z:a.z});
const live=a=>a.hp>0&&(a.phase==='ground'||a.phase==='chute'||a.phase==='dive');
const enemy=(a,b)=>a!==b&&a.team!==b.team;
const colors=[0x08dfff,0xff3dd7,0xffb211,0x96ff18,0xe93149,0x795bff];
const material={glass:0xa6e4fb,wood:0xa06739,door:0x896d4e,metal:0x8f999b,cover:0x446174,fence:0x75513b,tree:0x507329,furniture:0x835c41,barrel:0xeb4021};
const names=['Kestrel 9','Dash MX','Vectorline','Reef 44','Coyote','Cinder AR','Vesper','Lancer 6','Ridge 90','Quill','Parallax','Needle XL','Goliath','Piston','Monsoon','Helix 72','Boreal','Canyon','Jackpot','Havoc','Finch','Comet','Clipper','Firefly'];
const specs=[
 // damage, fire interval, mag, reload, speed, spread, run factor, pellets
 [21,.084,32,1.40,111,.015,1,1],
 [28,.117,27,1.82,137,.010,.96,1],
 [68,.710,8,2.12,190,.004,.91,1],
 [24,.100,72,2.78,123,.019,.83,1],
 [14,.610,8,1.88,94,.087,.93,8],
 [26,.183,16,1.14,101,.015,1.04,1]
];
const variations=[[1,1,1,1,1,1],[.91,.85,1.125,1.08,.94,1.06],[1.18,1.24,.8,.94,1.08,.85],[.96,1.02,1.25,1.12,1.09,.9]];
export const markers=names.map((name,id)=>{
  const [damage,interval,max,reload,velocity,spread,speed,count]=specs[id>>2],v=variations[id%4];
  return {name,id,damage:damage*v[0],interval:interval*v[1],max:Math.round(max*v[2]),duration:reload*v[3],velocity:velocity*v[4],spread:spread*v[5],speed,count};
});
const priceList=[
  ['Armor bundle',500],['Ammo refill',500],['Med kit',600],['Marker upgrade',1000],['Protective mask',1200],['Portable cover',1500],['Recon drone',2000],['UAV',3000],['Counter-UAV',3500],['Paint mortar',4000],['Paint airstrike',4500],['Advanced UAV',6000],['Loadout drop',7500]
].map(([name,price])=>({name,price}));
const stock={meds:[3,0xff4461,'med kit'],plates:[5,0x51cdf2,'armor plate'],grenades:[4,0xfe8b2e,'grenade'],ammo:[320,0xffcd63,'paintballs'],mask:[65,0x64dfe2,'mask'],cash:[Infinity,0x45ff92,'cash'],kit:[5,0x9ab0fe,'upgrade'],support:[1,0xffd15a,'support'],gun:[1,0xd0d4e1,'marker']};
const tierNames=['Standard','Improved','Advanced','Elite','Legendary','Experimental'];
const capacity=(id,tier)=>Math.round(markers[id].max*(1+.085*tier));
const gun=(id,tier=0,spares=2)=>({weapon:id,tier,ammo:capacity(id,tier),reserve:capacity(id,tier)*spares});
const slotOf=a=>a.phase==='chute'?2:a.slot;
const current=a=>a.guns[slotOf(a)];
const score=(g)=>g.tier*10+([3,4,3,3,2,0][g.weapon>>2]);

// Slab test returns the first contact along a finite segment and its outward normal.
function slab(o,dx,dy,dz,b,out){
  let lo=0,hi=out.t,fac=0,j,k,s;
  if(Math.abs(dx)<1e-8){if(o.x<b.x1||o.x>b.x2)return}
  else{
    s=dx>0; j=((s?b.x1:b.x2)-o.x)/dx;k=((s?b.x2:b.x1)-o.x)/dx;
    if(j>lo){lo=j;fac=s?-1:1}if(k<hi)hi=k;if(lo>hi)return;
  }
  if(Math.abs(dy)<1e-8){if(o.y<b.y1||o.y>b.y2)return}
  else{
    s=dy>0;j=((s?b.y1:b.y2)-o.y)/dy;k=((s?b.y2:b.y1)-o.y)/dy;
    if(j>lo){lo=j;fac=s?-2:2}if(k<hi)hi=k;if(lo>hi)return;
  }
  if(Math.abs(dz)<1e-8){if(o.z<b.z1||o.z>b.z2)return}
  else{
    s=dz>0;j=((s?b.z1:b.z2)-o.z)/dz;k=((s?b.z2:b.z1)-o.z)/dz;
    if(j>lo){lo=j;fac=s?-3:3}if(k<hi)hi=k;if(lo>hi)return;
  }
  if(lo<=out.t&&hi>0){
    out.t=lo;out.face=fac||2;out.body=b;
  }
}
export function makeCombat(G){
  const W=G.world,fx=makeFX(G),crates=[],items=[],shops=[],bullets=[],barrels=[],props=[],fires=[],events=[],raids=[],bodies=[],rolling=[];
  let scanTick=0,envTick=0,serial=0;
  const at=(a,text)=>{if(!a.id)G.note(text)};
  const xp=(a,n,t)=>{if(a&&!a.id)G.reward(n,t)};
  const sfx=(sound,pos,range=155)=>{const view=G.spectate||G.player;if(pos===view||near(pos,view,range))G.sound(sound,pos)};
  const wind=()=>G.weather==='rain'?2.75:.68;
  function trace(o,dx,dy,dz,targets=false,owner=null,skip=null,lineOfSight=false){
    const out={t:1,face:0,body:null};
    const broad=Math.max(Math.abs(dx),Math.abs(dz));
    if(broad<=24){
      const boxes=W.query(o.x+dx*.5,o.z+dz*.5,broad*.5+.025);
      for(const b of boxes)if(!b.dead&&b!==skip&&(!lineOfSight||b.kind!=='glass'))slab(o,dx,dy,dz,b,out);
    }else{
      const steps=Math.ceil(broad/22);
      for(let i=0;i<steps&&i/steps<out.t;i++){
        const t=(i+.5)/steps;
        for(const b of W.query(o.x+dx*t,o.z+dz*t,11.05))if(!b.dead&&b!==skip&&(!lineOfSight||b.kind!=='glass'))slab(o,dx,dy,dz,b,out);
      }
    }
    // Terrain may rise between the segment ends.
    const n=Math.max(1,Math.ceil(broad/(targets?2.4:6)));
    for(let j=1;j<=n&&((j-1)/n)<out.t;j++){
      let end=Math.min(out.t,j/n);
      if(W.height(o.x+dx*end,o.z+dz*end)>o.y+dy*end){
        let start=(j-1)/n;
        for(let i=0;i<5;i++){
          const t=(start+end)*.5;
          if(W.height(o.x+dx*t,o.z+dz*t)>o.y+dy*t)end=t;
          else start=t;
        }
        out.t=start;out.face=2;out.body=null;break;
      }
    }
    if(targets){
      const x=o.x+dx*.5,z=o.z+dz*.5,rx=Math.abs(dx)*.5+.47,rz=Math.abs(dz)*.5+.47;
      // Test the oriented vehicle shell below the seat line before testing the driver.
      if(G.vehicles)for(const car of G.vehicles){
        if(Math.abs(car.x-x)>rx+2||Math.abs(car.z-z)>rz+2||car.driver===owner)continue;
        const s=Math.sin(car.yaw),c=Math.cos(car.yaw),px=o.x-car.x,pz=o.z-car.z;
        const local={x:px*c-pz*s,y:o.y-car.y,z:px*s+pz*c};
        const h=car.driver?car.seat+.14:car.eye-.19;
        const box={x1:-car.width,x2:car.width,y1:car.boat?-.14:.13,y2:h,z1:-car.a-.32,z2:car.a+.32,vehicle:car};
        slab(local,dx*c-dz*s,dy,dx*s+dz*c,box,out);
      }
      for(const b of bodies){
        const a=b.actor;
        if(!live(a)||!enemy(a,owner)||Math.abs(a.x-x)>rx||Math.abs(a.z-z)>rz)continue;
        slab(o,dx,dy,dz,b,out);
      }
    }
    return out;
  }
  function visible(from,to){
    return !trace(from,to.x-from.x,to.y-from.y,to.z-from.z,false,null,null,true).face;
  }
  function clear(from,to,skip){
    return !trace(from,to.x-from.x,to.y-from.y,to.z-from.z,false,null,skip).face;
  }
  function bodyBoxes(){
    let count=0;
    for(const a of G.actors)if(live(a)){
      const b=bodies[count]||(bodies[count]={});
      b.x1=a.x-.39;b.x2=a.x+.39;b.z1=a.z-.39;b.z2=a.z+.39;b.y1=a.y;b.y2=a.y+(a.eye||1.64)+.21;
      b.actor=a;count++;
    }
    bodies.length=count;
  }
  function equip(a,redeploy=false){
    const training=G.mode==='training';
    const reserves=redeploy?2:training?10:G.mode==='realistic'?1:3;
    Object.assign(a,{hp:100,armor:redeploy?50:100,cash:training?18000:0,slot:0,
      guns:[gun(0,0,reserves),null,gun(20,0,reserves)],plates:redeploy?0:1,meds:1,grenades:G.mode==='chaos'?4:1,mask:0,
      support:training?'Paint airstrike':'',uav:0,advanced:0,jam:0,scan:0,flash:0,kick:0,
      reloadEnd:0,reloadLength:1,reloadGun:null,ready:0,burst:0,trigger:'AUTO',useReady:0,pingReady:0,shotSeq:0,paintedAt:0,lastPaint:0});
  }
  function info(a,slot=slotOf(a)){
    const g=a.guns[slot];if(!g)return null;
    const m=markers[g.weapon],k=g.tier;
    return {...g,slot,name:m.name,max:capacity(g.weapon,k),mode:a.trigger,speed:m.speed+.008*k,velocity:m.velocity*(1+.035*k),
      reload:a.reloadGun===g&&a.reloadEnd>G.time?clamp(1-(a.reloadEnd-G.time)/a.reloadLength,.001,.999):0};
  }
  function select(a,slot){
    if(a.phase==='chute'||!a.guns[slot]||slot===a.slot)return false;
    a.slot=slot;a.reloadEnd=0;a.reloadGun=null;a.burst=0;
    a.ready=Math.max(a.ready,G.time+.11);
    return true;
  }
  function reload(a){
    const g=current(a);
    if(!g||a.reloadEnd>G.time||g.ammo>=capacity(g.weapon,g.tier))return false;
    if(!g.reserve){at(a,'Out of paint · switch markers');return false}
    a.reloadGun=g;a.reloadLength=markers[g.weapon].duration*(1-.064*g.tier);
    a.reloadEnd=G.time+a.reloadLength;a.burst=0;
    sfx('reload',a,25);
    return true;
  }
  function mode(a){
    a.trigger=a.trigger==='AUTO'?'BURST':a.trigger==='BURST'?'SINGLE':'AUTO';
    a.burst=0;at(a,a.trigger);
  }
  function fire(a,burstRound=false){
    if((a.phase!=='ground'&&a.phase!=='chute')||!live(a)||a.ready>G.time||a.reloadEnd>G.time||(!burstRound&&a.burst))return false;
    const g=current(a);
    if(!g.ammo){
      if(!reload(a)){
        a.ready=G.time+.27;sfx('empty',a,4);
        if(a.id){let n=a.guns.findIndex(w=>w&&(w.ammo||w.reserve));if(n>=0)select(a,n)}
      }
      return false;
    }
    const m=markers[g.weapon],k=g.tier,velocity=m.velocity*(1+.035*k),aim=(a.aim||0);
    const movement=Math.hypot(a.vx||0,a.vz||0);
    const spread=m.spread*(1-k*.069)*(a.phase==='chute'?2.15:1+movement*.046)*(a.stance===1?.8:a.stance===2?.63:1)*(1-(m.count>1?.24:.71)*aim);
    a.protect=0;g.ammo--;a.shotSeq++;
    if(a.trigger==='BURST'&&!burstRound)a.burst=2;
    a.ready=G.time+Math.max(.045,m.interval*(1-.044*k)*(a.trigger==='SINGLE'?1.45:1))+(a.trigger==='BURST'&&!a.burst?.22:0);
    const kick=a.kick||0;
    a.kick=clamp(kick+.26*(1-.08*k),0,1);
    const color=k===5||G.mode==='chaos'?pick(colors):(a.color??colors[a.id%6]);
    const lean=a.id===0&&a.phase==='ground'?(G.lean||0)*.3:0;
    const origin=point(a,a.eye);
    if(lean){
      const side={x:origin.x+Math.cos(a.yaw)*lean,y:origin.y,z:origin.z-Math.sin(a.yaw)*lean};
      if(clear(origin,side))Object.assign(origin,side);
    }
    for(let i=0;i<m.count&&bullets.length<950;i++){
      const yaw=a.yaw+(rand()-rand())*spread*1.8, pitch=a.pitch+(rand()-rand())*spread*1.8+kick*.007;
      const vx=-Math.sin(yaw)*Math.cos(pitch)*velocity,vy=Math.sin(pitch)*velocity,vz=-Math.cos(yaw)*Math.cos(pitch)*velocity;
      bullets.push({x:origin.x,y:origin.y,z:origin.z,vx,vy,vz,owner:a,color,life:3.45,damage:m.damage*(1+k*.032),
        ricochet:k===5&&g.weapon%4===0,burst:k===5&&g.weapon%4===1||G.mode==='chaos'&&a.shotSeq%5===0,
        sticky:k===5&&g.weapon%4===2,blind:k===5&&g.weapon%4===3});
    }
    sfx('fire',a,k<4?150:96);
    return true;
  }
  function damage(a,source,amount,kind='paint'){
    if(!live(a)||a.protect>G.time||!(amount>0)||source&&source!==a&&!enemy(a,source))return false;
    const absorbed=Math.min(a.armor,amount),hp=a.hp;
    a.armor-=absorbed;a.hp=Math.max(0,a.hp-(amount-absorbed));
    const total=absorbed+hp-a.hp;
    const broke=absorbed>0&&a.armor<=0;
    if(kind!=='fire'){
      if(source===G.player)sfx(absorbed?'armor':'hit',source);
      else sfx(absorbed?'armor':'hit',a,30);
    }
    if(source&&source!==a){
      if(kind!=='fire')xp(source,5,'Paint hit');
      if(broke){xp(source,50,'Armor broken');sfx('break',a,36)}
    }
    G.hit(source,a,total,broke?'break':kind);
    if(!a.hp)G.kill(a,source,kind);
    return true;
  }
  function melee(a){
    if(!live(a)||a.phase!=='ground'||a.ready>G.time)return;
    a.protect=0;a.ready=G.time+.47;a.kick=1;
    bodyBoxes();
    const pos=point(a,a.eye-.23),dx=-Math.sin(a.yaw)*Math.cos(a.pitch)*2.6,dy=Math.sin(a.pitch)*2.6,dz=-Math.cos(a.yaw)*Math.cos(a.pitch)*2.6;
    const hit=trace(pos,dx,dy,dz,true,a);
    if(!hit.body)return;
    const target=hit.body.actor;
    if(hit.body.vehicle){
      const v=hit.body.vehicle;
      v.stain=a.color;v.stainedAt=G.time;v.hp=Math.max(0,v.hp-6);
    }else if(target){
      fx.burst(target.x,target.y+target.eye*.72,target.z,a.color,1.6);
      damage(target,a,88,'tag');
    }else strike(hit.body,62,a);
  }
  function grenade(a){
    if(!live(a)||a.phase!=='ground'||a.useReady>G.time)return;
    if(!a.grenades){at(a,'No grenades');return}
    a.protect=0;a.grenades--;a.useReady=G.time+.78;
    const p=a.pitch+.11,s=Math.cos(p)*28;
    bullets.push({x:a.x,y:a.y+a.eye,z:a.z,vx:-Math.sin(a.yaw)*s,vy:Math.sin(p)*28+2,vz:-Math.cos(a.yaw)*s,
      color:a.color,owner:a,large:true,grenade:true,radius:.20,life:1.52,damage:127,blast:8.25});
    sfx('grenade',a,34);
  }
  function supply(a,type){
    if(!live(a)||a.useReady>G.time)return;
    const plate=type==='plates';
    if(!a[type]){at(a,plate?'No plates':'No med kits');return}
    const field=plate?'armor':'hp';
    if(a[field]>=100)return;
    a[field]=Math.min(100,a[field]+(plate?50:70));a[type]--;a.useReady=G.time+1.2;
    sfx('heal',a,16);at(a,plate?'Armor replenished':'Health replenished');
    return true;
  }
  function tactical(a){
    if(!live(a))return;
    if(a.pingReady>G.time){at(a,'Recon ready in '+Math.ceil(a.pingReady-G.time)+'s');return}
    a.pingReady=G.time+26;a.scan=G.time+5;
    sfx('uav',a,45);at(a,'Pulse scan · 5s');
    for(const f of fires)if(near(a,f,6))f.until=G.time;
  }

  // Destructible bodies share the county's collision grid with actors and projectiles.
  function insert(kind,x,y,z,w,h,d,hp,extra={}){
    const box={x1:x-w/2,x2:x+w/2,y1:y,y2:y+h,z1:z-d/2,z2:z+d/2,kind,hp};
    const prop={kind,x,y,z,box,...extra};
    box.prop=prop;W.add(box);
    return prop;
  }
  function after(delay,fn){
    events.push({at:G.time+delay,fn});
  }
  function ignite(x,y,z,source,lifetime=8){
    if(fires.length>=40||W.water?.(x,z)||fires.some(f=>near(f,{x,y,z},1.64)))return;
    const until=G.time+lifetime*(G.weather==='rain'?.32:1);
    fires.push({x,y,z,source,until,next:G.time+rand()*.4});
  }
  function pushBarrel(p,vx,vz){
    if(!p||p.dead||!W.move)return;
    if(!p.moving){rolling.push(p);p.moving=true;p.vx=p.vz=0}
    p.vx=clamp(p.vx+vx,-8,8);p.vz=clamp(p.vz+vz,-8,8);
  }
  function moveBarrels(dt){
    for(let i=rolling.length-1;i>=0;i--){
      const p=rolling[i],b=p.box;
      if(p.dead||Math.abs(p.vx)+Math.abs(p.vz)<.07){
        p.moving=false;rolling.splice(i,1);continue;
      }
      const x=p.x+p.vx*dt,z=p.z+p.vz*dt;
      const obstacle=W.query(x,z,.38).find(c=>c!==b&&c.y2>p.y+.15&&c.y1<p.y+1.07);
      if(obstacle||G.actors.some(a=>live(a)&&near(p,a,.69))){
        if(obstacle?.kind==='barrel')pushBarrel(obstacle.prop,p.vx*.46,p.vz*.46);
        p.vx*=-.4;p.vz*=-.4;continue;
      }
      const y=W.height(x,z);
      if(Math.abs(y-p.y)>.41){p.vx=p.vz=0;continue}
      const k=Math.exp(-dt*3.1);
      p.vx=(p.vx+dt*(y-W.height(x+.16,z))*28)*k;
      p.vz=(p.vz+dt*(y-W.height(x,z+.16))*28)*k;
      p.x=x;p.y=y;p.z=z;
      Object.assign(b,{x1:x-.38,x2:x+.38,y1:y,y2:y+1.12,z1:z-.38,z2:z+.38});
      W.move(b);
    }
  }
  function strike(box,amount,source,depth=0){
    if(!box||box.dead||!Number.isFinite(box.hp)||box.hp<=0)return;
    box.hp-=amount;
    if(box.hp>0)return;
    const kind=box.kind,prop=box.prop;
    const x=(box.x1+box.x2)*.5,z=(box.z1+box.z2)*.5,y=(box.y1+box.y2)*.5;
    W.remove(box);box.dead=true;
    if(prop)prop.dead=true;
    if(kind==='barrel'){
      const color=pick(colors);
      after(.105,()=>{
        if(depth>0){xp(source,150,'Chain reaction ×'+(depth+1));if(source){source.cash+=100;if(!source.id)G.gotCash+=100}}
        explode(x,y,z,8.35,131,source,color,depth+1,'chain');
        ignite(x,box.y1+.05,z,source);
      });
    }else if(kind==='crate'&&!prop.open){
      openCase(prop,source,false);
    }else if(kind==='jammer'&&prop.owner)prop.owner.jammer=null;
    if(fx.close(x,y,z,130)){
      const glass=kind==='glass',n=Math.ceil((glass?30:15)*(G.options.debris||1));
      for(let i=0;i<n;i++){
        const px=box.x1+rand()*(box.x2-box.x1),py=box.y1+rand()*(box.y2-box.y1),pz=box.z1+rand()*(box.z2-box.z1);
        fx.pfx(px,py,pz,(rand()-.5)*7,rand()*4,(rand()-.5)*7,material[kind]??0x998475,(glass?.025:.061)+rand()*.055,.4+rand()*.62);
      }
      sfx('break',{x,y,z},69);
    }
    if(source){if(!source.id)G.gotCash+=kind==='barrel'?70:15;source.cash+=kind==='barrel'?70:15;xp(source,kind==='barrel'?35:10,kind==='glass'?'Glass shattered':'Cover destroyed')}
  }
  function explode(x,y,z,radius,damageBase,source,color,depth=0,kind='blast'){
    const from={x,y,z},chaos=G.mode==='chaos';
    const r=radius*(chaos?1.14:1);
    fx.burst(x,y,z,color,r);sfx('boom',from,265);
    if(fx.close(x,y,z,185)){
      const surface=W.surface(x,z,y+.17);
      if(y-surface<r)fx.splat(x,surface,z,0,1,0,color,r*1.34);
      for(let i=0;i<17;i++){
        const k=rand()*tau,len=rand()*r*.9,px=x+Math.cos(k)*len,pz=z+Math.sin(k)*len;
        const py=W.surface(px,pz,y+1.5);
        if(Math.abs(y-py)<r)fx.splat(px,py,pz,0,1,0,color,.5+rand()*2.1);
      }
    }
    for(const a of G.actors)if(live(a)&&near(a,from,r+2)){
      const to=point(a,a.eye*.56),d=Math.max(.34,distance(to,from));
      if(d>r)continue;
      const force=(1-d/r)*(clear(from,to)?1:.12);
      const knock=force*(chaos?29:16);
      a.vx+=knock*(a.x-x)/d;a.vy+=knock*.57;a.vz+=knock*(a.z-z)/d;
      if(force>.15)a.flash=Math.max(a.flash||0,G.time+.41+force*.65);
      if(force>.08)damage(a,source,damageBase*force,'airstrike'===kind?'airstrike':kind);
    }
    if(G.vehicles)for(const car of G.vehicles)if(near(car,from,r)){
      car.stain=color;car.stainedAt=G.time;
      car.hp=Math.max(0,car.hp-damageBase*.26*(1-distance(car,from)/r));
    }
    // Snapshot before removal because W.remove also updates spatial buckets.
    for(const b of [...W.query(x,z,r)])if(!b.dead&&Number.isFinite(b.hp)){
      const to={x:clamp(x,b.x1,b.x2),y:clamp(y,b.y1,b.y2),z:clamp(z,b.z1,b.z2)};
      const d=distance(from,to);if(d>=r)continue;
      const power=(1-d/r)*(clear(from,to,b)?1:.28);
      strike(b,damageBase*power*(b.kind==='glass'?2:b.kind==='metal'?.7:1),source,depth);
      if(!b.dead&&b.kind==='barrel')pushBarrel(b.prop,(to.x-x)*power*2,(to.z-z)*power*2);
      if(power>.4&&['door','wood','furniture','fence','crate'].includes(b.kind))ignite(to.x,b.y1,to.z,source,5.5);
    }
    for(const item of items)if(near(from,item,r)&&clear(from,item)){
      const d=Math.max(.5,distance(from,item)),s=(1-d/r)*9/d;
      item.vx=(item.x-x)*s;item.vy=4;item.vz=(item.z-z)*s;item.loose=true;item.target=null;
    }
  }
  function burn(){
    for(let i=fires.length-1;i>=0;i--){
      const f=fires[i];if(f.until<=G.time){fires.splice(i,1);continue}
      if(f.next>G.time)continue;
      f.next=G.time+.5;
      for(const a of G.actors)if(live(a)&&near(a,f,2.32)&&clear(f,point(a,.5)))damage(a,f.source,8,'fire');
      for(const b of [...W.query(f.x,f.z,3.2)]){
        if(b.dead||b.y1>f.y+2.2||b.y2<f.y-.24||!['barrel','wood','door','crate','fence','furniture','tree'].includes(b.kind))continue;
        const x=clamp(f.x,b.x1,b.x2),z=clamp(f.z,b.z1,b.z2),d=Math.hypot(x-f.x,z-f.z);
        if(d>3.2)continue;
        if(d<1.8)strike(b,9,f.source,1);
        if(d>1.62&&G.weather!=='rain'&&rand()<.12)ignite(x,b.y1+.1,z,f.source,Math.min(5.5,f.until-G.time+.5));
      }
    }
  }
  function bulletStep(b,dt){
    b.life-=dt;
    const drag=b.large?.056:G.mode==='realistic'?.24:.105;
    const gravity=b.large?14.6:G.mode==='realistic'?15.5:9.81;
    b.vy-=gravity*dt;b.vx+=wind()*dt;
    const k=1-dt*drag;
    b.vx*=k;b.vy*=k;b.vz*=k;
    const dx=b.vx*dt,dy=b.vy*dt,dz=b.vz*dt;
    const hit=trace(b,dx,dy,dz,!b.large,b.owner);
    b.x+=dx*hit.t;b.y+=dy*hit.t;b.z+=dz*hit.t;
    if(b.life<=0){
      if(b.large)explode(b.x,b.y,b.z,b.blast,b.damage,b.owner,b.color,0,b.grenade?'grenade':'airstrike');
      return true;
    }
    if(!hit.face)return false;
    const nx=Math.abs(hit.face)===1?Math.sign(hit.face):0,ny=Math.abs(hit.face)===2?Math.sign(hit.face):0,nz=Math.abs(hit.face)===3?Math.sign(hit.face):0;
    const body=hit.body,a=body?.actor,dot=b.vx*nx+b.vy*ny+b.vz*nz;
    if(body?.vehicle){
      const v=body.vehicle;
      v.hp=Math.max(0,v.hp-b.damage*.19);v.stain=b.color;v.stainedAt=G.time;
      if(fx.close(b.x,b.y,b.z))fx.burst(b.x,b.y,b.z,b.color,.67);
      sfx('armor',v,27);return true;
    }
    if(a){
      const y=b.y-a.y;
      const part=y>a.eye-.115?'helmet':y<a.eye*.47?'leg':Math.min(Math.abs(b.x-a.x),Math.abs(b.z-a.z))>.265?'arm':'torso';
      const mult={helmet:1.65,leg:.78,arm:.85,torso:1}[part];
      if(fx.close(a.x,a.y,a.z))fx.burst(b.x,b.y,b.z,b.color,.68);
      if(b.blind)a.flash=G.time+1.42;
      if(damage(a,b.owner,b.damage*mult,part)){
        a.vx+=b.vx*.005;a.vz+=b.vz*.005;
        a.lastPaint=b.color;a.paintedAt=G.time;
      }
      if(b.burst)explode(b.x,b.y,b.z,2.3,22,b.owner,b.color);
      return true;
    }
    const bounce=b.grenade&&Math.abs(dot)>3||!b.large&&(b.ricochet||body?.kind==='metal'&&Math.abs(dot)<26&&rand()<.33);
    if(bounce){
      const damping=b.grenade?.54:.81;
      b.vx=(b.vx-2*nx*dot)*damping;b.vy=(b.vy-2*ny*dot)*damping;b.vz=(b.vz-2*nz*dot)*damping;
      b.x+=nx*.059;b.y+=ny*.059;b.z+=nz*.059;
      b.ricochet=false;
      return false;
    }
    if(b.large){
      explode(b.x+nx*.05,b.y+ny*.05,b.z+nz*.05,b.blast,b.damage,b.owner,b.color,0,b.grenade?'grenade':'airstrike');
      return true;
    }
    const size=body?.kind==='wood'?.64:body?.kind==='metal'?.93:.77;
    fx.splat(b.x,b.y,b.z,nx,ny,nz,b.color,size,body||'ground');
    if(body)strike(body,b.damage,b.owner);
    if(body?.kind==='barrel'&&!body.dead)pushBarrel(body.prop,b.vx*.016,b.vz*.016);
    if(b.burst)explode(b.x+nx*.06,b.y+ny*.06,b.z+nz*.06,2.9,34,b.owner,b.color);
    if(b.sticky)after(.63,()=>explode(b.x+nx*.1,b.y+ny*.1,b.z+nz*.1,4.1,54,b.owner,b.color));
    for(const f of fires)if(near(b,f,1.55))f.until-=2.4;
    return true;
  }

  function makeCrate(x,y,z,tier,air=false){
    const c=insert('crate',x,y,z,1.36,.72,.85,75,{tier,open:false,air,when:0});
    crates.push(c);return c;
  }
  function scatter(pos,key,value,delay=0){
    if(items.length>=1550&&(G.mode==='training'||G.mode==='endless'))items.splice(0,100);
    if(!value)return;
    const k=rand()*tau,s=.42+rand()*2.3;
    items.push({id:serial++,key,value,x:pos.x,y:pos.y,z:pos.z,vx:Math.sin(k)*s,vy:1.45+rand()*2,vz:Math.cos(k)*s,
      loose:true,target:null,delay:G.time+delay,color:key==='gun'?rarity[value.tier]:stock[key][1]});
  }
  function drop(a){
    const origin=point(a,.59);
    for(const g of a.guns)if(g)scatter(origin,'gun',{...g},.25);
    for(const key of ['cash','grenades','meds','support','mask'])if(a[key])scatter(origin,key,a[key],.23);
    scatter(origin,'plates',a.plates+Math.ceil(a.armor/50),.25);
    const ammo=a.guns.reduce((s,g)=>s+(g?Math.floor(g.reserve*.42):0),0);
    scatter(origin,'ammo',Math.max(16,ammo),.24);
  }
  function openCase(c,a,award=true){
    if(c.open)return;
    c.open=true;c.when=G.time;
    const origin=point(c,.81),k=c.tier,bonus=G.mode==='chaos'||c.air;
    scatter(origin,'gun',gun(roll(20),k,2));if(k>=3&&rand()<.28)scatter(origin,'gun',gun(21+roll(3),k,2));
    scatter(origin,'ammo',32+roll(32)+16*k);
    scatter(origin,'cash',(4+roll(7)+k*3)*(bonus?200:100));
    scatter(origin,pick(['meds','plates','grenades']),1+roll(2));
    if(k>1||rand()<.6||bonus)scatter(origin,'kit',bonus?2:1);
    if(k>2||rand()<.15)scatter(origin,'mask',28);
    if(bonus||rand()<.085)scatter(origin,'support',pick(['UAV','Paint mortar','Paint airstrike','Portable cover']));
    if(c.air){scatter(origin,'plates',3);scatter(origin,'gun',gun(8+roll(4),5,3))}
    if(award){xp(a,25,'Supply case');sfx('crate',c,38)}
    if(fx.close(c.x,c.y,c.z))fx.burst(c.x,c.y+.85,c.z,rarity[k],1);
  }
  function upgrade(a,n=1){
    const g=current(a);
    if(g.tier>=5)return false;
    const old=capacity(g.weapon,g.tier);
    g.tier=Math.min(5,g.tier+n);
    g.ammo+=capacity(g.weapon,g.tier)-old;
    at(a,tierNames[g.tier]+' · '+markers[g.weapon].name+' ↑');
    return true;
  }
  function canTake(a,item){
    const k=item.key;
    if(k==='gun'){
      const g=item.value,i=g.weapon>=20?2:!a.guns[0]?0:!a.guns[1]?1:-1;
      return i>=0&&!a.guns[i]||a.guns.some(w=>w&&w.weapon===g.weapon&&w.tier<g.tier)||a.id&&score(g)>score(current(a));
    }
    if(k==='support')return !a.support;
    if(k==='kit')return current(a).tier<5;
    if(k==='ammo')return a.guns.some(g=>g&&g.reserve<stock.ammo[0]);
    return a[k]<stock[k][0];
  }
  function collect(a,item,manual=false){
    if(!manual&&!canTake(a,item))return false;
    const k=item.key,v=item.value;
    if(k==='gun'){
      const same=a.guns.findIndex(g=>g&&g.weapon===v.weapon&&g.tier<v.tier);
      const i=v.weapon>=20?2:manual?(a.slot===2?0:a.slot):same>=0?same:!a.guns[0]?0:!a.guns[1]?1:a.slot===2?0:a.slot;
      const old=a.guns[i];
      if(old)scatter(point(a,.59),'gun',old,1);
      a.guns[i]=v;if(manual||a.id&&score(v)>score(current(a)))select(a,i);
      if(old===a.reloadGun){a.reloadEnd=0;a.reloadGun=null}
      at(a,'Slot '+(i+1)+' · '+markers[v.weapon].name);
    }else if(k==='ammo'){
      let n=v;
      for(const g of [current(a),...a.guns]){
        if(!g||g.reserve>=320)continue;
        const use=Math.min(n,320-g.reserve);g.reserve+=use;n-=use;if(n<=0)break;
      }
      if(n===v)return false;
      at(a,'+'+(v-n)+' paintballs');
    }else if(k==='kit'){
      if(!upgrade(a,v))return false;
    }else if(k==='support'){
      if(a.support)scatter(point(a,.53),'support',a.support,1);
      a.support=v;at(a,'5 · '+v);
    }else{
      const added=Math.min(stock[k][0]-a[k],v);
      a[k]+=added;if(k==='cash'&&!a.id)G.gotCash+=added;
      at(a,k==='cash'?'+$'+added:k==='mask'?'+'+Math.ceil(added)+'s haze mask':'+'+added+' '+stock[k][2]+(added>1?'s':''));
    }
    item.used=true;sfx('pickup',a,10);
    return true;
  }
  function nearby(a,list,r,allowed,check=true){
    let best=null;
    for(const p of list){
      if(p.dead||!near(a,p,r)||!allowed(p))continue;
      const d=distance(a,p);
      if(check&&!clear(point(a,Math.min(1.19,a.eye)),point(p,p.key?.04:.55),p.box))continue;
      best=p;r=d;
    }
    return best;
  }
  function prompt(a){
    if(a.phase!=='ground')return '';
    const s=nearby(a,shops,3.35,()=>true);
    if(s)return 'E · Buy station';
    const c=nearby(a,crates,3.2,p=>!p.open);
    if(c)return 'E · Open '+tierNames[c.tier].toLowerCase()+' case';
    const item=nearby(a,items,2.92,p=>!p.used&&p.delay<=G.time&&(p.key==='gun'||p.key==='support'));
    if(item)return 'F · '+(item.key==='gun'?tierNames[item.value.tier]+' '+markers[item.value.weapon].name:item.value);
    return '';
  }
  function interact(a){
    if(a.phase!=='ground')return false;
    const s=nearby(a,shops,3.35,()=>true);
    if(s)return 'shop';
    const c=nearby(a,crates,3.2,p=>!p.open);
    if(c){openCase(c,a);return 'crate'}
    return false;
  }
  function swap(a){
    if(a.phase!=='ground')return;
    const item=nearby(a,items,2.92,p=>!p.used&&p.delay<=G.time&&(p.key==='gun'||p.key==='support'));
    if(item)return collect(a,item,true);
  }
  function moveLoot(dt){
    const sweep=G.time>=scanTick;
    if(sweep)scanTick=G.time+.12;
    for(let i=items.length-1;i>=0;i--){
      const p=items[i];
      if(p.used){items[i]=items[items.length-1];items.pop();continue}
      if(!p.target&&sweep&&G.time>p.delay){
        let closest=Infinity;
        const magnet=G.magnet===true?3.6:G.magnet===false?.82:G.magnet??3.6;
        for(const a of G.actors)if(a.phase==='ground'&&live(a)&&near(p,a,a.id?3.45:magnet)){
          const d=distance(p,a);
          if(d<closest&&canTake(a,p)&&clear(p,point(a,a.eye*.66))){
            p.target=a;closest=d;
          }
        }
      }
      if(p.target){
        const a=p.target,goal=point(a,a.eye*.66);
        const d=distance(goal,p);
        if(!live(a)||!canTake(a,p)||d>5.5||!clear(p,goal)){
          p.target=null;p.vx=p.vy=p.vz=0;p.loose=true;continue;
        }
        if(d<.34){collect(a,p);continue}
        const rate=Math.min(1,dt*(4.4+13/(d+.42)));
        const dx=(goal.x-p.x)*rate,dy=(goal.y-p.y)*rate,dz=(goal.z-p.z)*rate;
        const bend=dt*Math.min(2.35,d);
        const next={x:p.x+dx,y:p.y+dy+bend,z:p.z+dz};
        p.y=clear(p,next)?next.y:p.y+dy;p.x=next.x;p.z=next.z;
        if(rand()<.3&&fx.close(p.x,p.y,p.z,15))fx.pfx(p.x,p.y,p.z,0,0,0,p.color,.055,.15,'chip',0);
      }else if(p.loose){
        p.vy-=11.5*dt;
        const dx=p.vx*dt,dy=p.vy*dt,dz=p.vz*dt;
        const hit=trace(p,dx,dy,dz);
        p.x+=dx*hit.t;p.z+=dz*hit.t;p.y+=dy*hit.t;
        if(hit.face){
          if(hit.face===2){p.y+=.155;p.loose=false}
          else if(hit.face===-2)p.vy=-1;
          else {p.x-=dx*.12;p.z-=dz*.12;p.vx*=-.43;p.vz*=-.43}
        }
      }
    }
  }

  function shopList(){
    return priceList.map(o=>({...o,price:G.sale>G.time?Math.round(o.price*.7):o.price}));
  }
  function buy(a,i){
    const offer=shopList()[i];
    if(!offer||!live(a)||!nearby(a,shops,3.65,()=>true)){at(a,'Move closer to station');return false}
    if(a.cash<offer.price){at(a,'Need $'+(offer.price-a.cash)+' more');return false}
    if((i===0&&a.plates===5&&a.armor===100)||(i===1&&a.guns.every(g=>!g||g.reserve>=320))||(i===2&&a.meds>=3)||(i===3&&current(a).tier===5)||(i===4&&a.mask>=60)){
      at(a,'Already full');return false;
    }
    if(i===0){a.armor=100;a.plates=Math.min(5,a.plates+2)}
    if(i===1)for(const g of a.guns)if(g)g.reserve=320;
    if(i===2)a.meds++;
    if(i===3)upgrade(a);
    if(i===4)a.mask=65;
    if(i>=5){
      if(a.support)scatter(point(a,.65),'support',a.support,1.5);
      a.support=offer.name;
    }
    a.cash-=offer.price;sfx('pickup',a,12);
    at(a,(i>=5?'5 · ':'')+offer.name+'  −$'+offer.price);
    return true;
  }
  function dropCrate(x,z){
    const y=W.surface(x,z),c={x,y:y+89,z,tier:4+roll(2),air:true,open:false,falling:true,ground:y};
    crates.push(c);
    if(near(c,G.player,280)){sfx('plane',c,400);G.note('Supply drop inbound')}
    return c;
  }
  function raid(a,t,air){
    const x=clamp(t.x,-694,694),z=clamp(t.z,-694,694),y=W.surface(x,z);
    const yaw=Math.atan2(a.x-x,a.z-z);
    const e={x,y,z,yaw,air,start:G.time};
    raids.push(e);
    if(near(e,G.player,130)){
      sfx('warning',e,135);
      G.note(air?'Incoming paint airstrike':'Incoming paint mortar');
    }
    if(air)after(.7,()=>sfx('plane',e,340));
    const count=air?11:8;
    for(let i=0;i<count;i++){
      const along=air?(i-(count-1)/2)*4:rand()*20-10;
      const across=air?rand()*5-2.5:rand()*20-10;
      const dx=Math.sin(yaw)*along+Math.cos(yaw)*across,dz=Math.cos(yaw)*along-Math.sin(yaw)*across;
      after((air?2.06:1.31)+i*(air?.087:.269),()=>{
        bullets.push({x:x+dx,y:y+(air?48:37),z:z+dz,vx:0,vy:-47,vz:0,color:pick(colors),owner:a,
          large:true,radius:.53,damage:air?188:148,blast:air?10.5:8.65,life:3.7});
      });
    }
  }
  function support(a,target){
    const name=a.support;
    if(!live(a)||a.phase!=='ground')return false;
    if(!name){at(a,'Buy support at a station');return false}
    let t=target;
    if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z))t={x:a.x-Math.sin(a.yaw)*32,z:a.z-Math.cos(a.yaw)*32};
    if(name==='Paint airstrike'||name==='Paint mortar')raid(a,t,name==='Paint airstrike');
    if(name==='Loadout drop')dropCrate(t.x,t.z);
    if(name==='UAV'||name==='Advanced UAV'||name==='Recon drone'){
      const duration=name==='Advanced UAV'?44:name==='UAV'?31:20;
      a.uav=G.time+duration;
      if(name==='Advanced UAV')a.advanced=G.time+duration;
      if(name==='Recon drone'){
        a.scan=G.time+duration;
        const d=insert('drone',a.x,a.y+8,a.z,1.35,.62,1.35,54,{owner:a,until:a.uav});
        d.yaw=a.yaw;d.pitch=-.68;props.push(d);if(!a.id){G.drone=d;G.clearKeys()}
      }
      sfx('uav',a,85);
    }
    if(name==='Counter-UAV'||name==='Portable cover'){
      const isCover=name==='Portable cover';
      const x=a.x-Math.sin(a.yaw)*2.54,z=a.z-Math.cos(a.yaw)*2.54,y=W.surface(x,z,a.y+.4);
      const side=Math.abs(Math.sin(a.yaw))>.707;
      const w=isCover?(side?.26:2.6):.74,d=isCover?(side?2.6:.26):.74;
      if(Math.abs(y-a.y)>.8||!visible(point(a,.71),{x,y:y+.88,z})||
        W.query(x,z,1.32).some(b=>b.y2>y+.09&&b.y1<y+1.55&&b.x1<x+w/2&&b.x2>x-w/2&&b.z1<z+d/2&&b.z2>z-d/2)||
        G.actors.some(b=>live(b)&&near(b,{x,y,z},1.62))){
        at(a,'Clear space needed');return false;
      }
      const prop=insert(isCover?'cover':'jammer',x,y,z,w,isCover?1.54:2.1,d,isCover?226:85,{side,owner:a,until:G.time+(isCover?55:32)});
      props.push(prop);
      if(!isCover)a.jammer=prop;
      sfx(isCover?'crate':'uav',a,48);
    }
    at(a,name+' deployed');a.support='';
    return true;
  }
  function updateProps(dt){
    for(let i=raids.length-1;i>=0;i--)if(G.time-raids[i].start>7)raids.splice(i,1);
    for(let i=props.length-1;i>=0;i--){
      const p=props[i];
      if(p.dead||p.until<G.time){
        if(!p.dead)W.remove(p.box);
        if(p.kind==='drone'&&p.owner.uav===p.until){p.owner.scan=0;p.owner.uav=0}
        props.splice(i,1);continue;
      }
      if(p.kind==='jammer')for(const a of G.actors)if(live(a)&&enemy(a,p.owner)&&near(a,p,220))a.jam=G.time+.36;
      if(p.kind==='drone'&&W.move){
        const a=p.owner;
        let tx=a.x+Math.sin(G.time)*4,tz=a.z+Math.cos(G.time)*4,ty=W.surface(tx,tz)+10+Math.sin(G.time*2);
        if(p===G.drone){
          const k=G.keys,f=+!!k.forward-!!k.back,r=+!!k.right-!!k.left,vertical=+!!k.jump-!!k.crouch;
          const s=Math.sin(p.yaw),c=Math.cos(p.yaw);
          tx=clamp(p.x+10*(c*r-s*f),Math.max(-695,a.x-110),Math.min(695,a.x+110));
          tz=clamp(p.z-10*(s*r+c*f),Math.max(-695,a.z-110),Math.min(695,a.z+110));
          const ground=W.height(p.x,p.z);
          ty=clamp(p.y+vertical*6,ground+3,ground+66);
          if(W.query(p.x+(tx-p.x)*.06,p.z+(tz-p.z)*.06,.9).some(b=>b!==p.box&&b.y2>p.y-.16&&b.y1<p.y+.97)){
           tx=p.x;tz=p.z;ty=p.y+3
          }
        }
        const dx=(tx-p.x)*dt*1.78,dy=(ty-p.y)*dt*1.78,dz=(tz-p.z)*dt*1.78;
        p.x+=dx;p.z+=dz;p.y+=dy;
        const b=p.box;b.x1+=dx;b.x2+=dx;b.z1+=dz;b.z2+=dz;b.y1+=dy;b.y2+=dy;W.move(b);
      }
    }
    for(const c of crates)if(c.falling){
      c.y-=dt*8.25;
      if(c.y<=c.ground){
        c.y=c.ground;c.falling=false;
        c.box=insert('crate',c.x,c.y,c.z,1.36,.72,.85,75).box;c.box.prop=c;
        sfx('crate',c,75);
      }
    }
  }
  function step(dt){
    bodyBoxes();
    for(const a of G.actors)if(live(a)){
      if(a.reloadGun&&G.time>=a.reloadEnd){
        const g=a.reloadGun,n=Math.min(g.reserve,capacity(g.weapon,g.tier)-g.ammo);
        g.ammo+=n;g.reserve-=n;a.reloadGun=null;a.reloadEnd=0;
      }
      if(a.burst>0&&G.time>=a.ready){a.burst--;fire(a,true)}
      a.kick=Math.max(0,a.kick-dt*1.81);
    }
    for(let i=events.length-1;i>=0;i--)if(events[i].at<=G.time){
      const e=events.splice(i,1)[0];e.fn();
    }
    for(let i=bullets.length-1;i>=0;i--)if(bulletStep(bullets[i],dt)){
      bullets[i]=bullets[bullets.length-1];bullets.pop();
    }
    if(G.time>=envTick){
      burn();envTick=G.time+.18;
    }
    if(rolling.length)moveBarrels(dt);
    updateProps(dt);moveLoot(dt);
  }

  const euler=new T.Euler(),rotation=new T.Quaternion();
  function render(dt){
    const time=G.time;
    fx.begin(dt);
    const {place,glow,close,shade}=fx;
    for(const b of bullets)fx.tracer(b);
    for(const a of G.actors)if(a!==G.player&&a.phase==='ground'&&a.grounded&&close(a.x,a.y,a.z,68))shade(a.x,a.y,a.z,1.25,1.18);
    for(const a of G.actors){
      if(a===(G.spectate||G.player)||!live(a)||!a.paintedAt||time-a.paintedAt>35||!close(a.x,a.y,a.z,44))continue;
      for(const sign of [-1,1])place('tracer',a.x+sign*Math.sin(a.yaw)*.218,a.y+a.eye*.69,a.z+sign*Math.cos(a.yaw)*.218,a.yaw,.23,.17,.067,a.lastPaint);
    }
    for(const p of shops)if(close(p.x,p.y,p.z,240)){
      place('kiosk',p.x,p.y,p.z);shade(p.x,p.y,p.z,3.7,2.8);
      if(close(p.x,p.y,p.z,115)){
        const h=p.y+3.14+.17*Math.sin(2*time);
        place('stripe',p.x,h,p.z,time,.48,.125,.125,0x66ffbf);
        place('stripe',p.x,h,p.z,time,.125,.48,.125,0x66ffbf);
        glow(p.x,h,p.z,0x36ffd0,1.78,.6);
        glow(p.x,p.y+1.46,p.z+.6,0x23ffbe,1.52,.34);
      }
    }
    for(const p of barrels)if(!p.dead&&close(p.x,p.y,p.z,152)){
      place('drum',p.x,p.y,p.z);shade(p.x,p.y,p.z,1.83);
    }
    for(const c of crates)if(!c.dead&&close(c.x,c.y,c.z,c.air?470:125)){
      const color=rarity[c.tier];
      place('case',c.x,c.y,c.z);
      const angle=c.open?Math.min(1,(time-c.when)*4.1)*1.92:0;
      rotation.setFromEuler(euler.set(-angle,0,0));
      place('lid',c.x,c.y+.61,c.z-.423,rotation,1,1,1,c.open?0x697078:color);
      if(c.falling)place('canopy',c.x,c.y,c.z);
      else shade(c.x,c.y,c.z,2.92,2.2);
      if(!c.open){
        const dist=distance(G.spectate||G.player,c);
        if(dist<75||c.air){
          place('stripe',c.x,c.y+.29,c.z,0,.33,.062,.894,color,1.8);
          glow(c.x,c.y+.87,c.z,color,1.44,.35+.16*Math.sin(4.4*time+c.x));
          if(dist>6){
            const h=c.air?14:.62;
            place('stripe',c.x,c.y+1.31+h*.5,c.z,0,.044,h,.044,color,1.65);
            glow(c.x,c.y+1.31+h,c.z,color,.82,.64);
          }
        }
      }
    }
    for(const p of props)if(!p.dead&&close(p.x,p.y,p.z,175)){
      if(p.kind==='drone'){
        if(G.drone===p)continue;
        place('stripe',p.x,p.y,p.z,0,1.4,.12,.13,0x384450);
        place('stripe',p.x,p.y,p.z,0,.23,.28,1.16,0x556164);
        for(const sign of [-1,1]){
          place('stripe',p.x+sign*.63,p.y+.06,p.z,time*17,.52,.03,.07,0x151d25);
          glow(p.x+sign*.63,p.y-.08,p.z,sign>0?0xff4433:0x42ffae,.63,1.4);
        }
      }else{
        place(p.kind,p.x,p.y,p.z,p.side?Math.PI*.5:0);shade(p.x,p.y,p.z);
        if(p.kind==='jammer')glow(p.x,p.y+2,p.z,0xff2525,.96,1+.79*Math.cos(time*9));
      }
    }
    for(const p of items)if(!p.used&&close(p.x,p.y,p.z,67)){
      const s=p.target?.72:1,h=p.y+.13+Math.sin(time*3.31+p.id)*.039;
      place(p.key==='gun'?'tag':'bag',p.x,h,p.z,time*1.6+p.id,s,s,s,p.color);
      glow(p.x,h,p.z,p.color,.94,.34);
      if(!p.target&&!p.loose)place('stripe',p.x,h+.31,p.z,0,.023,.42,.023,p.color);
    }
    for(const f of fires)if(close(f.x,f.y,f.z,131)){
      glow(f.x,f.y+.45,f.z,0xff6215,3+rand()*.5,.88);
      if(dt>0){
        fx.pfx(f.x+rand()-.5,f.y+.2,f.z+rand()-.5,rand()*.5,1+rand()*2,0,pick([0xff8a0c,0xffd347,0xee4705]),.75+rand(),.28+rand()*.58,'flash',-.9);
        if(rand()<.36)fx.pfx(f.x,f.y+.92,f.z,rand()*.55,1.4,rand()*.3,0x48434a,2.6,2,'smoke',0);
        if(rand()<.42)fx.pfx(f.x,f.y+.31,f.z,rand()*2-1,rand()*4,rand()*2-1,0xffb522,.034,1,'chip',2);
      }
    }
    for(const e of raids){
      const t=time-e.start;
      if(e.air){
        const d=(2.49-t)*46;
        place('plane',e.x+Math.sin(e.yaw)*d,e.y+51,e.z+Math.cos(e.yaw)*d,e.yaw);
      }
      if(t<3.4){
        for(let i=0;i<18;i++){
          const angle=i*tau/18;
          const x=e.x+Math.sin(angle)*11,z=e.z+Math.cos(angle)*11;
          glow(x,W.surface(x,z)+.6,z,0xff3347,3.7,1.06+Math.sin(time*11)*.64);
        }
      }
    }
    fx.flush();
  }
  function reset(){
    // World.reset removes runtime colliders before this method is called.
    for(const arr of [crates,items,shops,bullets,barrels,props,fires,events,raids,bodies,rolling])arr.length=0;
    fx.reset();scanTick=envTick=serial=0;
    for(const p of W.spawns){
      const {x,y,z}=p;
      if(p.type==='crate'){
        if(rand()<.08&&Math.abs(x)+Math.abs(z)>100)continue;
        const r=rand();
        const tier=G.mode==='chaos'?2+roll(4):r<.028?5:r<.09?4:r<.22?3:r<.43?2:r<.73?1:0;
        makeCrate(x,y,z,tier);
      }else if(p.type==='shop')shops.push(insert('shop',x,y,z,1.41,2.03,.96,Infinity));
      else if(p.type==='barrel')barrels.push(insert('barrel',x,y,z,.76,1.12,.76,26));
    }
  }
  return {equip,drop,fire,reload,select,grenade,heal:a=>supply(a,'meds'),plate:a=>supply(a,'plates'),
    support,interact,prompt,buy,get shop(){return shopList()},step,render,reset,visible,info,crates,
    swap,melee,tactical,mode,damage,dropCrate,shops,items,barrels,bullets,fires,raids,props,explode,strike};
}
