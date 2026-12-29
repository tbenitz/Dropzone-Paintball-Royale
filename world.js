import * as T from 'three';

// Alder County. All dimensions and collision extents are in metres.
export function buildWorld(scene) {
 let seed=1001;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(a.length*r())],
 {sin,cos,PI,abs,hypot,max,min,floor}=Math, clamp=t=>max(0,min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t));
 const pois=[
 [0,0,'Downtown',13,104],[-222,35,'Arcade Mall',11,80],[266,-42,'Refinery',14,85],
 [-252,-224,'Oak Park',26,100],[-460,-470,'Alpine Resort',89,93],[500,55,'Cargo Port',5,85],
 [-415,454,'Airfield',14,173],[182,-250,'High Works',25,76],[-501,-80,'Pine Camp',31,79],
 [25,428,'Train Yard',15,98],[258,350,'Stadium',12,82],[-100,-450,'Farmland',39,115],
 [-70,244,'Riverside',5,61],[514,415,'Quarry',9,78],[460,-449,'Observatory',112,78]
 ].map(([x,z,name,y,rad])=>({x,z,name,y,rad}));
 const roads=[],spawns=[],buildings=[],ladders=[],zips=[],river=x=>153+sin(.008*x)*16+sin(.018*x)*6;
 const road=(...a)=>roads.push(a.map(q=>typeof q==='number'?[pois[q].x,pois[q].z]:q));
 road(4,[-290,-364],3,1,[-222,210],6);road(8,[-363,-75],1,[-100,0],0,2,[404,55],5);
 road(4,[-532,-286],8,[-501,142],[-595,276],[-595,454],6,[-210,454],9,10,13);
 road(4,11,[40,-480],14,[515,-245],5,[479,101],[479,201],[495,290],13);
 road(11,[-30,-250],[0,-130],0,[0,247],9);
 road(3,[-70,-250],7,[370,-248],14);road(7,[266,-158],2,[266,255],10);
 road([-222,210],12,[0,247],[184,257],[266,255],[495,290]);
 road(3,[-368,-257],8);road(9,[90,568],[378,566],13);
 function terrain(x,z) {
  const dist=abs(z-river(x)),crag=sin(.013*x+.008*z)*cos(.02*z)*9+sin(x*.033)*cos(z*.051)*2.1;
  let h=19+crag+max(0,-z-200)*.13+smooth((max(abs(x),abs(z))-593)/195)*(78+50*sin(z*.025+x*.016)+25*cos(z*.033-x*.02));
  for(const p of pois) {
   const d=hypot(x-p.x,z-p.z)-p.rad;
   if(d<0){h=p.y;break}
   if(d<122) h+=(p.y-h)*smooth(1-d/122);
  }
  if(x>-599&&x<-222&&z>340&&z<510)h=14;
  if(dist<70) h=min(h,1.5+(dist-15)*.31+max(0,dist-37)**2*.018);
  return max(0,h);
 }
 const S=800,N=400,U=2*S/N,Y=new Float32Array((N+1)**2);
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)Y[j*(N+1)+i]=terrain(i*U-S,j*U-S);
 function height(x,z){
  const u=clamp((x+S)/1600)*N,v=clamp((z+S)/1600)*N,i=min(N-1,floor(u)),j=min(N-1,floor(v)),k=j*(N+1)+i,a=u-i,b=v-j;
  return a+b<=1?Y[k]*(1-a-b)+Y[k+1]*a+Y[k+N+1]*b:Y[k+N+2]*(a+b-1)+Y[k+1]*(1-b)+Y[k+N+1]*(1-a);
 }
 const water=(x,z)=>height(x,z)<2;
 const grid=new Map(),broken=[],dynamic=new Set(),tiles=new Map();
 function index(b,op) {
  const x0=floor(b.x1/12),z0=floor(b.z1/12),xn=floor(b.x2/12),zn=floor(b.z2/12);
  for(let i=x0;i<=xn;i++)for(let j=z0;j<=zn;j++){
   const k=i*1024+j;
   let a=grid.get(k);if(!a)grid.set(k,a=[]);
   if(op)a.push(b);else{const n=a.indexOf(b);if(n>=0)a.splice(n,1)}
  }
 }
 function collide(x,y,z,w,h,d,kind='wall',hp=Infinity){
  const b={x1:x-w/2,x2:x+w/2,y1:y-h/2,y2:y+h/2,z1:z-d/2,z2:z+d/2,kind,hp,hp0:hp};
  index(b,true);return b;
 }
 const add=b=>{b.dead=false;dynamic.add(b);index(b,true);b.cells={x1:b.x1,x2:b.x2,z1:b.z1,z2:b.z2};return b};
 function removeIndex(b) {
  const t=b.cells;if(!t)return;
  for(let i=floor(t.x1/12);i<=floor(t.x2/12);i++)for(let j=floor(t.z1/12);j<=floor(t.z2/12);j++){
   const a=grid.get(i*1024+j),k=a?.indexOf(b);if(k>=0)a.splice(k,1)
  }
 }
 function move(b){removeIndex(b);if(!b.dead)add(b)}
 let stamp=0;
 function query(x,z,radius=0){
  ++stamp;
  const out=[],x1=x-radius,x2=x+radius,z1=z-radius,z2=z+radius;
  for(let i=floor(x1/12);i<=floor(x2/12);i++)for(let j=floor(z1/12);j<=floor(z2/12);j++){
   const a=grid.get(i*1024+j);if(!a)continue;
   for(let k=0;k<a.length;k++){const b=a[k];
    if(!b.dead&&b._visit!==stamp&&b.x1<=x2&&b.x2>=x1&&b.z1<=z2&&b.z2>=z1){b._visit=stamp;out.push(b)}
   }
  }
  return out;
 }
 function surface(x,z,ceiling=Infinity){
  let y=height(x,z);
  const a=grid.get(floor(x/12)*1024+floor(z/12));
  if(a)for(const b of a)if(!b.dead&&x>=b.x1&&x<=b.x2&&z>=b.z1&&z<=b.z2&&b.y2<=ceiling&&b.y2>y)y=b.y2;
  return y;
 }
 // A newly landed actor can overlap a lip that the vertical center ray missed.
 // Project onto the nearest collision-free side; leave actors already clear untouched.
 function unstick(a){
  if(a.ride||a.zip||a.ladder)return false;
  const h=(a.eye||1.62)+.15;
  const overlaps=b=>b.y2>a.y+.39&&b.y1<a.y+h;
  const blocked=(x,z)=>query(x,z,.2949).some(overlaps);
  if(!blocked(a.x,a.z))return false;
  const xs=[a.x],zs=[a.z];
  for(const b of query(a.x,a.z,1.9)){
   if(!overlaps(b))continue;
   for(const value of [b.x1-.299,b.x2+.299])if(abs(a.x-value)<1.9)xs.push(value);
   for(const value of [b.z1-.299,b.z2+.299])if(abs(a.z-value)<1.9)zs.push(value)
  }
  let closest=1.9**2,tx=a.x,tz=a.z;
  for(const x of xs)for(const z of zs){
   const d=(a.x-x)**2+(a.z-z)**2;
   if(d>=closest||!d||blocked(x,z))continue;
   closest=d;tx=x;tz=z
  }
  if(tx===a.x&&tz===a.z)return false;
  a.x=tx;a.z=tz;a.vx=a.vz=0;a.stuck=0;
  return true
 }
 function setDead(b,on){
  b.dead=on;
  if(!b.parts)return;
  for(const [group,id] of b.parts){
   const m=group.mesh.instanceMatrix; m.array[id*16+15]=on?0:1;
   if(on){b.saved??=[]; b.saved.push(m.array.slice(id*16,id*16+16));m.array.fill(0,id*16,id*16+16)}
   else {m.array.set(b.saved.shift(),id*16);m.array[id*16+15]=1}
   m.needsUpdate=true;
  }
 }
 function remove(b){if(b.dead)return;if(dynamic.has(b)){b.dead=true;removeIndex(b);dynamic.delete(b)}else{broken.push(b);setDead(b,true)}}
 function reset(){
  for(const b of broken)setDead(b,false);broken.length=0;
  for(const b of dynamic)removeIndex(b);dynamic.clear();
  for(const a of grid.values())for(const b of a)b.hp=b.hp0;
 }
 const canvas=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
 function texture(c,repeat=false){
  const t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
  t.anisotropy=4;return t;
 }
 const ground=canvas(4096),scale=4096/1600;
 ground.scale(scale,scale);ground.translate(800,800);
 const img=ground.createImageData(4096,4096),pixels=new Uint32Array(img.data.buffer);
 for(let j=0;j<4096;j+=4)for(let i=0;i<4096;i+=4){
  const x=i/scale-S,z=j/scale-S,h=height(x,z),slope=abs(height(x+3,z)-h)+abs(height(x,z+3)-h);
  const g=sin(x*.025+sin(z*.042))*cos(z*.04+x*.03)+.58*cos(.077*x)*cos(.16*z);
  let [R,G,B]=h<4?[161,148,113]:slope>3.3?[112,110,101]:h>112?[175,180,174]:h>55?[93,107,76]:[133+g*17,142+g*6,86+g*5];
  for(let k=0;k<4;k++)for(let t=0;t<4;t++){
   const n=(r()-.5)*18+g*8;
   pixels[(j+k)*4096+i+t]=0xff000000|((B+n)<<16)|((G+n)<<8)|(R+n);
  }
 }
 ground.putImageData(img,0,0);
 function patch(x,z,w,d,c){ground.fillStyle=c;ground.fillRect(x-w/2,z-d/2,w,d)}
 for(const i of [0,1,2,5,7,9,10,12,13,14]){const p=pois[i];patch(p.x,p.z,p.rad*1.52,p.rad*1.42,i===13?'#a4927e':i===10?'#667d42':'#878a87')}
 for(let i=-2;i<=2;i++){
  patch(-100+38*i,-450,36,130,pick(['#948338','#879247','#adb051','#b39252']));
  for(let a=0;a<16;a++)patch(-117+38*i+a*2.2,-450,.45,130,'#68593399')
 }
 function line(points,col,width,dashes=[]){
  ground.beginPath();points.forEach(([x,z],i)=>i?ground.lineTo(x,z):ground.moveTo(x,z));
  ground.strokeStyle=col;ground.lineWidth=width;ground.lineJoin='round';ground.setLineDash(dashes);ground.stroke()
 }
 for(const l of roads)line(l,'#a39e8c',13);
 for(const l of roads)line(l,'#ded5b8',9.3);
 for(const l of roads)line(l,'#494c4e',8.6);
 for(const l of roads)line(l,'#efd28f',.36,[4,4.5]);
 for(const i of [-75,-39,39,75]){line([[i,-75],[i,75]],'#474d52',7);line([[-75,i],[75,i]],'#474d52',7)}
 patch(-415,391,365,29,'#434549');line([[-588,391],[-242,391]],'#eff0ed',.8,[7,7]);
 for(const t of [-1,1])for(let a=-4;a<=4;a++)patch(-415+t*155,391+a*2.5,17,1.2,'#f8efdb');
 function shade(x,z,w,d,s=.44) {
  ground.save();ground.translate(x,z);ground.scale(w,d);
  const g=ground.createRadialGradient(0,0,.04,0,0,.65);
  g.addColorStop(0,'rgba(18,22,26,'+s+')');g.addColorStop(1,'rgba(19,25,34,0)');
  ground.fillStyle=g;ground.fillRect(-.7,-.7,1.4,1.4);ground.restore()
 }
 const detail=canvas(256),grain=detail.createImageData(256,256);
 for(let i=0;i<65536;i++){const v=198+floor(r()*57);grain.data.set([v,v,v,255],4*i)} detail.putImageData(grain,0,0);
 for(let i=0;i<1300;i++){detail.fillStyle=r()<.5?'#00000012':'#ffffff40';detail.fillRect(256*r(),256*r(),r()*7,r()*2)}
 const noise=texture(detail,true),map=texture(ground);
 const geo=new T.PlaneGeometry(1600,1600,N,N);geo.rotateX(-PI/2);
 for(let i=0;i<Y.length;i++)geo.attributes.position.setY(i,Y[i]);geo.computeVertexNormals();
 // Reindex the same height field at 4 m near the camera and 16 m beyond it.
 // Transition cells have a triangle fan on the neighbouring fine edge to prevent cracks.
 let lodX,lodZ,lodSize;
 function terrainLod(x,z,altitude,quality){
  const I=Math.round((x+S)/48)*12,J=Math.round((z+S)/48)*12,K=altitude>175?0:quality>=2?44:32;
  if(lodX===I&&lodZ===J&&lodSize===K)return;
  lodX=I;lodZ=J;lodSize=K;
  const row=N+1,idx=geo.index.array;
  let n=0;
  const face=(a,b,c)=>{idx[n++]=a;idx[n++]=b;idx[n++]=c};
  function quad(a,w){const b=a+w*row,c=b+w;face(a,b,a+w);face(b,c,a+w)}
  function edge(c,a,d,split){
   if(split){for(let i=0;i<4;i++)face(c,a+d*i,a+d*(i+1))}
   else face(c,a,a+4*d)
  }
  for(let i=0;i<N;i+=4)for(let j=0;j<N;j+=4){
   const a=i+j*row,dx=abs(i+2-I),dz=abs(j+2-J);
   if(dx<K&&dz<K){
    for(let u=0;u<4;u++)for(let v=0;v<4;v++)quad(a+u+row*v,1)
   }else if(K&&dx<=K+2&&dz<=K+2){
    const c=a+2+2*row;
    edge(c,a,row,i===I+K);edge(c,a+4*row,1,j+4===J-K);
    edge(c,a+4+4*row,-row,i+4===I-K);edge(c,a+4,-1,j===J+K);
   }else quad(a,4)
  }
  geo.setDrawRange(0,n);geo.index.clearUpdateRanges();geo.index.addUpdateRange(0,n);geo.index.needsUpdate=true;
 }
 const mat=new T.MeshStandardMaterial({map,roughness:1,color:0xffffff});
 mat.onBeforeCompile=s=>{
  s.uniforms.grit={value:noise};
  s.fragmentShader='uniform sampler2D grit;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=mix(vec3(1.),texture2D(grit,vMapUv*270.).rgb*1.34,.72);');
 };
 const land=new T.Mesh(geo,mat);land.receiveShadow=true;scene.add(land);
 const riverGeo=new T.PlaneGeometry(1600,68,180,1);riverGeo.rotateX(-PI/2);
 for(let i=0;i<riverGeo.attributes.position.count;i++){let a=riverGeo.attributes.position;a.setZ(i,a.getZ(i)+river(a.getX(i)))}
 const wm=new T.MeshStandardMaterial({color:0x4b939b,roughness:.34,metalness:.19,transparent:true,opacity:.92});
 const riverMesh=new T.Mesh(riverGeo,wm);riverMesh.position.y=2;scene.add(riverMesh);
 const boxGeo=new T.BoxGeometry(),tubeGeo=new T.CylinderGeometry(.5,.5,1,14),roofGeo=new T.CylinderGeometry(0,.705,1,4);
 roofGeo.rotateY(PI/4);
 const domeGeo=new T.SphereGeometry(.5,14,6,0,2*PI,0,PI/2),rockGeo=new T.IcosahedronGeometry(.5,0);
 const wallMat=new T.MeshStandardMaterial({map:noise,roughness:.78});
 wallMat.onBeforeCompile=s=>{
  const attr='varying vec4 panel; varying vec2 sensor;\n';
  s.vertexShader=attr+s.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec2 size=max(vec2(.2),mix(mix(sc.xy,sc.zy,abs(normal.x)),sc.xz,abs(normal.y)));
   panel=vec4(uv*size,size);
   sensor=vec2(abs(normal.y),step(3.5,size.x)*step(.56,size.y));
   vMapUv=panel.xy*.32;`);
  // Low-contrast expansion joints, damp sill discoloration and edge occlusion.
  s.fragmentShader=attr+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 edgeDist=min(panel.xy,panel.zw-panel.xy);
   float fade=1.-smoothstep(30.,130.,length(vViewPosition));
   float border=1.-smoothstep(.0,.21,min(edgeDist.x,edgeDist.y));
   float soil=(1.-sensor.x)*(1.-smoothstep(.0,.44,panel.y));
   vec2 panelStep=panel.xy/vec2(2.4,1.2);
   vec2 dx=max(fwidth(panelStep),vec2(.0002));
   vec2 gap=max(vec2(0.),vec2(1.)-abs(fract(panelStep+.5)-.5)/max(dx,vec2(.0035)));
   float joint=max(gap.x*min(1.,.004/dx.x),gap.y*min(1.,.004/dx.y)*sensor.x);
   float occ=1.-fade*sensor.y*(.23*border+.16*soil+.26*joint);
   diffuseColor.rgb*=occ*mix(vec3(1.),vec3(.95,.985,1.),soil);
  `)
 };
 const glassMat=new T.MeshStandardMaterial({color:0xc8f2ff,roughness:.14,metalness:.15,transparent:true,opacity:.42,depthWrite:false});
 const dummy=new T.Object3D();
 function part(x,y,z,w,h,d,color,lod=0,shape=boxGeo,material=wallMat,b=null,ry=0,rx=0,rz=0){
  const cell=lod===0?292:124,cx=floor(x/cell+.5)*cell,cz=floor(z/cell+.5)*cell;
  const key=[cx,cz,lod,shape.id,material.id].join('/');
  let g=tiles.get(key); if(!g)tiles.set(key,g={cx,cz,lod,cell,shape,material,mats:[],cols:[]});
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
  if(b)(b.parts??=[]).push([g,g.cols.length]);
  g.mats.push(...dummy.matrix.elements);g.cols.push(color);return b;
 }
 function block(x,y,z,w,h,d,c,kind='wall',hp=Infinity,lod=0,shape=boxGeo){
  const b=collide(x,y,z,w,h,d,kind,hp);
  return part(x,y,z,w,h,d,c,lod,shape,kind==='glass'?glassMat:wallMat,hp<Infinity?b:null)
 }
 const dark=0x293039,steel=0x536778,white=0xf7f3e7,yellow=0xf8ae2d,orange=0xef632a;
 const decor=(x,y,z,w,h,d,c,b=null)=>part(x,y,z,w,h,d,c,2,boxGeo,wallMat,b);
 const cyl=(x,y,z,w,h,c,lod=1)=>part(x,y,z,w,h,w,c,lod,tubeGeo);
 const spawn=(type,x,z,y=surface(x,z,height(x,z)+.23))=>spawns.push({type,x,z,y});
 const signs=canvas(1024,2048),sv=[],su=[];
 function sign(x,y,z,w,h,text,bg='#19353d',fg='#f6f4eb',dir=1){
  const i=sVcount++,u=i%4,v=floor(i/4);if(v>=32)return;
  signs.fillStyle=bg;signs.fillRect(u*256,v*64,256,64);signs.textAlign='center';signs.font='bold 36px sans-serif';signs.fillStyle=fg;
  signs.fillText(text,u*256+128,v*64+45,237);
  for(const [a,b]of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){
   sv.push(x+dir*(a-.5)*w,y+(b-.5)*h,z);su.push((u+.018+.964*a)/4,1-(v+.04+.92*(1-b))/32);
  }
 }
 let sVcount=0;
 // Modular interiors. Every stair flight and landing shares the slab dimensions.
 const F=3.72,stW=2.55,stD=6.75;
 function desk(x,y,z,w=2.65,c=0xc6a079){
  const b=collide(x,y+.42,z,w,.84,1,'furniture',30);
  decor(x,y+.785,z,w,.11,1,c,b);
  for(const a of [-1,1])decor(x+a*(w/2-.14),y+.36,z,.09,.78,.94,dark,b);
  if(w>1.6){
   decor(x,y+.48,z+.95,.65,.14,.56,dark,b);
   decor(x,y+.81,z+1.23,.62,.63,.09,0x394955,b);
   decor(x,y+.23,z+.95,.085,.45,.085,steel,b);
   decor(x,y+.054,z+.95,.53,.05,.13,steel,b);
   decor(x,y+.054,z+.95,.13,.05,.53,steel,b);
   decor(x,y+1.15,z-.2,.05,.61,.12,dark,b);decor(x,y+1.27,z-.2,.91,.54,.09,dark,b);
   decor(x,y+1.27,z-.15,.84,.46,.014,0x80adc4,b);decor(x,y+.859,z+.18,.61,.04,.23,steel,b);
   decor(x-.84,y+.93,z+.3,.14,.2,.13,orange,b);
  }
 }
 function sofa(x,y,z,c=0x587179) {
  const b=block(x,y+.25,z,2.6,.5,.9,c,'furniture',38,2);
  decor(x,y+.67,z-.34,2.6,.45,.24,c,b);
  for(const a of [-1,1]){
   decor(x+1.18*a,y+.55,z,.24,.3,.9,c,b);
   decor(x+.565*a,y+.72,z-.16,1.09,.39,.13,0xc4bc9e,b)
  }
 }
 function shelf(x,y,z,n=4) {
  const b=collide(x,y+1,z,2.2,2,.8,'furniture',38);
  for(const a of [-1,1])decor(x+a*1.07,y+1,z,.06,2,.8,dark,b);
  for(let j=0;j<n;j++){
   decor(x,y+.23+j*.53,z,2.1,.07,.82,0xbe9859,b);
   for(let i=0;i<4;i++)decor(x-.73+i*.49,y+.41+j*.53,z,.41,.23+r()*.13,.52,pick([0xc5a877,0xe0bf96,0x866f5b,0xcaa859,0x968b74]),b);
  }
 }
 function furniture(x,y,z,w,d,theme,accent,j){
  // Ceiling lights, ducts, a runner, framing and wall art.
  for(const a of [-1,1]){
   decor(x,y+F-.22,z+a*d*.25,2.5,.09,.64,steel);
   decor(x,y+F-.28,z+a*d*.25,2.35,.04,.49,0xffffe3)
  }
  decor(x-1.9,y+F-.37,z,.17,.23,d-.6,steel);
  decor(x-1.9,y+F-.37,z-d*.25,.26,.32,.11,dark);
  for(const s of [-1,1]){
   decor(x+2*s,y+.023,z,.1,.018,d-.3,accent);
   decor(x+s*(w/2-.19),y+.08,z,.1,.16,d-.4,dark)
  }
  const cx=x+w*.29,tz=z-d*.22;
  if(theme==='house'||theme==='lodge'){
   decor(cx,y+.025,z+1.65,4.8,.014,3.65,0xa15746);
   decor(cx,y+.04,z+1.65,4.43,.012,3.28,0xc07b55);
   sofa(cx,y,z+.6,accent);desk(cx,y,z+2.4,1.4);
   const b=block(cx,y+.46,tz,4.5,.92,.9,0xe7dfd0,'furniture',45,2);
   decor(cx,y+.95,tz,4.58,.08,1.02,dark,b);decor(cx,y+.996,tz,1,.02,.57,steel,b);
   for(let k=0;k<5;k++){decor(cx-1.8+k*.9,y+.51,tz+.48,.86,.76,.05,0xa67756,b);decor(cx-1.8+k*.9,y+.77,tz+.52,.27,.055,.03,dark,b)}
   block(x-1.5,y+1.05,z-d*.35,1.3,2.1,.96,white,'furniture',44,2);
  }else if(theme==='shop'||theme==='shed'||theme==='mill'){
   shelf(cx,y,z-d*.31);shelf(cx,y,z);
   if(theme==='shop')desk(cx,y,z+d*.28,3.6,accent);
   else {
    for(let i=-1;i<=1;i++)pallet(cx+i*1.36,y,z+d*.28,.8)
   }
  }else{
   desk(cx,y,z+d*.27);desk(cx,y,tz,2.7,0xb49a75);
   if(j===0)sofa(x-1.23,y,z-d*.34,accent);
   const b=block(cx,y+1.31,z,4.15,2.62,.13,0x97a8aa,'wood',60,1);
   decor(cx,y+1.52,z+.085,2.57,1.16,.065,white,b);decor(cx,y+1.52,z+.137,2.45,1.06,.04,accent,b);
   for(let a=0;a<4;a++)decor(cx-.81+a*.48,y+1.45,z+.173,.25,.18+r()*.59,.045,white,b)
  }
 }
 function pallet(x,y,z,h=1.25,lod=1) {
  const b=block(x,y+h*.5,z,1.22,h,1.22,0xc9975e,'wood',24,lod);
  for(const a of [-1,1]){
   decor(x+a*.38,y+h*.5,z,.07,h+.04,1.25,dark,b);
   decor(x,y+.1,z+a*.61,1.24,.18,.06,0x705845,b);
   decor(x,y+h-.1,z+a*.61,1.24,.14,.06,0x875933,b)
  }
  decor(x,y+h*.54,z+.614,.3,.22,.025,white,b);
 }
 function building(x,z,n=1,w=14,d=14,theme='office',label='',accent=pick([0x087c86,0xa8452b,0x304e61,0xca6f28,0x355859])){
  const y=height(x,z)+.24,Z=z+d/2,X=x+w/2,L=x-w/2,B=z-d/2,h=n*F,roof=y+h;
  const b={x,y,z,w,d,h,doorZ:Z,roof,theme,stairX:L+stW*.5+.15,stairStart:B+2.8,stairEnd:B+2.8+stD};
  buildings.push(b);
  const base=pick([0xc4bfb5,0xe8e0d0,0xe2dbcc,0xc6c8c1,0xede6d6]),style=theme==='mill'||theme==='shed'?0x809397:theme==='lodge'?0x945438:theme==='house'?pick([0xcdab80,0xe7dcc0,0x8ea3ae]):base;
  shade(x+2,z-2,w*1.55,d*1.5,.72);
  ground.fillStyle='#14213985';
  ground.beginPath();ground.moveTo(L,Z);ground.lineTo(L+h*.56,B-h*.46);ground.lineTo(X+h*.56,B-h*.46);ground.lineTo(X+h*.56,Z-h*.46);ground.lineTo(X,Z);ground.closePath();ground.fill();
  block(x,y-.55,z,w+.09,1.1,d+.09,0x7c8582,'floor');
  const open=theme==='frame';
  for(let j=0;j<n;j++){
   const t=y+F*j,top=t+F,sy=b.stairStart;
   // Floor above, minus west stairwell.
   block(x+stW/2,top-.09,z,w-stW,.18,d,j===n-1?0xa0a4a1:0xc5bdae,'floor');
   block(L+stW/2,top-.09,B+1.4,stW,.18,2.8,0xc5bdae,'floor');
   block(L+stW/2,top-.09,(sy+stD+Z)/2,stW,.18,Z-sy-stD,0xc5bdae,'floor');
   const steps=16;
   for(let k=0;k<steps;k++){
    const f=(k+1)*F/steps;
    block(L+stW/2+.09,t+f-.14,sy+(k+.5)*stD/steps,stW-.18,.28,stD/steps,k%2?0x878b8c:0x7a8182,'stairs',Infinity,1);
    decor(L+stW/2+.09,t+f+.006,sy+k*stD/steps+.04,stW-.18,.015,.08,k===0||k===15?yellow:0xc6cbcb);
   }
   part(L+stW-.03,t+F*.5+.85,sy+stD*.5,.07,.085,hypot(stD,F),dark,1,boxGeo,wallMat,null,0,-Math.atan2(F,stD));
   for(let k=0;k<5;k++)decor(L+stW-.03,t+F*.25*k+.44,sy+stD*.25*k,.06,.91,.06,dark);
   for(const a of [-1,1])for(const s of [-1,1])part(x+a*(w/2-.15),t+F/2,z+s*(d/2-.15),.41,F,.41,accent);
   if(open){
    for(const a of [-1,1]){
     block(x+w*.21,t+F/2,z+a*(d/2-.25),.48,F,.48,0x929593);
     block(x+a*(w/2-.25),t+F/2,z,.48,F,.48,0x929593)
    }
    for(let a=0;a<3;a++)pallet(x+3+a*1.35,t,z+2);
   }else{
    for(const a of [-1,1]){
     const sz=z+a*(d/2-.11),sx=x+a*(w/2-.11);
     block(x,t+F-.39,sz,w,.78,.22,style);
     part(x,t+F-.15,sz,w+.3,.26,.31,accent);
     if(!j&&a<0){
      const dr=block(x,t+1.46,sz,3.3,2.92,.12,0x905238,'door',30,1);
      for(const side of [-1,1]){
       decor(x+side*.81,t+1.94,sz,1.22,.91,.15,0x355f69,dr);
       decor(x+side*.19,t+1.18,sz,.08,.53,.24,0xddddce,dr);
      }
      decor(x,t+1.46,sz,.044,2.92,.14,dark,dr)
     }
     // Wide center entry at street level. Structural central pier upstairs.
     if(j)block(x,t+1.47,sz,3.3,2.94,.22,style);
     for(const s of [-1,1]){
      const cx=x+s*(w*.25+.825),len=w/2-1.65;
      block(cx,t+.42,sz,len,.84,.22,style);
      for(const q of [-1,1])block(cx+q*(len*.5-.32),t+1.89,sz,.64,2.1,.22,style);
      const pane=block(cx,t+1.89,sz,len-1.28,2.1,.06,0x93d0ef,'glass',1);
      part(cx,t+1.89,sz,.075,2.1,.13,dark,1,boxGeo,wallMat,pane);
      part(cx,t+.82,sz,len-1.18,.09,.36,steel,1);
      part(cx,t+2.96,sz,len-1.18,.1,.31,steel,1)
     }
     block(sx,t+.52,z,.22,1.04,d,style);
     block(sx,t+F-.46,z,.22,.92,d,style);
     part(sx,t+F-.15,z,.3,.26,d+.25,accent);
     for(const s of [-1,1])block(sx,t+1.92,z+s*d*.375,.22,1.76,d*.25,style);
     const pane=block(sx,t+1.92,z,.06,1.76,d*.5,0x90c9e1,'glass',1);
     for(let k=-1;k<=1;k++)part(sx,t+1.92,z+d*k*.133,.13,1.76,.08,dark,1,boxGeo,wallMat,pane);
    }
    furniture(x,t,z,w,d,theme,accent,j)
   }
   if(j===0||j===n-1||j%2===0)spawn('crate',x+1.95,z-1.65,t);
  }
  if(label)sign(x,y+3.38,Z+.15,Math.min(w*.72,7),.94,label,theme==='mill'?'#983a22':'#193b43');
  if(!open){
   for(const dir of [-1,1]){
    const edge=x+dir*(w/2-.24);
    // Copper downpipes, brackets and shielded wall-mounted lights.
    part(edge,y+h*.5,Z+.23,.125,h,.125,0x52636b,1);
    for(let k=0;k<n;k++)part(edge,y+.63+k*F,Z+.23,.205,.059,.2,0x2c3d46,2);
    part(edge-dir*.78,y+.45,Z+.17,.77,.67,.25,steel,2);
    for(let k=0;k<4;k++)part(edge-dir*.78,y+.27+k*.09,Z+.31,.58,.036,.025,dark,2);
    if(n>1){
     part(x+dir*(w*.24+.94),y+h-.74,Z+.17,w*.32,.08,.78,dark,1);
     part(x+dir*(w*.24+.94),y+h-.64,Z+.44,w*.32,.16,.08,accent,1);
    }
   }
   for(let k=0;k<n;k++){
    if(x*x+z*z<9600)sign(L+stW+.29,y+3.26+k*F,B+.24,1.35,.54,'FL 0'+(k+1),'#254c59');
    if(x*x+z*z<9600&&k===0){
     sign(x,y+3.22,B+.24,1.58,.36,'EXIT','#177557');
     const px=X-1.05,pz=Z-1.28;
     part(px,y+.35,pz,.71,.7,.71,0x8c5743,2,tubeGeo);
     for(let q=0;q<4;q++)part(px+cos(q*1.57)*.15,y+.96+q*.097,pz+sin(q*1.57)*.15,.49,.95,.49,q%2?0x477747:0x5b864c,2,rockGeo,wallMat,null,0,.48*cos(q*1.57),.48*sin(q*1.57))
    }
   }
   part(x,y+2.88,Z+.96,5.08,.22,2.24,accent);
   part(x,y+2.76,Z+2.035,5.09,.16,.13,white,1);
   for(const s of [-1,1]){
    part(x+s*1.82,y+1.43,Z,.18,2.86,.11,accent,1);
    part(x+s*1.99,y+2.26,Z+.14,.17,.5,.13,0xffedbf,1);
    block(x,roof+.17,z+s*(d/2-.14),w,.34,.23,accent,'wall',Infinity,1);
    block(x+s*(w/2-.14),roof+.17,z,.23,.34,d,accent,'wall',Infinity,1);
   }
   const ac=block(X-2.6,roof+.69,B+2.6,2.87,1.38,2.16,0x8e9495,'metal',80,1);
   for(let i=0;i<6;i++)decor(X-2.6,roof+.32+.15*i,B+3.69,2.55,.063,.09,dark,ac);
   part(X-2.6,roof+1.402,B+2.6,1.78,.06,1.78,dark,1,tubeGeo,wallMat,ac);
   part(X-2.6,roof+1.46,B+2.6,1.46,.07,1.46,steel,1,tubeGeo,wallMat,ac);
   if(theme==='lodge'||theme==='house'){
    // Trim follows the roof perimeter, leaving the actual staircase accessible.
    for(const s of [-1,1]){
     part(x+s*(w*.5-.42),roof+.28,z,1.49,.18,d+1.05,accent,0,boxGeo,wallMat,null,0,0,-s*.31);
     part(x,roof+.28,z+s*(d*.5-.42),w-1.3,.18,1.49,accent,0,boxGeo,wallMat,null,s*.31);
    }
   }
  }
  spawn('crate',x+2,z+2,roof);
  if(n>=2){
   const lx=X+.45,lz=z-d*.32;
   ladders.push({x:lx,z:lz,bottom:y-.24,top:roof+.34});
   for(const a of [-1,1])part(lx,y+h/2+.32,lz+.46*a,.1,h+1.1,.1,yellow,1);
   for(let i=0;i<h+.48;i+=.38)part(lx,y+i,lz,.08,.07,.92,steel,1);
  }
  return b;
 }
 function zip(a,b) {
  const end=p=>({x:p.x,y:p.roof+2.8,z:p.z+3.88});
  const u=end(a),v=end(b);zips.push({a:u,b:v});
  for(const p of [u,v]){
   part(p.x,p.y-1.37,p.z,.24,2.74,.24,yellow);
   part(p.x,p.y,p.z,.62,.35,.5,dark)
  }
  const dx=v.x-u.x,dy=v.y-u.y,dz=v.z-u.z;
  part((u.x+v.x)/2,(u.y+v.y)/2,(u.z+v.z)/2,.085,.085,hypot(dx,dy,dz),dark,0,boxGeo,wallMat,null,Math.atan2(dx,dz),-Math.atan2(dy,hypot(dx,dz)))
 }
 function container(x,y,z,c=pick([0x318b93,0xad4c3a,0xa07835,0x475868])){
  block(x,y+1.31,z,6.1,2.62,2.55,c);
  for(const s of [-1,1]){
   for(let j=0;j<16;j++)decor(x-2.82+j*.374,y+1.32,z+s*1.286,.13,2.41,.09,c);
   for(const k of [-1,1])part(x+s*3.047,y+1.31,z+k*.61,.073,2.55,.09,steel,1);
   part(x,y+2.57,z+s*1.272,6.1,.12,.11,dark,1)
  }
 }
 function barrier(x,z,y=height(x,z)){
  const b=block(x,y+.47,z,3,.94,.64,0xd5d4ca,'fence',55,1);
  for(let i=-2;i<=2;i++)part(x+i*.55,y+.57,z,.26,.78,.653,orange,1,boxGeo,wallMat,b,0,0,-.34);
 }
 function crane(x,z,H=33){
  const y=height(x,z),t=y+H;
  block(x,y+1,z,5,2,5,steel);
  for(const a of [-1,1])for(const b of [-1,1])block(x+a*1.14,y+H/2,z+b*1.14,.35,H,.35,yellow);
  for(let i=2;i<H;i+=3){
   part(x,y+i,z,2.6,.22,2.6,yellow);
   for(const s of [-1,1])part(x,y+i+1.5,z+s*1.14,.17,3.77,.17,yellow,1,boxGeo,wallMat,null,0,0,s*.65)
  }
  part(x+9,t+.6,z,39,1.06,1.63,yellow);
  part(x-9,t-.4,z,4,2.5,3,steel);
  part(x+2.2,t-1.07,z,2.26,2.25,2.2,white);
  part(x+2.2,t-.76,z,2.35,1.36,2.27,dark);
  part(x,t+3.4,z,.29,6,.29,yellow);
  for(const s of [-1,1])part(x+s*(s>0?13:5),t+3.68,z,s>0?26.5:11,.09,.1,dark,0,boxGeo,wallMat,null,0,0,s>0?-.21:.5);
  part(x+18,t-8,z,.08,16,.08,dark);part(x+18,t-16,z,.74,1,.74,orange)
 }
 // Business district and civic buildings.
 const north=building(-18,-18,5,20,19,'office','ALDER BANK',0x096c72),
 south=building(-18,19,3,20,18,'shop','FOUNDRY',0xad4f32),
 east=building(19,-18,7,18,19,'office','TRADE CENTER',0x32557c);
 building(19,19,2,18,18,'shop','GROCER',0xcf8427);
 zip(east,north);zip(north,south);
 for(const a of [-1,1])for(const s of [-1,1]){
  building(a*55,s*17,2+floor(r()*3),20,16,'office',pick(['DRIFT','KITO','METRO','SHORE']));
  building(a*17,s*55,2+floor(r()*4),16,18,'office',pick(['ALDER CO.','VISTA','HOTEL','CAFE']));
  building(a*55,s*55,1+floor(r()*3),22,20,a*s>0?'frame':'mill',a*s>0?'PARKING':'WORKSHOP');
 }
 for(const a of [-1,1]){
  for(const b of [-1,1]){
   const x=a*18.5,z=b*18.5;
   block(x,13.066,z,27,.132,26.8,0x898d8b,'floor',Infinity,1);
   for(let i=-6;i<=6;i++){
    decor(x+2*i,13.14,z,.027,.008,26.8,0x5c6061);
    decor(x,13.14,z+2*i,27,.008,.027,0x5c6061)
   }
   for(const t of [5,32]){
    part(x,13.116,b*t,27.2,.238,.31,0xb1b5b1,1);
    part(a*t,13.116,z,.31,.238,27.2,0xb1b5b1,1)
   }
  }
  for(let i=-2;i<=2;i++){
   const x=a*5.84,z=i===0?-14:i*29+1;
   cyl(x,16.3,z,.18,6.6,dark);part(x-.62*a,19.63,z,1.52,.12,.19,dark,1);
   part(x-1.25*a,19.55,z,.68,.1,.38,0xffffdc,1);
  }
  
  for(let i of [-1,1]){barrier(35*a,i*6);pallet(a*8,13.14,i*5.9);pallet(a*9.4,13.14,i*5.9,.83)}
  for(let i of [-1,1]){patch(18*a,18*i,26,26,'#bdbab381');patch(18*a,18*i,24,24,'#53575b67')}
  spawn('crate',a*5,17*a);
  spawn('barrel',a*10.75,5.85*a,13.14);spawn('barrel',a*12.7,5.85*a,13.14);
 }
 patch(0,0,8.65,130,'#494c4e');patch(0,0,130,8.65,'#494c4e');
 // Raised crosswalk paint and curb insets prevent the road atlas softening at eye level.
 for(let i=-7;i<=7;i++)for(let dir of [-1,1]){
  part(dir*4.37,13.014,i*9,.13,.014,8.98,0xbab8ad,1);
  part(i*9,13.014,dir*4.37,8.98,.014,.13,0xbab8ad,1);
  if(abs(i)>1){
   part(dir*.13,13.017,i*9,.092,.015,4.47,0xe3b962,1);
   part(i*9,13.017,dir*.13,4.47,.015,.092,0xe3b962,1);
  }
  if(abs(i)<=2){
   part(i*1.58,13.017,dir*6,.96,.018,2.08,0xf2edde,1);
   part(dir*6,13.017,i*1.58,2.08,.018,.96,0xf2edde,1);
  }
 }
 for(const a of [-1,1])for(const v of [-1,1]){
  const x=5.53*a,z=7.62*v;
  part(x,14.66,z,.087,3.05,.087,dark,1);
  part(x,16.01,z,2.42,.54,.09,0xe6e4d9,1);
  sign(x,16.01,z+.052,2.32,.46,v<0?'ALDER ST':'HALL AVE','#0d565c');
  sign(x,16.01,z-.052,2.32,.46,v<0?'ALDER ST':'HALL AVE','#0d565c','#f6f4eb',-1);
 }
 // Mall atrium with paired galleries and roof glass.
 const arcade=building(-243,32,2,20,31,'shop','ARCADE',0x235563);
 building(-201,32,2,20,31,'shop','MARKET',0xd6842b);
 for(const i of [-1,1]){
  building(-222,35+i*40,1,24,15,'shop',i>0?'FOOD COURT':'DELIVERY',0xb94732);
  block(-222,14.87,32+i*11,22,.18,3.8,steel,'floor');
  for(const j of [-1,1])part(-222,15.46,32+i*11+j*1.9,22,.1,.09,steel,1)
 }
 for(let i=-3;i<4;i++){
  part(-222,18.88,32+i*4,22,.32,.18,steel);
  if(i<3)block(-222,18.85,34+i*4,22,.12,3.85,0x7bcad9,'glass',20)
 }
 for(let i=0;i<6;i++)container(-253+8*i,11,-17);
 // Refinery with tanks, wash plant, overhead mains and chimneys.
 building(234,-63,2,22,19,'mill','PUMP 04',orange);
 building(236,-13,1,22,16,'mill','INTAKE',orange);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const x=276+i*16,z=-67+j*47,H=j?13:18;
  block(x,14+H/2,z,10.8,H,10.8,0xc4c1b8,'wall',Infinity,0,tubeGeo);
  for(let k=0;k<5;k++)cyl(x,14.3+k*(H-.7)/4,z,11.03,.19,steel);
  cyl(x,14+H*.65,z,11,1.7,i===1?orange:0x187783,0);
  part(x,14+H,z,10.84,4,10.84,steel,0,domeGeo);
  part(x,18,z+8,.78,8,.78,yellow,1,tubeGeo);
  part(x,21.7,z+5,.68,.68,7,yellow,1);
 }
 for(let j=0;j<2;j++){
  const x=291+j*13;
  for(let i=0;i<8;i++)cyl(x,16.5+i*5,-96,5-i*.25,5,i%2?white:0xb54b36,0);
 }
 for(let k=0;k<3;k++)part(275,20.5+k*.81,-33,94,.69,.65,k===0?yellow:steel);
 for(let i=0;i<7;i++)part(234+i*14,17.9,-33,.34,7.8,.55,steel);
 // Oak Park. Fenced lots, driveway pads, utility sheds.
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  if(!i&&!j)continue;
  const x=-252+i*49,z=-224+j*49;
  patch(x,z+13,6,16,'#9b9789');patch(x+11,z,6,16,'#acaa9b');
  building(x,z,1+Number(r()>.75),14,14,'house','',pick([0x974c38,0x526967,0x655152]));
  for(let f=-2;f<=2;f++)block(x+f*5,26.75,z-12,4.98,1.5,.15,0xab8763,'fence',27,1);
  if(i!==0){
   block(x+12,27.17,z-6,4.5,2.34,4,0x99654a,'wood',65);
   part(x+12,28.43,z-6,4.9,.24,4.4,dark);
  }
  if(j===-1)patch(x-14,z,7.1,11.4,'#49b4c2');
 }
 // Mountain lodge and suspended chairs.
 const lodge=building(-488,-483,3,26,21,'lodge','SUMMIT LODGE');
 for(let i=-1;i<=1;i++)building(-460+33*i,-430,1,14,14,'lodge');
 for(let i=0;i<=7;i++){
  const x=-431-i*13,z=-503-i*23,t=height(x,z)+11;
  cyl(x,t-5.5,z,.47,11,steel,0);part(x,t,z,5.3,.32,.38,dark);
  if(i>0){
   const diff=t-height(x+13,z+23)-11;
   for(const s of [-1,1]){
    part(x+6.5+s*2,t-diff*.5,z+11.5,.075,.075,hypot(13,23,diff),dark,0,boxGeo,wallMat,null,Math.atan2(13,23),Math.atan2(diff,hypot(13,23)));
    part(x+6.5+s*2,t-diff*.5-1.1,z+11.5,.091,2.2,.091,steel,1);
    part(x+6.5+s*2,t-diff*.5-2.2,z+11.5,2.15,.28,1.2,orange);
   }
  }
 }
 // Shipping port. Corrugated containers and a moored tug.
 building(457,41,2,19,20,'mill','FREIGHT');
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const x=484+i*11,z=21+j*12;
  if(j===3&&i<4)continue;
  for(let k=0;k<(i+j)%3+1;k++)container(x,5+2.62*k,z)
 }
 crane(452,94);crane(528,97);
 for(let i=0;i<3;i++)block(464+i*23,3.12,116,8,.61,47,0x90785f,'floor');
 const boatZ=river(500)-4;
 block(500,2.69,boatZ,22,1.95,6.8,0x3b5663);
 block(495,4.91,boatZ,6.2,2.5,5,white);part(495,5.56,boatZ,6.26,.81,5.15,0x225464);
 cyl(491,6,boatZ,1.54,5,orange,0);cyl(491,8.3,boatZ,1.56,.59,dark);
 spawn('crate',508,boatZ,3.67);
 // Airport apron, terminal and service aircraft.
 building(-417,469,2,32,20,'office','TERMINAL',0x1e7185);
 for(let i=0;i<3;i++)building(-493+78*i,501,1,28,21,'frame','HANGAR 0'+(i+1));
 const tower=building(-501,432,5,14,14,'office','TOWER');
 part(-501,tower.roof,432,18,.44,18,steel);cyl(-501,tower.roof+5,432,.33,10,white,0);
 for(let i=0;i<4;i++){
  const x=-460+i*41,z=425;
  part(x,16.2,z,3,18,3,white,0,tubeGeo,wallMat,null,0,PI/2);
  collide(x,16.2,z,2.7,2.7,18);
  part(x,16.2,z-9,3,2.75,3,white,0,domeGeo,wallMat,null,0,-PI/2);
  part(x,16.6,z-8.27,2.9,.83,1.53,dark);
  part(x,16.37,z,3.03,.38,15,0x20869b);
  block(x,15.62,z,19,.41,3.49,white);
  part(x,16.65,z+7,6.84,.27,2.21,0x177c99);
  part(x,18.4,z+7.89,.25,2.8,2.4,orange,0,boxGeo,wallMat,null,0,.31);
  for(const s of [-1,1]){
   part(x+s*3.78,15.41,z-1.5,1.37,2.92,1.37,steel,1,tubeGeo,wallMat,null,0,PI/2);
   part(x+s*1.25,14.45,z+2,.54,.93,.91,dark,1);
  }
 }
 // High Works.
 const frame=building(155,-267,5,24,22,'frame','HIGH WORKS');
 zip(frame,building(214,-239,3,23,23,'frame'));crane(181,-282,39);
 building(164,-213,1,14,14,'shed','SITE OFFICE');
 for(let i=0;i<9;i++)barrier(151+i*5,-233);
 for(let k=0;k<6;k++)container(207,25,-272+k*4);
 // Campground.
 for(let k=-1;k<=1;k++)building(-501+34*k,-117,1,14,14,'lodge',k?'':'RANGER');
 for(let k=0;k<12;k++){
  const a=k*PI/6,x=-501+37*cos(a),z=-64+21*sin(a);
  part(x,32.28,z,6,2.8,5,pick([0x78825d,orange,0xe7bb62]),0,roofGeo);
  collide(x,31.73,z,3,1.7,2.8,'wall');
  if(k%2)spawn('crate',x,z+3.3)
 }
 // Train depot with switch tracks and freight cars.
 building(-15,390,2,23,18,'mill','ALDER RAIL');
 building(64,391,1,20,17,'shed','DEPOT');
 for(let j=0;j<4;j++){
  const z=411+j*13;
  for(const a of [-1,1])part(25,15.09,z+a*.94,152,.15,.12,steel,1);
  for(let k=0;k<135;k++)decor(-51+k*1.13,15.044,z,.24,.09,2.71,0x594737);
  for(let k=0;k<15;k++){
   if((j===1&&k<10)||r()<.32)continue;
   const x=-44+k*9;
   block(x,15.57,z,8.51,.79,2.96,dark);container(x,15.97,z);
   for(let s of [-1,1])for(let a of [-1,1])part(x+a*2.89,15.5,z+s*1.4,1.07,.39,1.07,dark,1,tubeGeo,wallMat,null,0,PI/2);
  }
 }
 // County stadium grandstands.
 patch(258,350,66,97,'#f4f7e3');patch(258,350,65,96,'#507a42');
 for(let k=-4;k<=4;k++){patch(258,350+10*k,65,.39,'#f4f7e3');for(let i of [-1,1])patch(258+i*15,350+10*k,4,.7,'#f4f7e3')}
 for(const a of [-1,1]){
  for(let i=0;i<15;i++){
   const x=258+a*(35+i*1.35);
   block(x,12+.19*(i+1),350,1.36,.38*(i+1),78,0x8d9394,'stairs');
   for(let j=0;j<7;j++)part(x,12.21+.38*(i+1),317+j*11,.83,.43,9.8,j%3?0x325a79:0xb34228,1)
  }
  for(const s of [-1,1]){
   const x=258+a*54,z=350+s*47;
   cyl(x,25,z,.48,26,dark,0);part(x,38,z,8.4,4.2,.6,steel);
   for(let j=0;j<5;j++)for(let k=0;k<3;k++)part(x-3.3+j*1.64,36.7+k*1.32,z,1.39,1.12,.73,0xfcf7d6,1)
  }
  building(258,350+a*59,1,24,14,'shop',a>0?'LOCKERS':'BLEACHERS');
 }
 // Grain silos and barns.
 building(-140,-475,2,17,16,'house','ELM FARM');
 building(-65,-416,1,28,19,'shed','HAY',0xac4935);
 for(let k=0;k<4;k++){
  const x=-90+k*12,z=-483;
  block(x,46,z,9,14,9,0xb9b9ae,'wall',Infinity,0,tubeGeo);
  part(x,53,z,9.1,5,9.1,steel,0,domeGeo);
  for(let j=0;j<6;j++)cyl(x,39+j*2.5,z,9.08,.08,steel)
 }
 // Riverside, road bridges and marina.
 for(let k=-1;k<=1;k++)building(-70+k*30,263,1,17,14,'shop',pick(['BISTRO','COVE','MERCANTILE']));
 for(let k=0;k<4;k++)block(-110+k*17,3.8,river(-110+k*17)+28,4,.65,37,0x83634d,'floor');
 for(const x of [-501,-222,0,266,479]){
  const z=river(x);
  block(x,6.45,z,12,.86,68,0x525a5d,'floor');
  for(const s of [-1,1]){
   block(x+5.75*s,7.32,z,.25,.9,67,0xc6c7c6,'wall');
   for(let j=-1;j<=1;j++)block(x+4*s,3,z+j*20,1.22,6,1.64,0x7a8183);
   part(x+5.75*s,7.79,z,.27,.11,67,yellow,1);
  }
  for(let i=-4;i<=4;i++)part(x,6.89,z+i*7,.29,.012,3,white,1);
 }
 // Quarry tiers, crusher, machinery.
 for(let i=0;i<5;i++){
  for(let j of [-1,1])block(514+j*(37+i*5),10+i,415,5.02,2+i*2,73+i*9,0xb19c85);
  block(514,10+i,453+i*5,74+i*10,2+i*2,5.1,0xa6937e);
 }
 building(490,427,2,15,15,'frame','CRUSHER');
 for(let j=0;j<3;j++){
  const x=525+j*8,z=396;
  block(x,10.16,z,4.38,2.32,7.6,yellow);
  block(x,12.24,z+2.3,3.96,1.84,2.63,0x466172);
  part(x,13.27,z+2.3,4.29,.24,2.66,yellow);
  for(let a of [-1,1])for(let s of [-1,1])part(x+a*2.24,10.28,z+s*2.23,2.72,.8,2.72,dark,1,tubeGeo,wallMat,null,0,0,PI/2);
 }
 // Astronomy campus and tracking domes.
 building(462,-414,2,25,16,'office','SKY LAB',0x2f526c);
 for(const s of [-1,1]){
  const x=460+s*26,z=-464;
  block(x,118,z,27,12,27,white,'wall',Infinity,0,tubeGeo);
  part(x,124,z,27.3,27,27.3,white,0,domeGeo);
  part(x,130,z,2.19,12,23,steel);
  cyl(x,123.77,z,27.57,.7,steel,0);cyl(x,117,z,27.17,1,steel,0)
 }
 for(let j=0;j<6;j++)cyl(498,115.5+j*7,-416,1.45-j*.13,7,j%2?white:orange,0);
 function roadDist(x,z){
  let best=Infinity;
  for(const line of roads)for(let i=1;i<line.length;i++){
   const [u,v]=line[i-1],dx=line[i][0]-u,dz=line[i][1]-v,s=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz));
   best=min(best,(x-u-s*dx)**2+(z-v-s*dz)**2)
  }
  return Math.sqrt(best)
 }
 // Keep every outdoor item clear of structures. Paired canisters make chain reactions possible.
 function free(x,z,d=2.3){
  return !water(x,z)&&!query(x,z,d).some(b=>b.y2>height(x,z)+.25)&&!spawns.some(s=>Math.abs(s.x-x)<d&&Math.abs(s.z-z)<d);
 }
 for(const p of pois){
  for(const [type,x,z] of [['shop',-6,5],['atv',5,-6],['crate',8,-6],['barrel',-9,-7],['barrel',-11,-7],['barrel',-13,-7],['crate',-4,-11],['crate',8,14]]){
   let u=p.x+x,v=p.z+z,rad=type==='barrel'?1.08:1.6;
   for(let i=0;i<30;i++){
    if(free(u,v,rad)){spawn(type,u,v);break}
    u=p.x+x+Math.round((r()-.5)*30);v=p.z+z+Math.round((r()-.5)*30)
   }
  }
 }
 for(let i=0;i<54;i++){
  const x=r()*1240-620,z=r()*1240-620;
  if(pois.some(p=>hypot(x-p.x,z-p.z)<p.rad+16)||roadDist(x,z)<12||abs(z-river(x))<24||!free(x,z,5))continue;
  if(abs(height(x+3,z)-height(x-3,z))<1.7)container(x,height(x,z)-.35,z);
  else pallet(x,height(x,z)-.12,z);
  spawn(i%4?'crate':'atv',x,z+3.4);
  if(i%2===0)spawn('barrel',x+2,z+3.4)
 }
 // Atlas of cut-out conifers. Layered boughs keep a naturally broken silhouette
 // at flight altitude; the near trunk is a separate collidable solid.
 const pine=canvas(512,768);
 function branch(x,y,X,Y,w,c){
  pine.beginPath();pine.moveTo(x,y);pine.lineTo(X,Y);pine.strokeStyle=c;pine.lineWidth=w;pine.stroke();
 }
 pine.fillStyle='#6c4432';pine.fillRect(250,160,12,602);
 for(let i=0;i<210;i++){
  const u=r(),s=r()>.5?1:-1,L=(.55+r()*.45)*(23+218*(1-u)**.84)*s,y=574-u*563;
  const shade=pick(['#446337','#4b6940','#283f32','#34593a','#2d4832','#4a6e38']);
  const rise=abs(L)*(.12+r()*.38);
  branch(256,y,256+L,y+rise,4,shade);
  for(let j=0;j<60;j++){
   const f=r(),bx=256+L*f,by=y+rise*f;
   branch(bx,by,bx+L*.24*r(),by+(.45-r())*(22+.25*abs(L)),2+r()*4,j%4?shade:'#658340')
  }
 }
 const pineMap=texture(pine),pineMat=new T.MeshBasicMaterial({map:pineMap,side:T.DoubleSide,alphaTest:.42});
 const pineGeo=new T.PlaneGeometry();
 function tree(x,z,H){
  const y=height(x,z);
  const trunk=collide(x,y+H*.22,z,.48,H*.44,.48,'tree',70);
  part(x,y+H*.23,z,.39,H*.52,.39,0x593e2d,1,tubeGeo,wallMat,trunk);
  const rot=r()*PI,c=pick([0xfbffe5,0xd7ffe5,0xd3dcc8,0xbedace,0xffefbc]);
  for(let s=0;s<2;s++)part(x,y+H*.47,z,H*.68,H,1,c,0,pineGeo,pineMat,trunk,rot+s*PI/2);
  shade(x+H*.13,z-H*.11,H*.99,H*.72,.57);
 }
 for(let i=0;i<4900;i++){
  const x=r()*1530-765,z=r()*1530-765;
  if((sin(x*.019)*cos(z*.022)+r()*.7<.55&&hypot(x+495,z+100)>178&&abs(z-river(x))>43)||
   abs(z-river(x))<18||roadDist(x,z)<8.4||pois.some(p=>hypot(p.x-x,p.z-z)<p.rad*.96)||!free(x,z,1.55))continue;
  if(r()<.15){
   const R=1.15+r()*4.3;
   const y=height(x,z);
   part(x,y,z,R*1.63,R*1.16,R*1.35,pick([0x9a897a,0x8b897f,0x625953]),0,rockGeo,wallMat,null,r()*PI);
   collide(x,y,z,R,R*.88,R*.88);shade(x,z,R*1.83,R*1.7,.68)
  }else tree(x,z,6+r()*12);
 }
 for(let k=0;k<40;k++){
  const a=2*PI*k/40,x=-501+61*cos(a),z=-80+58*sin(a);
  if(free(x,z)&&roadDist(x,z)>5)tree(x,z,8+r()*12)
 }
 for(const p of pois)for(let i=0;i<40;i++){
  const x=p.x+(r()-.5)*p.rad*1.62,z=p.z+(r()-.5)*p.rad*1.62;
  if([2,5,6,9,10,11,13].includes(pois.indexOf(p))||!free(x,z,3.4)||roadDist(x,z)<7)continue;
  tree(x,z,4.5+r()*6)
 }
 // Grass edge patches. Distant meadow detail is baked into the map.
 for(let i=0;i<15000;i++){
  const x=r()*1550-775,z=r()*1550-775;
  if(water(x,z)||roadDist(x,z)<6.2||pois.some(p=>hypot(p.x-x,p.z-z)<p.rad*.83))continue;
  const c=pick(['#776e412b','#594c2529','#50623838','#b4ad583d']);
  patch(x,z,1+r()*7,.32+r()*1.32,c)
 }
 map.needsUpdate=true;
 const sg=new T.BufferGeometry();
 sg.setAttribute('position',new T.Float32BufferAttribute(sv,3));sg.setAttribute('uv',new T.Float32BufferAttribute(su,2));
 const signage=new T.Mesh(sg,new T.MeshBasicMaterial({map:texture(signs),side:T.DoubleSide}));scene.add(signage);
 // Spatially partitioned batches. Static and breakable pieces share draw calls.
 const color=new T.Color();
 for(const g of tiles.values()){
  const mesh=g.mesh=new T.InstancedMesh(g.shape,g.material,g.cols.length);
  mesh.instanceMatrix.array.set(g.mats);
  for(let i=0;i<g.cols.length;i++)mesh.setColorAt(i,color.setHex(g.cols[i]));
  g.mats=null;g.cols=null;
  mesh.receiveShadow=g.material!==pineMat&&g.material!==glassMat;
  mesh.computeBoundingSphere();scene.add(mesh)
 }
 const draw=[...tiles.values()];
 let regions=0;
 function update(x,y,z,time,quality=1,view=1,trees=1){
  regions=0;
  const altitude=y-height(x,z);terrainLod(x,z,altitude,quality);
  const limits=[(altitude>52?960:520)+quality*110,107+quality*46,44+quality*14];
  for(const g of draw){
   const d=(x-g.cx)**2+(z-g.cz)**2+(g.lod?altitude*altitude:0),lim=limits[g.lod]*view*(g.material===pineMat?trees:1)+g.cell*.68;
   g.mesh.visible=d<lim*lim;if(g.mesh.visible)regions++;
   g.mesh.castShadow=g.mesh.visible&&g.material!==glassMat&&g.lod<2&&d<(90+g.cell*.6)**2;
  }
  wm.color.setHSL(.535,.4,.31+.014*sin(time*.72));
 }
 update(0,65,0,0);
 return {get regions(){return regions},pois,spawns,buildings,ladders,zips,roads,river,height,surface,water,query,unstick,add,move,remove,reset,update};
}
