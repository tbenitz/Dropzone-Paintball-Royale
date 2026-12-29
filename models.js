// DROPZONE | custom character, equipment and transport meshes. All units are metres.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V=T.Vector3, C=T.Color, PI=Math.PI, Y=new V(0,1,0), sides=[-1,1], 
 ink=-1, black=0x121920, dark=0x283339, rubber=0x1a2123, slate=0x42515b, steel=0x83929b, 
 bone=0xd3d9d7, yellow=0xffb01b, glacier=0x6effee;
const cache=new Map();
function part(key,build) {
  if(!cache.has(key)) {
    const m=new Batch(); build(m);
    cache.set(key,m.finish());
  }
  return cache.get(key);
}
function group(parent,x=0,y=0,z=0){
  const g=new T.Group(); if(parent) parent.add(g); g.position.set(x,y,z); return g;
}
function mesh(parent,geo,mat,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat); m.position.set(x,y,z); parent.add(m); return m;
}
// Batch disconnected shells together while retaining an accent channel, fabric grain,
// gloss range and lit instruments. One draw per moving bone, shared across the roster.
function surface(tint=yellow) {
  const m=new T.MeshPhongMaterial({vertexColors:true,shininess:43,specular:0x626770,side:T.DoubleSide});
  m.accent=new C(tint);
  m.onBeforeCompile=shader=>{
    shader.uniforms.dzTint={value:m.accent};
    shader.vertexShader='attribute vec2 dzTrim; varying vec2 dzFinish; varying vec3 dzPos; uniform vec3 dzTint;\n'+
    shader.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
      vColor.rgb *= mix(vec3(1.),dzTint,dzTrim.x); dzFinish=dzTrim; dzPos=position;`);
    shader.fragmentShader='varying vec2 dzFinish; varying vec3 dzPos;\n'+
    shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float f=dzFinish.y;
    vec3 p=fract(floor(dzPos*820.)*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    float noiseValue=fract((p.x+p.y)*p.z);
    diffuseColor.rgb*=.88+.22*noiseValue;
    if(f>1.01) totalEmissiveRadiance+=diffuseColor.rgb*f;
    else totalEmissiveRadiance+=diffuseColor.rgb*.15;
    specularStrength*=min(1.,f);
    if(f>.91 && f<1.01) {
      vec3 r=reflect(-normalize(vViewPosition),normal);
      totalEmissiveRadiance+=vec3(.38,.53,.65)*smoothstep(.06,.22,r.y)*.32 +
        vec3(.98,.86,.61)*pow(clamp(1.-abs(r.y-.32),0.,1.),60.)*.35;
    }`);
  };
  return m;
}
class Batch {
  constructor(){this.v=[];this.n=[];this.c=[];this.t=[];this.i=[]}
  add(g,x,y,z,col,f=.2,rotation=null) {
    if(rotation instanceof T.Quaternion)g.applyQuaternion(rotation);
    else if(rotation)g.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rotation)));
    const c=new C(col===ink?0xffffff:col),p=g.attributes.position.array,n=g.attributes.normal.array,start=this.v.length/3;
    for(let k=0;k<p.length;k+=3) {
      this.v.push(p[k]+x,p[k+1]+y,p[k+2]+z);
      this.n.push(n[k],n[k+1],n[k+2]);
      const ao=.91+.09*n[k+1]; this.c.push(c.r*ao,c.g*ao,c.b*ao); this.t.push(col===ink?1:0,f);
    }
    const index=g.index?.array;
    if(index) for(const k of index)this.i.push(start+k);
    else for(let j=0;j<p.length/3;j++) this.i.push(start+j);
    return this;
  }
  box(x,y,z,w,h,d,col,f=.2,r=0,rot=null){
    return this.add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),x,y,z,col,f,rot);
  }
  oval(x,y,z,w,h,d,col,f=.15,n=10,rot=null) {
    return this.add(new T.SphereGeometry(1,n,Math.max(5,n>>1)).scale(w,h,d),x,y,z,col,f,rot);
  }
  pipe(x1,y1,z1,x2,y2,z2,r,col,f=.4,n=10,r2=r){
    const dir=new V(x2-x1,y2-y1,z2-z1),len=dir.length(),q=new T.Quaternion().setFromUnitVectors(Y,dir.normalize());
    return this.add(new T.CylinderGeometry(r2,r,len,n),(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,col,f,q)
  }
  ring(x,y,z,r,t,col,f=.4,rot=null,n=18){
    return this.add(new T.TorusGeometry(r,t,5,n),x,y,z,col,f,rot);
  }
  // Tailored elliptical cross sections, bottom to top. Optional extent around front.
  loft(x,y,z,rows,col,f=.1,n=10,arc=PI) {
    const pts=[],indices=[];
    rows.forEach(([h,w,d,offsetZ=0,offsetX=0],i)=>{
      for(let j=0;j<=n;j++){
        const a=arc*(j*2/n-1); pts.push(offsetX+w*Math.sin(a),h,offsetZ-d*Math.cos(a));
        if(i&&j){const k=pts.length/3-1;indices.push(k-1,k,k-n-1,k-1,k-n-1,k-n-2)}
      }
    });
    const g=new T.BufferGeometry(); g.setIndex(indices); g.setAttribute('position',new T.Float32BufferAttribute(pts,3)); g.computeVertexNormals();
    return this.add(g,x,y,z,col,f)
  }
  finish(){
    const g=new T.BufferGeometry();
    for(const [name,ar,l] of [['position',this.v,3],['normal',this.n,3],['color',this.c,3],['dzTrim',this.t,2]])g.setAttribute(name,new T.Float32BufferAttribute(ar,l));
    g.setIndex(this.i);g.computeBoundingSphere();return g;
  }
}

function head(m,variant){
  m.loft(0,0,0,[[-.045,.068,.061],[.065,.102,.105],[.174,.107,.113],[.228,.080,.096],[.26,.02,.03],[.26,0,0]],dark,.12,14);
  m.loft(0,0,0,[[.143,.118,.132],[.18,.12,.138],[.224,.092,.115],[.251,.056,.088],[.264,0,0]],variant===2?ink:rubber,.45,14);
  for(const s of sides){
    m.box(.108*s,.117,0,.032,.11,.074,black,.25,.013);
    m.box(.124*s,.137,-.009,.009,.049,.04,ink,.3,.004);
    m.pipe(s*.098,.104,-.043,s*.061,.006,-.106,.013,steel,.4,6);
    m.pipe(s*.035,.193,-.101,s*.033,.238,.081,.012,slate,.2,6)
  }
  m.loft(0,0,0,[[-.01,.055,.09,-.024],[.016,.091,.134,-.005],[.104,.114,.141],[.165,.115,.135]],black,.1,14,1.5);
  m.loft(0,0,0,[[.065,.11,.134,-.006],[.089,.123,.158],[.135,.126,.159],[.169,.121,.147]],ink,.46,18,1.62);
  m.loft(0,0,0,[[.076,.11,.145,-.005],[.096,.124,.161],[.139,.126,.161],[.157,.123,.154]],variant===1?0x153434:0x102131,1,18,1.56);
  m.loft(0,0,0,[[.132,.126,.162],[.137,.127,.163]],0x85cad6,.9,12,1.27);
  for(let i=-3;i<=3;i++)m.box(i*.014,.039,-.141+Math.abs(i)*.004,.008,.043,.007,slate,.3,0,[0,0,i*-.08]);
  m.box(0,.179,-.106,.205,.016,.123,variant===1?ink:black,.4,.006,[-.08,0,0]);
}
function pack(m,variant){
  m.loft(0,0,0,[[-.02,.135,.106],[.071,.177,.123],[.21,.143,.112],[.32,.193,.132],[.441,.222,.124],[.503,.189,.099],[.54,.096,.073],[.555,.063,.056]],variant===2?slate:dark);
  m.loft(0,0,0,[[.154,.16,.133],[.281,.201,.157],[.422,.219,.15],[.465,.19,.126]],rubber,.09,12);
  m.box(0,.346,-.128,.283,.216,.07,slate,.14,.025,[-.08,0,0]);
  m.box(0,.38,-.167,.187,.043,.01,ink,.24);
  for(let i=0;i<3;i++)m.box(0,.276+i*.029,-.166,.231,.014,.013,dark);
  m.box(0,.309,.149,.308,.367,.142,black,.1,.04);
  m.box(0,.326,.223,.242,.285,.038,slate,.1,.018);
  for(const s of sides){
    m.box(s*.143,.397,-.112,.046,.261,.05,rubber,.1,.015,[.22,0,-.05*s]);
    m.box(s*.143,.446,-.14,.041,.091,.024,ink,.24,.005);
    m.box(s*.144,.192,.141,.068,.194,.126,dark,.06,.016);
    m.box(s*.064,.344,.245,.031,.147,.008,ink,.17,0,[0,0,-s*.4]);
    for(let i=0;i<2;i++){
      const x=s*(.042+i*.071);
      m.pipe(x,.1,-.132,x,.236,-.144,.031,black,.2,9);
      m.pipe(x,.22,-.144,x,.241,-.146,.032,i===variant?ink:steel,.45,9);
    }
  }
  m.loft(0,0,0,[[.033,.18,.13],[.092,.181,.134]],black,.2,12);
  m.box(0,.072,-.13,.078,.043,.019,steel,.48,.007);
}
function limb(m,s,k,variant){
  if(k===0){
    m.loft(0,0,0,[[-.441,.068,.085],[-.37,.079,.087],[-.326,.076,.083],[-.22,.093,.094],[-.085,.104,.113],[.03,.087,.094]],variant===1?slate:dark);
    m.box(s*.08,-.179,.026,.066,.147,.143,rubber,.07,.019);
    m.box(s*.1,-.142,.026,.038,.047,.152,slate);
    m.pipe(0,-.31,0,0,-.276,0,.09,black,.09);
  }else if(k===1){
    m.loft(0,0,0,[[-.375,.055,.066],[-.302,.061,.069],[-.19,.076,.085,.009],[-.142,.081,.083,.012],[-.054,.068,.071],[.019,.065,.073]],rubber);
    m.box(0,-.018,-.064,.142,.171,.083,black,.16,.035);
    m.box(0,-.021,-.095,.117,.124,.041,slate,.25,.02);
    m.box(0,-.01,-.117,.072,.014,.007,ink);
    m.box(0,-.377,-.044,.138,.138,.241,dark,.13,.032);
    m.box(0,-.436,-.053,.149,.046,.267,black,.1,.014);
    for(let i=0;i<3;i++)m.box(0,-.327-i*.01,-.072-i*.022,.091,.014,.013,steel);
  }else if(k===2){
    m.oval(0,-.065,0,.096,.135,.102,ink,.14,9);
    m.pipe(0,-.069,0,0,-.291,0,.087,dark,.09,10,.061);
    m.box(s*.058,-.074,0,.096,.136,.171,variant===1?slate:rubber,.14,.042);
    m.box(s*.106,-.072,0,.009,.065,.097,ink,.3);
    m.pipe(0,-.175,0,0,-.205,0,.082,ink,.18);
  }else{
    m.oval(0,0,0,.067,.067,.068,black,.12,8);
    m.pipe(0,0,0,0,-.257,0,.07,slate,.09,10,.044);
    m.box(0,-.13,.049,.111,.177,.041,rubber,.2,.016);
    m.pipe(0,-.223,0,0,-.252,0,.055,ink,.2);
    m.box(0,-.284,0,.111,.119,.103,black,.05,.028);
  }
}
function compact(m){
  m.box(0,0,0,.083,.113,.366,black,.4,.016);
  m.box(0,.024,-.03,.087,.033,.311,ink,.47,.006);
  m.pipe(0,0,-.134,0,0,-.446,.027,slate,.59,10);
  m.pipe(0,0,-.388,0,0,-.453,.036,black,.45,10);
  m.box(0,-.107,-.044,.061,.155,.087,dark,.12,.009);
  m.box(0,.082,.014,.057,.055,.093,slate,.42,.009);
  m.pipe(0,0,.135,0,0,.351,.052,rubber,.27,10);
  m.pipe(0,0,.235,0,0,.28,.053,ink,.34,10);
  m.oval(.072,.1,-.071,.062,.072,.109,slate,.17,9);
}
function impostor(m){
  m.loft(0,0,0,[[.04,.173,.092],[.72,.18,.121],[.98,.159,.127],[1.32,.24,.142],[1.429,.215,.132],[1.49,.098,.096]],dark,.08,6);
  m.box(0,1.368,0,.491,.175,.248,ink);
  m.oval(0,1.612,0,.134,.161,.147,black,.4,7);
  m.box(0,1.644,-.091,.22,.085,.141,steel,.81);
  m.box(.09,1.255,-.226,.096,.133,.617,dark);
}
function canopy(m){
  // Nine inflated cells span a shallow arched wing. Close each cell with its own seam.
  const width=.89;
  for(let i=-4;i<=4;i++){
    const x=i*width, a=-.15*i, y=5.66-.068*i*i;
    const fabric=Math.abs(i)===3||i===0?0xede8d5:Math.abs(i)===4||Math.abs(i)===1?ink:dark;
    m.oval(x,y,0,.578,.465,1.79,fabric,.08,14,[-.1,0,a]);
    m.oval(x,y-.053,-1.39,.345,.193,.251,rubber,.08,8,[0,0,a]);
    m.box(x,y+.185,-.104,.98,.295,2.59,fabric,.08,.096,[-.104,0,a]);
    if(i<4)m.box(x+.44,y-.068*i-.03,0,.367,.114,2.705,fabric,.08,.044,[-.087,0,a]);
    if(i%2===0)for(const s of sides)m.pipe(i*.057,.01,0,x,y-.22,s*1.034,.017,bone,.1,4)
  }
  for(const s of sides) m.pipe(.195*s,-.117,0,2.25*s,5.01,-.69,.023,black,.12,4)
}
export {part,group,mesh,surface,ink};
export function makeFighter(color=yellow,index=0){
  const g=group(),v=index%3,mat=surface(color),body=group(g),torso=group(body),bones=[];
  const build=(name,fn,parent,x,y,z)=>mesh(parent,part('fighter'+name+v,fn),mat,x,y,z);
  build('pack',m=>pack(m,v),torso);
  const mask=build('head',m=>head(m,v),torso,0,.521,-.047);
  for(const s of sides) {
    const thigh=build('leg'+s,m=>limb(m,s,0,v),body,s*.091,0,.001);
    const shin=build('shin',m=>limb(m,s,1,v),thigh,0,-.412,0);
    const upper=build('arm'+s,m=>limb(m,s,2,v),torso,s*.211,.433,.006);
    const lower=build('fore',m=>limb(m,s,3,v),upper,0,-.295,0);
    bones.push({s,thigh,shin,upper,lower});
  }
  const marker=mesh(torso,part('compact',compact),mat,.086,.356,-.412);
  const far=mesh(g,part('distant',impostor),mat);
  const fabric=part('wing',canopy),distantWing=part('collapsed',m=>{
    for(let i=-2;i<=2;i++){
      const x=i*1.62,y=5.55-.287*i*i;
      m.box(x,y,0,1.746,.646,2.979,i===0?bone:Math.abs(i)===1?dark:ink,.09,0,[-.12,0,-i*.294]);
      if(i)m.pipe(i*.09,.02,0,x,y-.274,0,.026,bone,.1,3);
    }
  });
  const wing=mesh(g,fabric,mat,0,1.34,0);
  body.traverse(m=>{ if(m.isMesh)m.castShadow=m.receiveShadow=true });
  g.setColor=color=>mat.accent.set(color);
  const buildScale=1+((index*11)%5-2)*.03;
  body.scale.set(1.035*buildScale,1.095+.025*v,1.035*buildScale);
  let opened=-1,step=index*11,prev=0;
  g.pose=({time=0,speed=0,stance=0,phase='ground',aim=0,pitch=0,fire=0,reload=0,distance=0,hit=0,color})=>{
    if(color!=null)mat.accent.set(color);
    const air=phase==='dive',glide=phase==='chute',driving=phase==='ride',dead=phase==='dead',crawl=stance===2&&!air&&!glide,
    duck=stance===1&&!air&&!glide,dt=Math.min(.1,Math.max(0,time-prev));prev=time;
    wing.visible=glide;
    if(glide){
      wing.geometry=distance>113?distantWing:fabric;
      if(opened<0||time<opened)opened=time;
      const grow=1-Math.exp(-8*(time-opened+.011));
      wing.scale.set(grow,.62+.38*grow, .97+.025*Math.cos(time*4));
      wing.rotation.set(.04*Math.cos(time*2),0,.087*Math.sin(time*1.8+index));
    }else opened=-1;
    body.visible=distance<42||dead;far.visible=!body.visible;
    if(!body.visible) {
      far.scale.y=crawl?.29:duck?.67:air?.53:1;far.position.y=air?.41:0;
      return;
    }
    const moving=Math.min(1,speed/4.5),load=Math.sin(reload*PI),sway=Math.sin(time*3+index);
    step+=dt*(4+Math.min(10,speed*1.24));
    const stride=Math.sin(step)*moving;
    body.position.y=driving?.167:dead?.226:air?.98:glide?1.03:crawl?.276:duck?.608:.946+v*.019+.025*Math.cos(step*2)*moving+.005*sway;
    body.rotation.x=dead?-1.21:air?-1.24:glide?-.075*sway:crawl?-1.38:0;
    body.rotation.z=dead?1.13:air?.12*sway:hit*.16;
    torso.rotation.set(driving?-.179:air||glide||crawl?0: -.052-moving*.12+pitch*.46+hit*.21,air||glide?0:.126+.04*stride,0);
    mask.rotation.x=air||crawl?.97:glide?.03:pitch*.35+.042;
    marker.visible=!air&&!dead&&!driving;
    marker.rotation.x=fire*.13+load*.63+pitch*.37;marker.rotation.z=load*-.79;
    marker.position.set(.083-.044*aim,.356+.07*aim,-.415+.081*fire+.152*load);
    if(crawl){marker.position.set(.084,.89,-.177);marker.rotation.x=1.364+fire*.143+pitch*.427}
    for(const {s,thigh,shin,upper,lower} of bones){
      const forward=s*stride;
      thigh.rotation.x=driving?1.022:dead?.47:air?forward*.22:glide?.49+.095*sway*s:crawl?.24+forward*.17:duck?.834+.4*forward:.061+.56*forward;
      thigh.rotation.z=s*(driving?.396:crawl?.27:air?.56:.09);
      shin.rotation.x=driving?-1.658:air?-.56+.14*sway*s:glide?-.754:crawl?-.249-.142*forward:duck?-1.53:-.124-Math.max(0,-s*Math.cos(step))*.96*moving;
      upper.rotation.set(driving?.773:air?.49:glide?1.914:crawl?2.342:s<0?1.15-load*.74:.61+aim*.17,0,
        driving?.057*s:air?1.14*s:glide?.87*s:s<0?.43:-.175);
      lower.rotation.x=driving?1.111:crawl?.938:air?.32:glide?.714:s<0?.803+load*.5:1.713+.161*load;
      lower.rotation.z=air||glide||driving?0:s<0?.34:-.24;
    }
  };
  g.pose({}); return g;
}

// First-person rig. Right hand operates the valve, left hand follows the magazine.
// Model geometry stays cached across loadout changes and match restarts.
const lengths=[.442,.595,.769,.594,.492,.302];
const labels=['SW','AX','PR','HV','VX','PT'];
function marker(m,w) {
  const cls=Math.floor(w/4),spec=w%4,short=cls===5,scope=cls===2,heavy=cls===3,scatter=cls===4,
  length=lengths[cls]+spec*.018,barrel=heavy?.041:scatter?.039:short?.022:.027,
  end=short?-.139:-.239, metal=[0x374449,0x60645e,0x37454e,0x495753,0x464044,0x45515c][cls];
  // Receiver and shroud
  m.box(0,-.011,-.038,.097,.104,.291,rubber,.21,.018);
  m.box(0,.003,(end+.091)/2,.106,.079,.091-end,metal,.48,.013);
  m.box(0,.03,(end+.095)/2,.101,.035,.095-end,ink,.44,.008);
  m.box(0,.046,(end+.089)/2,.069,.018,.089-end,rubber,.31,.004);
  for(let z=.061;z>=end;z-=.02)m.box(0,.057,z,.045,.008,.011,steel,.41,.002);
  // A pressure regulator and calibrated dial mounted just below the back of the sight.
  m.pipe(0,.003,.072,0,.003,.128,.051,black,.31,12,.047);
  m.pipe(0,.003,.106,0,.003,.113,.051,ink,.46,16);
  m.pipe(0,.003,.124,0,.003,.132,.039,steel,.62,20);
  m.pipe(0,.003,.13,0,.003,.133,.033,black,.38,24);
  for(let i=-10;i<=10;i++){
    const v=i*.238;
    m.box(Math.sin(v)*.026,.003+Math.cos(v)*.026,.1338,.0018,i%5?.004:.008,.001,i<-6?0xff5224:i>5?glacier:bone,1.4,0,[0,0,-v])
  }
  m.pipe(0,.003,.134,.014,.02,.134,.0016,yellow,2.3,5);
  m.oval(0,.003,.134,.004,.004,.0015,bone,.82);
  for(const s of sides){
    m.box(s*.049,-.009,-.061,.014,.041,.195,black,.29,.006);
    m.box(s*.052,-.013,-.093,.013,.006,.103,ink,.41);
    for(const z of [.069,-.157]) {
      m.pipe(s*.05,.004,z,s*.056,.004,z,.008,steel,.7,8);
      m.pipe(s*.056,.004,z,s*.057,.004,z,.004,black,.1,6)
    }
    for(let i=0;i<4;i++)m.box(s*.052,.022,.072-i*.015,.006,.021,.006,slate,.2,0,[-.24,0,0]);
    for(let i=0;i<3;i++)m.box(s*.053,.031,-.073-i*.014,.005,.021,.006,bone,.3,0,[.4,0,0]);
  }
  // Variable-length vented barrel, clamping bands, muzzle and anodised feed channel.
  m.pipe(0,.002,end+.023,0,.002,-length,barrel,metal,.78,18);
  const front=end-(length+end)*.52;
  m.pipe(0,.002,end+.024,0,.002,front,barrel+.016,black,.22,12);
  if(!short)m.box(0,.04,(front+end)*.5,.05,.022,end-front,slate,.51,.004);
  for(let i=0;i<=spec+2;i++){
    const z=front+(end-front)*i/(spec+3);
    m.pipe(0,.002,z,0,.002,z-.011,barrel+.017,i===0?ink:metal,.5,12);
  }
  if(scatter||heavy) {
    m.pipe(0,-.058,end+.056,0,-.058,-length+.059,.025,black,.4,10);
    m.pipe(0,-.058,-length+.122,0,-.058,-length+.085,.03,ink,.5,10)
  }
  m.pipe(0,.002,-length+.082,0,.002,-length-.02,barrel+.007,rubber,.3,14);
  for(let i=0;i<4;i++)m.pipe(0,.002,-length+.061-i*.014,0,.002,-length+.068-i*.014,barrel+.009,i===0?ink:slate,.65,14);
  // Interchangeable optics. All rear sight centers are at y=.101.
  m.box(0,.065,.009,.059,.022,.082,black,.42,.006);
  if(scope||spec===2) {
    for(let i=0;i<10;i++)m.ring(0,.101,.058-.013*i,.037,i%3?.009:.012,i===1?ink:black,.36,null,24);
    m.box(0,.147,.016,.036,.018,.041,slate,.62,.006);
  }else if(spec===1||spec===3){
    m.ring(0,.101,.023,.037,.007,black,.5,null,28);
    m.ring(0,.101,.028,.035,.002,steel,.51,null,28);
    for(const s of sides)m.box(s*.033,.084,.023,.012,.044,.019,dark,.37,.005)
  }else{
    for(const s of sides){
      m.box(s*.023,.087,.023,.012,.034,.021,black,.42,.003);
      m.box(s*.023,.099,.034,.006,.005,.002,glacier,1.9)
    }
  }
  m.box(0,.061,front,.007,.074,.016,dark,.26);
  m.box(0,.097,front+.009,.006,.006,.002,0xff5a26,2.2);
  // Tank, guard, valve and offset hopper
  m.box(0,-.118,.015,.058,.156,.071,black,.15,.014,[-.17,0,0]);
  m.box(0,-.105,-.041,.028,.012,.089,slate,.45,.005);
  m.box(0,-.082,-.082,.027,.052,.017,slate,.47,.004);
  m.pipe(0,-.056,.053,0,-.096,.127,.033,steel,.6);
  const r=short?.036:.063;
  m.pipe(0,-.104,.117,0,-.104,.159,r*.61,slate,.57,16,r);
  m.pipe(0,-.104,.158,0,-.104,short?.219:.384,r,black,.25,18);
  for(let i=0;i<3;i++)m.pipe(0,-.104,.165+i*.019,0,-.104,.173+i*.019,r+.002,i===0?ink:slate,.36,18);
  m.pipe(-.033,-.026,.083,-.054,-.071,.094,.007,steel,.63);
  m.pipe(-.054,-.071,.094,-.051,-.108,.169,.007,steel,.63);
  if(!short) {
    const R=heavy?1.1:.864,X=.147;
    m.pipe(.037,.029,-.125,X,.096,-.127,.023,slate,.58,12,.032);
    m.pipe(.057,.049,-.125,.076,.062,-.125,.035,ink,.37,12);
    m.loft(X,.087,-.106,[[0,.027,.036],[.027,.067*R,.097*R],[.07,.076*R,.152*R],[.109,.064*R,.142*R],[.14,.041*R,.095*R,.01],[.145,0,0]],black,.31,18);
    m.loft(X,.087,-.106,[[.066,.077*R,.154*R],[.077,.076*R,.153*R]],ink,.5,18);
    m.box(X,.194,-.018,.075,.03,.125,metal,.25,.014,[-.39,0,0]);
    for(let i=-1;i<=1;i++)m.box(X+i*.012,.192,.004,.006,.007,.06,i?steel:ink,.51,0,[-.39,0,0]);
    m.box(X,.147,-.109+.149*R,.064,.012,.01,dark,.23,.003);
    for(let i=-1;i<=1;i++)m.box(X+.016*i,.147,-.102+.149*R,.01,.005,.004,glacier,1.7);
  }
  // Repeatable flecks of dried paint on the receiver and casing.
  for(let i=1;i<=31;i++){
    const q=Math.sin(i*53+w*12)*.5+.5,k=Math.sin(i*13)*.5+.5;
    m.oval(-.053,.005+q*.033,.07-k*.198,.001,.0006+k*.001,.001+q*.003,i%4?ink:bone,.8,5);
  }
}
function glove(m,s,grip,raised=false){
  // Cuff, forearm armour, glove panels and articulated knuckles.
  const palm=0x23292c,knuckle=0x48504d;
  m.pipe(0,-.019,.048,s*.021,-.062,.115,.048,palm,.12,12,.056);
  m.pipe(s*.021,-.062,.115,s*.059,-.149,.354,.06,dark,.13,12,.083);
  m.pipe(s*.021,-.066,.116,s*.03,-.083,.163,.067,ink,.21,12,.071);
  m.pipe(s*.026,-.073,.13,s*.026,-.077,.14,.071,rubber,.13,12);
  m.pipe(s*.038,-.09,.17,s*.047,-.12,.256,.073,black,.09,12,.081);
  for(let i=0;i<4;i++)m.box(s*(.033+i*.005),-.03-i*.007,.17+.019*i,.088,.014,.013,slate,.18,.003,[.32,0,0]);
  m.pipe(s*.014,-.035,.076,s*.022,-.055,.104,.058,black,.12,12);
  m.box(s*.019,.009,.081,.065,.016,.029,steel,.5,.006,[.35,0,0]);
  m.box(s*.019,.016,.084,.049,.01,.017,rubber,.18,.003,[.35,0,0]);
  m.box(s*.019,.022,.083,.021,.003,.006,ink,.45,0,[.35,0,0]);
  if(!grip) {
    m.box(0,0,0,.099,.053,.135,palm,.08,.023);
    m.box(0,.024,.005,.081,.018,.079,knuckle,.12,.009);
    for(let i=-1;i<=1;i++)m.box(.014*i,.033,.006,.008,.004,.037,i===0?ink:black,.24);
    for(let i=0;i<4;i++) {
      const x=s*(i-1.5)*.023,d=.073-(i===3?.02:i===1?0:.007),dx=s*(i-1.4)*.012;
      m.oval(x,.015,-.037,.012,.015,.023,black,.1,9);
      m.pipe(x,.006,-.046,x+dx,.009,-.046-.55*d,.012,palm,.08,9,.011);
      m.pipe(x+dx,.009,-.046-.55*d,x+dx*1.55,-.008,-.046-d,.011,knuckle,.14,9,.009);
      m.oval(x+dx*1.55,-.008,-.046-d,.009,.009,.012,rubber,.11,8);
    }
    m.pipe(-s*.027,-.007,.022,-s*.079,-.012,-.016,.021,palm,.06,10,.015);
    m.oval(-s*.078,-.011,-.017,.016,.016,.023,rubber,.14,9);
  }else{
    m.box(s*.026,-.008,.008,.048,.105,.109,palm,.07,.02);
    m.box(s*.049,-.004,.004,.02,.083,.066,knuckle,.15,.009);
    m.box(s*.059,-.006,.006,.005,.047,.012,ink,.19);
    for(let i=0;i<4;i++){
      const y=.031-i*.022;
      m.oval(s*.036,y,-.039,.018,.013,.02,rubber,.1,8);
      m.pipe(s*.033,y,-.044,-s*.009,y,-.053,.012,dark,.08,9,.011);
      m.pipe(-s*.009,y,-.053,-s*.035,y,-.031,.011,rubber,.11,8);
      m.oval(s*.043,y,-.032,.009,.012,.013,knuckle,.16,8)
    }
    m.pipe(-s*.013,.007,.037,-s*.034,.049,-.022,.02,knuckle,.13,10,.015);
    if(raised){
      m.pipe(0,-.094,.006,0,.215,-.012,.014,black,.15,8);
      m.box(0,.126,-.007,.035,.159,.013,ink,.15,.005);
      for(const i of sides)m.pipe(0,.185,-.012,i*.18,.91,-.15,.005,bone,.2,6)
    }
  }
}
function labelTexture(w){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');canvas.width=384;canvas.height=64;
  const c=canvas.getContext('2d');
  c.fillStyle='#121a20'; c.fillRect(0,0,384,64);
  c.font='italic 900 50px sans-serif';c.fillStyle='#f1f6ee';c.fillText(labels[w>>2]+'–'+(w+21),7,52);
  c.fillStyle='#f9a820';c.fillRect(201,9,6,46); c.font='bold 18px monospace';
  c.fillText('FIELD   SYSTEMS',214,27);c.fillStyle='#c1cfcc';c.fillText('DZ  •  68 CAL.',214,51);
  const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;
  return tx;
}
const nameplates=new Map();
function decal(w) {
  if(!nameplates.has(w))nameplates.set(w,new T.MeshBasicMaterial({map:labelTexture(w)}));
  return nameplates.get(w)
}
export function makeHands(){
  const g=group(),hand=group(g),mat=surface(),receiver=mesh(hand,part('w0',m=>marker(m,0)),mat);
  const plate=mesh(hand,new T.PlaneGeometry(.155,.026),decal(0),-.0562,-.007,-.06);plate.rotation.y=-PI/2;
  const magazine=mesh(hand,part('mag',m=>{
    m.box(0,-.072,0,.069,.185,.087,dark,.24,.011);
    for(let i=0;i<4;i++)m.box(0,-.083-i*.017,0,.072,.006,.088,black,.17,.002);
    m.box(0,-.155,0,.073,.028,.092,ink,.34,.007)
  }),mat,0,-.035,-.145);
  const bolt=mesh(hand,part('bolt',m=>{
    m.pipe(-.042,0,0,-.079,0,0,.008,steel,.52);m.box(-.078,0,0,.019,.024,.038,black,.41,.005);
    m.box(-.088,0,0,.005,.013,.028,ink,.35)
  }),mat,-.002,.02,-.162);
  const trigger=mesh(hand,part('trigger',m=>m.box(0,0,0,.014,.046,.009,ink,.43,.003)),mat,0,-.079,-.039);
  const gloveR=mesh(hand,part('primary',m=>glove(m,1,true)),mat,.001,-.119,.017);
  const gloveL=mesh(hand,part('support',m=>glove(m,-1,true)),mat,-.034,-.102,-.142);
  gloveL.rotation.set(.056,-.57,.12);
  const left=mesh(g,part('openLeft',m=>glove(m,-1,false)),mat),right=mesh(g,part('openRight',m=>glove(m,1,false)),mat);
  const harness=mesh(g,part('toggle',m=>glove(m,-1,true,true)),mat);
  const legs=sides.map(s=>mesh(g,part('fpsBoot',m=>limb(m,1,1,0)),mat,s*.18,-.4,-.54));
  const levels=[0xdde1e1,0x74fa8b,0x69b6ff,0xce6bff,0xffbe12,0xff344d];
  const levelPart=n=>part('tier'+n,m=>{
    for(let i=1;i<=n;i++){
      const z=.031-i*.018;
      m.box(-.052,.033,z,.006,.013,.011,levels[n],1.7,.001);
      const a=-1.19+(i-1)*.131;
      m.box(.043*Math.sin(a),.003+.043*Math.cos(a),.132,.004,.005,.002,levels[n],1.64,0,[0,0,-a]);
    }
    if(n>=3){
      m.box(-.053,.017,-.117,.015,.018,.047,black,.3,.003);
      m.box(-.062,.017,-.117,.005,.008,.037,levels[n],1.36,.002);
    }
  });
  const levelLamp=mesh(hand,levelPart(1),mat);levelLamp.visible=false;
  let current=0,step=0,prev=0;
  g.pose=({time=0,phase='ground',speed=0,aim=0,fire=0,reload=0,weapon=0,tier=0,color=yellow,sprint=0,pitch=0,shake=1})=>{
    if(!Number.isInteger(weapon)||weapon<0||weapon>23)weapon=0;
    const glide=phase==='chute',air=phase==='dive',hide=phase==='plane'||phase==='dead';
    hand.visible=!hide&&!air;gloveL.visible=!glide;left.visible=right.visible=air;harness.visible=glide;
    for(const [i,leg] of legs.entries()){
      leg.visible=glide&&pitch<-.55;
      if(leg.visible){
        leg.position.y=-.532+Math.min(.286,(-pitch-.55)*.286)+.021*Math.sin(time*3+i*3);
        leg.rotation.set(1.006+.102*Math.sin(time*2+i*3),i?-.2:.2,i?.13:-.13)
      }
    }
    if(hide)return;
    mat.accent.set(color);
    levelLamp.visible=tier>0;if(levelLamp.visible)levelLamp.geometry=levelPart(Math.min(5,Math.floor(tier)));
    const dt=Math.min(.08,Math.max(0,time-prev));prev=time;
    if(air) {
      for(const s of sides){
        const finger=s===1?right:left;
        finger.position.set(s*(.381+.012*Math.sin(time*3.2)),-.194+.018*Math.cos(time*3+s)+.004*Math.sin(time*29),-.461+.014*Math.sin(time*3+s));
        finger.rotation.set(.27+.09*Math.sin(time*2.6+s),s*.51,s*.54+.05*Math.sin(time*3.7));
      }
      return;
    }
    if(glide){
      harness.position.set(-.404+.029*Math.sin(time*2),.086+.027*Math.cos(time*2.8),-.472);
      harness.rotation.set(.08,-.42,.114+.063*Math.sin(time*2))
    }
    if(current!==weapon){
      receiver.geometry=part('w'+weapon,m=>marker(m,weapon)); plate.material=decal(weapon);
      current=weapon;
    }
    const short=weapon>=20,heavy=weapon>=12&&weapon<16,scope=weapon>=8&&weapon<12;
    const moving=glide?.2:Math.min(1,speed/5),running=glide?0:Math.min(1,Number(sprint)||0),
    load=Math.sin(reload*PI),release=Math.pow(Math.sin(Math.min(1,reload*1.43)*PI),2);
    step+=dt*(5+Math.min(9,speed*1.15));
    const weight=(1-aim)*(Number(shake)||0),shift=weight*moving,walk=Math.sin(step),sway=Math.sin(time*2.53)*.003*weight;
    hand.position.set((.207+(glide?.062:0)-.047*running)*(1-aim)+.014*walk*shift+sway-.034*load,
      -.101-(1-aim)*(.093+.046*running+(glide?.017:0))+.008*shift*Math.cos(step*2)+sway+.009*fire+.026*load,
      -.471-(heavy?.034:0)+(short?.045:0)+.109*aim+.033*fire+.016*running-.041*load);
    hand.rotation.set(.049*(1-aim)+.061*fire+.417*load-.131*running+.016*shift*walk,
      .084*(1-aim)+running*.37+.148*load, -.021*(1-aim)+load*-.642+.045*walk*shift-.213*running);
    magazine.position.y=-.035-.291*release;magazine.rotation.x=release*-.25;
    bolt.position.z=-.162+.071*fire+.065*Math.sin(Math.max(0,reload-.72)*PI/.28);
    trigger.position.z=-.039+.009*fire;
    gloveL.position.y=-.101-.29*release;
    gloveL.rotation.x=.056-.171*release;gloveL.rotation.y=-.57-.34*release;
    gloveR.rotation.x=.06+.037*fire;
  };
  g.pose({}); return g;
}

// No. 07 transport, interior module. Static fuselage panels, ribbing, seats,
// floor tracks and restraints share a single vertex-colored geometry.
const cabin=0x364651,bulk=0x53606a,lightSteel=0x9da8a9,deck=0x485760,warning=0xffb22a;
function aircraft(m){
  const rails=[[-2.52,-.04],[-2.85,.48],[-2.85,2.36],[-2.47,3.01],[-1.56,3.53],[1.56,3.53],[2.47,3.01],[2.85,2.36],[2.85,.48],[2.52,-.04]];
  function arch(z,d,offset,w,col){
    for(let j=1;j<rails.length;j++){
      const [x0,y0]=rails[j-1],[x1,y1]=rails[j],dx=x1-x0,dy=y1-y0,h=Math.hypot(dx,dy);
      m.box((x0+x1)/2+dy*offset/h,(y0+y1)/2-dx*offset/h,z,h+.037,w,d,col,.38,0,[0,0,Math.atan2(dy,dx)]);
    }
  }
  arch(1.15,8.4,0,.086,cabin);
  for(let i=0;i<=9;i++){
    const z=-3.05+.937*i;
    arch(z,.097,.081,.14,slate);arch(z,.17,.157,.031,i===0?steel:bulk);
    for(const s of sides){
      m.box(s*2.738,1.585,z+.446,.052,1.341,.739,i%2?bulk:deck,.32,.024);
      m.box(s*2.63,2.209,z,.151,.21,.214,rubber,.18,.026);
      m.box(s*2.54,2.204,z,.041,.168,.123,steel,.63,.016);
      if(i%3===0) {
        m.pipe(s*2.451,2.202,z,s*2.571,2.202,z,.089,black,.27,10);
        m.pipe(s*2.407,2.202,z,s*2.456,2.202,z,.071,0xff4c21,3.8,12);
      }
      if(i<9){
        // Vertical harnesses, struts and folded seats.
        const x=s*2.266;
        m.box(s*2.535,1.104,z+.448,.123,1.169,.621,0x494638,.12,.034,[0,0,-.14*s]);
        m.box(x,.507,z+.448,.588,.108,.607,0x6c6250,.08,.031);
        for(const j of sides){
          const u=z+.448+.27*j;
          m.pipe(2.56*s,.065,u,2.034*s,.46,u,.019,steel,.48,6);
          m.pipe(2.452*s,.539,u,2.575*s,1.962,u,.018,bulk,.4,6);
          m.box(s*2.46,1.307,u,.044,1.31,.048,0x833e31,.09,0,[0,0,-s*.126]);
          m.box(s*2.429,1.14,u,.064,.121,.067,steel,.61);
          m.box(s*2.11,.557,u,.376,.036,.055,black,.12);
        }
        if(i%2===1){
          m.box(s*1.004,3.342,z+.346,.319,.103,1.125,black,.26,.025);
          m.box(s*1.004,3.281,z+.346,.191,.048,1.014,0xcafaff,2.4,.016);
          for(let k=0;k<7;k++)m.box(s*1.004,3.245,z-.15+k*.17,.242,.024,.018,steel,.39)
        }
        // Overhead cable looms
        if(i%2===0)for(let t=0;t<3;t++){
          const px=s*(1.797+t*.076),py=3.06-t*.043;
          m.pipe(px,py,z,px,py-.143,z+.937,.027,t===1?0x81432d:rubber,.09,6);
          m.pipe(px,py-.143,z+.937,px,py,z+1.874,.027,t===1?0x81432d:rubber,.09,6)
        }
      }
    }
  }
  // Deck and recesses for modular cargo tracks.
  m.box(0,-.102,1.113,5.27,.194,8.412,deck,.35);
  for(let i=0;i<15;i++){
    const z=-2.852+i*.565;
    for(let j=-2;j<=2;j++){
      m.box(j*.967,.001,z,.951,.016,.553,(i+j)%2?deck:bulk,.41);
      if(Math.abs(j)<2){
        m.box(j*.967,.011,z,.872,.006,.482,cabin,.2);
        for(let k=0;k<4;k++)m.box(j*.967,.014,z-.163+k*.106,.763,.006,.017,deck,.43);
      }
    }
  }
  for(const s of sides){
    for(const x of [.48,1.454]){
      m.box(s*x,.016,1.092,.126,.026,8.37,rubber,.11);
      for(let i=0;i<49;i++)m.box(s*x,.034,-3.003+i*.173,.092,.017,.073,steel,.51);
      for(const j of sides)m.box(s*x+.061*j,.028,1.092,.017,.033,8.36,lightSteel,.52)
    }
    m.box(s*1.267,.019,1.107,.049,.011,8.377,warning,.3);
    m.box(s*.69,3.282,1.104,.039,.093,8.406,steel,.47);
    m.pipe(s*1.402,3.133,-2.89,s*1.402,3.133,5.042,.029,rubber,.26,8);
    for(let j=0;j<9;j++)m.ring(s*1.402,3.11,-2.307+j*.853,.049,.009,steel,.41);
    for(let i=0;i<6;i++)m.box(s*.178,.025,.118-i*.529,.403,.009,.083,warning,.26,0,[0,-.561*s,0]);
    // Reinforced ramp frame and hydraulic arms
    m.box(s*2.36,1.32,-2.981,.317,2.627,.29,slate,.31,.03);
    m.box(s*2.223,1.37,-2.817,.072,2.423,.046,warning,.33);
    for(let j=0;j<10;j++)m.box(s*2.341,.253+j*.236,-2.822,.072,.054,.043,lightSteel,.44);
    m.pipe(s*2.26,1.615,-3.111,s*2.116,-.23,-4.129,.067,lightSteel,.6);
    m.pipe(s*2.26,1.615,-3.111,s*2.114,.47,-3.742,.116,dark,.5);
    m.box(s*2.106,1.937,-2.916,.209,.544,.174,black,.39,.026);
    for(let j=0;j<2;j++){
      m.pipe(s*2.106,1.817+j*.216,-2.852,s*2.106,1.817+j*.216,-2.784,.09,steel,.47,14);
      m.pipe(s*2.106,1.817+j*.216,-2.784,s*2.106,1.817+j*.216,-2.745,.077,j?0x631f18:0x48ff9a,j?.3:3.8,14);
    }
  }
  m.box(0,3.06,-2.969,4.271,.478,.366,bulk,.39,.034);
  m.box(0,2.843,-2.749,3.901,.076,.063,warning,.22);
  m.box(0,2.942,-2.754,1.845,.344,.079,black,.21,.027);
  m.box(0,-.318,-3.629,4.31,.221,1.405,slate,.47,.052,[.327,0,0]);
  for(let i=-7;i<=7;i++)m.box(i*.273,-.198,-3.629,.247,.029,1.351,i%3?cabin:steel,.37,0,[.327,0,0]);
  for(let i=-10;i<=10;i++)m.box(i*.198,-.018,-3.024,.182,.029,.176,i%2?warning:black,.41,0,[.327,.19,.061]);
  m.box(0,1.576,5.289,5.568,3.973,.231,cabin,.41);
  m.box(0,1.227,5.14,1.681,2.741,.188,slate,.28,.063);
  m.box(0,1.212,5.023,1.467,2.467,.183,black,.21,.052);
  for(const s of sides){
    m.box(s*.345,1.168,4.903,.677,2.357,.075,bulk,.41,.021);
    m.box(s*.345,1.664,4.851,.39,.404,.066,dark,.86,.032);
    m.box(s*.345,1.664,4.807,.312,.33,.041,0x91c8dd,1.3,.018);
    m.box(s*.251,1.117,4.802,.203,.072,.068,steel,.3,.012);
    for(let j=0;j<2;j++){
      const x=s*1.421,y=.414+j*.78;
      m.box(x,y,3.991,1.271,.757,1.383,0x555841,.09,.034);
      for(const h of sides){
        m.box(x+.525*h,y,3.991,.076,.779,1.393,black,.11);
        m.box(x,y+.31*h,3.991,1.291,.057,1.409,slate,.29);
        m.box(x+.344*h,y,3.991,.07,.804,1.421,warning,.22);
      }
    }
  }
}
function stenciled(parent,str,x,y,z,w,h,color,backward=false) {
  if(typeof document==='undefined')return;
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128;
  const c=canvas.getContext('2d');
  c.fillStyle=color;c.font='900 95px sans-serif';c.textAlign='center';c.fillText(str,512,99,970);
  const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;
  const plate=mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}),x,y,z);
  if(backward)plate.rotation.y=PI;
}
function seated(m,variant){
  const kit=part('seatedKit'+variant,b=>pack(b,variant));
  // Merge the seated body in one batch, with separate swivel head.
  function append(geo,x,y,z,rotation){
    const transformed=geo.clone();
    if(rotation)transformed.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rotation)));
    transformed.translate(x,y,z);const start=m.v.length/3;
    for(const [name,target] of [['position',m.v],['normal',m.n],['color',m.c],['dzTrim',m.t]])for(const n of transformed.getAttribute(name).array)target.push(n);
    for(const i of geo.index.array)m.i.push(i+start)
  }
  append(kit,0,.65,.005,[-.155,0,0]);
  for(const s of sides){
    const l=k=>part('sitL'+s+'/'+k+'/'+variant,b=>limb(b,s,k,variant));
    append(l(0),s*.098,.622,0,[1.376,-s*.134,0]);
    append(l(1),s*.151,.54,-.401,[-.197,0,0]);
    append(l(2),s*.206,1.09,-.057,[.288,0,s*.093]);
    append(l(3),s*.228,.807,-.132,[1.327,s*.384,0])
  }
  append(part('compact',compact),0,.728,-.309,[0,PI/2,.089]);
}
export function makeAircraft(){
  const g=group(),mat=surface(),crew=[];
  mesh(g,part('cabin',aircraft),mat);
  for(const s of sides)stenciled(g,'EXIT  ↓',s*1.51,3.043,-2.773,.895,.209,'#eefdfc');
  stenciled(g,'ALDER   •   AIRLIFT',0,2.83,5.158,2.712,.39,'#ffb42c',true);
  const colors=[0xffb021,0x19dbcf,0xf65a44,0xa6d351,0x50bfff,0xf9649a];
  for(let i=0;i<6;i++)for(const s of sides){
    const v=(i+(s+1)/2)%3,seat=group(g,s*2.133,0,-2.607+i*.937);
    seat.rotation.y=s*(1.519-.09*(i%3));
    const suit=surface(colors[(i+(s+1)*2)%6]);
    const figure=mesh(seat,part('seat'+v,m=>seated(m,v)),suit);
    const mask=mesh(figure,part('fighterhead'+v,m=>head(m,v)),suit,0,1.165,-.121);
    seat.scale.setScalar(1.051+.012*v);
    crew.push({seat,mask})
  }
  g.pose=({time=0,aboard=13})=>{
    crew.forEach(({seat,mask},i)=>{
      seat.visible=i<aboard-1;
      mask.rotation.set(-.154+.15*Math.sin(time*1.65+i*7),.289*Math.sin(time*.96+i*7)+.192*(i%2?1:-1),.044*Math.sin(time*2+i*4));
    });
  };
  g.pose({}); return g;
}
