// Shared geometry and bounded instanced pools for field equipment, paint and debris.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const rarity=[0xc5d7d8,0x62ff83,0x31c4ff,0xc36bff,0xffb928,0xff3755];
const rng=Math.random, pi=Math.PI, TAU=pi*2;
function model(name) {
  const chunks=[];
  function part(g,c,x,y,z,a=0,b=0,d=0) {
    if(g.index)g=g.toNonIndexed();
    g.deleteAttribute('uv');
    const col=new T.Color(c), colors=[];
    g.rotateX(a).rotateY(b).rotateZ(d).translate(x,y,z);
    for(let i=0;i<g.attributes.position.count;i++)colors.push(col.r,col.g,col.b);
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    chunks.push(g);
  }
  function box(x,y,z,w,h,l,c,...r){part(new T.BoxGeometry(w,h,l),c,x,y,z,...r)}
  function tube(x,y,z,r,h,c,...angles){part(new T.CylinderGeometry(r,r,h,12),c,x,y,z,...angles)}
  const coal=0x121c25, gray=0x465360, edge=0x859196, white=0xffffff, yellow=0xfcb82b, jade=0x35fcbd;
  if(name==='case'){
    box(0,.3,0,1.34,.56,.81,0x435561);
    box(0,.56,0,1.38,.095,.85,coal);
    box(0,.59,0,1.15,.035,.62,0x192629);
    for(const i of [-1,1]){
      box(.5*i,.31,0,.108,.59,.87,coal);
      box(.64*i,.3,0,.11,.6,.84,edge);
      for(const j of [-1,1]){
        box(.36*i,.43,j*.43,.12,.28,.055,yellow);
        box(.36*i,.4,j*.46,.07,.11,.032,coal);
        box(0,.29,i*.413,.41,.12,.04,coal);
      }
      box(.71*i,.34,0,.09,.095,.4,coal);
    }
  }else if(name==='lid'){
    box(0,.08,.43,1.36,.15,.83,white);
    for(let i=-2;i<=2;i++) box(i*.24,.18,.43,.07,.065,.7,0x888d94);
    for(let i of [-1,1])box(.51*i,.07,.43,.11,.17,.88,coal);
    box(0,.071,.86,.38,.055,.02,white);
  }else if(name==='kiosk'){
    box(0,1,0,1.28,2,.83,coal);box(0,.13,0,1.59,.26,1.09,gray);
    for(const i of [-1,1]){
      box(.63*i,1,0,.13,1.96,.91,edge);
      box(.63*i,.8,0,.14,.82,.93,0x166459);
      box(.63*i,1.77,0,.145,.29,.94,jade);
      box(0,1.48,i*.43,1.09,.69,.065,gray);
      box(0,1.48,i*.47,.98,.55,.03,0x12373d);
      box(0,1.48,i*.5,.29,.08,.01,jade);
      box(0,1.48,i*.5,.08,.29,.01,jade);
      box(0,1,i*.46,1.04,.095,.34,edge);
      for(let j=-2;j<=2;j++)box(j*.153,1.06,i*.56,.1,.03,.089,j<2?coal:jade);
      box(0,.51,i*.43,1.02,.4,.07,gray);
      box(0,.5,i*.475,.87,.27,.04,coal);
      box(0,.4,i*.51,.87,.06,.075,jade);
    }
    box(0,2.01,0,1.42,.14,1.26,0x136952);
    tube(.44,2.44,0,.024,.79,coal);tube(.44,2.83,0,.044,.1,jade);
  }else if(name==='drum'){
    tube(0,.535,0,.368,1.07,0xd8321b);
    for(let i=0;i<4;i++)tube(0,i*.338+.03,0,.389,.065,gray);
    tube(0,.534,0,.372,.223,0xffc920);
    for(let i=0;i<12;i++)box(.375*Math.sin(i*pi/6),.53,.375*Math.cos(i*pi/6),.065,.211,.018,coal,0,i*pi/6,.46);
    tube(.2,1.094,0,.083,.052,edge);
  }else if(name==='cover'){
    box(0,.77,0,2.6,1.54,.26,0x31525e);
    for(let i=-2;i<=2;i++){
      box(i*.51,.77,0,.05,1.53,.28,coal);
      box(i*.5,1.415,0,.47,.08,.285,yellow);
    }
    for(const i of [-1,1])box(i, .11,0,.16,.22,.76,gray);
  }else if(name==='jammer'){
    tube(0,.25,0,.34,.5,0x2f394c);
    tube(0,1.02,0,.055,1.91,gray);
    for(let i=0;i<3;i++)box(0,1.42+i*.22,0,1.1-.24*i,.065,.07,edge);
    tube(0,2,0,.096,.16,0xff3c1b);
  }else if(name==='plane'){
    tube(0,0,0,1.28,14,gray,pi/2);
    part(new T.SphereGeometry(1.28,10,8),edge,0,0,-7);
    box(0,0,.3,18,.41,2.88,edge);box(0,.25,6.55,7,.28,1.93,gray);
    for(const i of [-1,1]) {
      box(i*9,0,0,.35,.48,.81,i>0?jade:0xff210c);
      box(i*1.1,1.21,6.5,.25,2.7,1.65,gray);
      tube(i*4,-.92,-.15,.79,3.44,gray,pi/2);
      tube(i*4,-.92,-1.9,.61,.11,coal,pi/2);
      box(i*6,0,.3,.59,.45,2.9,yellow);
    }
    box(0,.95,-7,1.31,.55,2.08,coal);
  }else if(name==='canopy'){
    for(let i=-3;i<=3;i++){
      const y=4.48-i*i*.07;
      const g=new T.SphereGeometry(1,8,6);
      part(g.scale(.46,.47,1.37),i%2?yellow:0x242e38,.65*i,y,0);
    }
    for(const i of [-1,1])for(const j of [-1,1])box(i*1.23,2.19,j*.64,.022,3.84,.022,coal,.21*j,0,-.45*i);
  }else if(name==='tag'){
    box(0,0,0,.53,.105,.108,white);box(.32,0,0,.31,.047,.05,0xbbc2c7);
    box(-.16,-.12,0,.09,.21,.077,0x394155);box(-.032,.089,0,.21,.12,.12,white);
    box(-.31,0,0,.18,.128,.108,gray);
  }else if(name==='bag'){
    box(0,0,0,.28,.195,.178,white);
    for(let i of [-1,1])box(.085*i,0,0,.031,.21,.19,0x32404d);
    box(0,.095,0,.14,.073,.069,gray);
  }
  return mergeGeometries(chunks);
}

function texture(type) {
  const can=document.createElement('canvas');can.width=can.height=256;
  const ctx=can.getContext('2d');
  ctx.translate(128,128);
  if(type==='paint'){
    ctx.fillStyle='#fff';ctx.beginPath();
    for(let i=0;i<87;i++){
      const a=i*TAU/87,r=39+rng()*19+(rng()<.18?rng()*44:0);
      ctx.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
    ctx.closePath();ctx.fill();
    for(let i=0;i<100;i++){
      const a=rng()*TAU,r=rng()*67+50;
      ctx.beginPath();ctx.ellipse(r*Math.cos(a),r*Math.sin(a),rng()*6+1,rng()*3+1,a,0,TAU);ctx.fill();
    }
    for(const x of [-22,7,33]){
      const y=62+rng()*53;ctx.lineCap='round';ctx.lineWidth=2+rng()*4;ctx.strokeStyle='#fff';ctx.beginPath();ctx.moveTo(x,27);ctx.lineTo(x,y);ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,4,0,TAU);ctx.fill();
    }
    ctx.fillStyle='#cacaca';ctx.beginPath();ctx.ellipse(-17,-23,15,4,-.48,0,TAU);ctx.fill();
  }else{
    const brush=(x,y,r,a)=>{
      const grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'rgba(255,255,255,'+a+')');grad.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
    };
    if(type==='smoke')for(let i=0;i<48;i++){const a=rng()*TAU,r=rng()*71;brush(r*Math.cos(a),r*Math.sin(a),25+rng()*29,.16+rng()*.16)}
    else brush(0,0,127,1);
  }
  return new T.CanvasTexture(can);
}
const v=new T.Vector3(),normal=new T.Vector3(),forward=new T.Vector3(0,0,1),rotation=new T.Euler(),q=new T.Quaternion(),matrix=new T.Matrix4(),scale=new T.Vector3(),tint=new T.Color();
export function makeFX(G) {
  const pools={},scene=G.scene,particles=[],marks=[];
  let index=0;
  function pool(name,count,geom,props=null) {
    const mat=props?new T.MeshBasicMaterial(props):new T.MeshLambertMaterial({vertexColors:true});
    const mesh=new T.InstancedMesh(geom,mat,count);
    mesh.frustumCulled=false;mesh.count=0;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.renderOrder=props?.transparent?2:0;
    pools[name]=mesh;scene.add(mesh);
  }
  for(const [name,count] of Object.entries({case:460,lid:460,kiosk:66,drum:430,cover:52,jammer:64,plane:6,canopy:24,tag:280,bag:640}))pool(name,count,model(name));
  const plane=new T.PlaneGeometry(),cube=new T.BoxGeometry(1,1,1);
  pool('paint',320,plane,{map:texture('paint'),alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-2});
  pool('flash',360,plane,{map:texture('light'),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  pool('smoke',200,plane,{map:texture('smoke'),transparent:true,depthWrite:false,opacity:.55});
  pool('chip',950,cube,{});
  pool('tracer',440,new T.IcosahedronGeometry(.5,0),{});
  pool('stripe',500,cube,{});
  pool('shade',760,plane,{map:texture('light'),transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  function place(name,x,y,z,rot=0,sx=1,sy=sx,sz=sx,col=0xffffff,bright=1) {
    const p=pools[name];if(p.count>=p.instanceMatrix.count)return;
    if(typeof rot==='number')q.setFromAxisAngle(normal.set(0,1,0),rot);
    else if(rot!==q)q.copy(rot);
    matrix.compose(v.set(x,y,z),q,scale.set(sx,sy,sz));
    p.setMatrixAt(p.count,matrix);
    p.setColorAt(p.count,tint.set(col).multiplyScalar(bright));
    p.count++;
  }
  function shade(x,y,z,w=2,h=w) {
    place('shade',x,y+.024,z,q.setFromEuler(rotation.set(-pi*.5,0,0)),w,h,1,0x0d141a)
  }
  function reset(){
    marks.length=particles.length=index=0;
    for(const p of Object.values(pools))p.count=0;
  }
  function close(x,y,z,r=180){const a=G.spectate||G.player;return (a.x-x)**2+(a.y-y)**2+(a.z-z)**2<r*r}
  function pfx(x,y,z,vx,vy,vz,color,size,life,kind='chip',gravity=13) {
    if(particles.length<1100)particles.push({x,y,z,vx,vy,vz,color,size,life,max:life,kind,gravity,r:rng()*TAU});
  }
  function splat(x,y,z,nx,ny,nz,col,size=.8,material='') {
    if(!close(x,y,z))return;
    const W=G.world;
    // Radial paint hits only know the top elevation. Find the matching roof,
    // pavement or prop so the decal can disappear with its supporting surface.
    if(!material&&ny>.99){
      for(const b of W.query(x,z,.001)){
        if(x>=b.x1&&x<=b.x2&&z>=b.z1&&z<=b.z2&&Math.abs(b.y2-y)<.01){material=b;break}
      }
    }
    let extent=size;
    if(material?.kind){
      const b=material;
      if(!nx)extent=Math.min(extent,2*(x-b.x1),2*(b.x2-x));
      if(!ny)extent=Math.min(extent,2*(y-b.y1),2*(b.y2-y));
      if(!nz)extent=Math.min(extent,2*(z-b.z1),2*(b.z2-z));
    }else if(ny>.99){
      if(W.water(x,z))material='water';
      else{
        // Tilt ground marks to match sloping terrain. Use a local tangent
        // rather than projecting large flat squares through a hillside.
        const d=Math.min(.38,size*.32);
        const gx=(W.height(x-d,z)-W.height(x+d,z))/(2*d);
        const gz=(W.height(x,z-d)-W.height(x,z+d))/(2*d);
        const len=Math.hypot(gx,1,gz);
        nx=gx/len;ny=1/len;nz=gz/len;
        y=W.height(x,z);
        if(len>1.004)extent=Math.min(extent,1.6);
      }
    }
    if(material?.kind!=='glass'&&material!=='water'&&extent>.045){
      const mark={x:x+nx*.007,y:y+ny*.007,z:z+nz*.007,col,nx,ny,nz,size:extent,ts:G.time,ref:material};
      if(material?.kind==='barrel'&&material.prop){
        mark.anchor=material.prop;mark.dx=mark.x-mark.anchor.x;mark.dy=mark.y-mark.anchor.y;mark.dz=mark.z-mark.anchor.z;
      }
      marks[index++%320]=mark;
    }
    for(let i=0;i<(size>1?3:12);i++)pfx(x,y,z,(rng()-.5)*6+nx*3,rng()*5+ny*3,(rng()-.5)*6+nz*3,col,.022+rng()*.042,.1+rng()*.38)
    if(size<=1)pfx(x,y,z,nx,ny,nz,col,size,.13,'flash',0)
  }
  function burst(x,y,z,col,r=4) {
    if(!close(x,y,z,340))return;
    const n=Math.min(150,Math.ceil((r*21+24)*(G.options?.particles||1)));
    for(let i=0;i<n;i++) {
      const a=rng()*TAU,j=r*(rng()*1.94+.15);
      if(i%7===0)pfx(x,y,z,Math.sin(a)*j,rng()*r+1,Math.cos(a)*j,col,r*1.2,.95+rng()*1.65,'smoke',0);
      else pfx(x,y,z,Math.sin(a)*j*1.8,rng()*r*2.9,Math.cos(a)*j*1.8,col,.048+rng()*.117,.23+rng()*.64);
    }
    pfx(x,y,z,0,0,0,col,r*1.49,.27,'flash',0);
    pfx(x,y,z,0,0,0,0xfff0ad,r*.73,.14,'flash',0)
  }
  function tracer(b) {
    if(!close(b.x,b.y,b.z,255))return;
    q.setFromUnitVectors(forward,normal.set(b.vx,b.vy,b.vz).normalize());
    const s=b.radius||.064;
    place('tracer',b.x,b.y,b.z,q,s,s,b.large?s:s*7,b.color,1.6);
    glow(b.x,b.y,b.z,b.color,s*5,.62)
  }
  const billboard=new T.Quaternion();
  function glow(x,y,z,col,s,a=1){place('flash',x,y,z,billboard,s,s,1,col,a)}
  function begin(dt){
    const a=G.spectate||G.player;
    billboard.setFromEuler(rotation.set(a.pitch,a.yaw,0,'YXZ'));
    for(const p of Object.values(pools))p.count=0;
    for(const m of marks) {
      if(G.time-m.ts>(G.options?.persistence||120)||m.ref?.dead||!close(m.x,m.y,m.z,90))continue;
      if(m.anchor){m.x=m.anchor.x+m.dx;m.y=m.anchor.y+m.dy;m.z=m.anchor.z+m.dz}
      q.setFromUnitVectors(forward,normal.set(m.nx,m.ny,m.nz));
      const age=G.time-m.ts;
      place('paint',m.x,m.y,m.z,q,m.size,m.size*Math.min(1,.79+age*.14),1,m.col,Math.max(.68,1.68-age*.2));
      if(age<3)glow(m.x+m.nx*.01,m.y+.04+m.ny*.01,m.z+m.nz*.01,0xfffbcd,m.size*.12,(1-age/3)*.85);
    }
    for(let i=particles.length-1;i>=0;i--) {
      const b=particles[i];
      b.life-=dt;
      if(b.life<0){particles[i]=particles[particles.length-1];particles.pop();continue}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vy-=b.gravity*dt;
      const f=b.life/b.max,s=b.size;
      if(b.kind==='flash')glow(b.x,b.y,b.z,b.color,s*(1.5-f*.65),f*(s>2?.68:1.15));
      else if(b.kind==='smoke'){
        const sz=s*Math.min((1.42-f)*1.11,f*3);
        place('smoke',b.x,b.y,b.z,billboard,sz,sz,1,b.color,1);
      }else{
        q.setFromEuler(rotation.set(b.r*4+b.life*6,b.r+b.life*5,b.r*2));
        place('chip',b.x,b.y,b.z,q,s*f,s*f*.79,s*f*2.33,b.color,1.15);
      }
    }
  }
  function flush(){
    for(const p of Object.values(pools)){
      p.visible=!!p.count;
      if(!p.count)continue;
      for(const attr of [p.instanceMatrix,p.instanceColor]){
        attr.clearUpdateRanges();attr.addUpdateRange(0,p.count*attr.itemSize);attr.needsUpdate=true;
      }
    }
  }
  return {place,shade,reset,close,pfx,splat,burst,tracer,glow,begin,flush};
}
