/*
  Developer-only visual checks and capture.
  Install playwright-core in the development workspace and run
      CHROME=/path/to/chrome node capture.cjs
  The script serves the game on a temporary loopback port and writes JPEGs
  into screens/. Pass shot numbers (for example 4 5 7) to render a subset.
  Set CAPTURE_DIR for an alternate destination, or DROPZONE_URL to use an
  already running local server. No dependencies are needed by players.
*/
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const out=process.env.CAPTURE_DIR||path.resolve(__dirname,'screens');
const names=['','aircraft','skydive','parachute','rooftop','combat','interior','loot','haze','flare','airstrike','chain','final','victory'];
const args=process.argv.slice(2);
const base=args[0]?.startsWith('http')?args.shift():process.env.DROPZONE_URL;
const picks=args.length?args.map(Number):names.map((_,i)=>i).slice(1);
const viewport={width:1200,height:675};
const executablePath=process.env.CHROME||[
 path.resolve(__dirname,'../local-tests/chromium'),path.resolve('local-tests/chromium'),
 '/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(p=>fs.existsSync(p));

async function launchServer(){
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp'};
 const server=http.createServer((req,res)=>{
  const name=req.url.split('?')[0].replace(/^\//,'')||'index.html';
  if(!/^(?:index\.html|dropzone\.js|style\.css|assets\/[A-Za-z0-9_-]+\.(?:woff2|webp))$/.test(name)){
    res.writeHead(404);res.end();return
  }
  fs.readFile(path.resolve(__dirname,name),(err,data)=>{
    if(err){res.writeHead(404);res.end();return}
    res.writeHead(200,{'Content-Type':types[path.extname(name)]});res.end(data)
  });
 });
 await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)});
 return server;
}
async function stage(i){
 let seed=2782+i*701;
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const G=window.dz,P=G.player,W=G.world,C=G.combat,A=G.actors;
 const dt=1/60;
 const run=n=>{while(n-->0&&!G.ended)G.step(dt)};
 const look=(a,x,y,z)=>{a.yaw=Math.atan2(a.x-x,a.z-z);a.pitch=Math.atan2(y-a.y-a.eye,Math.hypot(a.x-x,a.z-z))};
 const pose=(a,x,y,z,phase='ground')=>Object.assign(a,{x,y,z,phase,protect:0,grounded:phase==='ground',vx:0,vy:0,vz:0,yaw:0,pitch:0,think:1e6,brainX:0,brainZ:0,wantsFire:false});
 let effectDt=dt;
 const setZone=(fraction,x,z)=>{
   const f=fraction;G.time=G.duration*f;
   G.end.x=(x-Math.sin(f*10)*82*Math.sin(Math.PI*f))/f;
   G.end.z=(z-Math.sin(f*8)*98*Math.sin(Math.PI*f))/f;
 };
 // Reset the real match before every shot. Close the results overlay if present.
 if(G.view) {G.view='';G.showPlay()}
 G.start(false);
 G.weather='noon';G.nextEvent=1e6;
 Object.assign(G.flight,{yaw:0,ux:0,uz:1});
 Object.assign(P,{yaw:0,pitch:-.18});
 const north=W.buildings.find(b=>b.x===-18&&b.z===-18),roof=north.roof;
 const stepState=()=>{
  for(let j=1;j<A.length;j++){
   const u=j*2.39996,x=315*Math.cos(u),z=315*Math.sin(u);
   pose(A[j],x,W.surface(x,z),z);
  }
  G.time=31;
 };
 if(i===1){
   run(947);P.pitch=-.247;
 }else if(i===2){
   run(948);G.action('jump');P.pitch=-.939;run(138);
   for(const [j,dx,dz,dy] of [[1,-18,-15,-23],[2,13,-34,-41],[3,-9,-31,-28],[4,25,-25,-20],[5,35,-52,-65]]){
     const a=pose(A[j],P.x+dx,P.y+dy,P.z+dz,'dive');a.pitch=-.69;a.yaw=dx*.032;
   }
 }else if(i===3){
   stepState();setZone(.034,11.4,-1.9);
   pose(P,2,81,42,'dive');P.vy=-41;P.pitch=-.714;G.action('jump');
   for(const [j,x,y,z] of [[1,-9,55,23],[2,23,51,3],[3,-37,43,-13],[4,12,55,21],[5,38,46,-5]]){
    const a=pose(A[j],x,y,z,'chute');a.goal={x,z:z-12};a.openTime=G.time-1;a.vy=-5.7;
   }
   run(45);
   // The actual canopy rig animates from closed on its first visible frame.
   G.render(dt);run(22);P.pitch=-.785;
   if(P.phase!=='chute')throw Error('chute capture failed');
 }else if(i===4){
   stepState();setZone(.034,4.2,-7);G.weather='gold';
   pose(P,-21.63,roof+1.1,-21.3,'chute');P.vy=-5.6;P.yaw=-2.341;P.pitch=-.13;
   run(26);look(P,5,26,-1);
   if(P.phase!=='ground'||Math.abs(P.y-roof)>.4)throw Error('rooftop capture failed '+JSON.stringify([P.phase,P.y,roof]));
 }else if(i===5||i===7||i===12||i===13){
   stepState();
   const final=i>=12;
   if(final){
     for(let j=2;j<A.length;j++)G.kill(A[j],null,'haze');
     setZone(.967,2.2,1);
   }else setZone(.034,5,-1.5);
   const pz=final?8.4:13.1,ax=final?-1.2:1.12;
   pose(P,ax,13,pz);
   const b=pose(A[1],ax,13,pz-(final?7.4:5.73));b.cash=1150;
   b.yaw=Math.PI;b.color=0xff3f78;
   if(!final){
     const c=pose(A[2],-3.8,13,1.13);c.color=0xfcbd35;look(c,P.x-.82,P.y+1.5,P.z);
     const d=pose(A[3],-6.18,13.14,8.67);d.color=0x1bdcee;look(d,P.x-.4,P.y+1.44,P.z);
   }
   look(b,P.x+.59,P.y+1.37,P.z);
   look(P,b.x,b.y+1.29,b.z);
   run(1);
   if(i===5||i===12){
     G.keys.fire=true;b.wantsFire=true;
     if(!final)A[2].wantsFire=true;
     run(8);effectDt=.049;
   }else{
     G.keys.fire=true;run(1);
     for(let k=0;k<135&&b.phase==='ground';k++)run(1);
     G.keys.fire=false;
     if(P.kills!==1)throw Error('Expected one tag, got '+P.kills);
     if(i===7){for(let k=0;k<36;k++){run(1);if(k%4===0)C.render(4*dt)};look(P,b.x,b.y+.415,b.z);effectDt=.071}
     else if(!G.win)throw Error('Victory state failed');
   }
 }else if(i===6){
   stepState();
   const h=W.buildings.find(b=>b.theme==='house'&&b.w>=13)||north;
   pose(P,h.x-.29,h.y,h.z+h.d*.349);
   look(P,h.x+h.w*.291,h.y+1.091,h.z-h.d*.151);
   run(2);
 }else if(i===8){
   stepState();setZone(.776,85,1);
   pose(P,-20.52,roof,-19.605);look(P,-100,13,-55);G.weather='gold';
   run(7);
 }else if(i===9){
   stepState();G.weather='gold';setZone(.18,0,0);
   pose(P,-3.18,13,18.63);look(P,-2.75,16.8,0);run(2);
 }else if(i===10){
   stepState();setZone(.221,-58,41);
   const terminal=W.buildings.find(b=>b.x===-417&&b.z===469);
   pose(P,-410.7,terminal.roof,460.51);look(P,-413,19.3,425);run(3);
   P.support='Paint airstrike';
   if(!C.support(P,{x:-415,z:426}))throw Error('support failed');
   for(let k=0;k<206;k++){run(1);if(k>153&&k%5===0)C.render(5*dt)}
   effectDt=.061;
 }else if(i===11){
   stepState();setZone(.347,-27,24);pose(P,2,13,8);look(P,11.9,14.083,5.85);run(2);
   const b=C.barrels.find(b=>b.x===10.75);
   if(!b)throw Error('Missing downtown drum');
   C.strike(b.box,100,P);
   for(let k=0;k<22;k++){run(1);if(k%3===0)C.render(3*dt)}
   effectDt=.032;
   if(C.fires.length<2)throw Error('Chain did not ignite adjacent drums');
 }
 G.render(effectDt);
 return {phase:P.phase,t:G.time.toFixed(2),pos:[P.x,P.y,P.z].map(v=>v.toFixed(1)),tags:P.kills,items:C.items.length,fire:C.fires.length,win:G.win,view:G.view,zone:[G.zone.x,G.zone.z,G.zone.r].map(v=>v.toFixed(1)),canvas:document.querySelector('#world').width};
}
async function capture(){
 if(picks.some(i=>!Number.isInteger(i)||i<1||i>13))throw Error('Expected shot numbers 1 through 13.');
 fs.mkdirSync(out,{recursive:true});
 const errors=[];
 const server=base?null:await launchServer();
 let browser;
 try{
  const url=new URL(base||'http://127.0.0.1:'+server.address().port+'/');url.searchParams.set('qa','1');
  browser=await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
  const page=await browser.newPage({viewport});
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());errors.push(m.text())}});
  page.on('requestfailed',r=>errors.push('Could not load '+r.url()));
  page.on('pageerror',e=>{console.error(e);errors.push(String(e))});
  await page.addInitScript(()=>{let seed=90813;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)});
  await page.goto(url.href,{waitUntil:'load',timeout:120000});
  await page.click('#deploy',{timeout:30000});
  await page.waitForFunction(()=>window.dz?.ready||document.querySelector('#status')?.textContent.includes('Could not start'),null,{timeout:120000});
  await page.evaluate(async()=>{
    await document.fonts.ready;
    const G=window.dz;
    if(!G?.ready)throw Error('Game initialization failed');
    Object.assign(G.options,{quality:2,shadows:true,dynamic:false,res:1});G.resize()
  });
  for(const i of picks){
   const filename=String(i).padStart(2,'0')+'-'+names[i]+'.jpg';
   try{
    const result=await page.evaluate(stage,i);
    await page.evaluate(async()=>{await document.fonts.ready});
    await page.screenshot({type:'jpeg',quality:88,path:path.join(out,filename),timeout:120000});
    console.log(filename,JSON.stringify(result));
   }catch(err){console.error(filename,err);errors.push(String(err))}
  }
 }finally{await browser?.close();server?.close()}
 if(errors.length)throw Error(errors.join('\n'));
}
if(require.main===module)capture().catch(err=>{console.error(err);process.exitCode=1});
