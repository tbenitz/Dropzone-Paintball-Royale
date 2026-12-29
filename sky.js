import * as T from 'three';
const noise=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=.5*noise(p);p=mat2(1.7,1.3,-1.3,1.7)*p;v+=.27*noise(p);v+=.14*noise(p*2.1);v+=.08*noise(p*4.3);return v;}
`;
const vertexShader=`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`;
export function buildSky(G){
 const S=G.scene,renderer=G.renderer,opts=G.options;
 const uni={t:{value:0},horizon:{value:new T.Color()},topSky:{value:new T.Color()},sunDir:{value:new T.Vector3()},sunColor:{value:new T.Color()},cloud:{value:0},night:{value:0},detail:{value:1},center:{value:new T.Vector3()}};
 function shader(geo,frag,options={}){
  const m=new T.Mesh(geo,new T.ShaderMaterial({uniforms:uni,vertexShader,fragmentShader:`
   varying vec3 wp;uniform vec3 horizon,topSky,sunDir,sunColor,center;uniform float t,cloud,night,detail;
   ${noise}
   void main(){${frag}
   #include <colorspace_fragment>
   }`,side:T.DoubleSide,depthWrite:false,...options}));S.add(m);return m;
 }
 const sky=shader(new T.SphereGeometry(1820,32,18),`
  vec3 d=normalize(wp-cameraPosition);
  float y=max(0.,d.y);
  vec3 col=mix(horizon,topSky,1.-exp(-y*3.4));
  float s=max(0.,dot(d,sunDir));
  col+=sunColor*(.36*pow(s,8.)+.9*pow(s,140.)+4.*smoothstep(.99935,.99972,s))*(1.-.8*cloud);
  vec2 uv=d.xz/(.08+y)*2.8+t*.012;
  float h=fbm(uv)+.09*noise(uv*12.);
  float cl=smoothstep(.48-.31*cloud,.7-.33*cloud,h)*smoothstep(.015,.2,y);
  col=mix(col,mix(vec3(1.,.976,.92),vec3(.44,.54,.62),smoothstep(.53,.9,h))*(1.-.65*cloud)*(1.-.95*night),cl*.94);
  if(night>.5)col+=vec3(step(.9985,hash(floor(uv*68.)))*.68);
  gl_FragColor=vec4(col,1.);`,{side:T.BackSide});
 sky.renderOrder=-1000;sky.frustumCulled=false;
 const wall=shader(new T.CylinderGeometry(1,1,680,180,1,true),`
  vec2 u=vec2((wp.x+.77*wp.z)*.017,wp.y*.014);
  float n=fbm(u+vec2(t*.14,-t*.16))+.28*(detail>.55?fbm(wp.zy*.074+vec2(t*.2,-t*.52)):noise(wp.zy*.054+t*.24));
  float a=1.-smoothstep(90.,420.,wp.y-n*90.);
  vec3 col=mix(vec3(.26,.005,.026),vec3(1.,.105,.068),n)+vec3(.36,.015,.01)*exp(-abs(wp.y-center.y)*.019);
  gl_FragColor=vec4(col,a*(.39+n*.53));`,{transparent:true,forceSinglePass:true});
 wall.renderOrder=3;
 const beam=shader(new T.CylinderGeometry(.25,.55,440,10,1,true),`
   float h=(wp.y-center.y)/440.;
   gl_FragColor=vec4(1.,.165,.006,(.26+.65*smoothstep(7.,60.,distance(cameraPosition,wp)))*(1.-h));`,{transparent:true,forceSinglePass:true,blending:T.AdditiveBlending});
 const torch=new T.PointLight(0xff5a09,130,22);S.add(torch);
 const cvs=document.createElement('canvas');cvs.width=cvs.height=128;
 const ctx=cvs.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,'white');grad.addColorStop(.28,'#ffffffc0');grad.addColorStop(.7,'#ffffff45');grad.addColorStop(1,'#fff0');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const spriteMap=new T.CanvasTexture(cvs);
 const fire=new T.Sprite(new T.SpriteMaterial({map:spriteMap,color:0xffa42b,fog:false,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));S.add(fire);
 const cloudPuffs=[];
 for(let i=0;i<44;i++){
  const p=new T.Sprite(new T.SpriteMaterial({map:spriteMap,color:i%4===0?0xffb216:i%2?0xff4d00:0xff7300,fog:false,transparent:true,depthWrite:false,toneMapped:false}));S.add(p);cloudPuffs.push(p)
 }
 const particles=new T.BufferGeometry(),positions=new Float32Array(360*3);
 particles.setAttribute('position',new T.BufferAttribute(positions,3));
 const sparks=new T.Points(particles,new T.PointsMaterial({color:0xffbf3a,size:.16,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));sparks.frustumCulled=false;S.add(sparks);
 const rainGeo=new T.BufferGeometry(),verts=[];
 for(let i=0;i<1600;i++){const x=Math.random()*36-18,z=Math.random()*36-18,y=Math.random()*27-9;verts.push(x,y,z,x+.055,y-.59,z)}
 rainGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xeaf7ff,transparent:true,opacity:.33,depthWrite:false}));S.add(rain);
 const hemi=new T.HemisphereLight(0xd7eeff,0xe1c2a3,1.85),sun=new T.DirectionalLight(0xfff1d4,2.25);
 S.add(hemi,sun,sun.target);Object.assign(sun.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:268});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.normalBias=.028;sun.shadow.bias=-.00021;renderer.shadowMap.type=T.PCFShadowMap;
 S.fog=new T.FogExp2(0xbcd5ec,.0017);
 // Static sky panorama for visor, paint and metal reflections.
 const panorama=document.createElement('canvas');panorama.width=512;panorama.height=256;const ctx2=panorama.getContext('2d'),c=ctx2.createLinearGradient(0,0,0,256);
 for(let [a,b] of [[0,'#3877bb'],[.42,'#f6faff'],[.51,'#bad4e3'],[.53,'#756958'],[1,'#25303a']])c.addColorStop(a,b);
 ctx2.fillStyle=c;ctx2.fillRect(0,0,512,256);ctx2.fillStyle='white';ctx2.fillRect(223,62,60,33);
 const env=new T.CanvasTexture(panorama);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;S.environment=opts.quality>=2?env:null;S.environmentIntensity=.47;
 let previous='';
 return ()=>{
  const p=G.camera.position,z=G.zone,t=G.time,w=G.weather,n=w==='night',o=w==='overcast',wet=w==='rain'||w==='drizzle',gold=w==='gold'||w==='sunset',cloud=wet?.85:o?.71:w==='fog'?.57:0;
  const shadows=opts.quality>=2&&G.player.phase==='ground'&&opts.shadows;
  if(previous!==w+shadows+opts.quality+opts.reflections){
   previous=w+shadows+opts.quality+opts.reflections;
   uni.horizon.value.set(n?0x344c76:w==='sunset'?0xff8262:w==='morning'?0xffefd1:gold?0xffc696:cloud?0xacc2ce:0xd2e7ef);
   uni.topSky.value.set(n?0x06152d:gold?0x577bab:cloud?0x4e708b:0x246eae);
   uni.cloud.value=cloud;uni.night.value=+n;
   uni.sunDir.value.set(w==='morning'?73:-60,w==='noon'?155:w==='sunset'?8:gold?18:52,40).normalize();
   uni.sunColor.value.set(n?0x6584d8:gold?0xffb05e:0xfff1d4);
   hemi.color.set(n?0x7e9df0:0xd7eeff);hemi.intensity=n?.94:cloud?1.68:1.85;
   sun.color.copy(uni.sunColor.value);sun.intensity=n?.55:cloud?.73:gold?2.45:2.25;
   renderer.shadowMap.enabled=sun.castShadow=shadows;
   if(shadows){sun.shadow.mapSize.setScalar(opts.quality===3?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
   S.environment=opts.quality>=2&&opts.reflections?env:null;S.environmentIntensity=n?.17:.47;
   rain.visible=wet;rain.geometry.setDrawRange(0,w==='drizzle'?1000:3200)
  }
  S.fog.color.copy(uni.horizon.value);
  let exposure=G.player.haze||0;
  if(G.event?.type==='storm'&&Math.hypot(p.x-G.event.x,p.z-G.event.z)<74)exposure=Math.max(.7,exposure);
  S.fog.color.lerp(new T.Color(0xb72835),exposure*.87);
  S.fog.density=(w==='fog'?.010:wet?.0045:n?.003:p.y>140?.00114:[.00285,.0022,.0018,.0014][opts.quality])+exposure*.025;
  sun.target.position.copy(p);sun.position.copy(uni.sunDir.value).multiplyScalar(116).add(p);sky.position.copy(p);
  uni.t.value=t;uni.detail.value=opts.mist;uni.center.value.set(z.x,z.y,z.z);wall.position.set(z.x,258,z.z);wall.scale.set(z.r,1,z.r);
  rain.position.set(p.x,p.y+4-(t*18)%6,p.z);
  beam.position.set(z.x,z.y+220,z.z);torch.position.set(z.x,z.y+2,z.z);
  fire.position.copy(torch.position);fire.scale.setScalar(6+.75*Math.sin(24*t));sparks.position.copy(torch.position);
  cloudPuffs.forEach((p,i)=>{
   const count=Math.round([16,26,38,44][opts.quality]*opts.mist);p.visible=i<count;if(!p.visible)return;const f=(i/count+t*.058)%1,h=155*f,spread=2+f*20;
   p.position.set(z.x+f*f*24+Math.sin(i*45+t)*spread*.32,z.y+1+h,z.z+spread*.25*Math.cos(i*15+t*1.3));
   p.scale.setScalar(spread*2.55);p.material.opacity=(1-f*f)*.84*Math.min(1,p.position.distanceTo(G.camera.position)/10);
  });
  for(let i=0;i<360;i++){
   let h=(i*.171+t*(4+i%6))%25;
   positions[i*3]=(1+h*.11)*Math.sin(i+t);positions[i*3+1]=h-1;positions[i*3+2]=(1+h*.11)*Math.cos(i*45+t);
  }
  particles.attributes.position.needsUpdate=true;
 };
}
