const url=new URL(process.argv[2]||'http://localhost:8080/');url.searchParams.set('qa','1');
const {chromium}=require('playwright-core');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try{
 const p=await b.newPage({viewport:{width:840,height:540}});p.setDefaultTimeout(100000);p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',e=>console.log(e.text().slice(0,400)));
 await p.goto(url.href);await p.selectOption('[data-opt=mode]','training');await p.click('#quick');await p.waitForFunction(()=>window.dz?.ready);
 await p.evaluate(()=>{
  const G=window.dz,P=G.player,W=G.world,K=G.keys,C=G.combat;
  const run=n=>{while(n--)G.step(1/60)};
  const place=(x,y,z)=>Object.assign(P,{x,y,z,phase:'ground',stance:0,eye:1.62,grounded:true,ride:null,vx:0,vy:0,vz:0,zip:null,ladder:null,yaw:0,pitch:0});
  const ok=(c,msg)=>{if(!c)throw Error(msg);console.log('PASS '+msg)};
  place(0,13,25);K.forward=true;run(50);ok(P.z<22,'forward movement');G.action('jump');run(12);ok(P.y>13.6,'jump');run(55);K.sprint=true;run(30);G.action('crouch');run(6);ok(P.stance===1&&P.slide>G.time,'slide');G.clearKeys();run(80);G.action('prone');run(25);ok(P.eye<.6,'prone');G.action('prone');run(20);
  let vTypes=new Set();for(const v of G.vehicles){
   if(vTypes.has(v.name))continue;
   place(v.x,v.y,v.z);G.action('use');if(P.ride!==v)continue;
   K.forward=true;const z=P.z,x=P.x;run(35);K.forward=false;const travel=Math.hypot(P.x-x,P.z-z);
   if(travel>1)vTypes.add(v.name);
   G.action('camera');G.action('use');if(P.ride)throw Error('exit');
  }ok(vTypes.size===7,'all seven vehicles drive');console.log('Vehicles tested',JSON.stringify([...vTypes]));
  const ladder=W.ladders[0];place(ladder.x,ladder.bottom,ladder.z);G.action('use');run(Math.ceil((ladder.top-ladder.bottom)*15)+45);
  console.log('ladder result',P.y,ladder.top,G.context()?.[0]);ok(P.y>ladder.top-1,'ladder dismount');
  const l=W.zips[0];place(l.a.x,l.a.y-2.8,l.a.z);G.action('use');run(Math.ceil(Math.hypot(l.a.x-l.b.x,l.a.z-l.b.z)*3)+70);ok(Math.hypot(P.x-l.b.x,P.z-l.b.z)<.6,'zipline traversal');
  const shop=C.shops[0];place(shop.x,shop.y,shop.z+1.75);G.action('use');ok(G.view==='shop','shop UI');
 });
 await p.click('[data-buy="7"]');await p.keyboard.press('e');await p.keyboard.press('5');
 await p.evaluate(()=>{
 const G=window.dz;if(G.player.uav<=G.time)throw Error('UAV purchase and use');console.log('PASS e + click + 5 UAV activation');G.options.mode='solo';G.start(false);G.action('jump');G.kill(G.player,G.actors[1]);G.step(1/60);if(G.view!=='results')throw Error('Results');});
 await p.keyboard.press('r');await p.waitForFunction(()=>window.dz?.player.phase==='plane'&&window.dz?.view===''&&window.dz?.time<.5);console.log('PASS R keyboard restart');
}finally{await b.close()}
})()
