// Web Audio sample bank synthesized on first user gesture, with perspective filtering,
// directional early reflections and a bounded number of simultaneous voices.
const TAU=Math.PI*2,limit=(x,a,b)=>Math.max(a,Math.min(b,x));
export function setupAudio(G){
  let ctx,output,dry,send,wind,engine,weather,breath,rumble,fire;
  let voices=0,lastBurn=0,lastRadar=0,lastUpdate=0,nextRoom=0,inside=false;
  const bank=new Map(),last={};
  function makeSound(name,length,score,loop=false){
    const count=Math.ceil(length*ctx.sampleRate),buffer=ctx.createBuffer(1,count,ctx.sampleRate),data=buffer.getChannelData(0);
    const hz=ctx.sampleRate;
    // Every component has its own attack and decay. Pitch sweeps model air valves and hard impacts.
    function layer(kind,delay,duration,level,start,end=start,attack=.001,decay=5){
      let phase=0,filtered=0,previous=0,n0=Math.floor(delay*hz),n=Math.min(Math.ceil(duration*hz),count-n0);
      const step=1/hz;
      for(let i=0;i<n;i++){
        const t=i*step,progress=t/duration,freq=end+(start-end)*Math.pow(1-progress,3);
        const gain=loop?1:Math.min(1,t/attack)*Math.exp(-progress*decay)*Math.min(1,(duration-t)*270);
        phase+=TAU*step*freq;
        let signal=0;
        if(kind==='tone')signal=Math.sin(phase);
        else if(kind==='motor')signal=.63*Math.sin(phase)+.22*Math.sin(phase*3)+.12*Math.sin(phase*1.503);
        else{
          const white=Math.random()*2-1;
          filtered+=(white-filtered)*limit(freq/hz*4.1,.001,.89);
          previous+=(filtered-previous)*limit(freq/hz*.72,.001,.66);
          signal=kind==='high'?white-filtered:kind==='noise'?filtered:filtered-previous;
        }
        data[n0+i]+=signal*gain*level;
      }
    }
    const tone=(...a)=>layer('tone',...a),noise=(...a)=>layer('band',...a),click=(d,amp=1,f=3300)=>{
      noise(d,.04,amp,f,1200);tone(d,.022,.26*amp,f*.29,f*.19);
    };
    score({tone,noise,layer,click});
    bank.set(name,buffer);
  }
  function buildBank(){
    for(let i=0;i<6;i++){
      const base=[344,268,231,202,167,435][i],amp=[.94,1,1.23,1.12,1.27,.87][i];
      makeSound('fire'+i,.35,({tone,noise,click})=>{
        click(0,.56,3900);
        tone(.002,.073,.57*amp,base*1.4,base*.34,.001,4.6);
        noise(.001,.106,1.48*amp,8200,1330,.001,6);
        noise(.011,.19,.92*amp,890,129,.003,4.5);
        tone(.019,.135,.25*amp,base*.47,base*.26);
        click(.041,.24,2520);
        if(i===4){noise(.016,.18,1.1,3800,510);noise(.126,.18,.7,1330,480,.03,2)}
      });
    }
    makeSound('hit',.18,({noise,tone})=>{
      noise(0,.092,1.11,4600,460);
      tone(.003,.075,.42,674,130);tone(.024,.081,.19,1040,182);
      noise(.022,.15,.61,1910,790);
    });
    makeSound('armor',.28,({noise,tone,click})=>{
      click(0,1.2,8000);noise(.004,.12,.82,5200,970);
      tone(.001,.16,.28,1570,820);tone(.02,.2,.11,3690,3520);
    });
    makeSound('break',.57,({noise,tone,click})=>{
      noise(0,.23,1.5,7400,890);click(.004,1.2);
      for(let i=0;i<15;i++){
        const t=Math.random()*.23,f=1100+Math.random()*4600;
        tone(t,.27,.13,f,f*.94);click(t,.25,7200);
      }
    });
    makeSound('reload',1.2,({tone,noise,click})=>{
      click(0,.82);click(.06,.6);noise(.082,.3,.52,1100,2200,.1,2);
      tone(.19,.1,.33,570,220);click(.48,.52);click(.54,.43);
      noise(.66,.21,.42,8600,3700,.03,2);click(.81,1.12,1900);
      click(1.01,.6,2900);tone(1.02,.14,.18,330,145);
    });
    makeSound('empty',.12,({click})=>click(0,.65,1700));
    makeSound('grenade',.42,({click,noise})=>{click(0);noise(.04,.33,.62,3300,760,.085,2.4)});
    makeSound('pickup',.18,({click,tone})=>{click(0,.42);tone(0,.09,.23,1050,1240);tone(.05,.122,.21,1630,1740)});
    makeSound('heal',.49,({click,noise,tone})=>{click(0,.62);noise(.05,.37,.46,4300,880,.04,1.9);tone(.32,.17,.22,590,886)});
    makeSound('crate',.68,({noise,click,tone})=>{
      click(0,1.13,1990);click(.064,.95);noise(.095,.4,.8,2100,420,.076,3);
      tone(.19,.22,.38,153,85);click(.34,.84,1100);
      for(let i=0;i<3;i++)tone(.31+i*.048,.25,.12,620*1.25**i);
    });
    makeSound('ready',1.28,({tone,noise})=>{
      for(const [i,f] of [330,494,659,989].entries()){
        tone(i*.083,.76,.24,f,f,.01,3);tone(i*.083,.64,.067,f*2.003,f*2,.012,4);
      }
      noise(.19,.63,.46,860,4800,.05,4);
    });
    makeSound('out',.96,({tone,noise})=>{tone(0,.89,.44,331,73,.006,3);noise(0,.78,.82,740,370)});
    makeSound('uav',.83,({tone})=>{tone(0,.72,.22,1090,1050,.008);tone(.096,.59,.10,1620,1600)});
    makeSound('warning',.71,({tone})=>{for(const d of [0,.245])tone(d,.19,.25,525,720,.014,1.8)});
    makeSound('foot',.24,({noise,tone})=>{noise(0,.111,.86,2540,910);tone(.008,.134,.44,151,60);noise(.079,.14,.39,3700,1100)});
    makeSound('grass',.31,({noise,tone})=>{noise(0,.22,.88,5900,1500,.013,3.5);tone(.012,.152,.3,122,54);noise(.083,.19,.43,4000,2100)});
    makeSound('metal',.32,({noise,tone,click})=>{
      noise(0,.17,.89,2610,1040);tone(.004,.15,.42,153,61);tone(.012,.27,.1,682,616);click(.008,.49);
    });
    makeSound('swim',.51,({noise,tone})=>{
      noise(.012,.42,.92,2900,650,.076,3.5);
      for(let i=0;i<8;i++)tone(Math.random()*.19,.11,.086,270+Math.random()*300,890+Math.random()*780);
    });
    makeSound('land',.4,({noise,tone})=>{tone(0,.21,.61,142,51);noise(0,.24,1.18,3380,550);noise(.03,.32,.97,940,162)});
    makeSound('jump',.78,({noise,tone,click})=>{
      noise(0,.52,1.2,1160,550,.046,3);noise(.08,.6,.46,5600,640,.09,3);
      tone(.046,.21,.39,170,46);click(.18,.49);click(.23,.38);
    });
    makeSound('boom',1.49,({noise,tone})=>{
      tone(0,.61,.65,163,37,.008);noise(0,.27,1.72,7200,420);
      noise(.01,1.34,2.42,840,90,.014,4);tone(.038,.8,.31,68,45);
      noise(.19,1.24,1.4,460,122,.034,3);
    });
    makeSound('plane',3.8,({noise,layer})=>{
      layer('motor',0,3.74,.39,237,81,1.45,1.55);
      noise(0,3.72,1.32,1280,260,1.35,1.25);
      noise(.7,2.84,1.33,4000,420,.86,1.42);
    });
    makeSound('air',2.2,({noise})=>noise(0,2.2,1.63,2200),true);
    makeSound('rain',2.1,({noise})=>noise(0,2.1,.82,8600),true);
    makeSound('engine',1,({layer})=>{layer('motor',0,1,.47,72);layer('motor',0,1,.15,146)},true);
    makeSound('fireLoop',1.9,({noise})=>{noise(0,1.9,1.65,560);noise(0,1.9,.28,5200)},true);
  }

  function loop(name,cut=9000){
    const node=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    node.buffer=bank.get(name);node.loop=true;gain.gain.value=0;filter.type='lowpass';filter.frequency.value=cut;
    node.connect(filter).connect(gain).connect(dry);node.start();
    return {node,filter,gain:gain.gain};
  }
  function unlock(){
    if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      ctx=new AC({latencyHint:'interactive'});
      output=ctx.createGain();output.gain.value=limit(G.options.volume??.65,0,1);
      const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-9;limiter.ratio.value=8;limiter.knee.value=10;
      limiter.attack.value=.002;limiter.release.value=.18;
      dry=ctx.createGain();dry.gain.value=.76;dry.connect(output).connect(limiter).connect(ctx.destination);
      send=ctx.createGain();send.gain.value=.08;
      const delay=ctx.createDelay(.3),reflection=ctx.createGain(),damp=ctx.createBiquadFilter();delay.delayTime.value=.071;
      damp.frequency.value=2870;reflection.gain.value=.31;
      send.connect(delay).connect(damp).connect(dry);damp.connect(reflection).connect(delay);
      buildBank();
      wind=loop('air',800);weather=loop('rain');engine=loop('engine',740);
      breath=loop('air',440);rumble=loop('air',186);fire=loop('fireLoop',3200);
      ctx.resume().catch(()=>{});
    }catch{ctx?.close().catch(()=>{});ctx=null}
  }
  function play(kind,pos){
    const p=G.spectate||G.player;
    if(!ctx||!p||ctx.state!=='running'||(G.options.volume??.65)<=0)return;
    const local=!pos||pos===p,now=ctx.currentTime;
    if(voices>=(local?49:31))return;
    if(kind==='fire')kind+=''+((pos?.phase==='chute'?20:pos?.guns?.[pos.slot]?.weapon??0)>>2);
    if(kind==='foot'&&pos&&G.world?.pois?.every(q=>Math.hypot(q.x-pos.x,q.z-pos.z)>q.rad))kind='grass';
    const clip=bank.get(kind);if(!clip)return;
    const key=kind+(local?'L':'R');
    const interval=kind==='boom'?.053:kind==='break'?.045:kind==='pickup'?.048:local?.012:.022;
    if(now-(last[key]??-2)<interval)return;
    const dx=local?0:pos.x-p.x,dy=local?0:pos.y-p.y,dz=local?0:pos.z-p.z,d=Math.hypot(dx,dy,dz);
    const far=kind==='plane'||kind==='boom'||kind==='warning',gun=kind.startsWith('fire');
    if(!Number.isFinite(d)||d>(far?365:gun?210:85))return;
    const sin=Math.sin(p.yaw),cos=Math.cos(p.yaw),pan=d<.25?0:limit((dx*cos-dz*sin)/d,-1,1);
    const behind=dx*sin+dz*cos>0;
    const blocked=d>3&&d<118&&G.combat&&!G.combat.visible({x:p.x,y:p.y+p.eye,z:p.z},{x:pos.x,y:pos.y+(pos.eye||.61),z:pos.z});
    const rolloff=far?65:gun?17:8;
    const attenuation=1/(1+d/rolloff)*(blocked?.58:1)*(behind?.86:1);
    const source=ctx.createBufferSource(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
    source.buffer=clip;
    const rate=kind==='pickup'?1+(G.combo||1)*.043:kind==='reload'?1.22/Math.max(.77,pos?.reloadLength||1.25):1;
    source.playbackRate.value=rate*(.953+Math.random()*.09);
    stereo.pan.value=pan*.95;gain.gain.value=attenuation*(kind==='foot'||kind==='grass'||kind==='metal'?.54:kind==='boom'?.8:1);
    let chain=source;
    if(blocked||behind||d>13||Math.abs(dy)>4){
      const filter=ctx.createBiquadFilter();filter.frequency.value=blocked?720:limit((behind?5600:12000)-d*67+dy*100,1450,14000);
      source.connect(filter);chain=filter;
    }
    chain.connect(gain).connect(stereo);stereo.connect(dry);stereo.connect(send);
    source.onended=()=>{voices--;stereo.disconnect()};voices++;last[key]=now;
    source.start(now+(local||kind==='warning'?0:Math.min(.41,d/340)));
  }
  function ambience(active){
    if(!ctx)return;
    const p=G.spectate||G.player,t=ctx.currentTime;
    if(active&&lastUpdate>0&&t-lastUpdate<.044)return;
    lastUpdate=t;
    const vol=active&&p?limit(G.options.volume??.68,0,1):0;
    if(output.gain.value!==vol)output.gain.setTargetAtTime(vol,t,.036);
    if(!active||!p||!vol)return;
    if(t>nextRoom){
      inside=p.phase==='ground'&&G.world.surface(p.x,p.z)>p.y+2;
      nextRoom=t+.22;
    }
    const set=(param,val,delay=.14)=>param.setTargetAtTime(val,t,delay);
    const plane=p.phase==='plane',air=p.phase==='dive',chute=p.phase==='chute',haze=p.haze||0;
    const speed=Math.min(1,Math.hypot(p.vx||0,p.vy||0,p.vz||0)/50);
    const car=Math.min(1,Math.abs(p.ride?.speed||0)/32);
    const danger=G.zone?limit((Math.hypot(G.zone.x-p.x,G.zone.z-p.z)-G.zone.r+30)/30,0,1):0;
    set(send.gain,inside?.31:plane?.2:.06);
    set(wind.gain,(plane?.23:air?.36+speed*.41:chute?.24:inside?.014:.046+speed*.29)*(1+.13*Math.sin(t*3.1)));
    set(wind.filter.frequency,335+speed*2640+(chute?571:0));
    set(weather.gain,G.weather==='rain'?(inside?.036:.17):0);
    set(engine.gain,plane?.31:p.ride?.13+.16*car:0);
    set(engine.node.playbackRate,plane?1.1+.012*Math.sin(t*13):.67+car*1.86,.054);
    set(rumble.gain,danger*.63+.08+(plane?.49:0));
    set(breath.gain,haze*(.28+.25*Math.sin(t*5.1)));
    let heat=0;
    if(G.combat)for(const f of G.combat.fires)heat=Math.max(heat,1-Math.hypot(p.x-f.x,p.y-f.y,p.z-f.z)/14);
    set(fire.gain,heat*(.41+.08*Math.sin(t*24)),.054);
    if(heat>.3&&t-lastBurn>.44+Math.random()*.22){play('empty',p);lastBurn=t}
    if((p.uav>G.time||p.scan>G.time)&&p.jam<=G.time&&t-lastRadar>(p.advanced>G.time?1.47:2.7)){
      play('uav',p);lastRadar=t;
    }
  }
  G.sound=play;G.unlockAudio=unlock;G.ambience=ambience;
}
