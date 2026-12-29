import {dist,clamp,angle,wrap,alive} from './match.js';
import * as T from 'three';
const white='#f3fafb',orange='#ff8033',mint='#62ffe1',ice='#6cbcff',ink='#061521e0',muted='#bfd0da';
const rcolor=['#d6dee3','#7ee58d','#7dc6ff','#d691ff','#ffcc41','#ff595f'];
const tau=2*Math.PI;
const clock=n=>{n=Math.max(0,Math.floor(n));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
const pointer=(ctx,x,y,yaw,col,size)=>{
 ctx.save();ctx.translate(x,y);ctx.rotate(-yaw);ctx.fillStyle=col;ctx.strokeStyle=ink;ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(0,-size);ctx.lineTo(size*.67,size*.8);ctx.lineTo(0,.4*size);ctx.lineTo(-size*.67,size*.8);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
};
function baseMap(W){
 const m=document.createElement('canvas');m.width=m.height=1400;const c=m.getContext('2d');c.translate(700,700);
 for(let x=-700;x<700;x+=5)for(let z=-700;z<700;z+=5){
  let h=W.height(x,z);c.fillStyle=h<2?'#235678':'hsl(161,18%,'+(24+Math.floor(h/7)*1.7+clamp((h-W.height(x+5,z+5))*2,-6,6))+'%)';c.fillRect(x,z,5,5)
 }
 for(let r of W.roads){
  c.beginPath();for(let [x,z] of r)c.lineTo(x,z);
  c.lineJoin='round';c.lineWidth=14;c.strokeStyle='#20303b';c.stroke();c.lineWidth=8;c.strokeStyle='#99a3a3';c.stroke()
 }
 for(let b of W.buildings){c.fillStyle='#0b2537';c.fillRect(b.x-b.w/2+3,b.z-b.d/2+3,b.w,b.d);c.fillStyle='#b9c9c6';c.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d)}
 c.fillStyle='#b3dfff1e';for(let i=-700;i<700;i+=100){c.fillRect(i,-700,1,1400);c.fillRect(-700,i,1400,1)}return m
}
export function setupHud(G){
 const canvas=document.querySelector('#hud'),c=canvas.getContext('2d'),O=G.options;
 const notes=[],xp=[],point=new T.Vector3();
 let map,red='#ff5362',mapState={};
 G.ui={clear(){notes.length=xp.length=0;map??=baseMap(G.world)},reward(n,label,combo){xp.unshift({n,label,t:G.time,combo});xp.length=Math.min(3,xp.length)}};
 G.note=msg=>{if(msg&&msg!==notes[0]?.msg||G.time-notes[0]?.t>1){notes.unshift({msg,t:G.time});notes.length=Math.min(notes.length,3)}};
 G.resizeHud=()=>{canvas.width=innerWidth;canvas.height=innerHeight};
 function radar(ctx,x,y,size,big=false){
  const P=G.spectate||G.player,Z=G.zone,F=G.flight,W=G.world,plane=P.phase==='plane',air=P.phase!=='ground',jam=P.jam>G.time;
  const span=big?1400/G.zoom:plane?1440:air?650:220,scale=size/span;
  const center=big?{x:clamp(P.x,-700+span/2,700-span/2),z:clamp(P.z,-700+span/2,700-span/2)}:plane?{x:0,z:0}:P;
  const px=p=>x+(p.x-center.x)*scale,py=p=>y+(p.z-center.z)*scale;
  if(big)mapState={x:center.x,z:center.z,span};
  const dot=(p,r,color)=>{ctx.beginPath();ctx.arc(px(p),py(p),r,0,tau);ctx.fillStyle=color;ctx.fill()};
  const mark=(p,msg,color,sz=big?19:14,off=0)=>{
   ctx.font=sz+'px Narrow';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.fillStyle=color;
   ctx.strokeText(msg,px(p),py(p)+sz*.33+off);ctx.fillText(msg,px(p),py(p)+sz*.33+off)
  };
  ctx.save();ctx.beginPath();ctx.rect(x-size/2,y-size/2,size,size);ctx.clip();ctx.fillStyle='#0a202d';ctx.fill();
  ctx.drawImage(map,x-(700+center.x)*scale,y-(700+center.z)*scale,scale*1400,scale*1400);
  ctx.lineWidth=2;ctx.strokeStyle='#ff9086';ctx.beginPath();ctx.arc(px(Z),py(Z),Z.r*scale,0,tau);ctx.stroke();
  ctx.rect(x-size/2,y-size/2,size,size);ctx.fillStyle='#d4183370';ctx.fill('evenodd');
  if(plane||big&&G.time<24){
   ctx.beginPath();ctx.setLineDash([8,6]);ctx.moveTo(px({x:-F.ux*550}),py({z:-F.uz*550}));ctx.lineTo(px({x:F.ux*550}),py({z:F.uz*550}));ctx.strokeStyle=white;ctx.stroke();ctx.setLineDash([]);
   pointer(ctx,px(F),py(F),F.yaw+Math.PI,white,big?16:7);
  }
  if(big){
   for(let p of W.pois)mark(p,p.name.toUpperCase(),white,18,-18);
   if(G.event)mark(G.event,G.event.type.toUpperCase(),orange,20,24);
   for(let v of G.vehicles)mark(v,'V','#b4deff',14);
   ctx.beginPath();ctx.moveTo(px(Z),py(Z));ctx.lineTo(px(Z)+(G.end.x-Z.x)*scale*.15,py(Z)+(G.end.z-Z.z)*scale*.15);ctx.strokeStyle=orange;ctx.stroke();
  }
  if(!plane||big){
   for(let p of G.shops)mark(p,'$',mint,big?23:17);
   for(let p of G.combat.crates)if(!p.open&&!p.dead&&(p.air||big&&p.tier>=4||!big&&!air&&dist(P,p)<55&&G.mode!=='realistic'))dot(p,p.air?6:2.4,p.air?orange:rcolor[p.tier]);
  }
  dot(Z,big?8:5,orange);dot(Z,2.2,white);
  if(G.lastDeath)mark(G.lastDeath,'×',red,24);
  if(G.waypoint)mark(G.waypoint,'◆','#fdff68',20);
  for(let b of G.actors)if(b!==P&&b.team===P.team&&alive(b))pointer(ctx,px(b),py(b),b.yaw,mint,8);
  if(!jam)for(let p of G.radar){if(p.adv)pointer(ctx,px(p),py(p),p.yaw,red,8);else dot(p,5,red);if(Math.abs(p.y-P.y)>3)mark(p,p.y>P.y?'▲':'▼',red,10,-9)}
  if(!plane)pointer(ctx,px(P),py(P),P.yaw,white,big?16:10);
  if(jam){ctx.fillStyle='#b0d0f377';for(let i=0;i<size;i+=5)ctx.fillRect(x-size/2,y-size/2+i,size,Math.random()*3);mark(P,'JAMMED',red,25)}
  ctx.lineWidth=2;ctx.strokeStyle='#ecffffaa';ctx.strokeRect(x-size/2,y-size/2,size,size);ctx.restore()
 }
 G.clickMap=(u,v)=>{let x=mapState.x+mapState.span*(u-.5),z=mapState.z+mapState.span*(v-.5);G.waypoint={x,z,y:G.world.surface(x,z)};G.sound('uav',G.player)};
 const txt=(s,x,y,size=16,col=white,align='left',font='Narrow')=>{
  c.fillStyle=col;c.textAlign=align;c.font=size+'px '+font;c.shadowColor='#021420e3';c.shadowBlur=3;c.shadowOffsetY=1;
  c.fillText(s,x,y);c.shadowBlur=0;c.shadowOffsetY=0;
 };
 const rect=(x,y,w,h,col=ink)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const line=(x1,y1,x2,y2,color,width=1)=>{c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
 G.hud=()=>{
  const ratio=clamp(Math.min(innerHeight/720,innerWidth/1140),.62,1.55),w=canvas.width/ratio,h=canvas.height/ratio,m=w/2,n=h/2;
  c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
  const P=G.spectate||G.player,C=G.combat,t=G.time,Z=G.zone,g=C.info(P),air=['dive','chute'].includes(P.phase),plane=P.phase==='plane',safe=Z.r-dist(P,Z),real=G.mode==='realistic';
  red=O.access?'#ffea52':'#ff5261';
  if(G.view==='map'){const el=document.querySelector('#map');if(el)radar(el.getContext('2d'),400,400,800,true)}
  if(G.view==='results')return;
  if(P.haze>.01||G.damageTime>t-.68||P.flash>t){
   const grad=c.createRadialGradient(m,n,h*.18,m,n,h*.84);
   grad.addColorStop(0,'#f42c3100');grad.addColorStop(1,'rgba(255,32,47,'+clamp(Math.max(P.haze*.85,(G.damageTime-t+.7)*1.2),0,.95)+')');
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   if(P.flash>t||t-G.damageTime<.6){
    c.save();c.globalAlpha=.43;c.fillStyle=P.flash>t?'#307ed6':'#f22a82';
    for(let i=0;i<40;i++){c.beginPath();c.arc(m+Math.cos(i*47)*w*.46,n+Math.sin(i*31)*h*.47,i%6===1?44:6+i%10,0,tau);c.fill()}c.restore()
   }
   if(G.damageTime>t-.68){let a=G.damageDir-P.yaw;c.beginPath();c.arc(m,n,90,-a-1.92,-a-1.22);c.lineWidth=6;c.strokeStyle=red;c.stroke()}
  }
  if(G.drone){
   rect(m-215,h-151,430,60);txt('RECON   /   '+Math.ceil(G.drone.until-t)+'s     •     LMB  MARK     •     C  RETURN',m,h-126,19,mint,'center');
   txt('WASD  MOVE    /    SPACE  ASCEND    /    CTRL  DESCEND',m,h-103,16,white,'center');
  }
  if(G.droneMark){const b=G.droneMark.a;point.set(b.x,b.y+b.eye+.45,b.z).project(G.camera);
   if(point.z>0&&point.z<1)txt('◆ '+b.name,m+m*point.x,n-n*point.y,17,red,'center')
  }
  if(G.scope){
   c.beginPath();c.arc(m,n,h*.435,0,tau);c.rect(0,0,w,h);c.fillStyle='#02101af5';c.fill('evenodd');line(m-h*.435,n,m+h*.435,n,ink,2);line(m,n-h*.435,m,n+h*.435,ink,2);
   for(let i=1;i<=9;i++)line(m-7,n+i*20,m+7,n+i*20,ink)
  }
  // Heading ribbon, true center and waypoint bearings.
  const deg=-(G.drone||P).yaw*180/Math.PI,dirs=['N','NE','E','SE','S','SW','W','NW'];
  for(let i=Math.floor(deg/5)*5-50;i<deg+51;i+=5){
   let x=m+(i-deg)*4.5,heading=(i%360+360)%360;
   if(i%15===0)txt(heading%45===0?dirs[heading/45]:heading,x,34,heading%45===0?19:14,white,'center');
   rect(x,41,1.5,i%15===0?9:4,white)
  }
  txt('▼',m,18,13,white,'center');
  const bearing=(p,col,title)=>{
   const b=wrap(angle(G.drone||P,p)-(G.drone||P).yaw),x=m-clamp(b*258,-244,244);
   txt((b>.95?'◀ ':b<-.95?'▶ ':'◆ ')+title+' '+Math.round(dist(p,P))+' M',x,68,16,col,'center');
  };
  bearing(Z,orange,'FLARE');if(G.waypoint)bearing(G.waypoint,'#fcff79','');
  if(!real||plane){
   rect(23,23,176,202);radar(c,111,111,170);txt('M   /   '+(G.spot||'Alder County').toUpperCase(),33,216,15);
   txt('N',111,43,14,white,'center');
  }
  if(safe<0){rect(m-139,87,278,32,'#95172de8');txt('IN HAZE    •    '+Math.ceil(-safe)+' M TO SAFETY',m,110,19,white,'center')}
  else if(!real)txt('SAFE  /  '+Math.floor(safe)+' M INSIDE',26,248,16,mint);
  let active=G.actors.filter(a=>a.phase!=='dead').length;
  rect(w-272,23,248,46);rect(w-272,23,3,46,orange);
  txt(active,w-256,56,28);txt('LEFT',w-220,54,14,muted);txt(P.kills,w-173,56,28);txt('TAGS',w-145,54,14,muted);
  txt(['training','endless'].includes(G.mode)?clock(t):clock(G.duration-t),w-37,55,23,white,'right');
  G.feed.filter(e=>t-e.t<6).slice(0,4).forEach((e,i)=>txt(e.k+'   ×   '+e.v+(e.back?'    ↻':''),w-28,96+i*21,16,e.k==='YOU'?mint:white,'right'));
  for(let a of G.actors)if(a!==P&&a.team===P.team&&alive(a)){
   point.set(a.x,a.y+2.3,a.z).project(G.camera);if(point.z>0&&point.z<1)txt('◆ '+a.name,m+point.x*m,n-point.y*n,16,mint,'center');
  }
  if(G.waypoint){
   let p=G.waypoint;point.set(p.x,p.y+1,p.z).project(G.camera);
   if(point.z>0&&point.z<1)txt('◆ '+Math.round(dist(P,p))+' m',m+point.x*m,n-point.y*n,19,'#fbff6a','center')
  }
  if(plane||air){
   if(air){
    const height=P.y-G.world.surface(P.x,P.z),l=h*.29;
    rect(w-94,n-l/2-52,66,l+104);rect(w-64,n-l/2,4,l,'#71818a');let bar=l*clamp(height/350,0,1);
    rect(w-64,n+l/2-bar,4,bar,mint);rect(w-74,n+l/2-bar,24,3,white);
    txt(Math.round(height)+' M',w-61,n-l/2-24,21,white,'center');txt(Math.round(-P.vy)+' M/S',w-61,n+l/2+35,17,mint,'center');
   }
   const title=plane?'SPACE    /    JUMP':P.phase==='dive'?'SPACE    /    OPEN CHUTE':'PARACHUTE OPEN';
   rect(m-157,h-144,314,45,plane?orange:ink);txt(title,m,h-113,25,plane?'#071e2b':white,'center');
   txt(plane?G.aboard+' ABOARD     •     M  PICK A LANDING SITE':P.phase==='dive'?'WASD  STEER    /    AUTOMATIC DEPLOYMENT':'WASD  GLIDE    /    X  CUT    /    LMB  FIRE',m,h-73,16,white,'center')
  }
  if(P.phase==='chute'&&P.pitch<-.18&&!real){
   let x=P.x,z=P.z;
   for(let s=0;s<3;s++){
    let tt=clamp((P.y-G.world.surface(x,z))/Math.max(4,-P.vy),0,22);
    x=clamp(P.x+P.vx*tt,-696,696);z=clamp(P.z+P.vz*tt,-696,696)
   }
   point.set(x,G.world.surface(x,z)+.25,z).project(G.camera);
   if(point.z>0&&point.z<1&&Math.abs(point.y)<.48&&Math.abs(point.x)<.6){
    const a=m+m*point.x,b=n-n*point.y;
    c.strokeStyle=mint;c.lineWidth=2;c.beginPath();c.ellipse(a,b,18,9,0,0,tau);c.stroke();txt('LAND',a,b+25,13,mint,'center')
   }
  }
  if(!plane&&!G.spectate){
   const x=25,y=h-89;
   rect(x,y,252,65);rect(x,y-29,252,26,ink);rect(x,y-29,4,26,P.life?mint:orange);
   txt(['training','endless'].includes(G.mode)?'↻  UNLIMITED DROPS':P.life?'↻  REDEPLOYMENT AVAILABLE  /  '+P.life:'↻  EARN 1 ELIMINATION TO REDEPLOY',x+12,y-10,15,P.life?mint:white);
   txt('HP',x+11,y+26,14,muted);txt(Math.ceil(P.hp),x+11,y+51,24);
   rect(x+55,y+15,181,10,'#415565');rect(x+55,y+15,1.81*P.armor,10,ice);rect(x+144,y+15,3,11,ink);
   rect(x+55,y+33,181,15,'#49525a');rect(x+55,y+33,1.81*P.hp,15,P.hp<30?red:white);
   txt('$'+P.cash.toLocaleString(),x+3,y-44,23,mint);txt(G.xp+' XP   ×'+G.combo.toFixed(1),x+250,y-44,17,white,'right');
   rect(x,y+60,252*((G.stats.xp+G.xp)%1000)/1000,4,orange);
   if(g&&!P.ride){
    rect(w-279,y-13,254,78);rect(w-279,y-13,4,78,rcolor[g.tier]);
    txt(g.name.toUpperCase(),w-261,y+15,22,rcolor[g.tier]);txt(g.mode+'   /   T'+(g.tier+1),w-261,y+40,15,muted);
    txt(g.ammo,w-88,y+36,42,g.ammo<6?orange:white,'right','Anton');txt('/ '+g.reserve,w-80,y+34,18);
    txt('G  '+P.grenades+'    •    4  '+P.plates+'    •    H  '+P.meds+'    •    Q  '+(P.pingReady>t?Math.ceil(P.pingReady-t)+'s':'SCAN'),w-26,y-26,17,white,'right');
    if(P.uav>t)txt((P.advanced>t?'ADVANCED UAV':'RECON')+'   /   '+Math.ceil(P.uav-t)+'s',w-26,y-76,16,mint,'right');if(P.support)txt('5    /    '+P.support.toUpperCase(),w-26,y-54,19,mint,'right');
    if(g.reload)rect(m-60,n+56,120*g.reload,4,mint);
    if(!g.ammo&&!g.reload)txt('R   /   RELOAD',m,n+55,18,orange,'center');
   }else if(P.ride)txt(P.ride.name+'   /   '+Math.round(Math.abs(P.ride.speed)*3.6)+' KM/H    •    C  CAMERA',w-26,h-38,23,white,'right')
  }
  if(alive(P)&&!P.ride&&P.phase!=='dive'&&!real){
   const r=6+P.kick*11;
   if(P.aim<.8)for(let i=0;i<4;i++){const x=Math.cos(i*1.571),y=Math.sin(i*1.571);line(m+x*r,n+y*r,m+x*(r+7),n+y*(r+7),white,2)}
   rect(m-1.5,n-1.5,3,3,G.scope?red:white);
  }
  if(G.hitTime>t-.18){
   for(let x of [-1,1])for(let y of [-1,1])line(m+x*6,n+y*6,m+x*14,n+y*14,G.fragTime>t-.18?red:mint,3);
   txt(G.damageLabel,m+22,n+4,16,mint)
  }
  if(P.phase==='ground'&&!G.spectate){
   const hint=G.context()?.[0];if(hint){let s=/^[EF] ·/.test(hint)?hint:'E · '+hint;rect(m-128,n+75,256,35);txt(s.toUpperCase(),m,n+99,19,white,'center')}
  }
  xp.filter(e=>t-e.t<1.7).forEach((e,i)=>{let u=clamp((t-e.t)/1.1,0,1);txt('+'+e.n+'   '+e.label.toUpperCase(),m+64,n-26-i*22-u*10,17,'#ffdf76');if(u<1)rect(m+45-(m-140)*u*u,n-25+(n-5)*u*u-77*Math.sin(u*3.14),6,6,'#ffe87a')});
  notes.filter(b=>t-b.t<2.6).forEach((b,i)=>txt(b.msg,27,h-165-i*22,17,i?white:mint));
  if(G.fragTime>t-1.8)txt('ELIMINATED    /    '+G.fragName.toUpperCase(),m,h*.76,23,white,'center');
  if(P.phase==='waiting'){rect(0,0,w,h,'#02121a80');txt('REDEPLOYING   '+Math.max(0,P.returnAt-t).toFixed(1),m,n,48,mint,'center','Anton')}
  if(G.spectate)txt('SPECTATING   /   '+P.name+'      •      SPACE  NEXT     R  RESTART',m,h-45,21,white,'center');
  if(t>G.duration-10&&!['endless','training'].includes(G.mode))txt('OVERTIME   /   MOST TAGS WINS IN '+Math.ceil(G.duration+40-t)+'s',m,h-34,18,orange,'center');
  if(O.monitor){let info=G.perf;rect(24,260,227,125);[info.fps+' FPS   '+Math.round(1000/Math.max(1,info.fps))+' ms   /   '+Math.round(G.scale*100)+'%',info.calls+' CALLS    '+Math.round(info.tris/1000)+'K TRIANGLES',Math.max(0,active-1)+' AI    '+C.bullets.length+' SHOTS    '+C.items.length+' ITEMS',G.world.regions+' BATCHES    '+(C.props.length+C.barrels.filter(b=>!b.dead).length+C.fires.length)+' PROPS',Math.round((performance.memory?.usedJSHeapSize||0)/1048576)+' MB JS   •   '+(info.fps<28?'TRY PERFORMANCE':'STABLE')].forEach((s,i)=>txt(s,35,282+i*22,16))}
 };
}
