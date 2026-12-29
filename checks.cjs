/*
  Developer-only browser regression checks.
  Serve this folder, install playwright-core, then run
  CHROME=/path/to/chrome node checks.cjs http://localhost:8080/
  Every run starts a new temporary browser profile. QA mode only disables
  automatic frame advancement. The tests step the game's actual simulation.
*/
const {chromium}=require('playwright-core');
const {existsSync}=require('node:fs');
const {resolve}=require('node:path');
const url=new URL(process.argv[2]||process.env.DROPZONE_URL||'http://localhost:8080/');
url.searchParams.set('qa','1');
const executablePath=process.env.CHROME||[
  resolve(__dirname,'../local-tests/chromium'),resolve('local-tests/chromium'),
  '/usr/bin/google-chrome','/usr/bin/chromium'
].find(p=>existsSync(p));

function scenarios(){
  const G=window.dz,P=G.player,W=G.world,C=G.combat,O=G.options,A=G.actors;
  const report={passed:[],metrics:{}};
  function check(condition,what){
    if(!condition)throw new Error('FAILED '+what+' at '+G.time.toFixed(3)+'s');
    report.passed.push(what);console.info('PASS '+what);
  }
  function run(n){
    for(let i=0;i<n&&!G.ended;i++)G.step(1/60);
  }
  function match(mode='solo',count=12){
    Object.assign(O,{count,mode,minutes:5,weather:'clear',magnet:3.6,difficulty:2});
    G.start(false);
  }
  function isolate(){
    match();
    // Leave teams alive but stationary between focused mechanics tests.
    for(const a of A)if(a!==P){a.phase='waiting';a.returnAt=Infinity}
    ground(P,0,9);
  }
  function ground(a,x,z){
    Object.assign(a,{x,z,y:W.height(x,z),phase:'ground',grounded:true,eye:1.62,yaw:0,pitch:0,aim:1,
      protect:0,think:Infinity,brainX:0,brainZ:0,vx:0,vy:0,vz:0,wantsFire:false});
  }
  function close(a,b,tol=.01){return Math.abs(a-b)<tol}
  function killTarget(bot){
    ground(bot,0,-3);
    for(let i=0;i<19&&bot.hp>0;i++){
      P.aim=1;C.fire(P);run(7);
    }
    run(12);
    check(bot.phase==='dead'&&bot.hp===0,'projectiles eliminate '+bot.name+' without a reserve life');
  }
  match();
  check(A.length===12&&P.phase==='plane','deployment aircraft');
  const first=G.zone.r,tx=P.x,tz=P.z;
  run(60);
  check(Math.hypot(P.x-tx,P.z-tz)>10&&G.zone.r<first,'flight path and continuously closing zone');
  G.action('jump');
  check(P.phase==='dive','manual aircraft exit');
  G.action('jump');
  check(P.phase==='chute'&&C.info(P).slot===2&&C.fire(P),'early canopy and airborne sidearm');
  G.action('cut');
  check(P.phase==='dive','cutting canopy resumes freefall');
  let chute=false,land=false;
  for(let i=0;i<1800;i++){
    run(1);
    if(P.phase==='chute')chute=true;
    if(P.phase==='ground'){land=true;break}
  }
  check(chute&&land&&P.hp===100,'automatic opening and safe landing');
  isolate();
  const roof=W.buildings.find(b=>b.h>8&&close(W.surface(b.x,b.z),b.roof,.06));
  check(!!roof,'walkable roof');
  Object.assign(P,{x:roof.x,z:roof.z,y:roof.roof+3.5,phase:'dive',vy:-8,pitch:-.93});
  G.keys.back=true;run(122);G.keys.back=false;
  check(P.phase==='ground'&&close(P.y,roof.roof,.16),'rooftop-aware automatic canopy');
  isolate();
  const plate={x1:-1,x2:1,y1:12.95,y2:16,z1:5.025,z2:5.035,kind:'glass',hp:1};
  W.add(plate);
  check(C.fire(P)&&C.bullets.length===1&&!plate.dead,'marker creates a traveling projectile');
  run(4);
  check(plate.dead&&!W.query(0,5,.2).includes(plate),'swept hit breaks thin glass and removes collision');
  const before=C.info(P);
  check(C.reload(P),'reload starts');run(110);
  check(C.info(P).ammo===before.max&&C.info(P).reserve===before.reserve-1,'reload conserves paint');
  killTarget(A[1]);
  check(P.life===1&&C.items.some(item=>item.key==='gun'),'elimination awards a redeployment and drops markers');
  killTarget(A[2]);
  check(P.life===2,'second elimination tracked for this life');
  G.kill(P,A[3],'test');
  check(P.phase==='waiting'&&P.life===0,'redeployment consumes the single earned reserve');
  run(160);
  const g=C.info(P);
  check(P.redeploys===1&&P.phase==='dive'&&P.life===0&&g.weapon<4&&g.reserve===2*g.max,'new life has an SMG and two spare magazines');
  Object.assign(P,{x:0,z:9,y:W.surface(0,9)+.04,vx:0,vz:0,vy:-3});
  run(4);
  check(P.phase==='ground'&&P.protect>G.time&&!C.damage(P,A[3],24,'test'),'landing grace blocks incoming paint');
  C.fire(P);
  check(P.protect<=G.time,'attacking cancels grace');
  G.kill(P,A[3],'test');
  check(P.phase==='dead'&&P.redeploys===1,'zero eliminations on current life ends participation');
  isolate();
  ground(P,0,0);P.support='Portable cover';
  check(C.support(P)&&C.props[0]?.kind==='cover','deploy portable cover');
  const barrier=C.props[0].box;
  check(!C.visible({x:0,y:14,z:0},{x:0,y:14,z:-5}),'portable cover blocks sightlines');
  C.strike(barrier,340,P);
  check(C.visible({x:0,y:14,z:0},{x:0,y:14,z:-5}),'destroying cover restores sightlines');
  ground(A[1],0,-7);P.support='Counter-UAV';C.support(P);run(2);
  const jammer=C.props.find(v=>v.kind==='jammer');
  check(jammer&&A[1].jam>G.time,'jammer suppresses opposing radar');
  C.strike(jammer.box,180,A[1]);run(36);
  check(A[1].jam<=G.time,'destroying jammer restores opposing radar');
  P.support='Recon drone';C.support(P);run(10);
  const drone=C.props.find(v=>v.kind==='drone');
  check(drone&&G.drone===drone&&P.scan>G.time,'recon drone starts scan and captures controls');
  const droneStart={x:drone.x,y:drone.y,z:drone.z};
  drone.pitch=Math.atan2(A[1].y+A[1].eye-drone.y,Math.hypot(drone.x-A[1].x,drone.z-A[1].z));
  G.action('ping');
  check(G.droneMark?.a===A[1]&&G.droneMark.until>G.time,'drone marks a visible rival');
  G.keys.forward=true;G.keys.jump=true;run(10);
  check(drone.z<droneStart.z-1&&drone.y>droneStart.y+.5&&close(P.z,0)&&close(P.y,13),'drone moves and climbs while operator holds position');
  G.action('camera');
  check(!G.drone&&!G.keys.forward&&!G.keys.jump&&P.scan>G.time,'camera returns to player without disabling drone');
  G.action('camera');check(G.drone===drone,'camera re-enters drone');
  C.strike(drone.box,100,A[1]);run(2);
  check(P.scan<=G.time&&!G.drone&&!C.props.includes(drone),'drone destruction ends scan and returns control');
  const parcel=C.dropCrate(0,4);run(670);
  check(!parcel.falling&&parcel.air&&parcel.tier>=4&&parcel.box,'premium supply drop touches down');
  P.armor=16;P.hp=13;C.plate(P);run(85);C.heal(P);
  check(P.armor===66&&P.hp===83&&P.plates===0&&P.meds===0,'plates and healing consume supplies');
  isolate();
  const red=G.zone;
  G.time=G.duration*.81;
  ground(P,-643,-643);P.mask=30;run(60);
  check(P.mask<30&&P.hp<100&&P.hp>100-red.dps*.62,'mask reduces haze damage and wears down');
  isolate();
  const wall={x1:.88,x2:.98,y1:12.82,y2:16,z1:7,z2:11,kind:'wall',hp:Infinity};
  W.add(wall);
  C.items.push({id:500,key:'cash',value:411,x:1.8,y:P.y+.2,z:9,delay:0,color:0x44ff55});
  run(40);
  check(P.cash<411&&C.items.length===1,'no magnetic pickup through walls');
  const beforeCash=P.cash;W.remove(wall);run(66);
  check(P.cash===beforeCash+411&&C.items.length===0,'free path allows magnetic collection');
  const c=C.crates.find(v=>v.x===5&&v.z===17);
  ground(P,c.x,c.z+1.64);const cash=P.cash;
  check(C.interact(P)==='crate'&&c.open,'interact opens nearby case');
  run(94);
  check(P.cash>cash&&P.guns.filter(Boolean).length>=2,'automatic equipment and currency collection');
  const station=C.shops[0];ground(P,station.x,station.z+1.86);P.cash=11000;
  check(C.interact(P)==='shop','station proximity');
  const tier=C.info(P).tier;
  if(tier<5)check(C.buy(P,3)&&C.info(P).tier===tier+1,'upgrade changes equipped marker');
  const prev=P.cash;
  check(C.buy(P,7)&&P.cash===prev-C.shop[7].price&&C.support(P)&&P.uav>G.time,'purchased UAV consumes correct price and activates');
  ground(A[4],0,-3);run(122);
  check(G.radar.length>0,'UAV radar sweep reveals an opponent');
  check(C.buy(P,10)&&C.support(P,{x:0,z:0})&&C.raids.length===1,'airstrike call-in');
  ground(P,0,40);run(148);
  check(C.bullets.some(b=>b.large&&!b.grenade),'airstrike releases visible paint capsules');
  run(123);
  check(A[4].hp<100||A[4].armor<100,'airstrike impacts target');
  isolate();
  const b=C.barrels.find(p=>p.x===10.75);
  const second=C.barrels.find(p=>p.x===12.7);
  ground(P,b.x-4,b.z);
  C.strike(b.box,130,P);run(4);
  check(b.dead&&!second.dead,'barrel reaction uses a delay');
  run(13);
  check(second.dead&&C.fires.length>0&&!W.query(b.x,b.z,.1).includes(b.box),'chain reaction ignites fires and removes collision');
  check(P.vx<0||P.x<b.x-4,'radial knockback');
  const n=G.scene.children.length;
  for(let i=0;i<10;i++){match();run(3)}
  check(G.scene.children.length===n&&C.items.length===0&&C.fires.length===0&&C.bullets.length===0,'ten restarts preserve scene size and clear dynamic objects');
  match('duos',24);check(A[1].team===P.team&&A[2].team!==P.team,'duos team assignment');
  match('squads',36);check(A[3].team===P.team&&A[4].team!==P.team,'squad team assignment');
  match('endless',100);G.action('jump');G.kill(P,null,'test');
  check(A.length===100&&P.phase==='waiting','100-player endless mode');
  match('training');check(P.phase==='dive'&&P.cash>10000,'training initialization');
  // No staged kills or positional edits during this match. Keep stepping after
  // the player is out so the other competitors can settle the last team.
  match('solo',36);
  const start=performance.now();
  let entered=false,maxKills=0,shift=0,looted=0,enemyKills=0;
  for(let i=0;i<60*343&&!G.ended;i++){
    G.step(1/60);
    if(i%120)continue;
    maxKills=Math.max(maxKills,...A.map(a=>a.kills));
    shift=Math.max(shift,Math.hypot(G.zone.x,G.zone.z));
    looted=C.crates.filter(c=>c.open).length;
    if(!entered)entered=A.some(a=>a.id&&a.phase==='ground'&&W.buildings.some(b=>a.y<b.roof-.6&&Math.abs(a.x-b.x)<b.w/2-.5&&Math.abs(a.z-b.z)<b.d/2-.5));
  }
  enemyKills=A.reduce((n,a)=>n+(a.id?a.kills:0),0);
  const survivors=A.filter(a=>a.phase!=='dead').map(a=>a.name);
  report.metrics={matchSeconds:Math.round(G.time),simulationMs:Math.round(performance.now()-start),
    survivors,reason:G.reason,enemyKills,maxKills,openedCases:looted,centerTravel:Math.round(shift),aiEnteredBuilding:entered,
    redeployments:A.reduce((n,a)=>n+a.redeploys,0)};
  check(shift>5,'safe-zone center shifts');
  check(looted>0&&enemyKills>1&&maxKills>0,'AI roams, opens supplies and eliminates opponents');
  check(G.ended&&G.time<=341&&!!G.reason,'full simulation resolves within time limit');
  check(A.every(a=>[a.x,a.y,a.z,a.hp,a.armor].every(Number.isFinite)),'finite actor state');
  return report;
}

async function main(){
  const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:1280,height:720}});
    const errors=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
    page.on('console',m=>{
      if(m.text().startsWith('PASS '))console.log(m.text());
      if(m.type()==='error'){errors.push(m.text());console.error(m.text())}
    });
    await page.addInitScript(()=>{
      let seed=104746;
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    });
    await page.goto(url.href,{waitUntil:'load',timeout:120000});
    await page.click('#quick',{timeout:120000});
    await page.waitForFunction(()=>window.dz?.ready||document.querySelector('#status')?.textContent?.includes('Could not start'),undefined,{timeout:120000});
    if(errors.length)throw new Error(errors.join('\n'));
    const report=await page.evaluate(scenarios);
    const progress=await page.evaluate(()=>new Promise((accept,reject)=>{
      const request=indexedDB.open('dropzone-alder-v1');
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const db=request.result;
        const tx=db.transaction('profile'),read=tx.objectStore('profile').get('current');
        read.onerror=()=>reject(read.error);
        read.onsuccess=()=>{
          const profile=read.result;db.close();
          if(!profile||!profile.stats.games||profile.stats.games!==window.dz.stats.games||profile.stats.xp!==window.dz.stats.xp){
            reject(new Error('IndexedDB career record was missing or stale'));return;
          }
          accept({xp:profile.stats.xp,games:profile.stats.games,minutes:profile.options.minutes});
        };
      };
    }));
    report.passed.push('IndexedDB profile written');
    await page.reload({waitUntil:'load',timeout:120000});
    await page.waitForFunction(p=>window.dz?.stats.games===p.games&&window.dz.stats.xp===p.xp&&window.dz.options.minutes===p.minutes,progress,{timeout:30000});
    report.passed.push('Progress and settings survive browser reload');
    if(errors.length)throw new Error(errors.join('\n'));
    console.log(report.passed.length+' checks passed',JSON.stringify(report.metrics,null,2));
  }finally{await browser.close()}
}
if(require.main===module)main().catch(err=>{console.error(err);process.exitCode=1});
module.exports={scenarios};
