// Alder County transport. Chassis and tyres use the equipment material channel.
// Each parked vehicle uses one distant draw or a chassis plus independent wheels.
import * as T from 'three';
const stainMix=new T.Color();
import {part,group,mesh,surface,ink,makeFighter} from './models.js';

const dark=0x172125,steel=0xa7b2b1,alloy=0x49565b,black=0x101618,beige=0xcabc9e,amber=0xffa115;
const {sin,cos,atan2,hypot,abs,PI,min,max}=Math,clamp=(n,r)=>max(-r,min(r,n)),sides=[-1,1];
const types=[
 // name, width radius, eye height, maximum speed, wheel radius, axle offset, seat height
 ['Ridge ATV',.69,1.49,23,.312,.676,.752],
 ['Trail bike',.408,1.564,31,.346,.737,.799],
 ['Scout buggy',.924,1.379,28,.382,1.053,.583],
 ['Pit cart',.714,1.488,17,.273,.819,.686],
 ['Courier truck',.996,1.618,22,.387,1.376,.742],
 ['Rally compact',.901,1.238,29,.303,1.087,.487],
 ['River skiff',.955,1.241,27,0,1.315,.473]
];
const paints=[0xff6f27,0x31cbbb,0xb8cc45,0xeebb29,0x8aa2af,0xf1374f,0xf59c31];

function tyre(m,type){
 const [,w,,,r]=types[type],bike=type===1,t=bike?.068:.135;
 m.pipe(-t,0,0,t,0,0,r-.007,black,.08,20);
 for(const s of sides){
   m.pipe(s*t,0,0,s*(t+.014),0,0,r*.85,dark,.12,16,r*.618);
   m.pipe(s*(t+.013),0,0,s*(t+.021),0,0,r*.601,steel,.66,16,r*.561);
   m.pipe(s*(t+.02),0,0,s*(t+.022),0,0,r*.5,black,.12,16);
   m.pipe(s*(t+.022),0,0,s*(t+.034),0,0,r*.211,alloy,.68,8);
   for(let i=0;i<6;i++){
     const a=i*PI/3;
     m.box(s*(t+.025),r*.342*cos(a),r*.342*sin(a),.017,r*.369,.047,alloy,.41,0,[a,0,0]);
   }
 }
 for(let i=0;i<21;i++){
   const a=i*2*PI/21;
   m.box(0,r*.979*cos(a),r*.979*sin(a),t*1.89,.027,.05,0x242627,.09,0,[a,0,(i%2?1:-1)*.09]);
 }
}
function motorsport(m,bike){
 const width=bike?.237:.564;
 m.box(0,.456,0,bike?.301:.49,.362,.951,dark,.24,.083);
 m.box(0,.684,.037,bike?.214:.389,.173,1.358,ink,.48,.056,[.012,0,0]);
 m.box(0,.764,.168,bike?.197:.354,.097,.724,rubberSeat,.16,.034);
 m.box(0,.798,-.287,bike?.271:.421,.22,.469,ink,.61,.076,[.137,0,0]);
 m.pipe(0,.66,-.46,0,1.041,-.327,.046,dark,.42);
 m.box(0,1.066,-.411,.231,.104,.093,dark,.33,.028,[-.49,0,0]);
 m.box(0,1.091,-.367,.179,.066,.012,0x1b3633,.27,.008,[-.49,0,0]);
 for(let i=-3;i<=3;i++)m.box(i*.021,1.099,-.361,.013,.024,.011,i<2?0x52e6c7:amber,1.53,0,[-.49,0,0]);
 m.pipe(-.421,1.06,-.31,.421,1.06,-.31,.024,alloy,.72);
 m.box(0,1.031,-.377,.188,.083,.114,dark,.42,.02,[-.35,0,0]);
 m.box(0,1.062,-.332,.111,.031,.036,0x71eadc,1.47,0,[-.35,0,0]);
 m.box(0,.688,.734,.207,.073,.041,0xff3422,1.57,.012);
 for(const s of sides){
   m.pipe(.242*s,1.071,-.31,.454*s,1.072,-.279,.032,black,.11);
   m.pipe(.337*s,1.061,-.333,.421*s,1.239,-.42,.012,alloy,.41,6);
   m.box(.431*s,1.224,-.411,.153,.082,.027,black,.21,.013,[0,-.233*s,.034*s]);
   m.box(.431*s,1.224,-.393,.139,.068,.009,0x537279,.97,.004,[0,-.233*s,.034*s]);
   m.pipe(s*.153,.339,.27,s*(bike?.159:.298),.56,.899,.043,steel,.56);
   m.pipe(s*(bike?.159:.298),.56,.899,s*(bike?.167:.317),.576,.942,.039,black,.13);
   m.pipe(s*(bike?.128:.237),.327,.369,s*(bike?.107:.223),.695,-.419,.022,ink,.52);
   m.box(s*(bike?.182:.342),.321,0,bike?.124:.286,.047,.458,alloy,.31,.011);
   for(let i=0;i<5;i++)m.box(s*(bike?.151:.25),.424+i*.033,-.093,.037,.016,.256,steel,.45);
   if(bike){
     m.pipe(.117*s,.344,-.745,.111*s,.959,-.373,.021,steel,.63);
     m.pipe(.117*s,.331,.757,.141*s,.35,.179,.029,alloy,.39);
   }else{
     for(const t of sides){
       m.pipe(.133*s,.446,t*.489,.506*s,.307,t*.667,.048,alloy,.38);
       m.pipe(.401*s,.295,t*.667,.261*s,.714,t*.677,.031,steel,.51);
       m.box(.423*s,.679,t*.691,.401,.112,.651,ink,.51,.042,[-.116*t,0,0]);
       m.box(.423*s,.602,t*.934,.379,.131,.127,dark,.26,.041);
     }
     m.pipe(.369*s,.467,-.888,.476*s,.776,-.913,.021,alloy,.56);
     m.box(.34*s,.673,-.961,.195,.068,.062,0xffe2aa,2.3,.013);
   }
 }
 if(bike){
   m.box(0,.758,-.736,.244,.078,.546,ink,.54,.033,[.081,0,0]);
   m.box(0,.892,-.563,.236,.199,.146,alloy,.4,.039,[-.311,0,0]);
   m.box(0,.911,-.648,.187,.108,.076,0xffe6aa,2.3,.026,[-.311,0,0]);
 }else{
   m.box(0,.576,-.705,.55,.367,.413,dark,.24,.061);
   for(let i=0;i<4;i++)m.box(0,.49+.048*i,-.921,.417,.021,.023,alloy,.47);
   for(let i=0;i<5;i++)m.box(0,.803,.479+.114*i,.884,.043,.051,black,.31);
   for(const s of sides)m.box(s*.364,.76,.71,.041,.051,.551,black,.26);
   m.pipe(-.458,.433,-.947,.458,.433,-.947,.036,steel,.32,8);
 }
}
const rubberSeat=0x2c3332;
function four(m,type){
 const [,w,,,,a,seat]=types[type],truck=type===4,cart=type===3,buggy=type===2;
 const box=w-.143,front=a+.34,top=cart?1.861:truck?1.99:buggy?1.794:1.597;
 const hood=cart?.728:truck?1.071:buggy?.854:.807;
 m.box(0,seat*.672,0,box*2,.257,a*2+.566,dark,.29,.076);
 m.box(0,hood-.136,-a,2*box,.322,.783,ink,.58,.067,[.13,0,0]);
 m.box(0,hood-.203,-front-.051,box*1.088,.231,.078,black,.19,.023);
 for(let i=0;i<4;i++)m.box(0,hood-.256+.04*i,-front-.095,box*.993,.016,.025,alloy,.35);
 m.box(0,seat-.153,.165,1.47*box,.21,.574,rubberSeat,.26,.044);
 m.box(0,seat+.163,.429,box*1.479,.521,.154,cart?beige:alloy,.22,.041,[.137,0,0]);
 m.box(0,seat+.359,-.692,box*1.713,.171,.306,black,.29,.034);
 m.box(0,seat+.406,-.536,.326,.069,.013,0x12403b,.38,.005);
 for(const s of sides) {
   m.box(s*.279,seat+.346,-.536,.143,.083,.026,alloy,.53,.009);
   for(let i=0;i<5;i++)m.box(s*.279,seat+.319+i*.014,-.519,.116,.009,.009,black,.13);
   m.box(s*.199,seat+.386,-.525,.027,.054,.013,s>0?amber:steel,.32,.006);
   m.box(s*.371,seat+.397,-.518,.023,.036,.013,ink,.45,.005);
 }
 m.box(0,seat+.237,-.654,box*1.559,.133,.173,rubberSeat,.11,.029);
 m.box(0,seat+.485,-.689,1.652*box,.021,.249,dark,.26,.009);
 for(let i=0;i<19;i++)m.box((i-9)*.061,seat+.497,-.728,.026,.004,.094,black,.12);
 for(let i=-3;i<=3;i++)m.box(.041*i,seat+.406,-.527,.021,.018,.011,i>1?amber:0x75effb,1.94);
 m.pipe(0,seat+.267,-.697,0,seat+.336,-.443,.041,alloy,.41);
 m.ring(0,seat+.336,-.443,.174,.019,black,.21,[-.344,0,0]);
 m.pipe(-.159,seat+.336,-.443,.159,seat+.336,-.443,.014,steel,.56);
 m.box(0,seat+.336,-.443,.114,.073,.055,black,.21,.023);
 for(const s of sides){
   const x=s*box;
   for(const t of sides){
     m.pipe(0,.374,t*a,x,.354,t*a,.058,alloy,.38,8);
     m.box(x*.874,hood-.081,t*a,buggy?.299:.424,buggy?.111:.175,truck?.951:.836,buggy?dark:ink,.46,.038,[-t*.061,0,0]);
   }
   m.box(x*.803,hood-.168,-front-.067,.194,.127,.078,dark,.24,.024);
   m.box(x*.803,hood-.164,-front-.116,.147,.077,.035,0xffecbf,2.1,.011);
   m.box(x*.803,hood-.131,front+.008,.152,.118,.076,0xff3121,1.66,.011);
   m.pipe(x*.937,hood,-.857,x*.886,top,-.478,.042,buggy?ink:alloy,.5,8);
   m.pipe(x*.886,top,-.478,x*.886,top,.467,.046,buggy?ink:alloy,.39,8);
   m.pipe(x*.886,top,.467,x*.937,hood,.623,.044,buggy?ink:alloy,.48,8);
   m.pipe(x*.913,hood+.102,-.769,x+s*.189,hood+.153,-.598,.021,black,.34,8);
   m.box(x+s*.189,hood+.153,-.598,.137,.104,.066,0x648a94,.97,.021,[0,-s*.182,0]);
   if(buggy){
     m.pipe(x*.996,.508,.512,x*.996,.84,-.713,.037,ink,.56);
     m.pipe(x*.996,.819,.512,x*.996,.503,-.713,.037,ink,.56);
     m.pipe(x*.886,top,.467,x*.793,.669,1.312,.04,ink,.4);
   }else if(!cart) {
     m.box(x*.936,hood-.216,-.069,.103,.493,1.586,ink,.56,.029);
     m.box(x*.999,hood-.091,.31,.024,.041,.205,dark,.26,.009);
     m.box(x*.999,hood-.296,.017,.027,.062,1.232,black,.25);
     m.box(x*.987,hood-.295,.013,.034,.021,1.206,steel,.47);
   }
   if(truck)m.box(x*.938,hood-.167,1.179,.115,.53,1.014,ink,.5,.047);
   if(!cart&&!truck&&!buggy)m.pipe(x*.886,top,.467,x*.89,hood,1.213,.048,alloy,.4);
 }
 m.box(0,.439,-front-.084,1.76*box,.11,.161,alloy,.48,.032);
 m.box(0,.421,front-.028,1.773*box,.113,.142,alloy,.43,.034);
 m.box(0,hood-.213,front-.086,1.183*box,.391,.112,ink,.53,.038);
 m.box(0,hood-.186,front-.016,.414,.119,.061,beige,.17,.011);
 if(!buggy)m.box(0,top+.023,0,1.951*box,.105,cart?1.51:1.142,cart?beige:ink,.48,.047);
 else{
   m.pipe(-box*.907,top,-.459,box*.907,top,-.459,.053,black,.2);
   m.pipe(-box*.907,top,.467,box*.907,top,.467,.052,black,.2);
   m.ring(0,1.012,1.127,.302,.106,black,.12,[0,0,0]);
 }
}
function skiff(m) {
 m.loft(0,0,0,[[-.339,.366,1.126],[.234,.897,1.937],[.306,.868,1.942],[.333,.763,1.807],[.129,.671,1.629],[.129,0,0]],ink,.44,22);
 m.loft(0,0,0,[[.128,.811,1.813],[.189,.871,1.921]],black,.21,22);
 m.box(0,.354,.121,1.089,.226,.542,beige,.16,.072);
 m.box(0,.469,.416,1.103,.318,.123,dark,.24,.043);
 m.box(0,.54,-.724,.873,.649,.382,dark,.32,.077);
 m.box(0,.853,-.679,.654,.084,.342,alloy,.52,.031);
 m.ring(0,.773,-.431,.154,.018,steel,.54,[-.279,0,0]);
 m.pipe(0,.721,-.697,0,.773,-.431,.038,black,.32);
 m.box(0,.148,1.939,.368,.736,.411,alloy,.66,.084);
 m.box(0,.49,1.939,.401,.271,.444,black,.38,.059);
 m.box(0,.485,2.148,.381,.072,.047,ink,.61);
 for(const s of sides){
   m.pipe(s*.669,.303,-.821,s*.651,.572,-.982,.019,steel,.59);
   m.pipe(s*.651,.572,-.982,s*.343,.567,-1.636,.019,steel,.59);
   m.pipe(s*.343,.567,-1.636,s*.281,.333,-1.722,.019,steel,.59);
   m.oval(s*.661,.54,-.978,.059,.048,.06,s===1?0x6ae799:0xff4423,1.94,8);
 }
}

function chassis(type,color) {
  const root=group(),rig=group(root),wheels=[],mat=surface(color);
  const [,w,,,r,a]=types[type];
  const body=mesh(rig,part('car'+type,m=>{
    if(type<2)motorsport(m,type===1);else if(type===6)skiff(m);else four(m,type)
  }),mat);
  body.castShadow=body.receiveShadow=true;
  if(type===4||type===5){
    const top=type===4?1.99:1.597,hood=type===4?1.071:.807;
    const glass=mesh(rig,part('windshield'+type,m=>m.box(0,0,0,(w-.143)*1.81,hypot(top-hood,.379),.014,0xbde4ea,.36)),glassMaterial,0,(top+hood)/2,-.668);
    glass.rotation.x=atan2(.379,top-hood);
  }
  if(r)for(const s of type===1?[0]:sides)for(const t of sides){
    const tyreMesh=mesh(rig,part('tyre'+type,m=>tyre(m,type)),mat,s*(w-.141),r,t*a);
    tyreMesh.castShadow=true; wheels.push(tyreMesh);
  }
  const distant=mesh(root,part('farCar'+type,m=>{
    m.box(0,r+.249,0,w*1.76,.473,a*2+.478,ink,.21);
    m.box(0,r+.54,.039,w*1.295,type>1?.488:.194,a,dark,.17);
    for(const s of sides)for(const t of sides)if(r)m.box(s*(w-.129),r,t*a,.254,r*2,r*1.893,black,.12);
  }),mat);
  const shadow=mesh(root,part('carShadow'+type,m=>m.oval(0,.011,0,w*1.22,.019,a*1.58,black,.1)),shadowMaterial);
  return {root,rig,wheels,distant,mat,shadow};
}
const glassMaterial=new T.MeshPhongMaterial({color:0x7ba3b1,transparent:true,opacity:.159,depthWrite:false,shininess:63,side:T.DoubleSide});
const shadowMaterial=new T.MeshBasicMaterial({color:0x13191c,transparent:true,opacity:.33,depthWrite:false});

export function setupVehicles(G){
  const W=G.world,vehicles=G.vehicles=[],driver=makeFighter(G.options?.paint??0xff8122,2);
  driver.visible=false;
  function add(x,z,yaw,type){
    const [name,width,eye,max,r,a,seat]=types[type],boat=type===6,y=boat?2:W.height(x,z);
    const art=chassis(type,paints[type]); G.scene.add(art.root);
    vehicles.push({name,width,eye,max,boat,r,a,seat,type,art,home:{x,z,y,yaw}});
  }
  let n=0;
  for(const s of W.spawns)if(s.type==='atv'){
    const type=[0,1,2,0,3,1,4,0,2,5][n%10];
    add(s.x,s.z,(n%4)*PI*.5,type);n++;
  }
  for(const road of W.roads||[])for(let i=1;i<road.length;i++){
    const [x0,z0]=road[i-1],[x1,z1]=road[i],dx=x1-x0,dz=z1-z0,len=hypot(dx,dz);
    if(len<181)continue;
    const x=x0+.51*dx+3.42*dz/len,z=z0+.51*dz-3.42*dx/len;
    if(W.water(x,z)||W.query(x,z,2.25).length||vehicles.some(v=>hypot(v.home.x-x,v.home.z-z)<57))continue;
    add(x,z,atan2(-dx,-dz),[5,4,2,3,0,5,1][n++%7]);
  }
  if(W.river)for(const x of [-528,-285,-102,156,381,526]){
    const z=W.river(x)+11;
    if(W.water(x,z)&&!W.query(x,z,2.11).length)add(x,z,-PI*.5,6)
  }
  function grade(v){
    const {x,z,yaw,a,width}=v,s=sin(yaw),c=cos(yaw),h=W.height;
    v.pitch=clamp(atan2(h(x-s*a,z-c*a)-h(x+s*a,z+c*a),2*a),.54);
    v.bank=clamp(atan2(h(x+c*width,z-s*width)-h(x-c*width,z+s*width),2*width),.49);
  }
  G.resetVehicles=()=>{
    driver.removeFromParent(); driver.visible=false;
    for(const v of vehicles){
      Object.assign(v,v.home,{speed:0,driver:null,hp:100,bank:0,pitch:0,roll:0,steer:0,spin:0,stain:null,stainedAt:-100,lastYaw:v.home.yaw});
      const {root,rig,shadow,wheels}=v.art;
      root.position.set(v.x,v.y,v.z);root.rotation.y=v.yaw;
      if(!v.boat)grade(v);
      rig.rotation.set(v.pitch,0,v.bank);
      rig.position.y=0;shadow.visible=!v.boat;shadow.rotation.copy(rig.rotation);
      for(const wheel of wheels)wheel.rotation.set(0,0,0);
      v.art.mat.accent.set(paints[v.type]);
    }
    G.updateVehicles(0);
  };
  G.updateVehicles=dt=>{
    const p=G.spectate||G.player||{},t=G.time||0;
    driver.visible=false;
    for(const v of vehicles){
      const {root,rig,distant,wheels,shadow,mat}=v.art;
      const d=hypot(v.x-(p.x||0),v.z-(p.z||0));
      root.visible=d<293||!!v.driver;
      if(!root.visible)continue;
      distant.visible=d>93&&!v.driver;
      rig.visible=!distant.visible;
      shadow.visible=rig.visible&&!v.boat;
      if(!rig.visible)continue;
      if(v.hp<100||v.stain!=null) {
        mat.accent.set(paints[v.type]);
        if(v.stain!=null)mat.accent.lerp(stainMix.set(v.stain),.39+.55*max(0,1-(t-v.stainedAt)*.39));
        mat.accent.multiplyScalar(.26+.74*max(0,v.hp/100));
      }
      if(!v.driver){
        v.speed=0;
        if(v.boat)rig.position.y=.027*sin(t*1.72+v.z);
        continue;
      }
      const speed=abs(v.speed),turn=clamp((v.yaw-v.lastYaw)/max(.0001,dt)*.356,.49);
      v.lastYaw=v.yaw;
      v.steer+=(turn-v.steer)*min(dt*13,1);
      v.roll+=((v.type===1?-.64:.157)*v.steer*min(1,speed*.111)-v.roll)*min(dt*7,1);
      root.position.set(v.x,v.boat?2:v.y,v.z);root.rotation.y=v.yaw;
      if(!v.boat)grade(v);
      rig.rotation.set(v.pitch+(v.boat?.044*sin(t*2.1):0),0,v.bank+v.roll);
      rig.position.y=v.boat?.027*sin(t*1.72):min(.043,speed*.0016)*sin(t*19);
      shadow.rotation.set(v.pitch,0,v.bank);
      if(v.r){
        v.spin=(v.spin-dt*v.speed/v.r)%(2*PI);
        for(const w of wheels)w.rotation.set(v.spin,w.position.z<0?v.steer:0,0,'YXZ')
      }

      if(G.vehicleCam||v.driver!==G.player){
        if(driver.parent!==rig)rig.add(driver);
        driver.visible=true;
        driver.position.set(0,v.seat-.046,.079);driver.rotation.z=v.roll*.28;
        driver.pose({phase:'ride',time:t});
      }
    }
  };
  G.resetVehicles();
}
