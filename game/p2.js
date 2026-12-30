
(()=>{
'use strict';
// ---------- konstante ----------
const MAPW=20, MAPH=22, ROAD0=8, ROAD1=12, GATE=8;
const TYPES={
  carousel:{name:'Slot machines',icon:'🎰',cost:100,inc:8,time:6,cap:4,star:1},
  food:{name:'Bar',icon:'🍸',cost:400,inc:10,time:3,cap:2,star:1},
  shop:{name:'Pinball',icon:'🕹',cost:3500,inc:14,time:3,cap:3,star:2},
  ferris:{name:'Poker',icon:'🃏',cost:1500,inc:71,time:30,cap:6,star:3},
  rest:{name:'VIP lounge',icon:'👑',cost:20000,inc:5,time:4,cap:4,star:3},
  drop:{name:'Roulette',icon:'🎡',cost:9000,inc:245,time:30,cap:6,star:4},
  coaster:{name:'Jackpot wheel',icon:'💎',cost:50000,inc:380,time:30,cap:8,star:5},
  bumper:{name:'Blackjack',icon:'♠️',cost:120000,inc:150,time:10,cap:6,star:6}
};
const SLOT_TYPES=['carousel','food','ferris','shop','drop','rest','coaster','bumper'];
const MAXLVL=12, GATE_PRICE=30;
const LOT={x0:18.4,x1:26,y0:11,y1:20.8};
const SPOT=[];for(let k=0;k<7;k++)SPOT.push([18.95,12.55+k*1.15]);for(let k=0;k<7;k++)SPOT.push([24.05,12.55+k*1.15]);
const PARKMAX=8,parkCost=l=>Math.round(800*Math.pow(2.5,l-1));
const WORLDS=[
 {name:'Snow Land',bg:'#e6eff7',greens:['#eef4fa','#e6eff7','#f4f8fc','#dfe9f3'],dry:['#cdd9e6','#c5d2e0'],blade:['#b4c4d6','#ffffff'],bladeD:['#aab8c8','#e8f0f8'],pathBase:'#aeb4c0',path:['#d6d9e0','#dde0e7','#cfd3db','#e2e5ec','#c9cdd6'],pond:['#aee0f2','#bde8f7'],flowers:0,tree:['#2f6f4a','#3a7f55'],pine:'#2a6b45',snow:1},
 {name:'Sunny Meadow',bg:'#58b238',greens:['#5cb83c','#58b238','#63bf41','#55ad35'],dry:['#86ad3f','#7fa63b'],blade:['#3f9a2c','#7fd45a'],bladeD:['#6f9230','#9bc04e'],pathBase:'#caa77a',path:['#efd0a6','#f3d8b2','#ebc99c','#f5dcbb','#e8c595'],pond:['#37a6c8','#3db0d0'],flowers:1,tree:['#2f8f3a','#3aa347'],pine:'#1f7a3a'},
 {name:'Autumn Valley',bg:'#b49a38',greens:['#bfa63c','#b89c38','#c8ad42','#b39836'],dry:['#a8742f','#9c6a2c'],blade:['#8a6a1c','#d9a43a'],bladeD:['#7a4a18','#c0742a'],pathBase:'#b58a5a',path:['#dcb98a','#e2c295','#d4ae7e','#e6c99e','#d0a876'],pond:['#4a93a8','#549fb4'],flowers:0,tree:['#d9792a','#c9552a'],pine:'#6a7a2a'},
 {name:'Desert Oasis',bg:'#e2bf6e',greens:['#e8c778','#e2bf6e','#edd085','#dfb967'],dry:['#c99a52','#c2924c'],blade:['#b88a3a','#f4dc98'],bladeD:['#a87a30','#e0c078'],pathBase:'#b9784a',path:['#d9a574','#e0af80','#d29c6a','#e4b78a','#cc9462'],pond:['#2fb3b8','#3cc0c4'],flowers:0,tree:['#7aa23a','#8fb04a'],pine:'#5f8f2a'}
];
let WT=WORLDS[0];
const wt=()=>WORLDS[((S?S.world:1)-1)%WORLDS.length];
const SLOTS=[];
[16,11,6,1].forEach(y=>{
  SLOTS.push({id:SLOTS.length,x:3,y:y,side:-1});
  SLOTS.push({id:SLOTS.length,x:13,y:y,side:1});
});
SLOTS.forEach((s,i)=>{s.cx=s.x+2;s.cy=s.y+2;s.type=SLOT_TYPES[i];
  s.tasks=[{kind:'weed',x:s.cx-1.0,y:s.cy+0.6},{kind:'wood',x:s.cx+0.9,y:s.cy-0.7}];});
const GLOBALS={
  staff:{icon:'👷',name:'Hire',max:5,cost:l=>Math.round(500*Math.pow(3,l)),x:1.6},
  speed:{icon:'👟',name:'Speed',max:6,cost:l=>Math.round(300*Math.pow(2.5,l)),x:3.8},
  ticket:{icon:'🎟',name:'Ticket',max:7,cost:l=>Math.round(200*Math.pow(3,l)),x:14.6}
};
const xpNeed=l=>5+2*l;

// ---------- stanje ----------
const KEY='parkTycoon_v3';
let S=null;
const rt=SLOTS.map(()=>({queue:[],riders:[],running:false,t:0}));
let guests=[],floaters=[],staff=[],clock=0,spawnT=1,saveT=0,taskProg={};
const player={x:10,y:20.4,vx:0,vy:0,face:1,walk:0};
function freshState(){
  return {chips:5,serv:0,claimed:{},mk:{},mkSel:0,park:1,world:1,money:500,open:false,gatePaid:0,level:1,xp:0,
    slots:SLOTS.map(()=>({built:false,level:1,paid:0,upPaid:0,cl:0})),piles:new Array(SLOTS.length+1).fill(0),
    g:{staff:0,speed:0,ticket:0,paid:{staff:0,speed:0,ticket:0}},boostUntil:0,boostReadyAt:0,last:Date.now()};
}
function load(){
  S=freshState();
  try{
    const raw=localStorage.getItem(KEY);
    if(!raw)return;
    const d=JSON.parse(raw);
    if(!d||!d.slots||d.slots.length!==SLOTS.length)return;
    S.money=Math.max(0,Math.floor(+d.money||0));
    S.open=!!d.open;S.gatePaid=+d.gatePaid||0;S.world=Math.max(1,d.world|0||1);S.park=Math.max(1,Math.min(PARKMAX,d.park|0||1));
    S.level=Math.max(1,d.level|0||1);S.xp=Math.max(0,+d.xp||0);
    S.slots=d.slots.map(s=>({built:!!s.built,level:Math.max(1,Math.min(MAXLVL,s.level|0||1)),paid:+s.paid||0,upPaid:+s.upPaid||0,cl:(s.cl|0)&3}));
    if(Array.isArray(d.piles)&&d.piles.length===S.piles.length)S.piles=d.piles.map(v=>Math.max(0,+v||0));
    if(d.g){
      ['staff','speed','ticket'].forEach(k=>{S.g[k]=Math.max(0,Math.min(GLOBALS[k].max,d.g[k]|0));S.g.paid[k]=+(d.g.paid&&d.g.paid[k])||0;});
    }
    S.chips=Math.max(0,+d.chips||0);S.serv=+d.serv||0;S.claimed=d.claimed&&typeof d.claimed==='object'?d.claimed:{};S.mk=d.mk&&typeof d.mk==='object'?d.mk:{};
    S.boostUntil=+d.boostUntil||0;S.boostReadyAt=+d.boostReadyAt||0;S.last=+d.last||Date.now();
    const secs=Math.max(0,Math.min((Date.now()-S.last)/1000,8*3600));
    if(secs>60&&S.open){
      let r=0;
      SLOTS.forEach((s,i)=>{if(S.slots[i].built)r+=cap(i)*incRide(i)/dur(i)*0.3;});
      const earn=Math.floor(r*secs);
      if(earn>0){S.money+=earn;setTimeout(()=>toast('Welcome back! Your park earned +'+fmt(earn)),500);}
    }
  }catch(e){S=freshState();}
}
function save(){try{S.last=Date.now();localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

// ---------- pomožne ----------
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fmt(n){
  n=Math.floor(n);
  if(n<1000)return String(n);
  const suf=['','K','M','B','T','Qa','Qi'];
  const i=Math.min(suf.length-1,Math.floor(Math.log10(n)/3));
  const v=n/Math.pow(10,i*3);
  return v.toFixed(v<10?2:v<100?1:0)+suf[i];
}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),3200);}
const Tp=i=>TYPES[SLOTS[i].type];
const mult=i=>Math.pow(1.4,S.slots[i].level-1);
const boostOn=()=>Date.now()<S.boostUntil;
const restBonus=()=>1+(S.slots[5].built?0.12*S.slots[5].level:0);
const incRide=i=>Math.pow(1.5,S.world-1)*Tp(i).inc*mult(i)*restBonus()*(boostOn()?2:1);
const dur=i=>{const t=SLOTS[i].type;return(t==='ferris'||t==='drop'||t==='coaster')?30:Tp(i).time/(1+0.1*(S.slots[i].level-1));};
const cap=i=>Tp(i).cap+Math.floor((S.slots[i].level-1)/3);
const upCost=(type,lvl)=>Math.round(TYPES[type].cost*0.7*Math.pow(1.8,lvl-1));
const builtIdx=()=>{const a=[];for(let i=0;i<SLOTS.length;i++)if(S.slots[i].built)a.push(i);return a;};
const gateFee=()=>Math.round(2*Math.pow(1.7,S.g.ticket));
const playerSpeed=()=>3.6*(1+0.18*S.g.speed);
const clearedCount=i=>((S.slots[i].cl&1)?1:0)+((S.slots[i].cl&2)?1:0);
const slotOpen=i=>S.level>=Tp(i).star;
function pilePos(i){
  if(i===GATE)return [10,20.55];
  const sl=SLOTS[i];return [sl.side<0?7.5:12.5,sl.y+4.5];
}
function addXp(n){
  S.xp+=n;
  while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;toast('⭐ Level '+S.level+'! New rides unlocked.');}
}
function useBoost(){
  const n=Date.now();
  if(n<S.boostReadyAt)return;
  S.boostUntil=n+30000;S.boostReadyAt=n+120000;toast('⚡ Double income for 30 s!');
}
function ensureStart(){
  if(S.slots[0].built)return;
  const need=(S.open?0:Math.max(0,GATE_PRICE-S.gatePaid))+Math.max(0,TYPES.carousel.cost-S.slots[0].paid);
  if(S.money<need)S.money=need;
}
function openPark(){
  S.open=true;S.gatePaid=0;
  guests.forEach(g=>{if(g.state==='wait'){chooseNext(g);S.piles[GATE]+=gateFee();}});
  addXp(1);toast('🎉 Park is open!');
}

// ---------- plošče in naloge ----------
function getPads(){
  const pads=[];
  if(!S.open){
    pads.push({key:'gate',kind:'gate',x:9,y:18.6,w:2,d:1.3,icon:'🚪',name:'Open park',price:GATE_PRICE,paid:S.gatePaid,
      set:v=>{S.gatePaid=v;},done:openPark});
    return pads;
  }
  SLOTS.forEach((sl,i)=>{
    const st=S.slots[i];
    if(!st.built){
      if(slotOpen(i)&&clearedCount(i)>=2){
        const t=Tp(i);
        pads.push({key:'b'+i,kind:'build',i:i,x:sl.cx-1,y:sl.cy-1,w:2,d:2,icon:t.icon,name:t.name,price:t.cost,paid:st.paid,
          set:v=>{st.paid=v;},done:()=>{st.built=true;st.level=1;st.paid=0;rt[i]={queue:[],riders:[],running:false,t:0};addXp(2);toast(t.icon+' '+t.name+' built!');}});
      }
    }
  });
  return pads;
}
function buyRoom(i,n){
  const st=S.slots[i];let c=0,k=0;
  while(k<n&&st.level+k<MAXLVL){c+=upCost(SLOTS[i].type,st.level+k);k++;}
  if(!k||S.money<c)return false;
  S.money-=c;st.level+=k;st.upPaid=0;addXp(k);fxBurst(SLOTS[i].cx,SLOTS[i].cy,22);save();return true;
}
function roomCost(i,n){const st=S.slots[i];let c=0;for(let k=0;k<n&&st.level+k<MAXLVL;k++)c+=upCost(SLOTS[i].type,st.level+k);return c;}
function buyGlobal(k){
  const G=GLOBALS[k],l=S.g[k];if(l>=G.max)return false;const c=G.cost(l);if(S.money<c)return false;
  S.money-=c;S.g[k]++;if(k==='staff')addStaff();addXp(1);toast(G.icon+' '+G.name+' upgraded!');save();return true;
}
function buyPark(){if(S.park>=PARKMAX)return false;const c=parkCost(S.park);if(S.money<c)return false;S.money-=c;S.park++;addXp(2);fxBurst(22,16,26);toast('🅿 Parking expanded!');save();return true;}
function getTasks(){
  const a=[];
  if(!S.open)return a;
  SLOTS.forEach((sl,i)=>{
    if(S.slots[i].built||!slotOpen(i))return;
    sl.tasks.forEach((t,k)=>{if(!(S.slots[i].cl&(1<<k)))a.push({i:i,k:k,key:i+':'+k,kind:t.kind,x:t.x,y:t.y});});
  });
  return a;
}
function updateTasks(dt){
  const tasks=getTasks(),seen={};
  for(const t of tasks){
    const near=Math.hypot(player.x-t.x,player.y-t.y)<0.95;
    let p=taskProg[t.key]||0;
    if(near){p+=dt;seen[t.key]=1;}else p=Math.max(0,p-dt*2);
    if(p>=1.3){
      S.slots[t.i].cl|=(1<<t.k);delete taskProg[t.key];addXp(1);
      floaters.push({x:t.x,y:t.y,z:1.2,t:0,txt:'+1 ⭐',big:true});
      if(clearedCount(t.i)>=2)toast('Cleared! You can build a ride now.');
      save();
    }else taskProg[t.key]=p;
  }
}
function inPad(p,x,y){return x>=p.x-0.1&&x<=p.x+p.w+0.1&&y>=p.y-0.1&&y<=p.y+p.d+0.1;}
function payPad(p,dt){
  const rem=p.price-p.paid;
  if(rem<=0||S.money<=0)return;
  const amt=Math.min(S.money,rem,Math.max(1,Math.ceil(p.price*dt/1.3)));
  S.money-=amt;p.paid+=amt;p.set(p.paid);
  if(p.paid>=p.price){p.set(p.paid);p.done();save();}
}
function completePad(p){
  const rem=p.price-p.paid;
  if(S.money<rem)return false;
  S.money-=rem;p.set(p.price);p.done();return true;
}

// ---------- igralec in osebje ----------
const joy={active:false,ox:0,oy:0,id:-1,vx:0,vy:0};
const keys={};
function inputVec(){
  let vx=joy.vx,vy=joy.vy;
  const kx=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0);
  const ky=(keys.ArrowDown||keys.s||keys.S?1:0)-(keys.ArrowUp||keys.w||keys.W?1:0);
  if(kx||ky){const l=Math.hypot(kx,ky);vx=kx/l;vy=ky/l;}
  return [vx,vy];
}
function blocked(x,y){
  for(let i=0;i<SLOTS.length;i++){
    const s=SLOTS[i];
    if(S.slots[i].built){
      if(x>s.cx-1.7&&x<s.cx+1.7&&y>s.cy-1.7&&y<s.cy+1.7)return true;
    }else if(!slotOpen(i)){
      if(x>s.x&&x<s.x+4&&y>s.y&&y<s.y+4)return true;
    }
  }
  return false;
}
function movePlayer(dt){
  const v=inputVec(),l=Math.hypot(v[0],v[1]);
  if(l<0.05){player.vx=0;player.vy=0;player.walk=0;return;}
  const a=v[0]/32,b=v[1]/16;
  let wx=(a+b)/2,wy=(b-a)/2;const n=Math.hypot(wx,wy)||1;
  const sp=playerSpeed()*Math.min(1,l);
  wx=wx/n*sp;wy=wy/n*sp;
  let nx=player.x+wx*dt,ny=player.y+wy*dt;
  nx=clamp(nx,0.4,MAPW-0.4);ny=clamp(ny,0.4,MAPH+1.0);
  const stuck=blocked(player.x,player.y);
  if(stuck||!blocked(nx,player.y))player.x=nx;
  if(stuck||!blocked(player.x,ny))player.y=ny;
  player.vx=wx;player.vy=wy;player.walk+=dt;
  if(v[0]>0.1)player.face=1;else if(v[0]<-0.1)player.face=-1;
}
function collectPile(i,who){
  const v=Math.floor(S.piles[i]);
  if(v<1)return 0;
  S.money+=v;S.piles[i]-=v;
  const p=pilePos(i);
  floaters.push({x:p[0],y:p[1],z:1.6,t:0,txt:'+'+fmt(v),big:who==='player'});
  return v;
}
function addStaff(){
  staff.push({x:10+(staff.length%3-1)*.8,y:MAPH+0.2,path:[],target:-1,spd:3.4,lane:9.2+staff.length*0.55,ph:Math.random()*6});
}
function updateStaff(dt){
  while(staff.length<S.g.staff)addStaff();
  const claimed=new Set(staff.map(s=>s.target).filter(t=>t>=0));
  for(const st of staff){
    if(st.target<0){
      let best=-1,bv=0.99;
      for(let i=0;i<S.piles.length;i++){
        if(claimed.has(i))continue;
        if(S.piles[i]>bv){bv=S.piles[i];best=i;}
      }
      if(best>=0){
        st.target=best;claimed.add(best);
        const p=pilePos(best);
        st.path=[[st.lane,st.y],[st.lane,p[1]],[p[0],p[1]]];
      }
    }
    if(st.path.length){
      const wp=st.path[0],dx=wp[0]-st.x,dy=wp[1]-st.y,d=Math.hypot(dx,dy),step=st.spd*dt;
      if(d<=step){st.x=wp[0];st.y=wp[1];st.path.shift();
        if(!st.path.length&&st.target>=0){collectPile(st.target,'staff');st.target=-1;}
      }else{st.x+=dx/d*step;st.y+=dy/d*step;}
    }
  }
}

// ---------- gostje ----------
const COATS=['#ff5b5b','#4aa8ff','#ffd34a','#8be04a','#c48bff','#ff9a3c','#f2f2f2','#3fd6c4','#ff7fb5','#2f8f8f'];
const PANTS=['#2a3a66','#3b3b3b','#6a4a2a','#4a2a6a','#2a5a3a'];
const SKIN=['#ffd9b3','#e8b98a','#c68e5f','#8d5b3a'];
function standPos(i,k){
  const sl=SLOTS[i],j=k%10,col=(k/10)|0;
  return [sl.side<0?7.35+col*0.4:12.65-col*0.4, sl.y+0.5+j*0.33];
}
function doorPos(i){const p=standPos(i,0);return [p[0],SLOTS[i].y+2];}
function newGuest(x,y){
  return {x:x,y:y,col:COATS[(Math.random()*COATS.length)|0],pants:PANTS[(Math.random()*PANTS.length)|0],skin:SKIN[(Math.random()*SKIN.length)|0],
    state:'walk',path:[],stops:2+((Math.random()*4)|0),lane:ROAD0+0.5+Math.random()*3,cur:-1,spd:1.1+Math.random()*0.5,ph:Math.random()*6,target:-1,slot:-1,dead:false};
}
function waitingCount(){let n=0;guests.forEach(g=>{if(g.state==='wait')n++;});return n;}
// ----- avti -----
const cars=[];
const LM=k=>k===4?1.85:1.3;
function carDrive(c){
  const Lm=LM(c.k),sw=c.h==='N'||c.h==='S',mir=c.h==='E'||c.h==='S';
  _tf=(lx,ly)=>{const m=mir?Lm-lx:lx;return sw?[c.x-.35+ly,c.y-Lm/2+m]:[c.x-Lm/2+m,c.y-.35+ly];};
  try{carKind(0,0,c.col,c.k);}finally{_tf=null;}
}
function newCar(path,col,k,spot){
  const st=path[0];
  return {x:st[0],y:st[1],h:'W',col:col,k:k,path:path.slice(1),spot:spot,state:'drive',spd:4.2,hide:false,park:false,guest:null,ambient:false};
}
const LANE_IN=27.1,LANE_OUT=24.3,AISLE=22.1;
function spotCenter(k){return [SPOT[k][0]+.65,SPOT[k][1]+.35];}
function entryPath(spot){
  const p=[[35,LANE_IN],[AISLE,LANE_IN]];
  if(spot>=0){const c=spotCenter(spot);p.push([AISLE,c[1]],[c[0],c[1]]);}
  else p.push([AISLE,11.3]);
  return p;
}
function exitPath(spot){
  const p=[];
  if(spot>=0){const c=spotCenter(spot);p.push([c[0],c[1]],[AISLE,c[1]]);}
  else p.push([AISLE,11.3]);
  p.push([AISLE,LANE_OUT],[-12,LANE_OUT]);
  return p;
}
function updateCars(dt){
  for(const c of cars){
    if(c.park)continue;
    const wp=c.path[0];
    if(!wp){
      c.park=true;if(c.spot<0&&c.state==='drive')c.hide=true;
      if(c.guest&&c.state==='drive'){const g=c.guest;c.state='parked';guestFromCar(g,c);}
      else if(c.state==='out'||c.ambient)c.dead=true;
      continue;
    }
    const dx=wp[0]-c.x,dy=wp[1]-c.y,d=Math.hypot(dx,dy),st=c.spd*dt;
    if(Math.abs(dx)>Math.abs(dy)){c.h=dx<0?'W':'E';}else if(d>.01){c.h=dy<0?'N':'S';}
    if(d<=st){c.x=wp[0];c.y=wp[1];c.path.shift();}else{c.x+=dx/d*st;c.y+=dy/d*st;}
  }
  for(let i=cars.length-1;i>=0;i--)if(cars[i].dead)cars.splice(i,1);
  ambT-=dt;
  if(ambT<=0){ambT=4+Math.random()*5;if(cars.filter(c=>c.ambient).length<2){const col=COATS[(Math.random()*COATS.length)|0];const k=(Math.random()*5)|0;
    const c=newCar([[40,LANE_IN],[-12,LANE_IN]],col,k,-2);c.ambient=true;c.spd=3.6;cars.push(c);}}
}
let ambT=1;
function guestFromCar(g,c){
  const sp=g.spot>=0?spotCenter(g.spot):[AISLE,12.3];
  const dx=g.spot>=0?(sp[0]<AISLE?1.5:-1.5):0;
  const sx=sp[0]+dx*.4,sy=sp[1];
  g.x=g.lane;g.y=22.4;
  chooseNext(g);
  g.x=sx;g.y=sy;
  if(g.state==='walk')g.path=[[AISLE,Math.min(21.4,Math.max(sy,12.8))],[21.5,21.9],[g.lane,22.4]].concat(g.path);
  if(g.state==='drive')g.state='walk';
  if(g.path.length&&g.state==='walk'){}
}
function spawnGuest(){
  if(!S.open){
    const n=waitingCount();
    if(n>=6)return;
    const g=newGuest(9.4+(n%3)*0.7,22.5+((n/3)|0)*0.55);
    g.state='wait';guests.push(g);return;
  }
  if(!builtIdx().length)return;
  const g=newGuest(AISLE,22);
  {const used=new Set(guests.map(x=>x.spot));cars.forEach(c=>{if(c.spot>=0)used.add(c.spot);});g.car=COATS[(Math.random()*COATS.length)|0];g.spot=-1;for(let k=0;k<SPOT.length;k++)if(!used.has(k)){g.spot=k;break;}}
  S.piles[GATE]+=gateFee();
  g.state='drive';guests.push(g);
  const c=newCar(entryPath(g.spot),g.car,(g.ph*7|0)%5,g.spot);c.guest=g;g.carObj=c;cars.push(c);
}
function leave(g){S.serv++;g.state='leave';g.target=-1;
  const sp=g.spot>=0?spotCenter(g.spot):[AISLE,12.3];
  g.path=[[g.lane,g.y],[g.lane,22.4],[21.5,21.9],[AISLE,Math.min(21.4,Math.max(sp[1],12.8))],[sp[0]+(sp[0]<AISLE?.5:-.5),sp[1]]];}
function chooseNext(g){
  const all=builtIdx();
  let pool=all.filter(i=>i!==g.cur);
  if(!pool.length)pool=all;
  if(g.stops<=0||!pool.length){leave(g);return;}
  let tot=0;const w=pool.map(i=>{const v=1/(1+rt[i].queue.length);tot+=v;return v;});
  let r=Math.random()*tot,pick=pool[0];
  for(let k=0;k<pool.length;k++){r-=w[k];if(r<=0){pick=pool[k];break;}}
  g.target=pick;g.state='walk';
  const d=doorPos(pick);
  g.path=[[g.lane,g.y],[g.lane,d[1]],[d[0],d[1]]];
}
function arrive(g){
  if(g.state==='leave'){g.dead=true;const c=g.carObj;if(c){c.guest=null;c.state='out';c.park=false;c.hide=false;c.path=exitPath(g.spot);}return;}
  const i=g.target;
  if(i<0||!S.slots[i].built){g.cur=-1;g.stops-=0.5;chooseNext(g);return;}
  if(rt[i].queue.length>=16){g.cur=i;g.stops-=0.5;chooseNext(g);return;}
  rt[i].queue.push(g);g.state='queue';g.slot=i;
}
const parkCap=()=>14+8*S.park;
const maxGuests=()=>Math.min(16+builtIdx().length*6,parkCap());
const MKT=[{n:'News',ic:'📰',gm:6,min:30,k:1},{n:'Radio',ic:'📻',gm:10,min:60,k:2.6},{n:'Social Media',ic:'❤️',gm:13,min:120,k:5.7},{n:'TV',ic:'📺',gm:16,min:240,k:20}];
function mkBonus(){let b=0;const t=Date.now();MKT.forEach((m,i)=>{if((S.mk[i]||0)>t)b+=m.gm;});return b;}
function incMin(){let r=0;SLOTS.forEach((s,i)=>{if(S.slots[i].built)r+=cap(i)*incRide(i)/dur(i)*60;});return r;}
function mkCost(i){return Math.round(Math.max(300,incMin()*MKT[i].k));}
function spawnInterval(){
  let P=0;builtIdx().forEach(i=>P+=S.slots[i].level);
  const b=2.2/(1+P*0.1),mb=mkBonus();
  return clamp(60/(60/b+mb),0.25,2.2);
}

// ---------- simulacija ----------
let activePad=null;
let _ac=0;
function autoCollect(dt){
  _ac+=dt;if(_ac<1)return;_ac=0;
  let tot=0;for(let i=0;i<S.piles.length;i++){const v=Math.floor(S.piles[i]);if(v>=1){S.money+=v;S.piles[i]-=v;tot+=v;}}
  if(tot>0){const q=pilePos(GATE);floaters.push({x:10,y:12,z:2.2,t:0,txt:'+'+fmt(tot),big:false});}
}
function clampCam(){
  const fy=H*0.52,w=screenToWorld(W/2,fy,0);
  const cx=clamp(w[0],6,16),cy=clamp(w[1],6.5,17.5);
  if(cx!==w[0]||cy!==w[1]){const p=P(cx,cy,0);cam.x=W/2-p[0]*cam.z;cam.y=fy-p[1]*cam.z;}
}
function update(dt){
  clock+=dt;ensureStart();autoCollect(dt);
  movePlayer(dt);
  const pads=getPads();activePad=null;
  for(const p of pads){if(inPad(p,player.x,player.y)){activePad=p;break;}}
  if(activePad)payPad(activePad,dt);
  updateTasks(dt);
  for(let i=0;i<S.piles.length;i++){
    const p=pilePos(i);
    if(Math.hypot(player.x-p[0],player.y-p[1])<1.15)collectPile(i,'player');
  }
  updateStaff(dt);
  const bl=builtIdx();
  spawnT-=dt;
  if(spawnT<=0){
    if(guests.length<maxGuests())spawnGuest();
    spawnT=spawnInterval();
  }
  for(const i of bl){
    const r=rt[i];
    r.queue.forEach((g,k)=>{
      const p=standPos(i,k),f=Math.min(1,dt*6);
      g.x+=(p[0]-g.x)*f;g.y+=(p[1]-g.y)*f;
    });
    if(!r.running){
      if(r.queue.length){
        const n=Math.min(cap(i),r.queue.length);
        r.riders=r.queue.splice(0,n);
        r.riders.forEach(g=>g.state='ride');
        r.running=true;r.t=0;
      }
    }else{
      r.t+=dt;
      if(r.t>=dur(i)){
        S.piles[i]=Math.min(1e15,S.piles[i]+incRide(i)*r.riders.length);
        const d=doorPos(i);
        r.riders.forEach(g=>{g.x=d[0];g.y=d[1];g.stops--;g.cur=i;chooseNext(g);});
        r.riders=[];r.running=false;
      }
    }
  }
  for(const g of guests){
    if(g.state==='walk'||g.state==='leave'){
      const wp=g.path[0];
      if(!wp){arrive(g);continue;}
      const dx=wp[0]-g.x,dy=wp[1]-g.y,d=Math.hypot(dx,dy),step=g.spd*dt;
      if(d<=step){g.x=wp[0];g.y=wp[1];g.path.shift();if(!g.path.length)arrive(g);}
      else{g.x+=dx/d*step;g.y+=dy/d*step;}
    }
  }
  guests=guests.filter(g=>!g.dead);
  updateCars(dt);
  floaters.forEach(f=>f.t+=dt);
  floaters=floaters.filter(f=>f.t<1.2);
  saveT+=dt;
  if(saveT>5){saveT=0;save();}
}

// ---------- risanje ----------
const cv=$('c');
let ctx=cv.getContext('2d');
const mainCtx=ctx;
let W=1,H=1,DPR=1,hudT={x:60,y:30};
const cam={x:0,y:0,z:1};
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth||360;H=window.innerHeight||640;
  cv.width=Math.floor(W*DPR);cv.height=Math.floor(H*DPR);
  try{const r=$('money').getBoundingClientRect();hudT={x:(+r.left||0)-4,y:(+r.top||0)+(+r.height||38)/2};}catch(e){}
}
let _tf=null;
function P(x,y,z){if(_tf){const q=_tf(x,y);x=q[0];y=q[1];}return [(x-y)*32,(x+y)*16-(z||0)*32];}
function followCam(dt,snap){
  if(!snap)return;
  const p=P(player.x,player.y,0);
  const tx=W/2-p[0]*cam.z,ty=H*0.56-p[1]*cam.z;
  const f=snap?1:Math.min(1,dt*5);
  cam.x+=(tx-cam.x)*f;cam.y+=(ty-cam.y)*f;
}
const _sc={};
function shade(hex,f){
  const k=hex+f;if(_sc[k])return _sc[k];
  const n=parseInt(hex.slice(1),16);
  const r=Math.min(255,Math.round(((n>>16)&255)*f)),g=Math.min(255,Math.round(((n>>8)&255)*f)),b=Math.min(255,Math.round((n&255)*f));
  return _sc[k]='rgb('+r+','+g+','+b+')';
}
function poly(pts,fill,stroke,lw){
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}
}
function rr(x,y,w,h,r){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);
  ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
}
function vgrad(y0,y1,c0,c1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g;}
function castShadow(x,y,w,d,h){
  const k=Math.min(h,2.2)*.55;
  const a=P(x+w,y),b=P(x+w+k,y+k*.5),c=P(x+w+k,y+d+k),e=P(x+w,y+d),f=P(x,y+d),g=P(x+k*.6,y+d+k);
  ctx.fillStyle='rgba(10,12,30,.26)';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(g[0],g[1]);ctx.lineTo(f[0],f[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();ctx.fill();
}
function box(x,y,w,d,z0,z1,col){
  if(_tf){const t=_tf;_tf=null;const a=t(x,y),b=t(x+w,y+d);box0(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),z0,z1,col);_tf=t;return;}
  box0(x,y,w,d,z0,z1,col);
}
function box0(x,y,w,d,z0,z1,col){
  if(z0<.05&&z1-z0>=.3&&w<6&&d<6)castShadow(x,y,w,d,z1-z0);
  const l=[P(x,y+d,z0),P(x+w,y+d,z0),P(x+w,y+d,z1),P(x,y+d,z1)];
  const r=[P(x+w,y,z0),P(x+w,y+d,z0),P(x+w,y+d,z1),P(x+w,y,z1)];
  const t=[P(x,y,z1),P(x+w,y,z1),P(x+w,y+d,z1),P(x,y+d,z1)];
  poly(l,vgrad(l[3][1],l[0][1],shade(col,.95),shade(col,.74)));
  poly(r,vgrad(r[3][1],r[0][1],shade(col,.74),shade(col,.52)));
  const tg=ctx.createLinearGradient(t[0][0],t[0][1],t[2][0],t[2][1]);
  tg.addColorStop(0,shade(col,1.14));tg.addColorStop(1,shade(col,.98));
  poly(t,tg);
  if(z1-z0>=.3){ // ambient occlusion at base + top sheen
    const ao=ctx.createLinearGradient(0,l[0][1],0,l[0][1]-14);ao.addColorStop(0,'rgba(0,0,0,.28)');ao.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=ao;ctx.beginPath();ctx.moveTo(l[0][0],l[0][1]);ctx.lineTo(l[1][0],l[1][1]);ctx.lineTo(l[1][0],l[1][1]-14);ctx.lineTo(l[0][0],l[0][1]-14);ctx.closePath();ctx.fill();
    const ar=ctx.createLinearGradient(0,r[0][1],0,r[0][1]-14);ar.addColorStop(0,'rgba(0,0,0,.34)');ar.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=ar;ctx.beginPath();ctx.moveTo(r[0][0],r[0][1]);ctx.lineTo(r[1][0],r[1][1]);ctx.lineTo(r[1][0],r[1][1]-14);ctx.lineTo(r[0][0],r[0][1]-14);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.07)';ctx.beginPath();ctx.moveTo(t[0][0],t[0][1]);ctx.lineTo(t[1][0],t[1][1]);ctx.lineTo((t[1][0]+t[2][0])/2,(t[1][1]+t[2][1])/2);ctx.lineTo((t[0][0]+t[3][0])/2,(t[0][1]+t[3][1])/2);ctx.closePath();ctx.fill();
  }
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(t[3][0],t[3][1]);ctx.lineTo(t[2][0],t[2][1]);ctx.lineTo(t[1][0],t[1][1]);ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.moveTo(l[1][0],l[1][1]);ctx.lineTo(l[2][0],l[2][1]);ctx.stroke();
}
function cyl(cx,cy,r,z0,z1,col){
  if(z0<.05&&z1-z0>=.3){const q=P(cx+.3+(z1-z0)*.25,cy+.25+(z1-z0)*.2,0);ctx.fillStyle='rgba(10,12,30,.25)';ctx.beginPath();ctx.ellipse(q[0],q[1],r*50,r*25,0,0,6.3);ctx.fill();}
  const a=P(cx,cy,z0),b=P(cx,cy,z1),rx=r*45.25,ry=r*22.6;
  const g=ctx.createLinearGradient(a[0]-rx,0,a[0]+rx,0);
  g.addColorStop(0,shade(col,.8));g.addColorStop(.3,shade(col,1.12));g.addColorStop(.65,shade(col,.88));g.addColorStop(1,shade(col,.55));
  ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(a[0],a[1],rx,ry,0,0,6.2832);ctx.fill();
  ctx.fillRect(a[0]-rx,b[1],rx*2,a[1]-b[1]);
  ctx.beginPath();ctx.ellipse(b[0],b[1],rx,ry,0,0,6.2832);
  const tg=ctx.createRadialGradient(b[0]-rx*.3,b[1]-ry*.3,1,b[0],b[1],rx);
  tg.addColorStop(0,shade(col,1.25));tg.addColorStop(1,shade(col,.95));
  ctx.fillStyle=tg;ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.stroke();
}
function line(p,q,col,w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}
function tile(x,y,fill,stroke){poly([P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)],fill,stroke||fill);}
function shadow(cx,cy,r,a){
  const p=P(cx+0.45,cy+0.35,0);
  ctx.fillStyle='rgba(15,40,10,'+(a||.3)+')';ctx.beginPath();ctx.ellipse(p[0],p[1],r*48,r*24,0,0,6.3);ctx.fill();
}
function isPath(tx,ty){
  if(tx>=ROAD0-1&&tx<=ROAD1)return true;
  if(ty>=20&&tx>=2&&tx<18)return true;
  for(let i=0;i<SLOTS.length;i++){const s=SLOTS[i];if(ty===s.y+4&&tx>=s.x&&tx<s.x+4)return true;}
  return false;
}
const isPond=(tx,ty)=>tx<2&&ty>=17&&ty<21;
function slotAt(tx,ty){
  for(let i=0;i<SLOTS.length;i++){const s=SLOTS[i];if(tx>=s.x&&tx<s.x+4&&ty>=s.y&&ty<s.y+4)return i;}
  return -1;
}

// ----- predhodno narisana tla (kakovostna tekstura) -----
const GS=2,GOX=1100,GOY=60,GW=2300,GH=940;
let gcv=null,gkey='';
function groundKey(){let k=''+S.world;for(let i=0;i<SLOTS.length;i++)k+=S.slots[i].built?'b':slotOpen(i)?'o':'l';return k;}
const FLOOR={carousel:['#3f6bb0','#4a78c0'],food:['#e9954c','#f2a35c'],ferris:['#6fbf9f','#7fcaad'],shop:['#c27a98','#cd88a5'],drop:['#7258b0','#7e66bd'],rest:['#a8445a','#b6526a'],coaster:['#d6ac46','#e0b956'],bumper:['#2c8c9c','#389aaa']};
function carBody(x,y,col){
  const p=P(x+.65,y+.35,0);ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(p[0]+3,p[1]+2,40,15,0,0,6.3);ctx.fill();
  box(x,y,1.3,.7,.1,.46,col);box(x+.28,y+.06,.74,.58,.46,.78,shade(col,.92));
  box(x+.3,y+.04,.7,.62,.52,.74,'#bfe3f2');
  box(x+.05,y+.62,.18,.1,.1,.26,'#ffe9a0');box(x+1.07,y+.62,.18,.1,.1,.26,'#ffe9a0');
}
function carKind(x,y,col,k){
  if(!k){carBody(x,y,col);return;}
  if(k===3){
    carBody(x,y,'#f2c230');
    for(let q=0;q<6;q++){const a=x+.1+q*.17;poly([P(a,y+.68,.26),P(a+.17,y+.68,.26),P(a+.17,y+.68,.31),P(a,y+.68,.31)],q&1?'#f5f5f5':'#151515');}
    box(x+.52,y+.24,.26,.2,.84,.95,'#fff6c0');
    return;
  }
  if(k===4)col='#17171f';
  const L=k===4?1.85:1.3,wz=k===1?.26:(k===2?.17:.2);
  const sp=P(x+L/2,y+.35,0);ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(sp[0]+3,sp[1]+2,L*31+2,15,0,0,6.3);ctx.fill();
  const wx=k===4?[.15,.85,L-.35]:[.15,L-.35];
  wx.forEach(w=>box(x+w,y+.05,.22,.14,0,wz,'#15151a'));
  if(k===1){
    box(x,y+.02,L,.66,.14,.5,col);box(x+.02,y+.02,L-.04,.66,.5,.55,shade(col,1.2));
    box(x+.1,y+.08,L-.24,.54,.55,.98,shade(col,.88));
    box(x+.14,y+.06,L-.32,.58,.62,.92,'#a9d6ec');
    box(x+.5,y+.05,.06,.6,.62,.92,shade(col,.8));box(x+.9,y+.05,.05,.6,.62,.92,shade(col,.8));
    box(x+.1,y+.12,L-.24,.05,.98,1.03,'#2b2d33');box(x+.1,y+.5,L-.24,.05,.98,1.03,'#2b2d33');
  }else if(k===2){
    box(x,y+.03,L,.64,.1,.34,col);box(x+.02,y+.03,L-.04,.64,.34,.38,shade(col,1.2));
    poly([P(x+.05,y+.28,.382),P(x+.4,y+.28,.382),P(x+.4,y+.42,.382),P(x+.05,y+.42,.382)],'#f4f4f4');
    poly([P(x+1.04,y+.28,.382),P(x+L-.05,y+.28,.382),P(x+L-.05,y+.42,.382),P(x+1.04,y+.42,.382)],'#f4f4f4');
    box(x+.42,y+.08,.6,.54,.38,.6,shade(col,.9));box(x+.46,y+.06,.52,.58,.42,.58,'#86bcd8');
    box(x+.42,y+.1,.6,.5,.6,.63,shade(col,1.1));
    box(x+L-.12,y+.12,.04,.04,.34,.46,'#222');box(x+L-.12,y+.52,.04,.04,.34,.46,'#222');
    box(x+L-.16,y+.04,.12,.6,.46,.5,shade(col,.6));
  }else{
    box(x,y+.02,L,.66,.12,.44,col);box(x+.02,y+.02,L-.04,.66,.44,.48,shade(col,1.6));
    box(x+.25,y+.07,L-.62,.56,.48,.78,shade(col,.85));box(x+.28,y+.05,L-.68,.6,.54,.74,'#3a4a5c');
    poly([P(x,y+.68,.3),P(x+L,y+.68,.3),P(x+L,y+.68,.33),P(x,y+.68,.33)],'#d8b24a');
  }
  box(x+L-.02,y+.08,.04,.14,.24,.36,'#e0262f');box(x+L-.02,y+.46,.04,.14,.24,.36,'#e0262f');
  box(x+.02,y+.6,.16,.08,.24,.36,'#fff3b0');
  wx.forEach(w=>box(x+w,y+.58,.22,.14,0,wz,'#15151a'));
  const gl=P(x+L/2,y+.35,.2);ctx.fillStyle='rgba(255,240,170,.1)';ctx.beginPath();ctx.ellipse(gl[0],gl[1]+6,L*35,16,0,0,6.3);ctx.fill();
}
function topiary(x,y){
  const f=P(x,y,0);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(f[0]+4,f[1]+2,18,7,0,0,6.3);ctx.fill();
  cyl(x,y,.28,0,.5,'#c9a24a');cyl(x,y,.3,.5,.56,'#e0b95c');
  line(P(x,y,.56),P(x,y,.95),'#6a4526',4);
  const c=P(x,y,1.35),g=ctx.createRadialGradient(c[0]-6,c[1]-8,2,c[0],c[1],20);
  g.addColorStop(0,shade(WT.tree[1],1.4));g.addColorStop(1,shade(WT.tree[0],.7));
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(c[0],c[1],19,0,6.3);ctx.fill();
  for(let k=0;k<7;k++){const a=k*.9+1;ctx.fillStyle=((k+Math.floor(clock*3))&1)?'#fff3a0':'#ffb84a';ctx.beginPath();ctx.arc(c[0]+Math.cos(a)*13,c[1]+Math.sin(a)*12,1.9,0,6.3);ctx.fill();}
}
function bench(x,y){
  const f=P(x+.55,y+.15,0);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(f[0]+3,f[1]+2,34,10,0,0,6.3);ctx.fill();
  box(x+.05,y+.02,.08,.26,0,.26,'#3a3d46');box(x+.97,y+.02,.08,.26,0,.26,'#3a3d46');
  box(x,y,1.1,.3,.26,.32,'#9a6a36');box(x,y-.02,1.1,.06,.32,.72,'#8a5a2a');
}
function parkSign(x,y){
  const b=P(x,y,0),t=P(x,y,1.5);
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(b[0]+2,b[1]+1,7,3,0,0,6.3);ctx.fill();
  line(b,t,'#6b707c',3);
  ctx.fillStyle='#1f5fbf';rr(t[0]-11,t[1]-22,22,22,4);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold 16px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P',t[0],t[1]-10);
}
function drawBeams(){
  ctx.save();ctx.globalCompositeOperation='lighter';
  [[8.5,0],[11.5,1.9]].forEach(b=>{
    const o=P(b[0],21.9,2.55),a=-Math.PI/2+Math.sin(clock*.7+b[1])*.45,len=240,w=.09;
    const g=ctx.createLinearGradient(o[0],o[1],o[0]+Math.cos(a)*len,o[1]+Math.sin(a)*len);
    g.addColorStop(0,'rgba(255,240,170,.26)');g.addColorStop(1,'rgba(255,240,170,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.lineTo(o[0]+Math.cos(a-w)*len,o[1]+Math.sin(a-w)*len);ctx.lineTo(o[0]+Math.cos(a+w)*len,o[1]+Math.sin(a+w)*len);ctx.closePath();ctx.fill();
  });
  ctx.restore();
}
function hexMul(h,f){const n=parseInt(h.slice(1),16);const c=v=>Math.min(255,Math.round(v*f)).toString(16).padStart(2,'0');return '#'+c((n>>16)&255)+c((n>>8)&255)+c(n&255);}
function buildGround(){
  if(!gcv){gcv=document.createElement('canvas');gcv.width=GW*GS;gcv.height=GH*GS;}
  const g=gcv.getContext('2d'),old=ctx;ctx=g;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,gcv.width,gcv.height);
  g.setTransform(GS,0,0,GS,GS*GOX,GS*GOY);
  let seed=987;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const inside=(tx,ty)=>tx>=2&&tx<=17&&ty>=0&&ty<=21;
  // ulica in zunanjost
  for(let ty=-6;ty<=27;ty++)for(let tx=-9;tx<=29;tx++){
    if(inside(tx,ty))continue;
    if(ty>=22){
      if(ty===22&&(tx===21||tx===22)){tile(tx,ty,'#565963');continue;}
      if(ty===22){poly([P(tx,ty),P(tx+1,ty),P(tx+1,ty+1),P(tx,ty+1)],((tx+ty)&1)?'#e6ecf2':'#dde4ec');continue;}
      tile(tx,ty,((tx+ty)&1)?'#5b5e68':'#565963');continue;
    }
    if((tx>=18&&tx<=25&&ty>=11&&ty<=20)||((tx===21||tx===22)&&ty===21)){tile(tx,ty,((tx+ty)&1)?'#5b5e68':'#565963');continue;}
    if(isPond(tx,ty)){
      tile(tx,ty,((tx+ty)&1)?WT.pond[0]:WT.pond[1]);
      for(let k=0;k<2;k++){const q=P(tx+R(),ty+R());ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(q[0],q[1],7,3,0,0,3.4);ctx.stroke();}
      continue;
    }
    tile(tx,ty,WT.greens[(R()*4)|0]);
    for(let k=0;k<3;k++){const q=P(tx+R(),ty+R());ctx.fillStyle='rgba('+(R()<.5?'30,110,30':'140,220,80')+',.13)';ctx.beginPath();ctx.ellipse(q[0],q[1],9+R()*8,4+R()*4,0,0,6.3);ctx.fill();}
    for(let k=0;k<7;k++){
      const q=P(tx+R(),ty+R()),h=3+R()*4;
      ctx.strokeStyle=R()<.5?WT.blade[0]:WT.blade[1];ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]+(R()-.5)*3,q[1]-h);ctx.stroke();
    }
    if(WT.flowers&&R()<.07){const q=P(tx+R(),ty+R());ctx.fillStyle=['#fff','#ffe14d','#ff8fc0'][(R()*3)|0];ctx.beginPath();ctx.arc(q[0],q[1]-2,2,0,6.3);ctx.fill();}
  }
  // ulica: črte
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2.4;ctx.setLineDash([14,10]);
  {const a=P(-9,25.2),b=P(29,25.2);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
  ctx.setLineDash([]);
  for(let k=0;k<4;k++){const x=1+k*6;for(let m=0;m<6;m++){const a=P(x+m*.32,23.1),b=P(x+m*.32,24.2);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}}
  // parkirišče
  ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;
  for(let k=0;k<=7;k++){const y=12.4+k*1.15;[[18.5,20.4],[23.8,25.7]].forEach(r=>{const a=P(r[0],y),b=P(r[1],y);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});}
  ctx.setLineDash([10,8]);{const a=P(22.1,12.4),b=P(22.1,22.4);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}ctx.setLineDash([]);
  SPOT.forEach(s=>box(s[0]-.22,s[1]+.2,.14,.32,0,.07,'#b9bcc4'));
  poly([P(20.9,10.3),P(23.5,10.3),P(23.5,12.3),P(20.9,12.3)],'#1b1d24');
  for(let k=0;k<4;k++){const y=10.6+k*.45;ctx.strokeStyle='#e8b830';ctx.lineWidth=3;const a=P(21.4,y),m=P(22.2,y+.3),b=P(23.0,y);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(m[0],m[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
  box(20.75,10.3,.2,2,0,.7,'#8b8e95');box(23.5,10.3,.2,2,0,.7,'#8b8e95');
  // tla znotraj
  for(let ty=0;ty<=21;ty++)for(let tx=2;tx<=17;tx++){
    const si=slotAt(tx,ty);
    if(si>=0){
      const st=S.slots[si],ty0=SLOTS[si].type;let c1,c2;
      if(st.built){c1=FLOOR[ty0][0];c2=FLOOR[ty0][1];}else if(slotOpen(si)){c1='#a7a7b6';c2='#9f9fae';}else{c1='#7c7c8d';c2='#74748a';}
      tile(tx,ty,((tx+ty)&1)?c1:c2);
      poly([P(tx+.1,ty+.1),P(tx+.9,ty+.1),P(tx+.9,ty+.9),P(tx+.1,ty+.9)],'rgba(255,255,255,.07)');
      continue;
    }
    if(isPath(tx,ty)){
      tile(tx,ty,((tx+ty)&1)?'#cdab8b':'#c2a083');
      poly([P(tx+.28,ty+.28),P(tx+.72,ty+.28),P(tx+.72,ty+.72),P(tx+.28,ty+.72)],'rgba(90,60,40,.1)');
      continue;
    }
    tile(tx,ty,((tx+ty)&1)?'#6e6c88':'#67657f');
  }
  // robovi sob
  SLOTS.forEach((s,i)=>{
    if(!S.slots[i].built)return;
    ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();
    const a=P(s.x+.12,s.y+.12),b=P(s.x+3.88,s.y+.12),c=P(s.x+3.88,s.y+3.88),d=P(s.x+.12,s.y+3.88);
    ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.stroke();
  });
  // ribnik rob
  const pa=[P(0,17),P(2,17),P(2,21),P(0,21)];
  ctx.strokeStyle='#cfd6dc';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(pa[0][0],pa[0][1]);for(let k=1;k<4;k++)ctx.lineTo(pa[k][0],pa[k][1]);ctx.closePath();ctx.stroke();
  // stene
  const WALL='#8794c9',WALLT=(c)=>shade(c,1.0);
  const frame=(x,y,vertical)=>{
    const q=vertical?[P(x,y,.6),P(x,y+.5,.6),P(x,y+.5,1.15),P(x,y,1.15)]:[P(x,y,.6),P(x+.5,y,.6),P(x+.5,y,1.15),P(x,y,1.15)];
    poly(q,'#3a2a22');
    const m=vertical?[P(x,y+.07,.67),P(x,y+.43,.67),P(x,y+.43,1.08),P(x,y+.07,1.08)]:[P(x+.07,y,.67),P(x+.43,y,.67),P(x+.43,y,1.08),P(x+.07,y,1.08)];
    poly(m,'#cdb28a');
    const hd=vertical?P(x,y+.25,.98):P(x+.25,y,.98),bd=vertical?P(x,y+.25,.76):P(x+.25,y,.76);
    ctx.fillStyle='#3b2f2a';ctx.beginPath();ctx.arc(hd[0],hd[1],3,0,6.3);ctx.fill();ctx.fillRect(bd[0]-5,bd[1],10,9);
  };
  box(1.7,-.3,16.4,.3,0,1.5,WALL);
  box(1.7,-.3,.3,21.6,0,1.5,WALL);
  for(let fx=3.5;fx<17.5;fx+=2.6)frame(fx,0,false);
  for(let fy=2;fy<21;fy+=3)frame(2,fy,true);
  const rows=SLOTS.slice().sort((a,b)=>(a.y-b.y)||(a.x-b.x));
  rows.forEach(s=>{
    const i=s.id,st=S.slots[i];
    const col=st.built?hexMul(FLOOR[s.type][0],1.22):(slotOpen(i)?'#aab0cc':'#8d92ab');
    box(s.x,s.y-.12,4,.16,0,1.0,col);
    if(st.built){frame(s.x+.7,s.y-.12+.16,false);frame(s.x+2.8,s.y-.12+.16,false);}
    // steber
    const cx0=s.side<0?6.82:12.72;
    box(cx0,s.y-.2,.3,.3,0,1.5,'#8b8e95');box(cx0-.04,s.y-.24,.38,.38,1.5,1.62,'#a9acb4');
  });
  box(17.7,0,.3,21.7,0,.5,'#7f89aa');
  box(2,21.7,6.2,.3,0,.5,'#7f89aa');box(11.8,21.7,6.2,.3,0,.5,'#7f89aa');
  ctx=old;
}

function drawPondShimmer(){
  for(let k=0;k<7;k++){
    const q=P(0.3+((k*0.37)%1.5),17.3+((k*0.61)%3.3));
    const a=.35+.35*Math.sin(clock*2+k*1.7);
    ctx.strokeStyle='rgba(255,255,255,'+a.toFixed(2)+')';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.ellipse(q[0],q[1],8+3*Math.sin(clock*2+k),3.5,0,0,3.3);ctx.stroke();
  }
}

// pisava na tleh in oznake plošč
function groundText(txt,x,y,size,col,outline){
  const p=P(x,y,0.02);
  ctx.save();ctx.translate(p[0],p[1]);ctx.transform(0.62,0.31,-0.62,0.31,0,0);
  ctx.font='bold '+size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  if(outline){ctx.lineWidth=5;ctx.strokeStyle=outline;ctx.lineJoin='round';ctx.strokeText(txt,0,0);}
  ctx.fillStyle=col;ctx.fillText(txt,0,0);
  ctx.restore();
}
function brackets(x,y,w,d,col){
  const L=0.28;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
  [[x,y,1,1],[x+w,y,-1,1],[x+w,y+d,-1,-1],[x,y+d,1,-1]].forEach(c=>{
    const a=P(c[0]+c[2]*L,c[1]),b=P(c[0],c[1]),e=P(c[0],c[1]+c[3]*L);
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(e[0],e[1]);ctx.stroke();
  });
  ctx.lineCap='butt';
}
function drawPads(pads){
  pads.forEach(p=>{
    const frac=clamp(p.paid/p.price,0,1),act=activePad===p;
    const x=p.x,y=p.y,cx=x+p.w/2,cy=y+p.d/2,rem=p.price-p.paid,afford=S.money>=rem;
    const q=[P(x,y),P(x+p.w,y),P(x+p.w,y+p.d),P(x,y+p.d)];
    if(afford){ // sij
      const pu=.25+.2*Math.sin(clock*5);
      poly([P(x-.18,y-.18),P(x+p.w+.18,y-.18),P(x+p.w+.18,y+p.d+.18),P(x-.18,y+p.d+.18)],'rgba(255,240,120,'+pu.toFixed(2)+')');
    }
    if(p.kind==='up'){
      poly(q,act?'rgba(255,255,255,.78)':'rgba(255,255,255,.52)');
      if(frac>0)poly([P(x,y),P(x+p.w*frac,y),P(x+p.w*frac,y+p.d),P(x,y+p.d)],'rgba(255,214,0,.7)');
      brackets(x,y,p.w,p.d,'#ffd400');
      groundText('UP ⬆',cx-0.35,cy,20,'#ffffff','#5a4a2a');
      groundText('💵'+fmt(rem),cx+0.45,cy,15,afford?'#0a7a2a':'#33363f',null);
      return;
    }
    poly(q,act?'rgba(255,255,255,.82)':'rgba(255,255,255,.6)');
    if(frac>0)poly([P(x,y),P(x+p.w,y),P(x+p.w,y+p.d*frac),P(x,y+p.d*frac)],'rgba(255,214,0,.55)');
    brackets(x,y,p.w,p.d,'#ffd400');
    if(p.kind==='build'||p.kind==='gate'){
      groundText('+ '+p.icon,cx,cy-p.d*0.17,p.kind==='gate'?22:26,'#1f2430',null);
      groundText('💵 '+fmt(rem),cx,cy+p.d*0.2,17,afford?'#0a7a2a':'#1f2430',null);
    }else{
      groundText(p.icon+' '+p.name,cx,cy-p.d*0.2,12,'#1f2430',null);
      groundText('💵 '+fmt(rem),cx,cy+p.d*0.2,14,afford?'#0a7a2a':'#1f2430',null);
    }
  });
}
function drawTaskGround(tasks){
  tasks.forEach(t=>{
    const c=P(t.x,t.y,0);
    ctx.fillStyle='rgba(150,110,60,.4)';ctx.beginPath();ctx.ellipse(c[0],c[1],68,34,0,0,6.2832);ctx.fill();
    ctx.setLineDash([9,7]);ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3;
    ctx.beginPath();ctx.ellipse(c[0],c[1],46,23,0,0,6.2832);ctx.stroke();ctx.setLineDash([]);
  });
}
function drawTaskItem(t){
  const c=P(t.x,t.y,0);
  if(t.kind==='weed'){
    box(t.x-.45,t.y-.2,.5,.42,0,.36,'#c9a066');box(t.x+.05,t.y-.1,.42,.4,0,.3,'#d4ad74');box(t.x-.25,t.y-.12,.46,.38,.36,.66,'#bf9558');
    const a=P(t.x-.2,t.y+.26,.4);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(a[0]-6,a[1]-2,12,3);
  }else{
    box(t.x-0.6,t.y-0.12,1.2,0.14,0,0.1,'#c98a4b');
    box(t.x-0.2,t.y-0.5,0.14,1.1,0.1,0.2,'#b97a3b');
    box(t.x-0.4,t.y+0.15,0.9,0.12,0,0.08,'#d09a5e');
  }
  const p=taskProg[t.key]||0;
  if(p>0.02){
    const q=P(t.x,t.y,1.5);
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q[0],q[1],17,0,6.3);ctx.fill();
    ctx.strokeStyle='#2fb0e8';ctx.lineWidth=6;ctx.beginPath();ctx.arc(q[0],q[1],12,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(p/1.3,0,1));ctx.stroke();
  }
}
function emojiAt(txt,x,y,z,size){
  const p=P(x,y,z);ctx.font=size+'px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText(txt,p[0],p[1]);
}
let _curDur=1;
function hue(h,l){return 'hsl('+(((h%360)+360)%360)+',85%,'+(l||58)+'%)';}
function ell(cx,cy,z,r,fill,stroke){
  const p=P(cx,cy,z);ctx.beginPath();ctx.ellipse(p[0],p[1],r*45.25,r*22.6,0,0,6.2832);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();}
}
function chair(x,y,col){
  box(x-.15,y-.15,.3,.3,0,.3,col);box(x-.15,y-.17,.3,.07,.3,.66,shade(col,.85));
}
function slotM(x,y,body,t,run){
  // base + cabinet + header marquee, pixel screen, tray, side lever
  box(x,y,.6,.5,0,.3,'#2a1830');
  box(x+.03,y+.04,.54,.44,.3,1.0,body);
  box(x+.01,y+.02,.58,.46,1.0,1.3,'#2b1740');
  const f=y+.5;
  // marquee
  poly([P(x+.05,f,1.06),P(x+.55,f,1.06),P(x+.55,f,1.26),P(x+.05,f,1.26)],run?hue(t*200+x*80,55):'#4a2f66');
  for(let k=0;k<5;k++){const b=P(x+.1+k*.1,f,1.16);ctx.fillStyle=((Math.floor(t*6)+k)&1)&&run?'#fff6b0':'#c9a63a';ctx.beginPath();ctx.arc(b[0],b[1],1.8,0,6.3);ctx.fill();}
  // screen frame + 3x3 pixel cells
  poly([P(x+.06,f,.46),P(x+.54,f,.46),P(x+.54,f,.96),P(x+.06,f,.96)],'#17101e');
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const x0=x+.09+c*.15,z0=.5+r*.15;
    const col=run?hue(t*(120+r*40)+c*90+x*60,r===1?62:55):hue(c*110+r*50+x*70,30);
    poly([P(x0,f,z0),P(x0+.13,f,z0),P(x0+.13,f,z0+.13),P(x0,f,z0+.13)],col);
  }
  poly([P(x+.06,f,.78),P(x+.54,f,.78),P(x+.54,f,.96),P(x+.06,f,.96)],'rgba(255,255,255,.12)');
  // coin tray + buttons
  box(x+.1,f-.02,.4,.1,.3,.42,'#d8b23a');
  [.14,.26,.38].forEach((o,k)=>{const b=P(x+.1+o,f+.01,.36);ctx.fillStyle=['#e8334a','#3ab0ff','#4de06a'][k];ctx.beginPath();ctx.arc(b[0],b[1],2,0,6.3);ctx.fill();});
  // lever on the right side
  const l0=P(x+.6,y+.25,.55),l1=P(x+.66,y+.25,run?.78+Math.sin(t*10)*.1:.98);
  ctx.strokeStyle='#c0c4d0';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(l0[0],l0[1]);ctx.lineTo(l1[0],l1[1]);ctx.stroke();
  ctx.fillStyle='#e8334a';ctx.beginPath();ctx.arc(l1[0],l1[1],3.4,0,6.3);ctx.fill();
  if(run&&((Math.floor(clock*6+x*3))&1)){const g=P(x+.3,f,1.0);ctx.fillStyle='rgba(255,240,150,.25)';ctx.beginPath();ctx.ellipse(g[0],g[1],18,12,0,0,6.3);ctx.fill();}
}
function neon(sl,text,col){
  const p=P(sl.cx,sl.y+.1,1.32),w=Math.max(70,text.length*8.4+36);
  ctx.fillStyle='rgba(15,15,30,.85)';rr(p[0]-w/2,p[1]-12,w,24,7);ctx.fill();
  ctx.strokeStyle=col;ctx.lineWidth=2.4;ctx.shadowColor=col;ctx.shadowBlur=8;ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#fff';ctx.font='bold 12px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,p[0],p[1]+1);
}
function riders(i,seats,sit){
  const r=rt[i];if(!r.riders.length)return;
  r.riders.forEach((g,k)=>{const s=seats[k%seats.length];if(!s)return;
    person(s[0],s[1],{col:g.col,pants:g.pants,skin:g.skin,hair:g.hair,kid:g.kid,ph:g.ph,bob:sit?-3:0,walk:false});});
}
function coinStack(x,y){
  for(let k=0;k<3;k++)box(x-.07,y-.07,.14,.14,k*.05,k*.05+.045,k&1?'#ffd34a':'#e8b830');
}
function roomSlots(i,sl,r){
  const run=r.running,lv=S.slots[i].level,n=Math.min(8,2+Math.ceil(lv*.55)),seats=[];
  const pos=[];
  for(let k=0;k<8;k++)pos.push([sl.x+.5+(k%4)*.85,sl.y+(k<4?.45:2.0)]);
  const order=[0,3,1,2,4,7,5,6];
  const use=order.slice(0,n).sort((a,b)=>(pos[a][1]-pos[b][1])||(pos[a][0]-pos[b][0]));
  use.forEach(k=>{slotM(pos[k][0],pos[k][1],['#e67e22','#c0392b','#8e44ad','#2c82c9'][k%4],clock,run);seats[k]=[pos[k][0]+.26,pos[k][1]+.85];});
  neon(sl,'SLOTS','#4aa8ff');
  riders(i,use.map(k=>seats[k]),true);
  chair(sl.x+3.3,sl.y+3.2,'#2c3e8f');
}
function roomBar(i,sl,r){
  const lv=S.slots[i].level;
  box(sl.x+.3,sl.y+.25,3.4,.22,0,1.7,'#2b2a36');
  const sh=P(sl.x+2,sl.y+.5,1.15);
  for(let k=0;k<14;k++){const q=P(sl.x+.5+k*.23,sl.y+.5,.95+(k%2)*.35);ctx.fillStyle=['#7dd6f0','#f2b84a','#e8506a','#9be06a'][k%4];ctx.fillRect(q[0]-2,q[1]-8,4,10);}
  line(P(sl.x+.3,sl.y+.5,1.3),P(sl.x+3.7,sl.y+.5,1.3),'#ffd34a',2);
  box(sl.x+.4,sl.y+.6,3.2,.65,0,.58,'#7a4a2a');
  box(sl.x+.35,sl.y+.55,3.3,.75,.58,.66,'#c89a5a');
  for(let k=0;k<5;k++)box(sl.x+.8+k*.55,sl.y+.78,.18,.14,.66,.78,k&1?'#e8e8f0':'#8fd0e8');
  const seats=[];
  const n=Math.min(7,3+Math.ceil(lv*.35));
  for(let k=0;k<n;k++){const x=sl.x+.65+k*.46,y=sl.y+1.6;cyl(x,y,.15,0,.42,'#b3453a');seats.push([x,y+.1]);}
  const tn=Math.min(2,1+(lv>5?1:0));
  for(let k=0;k<tn;k++){const x=sl.x+1+k*1.8,y=sl.y+2.9;cyl(x,y,.07,0,.4,'#444');cyl(x,y,.32,.4,.46,'#e8d9c0');chair(x-.5,y,'#a8453a');chair(x+.5,y,'#a8453a');seats.push([x-.5,y]);seats.push([x+.5,y]);}
  riders(i,seats,true);
  neon(sl,'BAR','#ffb84a');
}
function pokerTable(cx,cy,felt,run,lv){
  const sp=P(cx,cy,0);ctx.fillStyle='rgba(10,12,30,.3)';ctx.beginPath();ctx.ellipse(sp[0]+4,sp[1]+3,62,28,0,0,6.3);ctx.fill();
  cyl(cx,cy,.16,0,.42,'#2a2a32');cyl(cx,cy,.5,0,.1,'#3a3a46');
  // chunky dark rim, inner rail, felt
  const p=P(cx,cy,.5);
  function oval(rx,ry,z,fill,st){const q=P(cx,cy,z);ctx.beginPath();ctx.ellipse(q[0],q[1],rx*45.25,ry*22.6,0,0,6.3);ctx.fillStyle=fill;ctx.fill();if(st){ctx.strokeStyle=st;ctx.lineWidth=1.5;ctx.stroke();}}
  oval(1.02,.78,.4,'#23232b');oval(1.02,.78,.5,'#34343f','rgba(255,255,255,.25)');
  oval(.86,.62,.52,'#4a4a58');oval(.8,.56,.54,felt,'rgba(0,0,0,.25)');
  oval(.5,.32,.54,'rgba(255,255,255,.06)','rgba(255,255,255,.35)');
  // dealer chip rack + cards + chips
  box(cx-.3,cy-.38,.6,.1,.54,.66,'#4a2a1a');
  ['#e8334a','#3ab0ff','#ffd34a','#4de06a','#fff'].forEach((c,k)=>{box(cx-.27+k*.11,cy-.36,.08,.06,.66,.72,c);});
  const cards=[[.1,.02,.3],[.28,.08,-.4],[-.26,.1,.7],[-.12,.28,0],[.22,.3,.5]];
  cards.forEach(c=>{const q=P(cx+c[0],cy+c[1],.55);ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(c[2]);ctx.fillStyle='#fff';ctx.fillRect(-4,-3,8,6);ctx.fillStyle=c[2]>0?'#e8334a':'#222';ctx.fillRect(-1,-1,2,2);ctx.restore();});
  coinStack(cx-.45,cy+.08);coinStack(cx+.5,cy+.02);coinStack(cx+.1,cy+.38);
  if(run){const q=P(cx,cy,.62);ctx.fillStyle='rgba(255,230,120,.55)';ctx.beginPath();ctx.arc(q[0],q[1],4+Math.sin(clock*8)*1.5,0,6.3);ctx.fill();}
}
function roomPoker(i,sl,r){
  const run=r.running,lv=S.slots[i].level,seats=[];
  const tabs=[[sl.x+1.2,sl.y+1.2],[sl.x+2.8,sl.y+2.4]];
  tabs.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
  tabs.forEach(t=>{
    const ch=[[-1.05,0],[1.05,0],[0,-.95],[0,.95],[-.75,.7],[.75,-.7]].slice(0,Math.min(6,3+Math.ceil(lv/3)));
    ch.filter(c=>c[1]<=0).forEach(c=>chair(t[0]+c[0],t[1]+c[1],'#4a2a6a'));
    pokerTable(t[0],t[1],'#2f8a5a',run,lv);
    ch.filter(c=>c[1]>0).forEach(c=>chair(t[0]+c[0],t[1]+c[1],'#4a2a6a'));
    ch.forEach(c=>seats.push([t[0]+c[0],t[1]+c[1]+.05]));
  });
  riders(i,seats,true);neon(sl,'POKER','#6aeba0');
}
function pinball(x,y,t,run){
  // legs, wooden side rails, sloped playfield with bumpers, tall backbox
  [[.04,.04],[.52,.04],[.04,.86],[.52,.86]].forEach(o=>box(x+o[0],y+o[1],.07,.07,0,.4,'#7a4a1c'));
  box(x,y,.62,1.0,.4,.5,'#d9742a');
  const A=P(x+.05,y+.14,.78),B=P(x+.57,y+.14,.78),C=P(x+.57,y+.95,.52),D=P(x+.05,y+.95,.52);
  poly([A,B,C,D],run?'#1d3a9a':'#1a2d70');
  poly([P(x+.12,y+.26,.7),P(x+.5,y+.26,.7),P(x+.5,y+.34,.68),P(x+.12,y+.34,.68)],'#2a5ad8');
  [[.22,.3],[.4,.34],[.31,.5]].forEach((b,k)=>{const q=P(x+b[0],y+b[1],.66-k*.03);ctx.fillStyle=run&&((Math.floor(clock*8)+k)&1)?'#fff27a':['#ff5ab4','#4de0a0','#ffb43a'][k];ctx.beginPath();ctx.arc(q[0],q[1],3.4,0,6.3);ctx.fill();});
  [[.15,.82],[.45,.82]].forEach(b=>{const q=P(x+b[0],y+b[1],.54);ctx.fillStyle='#e8e8f0';ctx.fillRect(q[0]-5,q[1]-1.5,10,3);});
  if(run){const q=P(x+.3+Math.sin(clock*7)*.18,y+.4+((clock*3)%1)*.4,.62);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q[0],q[1],2.2,0,6.3);ctx.fill();}
  box(x+.02,y,.58,.12,.5,1.45,'#3a2a6a');
  const g=[P(x+.06,y+.12,.62),P(x+.56,y+.12,.62),P(x+.56,y+.12,1.38),P(x+.06,y+.12,1.38)];
  const gg=ctx.createLinearGradient(0,g[2][1],0,g[0][1]);gg.addColorStop(0,run?hue(t*100+x*50,60):'#ff9a3a');gg.addColorStop(.5,'#ffd34a');gg.addColorStop(1,'#e8334a');
  poly(g,gg);
}
function roomPinball(i,sl,r){
  const run=r.running,lv=S.slots[i].level,n=Math.min(6,2+Math.ceil(lv*.35)),seats=[];
  const pos=[];for(let k=0;k<6;k++)pos.push([sl.x+.5+(k%3)*1.15,sl.y+(k<3?.4:2.0)]);
  const use=[0,2,1,3,5,4].slice(0,n).sort((a,b)=>(pos[a][1]-pos[b][1])||(pos[a][0]-pos[b][0]));
  use.forEach(k=>{pinball(pos[k][0],pos[k][1],clock,run);seats.push([pos[k][0]+.31,pos[k][1]+1.3]);});
  riders(i,seats,false);neon(sl,'PINBALL','#ff8fc0');
}
function roomRoulette(i,sl,r){
  const run=r.running,lv=S.slots[i].level,seats=[];
  const tabs=[[sl.x+1.1,sl.y+1.2],[sl.x+2.4,sl.y+2.7]];
  tabs.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
  tabs.forEach((t,ti)=>{
    box(t[0]-.7,t[1]-.45,1.4,.9,0,.45,'#3a2a22');
    poly([P(t[0]-.64,t[1]-.39,.45),P(t[0]+.64,t[1]-.39,.45),P(t[0]+.64,t[1]+.39,.45),P(t[0]-.64,t[1]+.39,.45)],'#1f7a4a');
    for(let k=0;k<5;k++){const q=P(t[0]+.05+k*.12,t[1]-.15+(k%2)*.2,.5);ctx.fillStyle=['#e8334a','#fff','#2a2a2a','#ffd34a','#4aa8ff'][k];ctx.fillRect(q[0]-3,q[1]-2,6,4);}
    cyl(t[0]-.35,t[1],.3,.45,.55,'#2a1a10');
    const w=P(t[0]-.35,t[1],.56),rot=clock*(run?4:.6)+ti;
    for(let k=0;k<12;k++){const a=rot+k*Math.PI/6,x=w[0]+Math.cos(a)*11,y=w[1]+Math.sin(a)*5.6;ctx.fillStyle=k&1?'#e8334a':'#222';ctx.beginPath();ctx.arc(x,y,2.5,0,6.3);ctx.fill();}
    ctx.fillStyle='#ffd34a';ctx.beginPath();ctx.arc(w[0],w[1],3,0,6.3);ctx.fill();
    if(run){const a=-rot*1.6;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(w[0]+Math.cos(a)*14,w[1]+Math.sin(a)*7,2,0,6.3);ctx.fill();}
    const ch=Math.min(4,2+Math.ceil(lv/4));
    for(let k=0;k<ch;k++){const x=t[0]-.4+k*.4,y=t[1]+.85;chair(x,y,'#5a3a8f');seats.push([x,y+.05]);}
  });
  riders(i,seats,true);neon(sl,'ROULETTE','#c9a4ff');
}
