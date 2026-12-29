import * as T from 'three';
import {buildWorld} from './world.js';
import {buildSky} from './sky.js';
import {createMatch,clamp,dist} from './match.js';
import {makeAircraft,makeHands,makeFighter} from './models.js';
import {setupVehicles} from './vehicles.js';
export function engine(G){
 const O=G.options,canvas=document.getElementById('world');
 const r=G.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:O.aa,powerPreference:'high-performance'});
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.04;r.autoClear=false;r.info.autoReset=false;
 const S=G.scene=new T.Scene(),cam=G.camera=new T.PerspectiveCamera(75,1,.045,2100);
 const sky=buildSky(G);
 G.world=buildWorld(S);createMatch(G);setupVehicles(G);
 const P=G.player,C=G.combat,F=G.flight,plane=makeAircraft(),view=new T.Scene(),hands=makeHands(),first=new T.PerspectiveCamera(75,1,.016,16);
 S.add(plane);
 const hemi=new T.HemisphereLight(0xe8f7ff,0xc59e82,1.7),sun=new T.DirectionalLight(0xfff1db,2.2);
 sun.position.set(-4,6,3);view.add(hands,hemi,sun);view.environment=null;view.environmentIntensity=.65;
 const rigs=[],perf=G.perf={fps:0,calls:0,tris:0};let dynamic=1,frames=0,since=0;
 G.resize=()=>{
  G.scale=Math.max(.5,Math.min(1.4,O.res*dynamic,[.78,.97,1.15,1.4][O.quality]));
  r.setSize(Math.round(innerWidth*G.scale),Math.round(innerHeight*G.scale),false);
  cam.aspect=first.aspect=innerWidth/innerHeight;first.updateProjectionMatrix();cam.updateProjectionMatrix();
  G.resizeHud();
 };
 G.resize();
 function pose(a,g){
  return {time:G.time,phase:a.phase,stance:a.stance,speed:Math.hypot(a.vx,a.vz),sprint:+a.sprint,
    aim:a.aim,pitch:a.pitch,fire:clamp(1-(G.time-a.fired)*9,0,1),hit:clamp(1-(G.time-a.wounded)*5,0,1),
    reload:g?.reload||0,weapon:g?.weapon||0,tier:g?.tier||0,color:a.color,shake:O.shake}
 }
 const look=new T.Vector3(),forward=new T.Vector3();
 G.render=(dt=1/60)=>{
  const a=G.spectate||P,t=G.time,g=C.info(a),aim=a.aim||0,planeView=a.phase==='plane',air=a.phase==='dive'||a.phase==='chute',ride=a.ride;
  plane.visible=planeView;
  if(planeView){plane.position.set(F.x,F.y,F.z);plane.rotation.y=F.yaw;plane.pose({time:t,aboard:G.aboard||G.actors.length})}
  const speed=Math.hypot(a.vx,a.vz),motion=O.shake*(1-aim),lean=(a===P?G.lean:0);
  let bob=motion*(planeView?.012*Math.sin(t*32):air?.017*Math.sin(t*9):a.grounded?.023*Math.sin(t*14)*Math.min(1,speed/7):0);
  const crouch=t-a.land;
  if(crouch>=0&&crouch<.3)bob-=motion*.15*Math.sin(crouch*10.47);
  cam.position.set(a.x+Math.cos(a.yaw)*lean*.3,a.y+a.eye+bob,a.z-Math.sin(a.yaw)*lean*.3);
  cam.rotation.set(a.pitch+motion*(a.kick||0)*.014,a.yaw,-lean*.13+motion*(air?.017*Math.sin(t*2):planeView?.004*Math.sin(t*6):0),'YXZ');
  if(ride&&G.vehicleCam){
   look.set(a.x,a.y+1.1,a.z);cam.getWorldDirection(forward);cam.position.copy(look).addScaledVector(forward,-6.7);
   cam.position.y=Math.max(cam.position.y+1.65,G.world.height(cam.position.x,cam.position.z)+1.3);cam.lookAt(look);
  }
  if(G.drone){
   const d=G.drone;
   cam.position.set(d.x,d.y+.28,d.z);
   cam.rotation.set(d.pitch,d.yaw,0,'YXZ');
  }
  const precision=g&&g.weapon>=8&&g.weapon<12;
  G.scope=precision&&aim>.84;
  cam.fov=O.fov+(a.sprint&&!air?4:0)+((precision?22:48)-O.fov)*aim;
  cam.updateProjectionMatrix();
  first.fov=75-27*aim;first.updateProjectionMatrix();
  const p=cam.position;
  G.world.update(p.x,p.y,p.z,t,O.quality,O.viewRange,O.trees);sky();
  for(let i=0;i<Math.max(G.actors.length,rigs.length);i++){
   const b=G.actors[i];
   let rig=rigs[i];
   if(!b||planeView&&b.y>F.y-4||!G.drone&&(b===P||b===a)||b.phase==='plane'||(b.phase==='waiting'||b.phase==='dead')&&t-b.died>O.bodyLife){if(rig)rig.visible=false;continue}
   const d=dist(b,G.drone||a);
   if(d>(air||planeView?575:[180,265,340,450][O.quality])){if(rig)rig.visible=false;continue}
   if(!rig){rig=rigs[i]=makeFighter(b.color,i);S.add(rig)}
   rig.visible=true;rig.position.set(b.x,b.y,b.z);rig.rotation.y=b.yaw;
   const data=pose(b,C.info(b));data.distance=d;if(data.phase==='waiting')data.phase='dead';rig.pose(data)
  }
  C.render(dt);r.info.reset();r.clear();r.render(S,cam);
  if(!G.drone&&!ride&&!planeView&&!G.scope&&!['waiting','dead'].includes(a.phase)){
   hands.pose(pose(a,g));r.clearDepth();r.render(view,first);
  }
  perf.calls=r.info.render.calls;perf.tris=r.info.render.triangles;
  frames++;since+=G.frameTime||dt;
  if(since>1.25){
   perf.fps=Math.round(frames/since);frames=since=0;
   const prev=dynamic;dynamic=O.dynamic?clamp(dynamic+(perf.fps<29?-.09:perf.fps>=51?.055:0),.64,1):1;
   if(prev!==dynamic)G.resize();
  }
  G.hud();
 };
}
