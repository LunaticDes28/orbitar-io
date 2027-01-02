const BUILD='2027-01-02-v1.1.0-fix374';
/* fix222 profanity filter (client+Worker parity): token match after leetspeak-lite normalisation (lowercase, leet digits/symbols to letters, separators dropped, repeated letters collapsed), so f.u.c.k / fuuuck / sh1t mask while assault/class/Scunthorpe pass. Masked with stars, message never blocked. */
const _PROF=new Set(['fuck','fuk','shit','bitch','bastard','ashole','dick','pusy','cunt','whore','slut','niger','niga','fagot','retard','rape','rapist','porn','cock','pis','wanker','twat','prick','douche','as','sex','cum','jiz','blowjob','handjob','masturbate','motherfucker','bitchy','whorehouse']);
const _PROF_SUB=['fuck','shit','bitch','niger','fagot','ashole','bastard','pusy','whore','retard','blowjob','motherfucker'];
const _PROF_OK=new Set(['asault','clas','clasic','asasin','bas','gras','pas','coktail','peacok','shitake','sexton','susex','esex','midlesex','dickens','scunthorpe','cumberland','cumulus','sexual','sexes']);
function _profNorm(t){let m={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s'};let o='';for(let ch of String(t).toLowerCase()){ch=m[ch]||ch;if(ch>='a'&&ch<='z'&&o[o.length-1]!==ch)o+=ch}return o}
function _profHit(tok){let n=_profNorm(tok);if(!n||_PROF_OK.has(n))return false;if(_PROF.has(n))return true;for(let wd of _PROF){if(n.startsWith(wd)&&['ing','ed','er','ers','es','s','y','in','a'].includes(n.slice(wd.length)))return true}for(let wd of _PROF_SUB){if(n.includes(wd))return true}return false}
function maskProfanity(s){let out=String(s==null?'':s).replace(/[A-Za-z0-9@$]+/g,tok=>_profHit(tok)?'*'.repeat(Math.max(3,tok.length)):tok);out=out.replace(/\b(?:[A-Za-z][ ._-]){3,}[A-Za-z]\b/g,m=>_profHit(m.replace(/[^A-Za-z]/g,''))?m.replace(/[A-Za-z]/g,'*'):m);return out}

const ARENA_PRIORITY_UNTIL=globalThis.__ORBITAR_ARENA_PRIORITY_UNTIL__??Date.UTC(2026,11,29,0,0,0); /* fix195 Arena priority until Cloudflare daily quota refresh 2026-12-29 00:00 UTC; Oracle Node adapter sets global 0 (no quota, both modes open) */
const ARENA_INSTANCE='ARENA-20261228-FIX133',SIRIUS_INSTANCE='SIRIUS-20261228-FIX145';
function arenaPriority(now){return (now||Date.now())<ARENA_PRIORITY_UNTIL}
function siriusMaintenanceBody(){return{service:'sirius',build:BUILD,proto:PROTO_VER,minProto:MIN_PROTO_VER,instance:SIRIUS_INSTANCE,maintenance:true,closed:true,phase:'maintenance',error:'sirius_maintenance',message:'Sirius is temporarily closed. Solar is open.',reopenAt:ARENA_PRIORITY_UNTIL,t0:0,dur:3600,timeLeft:0,counts:{humans:[0,0],bots:[0,0],totals:[0,0],totalHumans:0},players:[],bots:[],events:[]}}
const PROTO_VER=9,MIN_PROTO_VER=9; // proto5: gravity g=558/r^0.7+7exp(-(r-575)/420), upgrade costs, bot battle AI; old clients 426 reloadRequired, arena never killed
const MAX_REAL=999,SUN_R=1400,MAX_SLOTS=15,MAX_TOTAL_SLOTS=18,FAR_R=50000,FAR_RAMP=1500,FAR_DPS=100;
function farDps(d){let t=Math.max(0,Math.min(1,(d-FAR_R)/FAR_RAMP));return FAR_DPS*t*t*(3-2*t)} // parity client: smoothstep 0@50000 -> 50@50750 -> 100@51500+
const SLOT_MASS=[15625,22799,32812,46136,63244,84610,110706,142005,178981,222106,271854],ACTIVE_MS=15000,RESTORE_MS=120000,IDLE_MS=1200000 /* fix143 idle players kept 20m, then properly kicked */,BELT_R=11000,BELT_W=1600;
const MOMENTUM_INERTIA=4/3; // parity client escape-favored: gravity/I=0.75x accumulation, thruster full raw, thrust/(g/I)=1.333x old
function gravG(r){r=Math.max(1,r);return 470/Math.pow(r,.7)+50.6*Math.exp(-Math.max(0,r-575)/170)}
const SOLAR_BODIES=[{name:'Mercury',disc:500,orbit:2800,r:260,density:1.4,res:'Heat Alloy',phase:.7},{name:'Venus',disc:700,orbit:4000,r:340,density:1.1,res:'Acid Gas',phase:2.4},{name:'Mars',disc:1200,orbit:9000,r:300,density:.9,res:'Iron',phase:4.1},{name:'Jupiter',disc:2500,orbit:15000,r:900,density:.35,res:'Helium-3',phase:1.2},{name:'Saturn',disc:4000,orbit:22000,r:800,density:.3,res:'Ring Ice',phase:5.3},{name:'Uranus',disc:6500,orbit:30000,r:620,density:.45,res:'Exotic Ice',phase:3.0},{name:'Neptune',disc:10000,orbit:40000,r:600,density:.5,res:'Deep Exotic',phase:.2}];
function bodyPosOf(b,t){let period=240*Math.pow(b.orbit/850,1.5);let a=b.phase+6.283185307*(t/period);return{x:Math.cos(a)*b.orbit,y:Math.sin(a)*b.orbit}}
const MOONS_OF=Array.from({length:6},(_,i)=>({orbit:6000+i*4800,r:48,density:1.1,phase:i*1.07,period:240*Math.pow((6000+i*4800)/850,1.5)}));
function planetGravOf(x,y,t,owners){let gx=0,gy=0;for(let b of SOLAR_BODIES){let bp=bodyPosOf(b,t),dx=bp.x-x,dy=bp.y-y,dd=Math.hypot(dx,dy)||1,influence=b.r*7; // parity client planetGrav: mu=density*r^3*0.0125 tapered, influence r*7
 if(dd<influence){let mu=b.density*Math.pow(b.r,3)*.0125;let g=mu/(Math.max(dd,b.r)*Math.max(dd,b.r))*(1-dd/influence*.35);gx+=dx/dd*g;gy+=dy/dd*g}}
 for(let m of MOONS_OF){let a=m.phase+6.283185307*(t/m.period),dx=Math.cos(a)*m.orbit-x,dy=Math.sin(a)*m.orbit-y,dd=Math.hypot(dx,dy)||1,influence=m.r*7; // roaming moon gravity parity; owned moons client-side only
  if(dd<influence){let mu=m.density*Math.pow(m.r,3)*.0125;let g=mu/(Math.max(dd,m.r)*Math.max(dd,m.r))*(1-dd/influence*.35);gx+=dx/dd*g;gy+=dy/dd*g}}
 for(let o of owners||[]){if(!o||!(o.moonSlots||[]).length||o.moonAng==null)continue;let or=radiusOf(o)+180,dx=o.x+Math.cos(o.moonAng)*or-x,dy=o.y+Math.sin(o.moonAng)*or-y,dd=Math.hypot(dx,dy)||1,influence=48*7; // fix78 owned-moon gravity parity (was client-only)
  if(dd<influence){let mu=1.1*Math.pow(48,3)*.0125;let g=mu/(Math.max(dd,48)*Math.max(dd,48))*(1-dd/influence*.35);gx+=dx/dd*g;gy+=dy/dd*g}}
 return[gx,gy]}
function circVel(r){return Math.sqrt(gravG(r)*r/MOMENTUM_INERTIA)}
function thrustAccel(x,y,count,mass,sir){let r=Math.max(SUN_R+50,Math.hypot(x,y)/(sir?SIR_SCALE:1));
 let R=radiusOf({mass:mass||0}),inertia=Math.pow(Math.max(.6,R*R/2500),-.25);
 return 7.9*Math.min(2,Math.sqrt(Math.max(1,count)))*Math.max(.65,Math.min(1.65,Math.sqrt(1200/r)))*inertia*(sir?SIR_SCALE:1)} // parity client peak+inertia; spool at call site // idle/background tab remains in arena+leaderboard up to 30m // parity with client big map
const MAX_BODY=16384,EVENT_TTL_MS=30000,MAX_EVENTS=500,ROLLUP_MS=60000;
// Spawn crowding design: controlled annulus, multiple radius lanes scaled by
// population (not one narrow orbit), golden-angle candidate search maximising
// minimum distance to existing planets/bots, sun/belt clearance, matched
// circular velocity sqrt(g*r), g=gravG(r) tangential; lanes >=1250-60=1190 periapsis >> SUN_R+margin.
function spawnLanes(count){return count<=4?[5800,6400,7000]:count<=8?[5600,6130,6670,7200]:[5600,6000,6400,6800,7200]}
function spawnFor(index,others,seed=0){
 others=others||[];let lanes=spawnLanes(others.length+1),best=null;
 for(let k=0;k<144;k++){
  let a=seed+index*2.399963+k*2.399963; // golden angle: candidates never cluster
  let r=lanes[(index+k)%lanes.length]+Math.sin(seed*7+k*1.7)*60;
  let x=Math.cos(a)*r,y=Math.sin(a)*r;
  let minD=1e9;for(let o of others){let d=Math.hypot(x-(o.x||0),y-(o.y||0));if(d<minD)minD=d}
  if(!others.length)minD=9999;
  let beltPen=Math.max(0,350-Math.abs(r-BELT_R))*.5;
  let _t=Date.now()/1000;for(let bd of SOLAR_BODIES){let bp=bodyPosOf(bd,_t),_d=Math.hypot(x-bp.x,y-bp.y),_clr=bd.r+1500;if(_d<_clr)beltPen+=(_clr-_d)*3} /* fix186 respawn elsewhere: never on/near any planet, all planets */
  let score=minD-beltPen;
  let cand={index,angle:a,radius:r,x,y,vx:-Math.sin(a)*circVel(r),vy:Math.cos(a)*circVel(r),minSeparation:minD,score};
  if(!best||score>best.score)best=cand;
  if(k>=lanes.length&&minD>=1200&&beltPen===0)return cand; // fix186 respawn separation >=1200 incl death spot in others
 }
 return best;
}
const clamp=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
const countId=(slots,id)=>(slots||[]).filter(x=>x===id).length;
const isMoonIdx=(moonSlots,i)=>Array.isArray(moonSlots)&&moonSlots.includes(i);
const countAt=(slots,moonSlots,id,moon)=>(slots||[]).filter((x,i)=>x===id&&isMoonIdx(moonSlots,i)===!!moon).length;
const mineralRateOf=(slots,moonSlots)=>countAt(slots,moonSlots,2,false)*2.8+countAt(slots,moonSlots,2,true)*4.2+countAt(slots,moonSlots,3,false)*7.5+countAt(slots,moonSlots,3,true)*11.25;
const gasRateOf=(slots,moonSlots,belt)=>countAt(slots,moonSlots,4,false)*(belt?2.625:1.05)+countAt(slots,moonSlots,4,true)*(belt?1.575:0.63);
const collectorFactorOf=(slots,moonSlots)=>countAt(slots,moonSlots,18,false)+countAt(slots,moonSlots,18,true)*1.5;
const batteryCapOf=(slots,moonSlots)=>(slots||[]).reduce((t,id,i)=>t+((id===14||id===34)?(id===34?12000:5000)*(isMoonIdx(moonSlots,i)?.8:1):0),0);
const batteryCountOf=slots=>countId(slots,14)+countId(slots,34);
const builtCount=slots=>(slots||[]).filter(Boolean).length;
function scoreOf(p){
 let econ=Math.sqrt(Math.max(0,p.min||0))*8+Math.sqrt(Math.max(0,p.gas||0))*12;
 let growth=Math.max(0,(p.slots||[]).length-5)*400+Math.log2(Math.max(1,(p.mass||15626)/15626))*300;
 return Math.floor(1000+econ+builtCount(p.slots)*150+((p.tech||[]).length)*250+growth+(p.discScore||0)+(p.battleScore||0))} // fix118 shared team-kill battle score in leaderboard score
function slotLevel(mass){mass=Math.max(0,mass||0);let lvl=0;while(lvl<SLOT_MASS.length-1&&mass>=SLOT_MASS[lvl+1])lvl++;let cur=SLOT_MASS[lvl],next=SLOT_MASS[lvl+1];return{slots:5+lvl,frac:next===undefined?1:Math.max(0,Math.min(1,(mass-cur)/(next-cur)))}}
function radiusOf(p){let m=Number.isFinite(p&&p.mass)?p.mass:15625;return Math.min(200,50*Math.pow(Math.max(15625,m)/15625,0.4853))}
function segCircleT(x1,y1,x2,y2,r){let dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy,c=x1*x1+y1*y1-r*r;if(c<=0)return 0;if(l2<1e-9)return null;let bq=2*(x1*dx+y1*dy),disc=bq*bq-4*l2*c;if(disc<0)return null;let te=(-bq-Math.sqrt(disc))/(2*l2);return te>=0&&te<=1?te:null}
function sunTouch(p,px,py){let R=SUN_R+radiusOf(p);return Math.hypot(p.x,p.y)<=R||segCircleT(px,py,p.x,p.y,R)!==null} // visual SUN_R + planet radius: touching is death
function geoTotalOf(n){let t=0;for(let i=1;i<=n;i++)t+=180*Math.pow(.8,Math.pow(i-1,1.4));return t} // geothermal count decay parity client: marginal 180/144/100/64
function geoTotalSplitOf(slots,moonSlots){let pn=countAt(slots,moonSlots,21,false),mn=countAt(slots,moonSlots,21,true),t=0;for(let i=1;i<=pn;i++)t+=180*Math.pow(.8,Math.pow(i-1,1.4));for(let i=pn+1;i<=pn+mn;i++)t+=90*Math.pow(.8,Math.pow(i-1,1.4));return t}
function energyCapOf(slots,x,y,hp,moonSlots){let d=Math.hypot(x||0,y||0),solar=60+200*Math.max(0,Math.min(1,(3600-d)/2800));
 return countAt(slots,moonSlots,7,false)*75+countAt(slots,moonSlots,7,true)*25+countAt(slots,moonSlots,8,false)*100+countAt(slots,moonSlots,8,true)*35+countAt(slots,moonSlots,9,false)*125+countAt(slots,moonSlots,9,true)*45+countAt(slots,moonSlots,16,false)*solar+countAt(slots,moonSlots,16,true)*solar*1.5+geoTotalSplitOf(slots,moonSlots)}
function energyUseOf(slots,moonSlots,sunDist){let a=0;(slots||[]).forEach((id,i)=>{let d=BLD_USE[id]||0;if(d>0)a+=superDemandOf(slots,moonSlots,i,sunDist,d)});return a}
const ROCKET_SPIKE=700; /* fix212 rocket charge consumption nerfed 800->700 */ // parity client: rocket launch consumes 700 charge battery spike charge, Battery required
function rocketSpikeReady(b){return batteryCountOf(b.slots)>0&&(b.batteryCharge||0)>=ROCKET_SPIKE}
const BLD_USE={1:30,2:30,3:90,4:40,5:50,6:100,10:10,11:20,12:20,15:40,17:20,18:100,22:60,28:60,29:40,30:40,31:30,32:50,33:40}; /* item6 parity client BLD power demand */
function superNeighbourOf(slots,moonSlots,i,sunDist){if(!(sunDist>3800))return false;let ring=(slots||[]).map((id,j)=>j).filter(j=>isMoonIdx(moonSlots,j)===isMoonIdx(moonSlots,i));let k=ring.indexOf(i);if(k<0||ring.length<2)return false;return slots[ring[(k+ring.length-1)%ring.length]]===36||slots[ring[(k+1)%ring.length]]===36} /* fix374 neighbour demand set to 1 power/s beyond 3800 */
function superDemandOf(slots,moonSlots,i,sunDist,normal){return normal>0&&superNeighbourOf(slots,moonSlots,i,sunDist)?1:normal}
function energyAllocOf(slots,moonSlots,gen,charge,dt,opts){gen=Math.max(0,gen||0);let _dt=dt>0?dt:1;let cons=[];(slots||[]).forEach((id,i)=>{if(opts&&opts.landed&&id===22)return;let demand=superDemandOf(slots,moonSlots,i,opts&&opts.sunDist,BLD_USE[id]||0);if(demand>0)cons.push({slot:i,id,demand,alloc:0})});if(opts&&opts.thrusting&&countId(slots,17)&&!(slots||[]).some((id,i)=>id===17&&superNeighbourOf(slots,moonSlots,i,opts.sunDist)))cons.push({slot:-1,id:17,demand:20,alloc:0,extra:1}); /* fix374 neighbouring Thruster total 1/s while firing */ /* fix285 parity client: Thruster idle 20 in BLD_USE + firing extra 20; landed Gravity Tractor (id22) skipped, Shield is id28 */
 let use=0;for(let c of cons)use+=c.demand;let deficit=Math.max(0,use-gen),discharge=Math.min(deficit,(charge||0)/_dt),eff=use>0?Math.min(1,(gen+discharge)/use):1; /* fix284 coupled pool parity client: charge discharge fills deficit capped charge/dt, uniform eff, no priority bands */
 let allocSum=0,effBySlot={},byId={};for(let c of cons){c.alloc=c.demand*eff;allocSum+=c.alloc;effBySlot[c.slot]=eff;let e=byId[c.id]||(byId[c.id]={demand:0,alloc:0});e.demand+=c.demand;e.alloc+=c.alloc}
 let effById={};for(let id in byId)effById[id]=eff;
 return{gen,use,net:gen-use,deficit,discharge,alloc:allocSum,leftover:Math.max(0,gen-use),weighted:eff,cons,effBySlot,effById}}
function allocEffOf(a,ids){let d=0,al=0;for(let c of a.cons)if(ids.includes(c.id)){d+=c.demand;al+=c.alloc}return d>0?al/d:a.weighted}
function mineralRateEffOf(slots,moonSlots,a){let t=0;(slots||[]).forEach((id,i)=>{let e=a.effBySlot[i]!==undefined?a.effBySlot[i]:1;if(id===2)t+=(isMoonIdx(moonSlots,i)?4.2:2.8)*e;else if(id===3)t+=(isMoonIdx(moonSlots,i)?11.25:7.5)*e});return t}
function gasRateEffOf(slots,moonSlots,belt,a){let t=0;(slots||[]).forEach((id,i)=>{if(id===4)t+=(isMoonIdx(moonSlots,i)?(belt?1.575:0.63):(belt?2.625:1.05))*(a.effBySlot[i]!==undefined?a.effBySlot[i]:1)});return t}
function collectorFactorEffOf(slots,moonSlots,a){let t=0;(slots||[]).forEach((id,i)=>{if(id===18)t+=(isMoonIdx(moonSlots,i)?1.5:1)*(a.effBySlot[i]!==undefined?a.effBySlot[i]:1)});return t}
function converterMassEffOf(slots,a){let t=0;(slots||[]).forEach((id,i)=>{let e=a.effBySlot[i]!==undefined?a.effBySlot[i]:1;if(id===5)t+=250*e;else if(id===6)t+=370*e});return t}
function energyEffOf(slots,x,y,hp,moonSlots){return energyAllocOf(slots,moonSlots,energyCapOf(slots,x,y,hp,moonSlots),0).weighted} /* fix284 uniform efficiency, generation-only probe */
function publicPlayer(v){
 return{id:v.id,name:v.name,team:Number.isInteger(v.team)?v.team:-1,spawnIndex:v.spawnIndex,x:Math.round(v.x||0),y:Math.round(v.y||0),vx:Math.round((v.vx||0)*100)/100,vy:Math.round((v.vy||0)*100)/100,thrX:Math.round((v.thrX||0)*100)/100,thrY:Math.round((v.thrY||0)*100)/100,spool:v.spool||0,rot:v.rot||0,
  hp:v.hp,slots:v.slots,mag:magPublic(v),moonSlots:v.moonSlots||[],moonAng:v.moonAng??null,moonPhase:v.moonPhase??null,moonHp:v.moonHp??null,bldHp:(v.slots||[]).map(()=>100),min:v.min,gas:v.gas,shieldOn:!!v.shieldOn,tech:v.tech,upg:v.upg||[],mass:v.mass,
  fuel:v.fuel,sats:v.sats||[],discovered:v.discovered||[],specialRes:v.specialRes||{},labUp:Array.isArray(v.labUp)?v.labUp:[],battleScore:v.battleScore||0,discScore:v.discScore||0,landed:v.landed||null,landedNx:v.landedNx??null,landedNy:v.landedNy??null,aimAng:v.aimAng??null,aimPoint:v.aimPoint||null,joinedAt:v.joinedAt||v.t,research:v.research,researchLeft:v.researchLeft,rocketCd:v.rocketCd||0,rocketCdTotal:v.rocketCdTotal||4,upgFrom:v.upgFrom||0,upgTo:v.upgTo||0,upgChoice:v.upgChoice||{},upgLeft:v.upgLeft||0,idle:!!v.idle,idleSince:v.idleSince||0,respawnProg:v.respawnProg||{spent:0,milestones:0,pendingMass:0,pendingPreMass:0,pendingDeathSlots:5,pendingTech:[]},score:scoreOf(v)};
}
const _r1=v=>Math.round((+v||0)*10)/10,_r2=v=>Math.round((+v||0)*100)/100,_r0=v=>Math.round(+v||0);
function publicBot(b,teamMode){ /* fix144 trimmed bot snapshot: only fields client reads, floats rounded (was full {...b} ~1.18KB/bot, 85% of snapshot) */
 return{bot:true,name:b.name,x:_r0(b.x),y:_r0(b.y),vx:_r2(b.vx),vy:_r2(b.vy),hp:_r0(b.hp),team:teamMode?b.team:-1,
  slots:b.slots,mag:magPublic(b),moonSlots:b.moonSlots||[],moonAng:b.moonAng??null,moonPhase:b.moonPhase??null,moonHp:b.moonHp??null,
  min:_r0(b.min),gas:_r1(b.gas),tech:b.tech||[],upg:b.upg||[],mass:_r0(b.mass),batteryCharge:_r0(b.batteryCharge),
  rot:_r2(b.rot),fuel:_r0(b.fuel),score:scoreOf(b),battleScore:b.battleScore||0,discScore:b.discScore||0,
  shieldOn:!!b.shieldOn,stance:b.stance||'truce',targetName:b.targetName||null,aimAng:b.aimAng==null?null:_r2(b.aimAng),
  aimPoint:b.aimPoint?{x:_r0(b.aimPoint.x),y:_r0(b.aimPoint.y)}:null,landed:b.landed||null,landedNx:(b._landNx??b.landedNx??null),landedNy:(b._landNy??b.landedNy??null),rocketCd:_r2(b.rocketCd),
  satLife:(b.satLife||[]).map(()=>1),mineDrones:(b.mineDrones||[]).length,fightDrones:(b.fightDrones||[]).length,
  thrX:_r2(b.thrX),thrY:_r2(b.thrY),spool:_r2(b.spool)}}
function extrapolated(v,now,room,sirPlanets){let _sir=!!room&&room.startsWith('SIRIUS');let _mt0=_sir&&v._sirT0?Math.max(0,(v.t-v._sirT0)/1000):0; /* fix258 match elapsed at last sync, not now: wall-now double-counted age in star rotation during extrapolation */
 let age=Math.min(IDLE_MS/1000,Math.max(0,(now-v.t)/1000));
 let pub=publicPlayer(v);
 if(age<.05){pub.age=age;return pub}
 let x=v.x,y=v.y,vx=v.vx,vy=v.vy;
 if(!_sir&&v.landed){let bd=SOLAR_BODIES.find(b=>b.name===v.landed);if(bd){let bp0=bodyPosOf(bd,v.t/1000),bp1=bodyPosOf(bd,now/1000),nx=v.landedNx,ny=v.landedNy;if(!Number.isFinite(nx)||!Number.isFinite(ny)||Math.hypot(nx,ny)<.1){let d=Math.hypot(v.x-bp0.x,v.y-bp0.y)||1;nx=(v.x-bp0.x)/d;ny=(v.y-bp0.y)/d}let nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;let per=240*Math.pow(bd.orbit/850,1.5),aa=bd.phase+6.283185307*((now/1000)/per);let out={...pub,x:bp1.x+nx*(bd.r+radiusOf(v)),y:bp1.y+ny*(bd.r+radiusOf(v)),vx:-Math.sin(aa)*6.283185307*bd.orbit/per,vy:Math.cos(aa)*6.283185307*bd.orbit/per,age,landedNx:nx,landedNy:ny};out.score=scoreOf(out);return out}} /* fix185 landed extrapolation rides planet surface, never gravity-only sun-fall on refresh/idle */
 let steps=Math.min(600,Math.ceil(age/.25)) /* fix143 cap extrapolation steps: wake/rejoin snapshot must not freeze DO */,h=age/steps;
 let hp=v.hp||0,dead=hp<=0,aliveAge=0,sunHit=SUN_R+radiusOf(v);
 if(dead){pub.age=0;pub.hp=0;return pub} // DEAD: frozen position/economy/fuel/research/upgrade, leaderboard hp<=0 excluded client
 for(let i=0;i<steps;i++){let px0=x,py0=y;
  if(_sir){let[ax,ay]=sirAccel(x,y,_mt0+aliveAge,MOMENTUM_INERTIA);vx+=ax*h;vy+=ay*h}
  else{let d=Math.hypot(x,y)||1,k=-gravG(d)/(d*MOMENTUM_INERTIA);vx+=k*x*h;vy+=k*y*h}
  x+=vx*h;y+=vy*h;aliveAge=(i+1)*h;
  if(_sir){if(sirStarDist(x,y,_mt0+aliveAge)<=520+radiusOf(v)){hp=0;dead=true;break}
   let _fr=Math.max(0,Math.min(1,(Math.hypot(x,y)-sirFarAt(_mt0+aliveAge))/1500)),fd=100*_fr*_fr*(3-2*_fr);if(fd>0){hp=Math.max(0,hp-fd*h);if(hp<=0){dead=true;break}}}
  else if(Math.hypot(x,y)<=sunHit||segCircleT(px0,py0,x,y,sunHit)!==null){hp=0;dead=true;break} // surface touching sun (<=SUN_R+radius) dies, swept, no pass-through
  if(!_sir){let fd=farDps(Math.hypot(x,y));if(fd>0){hp=Math.max(0,hp-fd*h);if(hp<=0){dead=true;break}}}}
 let out={...pub,x,y,vx,vy,age};
 let _ff=_sir?sirFieldFactor(sirPlanets,v.team,x,y,_mt0+age):1;let _gen=(_sir?energyCapOf(v.slots,sirStarDist(v.x,v.y,_mt0),0,v.hp,v.moonSlots)*_ff:energyCapOf(v.slots,v.x,v.y,v.hp,v.moonSlots));let _alloc=energyAllocOf(v.slots,v.moonSlots,_gen,v.batteryCharge,Math.max(age,.001),{thrusting:!!(v.thrX||v.thrY),landed:!!v.landed,sunDist:_sir?sirStarDist(v.x,v.y,_mt0)/SIR_SCALE:Math.hypot(v.x,v.y)}),eff=_alloc.weighted,ea=dead?aliveAge:age; // fix133 enemy band -30% power production in extrapolation; economy only while alive
 out.batteryCharge=Math.max(0,Math.min(batteryCapOf(v.slots,v.moonSlots),(v.batteryCharge||0)+(_alloc.leftover-_alloc.discharge)*ea)); /* fix284 extrapolated charge fill/refill */
 out.min=Math.max(0,(v.min||0)+(1+mineralRateEffOf(v.slots,v.moonSlots,_alloc))*ea-((countId(v.slots,28)&&v.shieldOn)?4*ea:0));
 out.shieldOn=!!(countId(v.slots,28)&&(v.shieldOn?out.min>0:out.min>=20)); // hysteresis off0/on20, extractor cannot flicker shield
 let belt=_sir?Math.abs(sirStarDist(x,y,_mt0+ea)-13950)<6000/2:Math.abs(Math.hypot(x,y)-BELT_R)<BELT_W/2;
 out.gas=Math.max(0,(v.gas||0)+gasRateEffOf(v.slots,v.moonSlots,belt,_alloc)*ea);
 out.hp=hp;
 if(!dead&&(countId(v.slots,5)||countId(v.slots,6))){
  out.hp=Math.min(1000+25*Math.max(0,Math.min(15,(out.slots||[]).length)-5),out.hp+ea*((out.slots||[]).includes(6)?22:15)*allocEffOf(_alloc,[5,6])); // converter heal, never resurrects dead
  out.mass=Math.min(271854,(v.mass||15626)+ea*converterMassEffOf(v.slots,_alloc));
  let target=Math.min(MAX_TOTAL_SLOTS,slotLevel(out.mass).slots+Math.min(3,(v.moonSlots||[]).length));
  out.slots=[...(v.slots||[])];
  while(out.slots.length<target)out.slots.push(0)}
 out.score=scoreOf(out);
 if(out.fuel!==undefined){let cg=(v.tech||[]).includes(16)?collectorFactorEffOf(v.slots,v.moonSlots,_alloc)*ea*(collectorGain(_sir?sirStarDist(v.x,v.y,_mt0)/SIR_SCALE:Math.hypot(v.x,v.y))+collectorGain(_sir?sirStarDist(x,y,_mt0+ea)/SIR_SCALE:Math.hypot(x,y)))/2:0;out.fuel=Math.min(fuelCapOf(v),Math.max(0,out.fuel-ea+cg))} // fix78 collector gain in extrapolation (parked sunward idle no longer drains to death)
 if(out.moonAng!=null)out.moonAng+=ea*0.22; // owned moon keeps orbiting while idle
 if(out.rocketCd!==undefined)out.rocketCd=Math.max(0,(out.rocketCd||0)-ea);
 if(out.researchLeft!==undefined)out.researchLeft=dead?0:Math.max(0,out.researchLeft-ea*allocEffOf(_alloc,[1])); /* item6 lab allocation parity client research */
 if(out.upgLeft!==undefined)out.upgLeft=dead?0:Math.max(0,out.upgLeft-ea*allocEffOf(_alloc,[v.upgFrom||0]));
 return out;
}
function cleanSlots(v){return Array.isArray(v)?v.slice(0,MAX_TOTAL_SLOTS).map(x=>{x=+x|0;return x>=0&&x<=36?x:0}):Array(5).fill(0)}
function cleanMoonSlots(v,slots){return Array.isArray(v)?[...new Set(v.map(x=>+x|0).filter(x=>x>=0&&x<Math.min(MAX_TOTAL_SLOTS,(slots||[]).length)))].slice(0,3):[]} // 21=Geothermal Plant (was capped 20: sanitized to empty)
function cleanTech(v){return Array.isArray(v)?[...new Set(v.map(x=>+x|0).filter(x=>x>=1&&x<=21&&x!==18))].slice(0,21):[]}
function respawnFixedTech(deathSlots){deathSlots=deathSlots|0;return deathSlots>=13?[1,2,10,16]:deathSlots>=10?[1,2]:[]} // death >=10 Mass+Gas, >=13 +Thrusters+Fuel Collection; derived from death slots, client tech list ignored
function respawnSlotsFor(d){d=Math.max(5,Math.min(MAX_SLOTS,d|0||5));return d>=15?9:5+Math.round((d-5)/3)} // death5-15 -> 5,5,6,6,6,7,7,7,8,8,9
function respawnRetainedMass(pre,d){let rs=respawnSlotsFor(d),floor=SLOT_MASS[rs-5],cap=Math.max(floor,(SLOT_MASS[rs-4]??271854)-1);return Math.max(floor,Math.min(cap,(pre||0)*.45))} // vanilla mass retained, exactly formula slots
function isDefaultName(n){return /^Commander(\s+\d+)?$/i.test(cleanName(n))}
function cleanName(v){return maskProfanity(String(v||'Commander').replace(/[<>&"'\\]/g,'').trim().slice(0,32))||'Commander'} /* fix222 names masked server-side */
function stateFromPayload(p){
 const slots=cleanSlots(p.slots);
 return{x:clamp(p.x,-42000,42000,0),y:clamp(p.y,-42000,42000,0), // beyond far-damage 6000 so an ejected player can still thrust back, not clamped at the boundary
  vx:clamp(p.vx,-300,300,0),vy:clamp(p.vy,-300,300,0),hp:clamp(p.hp,0,1000+25*Math.max(0,Math.min(15,slots.length)-5),1000),rocketCd:clamp(p.rocketCd,0,80,0),rocketCdTotal:clamp(p.rocketCdTotal,1,80,4),
  min:clamp(p.min,0,1e6,130),gas:clamp(p.gas,0,1e6,25),shieldOn:!!p.shieldOn,discScore:clamp(p.discScore,0,25400,0),discovered:Array.isArray(p.discovered)?[...new Set(p.discovered.filter(x=>['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'].includes(x)))]:[],labUp:Array.isArray(p.labUp)?[...new Set(p.labUp.filter(x=>['heat','acid','iron','he3','ring','exotic','deep'].includes(x)))]:[],specialRes:(p.specialRes&&typeof p.specialRes==='object')?Object.fromEntries(Object.entries(p.specialRes).slice(0,12).map(([k,v])=>[String(k).slice(0,32),clamp(v,0,1e6,0)])):{},battleScore:clamp(p.battleScore,0,1e6,0),sats:Array.isArray(p.sats)?p.sats.slice(0,25).map(z=>({x:clamp(z.x,-42000,42000,0),y:clamp(z.y,-42000,42000,0),vx:clamp(z.vx,-400,400,0),vy:clamp(z.vy,-400,400,0),hp:clamp(z.hp,0,60,60),capName:['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'].includes(z.capName)?z.capName:null,capStable:z.capStable?1:0,capAng:clamp(z.capAng,-7,7,0)})):[],tech:cleanTech(p.tech),
  mass:clamp(p.mass,15625,271854,15626),landed:typeof p.landed==='string'?p.landed.slice(0,8):null,landedNx:p.landedNx==null?null:clamp(p.landedNx,-1,1,0),landedNy:p.landedNy==null?null:clamp(p.landedNy,-1,1,0), /* fix185 */aimAng:p.aimAng==null?null:Number.isFinite(+p.aimAng)?clamp(p.aimAng,-Math.PI,Math.PI,0):null,aimPoint:(p.aimPoint&&Number.isFinite(+p.aimPoint.x)&&Number.isFinite(+p.aimPoint.y))?{x:clamp(p.aimPoint.x,-42000,42000,0),y:clamp(p.aimPoint.y,-42000,42000,0)}:null,fuel:clamp(p.fuel,0,3600,1800),
  research:clamp(p.research,0,21,0)|0,researchLeft:clamp(p.researchLeft,0,3600,0),upgFrom:[2,5,7,8,10,14,13].includes(p.upgFrom|0)?p.upgFrom|0:0,upgTo:[3,6,8,9,11,31,34,35].includes(p.upgTo|0)?p.upgTo|0:0,moonSlots:cleanMoonSlots(p.moonSlots,slots),moonAng:p.moonAng==null?null:clamp(p.moonAng,-3.2,3.2,0),moonPhase:p.moonPhase==null?null:clamp(p.moonPhase,-7,7,0),moonHp:p.moonHp==null?null:clamp(p.moonHp,0,750,750),upgChoice:(p.upgChoice&&[11,31].includes(p.upgChoice[10]|0))?{10:p.upgChoice[10]|0}:{},upgLeft:clamp(p.upgLeft,0,120,0),idle:!!p.idle,thrX:clamp(p.thrX,-1.5,1.5,0),thrY:clamp(p.thrY,-1.5,1.5,0),spool:clamp(p.spool,0,1,0),upg:Array.isArray(p.upg)?[...new Set(p.upg.map(x=>+x|0).filter(x=>[2,5,7,8,10,14,13].includes(x)))]:[],
  slots:slots.slice(0,MAX_TOTAL_SLOTS),mag:slots.map((id,i)=>{let s=Array.isArray(p.mag)?p.mag[i]:null;return MAG[id]&&Array.isArray(s)?[Math.max(0,Math.min(MAG[id][0],s[0]|0)),Math.max(0,Math.min(MAG[id][1],+s[1]||0))]:null}),respawnProg:(()=>{let pre=clamp(p.respawnProg&&p.respawnProg.pendingPreMass,0,120,0),ds=Math.max(5,Math.min(MAX_SLOTS,(p.respawnProg&&p.respawnProg.pendingDeathSlots)|0||5));return{spent:clamp(p.respawnProg&&p.respawnProg.spent,0,9,0)|0,milestones:clamp(p.respawnProg&&p.respawnProg.milestones,0,511,0)|0,pendingMass:respawnRetainedMass(pre,ds),pendingPreMass:pre,pendingDeathSlots:ds,pendingTech:respawnFixedTech(ds)}})()}; // respawn slots 5+round((death-5)/3), retained mass derived server-side grants exactly that
}
function b64url(bytes){let s='';for(let b of bytes)s+=String.fromCharCode(b);
 return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function randomToken(){let b=new Uint8Array(32);crypto.getRandomValues(b);return b64url(b)}
function sessTag(session){let h=2166136261;for(let c of String(session||'')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,'0')}
function randomId(){let b=new Uint8Array(9);crypto.getRandomValues(b);return 'p_'+b64url(b).replace(/[^A-Za-z0-9]/g,'').slice(0,12)}
async function sha256Hex(s){
 let d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(s||'')));
 return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function constEq(a,b){a=String(a||'');b=String(b||'');let d=a.length^b.length;
 for(let i=0;i<Math.max(a.length,b.length);i++)d|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return d===0}
const TRACK_RETENTION_MS=30*86400000,TRACK_MAX_ROWS=5000; /* fix299 privacy player tracking: 30-day retention, milestone-only writes, no raw IP/fingerprint/account */
function cleanTrackMeta(m){m=m||{};let country=/^[A-Z]{2}$/.test(String(m.country||''))?String(m.country):'',colo=/^[A-Z]{3}$/.test(String(m.colo||''))?String(m.colo):'';
 let ref=String(m.referrer||'').toLowerCase().slice(0,253);if(!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(ref))ref='';
 return{country,colo,referrer:ref}}
function cleanTrackPayload(p){let t=p&&p.track&&typeof p.track==='object'?p.track:{};
 let step=/^[0-9]{1,2}[a-z]?$/.test(String(t.tutStep||''))?String(t.tutStep):'';
 return{tutStep:step,tutDone:!!t.tutDone,firstBuildId:Math.max(0,Math.min(36,Math.floor(+t.firstBuildId||0)))}}

const BOT_COUNT=9;const BOT_NAMES=["Orbitalis","Kite","Drifter","Vesper","Comet","Nebula","Zenith","Aurora","Pulsar","Quasar","Eclipse","Solstice","Perihelion","Aphelion","Umbra","Corona","Meteor","Aster","Lyra","Vega","Orion","Cygnus","Kepler","Halley"];
function pickBotDefs(){let p=[...BOT_NAMES];for(let i=p.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}return p.slice(0,BOT_COUNT).map(nm=>[nm])} // 8 bots; spawnFor golden-angle lanes place them
const BLD_COST={1:[50,0,0],2:[50,0,0],3:[50,150,0],4:[75,0,2],5:[75,0,1],6:[150,100,0],7:[25,0,0],8:[50,0,0],9:[75,0,0],10:[125,0,3],11:[175,50,0],12:[200,75,7],13:[100,50,4],14:[100,50,5],15:[100,50,6],16:[250,0,8],17:[250,0,10],18:[250,0,16],19:[200,200,9],20:[200,200,11],21:[250,50,15],22:[250,100,17],28:[300,100,12],29:[200,100,13],30:[250,150,14],31:[200,50,0],32:[150,25,19],33:[150,50,20],34:[150,75,0],35:[150,75,0],36:[250,100,21]}; // upgraded tiers at normal base cost; 4.5x/1.5x is upgrade-job only (UPGRADE_COST)
const UPGRADE={2:3,5:6,7:8,8:9,10:11,14:34,13:35},UPGRADE_COST={2:[225,225],5:[675,150],7:[225,0],8:[340,0],10:[790,75],14:[450,100],13:[400,100]}; // 4.5x mineral/1.5x gas, upgrade job ONLY
const TECH_COST={1:[50,0,[]],2:[75,0,[]],3:[100,25,[1]],4:[200,75,[2]],5:[150,75,[2]],6:[200,150,[4]],7:[400,200,[3,6]],8:[150,75,[5]],9:[300,250,[6,8,10]],10:[125,50,[1]],11:[300,400,[3,10]],12:[900,0,[7]],13:[500,500,[11,9]],14:[600,500,[7,9]],15:[200,100,[5]],16:[50,50,[1]],17:[600,300,[4,10]],19:[200,75,[2]],20:[250,100,[6]],21:[350,150,[4,5]]};

const KINETIC_ARC=80*Math.PI/180,LASER_ARC=80*Math.PI/180,DEF_ARC=120*Math.PI/180; /* fix370 Kinetic/Twin80 Laser80 Defense120 */
const ROCKET_ARC=120*Math.PI/180,ROCKET_LIFE=15; // parity client fix47: rocket launch head clamped +-120deg from launcher normal, life 15s fix55 parity client (range ~4125) // parity client: Kinetic/Twin/Laser +-80deg from slot outward normal, outside = no fire
function wrapAng(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function turretArcFor(id){return id===12?LASER_ARC:id===31?DEF_ARC:id===20?ROCKET_ARC:KINETIC_ARC} /* fix370 parity client arc source */
const MAG={10:[50,5],11:[80,5],31:[30,10]}; /* fix371 magazine parity client */
function magStateOf(p,i){let id=(p.slots||[])[i];if(!MAG[id])return null;p._mag=p._mag||[];let m=p._mag[i];
 if(!m||m.id!==id)m=p._mag[i]={id,ammo:MAG[id][0],reload:0};return m}
function magReadyOf(p,i){let m=magStateOf(p,i);return !m||(m.reload<=0&&m.ammo>0)}
function magSpendOf(p,i){let m=magStateOf(p,i);if(!m)return true;if(m.reload>0||m.ammo<=0)return false;if(--m.ammo<=0){m.ammo=0;m.reload=MAG[m.id][1]}return true}
function magTickOf(p,dt,effBySlot){for(let i=0;i<(p.slots||[]).length;i++){let m=magStateOf(p,i);if(m&&m.reload>0){let e=effBySlot&&effBySlot[i]!==undefined?effBySlot[i]:1;m.reload-=dt*Math.max(0,Math.min(1,e));if(m.reload<=0){m.reload=0;m.ammo=MAG[m.id][0]}}}}
function magPublic(p){if(Array.isArray(p.mag)&&!p._mag)return p.mag;return (p.slots||[]).map((id,i)=>{let m=MAG[id]?magStateOf(p,i):null;return m?[m.ammo,Math.round(m.reload*100)/100]:null})}
function slotGeomOf(p,i){ // parity client slotGeom: planet ring, or moon surface (orbit radius+180, slot ring 62, 120deg apart)
 if(isMoonIdx(p.moonSlots,i)){let ma=p.moonAng||0,or=radiusOf(p)+180,mx=p.x+Math.cos(ma)*or,my=p.y+Math.sin(ma)*or,rank=p.moonSlots.indexOf(i),a=ma+rank*6.283185307179586/3;
  return{x:mx+Math.cos(a)*62,y:my+Math.sin(a)*62,angle:a,cx:mx,cy:my,ring:62,moon:true}}
 let idx=[];for(let k=0;k<(p.slots||[]).length;k++)if(!isMoonIdx(p.moonSlots,k))idx.push(k);
 let rank=Math.max(0,idx.indexOf(i)),nn=Math.max(1,idx.length),ring=radiusOf(p)+14,a=-Math.PI/2+rank*6.283185307179586/nn+(p.rot||0);
 return{x:p.x+Math.cos(a)*ring,y:p.y+Math.sin(a)*ring,angle:a,cx:p.x,cy:p.y,ring,moon:false}}
function slotAngleOf(p,i){return slotGeomOf(p,i).angle}
function turretSlotInArc(p,aim,ids){for(let i=0;i<(p.slots||[]).length;i++){let id=p.slots[i];
 if(!ids.includes(id))continue;
 if(Math.abs(wrapAng(aim-slotAngleOf(p,i)))<=turretArcFor(id))return i}return -1} // exact weapon slot or -1: recoil/shot/cooldown ONLY on >=0
function turretInArc(p,aim,ids=[10,11,12]){return turretSlotInArc(p,aim,ids)>=0}
function rocketSlotOf(p,aim){let best=-1,bd=1e9;for(let i=0;i<(p.slots||[]).length;i++){if(p.slots[i]!==20)continue;let d=Math.abs(wrapAng(aim-slotAngleOf(p,i)));if(d<bd){bd=d;best=i}}return best} // nearest launcher, no arc gate
function rocketLaunchHeadOf(p,i,aim){let n=slotAngleOf(p,i),g=slotGeomOf(p,i),m=turretMuzzleOf(p,i,n);
 let d=Math.hypot(m.x-g.cx,m.y-g.cy),clear=(g.moon?48:radiusOf(p))+22;
 let maxArc=d>clear?Math.min(ROCKET_ARC,Math.PI-Math.asin(Math.min(1,clear/d))):Math.PI/2; // parity client: launch line clears owner disc
 return n+Math.max(-maxArc,Math.min(maxArc,wrapAng(aim-n)))}
function groundSinkOf(id,p,moon){let n=Math.max(1,(p.slots||[]).filter((v,i)=>!isMoonIdx(p.moonSlots,i)).length),ring=moon?62:radiusOf(p)+14,ss=Math.max(18,Math.min(30,6.283*(radiusOf(p)+14)/n-5)),sc=(ss/38)*(76/128);
 let tang=({10:24,11:23,12:24,20:30}[id]||30)*sc,surfR=moon?48:radiusOf(p),baseY=(id>=10&&id<=12)?52:50;
 let want=Math.sqrt(Math.max(120,surfR*surfR-tang*tang))-1.5;
 return Math.max(0,Math.min(24,(ring-baseY*sc)-want))} // parity client groundSink turret ids
function turretMuzzleOf(p,i,aim,advance){let n=Math.max(1,(p.slots||[]).filter((v,k)=>!isMoonIdx(p.moonSlots,k)).length),ss=Math.max(18,Math.min(30,6.283*(radiusOf(p)+14)/n-5)),sc=(ss/38)*(76/128);
 let g=slotGeomOf(p,i),a=g.angle,ring=g.ring,id=p.slots[i];
 // CALCULATED barrel MOUTH parity client: kinetic (0,-52), machine twin
 // mouths (-14,-46)/(+14,-46) alternate per shot, laser blue-orb centre (0,-44) fix121,
 // rocket nose (0,-56) in slot frame. Ball centre sprite (0,28).
 if(id===20){let rad=ring-groundSinkOf(20,p,g.moon)+56*sc;return{x:g.cx+Math.cos(a)*rad,y:g.cy+Math.sin(a)*rad}}
 let rad=ring-groundSinkOf(id,p,g.moon)-28*sc;
 let bx=g.cx+Math.cos(a)*rad,by=g.cy+Math.sin(a)*rad,tip=(id===12?72:id===11?46:52)*sc,lat=0;
 if(id===11){p._barrelSide=Array.isArray(p._barrelSide)?p._barrelSide:[];lat=(p._barrelSide[i]?14:-14)*sc;if(advance)p._barrelSide[i]=p._barrelSide[i]?0:1}
 return{x:bx+Math.cos(aim)*tip-Math.sin(aim)*lat,y:by+Math.sin(aim)*tip+Math.cos(aim)*lat,lat}}
function turretAimAngleOf(p,i,tx,ty){let n=Math.max(1,(p.slots||[]).filter((v,k)=>!isMoonIdx(p.moonSlots,k)).length),ss=Math.max(18,Math.min(30,6.283*(radiusOf(p)+14)/n-5)),sc=(ss/38)*(76/128);
 let g=slotGeomOf(p,i),a=g.angle,rad=g.ring-groundSinkOf(p.slots[i],p,g.moon)-28*sc,bx=g.cx+Math.cos(a)*rad,by=g.cy+Math.sin(a)*rad,aim=Math.atan2(ty-by,tx-bx);
 for(let k=0;k<4;k++){let m=turretMuzzleOf(p,i,aim,false);aim=Math.atan2(ty-m.y,tx-m.x)}return aim} // barrel mouth -> target point, parity client
function botWeaponInArc(b,aim){return ((countId(b.slots,10)||countId(b.slots,11))&&turretInArc(b,aim,[10,11]))||(countId(b.slots,12)&&turretInArc(b,aim,[12]))||(countId(b.slots,20)&&rocketSpikeReady(b))} // rocket: any aim direction, head clamped +-120deg // owned weapon exact arc, never another turret's arc
function hitMomentumDv(p,dx,dy,dmg,cap=2.5){let l=Math.hypot(dx,dy)||1,R=radiusOf(p);
 let dv=Math.min(cap,dmg*.038/Math.pow(Math.max(.6,R*R/2500),1.15));let rr=Math.hypot(p.x,p.y)||1;if(p.bot&&(dx*p.x+dy*p.y)/(l*rr)<0&&rr<1350)dv*=Math.max(.12,Math.min(1,(rr-680)/670));return{dvx:dx/l*dv,dvy:dy/l*dv}} // bot sunward impact capped
function planetMassOf(p){let R=radiusOf(p);return R*R/2500}
// Planet-planet contact, parity with client collidePlanets. Worker bots had
// NO collision: snapshots reset client tx/ty into interpenetration every
// sync, so discs stayed visually overlapped after the elastic bounce.
// fixedA: human planets are client-authoritative, bot takes full correction.
function landedBodyW(p){if(p.landed){let bd=SOLAR_BODIES.find(z=>z.name===p.landed);if(bd)return bd}let t=Date.now()/1000;for(let bd of SOLAR_BODIES){let bp=bodyPosOf(bd,t),per=240*Math.pow(bd.orbit/850,1.5),aa=bd.phase+6.283185307*(t/per),bvx=-Math.sin(aa)*6.283185307*bd.orbit/per,bvy=Math.cos(aa)*6.283185307*bd.orbit/per;if(Math.hypot(p.x-bp.x,p.y-bp.y)<bd.r+radiusOf(p)+90&&Math.hypot((p.vx||0)-bvx,(p.vy||0)-bvy)<90)return bd}return null} /* fix186 landed inference parity client, all planets */
function collidePair(a,b,h,fixedA,positionalOnly){
 let dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy),rr=radiusOf(a)+radiusOf(b);
 if(a.hp<=0||b.hp<=0)return 0;
 let pdx0=(Number.isFinite(b.px)?b.px:b.x)-(Number.isFinite(a.px)?a.px:a.x),
     pdy0=(Number.isFinite(b.py)?b.py:b.y)-(Number.isFinite(a.py)?a.py:a.y),pd0=Math.hypot(pdx0,pdy0);
 if(dd>=rr){ // swept relative segment crossed disc this sub-step: rewind to entry contact
  if(pd0<rr)return 0;let t=segCircleT(pdx0,pdy0,dx,dy,rr);if(t===null)return 0; // worker segCircleT centre-origin 5-arg; miss/graze = no contact, NEVER rewind/snap to rr
  let ax0=Number.isFinite(a.px)?a.px:a.x,ay0=Number.isFinite(a.py)?a.py:a.y,
      bx0=Number.isFinite(b.px)?b.px:b.x,by0=Number.isFinite(b.py)?b.py:b.y;
  a.x=ax0+(a.x-ax0)*t;a.y=ay0+(a.y-ay0)*t;b.x=bx0+(b.x-bx0)*t;b.y=by0+(b.y-by0)*t;
  dx=b.x-a.x;dy=b.y-a.y;dd=Math.hypot(dx,dy)}
 let nx,ny;
 if(dd<rr*.6&&pd0>0.001){nx=pdx0/pd0;ny=pdy0/pd0;dd=dx*nx+dy*ny} // signed: centre-crossed pen includes overshoot, deep/centre crossed: expel entry side, no normal flip-through
 else if(dd>0.001){nx=dx/dd;ny=dy/dd}
 else{let rvx0=b.vx-a.vx,rvy0=b.vy-a.vy,rl=Math.hypot(rvx0,rvy0);
  if(rl>0.001){nx=-rvx0/rl;ny=-rvy0/rl}else{nx=1;ny=0}dd=0}
 let invA=1/Math.sqrt(planetMassOf(a)),invB=1/Math.sqrt(planetMassOf(b)),invSum=invA+invB; // compressed sqrt collision mass max 3:1 parity client; impulse uses real shares even fixedA (was bot dv=(1+e)*impact regardless of mass)
 /* fix186 parity client: landed anchored vs soft bump, hard crash detaches when would-be landed dv=(1+e)*impact*invLand/invSum>=15; both landed same planet = tangential de-overlap only, no drift */
 let _lbA=landedBodyW(a),_lbB=landedBodyW(b);
 let _vn0=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny,_imp0=_vn0<0?-_vn0:0,_e0=_imp0>8?.22:_imp0>2?.08:0;
 let _detA=!!_lbA&&(1+_e0)*_imp0*invA/invSum>=15,_detB=!!_lbB&&(1+_e0)*_imp0*invB/invSum>=15;
 if(_detB)b.landed=null;if(_detA&&!fixedA)a.landed=null;
 if(_lbA&&_lbA===_lbB&&!_detA&&!_detB&&a.landed===_lbA.name&&b.landed===_lbB.name)return 0; /* fix368 parity binary landing: two attached Earths locked at respective normals, no tangential slide/push; detach only momentum dv>=15 */
 let _anchB=!!_lbB&&!_detB;
 let posInvA=fixedA?0:invA,posInvB=_anchB?0:invB,posSum=posInvA+posInvB;if(posSum<=0){posInvB=invB;posSum=posInvB} /* fix185/186 human fixed or landed bot anchored: other takes full separation */
 let corr=Math.min(rr+0.02-dd,Math.max(4,(positionalOnly?180:420)*(h||1/30)))/posSum; // deep separation rate-capped ~780px/s, no teleport
 a.x-=nx*corr*posInvA;a.y-=ny*corr*posInvA;b.x+=nx*corr*posInvB;b.y+=ny*corr*posInvB;
 let rvx=b.vx-a.vx,rvy=b.vy-a.vy,vn=rvx*nx+rvy*ny,impact=vn<0?-vn:0,jn=0;
 if(vn<0&&!(a.bumpCd>0)&&!(b.bumpCd>0)){let e=vn<-8?.22:vn<-2?.08:0; // softened restitution parity client
  jn=-(1+e)*vn/invSum; /* fix159 impulse shared inverse mass parity */ // fixed human: bot alone must cancel+bounce (shared invSum left bot still closing vx=-11.7 at impact30)
  let dvCap=Math.max(16,impact*.75),dvMax=Math.max(jn*invA,jn*invB);if(dvMax>dvCap)jn*=dvCap/dvMax; // cap still cancels closing velocity, parity client
  let dax=-jn*invA*nx,day=-jn*invA*ny,dbx=jn*invB*nx,dby=jn*invB*ny;
  if(_anchB&&!fixedA){let _dv=-(1+e)*vn,_cap2=Math.max(16,impact*1.25);if(Math.abs(_dv)>_cap2)_dv=Math.sign(_dv)*_cap2;dbx=0;dby=0;dax=-_dv*nx;day=-_dv*ny} /* fix186 landed bot anchored: attacker alone bounces */
  else if(fixedA&&!_detA){let _dv=-(1+e)*vn,_cap2=Math.max(16,impact*1.25);if(Math.abs(_dv)>_cap2)_dv=Math.sign(_dv)*_cap2;dax=0;day=0;dbx=_dv*nx;dby=_dv*ny} /* fix185 bot alone cancels closing vs fixed/landed human; fix186 detach crash = shared impulse, client detaches */
  else if(fixedA){dax=0;day=0} /* detach: human client-authoritative takes its dv locally, bot keeps shared dbx/dby */
  for(let[q,dx2,dy2]of[[a,dax,day],[b,dbx,dby]]){let r=Math.hypot(q.x,q.y)||1;if(r<1350){let ux=q.x/r,uy=q.y/r,c=dx2*ux+dy2*uy;
    if(c<0){let f=Math.max(.15,Math.min(1,(r-680)/670));dx2-=ux*c*(1-f);dy2-=uy*c*(1-f)}}{q.vx+=dx2;q.vy+=dy2}} // instant bounce, sunward softened, human fixedA untouched
  a.bumpCd=b.bumpCd=.18}
 if(!positionalOnly){
  rvx=b.vx-a.vx;rvy=b.vy-a.vy;
  let txv=-ny,tyv=nx,vt=rvx*txv+rvy*tyv;
  if(Math.abs(vt)>0.001){
   let load=jn+(1/invSum)*6*Math.max(0,h||0);
   let jt=Math.max(-0.15*load,Math.min(0.15*load,-vt*0.12/invSum));
   let jtMax=Math.max(Math.abs(jt)*invA,Math.abs(jt)*invB);if(jtMax>6)jt*=6/jtMax;
   if(!fixedA){a.vx-=jt*invA*txv;a.vy-=jt*invA*tyv}if(!_anchB){b.vx+=jt*invB*txv;b.vy+=jt*invB*tyv}}} // instant friction parity client; fix185/186 fixed/landed no friction drag
 return impact}
const COLLECTOR_RANGE=3800; /* fix213 collector buff: gain x1.5, range 3400->3800 (crowded sun in real multiplayer made fuel hard to get) */
function collectorGainBase(d){if(!Number.isFinite(d)||d>=COLLECTOR_RANGE)return 0;
 if(d>2800)return 1.5*Math.exp((2800-d)/592)*Math.max(0,(3800-d)/1000); // taper beyond Mercury: 2800=1.5, 3100=0.63, 3400=0.22, 3800=0
 const A=[[2800,1.5],[2400,2.85],[2150,3.9],[2000,4.5],[1900,8.55],[1750,11.7],[1600,16.05],[1500,18.75]]; /* fix213 x1.5 */ // 2800 break-even; r<=2000 anchors = old curve (2000:3.0 1900:5.7 1750:7.8 1600:10.7 1500:12.5), no silent inner buff
 if(d<=1500)return 18.75;for(let i=0;i<A.length-1;i++){let a=A[i],b=A[i+1];if(d<=a[0]&&d>=b[0])return Math.exp(Math.log(a[1])+(Math.log(b[1])-Math.log(a[1]))*(a[0]-d)/(a[0]-b[0]))}return 1} // taper beyond Mercury orbit: 3100=0.29, 3400=0 // global buff3 parity rate>range
function collectorGain(d){return collectorGainBase(d)*1.1} /* fix370 Collector rate +10% at every distance; outer range 3800 unchanged, full-power collection radius 2946->about 2979 */
function fuelDrainOf(p){return 1}function fuelCapSecondsOf(p){return (1800+180*Math.max(0,Math.min(15,(p.slots||[]).length||5)-5))}function fuelCapOf(p){return fuelCapSecondsOf(p)*fuelDrainOf(p)} // parity client 30min@5 slots -> 60min@15
function planetStrength(p){let tur=countId(p.slots,10)+countId(p.slots,11)*2+countId(p.slots,12)*2;return (p.hp||0)/1000+tur*.45+builtCount(p.slots)*.08+((p.tech||[]).length)*.04}
function sunOccludes(x1,y1,x2,y2){let dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,-(x1*dx+y1*dy)/l2));return Math.hypot(x1+t*dx,y1+t*dy)<SUN_R+20}

// ===== Bot minimum competence parity client: gun+thruster+collect+upgrade+tech
const BOT_WISH=[[7,1],[2,1],[1,1],[7,2],[5,1],[4,1],[17,1],[10,1],[4,2], /* fix139 Turbine/Extractor/Lab/Turbine/Mass Converter(5th)/Gas Condenser(6th)/Thruster(7th): Thruster in first 5 deadlocked slot growth */[14,1],[18,1],[20,1] /* fix226 Battery before Collector/Rocket Launcher: charge charges before collector deficit */,[13,1],[16,1],[12,1],[19,1],[30,1],[29,1],[22,1],[28,1],[32,1],[15,1],[33,1],[21,1],[36,1],[7,3],[2,2],[10,2],[18,2],[5,2],[12,2],[17,2],[14,2],[16,2],[7,4],[2,3],[10,3]]; // battery->rocket launcher early, fighter factory before mining: bots must field interceptable rockets/drones
const BOT_TECH_SEQ=[1,2,10,3,16,19,5,4,6,7,11,8,9,13,14,12,15,20,17,21]; /* fix137 Thrusters tech third parity client */ // rockets right after lasers, mining/fighter before shields/geo/gravity
function botCountTier(b,id){let n=countId(b.slots,id),t=id;while(UPGRADE[t]){t=UPGRADE[t];n+=countId(b.slots,t)}return n}
function botUpgradeWant(b){b.upg=b.upg||[];if(b.upgFrom)return 0;
 for(let from of[7,10,2,8,5,14]){if(countId(b.slots,from)&&!b.upg.includes(from))return from}return 0}
function botEconomyTick(b,h,eff,sunDist){
 b.researchCd=Math.max(0,(b.researchCd||0)-h);
 if(countId(b.slots,1)&&b.researchCd<=0&&(!b.tech.includes(10)||countId(b.slots,17))){
  for(let tid of BOT_TECH_SEQ){ /* fix180 save minerals for Thruster build once tech10 known: other research starved it past star-crash */
   if(b.tech.includes(tid))continue;
   if(tid===10&&!countId(b.slots,4))break; /* fix226 Gas Condenser built before Thrusters research */
   if(tid===11&&!batteryCountOf(b.slots))break; /* fix226 Battery built before Rockets research (700-charge spike) */
   let t=TECH_COST[tid];if(!t||!t[2].every(x=>b.tech.includes(x)))continue;
   if(b.min>=t[0]+30&&b.gas>=t[1]){b.min-=t[0];b.gas-=t[1];b.tech.push(tid);b.researchCd=18}
   break}}
 let empty=b.slots.indexOf(0),reserve=builtCount(b.slots)<5?10:40;
 if(empty<0&&energyCapOf(b.slots,b.x,b.y,b.hp,b.moonSlots)<energyUseOf(b.slots,b.moonSlots,sunDist)&&!b.upgFrom&&countId(b.slots,7)&&!(b.upg||[]).includes(7)){let c=UPGRADE_COST[7];if(b.min>=c[0]+reserve){b.min-=c[0];b.upgFrom=7;b.upgLeft=40}} /* fix226 slot-full deficit: upgrade turbine, else proceed (no deadlock) */
 if(empty>=0&&(b.fuel??1800)<600&&!countId(b.slots,18)&&b.tech.includes(16)){let bc=BLD_COST[18];if(bc&&b.min>=bc[0]&&b.gas>=bc[1]){b.min-=bc[0];b.gas-=bc[1];b.slots[empty]=18;return}} /* fix179 bot fuel-death reset safeguard: emergency Collector before 30min fuel expiry (audit: resets were death/fuel, no accidental reset path) */
 let upFrom=botUpgradeWant(b),saving=upFrom&&b.min>UPGRADE_COST[upFrom][0]*.55&&(b.gas>=UPGRADE_COST[upFrom][1]*.5||countId(b.slots,4)>0);
 b.saveT=saving?(b.saveT||0)+h:0;if(b.saveT>240){saving=false;b.saveT=0}
 if(empty>=0){
  let r=Math.hypot(b.x,b.y);
  if(eff<.7&&(botCountTier(b,7)<4||eff<.45)){
   let eid=(b.tech.includes(8)&&r<1500&&countId(b.slots,16)<2)?16:7,tier=eid;
   while((b.upg||[]).includes(tier)&&UPGRADE[tier])tier=UPGRADE[tier];
   let bc=BLD_COST[tier];
   if(bc&&b.min>=bc[0]+10&&b.gas>=bc[1]){b.min-=bc[0];b.gas-=bc[1];b.slots[empty]=tier}
   return}
  {let capE=energyCapOf(b.slots,b.x,b.y,b.hp,b.moonSlots),useE=energyUseOf(b.slots,b.moonSlots,sunDist);
   let nx=null;for(let [id,n] of BOT_WISH){if(botCountTier(b,id)>=n)continue;let wb=BLD_COST[id];if(wb&&wb[2]>0&&!b.tech.includes(wb[2])&&![4,5,17].includes(id))continue;nx=id;break}
   let nxUse=nx?({1:30,2:30,4:40,5:50,10:10,12:20,15:40,17:20,18:100,22:60,28:60,29:40,30:40,32:50,33:40}[nx]||0):0;
   /* fix226 cover power shortage before adding consumers: generation must cover use+next consumer (2 turbines=150, core use=150, Thruster+20 was eff.882/gas.926). Slot-full: upgrade turbine; cannot afford/upgrade: fall through, no deadlock. */
   if(nx&&![7,14,16,21].includes(nx)&&capE<useE+nxUse){
    if(botCountTier(b,7)<4){let tier=7;while((b.upg||[]).includes(tier)&&UPGRADE[tier])tier=UPGRADE[tier];let bc=BLD_COST[tier];if(bc&&b.min>=bc[0]+reserve&&b.gas>=bc[1]){b.min-=bc[0];b.gas-=bc[1];b.slots[empty]=tier}return}
    if(!b.upgFrom&&countId(b.slots,7)&&!(b.upg||[]).includes(7)){let c=UPGRADE_COST[7];if(b.min>=c[0]+reserve){b.min-=c[0];b.upgFrom=7;b.upgLeft=40;return}}}}
  for(let [id,n] of BOT_WISH){
   if(botCountTier(b,id)>=n)continue;
   if(id===17&&!countId(b.slots,4))return; /* fix226 condenser before thruster, hard guard */
   if(id===20&&!batteryCountOf(b.slots))return; /* fix226 battery before rocket launcher, hard guard */
   let tier=id;while((b.upg||[]).includes(tier)&&UPGRADE[tier])tier=UPGRADE[tier];
   let wb=BLD_COST[tier];if(!wb)continue;
   if(wb[2]>0&&!b.tech.includes(wb[2])){if(id===4||id===5||id===17)return;continue} /* fix137 reserve Thruster slot parity client */
   if(id===12&&!(b.tech.includes(3)&&b.tech.includes(6)&&b.tech.includes(7)))continue;
   if(id===18&&energyCapOf(b.slots,b.x,b.y,b.hp)-energyUseOf(b.slots,b.moonSlots,sunDist)<40&&botCountTier(b,7)<3){
    let tt=7;while((b.upg||[]).includes(tt)&&UPGRADE[tt])tt=UPGRADE[tt];
    let bc=BLD_COST[tt];if(b.min>=bc[0]+reserve&&b.gas>=bc[1]){b.min-=bc[0];b.gas-=bc[1];b.slots[empty]=tt}
    return}
   if(saving&&![1,2,4,5,7,10,14,17,18,20,30].includes(id))return; /* fix180 core extractor/lab exempt: saving blocked them 240s, bots star-crashed before Thruster, stuck A1 band */
   let bc=BLD_COST[tier];
   if(b.min>=bc[0]+reserve&&b.gas>=bc[1]){b.min-=bc[0];b.gas-=bc[1];b.slots[empty]=tier}
   return}}}
function botPeriapsis(b){let x=b.x,y=b.y,vx=b.vx,vy=b.vy,min=Math.hypot(x,y);for(let i=0;i<56;i++){let r=Math.hypot(x,y)||1,k=-gravG(r)/(r*MOMENTUM_INERTIA);vx+=k*x*.25;vy+=k*y*.25;x+=vx*.25;y+=vy*.25;min=Math.min(min,Math.hypot(x,y));if(min<SUN_R+radiusOf(b))break}return min}
function bumpKick(p,dvx,dvy){let r=Math.hypot(p.x,p.y)||1;if(r<1350){let ux=p.x/r,uy=p.y/r,c=dvx*ux+dvy*uy;if(c<0){let f=Math.max(.15,Math.min(1,(r-680)/670));dvx-=ux*c*(1-f);dvy-=uy*c*(1-f)}}queueKick(p,dvx,dvy)} // collision shove sunward-softened near sun, smooth tau .18, parity client
function queueKick(p,dvx,dvy){if(!p||!Number.isFinite(dvx)||!Number.isFinite(dvy))return;p._kickX=(p._kickX||0)+dvx;p._kickY=(p._kickY||0)+dvy} // smooth impulse tau .18s, total dv preserved, no jump
function applyKick(p,dt){if(!p||(!p._kickX&&!p._kickY))return;let f=1-Math.exp(-dt/.18),ax=p._kickX*f,ay=p._kickY*f;p.vx+=ax;p.vy+=ay;p._kickX-=ax;p._kickY-=ay;if(Math.hypot(p._kickX,p._kickY)<.001){p._kickX=0;p._kickY=0}}
function botRecoil(b,ang,dv){let r=Math.hypot(b.x,b.y)||1,f=1;if((-Math.cos(ang)*b.x-Math.sin(ang)*b.y)/r<0&&r<1350)f=Math.max(.12,Math.min(1,(r-680)/670));let k=dv*.65/Math.pow(Math.max(.6,planetMassOf(b)),.8)*f;queueKick(b,-Math.cos(ang)*k,-Math.sin(ang)*k)} // only on actual spawned shot, smooth
function sunPeaceFire(b,aim,recoilDv){if(!recoilDv)return true;let r=Math.hypot(b.x,b.y);if(r>=1450)return true;if(r<1000)return false;
 let aimRadial=(Math.cos(aim)*b.x+Math.sin(aim)*b.y)/r,lim=recoilDv>=2?(r-1000)/450*.6:(r-1000)/300*.8;return aimRadial<=lim} // peaceful near sun parity client
function botNavWant(b,eff,battleWant,stance){
 if(!countId(b.slots,17)||b.gas<=0)return null;
 let r=Math.hypot(b.x,b.y)||1,ux=b.x/r,uy=b.y/r;
 let vr=b.vx*ux+b.vy*uy,vt=-b.vx*uy+b.vy*ux;
 let cap=fuelCapOf(b),frac=(b.fuel??cap)/cap;
 if(b.collect===1){if(frac>.85||b.hp<300||b.gas<8)b.collect=2}
 else if(b.collect===2){if(r>3200)b.collect=0}
 else if(countId(b.slots,18)&&b.tech.includes(16)&&frac<.55&&b.hp>350&&b.gas>30&&eff>=.65&&collectorGain(2600)*countId(b.slots,18)*eff>=fuelDrainOf(b)*.95)b.collect=1;
 let targetR=null;
 if(r<SUN_R+radiusOf(b)+160||(r<1000&&vr<-24)||botPeriapsis(b)<SUN_R+radiusOf(b)+(b.collect===1?55:190)){targetR=1500;if(b.collect===1)b.collect=2;b.stance='sun-escape'}
 else if(stance==='flee'&&battleWant)return battleWant;
 else if(b.collect===1){
  let need=(fuelDrainOf(b)/(countId(b.slots,18)*Math.max(.3,eff))+.15)*(frac<.2?1.8:frac<.35?1.35:1);targetR=1900; // fix78 fallback deepest searched (was comment-swallowed: eff collapse = no target, drain to death)
  for(let rr=3200;rr>=1900;rr-=10){if(collectorGain(rr)>=need){targetR=rr;break}} // outermost sufficient radius: dive only to ~Mercury orbit/break-even, not deep sun (fix79: body was comment-swallowed, loop dead)
  b.stance='collect'}
 else if(b.collect===2){targetR=3400;b.stance='collect-return'}
 else if(battleWant){if(r<1400){let inw=-(battleWant[0]*ux+battleWant[1]*uy);if(inw>0){battleWant=[battleWant[0]+ux*inw,battleWant[1]+uy*inw];if(Math.hypot(battleWant[0],battleWant[1])<.25)targetR=1500;else return battleWant}else return battleWant}else return battleWant}
 else if(countId(b.slots,33)&&b.tech.includes(20)&&!(b._sampleCd>Date.now())){b.specialRes=b.specialRes||{};let _cands=SOLAR_BODIES.filter(bd=>bd.orbit<=16000&&(b.specialRes[bd.res]||0)<5).sort((a,c)=>Math.abs(a.orbit-r)-Math.abs(c.orbit-r));let bd=_cands[0];
  if(bd){let bp=bodyPosOf(bd,Date.now()/1000),per=240*Math.pow(bd.orbit/850,1.5),aa=bd.phase+6.283185307*((Date.now()/1000)/per),bvx=-Math.sin(aa)*6.283185307*bd.orbit/per,bvy=Math.cos(aa)*6.283185307*bd.orbit/per;let dx=bp.x-b.x,dy=bp.y-b.y,dd=Math.hypot(dx,dy)||1;b.stance='sample-'+bd.name;
   if(dd<2800){let nx=-dx/dd,ny=-dy/dd,sx=bp.x+nx*(bd.r+radiusOf(b)),sy=bp.y+ny*(bd.r+radiusOf(b));let ap=Math.min(46,Math.max(7,(dd-bd.r-radiusOf(b))*.05));let dvx=bvx+(sx-b.x)/Math.max(dd,1)*ap-b.vx,dvy=bvy+(sy-b.y)/Math.max(dd,1)*ap-b.vy;let dl=Math.hypot(dvx,dvy);if(dl>3)return[dvx/dl,dvy/dl,Math.min(1,dl/34)];return null} /* fix189 worker bot landing approach velocity-matched */
   targetR=bd.orbit}else targetR=r>2350?1750:r<1080?1450:r}
 else{ // expedition parity client: role-staggered gas-farm/explore, was dive r1750 never belt/planets
  let _role=(b.name.charCodeAt(0)+b.name.length)%3;
  if(b.expedition&&(frac<.35||b.hp<350||b.gas<15))b.expedition=null;
  if(!b.expedition&&_role>0&&frac>.5&&b.hp>450&&b.gas>40&&eff>=.65){
   if(_role===1&&countId(b.slots,4)&&b.gas<350)b.expedition='gas';
   else if(_role===2&&SOLAR_BODIES.some(bd=>bd.orbit<=15000&&!(b.disc||[]).includes(bd.name)))b.expedition='explore'}
  if(b.expedition==='gas'){if(b.gas>750)b.expedition=null;else{targetR=BELT_R;b.stance='gas-farm'}}
  else if(b.expedition==='explore'){let _und=SOLAR_BODIES.filter(bd=>bd.orbit<=15000&&!(b.disc||[]).includes(bd.name)).sort((a2,b2)=>Math.abs(a2.orbit-r)-Math.abs(b2.orbit-r));
   if(!_und.length)b.expedition=null;else{targetR=_und[0].orbit;b.stance='explore-'+_und[0].name}}
  if(targetR===null){if(r>2350)targetR=1750;else if(r<1080)targetR=1450;else if(Math.abs(vr)>22)targetR=r}}
 if(targetR===null)return null;
 let dir=vt>=0?1:-1;
 let vc=circVel(r)*Math.sqrt(2*targetR/(r+targetR)); // Hohmann transfer, parity client
 let radial=Math.max(-18,Math.min(18,(targetR-r)*.12));
 let dvx=-uy*dir*vc+ux*radial-b.vx,dvy=ux*dir*vc+uy*radial-b.vy;
 let dl=Math.hypot(dvx,dvy);if(dl<(b._navOn?3.5:8)){b._navOn=false;return null}b._navOn=true; // deadband hysteresis parity client
 return[dvx/dl,dvy/dl,Math.min(1,dl/40)]}

function botNavSlew(b,want,dt){ // parity client: thrust direction slew <=1.5rad/s, no instant reversal at full spool
 if(!want){b._navPow=Math.max(0,(b._navPow||0)-dt*2);return null}
 let ang=Math.atan2(want[1],want[0]);
 if(b._navAng===undefined||(b._navPow||0)<=0)b._navAng=ang;
 let d=wrapAng(ang-b._navAng),maxTurn=1.5*dt;
 b._navAng+=Math.max(-maxTurn,Math.min(maxTurn,d));
 b._navPow=Math.min(1,(b._navPow||0)+dt*2);
 return[Math.cos(b._navAng),Math.sin(b._navAng),(want[2]||1)*b._navPow*Math.max(.35,Math.cos(d/2))]}
function freshBot(name,a,r,team=-1){
 let x=Math.cos(a)*r,y=Math.sin(a)*r;
 return{bot:true,name,x,y,vx:-Math.sin(a)*circVel(r),vy:Math.cos(a)*circVel(r),
  hp:1000,team,slots:Array(5).fill(0),min:110+((name.charCodeAt(0)*37)%90),gas:18+((name.charCodeAt(1)*29)%35),researchCd:(name.charCodeAt(0)*7)%61,
  tech:[],upg:[],mass:15626,batteryCharge:0,rot:Math.random()*6,fuel:1800,score:580,battleScore:0,discScore:0,disc:[],specialRes:{},moonSlots:[],moonAng:null,labUp:[],upgChoice:{},upgFrom:0,upgTo:0,upgLeft:0,research:0,researchLeft:0,shieldOn:false,landed:null,aimAng:null,aimPoint:null,targetName:null,satLife:[],mineDrones:[],fightDrones:[],spool:0,thrX:0,thrY:0,stance:'truce',fireCd:0,burst:0}; /* fix187 complete fresh fields: respawn Object.assign retained discScore/moon buildings/upgrades absent here */
}
function freshBots(){let names=pickBotDefs().map(d=>d[0]),placed=[];
 return names.map((nm,i)=>{let sp=spawnFor(i,placed,i*2.1+1.3);let b=freshBot(nm,sp.angle,sp.radius,i%3);placed.push(b);return b})}

// fix98 Sirius authoritative match (Worker): ephemeris parity client fix96.
const SIR_DUR=3600,SIR_ROT=1500,SIR_SCALE=50000/15500,SIR_SEP=40000,SIR_STAR_R=1677,SIR_FAR=40000; /* fix145 sep/boundary36000 closing to20500 fix167 */ /* fix128 Sirius Assault match 60 minutes; fix127 boundary 50000 like Arena, fixed separation, rotation kept */
const SIR_BODY_DEF=[['Mercury',7033,452,75],['Venus',11383,581,90],['Mars',15825,516,120]]; /* fix145 A1-A3/B1-B3 */
const SIR_ANCHOR_DEF=[['Aegis',3871,300],['Lance',3226,420],['Crown',2581,600]]; /* fix133 progression inward: Aegis outer, Lance middle, Crown inner; base seconds at 1x */
const SIR_BANDS=[[4950,9115],[9115,13651],[13651,18000]]; /* fix145 affine widths4165/4536/4349 parity client */
const SIR_ANCHOR_W=[100,200,300]; /* fix133 timeout tiebreak weights outer-to-inner, max total 600 */
const SIR_SPAWN_R=[4200,4800];
const SIR_CLOSE_T=2700,SIR_CLOSE_END=2880;
function sirCloseU(mt){let u=Math.max(0,Math.min(1,((mt||0)-SIR_CLOSE_T)/180));return u*u*(3-2*u)}
function sirSepAt2(mt){return 40000+(20500-40000) /* fix167 less closing parity client: sep20500, A3/B3 band gap2086 */*sirCloseU(mt)}
function sirFarAt(mt){return sirSepAt2(mt)}
function sirOrbitR(idx,mt){return idx===2?15825+(7033-15825)*sirCloseU(mt):SIR_BODY_DEF[idx][1]}
function sirBand(idx,mt){if(idx!==2)return SIR_BANDS[idx];let r=sirOrbitR(2,mt);return[r-4349/2,r+4349/2]}
function sirExplodedIdx(idx,mt){return idx<2&&(mt||0)>=SIR_CLOSE_T}
function sirOmega(r){return 6.283185307/(240*Math.pow((r/SIR_SCALE)/850,1.5))}
let _sirA3Int=null;function sirA3Integral(mt){if(!_sirA3Int){_sirA3Int=[0];for(let i=1;i<=180;i++){let r0=sirOrbitR(2,SIR_CLOSE_T+i-1),r1=sirOrbitR(2,SIR_CLOSE_T+i);_sirA3Int.push(_sirA3Int[i-1]+(sirOmega(r0)+sirOmega(r1))/2)}}
 if(mt<=SIR_CLOSE_T)return 0;if(mt>=SIR_CLOSE_END)return _sirA3Int[180]+sirOmega(7033)*(mt-SIR_CLOSE_END);
 let x=mt-SIR_CLOSE_T,i=Math.floor(x),f=x-i;return _sirA3Int[i]+(_sirA3Int[i+1]-_sirA3Int[i])*f}
function sirPhaseOf(charge){return charge>=480?3:charge>=180?2:1}
function sirNovaActive(mt){return ((mt%30)+30)%30<6} /* fix179 Crown P3 nova every30s */
function sirMassFactor(mass){let f=Math.log(Math.max(15626,mass||15626)/15626)/Math.log(271854/15626);return 1+2*Math.max(0,Math.min(1,f))} /* 1x spawn mass -> 3x max mass, log scale */
function sirTeamPower(list){let c=[...list].sort((a,b)=>b-a),t=0;for(let i=0;i<c.length;i++)t+=c[i]*Math.pow(.5,i);return Math.min(4,t)} /* diminishing teammates, cap 4x */
function sirTotalsOf(st){let tot=[0,0],per=[[],[]];for(let team=0;team<2;team++)for(let k=0;k<3;k++){let an=st.anchors.find(a=>a.star===1-team&&a.kind===k);let pr=an?(an.destroyed?1:Math.max(0,Math.min(1,an.prog||0))):0;per[team].push(pr);tot[team]+=SIR_ANCHOR_W[k]*pr}return{totals:tot,perAnchor:per}} /* weighted anchor progress on ENEMY anchors */
function sirFieldFactor(planets,team,x,y,mt){if(!planets||(team!==0&&team!==1))return 1;let own=false,enemy=false;for(let bd of planets){if(bd.owner!==0&&bd.owner!==1)continue;let i=sirBodyIdx(bd.name);if(sirExplodedIdx(i,mt||0))continue;let band=sirBand(i,mt||0);if(!band)continue;let st=sirStarAt(bd.sys,mt||0),d=Math.hypot(x-st.x,y-st.y);if(d>=band[0]&&d<=band[1]){if(bd.owner===team)own=true;else enemy=true}}return enemy&&!own?.7:1} /* -30% power in enemy band, cancelled in own band, never stacks */
function sirSpawnSafe(team,mt,cands){ /* fix190 spawn orbit safety: enemy star accel is ~23% of own at spawn belt, plain circular velocity decays into mother star (audit: 1720/1728 spawns hit star <600s no-thrust, worst 146s). Forward-simulate top candidates 300s exact two-star gravity, pick velocity (tangential scale + radial) maximizing periapsis, penalize leaving home system. Audit best periapsis >=2612 (935 above surface), maxD ~4900 pre-closing. */
 let stars=[];for(let i=0;i<=300;i++)stars.push([sirStarAt(0,mt+i),sirStarAt(1,mt+i)]);
 let s0=stars[0][team],best=null,bestSafe=null;
 for(let c of cands)for(let vs of[.95,1,1.05,1.1])for(let rad of[-.12,0,.12]){
  let v=sirCirc(c.r)*vs,x=c.x,y=c.y,vx=s0.vx-Math.sin(c.a)*v+Math.cos(c.a)*v*rad,vy=s0.vy+Math.cos(c.a)*v+Math.sin(c.a)*v*rad,minD=1e18,maxD=0;
  for(let i=0;i<300;i++){let gx=0,gy=0;for(let tm=0;tm<2;tm++){let st=stars[i][tm],dx=st.x-x,dy=st.y-y,d=Math.hypot(dx,dy)||1,k=SIR_SCALE*gravG(Math.max(d/SIR_SCALE,1500))/(d*MOMENTUM_INERTIA);gx+=k*dx;gy+=k*dy}
   vx+=gx;vy+=gy;x+=vx;y+=vy;
   for(let tm=0;tm<2;tm++){let st=stars[i+1][tm],d=Math.hypot(x-st.x,y-st.y);if(d<minD)minD=d;if(tm===team&&d>maxD)maxD=d}
   if(minD<SIR_STAR_R+300)break}
  /* fix219 safety is a threshold, not the objective: maximizing periapsis (up to 3800) swamped separation (max 108) and packed every Earth into the same safest arc. Among spawns with periapsis>=2300 (623 above the surface) separation decides, periapsis only tie-breaks. */
  let score=(c.score||0)+Math.min(minD,3000)*.25-Math.max(0,maxD-8500)*.5;
  let cand={score,x:c.x,y:c.y,vx:s0.vx-Math.sin(c.a)*v+Math.cos(c.a)*v*rad,vy:s0.vy+Math.cos(c.a)*v+Math.sin(c.a)*v*rad,spawnR:c.r,peri:Math.round(minD)};
  if(minD>=2300&&(!bestSafe||score>bestSafe.score))bestSafe=cand;
  if(!best||cand.peri>best.peri||(cand.peri===best.peri&&score>best.score))best=cand}
 return bestSafe||best}
function sirSpawnPick(team,mt,others){let s=sirStarAt(team,mt),cands=[];for(let k=0;k<72;k++){let a=k/72*6.283185307+team*1.3;for(let r of[4200,4500,4800]){let x=s.x+Math.cos(a)*r,y=s.y+Math.sin(a)*r,minD=1e18,minE=1e18;for(let o of others||[]){if(!o||o.hp<=0)continue;let d=Math.hypot(x-o.x,y-o.y);if(d<minD)minD=d;if(o.team!==team&&d<minE)minE=d}cands.push({x,y,r,a,score:Math.min(minE,9000)*2+Math.min(minD,9000)})}}cands.sort((p,q)=>q.score-p.score);return sirSpawnSafe(team,mt,[...cands.slice(0,24),...cands.filter((c,i)=>i%6===0)]) /* spread candidates: furthest sector can be the unsafe sector */} /* furthest-from-Earths top24, then fix190 orbit-safety sim picks position+velocity: anti spawn-camp AND no soon star crash */
const SIR_NAMES=['Sirius A','Sirius B'];
function sirBodyIdx(n){let k=parseInt(String(n).slice(1));return k>=1&&k<=3?k-1:SIR_BODY_DEF.findIndex(d=>d[0]===n)}
function sirSepAt(mt){return sirSepAt2(mt)}
function sirStarAt(team,mt){let sep=sirSepAt(mt),a=6.283185307*mt/SIR_ROT+(team?0:Math.PI);
 let x=Math.cos(a)*sep/2,y=Math.sin(a)*sep/2,sep2=sirSepAt(mt+1),a2=6.283185307*(mt+1)/SIR_ROT+(team?0:Math.PI);
 return{x,y,vx:Math.cos(a2)*sep2/2-x,vy:Math.sin(a2)*sep2/2-y,sep,ang:a}}
function sirStarDist(x,y,mt){let d=1e18;for(let t=0;t<2;t++){let s=sirStarAt(t,mt||0);d=Math.min(d,Math.hypot(x-s.x,y-s.y))}return d}
function sirFreshV(v){return v&&(!v.slots||v.slots.every(x=>!x))&&(v.mass||15626)<=16000&&(!v.tech||v.tech.length===0)} /* fix260 */
function sirEnemyBelt(x,y,team,mt){if(team!==0&&team!==1)return false;let o=sirStarAt(team,mt),e=sirStarAt(1-team,mt);return Math.hypot(x-o.x,y-o.y)>10000&&Math.hypot(x-e.x,y-e.y)<6000} /* fix260 fresh planet in enemy belt = spawn bug */
function sirAccel(x,y,mt,inertia){let gx=0,gy=0;for(let t=0;t<2;t++){let s=sirStarAt(t,mt||0),dx=s.x-x,dy=s.y-y,d=Math.hypot(dx,dy)||1,k=SIR_SCALE*gravG(Math.max(d/SIR_SCALE,1500))/(d*(inertia||1));gx+=k*dx;gy+=k*dy}return[gx,gy]}
function sirCirc(r){return Math.sqrt(SIR_SCALE*gravG(Math.max(r/SIR_SCALE,1500))*r/MOMENTUM_INERTIA)}
function sirBodyAt(sys,i,mt){let d=SIR_BODY_DEF[i],base=SOLAR_BODIES[i],r=sirOrbitR(i,mt);
 let a=base.phase+sys*2.4+(i===2?sirOmega(15825)*Math.min(mt,SIR_CLOSE_T)+sirA3Integral(mt):sirOmega(d[1])*mt);
 let u=Math.max(0,Math.min(1,(mt-SIR_CLOSE_T)/180)),ds=(mt>SIR_CLOSE_T&&mt<SIR_CLOSE_END)?6*u*(1-u)/180:0,drdt=i===2?(7033-15825)*ds:0,om=sirOmega(r);
 let s=sirStarAt(sys,mt);
 return{x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r,vx:s.vx+Math.cos(a)*drdt-Math.sin(a)*r*om,vy:s.vy+Math.sin(a)*drdt+Math.cos(a)*r*om,r:d[2],name:(sys?'B':'A')+(i+1),sys,orbit:r,exploded:sirExplodedIdx(i,mt)}}
function sirAnchorAt(an,mt){let s=sirStarAt(an.star,mt),orbit=SIR_ANCHOR_DEF[an.kind][1],om=sirCirc(3226)/3226,a=an.kind*2.094395102+mt*om;
 return{x:s.x+Math.cos(a)*orbit,y:s.y+Math.sin(a)*orbit,vx:s.vx-Math.sin(a)*om*orbit,vy:s.vy+Math.cos(a)*om*orbit,ang:a}} // common om parity client: 0/120/240 never clusters
function sirSpawnAt(team,idx,mt,others){if(others&&others.length)return sirSpawnPick(team,mt,others);let s=sirStarAt(team,mt),cands=[];for(let k=0;k<24;k++){let a=idx*2.399963+team*1.3+k*6.283185307/24,r=4200+((idx+k)%3)*300;cands.push({x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r,r,a,score:0})}return sirSpawnSafe(team,mt,cands)} /* fix190 no-others path also safety-simulated */
function sirFreshState(t0){let planets=[];for(let sys=0;sys<2;sys++)for(let i=0;i<SIR_BODY_DEF.length;i++)
  planets.push({sys,name:(sys?'B':'A')+(i+1),owner:i===0?sys:-1,prog:0,progTeam:-1,checkpoint:0,announced:0,contested:false}); /* fix133 only A1/B1 start owned, all capturable */
 let anchors=[];for(let star=0;star<2;star++)for(let k=0;k<3;k++)
  anchors.push({star,kind:k,name:SIR_ANCHOR_DEF[k][0],owner:star,prog:0,progTeam:-1,checkpoint:0,announced:0,contested:false,locked:k===2,destroyed:false,pulseT:3+k*2,lanceT:4,tele:null,teles:[],phase:1,charge:0});
 return{t0,dur:SIR_DUR,planets,anchors,kills:[0,0],ann:[],annSeq:0,winner:-1,banner:'',objective:[null,null],ending:null,lastEnding:null,ver:145,warn44:false,close45:false,pausedAt:0,lastHumanAt:0}}
/* fix133 team score removed completely: planets are vision/force-field territory, anchors are permanent siege, timeout uses weighted anchor progress (sirTotalsOf) */
const EVENT_RULES={
 bullet:{cap:15,slots:[10,11],range:820},mg:{cap:15,slots:[11],range:820},
 laser:{cap:20,slots:[12],range:870},rocket:{cap:120,slots:[20],range:1800},
 sat:{cap:40,slots:[19],range:1600},drone:{cap:12,slots:null,range:1600},collision:{cap:120,slots:null,range:320}}; // collision range = sum of planet radii + margin, computed per pair
function normalizeSrc(src){
 src=String(src||'').toLowerCase();
 if(src.includes('collision'))return'collision';
 if(src.includes('machine'))return'mg';
 if(src.includes('sat'))return'sat';
 return src;
}

export class Room{
 constructor(state,env){
  this.state=state;this.env=env||{};this.players=new Map();this.events=[];this.eventKeys=new Set();
  this.respawns=new Map();this.closedSessions=new Map();
  this.bots=freshBots();this.botsT=0;this.projectiles=[];this.shotSeq=0;this.shotEvents=[];
  this.dirty=new Set();this.dirtyBots=false;this.lastFlush=0;this.lastRollup=0;
  this.alarmAt=0;this.persistedRoom='';
  this.stats={polls:0,wsMsgs:0,seqGaps:0,evOk:0,evDrop:0,dbWrites:0,authFail:0,ages:[]};
  this.rate=new Map();this.sql=null;this._sqlRef=null;this.room='?';this._servedRoom='';this._arenaRoomClass=false;this.sir=null;this.sirLast=0;this.arenaT0=0;this.arenaCycle=0;this.arenaPausedAt=0;this.arenaLastHumanAt=0;this._sirBusy=false;
  try{
   if(state.setWebSocketAutoResponse&&typeof WebSocketRequestResponsePair!=='undefined')
    state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
  }catch(e){}
  try{
   if(state.storage&&state.storage.sql){
    this.sql=state.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS room_meta(
      key TEXT PRIMARY KEY,val TEXT NOT NULL,updated_at INTEGER NOT NULL);
     CREATE TABLE IF NOT EXISTS players(
      id TEXT PRIMARY KEY,token_hash TEXT NOT NULL,session TEXT NOT NULL,
      seq INTEGER NOT NULL,spawn_idx INTEGER NOT NULL,
      respawn_cnt INTEGER NOT NULL DEFAULT 0,name TEXT NOT NULL,
      state_json TEXT NOT NULL,last_seen INTEGER NOT NULL,left_at INTEGER);
     CREATE TABLE IF NOT EXISTS events(
      ev_id TEXT NOT NULL,from_id TEXT NOT NULL,target_id TEXT NOT NULL,
      payload_json TEXT NOT NULL,created_at INTEGER NOT NULL,
      PRIMARY KEY(from_id,ev_id));
     CREATE INDEX IF NOT EXISTS idx_events_target ON events(target_id,created_at);
     CREATE TABLE IF NOT EXISTS closed_sessions(
      key TEXT PRIMARY KEY,expires_at INTEGER NOT NULL);
     CREATE TABLE IF NOT EXISTS player_sessions(
      session_key TEXT PRIMARY KEY,player_id TEXT NOT NULL,mode TEXT NOT NULL,
      team INTEGER NOT NULL,display_name TEXT NOT NULL,country TEXT NOT NULL,
      colo TEXT NOT NULL,referrer TEXT NOT NULL,joined_at INTEGER NOT NULL,
      last_seen INTEGER NOT NULL,left_at INTEGER,duration_ms INTEGER,
      tutorial_step TEXT NOT NULL DEFAULT '',tutorial_done INTEGER NOT NULL DEFAULT 0,
      first_build_at INTEGER,first_build_id INTEGER NOT NULL DEFAULT 0,
      disconnect_reason TEXT NOT NULL DEFAULT '',build TEXT NOT NULL DEFAULT '');
     CREATE INDEX IF NOT EXISTS idx_player_sessions_joined ON player_sessions(joined_at);`);
    this.loadSql();
   }
  }catch(e){this.sql=null;this.log('sql_init_fail',{reason:String(e&&e.message||e).slice(0,160)})}
  this._sqlRef=this.sql;
  if(this.room===ARENA_INSTANCE||this.room===SIRIUS_INSTANCE)this._servedRoom=this.room;
 }
 trackPrune(now){if(!this.sql)return;try{
   this.sql.exec('DELETE FROM player_sessions WHERE joined_at<?',now-TRACK_RETENTION_MS);
   this.sql.exec(`DELETE FROM player_sessions WHERE session_key IN
    (SELECT session_key FROM player_sessions ORDER BY joined_at DESC LIMIT -1 OFFSET ?)`,TRACK_MAX_ROWS);
  }catch(e){this.log('track_prune_fail',{reason:String(e&&e.message||e).slice(0,120)})}}
 trackStart(p,meta,now,track){if(!this.sql||!p._trackKey)return;try{
   if(now-(this._lastTrackPrune||0)>3600000){this._lastTrackPrune=now;this.trackPrune(now)}
   let mode=this.isSir()?'sirius':this.isArena()?'arena':'room';
   this.sql.exec(`INSERT INTO player_sessions(session_key,player_id,mode,team,display_name,country,colo,referrer,joined_at,last_seen,left_at,duration_ms,tutorial_step,tutorial_done,first_build_at,first_build_id,disconnect_reason,build)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(session_key) DO UPDATE SET player_id=excluded.player_id,mode=excluded.mode,team=excluded.team,
     display_name=excluded.display_name,country=CASE WHEN excluded.country<>'' THEN excluded.country ELSE player_sessions.country END,
     colo=CASE WHEN excluded.colo<>'' THEN excluded.colo ELSE player_sessions.colo END,
     referrer=CASE WHEN excluded.referrer<>'' THEN excluded.referrer ELSE player_sessions.referrer END,
     last_seen=excluded.last_seen,left_at=NULL,duration_ms=NULL,disconnect_reason='',build=excluded.build`,
    p._trackKey,p.id,mode,Number.isInteger(p.team)?p.team:-1,cleanName(p.name),meta.country,meta.colo,meta.referrer,
    p._trackJoinedAt||now,now,null,null,track.tutStep,track.tutDone?1:0,
    track.firstBuildId?now:null,track.firstBuildId,'',BUILD);
   this.stats.dbWrites++;
  }catch(e){this.log('track_start_fail',{reason:String(e&&e.message||e).slice(0,120)})}}
 trackUpdate(p,now,track){if(!this.sql||!p._trackKey)return;
   let sig=track.tutStep+'|'+(track.tutDone?1:0)+'|'+track.firstBuildId+'|'+p.name+'|'+p.team;
   if(p._trackSig===sig)return;p._trackSig=sig;try{
   this.sql.exec(`UPDATE player_sessions SET last_seen=?,display_name=?,team=?,
    tutorial_step=CASE WHEN ?<>'' THEN ? ELSE tutorial_step END,
    tutorial_done=MAX(tutorial_done,?),
    first_build_at=CASE WHEN first_build_at IS NULL AND ?>0 THEN ? ELSE first_build_at END,
    first_build_id=CASE WHEN first_build_id=0 THEN ? ELSE first_build_id END
    WHERE session_key=?`,now,cleanName(p.name),Number.isInteger(p.team)?p.team:-1,
    track.tutStep,track.tutStep,track.tutDone?1:0,track.firstBuildId,now,track.firstBuildId,p._trackKey);
   this.stats.dbWrites++;
  }catch(e){this.log('track_update_fail',{reason:String(e&&e.message||e).slice(0,120)})}}
 trackEnd(p,now,reason){if(!this.sql||!p||!p._trackKey||p._trackEnded)return;p._trackEnded=1;try{
   this.sql.exec(`UPDATE player_sessions SET last_seen=?,left_at=?,duration_ms=MAX(0,?-joined_at),disconnect_reason=?
    WHERE session_key=? AND left_at IS NULL`,now,now,now,String(reason||'disconnect').slice(0,40),p._trackKey);
   this.stats.dbWrites++;
  }catch(e){this.log('track_end_fail',{reason:String(e&&e.message||e).slice(0,120)})}}
 log(ev,fields={}){
  try{console.log(JSON.stringify({ev,room:this.room,build:BUILD,...fields}))}catch(e){}
 }
 loadSql(){
  let now=Date.now();
  for(let row of this.sql.exec("SELECT val FROM room_meta WHERE key='room'")){
   try{this.room=JSON.parse(row.val)||this.room;this.persistedRoom=this.room}catch(e){}
  }
  for(let row of this.sql.exec('SELECT * FROM players WHERE last_seen>?',now-IDLE_MS)){
   try{
    let s=JSON.parse(row.state_json);
    let p={...s,id:row.id,name:row.name,spawnIndex:row.spawn_idx,t:row.last_seen,
     session:row.session,seq:row.seq,tokenHash:row.token_hash,joinedAt:s.joinedAt||row.last_seen,
     leftAt:row.left_at||0,closedSession:row.left_at?row.session:''};
    p.score=scoreOf(p);this.players.set(p.id,p);
    this.respawns.set(p.id,row.respawn_cnt||0);
   }catch(e){}
  }
  for(let row of this.sql.exec("SELECT val FROM room_meta WHERE key='bots'")){
   try{let b=JSON.parse(row.val); /* fix136 restore saved roster any valid length/build: names/score/mass/position/hp persist across DO restart */
    if(Array.isArray(b.bots)&&b.bots.length<=12&&b.bots.every(q=>q&&typeof q.name==='string'&&Number.isFinite(q.x)&&Number.isFinite(q.y))){
     this.bots=b.bots.map(q=>({...freshBot(q.name,0,3000,q.team),...q}));this.botsT=b.botsT||0;
     if(b.build!==BUILD)this.log('bot_restore',{reason:'build_update',from:String(b.build||'').slice(0,40),count:this.bots.length})}}catch(e){}
  }
  for(let row of this.sql.exec('SELECT * FROM events WHERE created_at>? ORDER BY created_at',now-EVENT_TTL_MS)){
   try{let e=JSON.parse(row.payload_json);this.events.push(e);
    this.eventKeys.add(row.from_id+'\0'+row.ev_id)}catch(e){}
  }
  for(let row of this.sql.exec('SELECT * FROM closed_sessions WHERE expires_at>?',now)){
   this.closedSessions.set(row.key,row.expires_at);
  }
 }
 persistRoom(){
  if(!this.sql||!this.room||this.room==='?'||this.persistedRoom===this.room)return;
  try{
   this.sql.exec(`INSERT INTO room_meta(key,val,updated_at) VALUES('room',?,?)
    ON CONFLICT(key) DO UPDATE SET val=excluded.val,updated_at=excluded.updated_at`,
    JSON.stringify(this.room),Date.now());
   this.persistedRoom=this.room;this.stats.dbWrites++;
  }catch(e){this.log('sql_room_fail',{reason:String(e&&e.message||e).slice(0,160)})}
 }
 ensureServedRoom(targetRoom,now){
  now=now||Date.now();
  if(this._servedRoom===targetRoom){this.room=targetRoom;
   if(!this._arenaRoomClass&&targetRoom===ARENA_INSTANCE&&arenaPriority(now)){if(this.sql)this._sqlRef=this.sql;this.sql=null}
   if(!this._arenaRoomClass&&targetRoom===SIRIUS_INSTANCE&&!arenaPriority(now)&&!this.sql&&this._sqlRef)this.sql=this._sqlRef;
   return false}
  let from=this._servedRoom||this.room;
  for(let ws of this.wsSockets()){try{ws.send(JSON.stringify({build:BUILD,maintenance:targetRoom===ARENA_INSTANCE,closed:targetRoom===ARENA_INSTANCE,error:'mode_switch',message:targetRoom===ARENA_INSTANCE?'Sirius is temporarily closed. Solar is open.':'Sirius has reopened.',reopenAt:ARENA_PRIORITY_UNTIL,players:[],bots:[],events:[]}))}catch(e){}try{ws.close(4002,'mode switch')}catch(e){}}
  this.players.clear();this.respawns.clear();this.closedSessions.clear();this.rate.clear();
  this.events=[];this.eventKeys=new Set();this.chats=[];this.projectiles=[];this.shotEvents=[];this.shotSeq=0;
  this.bots=freshBots();this.botsT=now;this.dirty.clear();this.dirtyBots=false;this.lastFlush=now;this.lastRollup=now;
  this.sir=null;this.sirLast=0;this.sirTags=new Map();this._phaseBroadcast=null;this._sirPersistAt=0;this._sirBusy=false;
  this.arenaT0=targetRoom===ARENA_INSTANCE?now:0;this.arenaCycle=0;this.arenaSettleUntil=targetRoom===ARENA_INSTANCE?0:undefined;this.arenaPausedAt=0;this.arenaLastHumanAt=0;
  this.room=targetRoom;this._servedRoom=targetRoom;this._sockCache=null;
  if(!this._arenaRoomClass&&targetRoom===ARENA_INSTANCE&&arenaPriority(now)){if(this.sql)this._sqlRef=this.sql;this.sql=null}
  if(!this._arenaRoomClass&&targetRoom===SIRIUS_INSTANCE&&!arenaPriority(now)&&!this.sql&&this._sqlRef)this.sql=this._sqlRef;
  this.log('mode_hard_reset',{from,to:targetRoom,bots:this.bots.length,arenaPriority:arenaPriority(now)});
  return true}
 canonicalRoom(now){return this._arenaRoomClass?null:(arenaPriority(now)?ARENA_INSTANCE:SIRIUS_INSTANCE)}
 recordClosed(key,expires){
  this.closedSessions.set(key,expires);
  if(this.sql){try{
   this.sql.exec(`INSERT INTO closed_sessions(key,expires_at) VALUES(?,?)
    ON CONFLICT(key) DO UPDATE SET expires_at=excluded.expires_at`,key,expires);
   this.stats.dbWrites++;
  }catch(e){}}
 }
 flushSql(force=false,skipBots=false){
  if(!this.sql)return;
  let now=Date.now();
  if(!force&&now-this.lastFlush<30000)return; /* fix194 checkpoint 30s not 5s: rows-written quota */
  if(!force&&!this.dirty.size&&!this.dirtyBots)return;
  let write=()=>{
   for(let id of this.dirty){
    let p=this.players.get(id);
    if(!p){this.sql.exec('DELETE FROM players WHERE id=?',id);this.stats.dbWrites++;continue}
    let s=publicPlayer(p);delete s.id;delete s.name;delete s.spawnIndex;delete s.score;s._resetT0=p._resetT0||0; /* fix260 reset flag survives DO eviction/deploy */
    this.sql.exec(`INSERT INTO players(id,token_hash,session,seq,spawn_idx,respawn_cnt,name,state_json,last_seen,left_at)
      VALUES(?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET token_hash=excluded.token_hash,session=excluded.session,
      seq=excluded.seq,spawn_idx=excluded.spawn_idx,respawn_cnt=excluded.respawn_cnt,
      name=excluded.name,state_json=excluded.state_json,last_seen=excluded.last_seen,left_at=excluded.left_at`,
      p.id,p.tokenHash||'',p.session||'',p.seq||0,p.spawnIndex||0,this.respawns.get(p.id)||0,
      p.name,JSON.stringify(s),p.t,p.leftAt||null);
    this.stats.dbWrites++;
   }
   if(this.dirtyBots&&!skipBots&&(force||now-(this._lastBotsFlush||0)>=60000)){this._lastBotsFlush=now; /* fix218 bots blob (multi-KB, 2 row units) at most 60s, was 30s; player rows keep 30s checkpoint */
    this.sql.exec(`INSERT INTO room_meta(key,val,updated_at) VALUES('bots',?,?)
      ON CONFLICT(key) DO UPDATE SET val=excluded.val,updated_at=excluded.updated_at`,
      JSON.stringify({bots:this.bots,botsT:this.botsT,build:BUILD}),now);
    this.stats.dbWrites++;
   }
   if(now-(this._lastPrune||0)>3600000){this._lastPrune=now; /* fix194 prune hourly, was 3 DELETEs every flush/alarm */
    this.sql.exec('DELETE FROM players WHERE last_seen<?',now-IDLE_MS);
    this.sql.exec('DELETE FROM events WHERE created_at<?',now-EVENT_TTL_MS);
    this.sql.exec('DELETE FROM closed_sessions WHERE expires_at<?',now)}
  };
  try{
   // One transaction per checkpoint batch, never one write per player/event.
   if(this.sql.transactionSync)this.sql.transactionSync(write);else write();
   this.dirty.clear();if(!skipBots&&(force||now-(this._lastBotsFlush||0)<1000))this.dirtyBots=false;this.lastFlush=now; /* fix218 keep dirtyBots until blob actually written */
  }catch(e){this.sqlFail(e);this.log('sql_flush_fail',{reason:String(e&&e.message||e).slice(0,160)})}
 }
 wsSockets(){
  try{return this.state.getWebSockets?this.state.getWebSockets():[]}catch(e){return[]}
 }
 async scheduleAlarm(now){
  try{
   if(!this.state.storage||!this.state.storage.setAlarm)return;
   let candidates=[];
   if(this.dirty.size||this.dirtyBots)candidates.push(now+30000); // checkpoint flush fix194
   let hasActive=this.active(now).length>0||this.wsSockets().length>0;
   if(!this._arenaRoomClass&&arenaPriority(now))candidates.push(ARENA_PRIORITY_UNTIL);
   if(this.isSir()&&this.sir&&!arenaPriority(now)&&(this.sir.ending||!this.sir.pausedAt))candidates.push(this.sir.ending?this.sir.ending.endAt:this.sir.t0+SIR_DUR*1000); /* fix219 paused empty match needs no alarm at all */
   if(this.isArena()&&this.arenaT0&&(this.arenaSettleUntil||!this.arenaPausedAt))candidates.push(this.arenaSettleUntil||this.arenaT0+21600000);
   if(hasActive)candidates.push(Math.max(now+1000,(this.lastRollup||now)+ROLLUP_MS));
   if(hasActive&&((this.isSir()&&this.sir&&!this.sir.ending&&!arenaPriority(now))||this.isArena()))candidates.push(now+1000); /* fix218 quota: empty Sirius room must not alarm 1s 24/7 = 86400 DO requests + setAlarm writes/day, 86% of free cap before any player; empty bots/capture freeze like Arena, match-end alarm still cycles the match */ /* fix175 bot sim ticks on Worker alarm 1s, independent of client sync cadence/hidden tab: bots were ~half-to-1/8 speed vs wall-clock match timer, no A2/A3 by 8-15min */
   let tomb=[...this.players.values()].flatMap(v=>[Math.max(v.t,v.leftAt||0)+(v.leftAt?RESTORE_MS:IDLE_MS),v.idleSince?v.idleSince+IDLE_MS:0]).filter(t=>t>now).sort((a,b)=>a-b)[0];
   if(tomb)candidates.push(tomb);
   for(let exp of this.closedSessions.values())candidates.push(exp);
   if(!candidates.length){
    if(this.alarmAt&&this.state.storage.deleteAlarm){
     this.alarmAt=0;await this.state.storage.deleteAlarm();
    }
    return;
   }
   let target=Math.max(now+250,Math.min(...candidates));
   // setAlarm quota cache: an already-scheduled earlier alarm will fire and
   // reschedule; never rewrite the alarm on every sync/message.
   if(this.alarmAt&&this.alarmAt<=target+1000)return;
   this.alarmAt=target;
   await this.state.storage.setAlarm(target);
  }catch(e){}
 }
 async alarm(){
  this.alarmAt=0;
  let now=Date.now();let _canon=this.canonicalRoom(now);if(_canon)this.ensureServedRoom(_canon,now);
  this.cleanup(now);this.advanceBots(now);if(this.isSir()&&!arenaPriority(now))this.sirAdvance(now);if(this.isArena())this.arenaEnsure(now);this.flushSql(false); /* fix194 alarm 1s must not force SQL writes */
  this.maybeRollup(now); // rollup at most every 60s, alarm or not
  if(this.wsSockets().length)this.broadcastPresence('alarm'); /* fix175 no snapshot build when nobody connected */
  await this.scheduleAlarm(now);
 }
 cleanup(now){
  let sockIds=this.socketIds();
  for(let[k,v]of this.players){
   if(v.idle&&!v.idleSince)v.idleSince=v.t||now;
   if(v.idleSince&&now-v.idleSince>IDLE_MS){ /* fix143 continuous idle 20m: properly kick, hidden-tab syncs do not reset the clock */
    this.trackEnd(v,now,'idle_kick');this.players.delete(k);this.respawns.delete(k);this.dirty.add(k);
    if(v.session){this.recordClosed(k+'\0'+v.session,now+RESTORE_MS);this.recordClosed('\0'+v.session,now+RESTORE_MS);this.closeSocketsFor(k,v.session,4001)}
    this.log('idle_kick',{id:k,idleMs:now-v.idleSince,activeN:this.active(now).length});continue}
   if(!v.leftAt&&now-v.t>30000){ /* fix280 heartbeat expiry: closed browser/idle ghost silent >30s becomes restore tombstone, stops counting/visible; hidden tab syncs 3s so live idle unaffected */
    v.leftAt=v.t+30000;v.closedSession=v.session;this.trackEnd(v,v.leftAt,'heartbeat_expire');this.dirty.add(k);this.closeSocketsFor(k,v.session,4001);
    this.log('heartbeat_expire',{id:k,silentMs:now-v.t,idle:!!v.idle});}
   let limit=v.leftAt?RESTORE_MS:(v.idle||sockIds.has(k)?IDLE_MS:RESTORE_MS);
   if(now-Math.max(v.t,v.leftAt||0)>limit){ // restore window from leave time, not last sync
    this.trackEnd(v,Math.max(v.t,v.leftAt||0),'expire');this.players.delete(k);this.dirty.add(k);this.log('expire',{id:k,idle:!!v.idle,activeN:this.active(now).length})}}
  this.events=this.events.filter(e=>now-e.t<EVENT_TTL_MS);
  if(this.events.length>MAX_EVENTS)this.events=this.events.slice(-MAX_EVENTS);
  this.eventKeys=new Set(this.events.map(e=>e.from+'\0'+e.id));
  for(let[k,v]of this.rate)if(now-v.t>60000)this.rate.delete(k);
  for(let[k,exp]of this.closedSessions)if(now>exp)this.closedSessions.delete(k);
 }
 socketIds(){let now=Date.now();if(this._sockCache&&now-this._sockCache.at<100)return this._sockCache.ids;let ids=new Set();for(let ws of this.wsSockets()){try{let a=ws.deserializeAttachment();if(a&&a.id)ids.add(a.id)}catch(e){}}this._sockCache={at:now,ids};return ids} /* fix144 100ms cache: active() called ~6x/message, each deserialized every socket */
 active(now){return[...this.players.values()].filter(v=>
  (v.leftAt?now-v.leftAt<=RESTORE_MS:(!v.idleSince||now-v.idleSince<=IDLE_MS)&&now-v.t<=30000))} /* fix280 heartbeat: socket-open/idle no longer counts silent >30s; idle kept 20m only while syncing */
 nameActive(now){return[...this.players.values()].filter(v=>!v.leftAt&&now-v.t<=20000)} /* fix183 name reserved only by a player syncing in last 20s: terminated/idle/zombie session never locks name 20m */
 maybeRollup(now){
  if(!this.lastRollup){this.lastRollup=now;return}
  if(now-this.lastRollup<ROLLUP_MS)return;
  this.lastRollup=now;
  let ages=this.stats.ages.slice(-500).sort((a,b)=>a-b);
  let q=p=>ages.length?ages[Math.min(ages.length-1,Math.floor(p*ages.length))]:0;
  this.log('rollup',{activeN:this.active(now).length,wsOpen:this.wsSockets().length,
   polls:this.stats.polls,wsMsgs:this.stats.wsMsgs,
   seqGaps:this.stats.seqGaps,ageP50:q(.5),ageP95:q(.95),ageMax:ages.length?ages[ages.length-1]:0,
   evOk:this.stats.evOk,evDrop:this.stats.evDrop,dbWrites:this.stats.dbWrites,
   authFail:this.stats.authFail,botLagMs:this.botsT?Math.max(0,now-this.botsT):0});
  this.stats={polls:0,wsMsgs:0,seqGaps:0,evOk:0,evDrop:0,dbWrites:0,authFail:0,ages:[]};
 }
 recordShot(sh){this.shotEvents=this.shotEvents||[];this.shotEvents.push(sh);
  if(this.shotEvents.length>160)this.shotEvents=this.shotEvents.slice(-160)}
 spawnProjectile(owner,slot,ang,speed,dmg,src,life,cap,target,now){
  let R=radiusOf(owner),mz=(slot>=0&&src!=='satellite')?turretMuzzleOf(owner,slot,ang,true):null;
  let mx=mz?mz.x:owner.x+Math.cos(ang)*(R+18),my=mz?mz.y:owner.y+Math.sin(ang)*(R+18); // bullet spawns at actual turret tip this instant
  if(src==='satellite'){mx=owner.x+Math.cos(ang)*(R+100);my=owner.y+Math.sin(ang)*(R+100)}
  let shotId='s'+(++this.shotSeq);
  this.projectiles=this.projectiles||[];
  let vx=(owner.vx||0)+Math.cos(ang)*speed,vy=(owner.vy||0)+Math.sin(ang)*speed;
  this.projectiles.push({x:mx,y:my,px:mx,py:my,vx,vy,
   life,age:0,dmg,src,cap,ownerName:owner.name,ownerTeam:owner.team,ownerVx:owner.vx||0,ownerVy:owner.vy||0,shotId,head:ang,
   targetId:target&&target.id||null,targetName:target&&target.name||null});
  // EVERY shot queued for snapshot: latest b.shotAt-only overwrote shots
  // fired between 250ms snapshots -> enemy bullets invisible client-side.
  this.recordShot({shotId,src,slot,ang,head:ang,x:mx,y:my,lat:mz?mz.lat||0:0,vx,vy,dmg,life,
   ownerName:owner.name,ownerId:null,ownerVx:owner.vx||0,ownerVy:owner.vy||0,
   targetName:target&&target.name||null,t:now||Date.now()});
  return shotId}
 stepProjectiles(h,humans,now){
  this.projectiles=(this.projectiles||[]).filter(q=>{
   q.px=q.x;q.py=q.y;q.age+=h;q.life-=h;
   let _rax=0,_ray=0;
   if(q.src==='rocket'){let tgt=q.targetId?humans.find(v=>v.id===q.targetId):this.bots.find(v=>v.name===q.targetName);
    if(tgt&&tgt.hp>0){let dx=tgt.x-q.x,dy=tgt.y-q.y,dist=Math.hypot(dx,dy)||1;
     let surf=Math.max(0,dist-radiusOf(tgt));
     // Clean control parity client fix53: boost .35s, then turn-rate-limited
     // velocity steering to intercept, nose follows velocity, radial safety only.
     if(q.age<.35){_rax=Math.cos(q.head)*230;_ray=Math.sin(q.head)*230}
     else{let spd=Math.max(110,Math.min(275,110+surf*.45)),lead=Math.min(2.0,dist/Math.max(90,spd));
      let ix=tgt.x+(tgt.vx||0)*lead,iy=tgt.y+(tgt.vy||0)*lead,want=Math.atan2(iy-q.y,ix-q.x);
      let dvx=(tgt.vx||0)+Math.cos(want)*spd,dvy=(tgt.vy||0)+Math.sin(want)*spd;
      let cur=Math.atan2(q.vy,q.vx),sp=Math.hypot(q.vx,q.vy);
      let omega=2.4-.6*Math.max(0,Math.min(1,(q.age-1.2)/.6));omega+=(2.6-omega)*Math.max(0,Math.min(1,(260-surf)/160)); // fix73 smooth omega parity client
      let err=wrapAng(Math.atan2(dvy,dvx)-cur);let wantTr=Math.max(-omega,Math.min(omega,err*6));
      q._tr=(q._tr||0)+Math.max(-10*h,Math.min(10*h,wantTr-(q._tr||0)));
      let turn=Math.max(-omega*h,Math.min(omega*h,q._tr*h));if(Math.abs(turn)>Math.abs(err))turn=err;
      let nsp=sp+Math.max(-260*h,Math.min(260*h,Math.hypot(dvx,dvy)-sp));
      q.vx=Math.cos(cur+turn)*nsp;q.vy=Math.sin(cur+turn)*nsp;
      let own=[...humans,...this.bots].find(c=>c&&c.name===q.ownerName);
      if(own){let odx=q.x-own.x,ody=q.y-own.y,od=Math.hypot(odx,ody)||1,oR=radiusOf(own);
       if(od>oR+90)q._clearedOwner=true;
       if(od<oR+70){let nx=odx/od,ny=ody/od,vn=(q.vx-(own.vx||0))*nx+(q.vy-(own.vy||0))*ny;
        if(vn<30){q.vx+=(30-vn)*nx;q.vy+=(30-vn)*ny}}}}
     let vh=Math.hypot(q.vx,q.vy)>30?Math.atan2(q.vy,q.vx):q.head;
     q.head+=Math.max(-3*h,Math.min(3*h,wrapAng(vh-q.head)))}}
   let ax,ay;
   if(this.isSir()){let mt=this.sir?Math.max(0,((now||Date.now())-this.sir.t0)/1000):0;let[gx,gy]=sirAccel(q.x,q.y,mt,1);ax=gx+_rax;ay=gy+_ray}
   else{let d=Math.hypot(q.x,q.y)||1,k=-gravG(d)/d;let[pgx,pgy]=planetGravOf(q.x,q.y,(now||Date.now())/1000,humans);ax=k*q.x+pgx+_rax;ay=k*q.y+pgy+_ray} // uniform planet gravity on projectiles
   q.x+=q.vx*h+.5*ax*h*h;q.y+=q.vy*h+.5*ay*h*h;q.vx+=ax*h;q.vy+=ay*h;
   if(this.isSir()&&this.sir){let mt=Math.max(0,((now||Date.now())-this.sir.t0)/1000);
    for(let an of this.sir.anchors){if(an.kind!==0||an.destroyed||(an.phase||1)<3||q.ownerTeam===an.star)continue;
     let ph=mt<3?{t:3-mt,cycle:-1}:{t:6-((mt-3)%6),cycle:Math.floor((mt-3)/6)},age=6-ph.t;if(age>2)continue;
     if(q._shockSlowed===an.star+':'+ph.cycle)continue;let ap=sirAnchorAt(an,mt),ringR=2194+(3072-2194)*Math.min(1,age/1.2);
     if(Math.abs(Math.hypot(q.x-ap.x,q.y-ap.y)-ringR)<180){q.vx*=.5;q.vy*=.5;q._shockSlowed=an.star+':'+ph.cycle}}} /* Aegis P3 shockwall projectile slow50% */
   let best=null,bestP=null;
   for(let cand of[...humans,...this.bots]){if(!cand||cand.hp<=0)continue;if(q.src==='rocket'&&cand.name!==q.ownerName&&(q.ownerTeam===0||q.ownerTeam===1||q.ownerTeam===2)&&cand.team===q.ownerTeam)continue; /* fix189 rocket never detonates on teammate */
    if(cand.name===q.ownerName&&q.src==='rocket'&&!q._clearedOwner)continue; // launch grace until cleared, parity client fix55
    if(cand.name===q.ownerName&&q.age<.18)continue;
    let R=radiusOf(cand)+((countId(cand.slots,28)&&cand.min>0&&cand.shieldOn!==false)?6:0);
    let cx0=Number.isFinite(cand.px)?cand.px:cand.x,cy0=Number.isFinite(cand.py)?cand.py:cand.y;
    let t=segCircleT(q.px-cx0,q.py-cy0,q.x-cand.x,q.y-cand.y,R+4);
    if(t!==null&&(!best||t<best.t)){let cx=cx0+(cand.x-cx0)*t,cy=cy0+(cand.y-cy0)*t;
     let bx=q.px+(q.x-q.px)*t,by=q.py+(q.y-q.py)*t,nl=Math.hypot(bx-cx,by-cy)||1;
     best={t,hx:cx+(bx-cx)/nl*R,hy:cy+(by-cy)/nl*R};bestP=cand}}
   if(best&&bestP){
    let targets=q.src==='rocket'?[...humans,...this.bots].filter(c=>c&&c.hp>0&&(c.name===q.ownerName||c.team!==q.ownerTeam)) /* fix189 splash no teammate damage */.map(c=>{let d=Math.max(0,Math.hypot(c.x-best.hx,c.y-best.hy)-radiusOf(c));return{c,d}}).filter(x=>x.d<=100):[{c:bestP,d:0}];
    for(let{c,d}of targets){let dmg=q.src==='rocket'?Math.round(q.dmg*(1-.75*d/100)):q.dmg;
     let mom=hitMomentumDv(c,q.vx-q.ownerVx,q.vy-q.ownerVy,dmg,q.cap);
     if(c.id){let ev={id:'bot'+now+'-'+q.shotId+'-'+c.id,shotId:q.shotId,type:'damage',target:c.id,dmg,src:q.src,hx:best.hx,hy:best.hy,dvx:mom.dvx,dvy:mom.dvy,from:'bot:'+q.ownerName,t:now};
      this.events.push(ev);this.eventKeys.add(ev.from+'\0'+ev.id);
      let _own=this.bots.find(b=>b.name===q.ownerName);
      if(_own)this.sirTag(c.id,c.team,{key:'bot:'+_own.name,name:_own.name,team:_own.team},dmg+Math.hypot(mom.dvx,mom.dvy)*2,now)}
     else{let sd=q.src!=='laser'&&countId(c.slots,28)&&c.min>0&&c.shieldOn!==false?dmg*.75:dmg; /* fix211 laser bypass shield */let _wa=c.hp>0;c.hp=Math.max(0,c.hp-sd);queueKick(c,mom.dvx,mom.dvy);
     let _own=this.bots.find(b=>b.name===q.ownerName);
     if(_own)this.sirTag('bot:'+c.name,c.team,{key:'bot:'+_own.name,name:_own.name,team:_own.team},dmg+Math.hypot(mom.dvx,mom.dvy)*2,now);
     if(_wa&&c.hp<=0)this.sirCreditKill('bot:'+c.name,c.name,c.team,scoreOf(c),now,'direct')}}
    return false}
   return q.life>0&&(this.isSir()?sirStarDist(q.x,q.y,this.sir?Math.max(0,((now||Date.now())-this.sir.t0)/1000):0)>SIR_STAR_R:Math.hypot(q.x,q.y)>SUN_R)})}
 advanceBots(now){
  if(this.isSir()){this.sirEnsure(now);if(this.sir&&(this.sir.ending||this.sir.pausedAt)){this.botsT=now;return} /* fix144 settlement frozen; fix219 paused empty match frozen */ this.sirEnsureBots(now,false)}
  if(this.isArena()){this.arenaEnsure(now);if(this.arenaPausedAt){this.botsT=now;return}} /* fix219 empty Solar frozen with its timer */
  if(!this.botsT){this.botsT=now;this.dirtyBots=true;return}
  // Continuous sub-second bot simulation: fractional dt, no whole-second
  // score/position steps for the client to twitch against.
  if(now-this.botsT>30000){this.botsT=now;this.dirtyBots=true;return} // long idle: botsT=now, no catch-up jump (client tx/ty smoothing)
  let dtRaw=(now-this.botsT)/1000;
  if(dtRaw<0.01)return;
  this.dirtyBots=true;
  /* fix133 freeze fix: bot catch-up is BOUNDED. Before: a 30s gap ran
     900 sub-steps (30s x 30Hz), each step every bot + collisions +
     projectiles, inside whichever snapshot/join/respawn request arrived
     first, blocking the single-threaded DO queue behind it. Now at most
     3s of bot time (90 steps) is simulated per call; the rest of an idle
     gap is dropped exactly like the >30s case already dropped it all.
     While anyone is playing syncs arrive every ~0.25s, so dt is far
     below the cap and gameplay is unchanged. */
  /* fix139 rejoin lag: cap 3s/90 steps still ran synchronously inside the
     first join/rejoin message after any gap, blocking the DO queue and
     the joining client. Now at most 0.5s/15 steps per call; botsT only
     advances by the simulated dt, so backlog spreads over later syncs
     (catching up at ~2x while syncs arrive every 0.25s) instead of one
     freeze. Normal play dt<=0.5 is unchanged. */
  let dt=dtRaw<=1.25?dtRaw:.35; /* fix174 normal sync cadence (~0.6-0.85s) simulates full wall-clock dt: bots were capped .35s/call = ~half speed vs match timer/charge, no A2/A3 by 8min; gap>1.25s keeps fix143 .35 backlog slice so rejoin never freezes */
  this.botsT+=dt*1000;if(dtRaw<=1.25)this.botsT=now;
  let steps=Math.min(38,Math.ceil(dt*30)),h=dt/steps; // h<=1/30: coarse .25s sub-steps let bot centre cross human, normal flipped, pass-through
  // Humans extrapolated to now, bots simulated botsT->now: rewind human copy
  // by dt so both advance same interval, collision compares same-time positions.
  let humans=[...this.players.values()].filter(v=>!v.leftAt&&v.hp>0).map(v=>{let e=extrapolated(v,now,this.room,this.sir&&this.sir.planets);e.x-=(e.vx||0)*dt;e.y-=(e.vy||0)*dt;return e});
  for(let s=0;s<steps;s++){
   for(let b of this.bots){b.px=b.x;b.py=b.y;b.bumpCd=Math.max(0,(b.bumpCd||0)-h);applyKick(b,h);
   let _mt=this.isSir()&&this.sir?Math.max(0,(now-this.sir.t0)/1000):0,_sd=this.isSir()?sirStarDist(b.x,b.y,_mt):Math.hypot(b.x,b.y);
   let capE=(this.isSir()?energyCapOf(b.slots,_sd/SIR_SCALE,0,b.hp,b.moonSlots)*sirFieldFactor(this.sir&&this.sir.planets,b.team,b.x,b.y,_mt):energyCapOf(b.slots,b.x,b.y,b.hp,b.moonSlots)),useE=energyUseOf(b.slots,b.moonSlots,this.isSir()?sirStarDist(b.x,b.y,_mt)/SIR_SCALE:Math.hypot(b.x,b.y)),battMax=batteryCapOf(b.slots,b.moonSlots); /* fix133 band force field applies to server bots too */
   b.batteryCharge=Math.min(battMax,b.batteryCharge||0);
   let _alloc=energyAllocOf(b.slots,b.moonSlots,capE,b.batteryCharge,h,{thrusting:!!(b.thrX||b.thrY),landed:!!b.landed,sunDist:this.isSir()?sirStarDist(b.x,b.y,_mt)/SIR_SCALE:Math.hypot(b.x,b.y)}),eff=_alloc.weighted;magTickOf(b,h,_alloc.effBySlot); /* fix371 */
   if(_alloc.leftover>0)b.batteryCharge=Math.min(battMax,b.batteryCharge+_alloc.leftover*h);else if(_alloc.discharge>0)b.batteryCharge=Math.max(0,b.batteryCharge-_alloc.discharge*h); /* fix284 uniform, charge fills deficit */
   b.rot=(b.rot||0)+h*.122;
   b.min+=(1+mineralRateEffOf(b.slots,b.moonSlots,_alloc))*h;
   if(!countId(b.slots,28))b.shieldOn=false;else{if(b.shieldOn===undefined)b.shieldOn=b.min>0;if(!b.shieldOn&&b.min>=20)b.shieldOn=true;if(b.shieldOn){b.min=Math.max(0,b.min-4*h);if(b.min<=0)b.shieldOn=false}} // shield hysteresis off0/on20 parity
   // Abstract production parity: satellite 40m+10g/90s cap3/launcher; mining drone 30m/90s cap3 +0.8m/s; fighter drone 45m/90s cap3.
   b.satLife=(b.satLife||[]).map(x=>x-h).filter(x=>x>0);b.mineDrones=(b.mineDrones||[]).map(x=>x-h).filter(x=>x>0);b.fightDrones=(b.fightDrones||[]).map(x=>x-h).filter(x=>x>0);
   b.satProdT=Math.min(2,(b.satProdT||0)+h); /* launcher 0/s */if(countId(b.slots,19)&&b.tech.includes(9)&&b.satProdT>=2&&b.satLife.length<countId(b.slots,19)*5&&b.min>=40&&b.gas>=10){b.satProdT=0;b.min-=40;b.gas-=10;b.satLife.push(1e9)}
   b.mineDroneT=Math.min(2,(b.mineDroneT||0)+h*allocEffOf(_alloc,[29]));if(countId(b.slots,29)&&b.mineDroneT>=2&&b.mineDrones.length<3&&b.min>=30){b.mineDroneT=0;b.min-=30;b.mineDrones.push(90)}b.min+=b.mineDrones.length*.8*h;
   b.fightDroneT=Math.min(2,(b.fightDroneT||0)+h*allocEffOf(_alloc,[30]));if(countId(b.slots,30)&&b.fightDroneT>=2&&b.fightDrones.length<3&&b.min>=45){b.fightDroneT=0;b.min-=45;b.fightDrones.push(90)}
   botEconomyTick(b,h,eff,this.isSir()?sirStarDist(b.x,b.y,_mt)/SIR_SCALE:Math.hypot(b.x,b.y));b.disc=b.disc||[];for(let bd of this.isSir()?[]:SOLAR_BODIES){if(b.disc.includes(bd.name))continue;let bp=bodyPosOf(bd,now/1000);if(Math.hypot(b.x-bp.x,b.y-bp.y)<1000+(countAt(b.slots,b.moonSlots,15,false)?600:countAt(b.slots,b.moonSlots,15,true)?1200:0)+bd.r){b.disc.push(bd.name);b.discScore=(b.discScore||0)+bd.disc}} // bot discovery parity client
   let belt=this.isSir()?Math.abs(_sd-13950)<6000/2:Math.abs(Math.hypot(b.x,b.y)-BELT_R)<BELT_W/2;
   b.gas+=gasRateEffOf(b.slots,b.moonSlots,belt,_alloc)*h;{let en=countId(b.slots,32);if(en&&b.tech.includes(19)){let conv=Math.min(en*allocEffOf(_alloc,[32])*h,b.min/2);b.min-=conv*2;b.gas+=conv*1.5}}
   if(countId(b.slots,5)||countId(b.slots,6)){if(b.hp>0)b.hp=Math.min(1000+25*Math.max(0,Math.min(15,(b.slots||[]).length)-5),b.hp+h*(countId(b.slots,6)?22:15)*allocEffOf(_alloc,[5,6])); // heal never resurrects hp<=0
    b.mass=Math.min(271854,(b.mass||15626)+h*converterMassEffOf(b.slots,_alloc));
    let target=Math.min(MAX_TOTAL_SLOTS,slotLevel(b.mass).slots+Math.min(3,(b.moonSlots||[]).length));
    while(b.slots.length<target)b.slots.push(0)}
   // Bot upgrades: same 4.5x/1.5x costs, reserve kept, 40s job converts all placed.
   b.upg=b.upg||[];
   if(b.upgFrom){b.upgLeft=(b.upgLeft||0)-h*Math.max(.15,allocEffOf(_alloc,[b.upgFrom]));if(b.upgLeft<=0){let from=b.upgFrom;b.slots=b.slots.map(id=>id===from?UPGRADE[from]:id);if(!b.upg.includes(from))b.upg.push(from);b.upgFrom=0}}
   else if(countId(b.slots,17))for(let from of[7,10,2,8,5,14]){if(!countId(b.slots,from)||b.upg.includes(from))continue; /* fix180 no upgrade spend before Thruster */let c=UPGRADE_COST[from];if(b.min>=c[0]+120&&b.gas>=c[1]+20){b.min-=c[0];b.gas-=c[1];b.upgFrom=from;b.upgLeft=40;break}}
   b.fuel-=h*fuelDrainOf(b);if(countId(b.slots,18)&&b.tech.includes(16))b.fuel=Math.min(fuelCapOf(b),b.fuel+collectorFactorEffOf(b.slots,b.moonSlots,_alloc)*h*collectorGain(this.isSir()?_sd/SIR_SCALE:_sd));
   // Battle AI: fight/truce/flee by strength, health, range, power, sun LOS.
   let tur=countId(b.slots,10)+countId(b.slots,11)*2+countId(b.slots,12)*2;
   b.fireCd=(b.fireCd||0)-h;b.laserCd=(b.laserCd||0)-h;b.rocketCd=(b.rocketCd||0)-h;b.satCd=(b.satCd||0)-h;b.hitCd=Math.max(0,(b.hitCd||0)-h);
   let cand=null,bd=1e18;
   for(let p of[...humans,...this.bots.filter(q=>q!==b)]){if(!p||p.hp<=0)continue;if((this.isArena()||this.isSir())&&Number.isInteger(b.team)&&b.team===p.team)continue;let dd=Math.hypot(p.x-b.x,p.y-b.y);if(dd>=700||(!this.isSir()&&sunOccludes(b.x,b.y,p.x,p.y)))continue;
    let tof=dd/340,la=Math.atan2(p.y+(p.vy||0)*tof-b.y,p.x+(p.vx||0)*tof-b.x);
    // Target ONLY if some owned weapon can hit (exact arc, or satellite
    // orbital no-arc). Out of every arc: no lock/aim/reposition at all.
    let hittable=botWeaponInArc(b,la)||(countId(b.slots,19)&&b.tech.includes(9));
    if(hittable&&dd<bd){bd=dd;cand=p}} // nearest hittable = retarget
   let moveX=0,moveY=0;
   if(cand){let mine=planetStrength(b),theirs=planetStrength(cand),aggr=.85+((b.name.charCodeAt(0)+b.name.length*7)%40)/100;
    let tof0=bd/340;b.aimAng=Math.atan2(cand.y+(cand.vy||0)*tof0-b.y,cand.x+(cand.vx||0)*tof0-b.x);b.aimPoint={x:cand.x+(cand.vx||0)*tof0,y:cand.y+(cand.vy||0)*tof0}; // barrel tracks target point
    let inArc=botWeaponInArc(b,b.aimAng);
    let fight=(tur>0||(countId(b.slots,20)&&rocketSpikeReady(b))||countId(b.slots,19))&&eff>.3&&bd<620&&(inArc||(countId(b.slots,19)&&b.tech.includes(9)))&&(mine*aggr>=theirs*.82||bd<300)&&(b.hp>360||mine>theirs*1.25);
    if(b.hp<300&&mine<theirs*1.1)fight=false;
    if(Math.hypot(b.x,b.y)<1100&&!(countId(b.slots,19)&&b.tech.includes(9)))fight=false; // peaceful close to sun
    b.stance=fight?'fight':(bd<520?'flee':'truce');b.targetName=cand.name;
    let dx=cand.x-b.x,dy=cand.y-b.y,dd=Math.hypot(dx,dy)||1,ux=dx/dd,uy=dy/dd;
    if(fight){b._turretCd=b._turretCd||[];let tof=dd/340,tx=cand.x+(cand.vx||0)*tof,ty=cand.y+(cand.vy||0)*tof;
     for(let i=0;i<b.slots.length;i++){let id=b.slots[i];if(![10,11].includes(id))continue;b._turretCd[i]=Math.max(0,(b._turretCd[i]||0)-h);if(b._turretCd[i]>0||!magReadyOf(b,i))continue;
      let bAng=turretAimAngleOf(b,i,tx,ty);
      if(Math.abs(wrapAng(bAng-slotAngleOf(b,i)))>turretArcFor(id))continue;
      if(!sunPeaceFire(b,bAng,.35))continue;
      if(!magSpendOf(b,i))continue;b._turretCd[i]=(id===11?.12:.2)/Math.max(_alloc.effBySlot[i]!==undefined?_alloc.effBySlot[i]:1,.05);let dmg=id===11?12:15;
      b.shotAt=now;b.shotTx=tx;b.shotTy=ty;b.shotAng=bAng;b.shotSlot=i;b.shotKind='bullet';b.shotTarget=cand.name;b.shotDmg=dmg;
      b.shotId=this.spawnProjectile(b,i,bAng,340,dmg,'bullet',2.2,1.3,cand,now);if(!isMoonIdx(b.moonSlots,i))botRecoil(b,bAng,.35)}} // moon turret zero recoil
    // Higher weapons: laser (instant, arc), rocket (heavy, cd), satellite (orbit gun)
    let botHit=(dmg,src,hitP,arcIds,recoilDv)=>{let ang=Math.atan2(dy,dx),slot=src==='rocket'?rocketSlotOf(b,ang):(arcIds?turretSlotInArc(b,ang,arcIds):-2);
     if(slot===-1)return false;
     if(slot>=0)ang=src==='rocket'?rocketLaunchHeadOf(b,slot,turretAimAngleOf(b,slot,cand.x,cand.y)):turretAimAngleOf(b,slot,cand.x,cand.y); // barrel mouth -> target centre; rocket head clamped +-120deg
     if(!sunPeaceFire(b,ang,recoilDv))return false; // no recoilable fire sunward near sun; satellite recoil0 exempt
     if(recoilDv&&!(src==='laser'&&slot>=0&&isMoonIdx(b.moonSlots,slot)))botRecoil(b,ang,recoilDv); // moon laser zero recoil, rocket recoil unchanged
     let tr=radiusOf(cand),hx=cand.x-Math.cos(ang)*tr,hy=cand.y-Math.sin(ang)*tr;
     b.shotAt=now;b.shotTx=hx;b.shotTy=hy;b.shotAng=ang;b.shotSlot=slot;b.shotKind=src;b.shotTarget=cand.name;b.shotDmg=dmg;
     if(src==='rocket'){b.shotId=this.spawnProjectile(b,slot,ang,95,dmg,'rocket',ROCKET_LIFE,2.6,cand,now);return true}
     if(src==='satellite'||src==='drone'){b.shotId=this.spawnProjectile(b,slot,ang,320,dmg,src,1.6,1.3,cand,now);return true}
     b.shotId='s'+(++this.shotSeq);
     this.recordShot({shotId:b.shotId,src,slot,ang,head:ang,
      x:turretMuzzleOf(b,slot,ang).x,y:turretMuzzleOf(b,slot,ang).y, // laser origin = blue orb centre exact (fix121), not centre line
      vx:0,vy:0,dmg,life:0,ownerName:b.name,ownerId:null,ownerVx:b.vx||0,ownerVy:b.vy||0,
      targetName:cand.name,hx,hy,t:now});
     let mom=hitMomentumDv(cand,dx,dy,dmg,1.3);
     this.sirTag(cand.id||('bot:'+cand.name),cand.team,{key:'bot:'+b.name,name:b.name,team:b.team},dmg,now);
     if(cand.id){let ev={id:'bot'+now+'-'+b.shotId,shotId:b.shotId,type:'damage',target:cand.id,dmg,src,hx,hy,dvx:mom.dvx,dvy:mom.dvy,from:'bot:'+b.name,t:now};this.events.push(ev);this.eventKeys.add(ev.from+'\0'+ev.id)}
     else{let sd=src!=='laser'&&countId(cand.slots,28)&&cand.min>0&&cand.shieldOn!==false?dmg*.75:dmg;let _wa=cand.hp>0;cand.hp=Math.max(0,cand.hp-sd);queueKick(cand,mom.dvx,mom.dvy);
      if(_wa&&cand.hp<=0)this.sirCreditKill('bot:'+cand.name,cand.name,cand.team,scoreOf(cand),now,'direct')}return true};
    if(fight&&countId(b.slots,12)&&b.tech.includes(7)&&b.laserCd<=0){let _n=countId(b.slots,12),_hit=false;for(let _k=0;_k<_n;_k++){if(b.gas<.1)break;if(botHit(5,'laser',.95,[12],.5)){b.gas-=.1;_hit=true}}if(_hit)b.laserCd=.1/Math.max(allocEffOf(_alloc,[12]),.05);else{b.laserCd=.3}} // laser gas 1/s per laser // laser slot arc only, kinetic arc does not authorize
    if(fight&&countId(b.slots,20)&&b.tech.includes(11)&&b.rocketCd<=0&&dd<900){let _ri=rocketSlotOf(b,Math.atan2(dy,dx)),_rc=isMoonIdx(b.moonSlots,_ri)?[18,9]:[30,15];if(b.min<_rc[0]||b.gas<_rc[1]||!rocketSpikeReady(b))b.rocketCd=.4;else if(botHit(100,'rocket',.7,[20],2.2)){b.min-=_rc[0];b.gas-=_rc[1];b.batteryCharge-=ROCKET_SPIKE;b.rocketCd=4}else{b.rocketCd=.4}} // rocket 30 minerals + 15 gas + 700-charge spike // spike consumed only on actual launch, not arc-blocked
    // satellites do not fight: vision/crash/discovery only
    b.droneCd=(b.droneCd||0)-h;if(countId(b.slots,30)&&(b.fightDrones||[]).length&&b.droneCd<=0&&dd<700&&eff>.3){b.droneCd=.8;botHit(12,'drone',.8,null,0)}
    let battleWant=null;
    let botR=Math.hypot(b.x,b.y),tgtR=Math.hypot(cand.x,cand.y);
    if(b.stance==='flee')battleWant=[-ux,-uy];
    else if(fight){let radial=dd>500?1:dd<360?-1:0;if(radial>0&&(botR<1050||tgtR<botR-160))radial=0;let strafe=inArc?.55:1.1;battleWant=[ux*radial-uy*strafe,uy*radial+ux*strafe]}
    else if(dd<520)battleWant=[-ux*.6-uy*.4,-uy*.6+ux*.4];
    else battleWant=null;
    let want=(this.isSir()&&b.stance!=='flee'&&countId(b.slots,17)&&b.gas>0)?null:botNavSlew(b,botNavWant(b,eff,battleWant,b.stance),h); /* fix225 Sirius objective steering overrides nav below: nav thrust+gas drain was double-charging bots (2.2/s vs 0.93/s income, gas empty 57s after Thruster, A3 never captured) */
    if(want){b.spool=Math.min(1,(b.spool||0)+.55*h);if(b._spoolCapUntilMt&&this.isSir()&&this.sir&&(now-this.sir.t0)/1000<b._spoolCapUntilMt)b.spool=Math.min(b.spool,.4);let wl=Math.hypot(want[0],want[1])||1,power=want[2]||1,od=(b.stance==='sun-escape'&&batteryCountOf(b.slots)&&(b.batteryCharge||0)>0)?1.5:1,ta=thrustAccel(b.x,b.y,countId(b.slots,17),b.mass,this.isSir())*.8*power*od*b.spool;moveX=want[0]/wl*ta;moveY=want[1]/wl*ta;if(od>1)b.batteryCharge=Math.max(0,b.batteryCharge-500*countId(b.slots,17)*b.spool*h);b.gas=Math.max(0,b.gas-h*0.67942*b.spool*power*od)}
    else b.spool=Math.max(0,(b.spool||0)-.9*h)}
   else{b.stance='truce';b.targetName=null;b.aimAng=null;b.aimPoint=null; // no hittable target: drop lock, barrel idle sway (client)
    let want=(this.isSir()&&countId(b.slots,17)&&b.gas>0)?null:botNavSlew(b,botNavWant(b,eff,null,'truce'),h); /* fix225 same double-drain guard, truce branch */
    if(want){b.spool=Math.min(1,(b.spool||0)+.55*h);if(b._spoolCapUntilMt&&this.isSir()&&this.sir&&(now-this.sir.t0)/1000<b._spoolCapUntilMt)b.spool=Math.min(b.spool,.4);let wl=Math.hypot(want[0],want[1])||1,power=want[2]||1,od=(b.stance==='sun-escape'&&batteryCountOf(b.slots)&&(b.batteryCharge||0)>0)?1.5:1,ta=thrustAccel(b.x,b.y,countId(b.slots,17),b.mass,this.isSir())*.8*power*od*b.spool;moveX=want[0]/wl*ta;moveY=want[1]/wl*ta;if(od>1)b.batteryCharge=Math.max(0,b.batteryCharge-500*countId(b.slots,17)*b.spool*h);b.gas=Math.max(0,b.gas-h*0.67942*b.spool*power*od)}
    else b.spool=Math.max(0,(b.spool||0)-.9*h)}
   if(this.isSir()&&b.stance!=='flee'&&countId(b.slots,17)&&b.gas>0){ /* fix152 objective steering overrides battle farm: planet bots actually travel A2/A3 */ // fix137 objective steering requires a real Thruster + gas like the player (was 45% free thrust with none: turbine-only bots landed/took off)
    let tg=this.sirBotTarget(b,now);
    if(tg){let dx=tg.x-b.x,dy=tg.y-b.y,dd=Math.hypot(dx,dy)||1;
     let _mx=(tg.vx||0)+dx/dd*Math.min(135,dd*.035),_my=(tg.vy||0)+dy/dd*Math.min(135,dd*.035); /* velocity-match desired near target */
     let _ref=0,_bd2=1e18;for(let _t2=0;_t2<2;_t2++){let _s2=sirStarAt(_t2,_mt),_dd2=Math.hypot(tg.x-_s2.x,tg.y-_s2.y);if(_dd2<_bd2){_bd2=_dd2;_ref=_t2}}
     let _st=sirStarAt(_ref,_mt),_ex=b.x-_st.x,_ey=b.y-_st.y,_r=Math.hypot(_ex,_ey)||1,_urx=_ex/_r,_ury=_ey/_r,_utx=-_ury,_uty=_urx;
     let _rt=Math.hypot(tg.x-_st.x,tg.y-_st.y)||1,_dr=_rt-_r,_vt=(b.vx-_st.vx)*_utx+(b.vy-_st.vy)*_uty;
     let _vrD=Math.max(-75,Math.min(75,_dr*.02)),_vtD=sirCirc(_r)*(_dr>1200?1.08:_dr<-1200?.94:1);if(_vt>_vtD&&_dr>0)_vtD=_vt; /* never brake prograde while climbing */
     let _ox=_st.vx+_urx*_vrD+_utx*_vtD+dx/dd*55,_oy=_st.vy+_ury*_vrD+_uty*_vtD+dy/dd*55;
     let _w=Math.max(0,Math.min(1,(dd-1400)/2600)); /* fix198 orbital transfer far, velocity-match near, parity client sirBotMove: old pure velocity-match braked tangential orbital speed and bots fell into their star; same thruster/gas/spool, no free thrust. Worker deploy held until quota refresh */
     let dvx=_mx*(1-_w)+_ox*_w-b.vx,dvy=_my*(1-_w)+_oy*_w-b.vy;
     let dl=Math.hypot(dvx,dvy)||1;b.spool=Math.min(1,(b.spool||0)+.55*h);if(b._spoolCapUntilMt&&_mt<b._spoolCapUntilMt)b.spool=Math.min(b.spool,.4);
     let ta=thrustAccel(_sd,0,countId(b.slots,17),b.mass,true)*.8*b.spool;
     let m=Math.min(ta,dl*1.4);moveX=dvx/dl*m;moveY=dvy/dl*m;
     b.gas=Math.max(0,b.gas-h*0.67942*b.spool*(ta?m/ta:0))}} /* fix225 scaled drain parity client sirBotMove: flat 1.1/s emptied A3 bots at arrival */
   {let _mm=Math.hypot(moveX,moveY);if(_mm>0&&countId(b.slots,17)&&b.gas>0){b.thrX=moveX/_mm;b.thrY=moveY/_mm}else if((b.spool||0)<=.02||!countId(b.slots,17)||b.gas<=0){b.thrX=0;b.thrY=0}} /* fix148 thr dir persists while spooling down, flame does not flicker off between steering ticks */ /* fix144 bot thrust dir for flame; spool already tracked */
   {let _sepX=0,_sepY=0;for(let q of[...humans,...this.bots.filter(z=>z!==b)]){if(!q||q.hp<=0)continue;let dx=b.x-q.x,dy=b.y-q.y,dd=Math.hypot(dx,dy),rr=radiusOf(b)+radiusOf(q)+110;if(dd>0.01&&dd<rr){let w=(1-dd/rr);_sepX+=dx/dd*w;_sepY+=dy/dd*w}}let _sl=Math.hypot(_sepX,_sepY);if(_sl>0.01&&countId(b.slots,17)&&b.gas>0){let _ta=thrustAccel(this.isSir()?_sd:Math.hypot(b.x,b.y),0,countId(b.slots,17),b.mass,this.isSir())*.9;b.spool=Math.min(1,(b.spool||0)+.55*h);moveX=moveX*.25+_sepX/_sl*_ta*Math.min(1,_sl*1.6);moveY=moveY*.25+_sepY/_sl*_ta*Math.min(1,_sl*1.6);b.thrX=moveX/(Math.hypot(moveX,moveY)||1);b.thrY=moveY/(Math.hypot(moveX,moveY)||1)}} /* fix185 bot separation steering: never bumper-push a landed/near Earth, thrust away inside rr+110 */
   if(b.landed&&!this.isSir()){let _bd=SOLAR_BODIES.find(z=>z.name===b.landed);if(_bd){let _bp=bodyPosOf(_bd,now/1000),_per=240*Math.pow(_bd.orbit/850,1.5),_aa=_bd.phase+6.283185307*((now/1000)/_per);b._landT=(b._landT||0)+h;b.x=_bp.x+(b._landNx||1)*(_bd.r+radiusOf(b));b.y=_bp.y+(b._landNy||0)*(_bd.r+radiusOf(b));b.vx=-Math.sin(_aa)*6.283185307*_bd.orbit/_per;b.vy=Math.cos(_aa)*6.283185307*_bd.orbit/_per;moveX=0;moveY=0;b.spool=0;b.thrX=0;b.thrY=0;b.specialRes=b.specialRes||{};let _have=b.specialRes[_bd.res]||0;b.specialRes[_bd.res]=_have+h*.08*countId(b.slots,33)*(_have<1?.45:1);
     if(b.specialRes[_bd.res]>=5||b._landT>110||b.hp<320){b.landed=null;b._sampleCd=now+90000;b.vx+=(b._landNx||1)*48;b.vy+=(b._landNy||0)*48}}else b.landed=null} /* fix189 worker bot landed+sample, takeoff at 5 pieces/110s/low hp */
   else if(!this.isSir()&&countId(b.slots,33)&&!(b._sampleCd>now)){for(let _bd of SOLAR_BODIES){let _bp=bodyPosOf(_bd,now/1000),_dx=b.x-_bp.x,_dy=b.y-_bp.y,_dd=Math.hypot(_dx,_dy)||1;if(_dd<_bd.r+radiusOf(b)+26){let _per=240*Math.pow(_bd.orbit/850,1.5),_aa=_bd.phase+6.283185307*((now/1000)/_per),_bvx=-Math.sin(_aa)*6.283185307*_bd.orbit/_per,_bvy=Math.cos(_aa)*6.283185307*_bd.orbit/_per;let _rvx=b.vx-_bvx,_rvy=b.vy-_bvy,_nx=_dx/_dd,_ny=_dy/_dd,_imp=-(_rvx*_nx+_rvy*_ny),_tang=Math.abs(_rvx*(-_ny)+_rvy*_nx);if(_imp<34&&_tang<48&&![...humans,...this.bots].some(q=>q!==b&&q.hp>0&&q.landed===_bd.name&&Math.hypot(b.x-q.x,b.y-q.y)<radiusOf(b)+radiusOf(q))){b.landed=_bd.name; /* fix368 no attach into attached overlap */b._landNx=_nx;b._landNy=_ny;b._landT=0;b.vx=_bvx;b.vy=_bvy;moveX=0;moveY=0}break}}} /* fix189 capture assist: worker bots had no planet collision, bumped/passed through */
   let px0=b.x,py0=b.y;
   if(this.isSir()){let[gx,gy]=sirAccel(b.x,b.y,_mt,MOMENTUM_INERTIA);b.vx+=(gx+moveX)*h;b.vy+=(gy+moveY)*h}
   else{let d=Math.hypot(b.x,b.y)||1,k=-gravG(d)/d;let[pgx,pgy]=planetGravOf(b.x,b.y,now/1000,[...this.players.values()]);
    b.vx+=(k*b.x/MOMENTUM_INERTIA+pgx/MOMENTUM_INERTIA+moveX)*h;b.vy+=(k*b.y/MOMENTUM_INERTIA+pgy/MOMENTUM_INERTIA+moveY)*h} // gravity/I, thruster full raw
   {let sp=Math.hypot(b.vx,b.vy),_cap=this.isSir()?1161:360;if(sp>_cap){b.vx*=_cap/sp;b.vy*=_cap/sp}} // pathological speed sanity clamp
   b.x+=b.vx*h;b.y+=b.vy*h;
   if(this.isSir()){if(sirStarDist(b.x,b.y,_mt)<=SIR_STAR_R+radiusOf(b))b.hp=0;
    else{let fr=Math.max(0,Math.min(1,(Math.hypot(b.x,b.y)-sirFarAt(_mt))/1500));b.hp=Math.max(0,b.hp-100*fr*fr*(3-2*fr)*h)}}
   else if(sunTouch(b,px0,py0))b.hp=0;else b.hp=Math.max(0,b.hp-farDps(Math.hypot(b.x,b.y))*h);
   if(b.hp<=0||b.fuel<=0){let _bt=b.team,_br=b.role,_sr=b.sirRank; /* fix187 battleScore NOT preserved: respawn clean score */
    if(this.isSir())this.sirCreditKill('bot:'+b.name,b.name,_bt,scoreOf(b),now,b.fuel<=0&&b.hp>0?'fuel':'direct');
    if(this.isSir()){let sp=this.sirHomeSpawn(_bt,now,b);Object.assign(b,freshBot(b.name,0,3000,_bt),sp);b.min=160;b.gas=40} /* fix133 no forward respawn: home belt, furthest from Earths */
    else{let sp=spawnFor((Math.random()*12)|0,[...this.players.values(),b,...this.bots.filter(q=>q!==b)],Math.random()*6.283); /* fix186 b=death spot */Object.assign(b,freshBot(b.name,sp.angle,sp.radius,_bt))}
    b.role=_br;b.sirRank=_sr;b.battleScore=0;b.discScore=0;b.score=scoreOf(b)}
   b.score=scoreOf(b);
  }
  // Contact resolution every sub-step: humans advance in local extrapolated
  // copy, bots separated from humans (human fixed, client-authoritative)
  // and each other, 3 passes for clusters. Damage to bots only here;
  // human collision damage stays client-side (no double). Cooldown gates
  // damage only, never separation.
  for(let p of humans){p.px=p.x;p.py=p.y;p.x+=(p.vx||0)*h;p.y+=(p.vy||0)*h}
  for(let iter=0;iter<3;iter++){
   for(let b of this.bots)for(let p of humans){
    let imp=collidePair(p,b,h,true,iter>0);
    if(iter===0&&imp>4&&(b.hitCd||0)<=0){let mu=1/(1/planetMassOf(p)+1/planetMassOf(b));
     let _cd=Math.min(90,mu*imp*imp*.11+imp*.35);b.hp=Math.max(0,b.hp-_cd);b.hitCd=1.5;
     this.sirTag('bot:'+b.name,b.team,{key:p.id,name:p.name,team:p.team},_cd+imp*3,now);
     this.sirTag(p.id,p.team,{key:'bot:'+b.name,name:b.name,team:b.team},_cd+imp*3,now)}}
   for(let i=0;i<this.bots.length;i++)for(let j=i+1;j<this.bots.length;j++){
    let a=this.bots[i],b=this.bots[j],imp=collidePair(a,b,h,false,iter>0);
    if(iter===0&&imp>4){let mu=1/(1/planetMassOf(a)+1/planetMassOf(b));
     let dmg=Math.min(90,mu*imp*imp*.11+imp*.35);
     if((a.hitCd||0)<=0){a.hp=Math.max(0,a.hp-dmg);a.hitCd=1.5;this.sirTag('bot:'+a.name,a.team,{key:'bot:'+b.name,name:b.name,team:b.team},dmg+imp*3,now)}
     if((b.hitCd||0)<=0){b.hp=Math.max(0,b.hp-dmg);b.hitCd=1.5;this.sirTag('bot:'+b.name,b.team,{key:'bot:'+a.name,name:a.name,team:a.team},dmg+imp*3,now)}}}}
   this.stepProjectiles(h,humans,now);
  }
 }
 uniqueName(requested,selfId,now){
  let base=cleanName(requested);
  // Only ACTIVE connections reserve a name. A left/inactive restore tombstone
  // keeps its planet for 120s but must not force AKSFSW -> AKSFSW 2/3.
  let activeSet=new Set(this.nameActive(now));
  let taken=new Set([...activeSet].filter(v=>v.id!==selfId).map(v=>v.name));
  if(!taken.has(base))return base;
  let m=base.match(/^(.*?)\s+(\d+)$/),stem=(m&&m[1])?m[1]:base,n=(m&&m[1])?+m[2]+1:2;
  while(true){let suffix=' '+n,cand=stem.slice(0,32-suffix.length).trimEnd()+suffix;
   if(!taken.has(cand))return cand;n++}
 }
 bucket(key,now,limit,amount){
  let b=this.rate.get(key);
  if(!b||now-b.t>=1000){b={t:now,n:0};this.rate.set(key,b)}
  if(b.n+amount>limit)return false;
  b.n+=amount;return true;
 }
 acceptShots(p,attacker,now){
  // Remote human shots relayed as projectile bodies: previously only the
  // damage event arrived, enemy human bullets were never rendered.
  let list=Array.isArray(p.shots)?p.shots.slice(0,40):[];
  const W={bullet:{slots:[10,11],dmg:15,life:2.2},laser:{slots:[12],dmg:5,life:0},
   rocket:{slots:[20],dmg:100,life:ROCKET_LIFE},satellite:{slots:[19],dmg:6,life:1.6},drone:{slots:[],tech:14,dmg:12,life:1.6}};
  for(let sh of list){
   if(!sh||!W[sh.src]||!sh.uid)continue;
   let rule=W[sh.src];
   if(rule.tech?!attacker.tech.includes(rule.tech):!rule.slots.some(id=>attacker.slots.includes(id)))continue;
   let shotId=attacker.id+':'+String(sh.uid).slice(0,48);
   if((this.shotEvents||[]).some(q=>q.shotId===shotId))continue;
   if(!this.bucket('shots:'+attacker.id,now,40,1))continue;
   if(sh.src==='bullet'){let _si=sh.slot|0;if(![10,11].includes(attacker.slots[_si]))continue;
    let _el=Math.max(0,(now-(attacker._magAt||now))/1000);attacker._magAt=now;magTickOf(attacker,_el,null);
    if(!magSpendOf(attacker,_si))continue} /* fix371 Worker owns human magazine validation */
   let x=clamp(sh.x,-20000,20000,attacker.x),y=clamp(sh.y,-20000,20000,attacker.y);
   if(Math.hypot(x-attacker.x,y-attacker.y)>600)continue; // muzzle near shooter
   this.recordShot({shotId,src:sh.src,slot:sh.slot|0,ang:clamp(sh.ang,-Math.PI,Math.PI,0),
    head:clamp(sh.ang,-Math.PI,Math.PI,0),x,y,
    vx:clamp(sh.vx,-700,700,0),vy:clamp(sh.vy,-700,700,0),
    dmg:clamp(sh.dmg,0,rule.dmg,rule.dmg),life:rule.life,
    ownerName:attacker.name,ownerId:attacker.id,ownerVx:attacker.vx||0,ownerVy:attacker.vy||0,
    targetName:sh.targetName?String(sh.targetName).slice(0,32):null,
    hx:Number.isFinite(+sh.hx)?clamp(sh.hx,-20000,20000,x):null,
    hy:Number.isFinite(+sh.hy)?clamp(sh.hy,-20000,20000,y):null,t:now});
  }
 }
 acceptEvents(p,attacker,now){
  let activeSet=new Set(this.active(now));
  let list=Array.isArray(p.events)?p.events.slice(0,21):[];
  let accepted=[];
  for(let ev of list){
   let drop=reason=>{this.stats.evDrop++;this.log('ev_drop',{id:attacker.id,reason})};
   if(!ev||ev.type!=='damage'||!ev.id||!ev.target){drop('shape');continue}
   let evId=String(ev.id).slice(0,64),targetId=String(ev.target).slice(0,40);
   let src=normalizeSrc(ev.src),rule=EVENT_RULES[src];
   let key=attacker.id+'\0'+evId;
   if(!rule){drop('src');continue}
   if(this.eventKeys.has(key)){drop('dup');continue}
   if(targetId===attacker.id){drop('self');continue}
   let targetBot=targetId.startsWith('bot:')?this.bots.find(b=>b.name===targetId.slice(4)):null;
   let target=targetBot||this.players.get(targetId);
   if(!target||(!targetBot&&!activeSet.has(target))){drop('target_inactive');continue}
   if((this.isArena()||this.isSir())&&Number.isInteger(attacker.team)&&attacker.team===target.team){drop('friendly');continue}
   if(src==='drone'&&!countId(attacker.slots,30)){drop('no_weapon');continue}
   if(rule.slots&&!rule.slots.some(id=>attacker.slots.includes(id))){drop('no_weapon');continue}
   let dmg=clamp(ev.dmg,0,rule.cap,0);
   if(dmg<=0){drop('dmg');continue}
   let a=extrapolated(attacker,now,this.room,this.sir&&this.sir.planets),t=targetBot?target:extrapolated(target,now,this.room,this.sir&&this.sir.planets);
   let dist=Math.hypot(a.x-t.x,a.y-t.y);
   // Collision: planets must actually be touching (radii grow with mass).
   let range=src==='collision'?Math.max(rule.range,radiusOf(attacker)+radiusOf(target)+30):rule.range;
   if(dist>range){drop('range');continue}
   let hx=clamp(ev.hx,-42000,42000,t.x),hy=clamp(ev.hy,-42000,42000,t.y);
   let impactMax=src==='collision'?radiusOf(target)+70:200;
   if(Math.hypot(hx-t.x,hy-t.y)>impactMax){drop('impact');continue}
   if(!this.bucket('ev:'+attacker.id,now,30,1)){drop('rate_events');continue} // legit dual machine guns ~18 hits/s + laser/rocket
   if(!this.bucket('pair:'+attacker.id+'>'+targetId,now,600,dmg)){drop('rate_pair_dmg');continue} // was 120/s: legit dual kinetic 225dps mostly dropped, bot never died
   if(!this.bucket('recv:'+targetId,now,900,dmg)){drop('rate_recv_dmg');continue}
   let dvx=clamp(ev.dvx,-2.6,2.6,0),dvy=clamp(ev.dvy,-2.6,2.6,0);
   let dvl=Math.hypot(dvx,dvy);if(dvl>2.6){dvx*=2.6/dvl;dvy*=2.6/dvl} // momentum cap, no catapult via forged event
   this.eventKeys.add(key);this.stats.evOk++;
   this.sirTag(targetId,target.team,{key:attacker.id,name:attacker.name,team:attacker.team},dmg+Math.hypot(dvx,dvy)*2,now);
   if(targetBot){let sd=src!=='laser'&&countId(targetBot.slots,28)&&targetBot.min>0&&targetBot.shieldOn!==false?dmg*.75:dmg;
    let _wasAlive=targetBot.hp>0;targetBot.hp=Math.max(0,targetBot.hp-sd);queueKick(targetBot,dvx,dvy);targetBot.flashAt=now;
    if(_wasAlive&&targetBot.hp<=0){this.sirEnsure(now);this.sirCreditKill(targetId,targetBot.name,targetBot.team,scoreOf(targetBot),now,'direct')}
   }else{let out={id:evId,type:'damage',target:targetId,dmg,src,hx,hy,dvx,dvy,from:attacker.id,t:now,shotId:ev.shotId?String(ev.shotId).slice(0,80):null};
    this.events.push(out);accepted.push(out)}
  }
  if(this.events.length>MAX_EVENTS)this.events=this.events.slice(-MAX_EVENTS);
  if(accepted.length&&this.sql){
   // Events batch: one transaction for the whole accepted batch.
   let write=()=>{for(let out of accepted){
    this.sql.exec(`INSERT OR IGNORE INTO events(ev_id,from_id,target_id,payload_json,created_at)
      VALUES(?,?,?,?,?)`,out.id,out.from,out.target,JSON.stringify(out),now);
    this.stats.dbWrites++;
   }};
   try{if(this.sql.transactionSync)this.sql.transactionSync(write);else write()}catch(e){}
  }
  return accepted;
 }

 isSir(){return this.room.startsWith('SIRIUS')} /* fix133 dated instance names */
 isArena(){return this.room.startsWith('ARENA')}
 sqlFail(e){let m=String(e&&e.message||e);if(/rows read or written|free tier/i.test(m)){this.sql=null;this.log('sql_quota_off',{reason:m.slice(0,160)})}return m}
 metaGet(key){if(!this.sql)return null;try{for(let row of this.sql.exec("SELECT val FROM room_meta WHERE key=?",key)){try{return JSON.parse(row.val)}catch(e){}}}catch(e){this.sqlFail(e)}return null} /* fix194 quota error must degrade to memory-only, never 1101 arena/state */
 metaSet(key,val){if(!this.sql)return;try{this.sql.exec(`INSERT INTO room_meta(key,val,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET val=excluded.val,updated_at=excluded.updated_at`,key,JSON.stringify(val),Date.now());this.stats.dbWrites++}catch(e){this.sqlFail(e)}}
 sirPersist(force=false){if(!this.sir)return;let now=Date.now();if(!force&&now-(this._sirPersistAt||0)<60000)return; /* fix218 60s checkpoint */this._sirPersistAt=now;this.metaSet('sirius_state',this.sir)} /* fix194 was ~1 write/s = 86400/day, burned DO free rows-written quota */
 sirAnnounce(text,now,extra){let st=this.sir;st.ann.push({id:++st.annSeq,t:now,text,...(extra||{})});st.ann=st.ann.slice(-30);this.log('sirius_announce',{text})}
 // fix118 team kill: 15s hostile-contribution ledger per victim. On a
 // credited Sirius death the battle-score pool (300 + 8% of victim score,
 // same pool as client) is split between killer + every assistant on the
 // killer's team with >=25 contribution, proportional to contribution,
 // rounding remainder to killer so shares sum exactly to the pool. Team
 // Exact announcement carries the split. No team score (fix133).
 sirTag(vKey,vTeam,atk,amt,now){if(!this.isSir()||!atk||!(amt>0))return;
  if(!(atk.team===0||atk.team===1)||atk.team===vTeam||atk.key===vKey)return;
  this.sirTags=this.sirTags||new Map();let m=this.sirTags.get(vKey);
  if(!m){m=new Map();this.sirTags.set(vKey,m)}
  let e=m.get(atk.key)||{key:atk.key,name:atk.name,team:atk.team,amt:0,t:now};
  e.amt+=amt;e.t=now;e.name=atk.name;m.set(atk.key,e)}
 sirCreditKill(vKey,vName,vTeam,vScore,now,cause){if(!this.isSir()||!this.sir)return null;
  let m=this.sirTags&&this.sirTags.get(vKey);if(!m)return null;
  this.sirTags.delete(vKey); // once only: respawn starts a fresh ledger
  let list=[...m.values()].filter(e=>now-e.t<=15000).sort((x,y)=>y.amt-x.amt);
  let minAmt=cause==='fuel'?150:10; /* fix189 asteroid last-hit credits contributing player */
  if(!list.length||list[0].amt<minAmt)return null;
  let killer=list[0],crew=list.filter(e=>e.team===killer.team&&e.amt>=25);
  let pool=Math.round(300+(vScore||1500)*.15) /* fix191 parity client */,tot=crew.reduce((t,e)=>t+e.amt,0),paid=0;
  let shares=crew.map((e,i)=>{let sh=i===0?0:Math.floor(pool*e.amt/tot);paid+=sh;return{key:e.key,name:e.name,team:e.team,share:sh}});
  shares[0].share=pool-paid;
  for(let s of shares){
   if(s.key.startsWith('bot:')){let b=this.bots.find(q=>q.name===s.key.slice(4));if(b){b.battleScore=(b.battleScore||0)+s.share;b.score=scoreOf(b);this.dirtyBots=true}}
   else{let p=this.players.get(s.key);if(p){p.battleScore=(p.battleScore||0)+s.share;p.score=scoreOf(p);this.dirty.add(p.id)}}}
  this.sir.kills[killer.team]++;
  let text=vName+' down'; /* fix133 no team score */
  this.sirAnnounce(text,now,{kind:'teamkill',victim:vName,team:killer.team,cause:cause||'direct',shares:shares.map(s=>({name:s.name,share:s.share,team:s.team}))});
  this.sirPersist();return shares}
 humanCount(now){return[...this.players.values()].filter(v=>!v.leftAt&&(!v.idleSince||now-v.idleSince<=IDLE_MS)&&now-v.t<=30000).length} /* fix280 heartbeat expiry counts */
 sirElapsed(now){let st=this.sir;if(!st)return 0;return Math.max(0,((st.pausedAt||now)-st.t0)/1000)} /* fix219 match clock freezes while empty */
 sirResume(now){let st=this.sirEnsure(now);if(!st||st.ending)return st;this._sirUnpause(now);st=this.sir;st.lastHumanAt=now;return st}
 _sirUnpause(now){let st=this.sir;if(!st||st.ending)return st;
  if(st.pausedAt){let pausedFor=now-st.pausedAt;
   if(pausedFor>300000){ /* empty over 5m: fresh match instead of inheriting developed bots at a stale clock */
    this.sirResetMatch(now,-1,'',now);this.sir.lastEnding=null;this.sir.pausedAt=0;this.sir.lastHumanAt=now;this.sirPersist(true);return this.sir}
   st.t0+=pausedFor;st.pausedAt=0;
   for(let v of this.players.values()){v.t+=pausedFor;if(v.leftAt)v.leftAt+=pausedFor;v._sirT0=st.t0} /* planet extrapolation excludes paused time too */
   this.botsT=now;this.sirLast=now;this.sirPersist(true)}
  return st}
 sirEnsure(now){
  if(!this.isSir())return null;
  if(!this.sir){let saved=this.metaGet('sirius_state');
   /* fix133 state-shape versioning: pre-133 saves (old capture/score rules)
      never leak into the reworked match; only ver:133 state restores. */
   if(saved&&saved.ver===145&&saved.t0&&Array.isArray(saved.planets)&&saved.planets.length===6&&Array.isArray(saved.anchors))this.sir=saved;
   else{this.sir=sirFreshState(now);this.sir.pausedAt=now;this.sirPersist()}}
  let st=this.sir,elapsed=this.sirElapsed(now);
  if(st.ending){
   if(now>=st.ending.endAt){let w=st.ending.winner,why=st.ending.banner;
    /* long-idle DO: skip stale cycles, fresh match from now */
    let newT0=now-st.ending.endAt>SIR_DUR*1000?now:st.ending.endAt;
    this.sirResetMatch(now,w,why,newT0)}}
  else if(elapsed>=SIR_DUR){
   let{totals}=sirTotalsOf(st);
   let winner=totals[0]===totals[1]?-1:(totals[0]>totals[1]?0:1);
   if(elapsed-SIR_DUR>120){ /* nobody watched the ending: reset directly */
    this.sirResetMatch(now,winner,winner<0?'Draw \u2014 new match started.':SIR_NAMES[winner]+' wins \u2014 new match started.',now)}
   else this.sirBeginEnding(now,winner,'timeout')}
  else{ /* fix219 Assault timer only moves while a human is in it; settlement above always finishes */
   if(this.humanCount(now)>0){if(st.pausedAt)this._sirUnpause(now);st=this.sir;st.lastHumanAt=now} /* human syncing again after a gap unpauses without needing rejoin */
   else if(!st.pausedAt){
    if(!st.lastHumanAt){this.sirResetMatch(now,-1,'',now);this.sir.lastEnding=null;st=this.sir;st.pausedAt=now;st.lastHumanAt=now;this.sirPersist(true)} /* pre-fix219 empty state: fresh match waiting paused */
    else{st.pausedAt=Math.max(st.t0,st.lastHumanAt);this.sirPersist(true)}}}
  if(!this.sir.ending&&this.sir.banner){this.sir.banner='';this.sir.winner=-1} /* fix143 clear stale carried banner in saved state */
  for(let v of this.players.values())v._sirT0=this.sir.t0;
  return this.sir}
 sirBeginEnding(now,winner,reason){
  let st=this.sir;if(!st||st.ending)return st&&st.ending;
  let{totals,perAnchor}=sirTotalsOf(st);
  let banner=winner<0?'Draw '+totals[0].toFixed(1)+'\u2013'+totals[1].toFixed(1):SIR_NAMES[winner]+' wins '+totals[0].toFixed(1)+'\u2013'+totals[1].toFixed(1);
  st.ending={winner,reason,totals,perAnchor,weights:SIR_ANCHOR_W,endAt:now+60000,banner,prevT0:st.t0,planets:st.planets.map(b=>({sys:b.sys,name:b.name,owner:b.owner,prog:_r2(b.prog),progTeam:b.progTeam}))}; /* fix144 60s grand ending */
  st.winner=winner;st.banner=banner;
  this.sirAnnounce(banner,now,{kind:'ending',winner,reason});
  this._phaseBroadcast='settlement';this.sirPersist(true);this.log('sirius_ending',{winner,reason,totals});
  return st.ending}
 freshPlanet(v){ /* fix144 new match = full fresh planet, scores+mass reset */
  Object.assign(v,{hp:1000,slots:[0,0,0,0,0],moonSlots:[],moonAng:null,moonPhase:null,moonHp:null,
   min:130,gas:25,mass:15626,fuel:1800,tech:[],upg:[],upgChoice:{},upgFrom:0,upgTo:0,upgLeft:0,
   research:0,researchLeft:0,battleScore:0,discScore:0,disc:[],discovered:[],specialRes:{},labUp:[],
   sats:[],satLife:[],mineDrones:[],fightDrones:[],landed:null,shieldOn:false,batteryCharge:0,
   aimAng:null,aimPoint:null,targetName:null,thrX:0,thrY:0,spool:0,rocketCd:0,stance:'truce'});
  v.score=scoreOf(v);return v}
 sirResetMatch(now,winner,why,newT0){
  let prevAnn=this.sir?this.sir.ann:[],prevSeq=this.sir?this.sir.annSeq:0;
  let prevEnding=this.sir&&this.sir.ending?this.sir.ending:null;
  if(!prevEnding&&this.sir){let{totals,perAnchor}=sirTotalsOf(this.sir);prevEnding={winner,reason:'timeout',totals,perAnchor,weights:SIR_ANCHOR_W,endAt:now,banner:why,prevT0:this.sir.t0}}
  this.sir=sirFreshState(newT0||now); /* fix143: do not carry previous winner/banner into fresh match (late joiners saw stale 'wins' banner mid-match) */
  {let _hum=this.humanCount(now);this.sir.pausedAt=_hum?0:(newT0||now);this.sir.lastHumanAt=_hum?now:(newT0||now)} /* fix219 fresh match waits paused until a human joins */
  this.sir.lastEnding=prevEnding; /* fix144 clients in old match that missed ending window replay it once; late joiners ignore */
  this.sir.ann=prevAnn;this.sir.annSeq=prevSeq;this.sirLast=now;this.sirTags=new Map();
  let mt=0,placed=[];
  for(let v of this.players.values()){if(v.team!==0&&v.team!==1)v.team=placed.filter(q=>q.team===0).length<=placed.filter(q=>q.team===1).length?0:1;
   let sp=sirSpawnAt(v.team,0,mt,placed);this.freshPlanet(v);Object.assign(v,sp);v.leftAt=0;v.t=now; /* fix258 reset-placed planet is fresh now: stale t made join-restore extrapolate up to 20m of gravity from home spawn, flinging it across/enemy system */v._resetT0=this.sir.t0;this.dirty.add(v.id);placed.push(v)}
  this.sirEnsureBots(now,true);
  for(let b of this.bots){let sp=sirSpawnAt(b.team,0,mt,placed);let _role=b.role;this.freshPlanet(b);Object.assign(b,sp);b.role=_role;placed.push(b)}
  this._phaseBroadcast='playing';this.dirtyBots=true;this.sirPersist(true);this.flushSql(true,true);
  this.log('sirius_reset',{winner,why})}
 sirEnsureBots(now,forcePlace){
  if(!this.isSir())return;
  /* fix138 fixed 5v5 bots always (10 bots, 5 per team); humans are extra
     on top and never replace a bot. Join/leave/rejoin/terminate never
     adds, pops, teleports, team-flips or resets existing bots (fix136
     persistence preserved). Only a genuine bot deficit (legacy fill
     roster, reload) is topped up to 5 per team, placing only new bots.
     forcePlace is match-reset only. */
  let humans=this.active(now).filter(v=>!v.leftAt);
  let mt=this.sir?this.sirElapsed(now):0; /* fix258 paused clock, not wall t0 */
  let usedNames=new Set([...humans.map(v=>v.name),...this.bots.map(b=>b.name)]);
  let botTeam=[0,0];
  for(let b of this.bots)if(b.team===0||b.team===1)botTeam[b.team]++;
  for(let b of this.bots)if(b.team!==0&&b.team!==1){ /* fresh arena-style roster: no Sirius team yet */
   let team=botTeam[0]<=botTeam[1]?0:1;b.team=team;botTeam[team]++;
   let sp=sirSpawnAt(team,botTeam[team],mt,[...humans,...this.bots.filter(q=>q!==b)]);
   Object.assign(b,sp);b.hp=b.hp>0?b.hp:1000}
  if(forcePlace){ /* match reset only: legacy uneven/oversize roster -> exactly 5/5 */
   for(let b of this.bots)if(botTeam[b.team]>5&&botTeam[1-b.team]<5){botTeam[b.team]--;b.team=1-b.team;botTeam[b.team]++}
   let keep=[0,0];this.bots=this.bots.filter(b=>keep[b.team]++<5);
   botTeam=[Math.min(keep[0],5),Math.min(keep[1],5)]}
  while(botTeam[0]<5||botTeam[1]<5){
   let nm=BOT_NAMES.find(n=>!usedNames.has(n))||('Bot '+(this.bots.length+1));usedNames.add(nm);
   let team=botTeam[0]<5&&(botTeam[1]>=5||botTeam[0]<=botTeam[1])?0:1;botTeam[team]++;
   let b=freshBot(nm,0,3000,team);b.min=160;b.gas=40;
   let sp=sirSpawnAt(team,botTeam[team],mt,[...humans,...this.bots]);
   Object.assign(b,sp);b.team=team;b.hp=1000;b.fuel=1800;
   this.bots.push(b)}
  let perTeam=[0,0];
  for(let b of this.bots){
   if(b.team!==0&&b.team!==1){b.team=botTeam[0]<=botTeam[1]?0:1;botTeam[b.team]++;
    let sp=sirSpawnAt(b.team,perTeam[b.team],mt,[...humans,...this.bots.filter(q=>q!==b)]);
    Object.assign(b,sp);b.hp=b.hp>0?b.hp:1000}
   if(forcePlace){let sp=sirSpawnAt(b.team,perTeam[b.team],mt,[...humans,...this.bots.filter(q=>q!==b)]);
    Object.assign(b,sp);b.hp=1000;b.fuel=1800}
   else if(!Number.isFinite(b.x)||!Number.isFinite(b.y)){
    let sp=sirSpawnAt(b.team,perTeam[b.team],mt,[...humans,...this.bots.filter(q=>q!==b)]);
    Object.assign(b,sp)}
   b.role=perTeam[b.team]%5;b.sirRank=perTeam[b.team];perTeam[b.team]++}
  this.dirtyBots=true}
 sirHomeSpawn(team,now,self){
  let st=this.sirEnsure(now),mt=st?this.sirElapsed(now):0;
  let others=[...this.active(now).filter(v=>v!==self),...this.bots.filter(b=>b!==self)];
  return{...sirSpawnAt(team,0,mt,others),forward:null}} /* fix133 spawn always home belt 4200-4800, furthest from Earths; no forward respawn */
 sirStage(team,mt){let st=this.sir;let own=st.planets.filter(b=>b.sys===team&&!sirExplodedIdx(sirBodyIdx(b.name),mt));
  let held=own.filter(b=>b.owner===team).length,ph=Math.max(...st.anchors.filter(a=>a.star===team).map(a=>a.phase||1));
  if(mt>=SIR_CLOSE_T||(ph>=3&&held>=3))return 3; /* fix180 phase3+all own planets/closing: 0/4/1; Aegis P3 alone kept planet bots (was A2/A3 never captured, bots stuck A1) */
  if(ph>=2||held>=2)return 2; /* own anchor phase2 or enough planets: 3/1/1 */
  return 1} /* stage1 4/0/1; sandbox roles doubled 8/0/2,6/2/2,0/8/2 */
 sirObjective(team,mt){
  let st=this.sir,enemy=1-team;
  let live=st.planets.filter(b=>!sirExplodedIdx(sirBodyIdx(b.name),mt));
  let threatened=[...st.anchors.filter(a=>a.star===team&&!a.destroyed&&(a.prog>.02||a.contested)).map(a=>({kind:'anchor',star:team,anchorKind:a.kind,name:a.name+' Anchor',urg:a.prog+(a.contested?.2:0)})),
   ...live.filter(b=>b.owner===team&&(b.prog>.02||b.contested)).map(b=>({kind:'planet',sys:b.sys,name:b.name,urg:b.prog+(b.contested?.2:0)}))].sort((a,b)=>b.urg-a.urg);
  if(threatened.length&&threatened[0].urg>.55)return threatened[0];
  let crownLocked=mt<SIR_CLOSE_T&&st.anchors.some(x=>x.star===enemy&&x.kind<2&&!x.destroyed);
  let anchors=st.anchors.filter(a=>a.star===enemy&&!a.destroyed&&!(a.kind===2&&crownLocked));
  let planets=live.filter(b=>b.owner!==team).sort((a,b)=>{
   let va=st.anchors.find(z=>z.star===team&&z.kind===sirBodyIdx(a.name))?.phase||1;
   let vc=st.anchors.find(z=>z.star===team&&z.kind===sirBodyIdx(b.name))?.phase||1;
   return ((a.sys===team?0:100)+(va<3?0:10)+sirBodyIdx(a.name))-((b.sys===team?0:100)+(vc<3?0:10)+sirBodyIdx(b.name))});
  let stage=this.sirStage(team,mt);
  if(stage>=3&&anchors.length)return{kind:'anchor',star:enemy,anchorKind:(mt>=SIR_CLOSE_T?anchors[anchors.length-1]:anchors[0]).kind,name:(mt>=SIR_CLOSE_T?anchors[anchors.length-1]:anchors[0]).name+' Anchor'}; /* fix147 no anchor rush before stage3 objective */
  if(planets.length)return{kind:'planet',sys:planets[0].sys,name:planets[0].name};
  if(planets.length)return{kind:'planet',sys:planets[0].sys,name:planets[0].name};
  return null}
 sirBotTarget(b,now){
  let st=this.sir;if(!st||st.ending)return null;let mt=Math.max(0,(now-st.t0)/1000),team=b.team,enemy=1-team;
  let role=b.role||0,target=null;
  let ownThreat=st.anchors.filter(a=>a.star===team&&!a.destroyed&&(a.prog>0.02||a.contested));
  let live=st.planets.filter(x=>!sirExplodedIdx(sirBodyIdx(x.name),mt));
  let ownPlanetThreat=live.filter(x=>x.owner===team&&(x.prog>0.02||x.contested));
  let nearExploding=mt>=2580&&mt<SIR_CLOSE_T&&live.some(x=>sirBodyIdx(x.name)<2&&(()=>{let bp=sirBodyAt(x.sys,sirBodyIdx(x.name),mt);return Math.hypot(bp.x-b.x,bp.y-b.y)<bp.r+1200})());
  if(b.hp<300||b.fuel<240){let s=sirStarAt(team,mt);target={x:s.x,y:s.y,vx:s.vx,vy:s.vy,ring:4839}}
  else if(nearExploding){let a3=live.find(x=>x.sys===team&&sirBodyIdx(x.name)===2);target=a3?{...sirBodyAt(a3.sys,2,mt),ring:1000}:(()=>{let s=sirStarAt(team,mt);return{x:s.x,y:s.y,vx:s.vx,vy:s.vy,ring:4839}})()}
  else{let stage=this.sirStage(team,mt),ownMissing=live.some(x=>x.sys===team&&x.owner!==team),closingPlanet=mt>=SIR_CLOSE_T&&live.some(x=>sirBodyIdx(x.name)===2&&x.owner!==team);
   let job=role===4?'defence':closingPlanet?(role>=2?'planet':'anchor'):ownMissing?'planet':stage>=3?'anchor':(stage===2&&role===3)?'anchor':'planet'; /* fix182 own missing 2+2 planet; closing A3/B3 */
   {let need=st.anchors.some(a=>a.star===team&&!a.destroyed&&((a.kind===2&&a.prog>0)||a.prog>=.5))?3:(ownThreat.length||ownPlanetThreat.length)?2:1; /* fix147 dynamic defence, FOV-legal signals only: anchor shadow prog, own-band planet capture */
    let sets=Math.max(1,Math.round(this.bots.filter(x=>x.team===team).length/5)),extra=(need-1)*sets;if(ownMissing)extra=need>=3?Math.min(extra,sets):0;
    if(extra>0&&job!=='defence'){let cand=[];for(let r of[0,1,2,3])for(let q=0;q<sets;q++)cand.push([r,q]);
     let mySet=(b.sirRank||0)>=5?1:0;if(cand.slice(0,extra).some(([r,q])=>r===role&&q===mySet))job='defence'}}
   if(job==='defence'){ /* always guard charging planet first, then threatened anchor, else lowest-phase charging planet */
    if(ownPlanetThreat.length){let bp=sirBodyAt(ownPlanetThreat[0].sys,sirBodyIdx(ownPlanetThreat[0].name),mt);target={...bp,ring:bp.r+500}}
    else if(ownThreat.length)target={...sirAnchorAt(ownThreat[0],mt),ring:700};
    else{let guard=live.filter(x=>x.sys===team&&x.owner===team).sort((a,c)=>(st.anchors.find(z=>z.star===team&&z.kind===sirBodyIdx(a.name))?.phase||1)-(st.anchors.find(z=>z.star===team&&z.kind===sirBodyIdx(c.name))?.phase||1))[0];
     if(guard){let bp=sirBodyAt(guard.sys,sirBodyIdx(guard.name),mt);target={...bp,ring:bp.r+500}}}}
   else if(job==='planet'){ /* fix152 split own A2/A3: roles0-1 -> planet2, roles2-3 -> planet3, then nearest not-owned */
    let wantIdx=role<2?1:2;
    let list=live.filter(x=>x.owner!==team);
    list.sort((a,c)=>{let pa=sirBodyAt(a.sys,sirBodyIdx(a.name),mt),pc=sirBodyAt(c.sys,sirBodyIdx(c.name),mt);
     let ka=(a.sys===team&&sirBodyIdx(a.name)===wantIdx?0:a.sys===team?10000:20000)+Math.hypot(pa.x-b.x,pa.y-b.y);
     let kc=(c.sys===team&&sirBodyIdx(c.name)===wantIdx?0:c.sys===team?10000:20000)+Math.hypot(pc.x-b.x,pc.y-b.y);
     return ka-kc});
    if(list[0]){let bp=sirBodyAt(list[0].sys,sirBodyIdx(list[0].name),mt);target={...bp,ring:bp.r+420}}
    else if(ownPlanetThreat.length){let bp=sirBodyAt(ownPlanetThreat[0].sys,sirBodyIdx(ownPlanetThreat[0].name),mt);target={...bp,ring:bp.r+500}}}
   else{ /* anchor job: grouped shared target, never solo early (stage-gated) */
    let crownLocked=mt<SIR_CLOSE_T&&st.anchors.some(x=>x.star===enemy&&x.kind<2&&!x.destroyed);
    let list=st.anchors.filter(a=>a.star===enemy&&!a.destroyed&&!(a.kind===2&&crownLocked));
    if(list.length)target={...sirAnchorAt(mt>=SIR_CLOSE_T?list[list.length-1]:list[0],mt),ring:700}}}
  if(!target){let s=sirStarAt(enemy,mt);target={x:s.x,y:s.y,vx:s.vx,vy:s.vy,ring:4839}}
  let fa=(b.sirRank||0)*2.399963+team*1.3;
  target.x+=Math.cos(fa)*(target.ring||300)*0.55;target.y+=Math.sin(fa)*(target.ring||300)*0.55;
  return target}
 sirCaptureStep(obj,x,y,ring,capTime,dt,label,locked,pres,now,meta,mtNow){mtNow=mtNow||0;
  /* fix133: pres[team] = capture contributions of Earths in ring.
     Both teams present = complete stall. Planets reversible + signed
     neutral progress + empty decay. Anchors enemy-only, never rewind. */
  let inRing=[pres[0].length>0,pres[1].length>0];
  obj.contested=inRing[0]&&inRing[1];obj.pres=[pres[0].length,pres[1].length]; /* fix147 presence counts for charge stall */
  if(obj.destroyed)return false;
  if(locked){obj.prog=0;obj.progTeam=-1;return false} /* Crown invulnerable until Aegis+Lance destroyed */
  let announce=atk=>{for(let th of[0.25,0.5,0.75,0.9]){let lvl=th===0.9?4:Math.round(th*4);
    if(obj.prog>=th&&obj.announced<lvl){obj.announced=lvl;
     this.sirAnnounce(label+' capture '+Math.round(th*100)+'% by '+SIR_NAMES[atk],now,{kind:'checkpoint',anchor:!!(meta&&meta.anchor),star:meta?meta.star:-1,kindIdx:meta?meta.kindIdx:-1,level:lvl,atk})}}};
  if(meta&&meta.anchor){
   let atk=1-obj.star;
   if(inRing[atk]&&!inRing[obj.star]){
    obj.progTeam=atk;
    let _crown=this.sir.anchors.find(a=>a.star===obj.star&&a.kind===2);let _shield=(_crown&&!_crown.destroyed&&(_crown.phase||1)>=3&&!(mtNow<SIR_CLOSE_T&&this.sir.anchors.some(x=>x.star===obj.star&&x.kind<2&&!x.destroyed))&&sirNovaActive(mtNow))?.5:1;obj.prog=Math.min(1,obj.prog+sirTeamPower(pres[atk])*dt/capTime*_shield);
    announce(atk);
    if(obj.prog>=1){obj.destroyed=true;obj.prog=1;obj.tele=null;
     this.sirAnnounce(label+' destroyed by '+SIR_NAMES[atk],now,{kind:'destroyed',anchor:true,star:obj.star,kindIdx:obj.kind,atk});
     return true}}
   return false} /* owner presence stalls; empty never decays */
  /* planet */
  if(obj.contested)return false; /* both present: stall */
  let team=inRing[0]?0:inRing[1]?1:-1;
  if(team<0)return false; /* fix136 NO natural decay: empty ring holds progress exactly */
  let power=sirTeamPower(pres[team]);
  if(obj.owner===team){ /* owner alone rewinds enemy progress */
   if(obj.prog>0&&obj.progTeam!==team){obj.prog=Math.max(0,obj.prog-power*dt/capTime);
    if(obj.prog===0){obj.progTeam=-1;obj.announced=0}}
   return false}
  if(obj.owner===-1&&obj.prog>0&&obj.progTeam!==team){
   /* signed neutral: erase existing progress first, carry remainder */
   obj.prog-=power*dt/capTime;
   if(obj.prog<=0){obj.prog=-obj.prog;obj.progTeam=team;obj.announced=0}
   else return false;
  }else{obj.progTeam=team;obj.prog+=power*dt/capTime}
  announce(team);
  if(obj.prog>=1){let prev=obj.owner;obj.owner=team;obj.prog=0;obj.progTeam=-1;obj.announced=0;
   this.sirAnnounce(label+' vision band '+(prev>=0?'taken':'captured')+' by '+SIR_NAMES[team],now,{kind:'captured',anchor:false,atk:team,prev});
   return true}
  return false}
 sirAdvance(now){
  if(!this.isSir()||this._sirBusy)return null;
  this._sirBusy=true;
  try{
   let st=this.sirEnsure(now);if(!st)return null;
   if(st.ending||st.pausedAt)return st; /* capture frozen during ending animation and while empty */
   this.sirEnsureBots(now,false);
   if(!this.sirLast)this.sirLast=now;
   let dt=Math.min(1,Math.max(0,(now-this.sirLast)/1000));this.sirLast=now; /* fix143 bounded catch-up 1s: rejoin snapshot must not freeze */
   let mt=Math.max(0,(now-st.t0)/1000);
   let changed=false;st.objective=[this.sirObjective(0,mt),this.sirObjective(1,mt)];
   if(dt<=0)return st;
   if(mt>=2640&&mt<SIR_CLOSE_T&&!st.warn44){st.warn44=true;this.sirAnnounce('A1/A2/B1/B2 unstable — explosion at 45:00, evacuate',now,{kind:'closing'});changed=true}
   if(mt>=SIR_CLOSE_T&&!st.close45){st.close45=true;this.sirAnnounce('Sirius closing — Crown unlocked',now,{kind:'closing'});
    for(let bd of st.planets){let i=sirBodyIdx(bd.name);if(i>=2)continue;let bp=sirBodyAt(bd.sys,i,SIR_CLOSE_T-1);
     bd.owner=-1;bd.prog=0;bd.progTeam=-1;bd.contested=false;
     for(let b of this.bots){if(b.hp<=0)continue;let d=Math.hypot(b.x-bp.x,b.y-bp.y);
      if(d<bp.r+radiusOf(b)+260){let nx=(b.x-bp.x)/(d||1),ny=(b.y-bp.y)/(d||1);queueKick(b,nx*90,ny*90);b.hp=Math.max(0,b.hp-150)}}}
    changed=true}
   /* charging: planet owner charges own corresponding anchor, permanent phase, pause when lost or enemy in ring */
   for(let bd of st.planets){let i=sirBodyIdx(bd.name);if(bd.owner<0||(bd.name[0]==='B'?1:0)!==bd.owner||sirExplodedIdx(i,mt))continue; /* fix199 enemy planet charges nobody, parity client */
    if(bd.contested||(bd.pres&&bd.pres[1-bd.owner]>0)||(bd.prog>0&&bd.progTeam!==bd.owner))continue; /* fix156 charge only fully owned + no enemy capture progress/contest; partial capture never charges */
    let an=st.anchors.find(a=>a.star===bd.owner&&a.kind===i);if(!an||an.destroyed)continue;
    let _samp=0;{let _bp=sirBodyAt(bd.sys,i,mt);for(let p of[...this.bots,...this.active(now)]){if(!p||p.hp<=0||p.team!==bd.owner||!countId(p.slots,33))continue;let _landed=p.landed===bd.name||(Math.hypot(p.x-_bp.x,p.y-_bp.y)<bd.r+radiusOf(p)+90&&Math.hypot((p.vx||0)-_bp.vx,(p.vy||0)-_bp.vy)<90);if(_landed)_samp++}}
    an.charge=(an.charge||0)+dt*(1+.5*Math.min(2,_samp));let np=sirPhaseOf(an.charge); /* fix214 landed Sampler phasing +50% each cap x2 parity client */
    if(np>(an.phase||1)){an.phase=np;this.sirAnnounce(SIR_NAMES[an.star]+' '+an.name+' Phase '+np,now,{kind:'phase',star:an.star,kindIdx:an.kind,phase:np});changed=true}}
   /* Crown power aura on bots (humans apply own client-side, state syncs) */
   for(let an of st.anchors){if(an.kind!==2||an.destroyed)continue;
    let locked=mt<SIR_CLOSE_T&&st.anchors.some(x=>x.star===an.star&&x.kind<2&&!x.destroyed);if(locked)continue;
    let ap=sirAnchorAt(an,mt),ph=an.phase||1,rad=ph>=2?2600:1600;
    for(let b of this.bots){if(b.hp<=0)continue;let d=Math.hypot(b.x-ap.x,b.y-ap.y);if(d>rad)continue;
     if(b.team===an.star){b.batteryCharge=Math.min(5000,(b.batteryCharge||0)+(ph>=2?80:40)*dt);if(ph>=2)b.hp=Math.min(1000,b.hp+5*dt)}
     else if(ph>=2)b.batteryCharge=Math.max(0,(b.batteryCharge||0)-60*dt)}
    if(ph>=3){let cyc=Math.floor(mt/30);if(an._novaCycle===undefined)an._novaCycle=cyc;
     if(cyc>an._novaCycle){an._novaCycle=cyc;for(let b of this.bots){if(b.hp<=0||b.team===an.star)continue;
       let dx=b.x-ap.x,dy=b.y-ap.y,d=Math.hypot(dx,dy);if(d<2600&&d>1)queueKick(b,dx/d*80,dy/d*80)}}}}
   let humans=this.active(now).filter(v=>!v.leftAt&&v.hp>0).map(v=>extrapolated(v,now,'SIRIUS',st.planets));
   let all=[...humans,...this.bots.filter(b=>b.hp>0)];
   let steps=Math.max(1,Math.ceil(dt)),h=dt/steps;
   for(let sIdx=0;sIdx<steps;sIdx++){
    let mts=mt-dt+h*(sIdx+1);
    /* Earths only: contribution = mass factor, landed on that planet x1.5.
       Landed: explicit client flag, else surface proximity + matched velocity. */
    let presence=(x,y,ring,bd)=>{let lists=[[],[]];for(let p of all){if(p.team!==0&&p.team!==1)continue;
     if(Math.hypot(p.x-x,p.y-y)>=ring)continue;
     let c=sirMassFactor(p.mass);
     if(bd){let landed=p.landed===bd.name||(Math.hypot(p.x-x,p.y-y)<bd.r+radiusOf(p)+90&&Math.hypot((p.vx||0)-bd.vx,(p.vy||0)-bd.vy)<90);
      if(landed){c*=1.5;if(countId(p.slots,33))c*=1.5}} /* fix213 landed Sampler capture x2.25 total parity client */
     lists[p.team].push(c)}return lists};
    for(let bd of st.planets){let i=sirBodyIdx(bd.name);if(sirExplodedIdx(i,mts))continue;let bp=sirBodyAt(bd.sys,i,mts);
     if(this.sirCaptureStep(bd,bp.x,bp.y,bp.r+484,SIR_BODY_DEF[i][3],h,bd.name,false,presence(bp.x,bp.y,bp.r+484,{...bd,...bp}),now,{anchor:false},mts))changed=true}
    for(let an of st.anchors){let ap=sirAnchorAt(an,mts);
     an.locked=an.kind===2&&mts<SIR_CLOSE_T&&st.anchors.some(a=>a.star===an.star&&a.kind<2&&!a.destroyed);
     if(this.sirCaptureStep(an,ap.x,ap.y,968,SIR_ANCHOR_DEF[an.kind][2]*[1,1.25,1.5][(an.phase||1)-1],h,an.name+' Anchor of '+SIR_NAMES[an.star],an.locked,presence(ap.x,ap.y,968,null),now,{anchor:true,star:an.star,kindIdx:an.kind},mts))changed=true;
     if(an.destroyed){an.tele=null;continue} /* destroyed: pulse/Lance stop permanently */
     {let _aeg=st.anchors.find(a=>a.star===an.star&&a.kind===0); /* fix183 Aegis alive: same pulse from all 3 anchors, kick never stacks (balance) */
      if(_aeg&&!_aeg.destroyed){if(an.kind===0){if(an._nextPulseMt===undefined)an._nextPulseMt=mts<3?3:3+Math.ceil((mts-3)/6)*6;
        if(mts>=an._nextPulseMt){an._pulseSeq=(an._pulseSeq||0)+1;an._fireMt=mts;let _per=(an.phase||1)>=3?9:6;an._nextPulseMt+=_per;if(an._nextPulseMt<=mts)an._nextPulseMt=mts+_per;
         if((an.phase||1)>=3)an._wave2At=mts+1.2}
        an.pulseT=Math.max(0,an._nextPulseMt-mts)}
       an.pulseT=_aeg.pulseT;an._pulseSeq=_aeg._pulseSeq||0;
       if(_aeg._fireMt===mts)for(let b of this.bots){if(b.team===an.star||b.hp<=0||b._pulseKickMt===mts)continue;
        let dx=b.x-ap.x,dy=b.y-ap.y,d=Math.hypot(dx,dy);if(d<2194&&d>1){b._pulseKickMt=mts;queueKick(b,dx/d*65,dy/d*65);if((_aeg.phase||1)>=2)b._spoolCapUntilMt=mts+3}}
       if(_aeg._wave2At&&mts>=_aeg._wave2At){for(let b of this.bots){if(b.team===an.star||b.hp<=0||b._waveKickMt===_aeg._wave2At)continue;
        let dx=b.x-ap.x,dy=b.y-ap.y,d=Math.hypot(dx,dy);if(d<3072&&d>1){b._waveKickMt=_aeg._wave2At;queueKick(b,dx/d*40,dy/d*40)}}
        if(an.kind===2)_aeg._wave2At=0}}}
     if(an.kind===1){let teles=an.teles&&an.teles.length?an.teles:(an.tele?[an.tele]:[]);
      if(teles.length){for(let tg of teles)tg.t-=h;
       if(teles[0].t<=0){an.tele=null;an.teles=[];
        teles.forEach((tg,ti)=>{let dmg=tg.dmg||350; /* fix202 Lance parity */
         for(let b of this.bots){if(b.team!==an.star&&b.hp>0&&Math.hypot(b.x-tg.x,b.y-tg.y)<548)b.hp=Math.max(0,b.hp-dmg)}
         for(let v of humans){if(v.team!==an.star&&Math.hypot(v.x-tg.x,v.y-tg.y)<548){
          let ev={id:'lance'+now+'-'+an.star+'-'+ti+'-'+v.id,shotId:null,type:'damage',target:v.id,dmg,src:'laser',hx:v.x,hy:v.y,dvx:0,dvy:0,from:'bot:Lance Anchor',t:now};
          this.events.push(ev);this.eventKeys.add(ev.from+'\0'+ev.id)}}
         this.recordShot({shotId:'lance'+now+'-'+an.star+'-'+ti,src:'lance',star:an.star,phase:an.phase||1,ti,slot:-1, /* fix182 tip+team */ang:Math.atan2(tg.y-ap.y,tg.x-ap.x),head:0,x:ap.x,y:ap.y,vx:0,vy:0,dmg,life:0,ownerName:'Lance Anchor',ownerId:null,ownerVx:0,ownerVy:0,targetName:null,hx:tg.x,hy:tg.y,t:now})})}}
      else{an.lanceT-=h;
       if(an.lanceT<=0){an.lanceT=6;let cand=all.filter(p=>p.team!==an.star&&Math.hypot(p.x-ap.x,p.y-ap.y)<5600)
        .sort((a,b)=>Math.hypot(a.x-ap.x,a.y-ap.y)-Math.hypot(b.x-ap.x,b.y-ap.y));
        if(cand.length){let ph=an.phase||1;
         if(ph===1)an.teles=[{x:cand[0].x,y:cand[0].y,t:1.2,dmg:350}];
         else if(ph===2){let dx=cand[0].x-ap.x,dy=cand[0].y-ap.y,d=Math.hypot(dx,dy)||1;
          an.teles=[{x:cand[0].x,y:cand[0].y,t:1.2,dmg:350} /* fix202 Lance P2 350+175 */,{x:cand[0].x+dx/d*700,y:cand[0].y+dy/d*700,t:1.2,dmg:175}]}
         else an.teles=[0,1,2].map(i=>{let p=cand[i]||cand[0],a=(i-1)*.5,dx=p.x-ap.x,dy=p.y-ap.y;
          return{x:ap.x+dx*Math.cos(a)-dy*Math.sin(a)*(cand[i]?0:1),y:ap.y+dx*Math.sin(a)*(cand[i]?0:1)+dy*Math.cos(a),t:1.2,dmg:i===0?350:200}}); /* fix204 P3 main shard 350 */
         an.tele=an.teles[0]}}}}}
   }
   for(let star=0;star<2;star++){let crown=st.anchors.find(a=>a.star===star&&a.kind===2);
    if(crown&&crown.destroyed){this.sirBeginEnding(now,1-star,'crown');return this.sir}}
   if(changed||dt>=1)this.sirPersist();
   return st;
  }finally{this._sirBusy=false}}
 sirPublic(now){
  let st=this.sirEnsure(now);if(!st)return null;this.sirEnsureBots(now,false); /* counts correct in lobby before first join */
  let elapsed=this.sirElapsed(now);
  let{totals,perAnchor}=sirTotalsOf(st);
  let _hum=[0,0];for(let v of this.active(now))if(!v.leftAt&&(v.team===0||v.team===1))_hum[v.team]++;
  let _bot=[0,0];for(let b of this.bots)if(b.team===0||b.team===1)_bot[b.team]++;
  return{t0:st.t0,dur:SIR_DUR,now,elapsed,paused:!!st.pausedAt,timeLeft:st.ending?0:Math.max(0,SIR_DUR-elapsed),
   phase:st.ending?'settlement':'playing',settlementEndsAt:st.ending?st.ending.endAt:null,
   settlementLeft:st.ending?Math.max(0,(st.ending.endAt-now)/1000):0,
   counts:{humans:_hum,bots:_bot,totals:[_hum[0]+_bot[0],_hum[1]+_bot[1]],totalHumans:_hum[0]+_hum[1]}, /* fix144 player counts: active humans (idle<=20m, left/kicked excluded) + fixed bots */
   kills:st.kills,winner:st.winner,banner:st.banner,ending:st.ending||null,lastEnding:st.lastEnding||null,
   totals,perAnchor,weights:SIR_ANCHOR_W,
   objective:st.objective,ann:st.ann.slice(-6),
   planets:st.planets.map(b=>({sys:b.sys,name:b.name,owner:b.owner,prog:Math.round((b.prog||0)*10000)/10000,progTeam:b.progTeam,contested:!!b.contested,pres:b.pres||[0,0],exploded:sirExplodedIdx(sirBodyIdx(b.name),elapsed)})),
   anchors:st.anchors.map(a=>({star:a.star,kind:a.kind,name:a.name,owner:a.owner,prog:Math.round((a.prog||0)*10000)/10000,progTeam:a.progTeam,contested:!!a.contested,locked:!!a.locked,destroyed:!!a.destroyed,phase:a.phase||1,charge:_r0(a.charge||0),tele:a.tele?{x:_r0(a.tele.x),y:_r0(a.tele.y),t:_r2(a.tele.t)}:null,teles:(a.teles||[]).map(z=>({x:_r0(z.x),y:_r0(z.y),t:_r2(z.t)})),pulseT:a.pulseT,pulseSeq:a._pulseSeq||0}))}}
 arenaResume(now){this.arenaEnsure(now);if(this.arenaSettleUntil)return;this._arenaUnpause(now);this.arenaLastHumanAt=now}
 _arenaUnpause(now){if(this.arenaSettleUntil)return;
  if(this.arenaPausedAt){let pausedFor=now-this.arenaPausedAt;
   if(pausedFor>1800000){ /* empty over 30m: fresh cycle, no human planet can still exist (restore 2m, idle 20m) */
    this.arenaT0=now;this.arenaCycle++;this.bots=freshBots();this.projectiles=[];this.shotEvents=[];this.dirtyBots=true}
   else{this.arenaT0+=pausedFor;for(let v of this.players.values()){v.t+=pausedFor;if(v.leftAt)v.leftAt+=pausedFor}}
   this.arenaPausedAt=0;this.botsT=now;
   this.metaSet('arena_t0',this.arenaT0);this.metaSet('arena_cycle',this.arenaCycle);this.metaSet('arena_paused',0)}}
 arenaEnsure(now){
  if(!this.isArena())return null;
  if(!this.arenaT0){this.arenaT0=this.metaGet('arena_t0')||now;this.arenaCycle=this.metaGet('arena_cycle')||0;
   this.arenaPausedAt=this.metaGet('arena_paused')||0;this.arenaLastHumanAt=this.metaGet('arena_last_human')||0;
   this.metaSet('arena_t0',this.arenaT0);this.metaSet('arena_cycle',this.arenaCycle)}
  let dur=21600000;
  if(this.arenaSettleUntil===undefined)this.arenaSettleUntil=this.metaGet('arena_settle')||0;
  let elapsed=Math.max(0,((this.arenaPausedAt||now)-this.arenaT0)/1000); /* fix219 Solar timer only moves while a human is in it */
  if(!this.arenaSettleUntil&&elapsed*1000>=dur){this.arenaSettleUntil=now+60000;this.arenaPausedAt=0;this.metaSet('arena_settle',this.arenaSettleUntil);this.metaSet('arena_paused',0);this.log('arena_settlement',{cycle:this.arenaCycle})} /* fix183 6h: 60s settlement, planets+sun explode client-side */
  if(this.arenaSettleUntil&&now<this.arenaSettleUntil)return{t0:this.arenaT0,dur:21600,cycle:this.arenaCycle,now,phase:'settlement',paused:false,settleLeft:(this.arenaSettleUntil-now)/1000,timeLeft:0};
  if(this.arenaSettleUntil&&now>=this.arenaSettleUntil){ /* hard reset: everyone kicked to lobby, no soft carry */
   this.arenaSettleUntil=0;this.metaSet('arena_settle',0);this.arenaT0=now;this.arenaCycle++;
   this.arenaPausedAt=now;this.arenaLastHumanAt=now; /* fresh cycle waits paused for the first human */
   this.metaSet('arena_t0',this.arenaT0);this.metaSet('arena_cycle',this.arenaCycle);this.metaSet('arena_paused',this.arenaPausedAt);this.metaSet('arena_last_human',now);
   for(let id of [...this.players.keys()])this.dirty.add(id);
   this.players.clear();this.respawns.clear();this.bots=freshBots();this.botsT=now;this.projectiles=[];this.shotEvents=[];this.events=[];this.eventKeys=new Set();this.chats=[];
   for(let ws of this.wsSockets()){try{ws.close(4002,'arena reset')}catch(e){}}
   this.dirtyBots=true;this.flushSql(true);this.log('arena_hard_reset',{cycle:this.arenaCycle});elapsed=0}
  else if(!this.arenaSettleUntil){
   if(this.humanCount(now)>0){if(this.arenaPausedAt)this._arenaUnpause(now);this.arenaLastHumanAt=now;
    if(now-(this._arenaLastHumanPersist||0)>60000){this._arenaLastHumanPersist=now;this.metaSet('arena_last_human',now)}}
   else if(!this.arenaPausedAt){
    if(!this.arenaLastHumanAt){this.arenaT0=now;this.arenaCycle++;this.bots=freshBots();this.dirtyBots=true;elapsed=0;
     this.metaSet('arena_t0',now);this.metaSet('arena_cycle',this.arenaCycle)} /* pre-fix219 empty state: fresh cycle waiting paused */
    this.arenaPausedAt=Math.max(this.arenaT0,this.arenaLastHumanAt||now);this.arenaLastHumanAt=this.arenaPausedAt;
    this.metaSet('arena_paused',this.arenaPausedAt);this.metaSet('arena_last_human',this.arenaLastHumanAt);
    elapsed=Math.max(0,(this.arenaPausedAt-this.arenaT0)/1000)}}
  return{t0:this.arenaT0,dur:21600,cycle:this.arenaCycle,now,phase:'playing',paused:!!this.arenaPausedAt,settleLeft:0,
   elapsed,timeLeft:Math.max(0,21600-elapsed)}}
 snapshot(now,selfId=null,extra={},base=null){
  if(this.isSir()&&!this._skipSirAdvanceOnce)this.sirAdvance(now);this._skipSirAdvanceOnce=false;if(this.isArena())this.arenaEnsure(now);
  let activeList=this.active(now).filter(v=>!v.leftAt);let players=base?base.players:activeList.map /* fix274 left/restore tombstone is not a visible planet or human count */(v=>{let e=extrapolated(v,now,this.room,this.sir&&this.sir.planets);if(!this.isArena()&&!this.isSir())e.team=-1;return e}); /* fix133 base reuse: broadcast builds players/bots/shots once, not per socket */
  let self=selfId&&this.players.has(selfId)?extrapolated(this.players.get(selfId),now,this.room,this.sir&&this.sir.planets):null;
  let host=[...activeList].sort((a,b)=>(a.joinedAt||a.t)-(b.joinedAt||b.t)||a.id.localeCompare(b.id))[0];
  if(base)return{...base,you:self?{...self}:null,serverTime:now,...extra};
  return{build:BUILD,instance:this.room,cap:MAX_REAL,realCount:players.length,hostId:host?host.id:null,
   you:self?{...self}:null,bots:this.bots.map(b=>publicBot(b,this.isArena()||this.isSir())),sirius:this.isSir()?this.sirPublic(now):null,arena:this.isArena()?this.arenaEnsure(now):null,chats:(this.chats||[]).filter(c=>now-c.t<15000).slice(-12),
   // Shot queue (every enemy shot) + in-flight authoritative projectiles
   // fallback: client spawns each unseen shotId body exactly once.
   shots:(this.shotEvents||[]).filter(q=>now-q.t<(q.src==='rocket'?16000:3000)).slice(-48), /* fix144 cap 48: deduped client-side, older shots stale anyway */
   projectiles:(this.projectiles||[]).map(q=>({shotId:q.shotId,src:q.src,ang:q.head,head:q.head,
    x:_r0(q.x),y:_r0(q.y),vx:_r1(q.vx),vy:_r1(q.vy),dmg:q.dmg,life:_r2(Math.max(0,q.life)),current:true,
    ownerName:q.ownerName,ownerId:null,ownerVx:q.ownerVx,ownerVy:q.ownerVy,
    targetName:q.targetName,t:now})),
   players,serverTime:now,...extra};
 }
 eventsFor(id,now){return this.events.filter(e=>e.target===id&&now-e.t<EVENT_TTL_MS)}
 broadcastWithBase(base,kind,exceptWs,targets=null){ /* fix144 stringify shared base once; per-socket only you/events appended (duplicate keys: last wins) */
  let now=Date.now(),baseStr=JSON.stringify(base).slice(0,-1);
  for(let ws of this.wsSockets()){
   if(ws===exceptWs)continue;
   let att=null;try{att=ws.deserializeAttachment()}catch(e){}
   if(!att||!att.id||(targets&&!targets.has(att.id)))continue;
   let self=this.players.has(att.id)?extrapolated(this.players.get(att.id),now,this.room,this.sir&&this.sir.planets):null;
   try{ws.send(baseStr+',"you":'+JSON.stringify(self)+',"serverTime":'+now+',"spawn":null,"restore":null,"replaced":false,"stale":false,"presence":'+JSON.stringify(kind)+',"events":'+JSON.stringify(this.eventsFor(att.id,now))+'}')}catch(e){}
  }
 }
 broadcastPresence(kind,exceptWs=null){
  let base=this.snapshot(Date.now(),null,{}); /* once, reused per socket (fix133) */
  this.broadcastWithBase(base,kind,exceptWs);
 }
 broadcastDamage(accepted){
  if(!accepted||!accepted.length)return;
  let targets=new Set(accepted.map(e=>e.target));let base=this.snapshot(Date.now(),null,{});
  this.broadcastWithBase(base,'damage',null,targets);
 }
 closeSocketsFor(id,session,code=1000){
  for(let ws of this.wsSockets()){
   let att=null;try{att=ws.deserializeAttachment()}catch(e){}
   if(att&&((id&&att.id===id)||(session&&att.session===session))){
    try{ws.close(code,'session closed')}catch(e){}}}}
 closeOldSockets(id,session){
  for(let ws of this.wsSockets()){
   let att=null;try{att=ws.deserializeAttachment()}catch(e){}
   if(att&&att.id===id&&att.session&&att.session!==session){
    try{ws.send(JSON.stringify({build:BUILD,replaced:true,stale:false,
     error:'replaced',players:[],bots:[],events:[]}))}catch(e){}
    try{ws.close(4001,'replaced')}catch(e){}
    this.log('replace',{id,reason:'old_socket_closed'});
   }
  }
 }
 // Core join/sync/leave logic shared by HTTP fallback and WebSocket hello/sync.
 // Returns {status,body,accepted,presence}.
 async handlePayload(p,now,meta={}){meta=cleanTrackMeta(meta);let track=cleanTrackPayload(p);
  if(p.join&&this.botsT&&now-this.botsT>1000)this.botsT=now-350; /* fix144 join drops bot catch-up backlog, no stepped freeze */
  if(this.isSir()){this.sirEnsure(now);this.sirEnsureBots(now,false)}if(this.isArena())this.arenaEnsure(now);
  let session=String(p.session||'').slice(0,64);
  let prevSession=String(p.prevSession||'').slice(0,64);
  // BUILD parity handshake: mismatched client build is rejected explicitly
  // (leave always allowed so old tabs can still terminate cleanly).
  let clientBuild=String(p.clientBuild||p.build||'').slice(0,64);
  let clientProto=p.proto===undefined?null:+p.proto;
  if(!p.leave&&p.instance&&p.instance!==this.room&&(this.isArena()||this.isSir())){
   return{status:409,body:{error:'instance_changed',instanceChanged:true,instance:this.room,build:BUILD,players:[],bots:[],events:[]}}}
  if(!p.leave&&clientProto!==null&&Number.isFinite(clientProto)&&clientProto<MIN_PROTO_VER){
   this.log('proto_mismatch',{clientProto,sessTag:sessTag(session)});
   return{status:426,body:{error:'upgrade_required',reloadRequired:true,build:BUILD,proto:PROTO_VER,minProto:MIN_PROTO_VER,players:[],bots:[],events:[]}};
  }
  let updateAvailable=!!clientBuild&&clientBuild!==BUILD;
  let seq=Math.max(0,Math.floor(+p.seq||0));
  if(!session){
   this.log('auth_fail',{reason:'missing_session'});
   return{status:400,body:{error:'missing_session',build:BUILD}};
  }
  let suppliedId=String(p.id||'').slice(0,40);
  if(!p.leave&&(this.closedSessions.has(suppliedId+'\0'+session)||this.closedSessions.has('\0'+session))){
   this.log('stale',{id:suppliedId,seq,reason:'terminated_session'});
   return{status:200,body:this.snapshot(now,null,{spawn:null,restore:null,replaced:true,
    stale:true,events:[]})};
  }
  let existing=suppliedId?this.players.get(suppliedId):null;
  let sessionAdopt=false;
  if(p.join&&!existing){let dup=[...this.players.values()].find(v=>v.session===session||(prevSession&&v.session===prevSession));
   if(dup){existing=dup;suppliedId=dup.id;sessionAdopt=true;this.log('session_dedupe',{id:dup.id,sessTag:sessTag(session),activeN:this.active(now).filter(v=>!v.leftAt).length})}} /* fix274 join retry WS+HTTP/reconnect same session adopts one record, never Commander1+2 */
  if(existing){for(let v of [...this.players.values()])if(v.id!==existing.id&&v.session===session){this.players.delete(v.id);this.respawns.delete(v.id);this.dirty.add(v.id);this.log('session_duplicate_removed',{id:v.id,keep:existing.id})}}
  let wakeAge=existing?Math.max(0,(now-existing.t)/1000):0;
  // prevSession atomic terminate: reconnect hello carries the previous
  // session; close it (all its sockets) in the same request that restores,
  // so no leave tombstone can reject the restore and no zombie socket lives.
  if(prevSession&&prevSession!==session&&!p.leave){
   this.recordClosed('\0'+prevSession,now+RESTORE_MS);
   if(suppliedId)this.recordClosed(suppliedId+'\0'+prevSession,now+RESTORE_MS);
   this.closeSocketsFor('',prevSession,4001);
   this.log('prev_session_terminate',{id:suppliedId,sessTag:sessTag(prevSession)});
   if(existing&&existing.session===prevSession)existing.closedSession='';
  }
  let token=String(p.token||'').slice(0,128);
  let issuedToken=null;

  // Session-only leave/terminate: join was still in flight, client never
  // learned its server id/token. The unguessable session id identifies the
  // zombie record (if the join landed first) and blocks it if it lands later.
  if(p.leave&&!suppliedId){
   this.recordClosed('\0'+session,now+RESTORE_MS);
   this.closeSocketsFor('',session,1000);
   let zombies=[...this.players.values()].filter(v=>v.session===session);
   for(let zombie of zombies){
    this.trackEnd(zombie,now,p.terminate?'terminate':'leave');if(p.terminate){this.players.delete(zombie.id);this.respawns.delete(zombie.id);
     this.dirty.add(zombie.id);this.log('terminate',{id:zombie.id,seq,sessTag:sessTag(session),activeN:this.active(now).length})}
    else{zombie.leftAt=now;zombie.closedSession=session;
     zombie.t=Math.min(zombie.t,now-ACTIVE_MS-1);this.dirty.add(zombie.id);
     this.log('leave',{id:zombie.id,seq,sessTag:sessTag(session),activeN:this.active(now).length})}
    this.flushSql(true);await this.scheduleAlarm(now);
   }
   return{status:200,presence:'leave',body:this.snapshot(now,null,
    {spawn:null,restore:null,replaced:false,stale:false,events:[]})};
  }
  // Leave: authenticated, session-bound, and closed sessions cannot resurrect.
  if(p.leave){
   let _tokenOk=!!(existing&&token&&existing.tokenHash&&constEq(await sha256Hex(token),existing.tokenHash));
   if(!existing||(existing.session!==session&&!(p.terminate&&_tokenOk))||
      (!p.terminate&&!_tokenOk)){ /* fix183 terminate: session id alone kills own session; fix235 terminate also accepted with valid token after SESSION_ID rotation (visibility/reconnect), else zombie record held to idle 20m */
    this.stats.authFail++;this.log('auth_fail',{id:suppliedId,reason:'leave'});
    return{status:403,body:{error:'auth_fail',authFail:true,reason:'leave',build:BUILD}};
   }
   this.recordClosed(existing.id+'\0'+session,now+RESTORE_MS);
   if(existing.session&&existing.session!==session)this.recordClosed(existing.id+'\0'+existing.session,now+RESTORE_MS);
   if(!existing._trackKey)existing._trackKey=await sha256Hex(session);
   this.trackEnd(existing,now,p.terminate?'terminate':'leave');
   this.closeSocketsFor(existing.id,session,1000); // session leave closes ALL its sockets
   if(existing.session&&existing.session!==session)this.closeSocketsFor('',existing.session,1000);
   if(p.terminate){
    // Explicit termination (menu / mode switch): delete the record now so
    // name, spawn and leaderboard slot are freed immediately, not on expiry.
    let deadId=existing.id;
    this.players.delete(deadId);this.respawns.delete(deadId);
    this.dirty.add(deadId);this.flushSql(true,true);await this.scheduleAlarm(now);
    this.log('terminate',{id:deadId,seq,sessTag:sessTag(session),activeN:this.active(now).length});
   }else{
    existing.leftAt=now;existing.closedSession=session;
    existing.t=Math.min(existing.t,now-ACTIVE_MS-1);
    this.dirty.add(existing.id);this.flushSql(true);await this.scheduleAlarm(now);
    this.log('leave',{id:existing.id,seq,sessTag:sessTag(session),activeN:this.active(now).length});
   }
   return{status:200,presence:'leave',body:this.snapshot(now,null,
    {spawn:null,restore:null,replaced:false,stale:false,events:[]})};
  }

  // Authenticate an existing identity. Unknown / legacy identities are never
  // trusted from a client-chosen id: join issues a fresh server id + token.
  if(existing&&sessionAdopt){issuedToken=randomToken();existing.tokenHash=await sha256Hex(issuedToken)}
  else if(existing){
   if(!token||!existing.tokenHash||!constEq(await sha256Hex(token),existing.tokenHash)){
    this.stats.authFail++;this.log('auth_fail',{id:suppliedId,reason:existing.tokenHash?'token':'legacy_no_token'});
    return{status:403,body:{error:'auth_fail',authFail:true,reason:existing&&existing.tokenHash?'token':'legacy_no_token',resetIdentity:true,build:BUILD}};
   }
  }else if(!p.join){
   this.stats.authFail++;this.log('auth_fail',{id:suppliedId,reason:'unknown_nonjoin'});
   return{status:403,body:{error:'auth_fail',authFail:true,reason:'unknown_nonjoin',resetIdentity:true,build:BUILD}};
  }

  if(existing&&this.isSir()&&existing._resetT0&&this.sir&&existing._resetT0===this.sir.t0){
   if((+p.sirT0||0)===this.sir.t0)existing._resetT0=0;
   else if(!p.join){ /* fix144 old-match sync must not overwrite fresh planet: force adopt */
    return{status:200,body:this.snapshot(now,existing.id,{spawn:null,restore:extrapolated(existing,now,this.room,this.sir.planets),resetMatch:true,replaced:false,stale:false,events:this.eventsFor(existing.id,now)})}}}
  if(existing&&p.join&&existing.closedSession&&session===existing.closedSession){
   this.log('stale',{id:existing.id,seq,reason:'closed_session_join'});
   return{status:200,body:this.snapshot(now,existing.id,{spawn:null,restore:null,replaced:true,
    stale:true,events:[]})};
  }
  let isNew=!existing;
  let id=existing?existing.id:null;
  let activeNow=this.active(now);
  let existingActive=existing&&activeNow.includes(existing);
  if((isNew||(p.join&&!existingActive))&&activeNow.length>=MAX_REAL){
   // Keep idle players 20m; evict oldest idle only when room full.
   let idleVictim=activeNow.filter(v=>v.idle&&now-v.t>ACTIVE_MS).sort((a,b)=>a.t-b.t)[0];
   if(idleVictim){idleVictim.leftAt=now;idleVictim.idle=false;this.dirty.add(idleVictim.id);
    this.log('idle_evict_full',{id:idleVictim.id,ageMs:now-idleVictim.t,activeN:activeNow.length});
    activeNow=this.active(now)}
  }
  if((isNew||(p.join&&!existingActive))&&activeNow.length>=MAX_REAL){
   this.log('full',{id:id||'',activeN:activeNow.length});
   return{status:409,body:this.snapshot(now,id,{full:true,spawn:null,restore:null,
    replaced:false,stale:false,events:[]})};
  }

  if(existing&&!p.join){
   if(existing.closedSession&&session===existing.closedSession){
    this.log('stale',{id,seq,reason:'closed_session'});
    return{status:200,body:this.snapshot(now,id,{spawn:null,restore:null,replaced:true,
     stale:true,events:this.eventsFor(id,now)})};
   }
   if(session!==existing.session){
    this.log('replace',{id,seq,reason:'old_session_sync'});
    return{status:200,body:this.snapshot(now,id,{spawn:null,restore:null,replaced:true,
     stale:false,events:this.eventsFor(id,now)})};
   }
   if(seq&&existing.seq&&seq<=existing.seq){
    this.stats.seqGaps++;
    return{status:200,body:this.snapshot(now,id,{spawn:null,restore:null,replaced:false,
     stale:true,events:this.eventsFor(id,now)})};
   }
   if(existing.seq&&seq>existing.seq+1)this.stats.seqGaps+=seq-existing.seq-1;
  }

  // Active custom name reject: a typed custom name already active on another
  // player is rejected explicitly, never silently suffixed. Default
  // Commander names still allocate Commander 2/3... (uniqueName).
  let wantedName=cleanName(p.name||'');
  let isCustom=wantedName&&!/^Commander( \d+)?$/.test(wantedName);
  if(isCustom&&p.join){
   let holder=this.nameActive(now).find(v=>v.id!==(existing?existing.id:'')&&v.name===wantedName);
   if(holder){
    this.log('name_taken',{id:existing?existing.id:'',sessTag:sessTag(session)});
    return{status:409,body:{build:BUILD,nameTaken:true,nameInUse:true,name:wantedName,players:[],bots:[],events:[]}};
   }
  }
  if(p.join&&this.isSir())this.sirResume(now);if(p.join&&this.isArena())this.arenaResume(now); /* fix219 first human starts the clock */
  let spawn=null,restore=null,accepted=[],renamedFrom='',forceReset=false; /* fix260 */
  if(isNew){
   id=randomId();
   while(this.players.has(id))id=randomId();
   issuedToken=randomToken();
   existing={id,tokenHash:await sha256Hex(issuedToken),session,seq:0,spawnIndex:0,
    name:'Commander',t:now,joinedAt:now,leftAt:0,closedSession:'',...stateFromPayload(p),hp:1000,slots:[0,0,0,0,0],min:130,gas:25,tech:[],upg:[],mass:15626,fuel:1800,discScore:0,discovered:[],specialRes:{},labUp:[],battleScore:0,sats:[],research:0,researchLeft:0,upgFrom:0,upgLeft:0}; // new identity = fresh planet, client payload state never trusted (arena kill actually kills)
   this.players.set(id,existing);
  }

  let used=new Set(this.active(now).filter(v=>v.id!==id).map(v=>v.spawnIndex));
  let idx=existing.spawnIndex!==undefined?existing.spawnIndex:0;
  if(isNew||used.has(idx)){idx=0;while(used.has(idx))idx++}
  existing.spawnIndex=idx;
  let others=[...this.players.values()].filter(v=>v.id!==id);

  if(this.isSir()&&existing&&existing._resetT0&&this.sir&&existing._resetT0===this.sir.t0)p.respawn=true; /* fix258 just reset-placed: fresh home spawn, no restore extrapolation from stale timestamp */
  let _ex0=!isNew?extrapolated(existing,now,this.room,this.sir&&this.sir.planets):null;
  if(_ex0&&p.join&&this.isSir()&&sirFreshV(existing)&&sirEnemyBelt(_ex0.x,_ex0.y,existing.team,this.sirElapsed(now)))p.respawn=true; /* fix260 fresh restore in enemy base: fresh home spawn */
  if(_ex0&&p.join&&(_ex0.hp<=0||(this.isSir()?(sirStarDist(_ex0.x,_ex0.y,this.sirElapsed(now))<2258||Math.hypot(_ex0.x,_ex0.y)>sirFarAt(this.sirElapsed(now))):(sunTouch(_ex0)||Math.hypot(_ex0.x,_ex0.y)<2200))))p.respawn=true; // dead/sun-crashed cached state: fresh spawn, never restore crash
  if(!isNew&&p.join&&!p.respawn){
   // Commit extrapolated restore state before responding: no snap-back.
   let ex=_ex0;
   Object.assign(existing,{x:ex.x,y:ex.y,vx:ex.vx,vy:ex.vy,hp:ex.hp,min:ex.min,
    gas:ex.gas,fuel:ex.fuel,researchLeft:ex.researchLeft,upgLeft:ex.upgLeft});
   let oldRestoreName=existing.name;
   if(p.nameDirty&&p.name)existing.name=this.uniqueName(p.name,id,now);
   else existing.name=this.uniqueName(existing.name,id,now);
   if(existing.name!==oldRestoreName){renamedFrom=oldRestoreName;
    this.log('rename',{id,seq,cause:p.nameDirty?'dirty_collision':'restore_collision'})}
   existing.t=now;existing.session=session;existing.seq=seq;existing.idle=!!p.idle;existing.idleSince=p.idle?(existing.idleSince||now):0;
   existing.leftAt=0;existing.closedSession='';
   restore={...extrapolated(existing,now,this.room,this.sir&&this.sir.planets),index:idx,name:existing.name};
   this.log('restore',{id,seq,sessTag:sessTag(session),activeN:this.active(now).length});
  }else{
   let st=stateFromPayload(p);if(isNew)Object.assign(st,{hp:1000,slots:[0,0,0,0,0],min:130,gas:25,tech:[],upg:[],mass:15626,fuel:1800,discScore:0,discovered:[],specialRes:{},labUp:[],battleScore:0,sats:[],research:0,researchLeft:0,upgFrom:0,upgLeft:0});
   if(this.isSir()&&existing.team!==0&&existing.team!==1){
    let counts=[0,0],tot=[0,0];for(let v of this.active(now))if(v.id!==id&&(v.team===0||v.team===1)){counts[v.team]++;tot[v.team]++}
    for(let b of this.bots)if(b.team===0||b.team===1)tot[b.team]++;
    existing.team=counts[0]!==counts[1]?(counts[0]<counts[1]?0:1):(tot[0]<=tot[1]?0:1)}
   if(isNew||p.respawn){
    let rc=(this.respawns.get(id)||0)+(p.respawn?1:0);this.respawns.set(id,rc);
    if(this.isSir()){let mt=Math.max(0,(now-this.sir.t0)/1000);
     spawn={...this.sirHomeSpawn(existing.team,now,existing),forward:null}; /* fix133 join+respawn home belt furthest */
     spawn={...spawn,index:idx}}
    else spawn=spawnFor(idx,[...others.map(v=>extrapolated(v,now,this.room,this.sir&&this.sir.planets)),...this.bots,...(p.respawn?[{x:existing.x,y:existing.y}]:[])],rc*1.7+idx); /* fix186 respawn elsewhere not death spot */
    st.x=spawn.x;st.y=spawn.y;st.vx=spawn.vx;st.vy=spawn.vy;
    if(p.respawn)this.log('respawn',{id,seq,activeN:this.active(now).length});
   }
   let oldName=existing.name;
   if(!isNew&&!p.respawn&&existing.upgChoice&&[11,31].includes(existing.upgChoice[10]|0)){let _lock=existing.upgChoice[10]|0;st.upgChoice={10:_lock};if(!st.upg.includes(10))st.upg.push(10);st.slots=st.slots.map(id=>(id===11||id===31)?_lock:id);if(st.upgFrom===10&&st.upgTo!==_lock){st.upgFrom=0;st.upgTo=0;st.upgLeft=0}} // fork lock-in permanent: server ignores later switch attempts, converts other path to chosen
   if(p.respawn){st.fuel=1800;if(!(p.tutKeep&&p.track&&p.track.tutDone===false)){st.upgChoice={};st.upg=[];st.upgFrom=0;st.upgTo=0;st.upgLeft=0}} /* fix319 tutorial respawn keeps everything (client snapshot, server-accepted only while tutorial unfinished); normally death clears upgrades */
   if(existing.respawnProg&&st.respawnProg){st.respawnProg.spent=Math.max(existing.respawnProg.spent||0,st.respawnProg.spent||0);st.respawnProg.milestones=(existing.respawnProg.milestones||0)|(st.respawnProg.milestones||0)} // anti-farming: spent/milestones monotonic server-side
   if(this.isSir()&&!isNew&&!p.join&&!p.respawn&&sirFreshV(existing)&&sirFreshV(st)&&sirEnemyBelt(st.x,st.y,existing.team,this.sirElapsed(now))&&!sirEnemyBelt(existing.x,existing.y,existing.team,this.sirElapsed(now))){st.x=existing.x;st.y=existing.y;st.vx=existing.vx;st.vy=existing.vy;forceReset=true} /* fix260 reject fresh teleport into enemy base, force client adopt home state */
   let _prevHp=existing.hp;
   let _idleSince=p.idle?(existing.idleSince||now):0;Object.assign(existing,st,{id,t:now,session,seq,spawnIndex:idx,leftAt:0,closedSession:'',idleSince:_idleSince});
   if(this.isSir()&&!isNew&&!p.respawn&&_prevHp>0&&existing.hp<=0){this.sirEnsure(now);
    this.sirCreditKill(id,existing.name,existing.team,scoreOf(existing),now,existing.fuel<=0?'fuel':'direct')} // human death: split paid server-side, client adopts battleScore from snapshot
   existing.name=this.uniqueName(p.name||existing.name,id,now);
   if(!isNew&&p.join&&oldName&&existing.name!==oldName)
    this.log('rename',{id,seq,activeN:this.active(now).length});
   if(isNew)this.log('join',{id,seq,sessTag:sessTag(session),activeN:this.active(now).length});
   this.acceptShots(p,existing,now);accepted=this.acceptEvents(p,existing,now);
  }
  if(this.isArena()&&!Number.isInteger(existing.team)){let counts=[0,0,0];
   for(let v of this.active(now))if(v.id!==id&&Number.isInteger(v.team))counts[v.team]++;
   for(let b of this.bots)if(Number.isInteger(b.team))counts[b.team]++;
   existing.team=counts.indexOf(Math.min(...counts))}
  if(this.isSir()&&existing.team!==0&&existing.team!==1){let counts=[0,0],tot=[0,0];
   for(let v of this.active(now))if(v.id!==id&&(v.team===0||v.team===1)){counts[v.team]++;tot[v.team]++}
   for(let b of this.bots)if(b.team===0||b.team===1)tot[b.team]++;
   existing.team=counts[0]!==counts[1]?(counts[0]<counts[1]?0:1):(tot[0]<=tot[1]?0:1)}
  if(!this.isArena()&&!this.isSir())existing.team=-1;
  if(this.isSir()){existing._sirT0=this.sir.t0;this.sirEnsureBots(now,false)}
  if(Array.isArray(p.chats)){this.chats=this.chats||[];
   for(let c of p.chats.slice(0,5)){let text=maskProfanity(String(c&&c.text||'').replace(/[<>&]/g,'').trim()).slice(0,120); /* fix222 chat masked server-side, never blocked */
    if(!text)continue;
    if(this.chats.filter(q=>q.from===id&&now-q.t<10000).length>=5)break;
    this.chats.push({id:String(c.id||now+Math.random()).slice(0,64),from:id,name:existing.name,team:existing.team,scope:c.scope==='team'?'team':'all',text,t:now})}
   this.chats=this.chats.filter(c=>now-c.t<30000).slice(-50)}
  if(p.terminate){existing._trackKey=existing._trackKey||await sha256Hex(session);this.trackEnd(existing,now,'terminate');this.players.delete(id);this.dirty.delete(id);this.log('terminate',{id});return{terminated:true,build:BUILD,proto:PROTO}}
  existing.score=scoreOf(existing);
  if(p.join){existing._trackKey=await sha256Hex(session);existing._trackJoinedAt=existing._trackJoinedAt||now;existing._trackEnded=0;existing._trackSig='';this.trackStart(existing,meta,now,track)}
  else if(existing._trackKey)this.trackUpdate(existing,now,track);
  this.dirty.add(id);
  this.flushSql(!!(isNew||p.join||p.respawn),true); /* fix133 prompt join/respawn: player row only, bots blob on checkpoint */
  await this.scheduleAlarm(now);
  let out=this.snapshot(now,id,{spawn,restore,replaced:false,stale:false,...(forceReset?{resetMatch:true}:{}), /* fix260 */
   events:this.eventsFor(id,now),updateAvailable,wakeAge,proto:PROTO_VER,
   ...(renamedFrom?{renamedFrom}:{}),...(issuedToken?{authToken:issuedToken}:{})});
  if(out.you)this.stats.ages.push(out.you.age||0);
  return{status:200,body:out,accepted,presence:(isNew||p.join)?'join':null};
 }
 async fetch(req){
  const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','cache-control':'no-store',
   'access-control-allow-headers':'content-type'};
  if(req.method==='OPTIONS')return new Response(null,{headers:cors});
  let url=new URL(req.url);
  let parts=url.pathname.split('/').filter(Boolean);
  if(parts[parts.length-1]==='ws')parts.pop();
  let _now0=Date.now();
  if(parts[0]==='sirius'&&arenaPriority(_now0))return Response.json(siriusMaintenanceBody(),{status:503,headers:cors});
  if(parts[0]==='admin'&&parts[1]==='sessions'){
   let secret=String(this.env&&this.env.ADMIN_TOKEN||'');
   let given=String(req.headers.get('x-orbitar-admin-internal')||'');
   if(!secret||!constEq(await sha256Hex(given),await sha256Hex(secret)))
    return Response.json({error:'unauthorized'},{status:401,headers:{'cache-control':'no-store'}});
   let nowA=Date.now();this.trackPrune(nowA);
   let limit=Math.max(1,Math.min(500,Math.floor(+url.searchParams.get('limit')||100)));
   let rows=[];if(this.sql)for(let r of this.sql.exec('SELECT player_id,mode,team,display_name,country,colo,referrer,joined_at,last_seen,left_at,duration_ms,tutorial_step,tutorial_done,first_build_at,first_build_id,disconnect_reason,build FROM player_sessions ORDER BY joined_at DESC LIMIT ?',limit))rows.push(r);
   return Response.json({build:BUILD,retentionDays:30,sessions:rows},{headers:{'cache-control':'no-store','content-type':'application/json'}})}
  let _targetRoom=parts[0]==='arena'?ARENA_INSTANCE:parts[0]==='sirius'?SIRIUS_INSTANCE:decodeURIComponent(parts[parts.length-1]||'?').toUpperCase();
  if(_targetRoom===ARENA_INSTANCE||_targetRoom===SIRIUS_INSTANCE)this.ensureServedRoom(_targetRoom,_now0);else{this.room=_targetRoom;this._servedRoom=_targetRoom}
  this.persistRoom();
  if(parts[0]==='sirius'&&parts[1]==='state'){
   /* fix133 freeze fix: lobby state poll is READ-ONLY. Before, every
      menu tab polling /sirius/state + /arena/state every 5-10s forced
      advanceBots catch-up simulation in both DOs, and a join/respawn
      queued behind it in the single-threaded DO. Match timeout/ending
      still advances via sirEnsure + the t0+dur alarm. */
   let now2=Date.now();
   return Response.json({service:'sirius',build:BUILD,instance:this.room,...this.sirPublic(now2)},{headers:cors})}
  if(parts[0]==='sirius'&&parts[1]==='reset'){
   let now2=Date.now();this.sirEnsure(now2);
   let elapsed=this.sirElapsed(now2),canReset=req.method==='POST'&&elapsed>=SIR_DUR-1;
   if(canReset)this.sirResetMatch(now2,-1,'Match reset',now2);
   return Response.json({service:'sirius',build:BUILD,reset:!!canReset,...this.sirPublic(now2)},{headers:cors})}
  if(parts[0]==='arena'&&parts[1]==='state'){
   let now2=Date.now(); /* read-only lobby poll, see sirius/state fix133 */
   let _hum=this.humanCount(now2),_bots=this.bots?this.bots.length:0; /* fix280 lobby humans = heartbeat-live, tombstones/idle ghosts excluded (active() included restore tombstones) */
   return Response.json({service:'arena',build:BUILD,instance:this.room,...this.arenaEnsure(now2),counts:{total:_hum+_bots,humans:_hum,bots:_bots}},{headers:cors})}
  let now=Date.now();this.cleanup(now);
  if((req.headers.get('Upgrade')||'').toLowerCase()==='websocket'){this.advanceBots(now);this.maybeRollup(now);
   // WebSocket Hibernation: DO accepts and may hibernate between messages;
   // attachment survives hibernation, no timers keep it awake.
   let pair=new WebSocketPair();
   this.state.acceptWebSocket(pair[1]);
   try{pair[1].serializeAttachment({pending:true,room:this.room,connectedAt:now,meta:{country:req.headers.get('x-orbitar-country')||'',colo:req.headers.get('x-orbitar-colo')||'',referrer:req.headers.get('x-orbitar-referrer')||''}})}catch(e){}
   this.log('ws_open',{activeN:this.active(now).length,wsOpen:this.wsSockets().length});
   await this.scheduleAlarm(now);
   return new Response(null,{status:101,webSocket:pair[0]});
  }
  if(req.method!=='POST'){this.advanceBots(now);this.maybeRollup(now);
   this.flushSql(false);await this.scheduleAlarm(now);
   return Response.json(this.snapshot(now,null,{spawn:null,restore:null,replaced:false,stale:false,events:[]}),{headers:cors});
  }
  this.stats.polls++;
  // MAX_BODY on the actual text bytes: content-length can be absent/chunked.
  let text=await req.text();
  if(new TextEncoder().encode(text).length>MAX_BODY)
   return Response.json({error:'body_too_large'},{status:413,headers:cors});
  let p;
  try{p=JSON.parse(text)}catch(e){
   return Response.json({error:'bad_json'},{status:400,headers:cors})}
  if(!p||typeof p!=='object'||Array.isArray(p))
   return Response.json({error:'bad_body'},{status:400,headers:cors});
  if(!p.join&&!p.leave){this.advanceBots(now)}else this._skipSirAdvanceOnce=true; /* fix144 join defers catch-up */
  this.maybeRollup(now);
  let res=await this.handlePayload(p,now,{country:req.headers.get('x-orbitar-country')||'',colo:req.headers.get('x-orbitar-colo')||'',referrer:req.headers.get('x-orbitar-referrer')||''});
  if(res.presence)this.broadcastPresence(res.presence);
  if(this._phaseBroadcast){this.broadcastPresence('phase:'+this._phaseBroadcast);this._phaseBroadcast=null}
  if(res.accepted)this.broadcastDamage(res.accepted);
  return Response.json(res.body,{status:res.status,headers:cors});
 }
 async webSocketMessage(ws,message){
  let now=Date.now();
  let _att0=null;try{_att0=ws.deserializeAttachment()}catch(e){}
  let _canon=this.canonicalRoom(now);
  if(_canon&&_att0&&_att0.room&&_att0.room!==_canon){
   try{ws.send(JSON.stringify(_canon===ARENA_INSTANCE?siriusMaintenanceBody():{build:BUILD,error:'mode_switch',message:'Sirius has reopened.',players:[],bots:[],events:[]}))}catch(e){}
   try{ws.close(4002,'mode switch')}catch(e){}
   this.ensureServedRoom(_canon,now);await this.scheduleAlarm(now);return}
  if(_canon)this.ensureServedRoom(_canon,now);
  else if(_att0&&_att0.room){this.room=_att0.room;this._servedRoom=_att0.room;this.persistRoom()}
  this.cleanup(now);
  let text=typeof message==='string'?message:new TextDecoder().decode(message);
  if(text==='ping'){try{ws.send('pong')}catch(e){}return}
  if(new TextEncoder().encode(text).length>MAX_BODY){
   try{ws.send(JSON.stringify({error:'body_too_large'}));ws.close(1009,'too large')}catch(e){}
   return;
  }
  let p;
  try{p=JSON.parse(text)}catch(e){
   try{ws.send(JSON.stringify({error:'bad_json'}))}catch(err){}
   return;
  }
  if(!p||typeof p!=='object'||Array.isArray(p))return;
  if(!p.join&&p.type!=='hello'&&!p.leave&&p.type!=='leave'&&p.type!=='terminate'){this.advanceBots(now);if(this.isSir()&&!arenaPriority(now))this.sirAdvance(now)} /* fix144 join/hello defers bot catch-up to next sync: rejoin snapshot not queued behind simulation */
  else this._skipSirAdvanceOnce=true;
  this.maybeRollup(now);
  this.stats.wsMsgs++;
  if(p.type==='hello')p.join=true;
  if(p.type==='leave')p.leave=true;
  if(p.type==='terminate'){p.leave=true;p.terminate=true}
  let att=null;try{att=ws.deserializeAttachment()}catch(e){}
  if(att&&att.room&&!this.canonicalRoom(now)){this.room=att.room;this._servedRoom=att.room;this.persistRoom()}
  if((!att||att.pending)&&!p.join&&!p.leave){
   try{ws.send(JSON.stringify({error:'hello_required',authFail:true,resetIdentity:true}))}catch(e){}
   return;
  }
  let res=await this.handlePayload(p,now,(att&&att.meta)||{});
  let body={...res.body,ackSeq:Math.max(0,Math.floor(+p.seq||0)),ws:true};
  try{ws.send(JSON.stringify(body))}catch(e){}
  if(body.you&&body.you.id){
   try{ws.serializeAttachment({id:body.you.id,session:String(p.session||'').slice(0,64),
    room:this.room,joinedAt:now,meta:(att&&att.meta)||{}})}catch(e){}
   if(p.join)this.closeOldSockets(body.you.id,String(p.session||''));
  }
  if(res.presence)this.broadcastPresence(res.presence,ws);
  if(this._phaseBroadcast){this.broadcastPresence('phase:'+this._phaseBroadcast);this._phaseBroadcast=null}
  if(res.accepted)this.broadcastDamage(res.accepted);
  if(p.terminate&&res.status===200){try{ws.close(1000,'terminated')}catch(e){}}
  else if(body.replaced){try{ws.close(4001,'replaced')}catch(e){}}
  await this.scheduleAlarm(now);
 }
 async webSocketClose(ws,code,reason,wasClean){
  let now=Date.now();
  let att=null;try{att=ws.deserializeAttachment()}catch(e){}
  let _canon=this.canonicalRoom(now);
  if(_canon&&att&&att.room&&att.room!==_canon){this.log('ws_close_wrong_mode',{room:att.room,canonical:_canon});return}
  if(_canon)this.ensureServedRoom(_canon,now);
  else if(att&&att.room){this.room=att.room;this._servedRoom=att.room}
  this.log('ws_close',{id:att&&att.id||'',code,activeN:this.active(now).length,
   wsOpen:this.wsSockets().length});
  if(att&&att.id){
   let p=this.players.get(att.id);
   // Only the current session's socket closing marks the player left; a
   // replaced old socket must not kill the new connection.
   if(p&&p.session===att.session&&!p.leftAt&&p.idle&&code!==1000){ /* fix234 explicit client close (1000, menu terminate) is a leave even when idle-flagged; only abnormal socket loss keeps idle grace */
    // Background/idle tab: Safari may suspend/kill the socket, but the
    // planet remains in the arena and on the leaderboard (IDLE_MS grace).
    // Explicit leave/terminate/pagehide-unload still removes it at once.
    this.dirty.add(p.id);this.flushSql(true);
    this.log('idle_socket_close',{id:p.id,code,activeN:this.active(now).length});
    this.broadcastPresence('idle',ws);
   }else if(p&&p.session===att.session&&!p.leftAt){
    p.leftAt=now;p.closedSession=att.session;this.trackEnd(p,now,'ws_close'); // planet remains visible 2m for reconnect restore
    this.recordClosed(p.id+'\0'+att.session,now+RESTORE_MS);
    this.dirty.add(p.id);this.flushSql(true);
    this.log('leave',{id:p.id,reason:'ws_close',activeN:this.active(now).length});
    this.broadcastPresence('leave',ws);
   }
  }
  await this.scheduleAlarm(now);
 }
 async webSocketError(ws,error){
  let att=null;try{att=ws.deserializeAttachment()}catch(e){}
  this.log('ws_error',{id:att&&att.id||'',reason:String(error&&error.message||error).slice(0,120)});
 }
}
export{BUILD,PROTO_VER,MIN_PROTO_VER,ARENA_INSTANCE,SIRIUS_INSTANCE}; /* Oracle Node adapter imports the same logic/constants, no forked rules */
export class ArenaRoom extends Room{constructor(state,env){super(state,env);this._arenaRoomClass=true}} /* fix193 fresh SQLite namespace for Arena/generic rooms; Sirius stays on existing Room object */
export default{async fetch(req,env){const u=new URL(req.url);let now=Date.now();
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','cache-control':'no-store','access-control-allow-headers':'content-type'};
if(req.method==='OPTIONS'&&(u.pathname.startsWith('/sirius')||u.pathname.startsWith('/arena')||u.pathname.startsWith('/room/')))return new Response(null,{headers:cors});
if(u.pathname==='/admin/sessions'){
 if(req.method!=='GET')return Response.json({error:'method_not_allowed'},{status:405,headers:{'cache-control':'no-store'}});
 let secret=String(env.ADMIN_TOKEN||'');
 let auth=String(req.headers.get('authorization')||'');
 let given=auth.startsWith('Bearer ')?auth.slice(7):'';
 if(!secret)return Response.json({error:'admin_not_configured'},{status:503,headers:{'cache-control':'no-store'}});
 if(!constEq(await sha256Hex(given),await sha256Hex(secret)))
  return Response.json({error:'unauthorized'},{status:401,headers:{'cache-control':'no-store','www-authenticate':'Bearer'}});
 let limit=Math.max(1,Math.min(500,Math.floor(+u.searchParams.get('limit')||100)));
 let heads=new Headers({'x-orbitar-admin-internal':secret});
 let fetchRoom=async(ns,name)=>{let stub=ns.get(ns.idFromName(name));
  let r=await stub.fetch(new Request('https://orbitar.internal/admin/sessions?limit='+limit,{headers:heads}));
  if(!r.ok)throw new Error('admin_room_'+r.status);return (await r.json()).sessions||[]};
 try{
  let arenaNs=env.ARENA_ROOMS||env.ROOMS;
  let [arena,sirius]=await Promise.all([fetchRoom(arenaNs,ARENA_INSTANCE),fetchRoom(env.ROOMS,SIRIUS_INSTANCE)]);
  let sessions=[...arena,...sirius].sort((a,b)=>b.joined_at-a.joined_at).slice(0,limit);
  return Response.json({build:BUILD,retentionDays:30,count:sessions.length,sessions},
   {headers:{'cache-control':'no-store','content-type':'application/json'}});
 }catch(e){return Response.json({error:'admin_unavailable'},{status:502,headers:{'cache-control':'no-store'}})}
}
let isSirius=u.pathname==='/sirius'||u.pathname.startsWith('/sirius/');
let isArena=u.pathname==='/arena'||u.pathname.startsWith('/arena/');
if(isSirius&&arenaPriority(now))return Response.json(siriusMaintenanceBody(),{status:503,headers:cors});
let name=isSirius?SIRIUS_INSTANCE:isArena?ARENA_INSTANCE:
 (u.pathname.match(/^\/room\/([A-Za-z0-9_-]{1,16})(\/ws)?$/)||[])[1];
if(!name)return Response.json({service:'planetar api',build:BUILD,proto:PROTO_VER,minProto:MIN_PROTO_VER,arenaPriority:arenaPriority(now),siriusReopenAt:arenaPriority(now)?ARENA_PRIORITY_UNTIL:null},
 {headers:{'access-control-allow-origin':'*'}});
let ns,objectName=name;
if(isArena&&arenaPriority(now)){ns=env.ROOMS;objectName=SIRIUS_INSTANCE}
else if(name.startsWith('SIRIUS-'))ns=env.ROOMS;
else ns=env.ARENA_ROOMS||env.ROOMS;
let stub=ns.get(ns.idFromName(objectName.toUpperCase()));
/* fix218 quota: lobby tabs poll both /state endpoints; cache each mode 5s at the
   Worker edge so N tabs cost ~1 DO request per 5s per mode, not N per poll.
   Counts/timer may lag 5s in lobby only; join/sync paths never cached. */
if(req.method==='GET'&&(u.pathname==='/arena/state'||u.pathname==='/sirius/state')){
 /* Cache API is shared per colo; a globalThis map missed across isolates. */
 let key=new Request('https://cache.orbitar.internal'+u.pathname);
 try{let hit=await caches.default.match(key);
  if(hit)return new Response(await hit.text(),{status:200,headers:{...cors,'content-type':'application/json'}})}catch(e){}
 let res=await stub.fetch(req);
 if(res.status===200){let body=await res.text();
  try{await caches.default.put(key,new Response(body,{status:200,headers:{'content-type':'application/json','cache-control':'public, max-age=5'}}))}catch(e){}
  return new Response(body,{status:200,headers:{...cors,'content-type':'application/json'}})}
 return res}
let _h=new Headers(req.headers);
_h.set('x-orbitar-country',String(req.cf&&req.cf.country||''));
_h.set('x-orbitar-colo',String(req.cf&&req.cf.colo||''));
let _ref='';try{_ref=new URL(req.headers.get('referer')||'').hostname}catch(e){}
_h.set('x-orbitar-referrer',_ref);
_h.delete('x-orbitar-admin-internal');
return stub.fetch(new Request(req,{headers:_h}))}} /* fix195 before quota refresh Arena borrows existing Sirius Room object memory-only; Sirius maintenance at router; automatic normal routing at cutoff */
