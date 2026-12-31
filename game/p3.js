function roomVip(i,sl,r){
  const lv=S.slots[i].level,seats=[];
  [[sl.x+.35,sl.y+.45,1.7],[sl.x+2.0,sl.y+.45,1.7]].forEach(s=>{
    box(s[0],s[1],s[2],.7,0,.36,'#7a2a3a');box(s[0],s[1],s[2],.18,.36,.9,'#8f3446');
    box(s[0]-.12,s[1],.14,.7,0,.6,'#6a2232');box(s[0]+s[2]-.02,s[1],.14,.7,0,.6,'#6a2232');
    for(let k=0;k<3;k++)seats.push([s[0]+.3+k*.55,s[1]+.55]);
  });
  box(sl.x+1.2,sl.y+2.0,1.6,.8,0,.32,'#3a2a22');box(sl.x+1.15,sl.y+1.95,1.7,.9,.32,.4,'#e8d9c0');
  const g=P(sl.x+2,sl.y+2.4,.62);ctx.fillStyle='#ffd34a';ctx.beginPath();ctx.arc(g[0]-8,g[1],4,0,6.3);ctx.arc(g[0]+8,g[1]-2,4,0,6.3);ctx.fill();
  cyl(sl.x+3.35,sl.y+2.9,.32,0,.5,'#a07040');
  const t=P(sl.x+3.35,sl.y+2.9,.5);ctx.fillStyle='#4aa8ff';ctx.beginPath();ctx.ellipse(t[0],t[1],12,6,0,0,6.3);ctx.fill();
  for(let k=0;k<3;k++){const w=((clock*1.4+k*.33)%1);ctx.strokeStyle='rgba(255,255,255,'+(.6*(1-w)).toFixed(2)+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(t[0],t[1],4+w*9,2+w*4.5,0,0,6.3);ctx.stroke();}
  const ch=P(sl.x+2,sl.y+1.6,2.5);ctx.strokeStyle='#ffd34a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(ch[0],ch[1],18,8,0,0,6.3);ctx.stroke();
  for(let k=0;k<8;k++){const a=clock*.6+k*.785;ctx.fillStyle='#fff3a0';ctx.beginPath();ctx.arc(ch[0]+Math.cos(a)*18,ch[1]+Math.sin(a)*8,2.2,0,6.3);ctx.fill();}
  line(ch,P(sl.x+2,sl.y+1.6,3.6),'#ccc',1.5);
  riders(i,seats.slice(0,Math.min(6,2+Math.ceil(lv/3))),true);neon(sl,'VIP LOUNGE','#ff7a9a');
}
function roomJackpot(i,sl,r){
  const run=r.running,lv=S.slots[i].level,seats=[];
  box(sl.cx-.9,sl.cy-1.0,1.8,1.2,0,.32,'#b8902e');
  box(sl.cx-.7,sl.cy-.85,1.4,.9,.32,.5,'#e0b84a');
  const c=P(sl.cx,sl.cy-.35,2.35),R0=40;
  line(P(sl.cx-.4,sl.cy-.35,.5),[c[0]-14,c[1]+30],'#8a6a20',6);line(P(sl.cx+.4,sl.cy-.35,.5),[c[0]+14,c[1]+30],'#8a6a20',6);
  const rot=clock*(run?5:.5);
  ctx.fillStyle='#6a4a10';ctx.beginPath();ctx.arc(c[0],c[1]+3,R0+7,0,6.3);ctx.fill();
  for(let k=0;k<12;k++){
    ctx.fillStyle=k&1?'#e8334a':(k%4===0?'#ffd34a':'#fff3c0');ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.arc(c[0],c[1],R0,rot+k*Math.PI/6,rot+(k+1)*Math.PI/6);ctx.closePath();ctx.fill();
  }
  ctx.strokeStyle='#ffd34a';ctx.lineWidth=5;ctx.beginPath();ctx.arc(c[0],c[1],R0+3,0,6.3);ctx.stroke();
  for(let k=0;k<16;k++){const a=k*Math.PI/8;ctx.fillStyle=((k+Math.floor(clock*4))&1)?'#fff6a8':'#ff9a3c';ctx.beginPath();ctx.arc(c[0]+Math.cos(a)*(R0+3),c[1]+Math.sin(a)*(R0+3),2.4,0,6.3);ctx.fill();}
  ctx.fillStyle='#d6202e';ctx.beginPath();ctx.moveTo(c[0],c[1]-R0-1);ctx.lineTo(c[0]-6,c[1]-R0-14);ctx.lineTo(c[0]+6,c[1]-R0-14);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(c[0],c[1],6,0,6.3);ctx.fill();
  const n=Math.min(4,1+Math.ceil(lv/4));
  for(let k=0;k<n;k++){slotM(sl.x+.4+k*.95,sl.y+2.35,['#d4a030','#c0392b','#8e44ad','#2c82c9'][k],clock,run);seats.push([sl.x+.66+k*.95,sl.y+3.25]);}
  coinStack(sl.cx-.6,sl.cy+.4);coinStack(sl.cx+.7,sl.cy+.5);
  riders(i,seats,false);neon(sl,'JACKPOT','#ffd34a');
}
function roomBlackjack(i,sl,r){
  const run=r.running,lv=S.slots[i].level,seats=[];
  const tabs=[[sl.x+.9,sl.y+1.0],[sl.x+2.4,sl.y+1.0],[sl.x+1.6,sl.y+2.7]].slice(0,Math.min(3,1+Math.ceil(lv/4)));
  tabs.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
  tabs.forEach(t=>{
    box(t[0]-.55,t[1]-.35,1.1,.7,0,.45,'#2a3a4a');
    poly([P(t[0]-.5,t[1]-.3,.45),P(t[0]+.5,t[1]-.3,.45),P(t[0]+.5,t[1]+.3,.45),P(t[0]-.5,t[1]+.3,.45)],'#1a5aa8');
    for(let k=0;k<3;k++){const q=P(t[0]-.25+k*.25,t[1]-.05,.5);ctx.fillStyle='#fff';ctx.fillRect(q[0]-3,q[1]-3,6,5);ctx.fillStyle='#e8334a';ctx.fillRect(q[0]-1,q[1]-1,2,2);}
    coinStack(t[0]-.35,t[1]+.15);coinStack(t[0]+.35,t[1]+.15);
    for(let k=0;k<3;k++){const x=t[0]-.4+k*.4,y=t[1]+.72;chair(x,y,'#1f4a7a');seats.push([x,y+.05]);}
    person(t[0],t[1]-.55,{col:'#222',pants:'#111',skin:'#ffd9b3',hair:'#2b1b10',bob:0,walk:false});
  });
  riders(i,seats,true);neon(sl,'BLACKJACK','#5ad6e8');
}
function queuePosts(i){
  const sl=SLOTS[i],x=sl.side<0?7.35:12.65;
  const ys=[sl.y+0.3,sl.y+1.4,sl.y+2.5,sl.y+3.6];
  for(let k=0;k<ys.length-1;k++){
    const a=P(x,ys[k],.6),b=P(x,ys[k+1],.6);
    ctx.strokeStyle='#b81f2a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+6,b[0],b[1]);ctx.stroke();
  }
  ys.forEach(y=>{
    const f=P(x,y,0);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(f[0],f[1],5,2.4,0,0,6.3);ctx.fill();
    line(f,P(x,y,.75),'#d8b24a',4.5);ctx.fillStyle='#ffd34a';const p=P(x,y,.8);ctx.beginPath();ctx.arc(p[0],p[1],4,0,6.3);ctx.fill();
  });
}
function drawBuilding(i){
  const sl=SLOTS[i],r=rt[i];
  _curDur=dur(i);
  switch(sl.type){
    case 'carousel':roomSlots(i,sl,r);break;
    case 'food':roomBar(i,sl,r);break;
    case 'ferris':roomPoker(i,sl,r);break;
    case 'shop':roomPinball(i,sl,r);break;
    case 'drop':roomRoulette(i,sl,r);break;
    case 'rest':roomVip(i,sl,r);break;
    case 'coaster':roomJackpot(i,sl,r);break;
    case 'bumper':roomBlackjack(i,sl,r);break;
  }
  queuePosts(i);
}

function tape(x0,y0,x1,y1,h){
  const N=12;
  for(let k=0;k<N;k++){
    const a=k/N,b=(k+1)/N;
    line(P(x0+(x1-x0)*a,y0+(y1-y0)*a,h),P(x0+(x1-x0)*b,y0+(y1-y0)*b,h),k&1?'#1c1c1c':'#ffc400',7);
  }
}
function drawLockedSlot(i){
  const s=SLOTS[i],x=s.x+.2,y=s.y+.2,w=3.6;
  [[x,y+w],[x+w,y+w],[x+w,y]].forEach(c=>{
    const g=P(c[0],c[1],0);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(g[0],g[1],7,3,0,0,6.3);ctx.fill();
    line(g,P(c[0],c[1],1.1),'#ffb300',8);
  });
  tape(x,y+w,x+w,y+w,.85);tape(x+w,y,x+w,y+w,.85);
  const b=P(s.cx,s.cy-0.6,1.6);
  line(P(s.cx-.9,s.cy-.6,0),[b[0]-30,b[1]+20],'#cfd6e0',4);
  line(P(s.cx+.9,s.cy-.6,0),[b[0]+30,b[1]+20],'#cfd6e0',4);
  ctx.fillStyle='rgba(0,0,0,.2)';rr(b[0]-56,b[1]-34,116,64,6);ctx.fill();
  const g=ctx.createLinearGradient(0,b[1]-40,0,b[1]+24);g.addColorStop(0,'#ffb347');g.addColorStop(1,'#ff8a1f');
  ctx.fillStyle=g;rr(b[0]-58,b[1]-40,116,64,6);ctx.fill();
  ctx.strokeStyle='#c96a00';ctx.lineWidth=4;ctx.stroke();
  ctx.fillStyle='#7a2a00';ctx.font='bold 15px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('COMING SOON',b[0],b[1]-24);ctx.fillText('NEW ROOM',b[0],b[1]-8);
  ctx.font='bold 17px system-ui,sans-serif';ctx.fillText('★ '+Tp(i).star,b[0],b[1]+11);
}
// ----- ljudje -----
const HAIR=['#2b1b10','#5a3a1c','#d9a441','#a8321e','#1a1a1a','#e8d9b0'];
function person(x,y,o){
  const p=P(x,y,0),s=o.big?1.3:(o.kid?.85:1),bob=o.bob||0,wk=o.walk?Math.sin(clock*12+(o.ph||0)):0;
  const px=p[0],py=p[1];
  ctx.fillStyle='rgba(15,40,10,.3)';ctx.beginPath();ctx.ellipse(px+2,py+1,6.5*s,3.2*s,0,0,6.3);ctx.fill();
  ctx.lineWidth=1;ctx.strokeStyle='rgba(0,0,0,.4)';
  // noge
  const lyL=py-bob-0+wk*1.5,lyR=py-bob-wk*1.5;
  ctx.fillStyle=o.pants||'#1f3560';
  rr(px-3.4*s,py-8.5*s-bob,2.9*s,8.5*s+wk*1.3,1.2);ctx.fill();ctx.stroke();
  rr(px+.5*s,py-8.5*s-bob,2.9*s,8.5*s-wk*1.3,1.2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2a2320';
  ctx.beginPath();ctx.ellipse(px-2*s,py+wk*1.3-bob,2.6*s,1.4*s,0,0,6.3);ctx.fill();
  ctx.beginPath();ctx.ellipse(px+2*s,py-wk*1.3-bob,2.6*s,1.4*s,0,0,6.3);ctx.fill();
  // roke
  const ay=py-15*s-bob;
  ctx.strokeStyle=shade(o.col,.8);ctx.lineWidth=2.6*s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(px-4.4*s,ay);ctx.lineTo(px-5.6*s,ay+6*s+wk*2.4);ctx.moveTo(px+4.4*s,ay);ctx.lineTo(px+5.6*s,ay+6*s-wk*2.4);ctx.stroke();
  ctx.lineCap='butt';
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(px-5.6*s,ay+6.6*s+wk*2.4,1.5*s,0,6.3);ctx.arc(px+5.6*s,ay+6.6*s-wk*2.4,1.5*s,0,6.3);ctx.fill();
  // trup
  const tg=ctx.createLinearGradient(px-4.5*s,0,px+4.5*s,0);tg.addColorStop(0,shade(o.col,1.12));tg.addColorStop(1,shade(o.col,.8));
  ctx.fillStyle=tg;rr(px-4.5*s,py-16*s-bob,9*s,9*s,2.2*s);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.stroke();
  if(o.btn){ctx.fillStyle='#ffd23f';ctx.fillRect(px-.8*s,py-14.5*s-bob,1.6*s,1.6*s);ctx.fillRect(px-.8*s,py-11.5*s-bob,1.6*s,1.6*s);
    ctx.fillStyle='#fff';ctx.fillRect(px-2*s,py-16*s-bob,4*s,1.6*s);}
  // glava
  const hy=py-20.5*s-bob;
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(px,hy,4.5*s,0,6.3);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.4)';ctx.stroke();
  if(o.hat){
    ctx.fillStyle=o.hat;ctx.beginPath();ctx.arc(px,hy-.6*s,4.9*s,Math.PI,0);ctx.closePath();ctx.fill();
    ctx.fillStyle=shade(o.hat,.7);ctx.fillRect(px-1*s,hy-.9*s,6.5*s,1.8*s);
  }else{
    ctx.fillStyle=o.hair||'#3a2a1a';ctx.beginPath();ctx.arc(px,hy-.8*s,4.6*s,Math.PI*1.02,Math.PI*1.98);ctx.closePath();ctx.fill();
  }
  ctx.fillStyle='#222';ctx.fillRect(px-2.1*s,hy+.4*s,1.2*s,1.4*s);ctx.fillRect(px+.9*s,hy+.4*s,1.2*s,1.4*s);
}
function drawGuest(g){person(g.x,g.y,{col:g.col,pants:g.pants,skin:g.skin,hair:g.hair,kid:g.kid,ph:g.ph,bob:(g.state==='queue'||g.state==='wait')?0:Math.abs(Math.sin(clock*9+g.ph))*1.2,walk:g.state==='walk'||g.state==='leave'});}
function drawStaff(s){person(s.x,s.y,{col:'#c4262e',pants:'#1f3560',skin:'#ffd9b3',hat:'#2e7d32',btn:true,ph:s.ph,walk:s.path.length>0,bob:s.path.length?Math.abs(Math.sin(clock*10+s.ph))*1.2:0});}
function drawPile(i){
  const v=S.piles[i];
  if(v<1)return;
  const p=pilePos(i);
  const n=Math.min(8,1+Math.floor(Math.log10(v+1)*1.7));
  const f=P(p[0],p[1],0);ctx.fillStyle='rgba(15,40,10,.3)';ctx.beginPath();ctx.ellipse(f[0]+2,f[1]+1,22,10,0,0,6.3);ctx.fill();
  for(let k=0;k<n;k++){
    const xo=(k%2)*.06-.03;
    box(p[0]-.34+xo,p[1]-.22,.68,.44,k*.085,k*.085+.075,k%2?'#2fae52':'#46cf68');
    box(p[0]-.08+xo,p[1]-.22,.16,.44,k*.085,k*.085+.078,'#e8f7c8');
  }
  const t=P(p[0],p[1],n*.085+.1);ctx.fillStyle='#ffd34a';ctx.beginPath();ctx.arc(t[0],t[1],4,0,6.3);ctx.fill();ctx.fillStyle='#b88a00';ctx.fillRect(t[0]-.6,t[1]-2,1.2,4);
}
// ----- okolica -----
const TREES=[];
(function(){
  let s=7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};
  const add=(x,y)=>{
    if(x<2&&y>=16.3)return;
    if(x>=17.8&&y>=10.6)return;
    if(x>=18.9&&y>7.2)return; // prostor za garažo
    const r=rnd();
    TREES.push({x:x,y:y,s:9+rnd()*6,ci:rnd()<.5?0:1,kind:r<.4?'pine':(r<.8?'round':'bush')});
  };
  for(let gy=0;gy<MAPH-1;gy+=1.6){
    for(let gx=0;gx<2;gx++)if(rnd()<.8)add(gx+rnd()*.8,gy+rnd()*1.0);
    for(let gx=18;gx<20;gx++)if(rnd()<.8)add(gx+rnd()*.8,gy+rnd()*1.0);
  }
})();
function drawTree(t){
  const p=P(t.x,t.y,0),tc=WT.tree[t.ci];
  ctx.fillStyle='rgba(15,40,10,.3)';ctx.beginPath();ctx.ellipse(p[0]+5,p[1]+2,t.s*1.1,t.s*.45,0,0,6.3);ctx.fill();
  if(t.kind==='pine'){
    ctx.fillStyle='#6a4526';ctx.fillRect(p[0]-2,p[1]-9,4,9);
    for(let k=0;k<3;k++){
      const w=t.s*(1.25-k*.3),y0=p[1]-8-k*t.s*.7;
      ctx.fillStyle=shade(WT.pine,1+k*.12);ctx.beginPath();ctx.moveTo(p[0]-w,y0);ctx.lineTo(p[0],y0-t.s*1.25);ctx.lineTo(p[0]+w,y0);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.moveTo(p[0],y0-t.s*1.25);ctx.lineTo(p[0]+w,y0);ctx.lineTo(p[0]+w*.3,y0);ctx.closePath();ctx.fill();
    }
  }else if(t.kind==='bush'){
    ctx.fillStyle=shade(tc,.9);ctx.beginPath();ctx.arc(p[0]-4,p[1]-5,t.s*.6,0,6.3);ctx.arc(p[0]+4,p[1]-5,t.s*.6,0,6.3);ctx.fill();
    ctx.fillStyle=shade(tc,1.15);ctx.beginPath();ctx.arc(p[0],p[1]-8,t.s*.55,0,6.3);ctx.fill();
  }else{
    ctx.fillStyle='#7a5230';ctx.fillRect(p[0]-2.2,p[1]-11,4.4,11);
    ctx.fillStyle=shade(tc,.85);ctx.beginPath();ctx.arc(p[0]+2,p[1]-17,t.s,0,6.3);ctx.fill();
    ctx.fillStyle=tc;ctx.beginPath();ctx.arc(p[0]-1,p[1]-19,t.s*.92,0,6.3);ctx.fill();
    ctx.fillStyle=shade(tc,1.25);ctx.beginPath();ctx.arc(p[0]-4,p[1]-22,t.s*.5,0,6.3);ctx.fill();
  }
}
function fence(x0,y0,x1,y1){
  const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/0.5));
  line(P(x0,y0,.35),P(x1,y1,.35),'#cfc07a',3);line(P(x0,y0,.7),P(x1,y1,.7),'#d9cc8a',3);
  for(let k=0;k<=n;k++){
    const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;
    line(P(x,y,0),P(x,y,.85),'#e8de9f',4);
    if(k%4===2){const b=P(x,y,.78);ctx.fillStyle='#d6202e';ctx.beginPath();ctx.arc(b[0]-4,b[1],4,0,6.3);ctx.arc(b[0]+4,b[1],4,0,6.3);ctx.fill();ctx.fillStyle='#2e8f3a';ctx.fillRect(b[0]-1,b[1]-2,3,4);}
  }
}
function plant(x,y){
  const f=P(x,y,0);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(f[0]+2,f[1]+1,9,4,0,0,6.3);ctx.fill();
  box(x-.22,y-.22,.44,.44,0,.5,'#d9742a');box(x-.25,y-.25,.5,.5,.5,.56,'#e88a3a');
  const t=P(x,y,.9);ctx.fillStyle='#2e8f3a';ctx.beginPath();ctx.arc(t[0],t[1]-6,12,0,6.3);ctx.fill();
  ctx.fillStyle='#46b04a';ctx.beginPath();ctx.arc(t[0]-3,t[1]-9,7,0,6.3);ctx.fill();
  ctx.fillStyle='#8be07a';ctx.beginPath();ctx.arc(t[0]-5,t[1]-11,3,0,6.3);ctx.fill();
}
function lamp(x,y){plant(x,y);}
function drawProp(o){if(o.k==='statue')statue(o.x,o.y);else plant(o.x,o.y);}
function statue(x,y){
  const f=P(x,y,0);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(f[0]+3,f[1]+2,40,17,0,0,6.3);ctx.fill();
  cyl(x,y,.85,0,.28,'#6f7490');cyl(x,y,.6,.28,.55,'#c7a45a');cyl(x,y,.3,.55,1.15,'#7d8296');
  emojiAt('🏆',x,y,1.8,38);
}
const PROPS=[
  {k:'statue',x:10,y:0.95},
  {k:'p',x:7.7,y:19.4},{k:'p',x:12.3,y:19.4},{k:'p',x:3.0,y:20.4},{k:'p',x:17.0,y:20.4},
  {k:'p',x:7.7,y:9.6},{k:'p',x:12.3,y:9.6},{k:'p',x:7.7,y:4.6},{k:'p',x:12.3,y:4.6},{k:'p',x:7.7,y:14.6},{k:'p',x:12.3,y:14.6}
];
// igralni žeton z zvezdo - logotip igre
function chipLogo(x,y,R){
  ctx.fillStyle='#3a0611';ctx.beginPath();ctx.arc(x,y+R*.1,R*1.06,0,6.3);ctx.fill();
  ctx.fillStyle='#d8203a';ctx.beginPath();ctx.arc(x,y,R,0,6.3);ctx.fill();
  ctx.fillStyle='#fff';for(let k=0;k<6;k++){const a=k*Math.PI/3;ctx.beginPath();ctx.arc(x,y,R,a-.2,a+.2);ctx.arc(x,y,R*.7,a+.2,a-.2,true);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#fff3cf';ctx.beginPath();ctx.arc(x,y,R*.66,0,6.3);ctx.fill();
  ctx.fillStyle='#d8203a';ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k&1?R*.22:R*.54;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();ctx.fill();
}
function drawGate(){
  // rdeča preproga
  poly([P(9.2,19.9),P(10.8,19.9),P(10.8,22.5),P(9.2,22.5)],'#b81f2a');
  poly([P(9.28,19.9),P(9.34,19.9),P(9.34,22.5),P(9.28,22.5)],'#ffd34a');poly([P(10.66,19.9),P(10.72,19.9),P(10.72,22.5),P(10.66,22.5)],'#ffd34a');
  // stopnice
  for(let k=0;k<3;k++)box(8.9,22.0+k*.2,2.2,.2,0,.14-k*.04,'#d9d0c4');
  // stebra z zlatim podstavkom in grbom
  [8.3,11.2].forEach(x=>{
    box(x-.06,21.29,.62,.62,0,.16,'#d4a04a');
    box(x,21.35,.5,.5,.16,1.85,'#8e1a30');
    box(x-.06,21.29,.62,.62,1.85,1.97,'#e0b04e');
    onWall(x+.25,21.85,1.12,()=>chipLogo(0,0,7));
  });
  // napis na prečki, poravnan s steno
  box(8.05,21.42,3.9,.36,1.97,3.05,'#7a1226');
  box(7.98,21.38,4.04,.46,3.05,3.14,'#e0b04e');
  onWall(10,21.78,2.51,()=>{
    const g=ctx.createLinearGradient(0,-17,0,17);g.addColorStop(0,'#a81c38');g.addColorStop(1,'#5e0c1e');
    ctx.fillStyle=g;rr(-61,-16.5,122,33,4);ctx.fill();ctx.strokeStyle='#f2cf6a';ctx.lineWidth=1.6;ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    [['LUCKY',-6.2,15.5,'#ffe28a'],['CASINO',7.6,11.5,'#ffffff']].forEach(t=>{
      ctx.font='900 '+t[2]+'px system-ui,sans-serif';ctx.lineWidth=2.6;ctx.strokeStyle='#3a0611';ctx.strokeText(t[0],0,t[1]);ctx.fillStyle=t[3];ctx.fillText(t[0],0,t[1]);});
    chipLogo(-43,0,10.5);chipLogo(43,0,10.5);
    for(let k=0;k<22;k++){const top=k<11,x=-55+(k%11)*11,on=(k+Math.floor(clock*4))&1;ctx.fillStyle=on?'#fff6a8':'#d8922a';ctx.beginPath();ctx.arc(x,top?-16.5:16.5,1.5,0,6.3);ctx.fill();}
  });
}

function label(txt,x,y,size,col){
  ctx.font='bold '+size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=5;ctx.strokeStyle='rgba(20,30,50,.85)';ctx.lineJoin='round';ctx.strokeText(txt,x,y);
  ctx.fillStyle=col||'#fff';ctx.fillText(txt,x,y);
}
function drawOverlays(){
  SLOTS.forEach((sl,i)=>{
    if(!S.slots[i].built)return;
    const hz=2.0;
    const p=P(sl.cx,sl.cy,hz);
    ctx.fillStyle=S.slots[i].level>=MAXLVL?'rgba(120,80,0,.9)':'rgba(20,30,50,.75)';rr(p[0]-26,p[1]-12,52,24,12);ctx.fill();
    ctx.strokeStyle='#ffe14d';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#ffe14d';ctx.font='bold 15px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(S.slots[i].level>=MAXLVL?'MAX':'Lv '+S.slots[i].level,p[0],p[1]+1);
    if(S.slots[i].level<MAXLVL&&S.money>=upCost(sl.type,S.slots[i].level)){const bo=Math.sin(clock*6)*2;ctx.fillStyle='#5ae04a';ctx.strokeStyle='#145a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0]+34,p[1]-8+bo);ctx.lineTo(p[0]+44,p[1]+4+bo);ctx.lineTo(p[0]+38,p[1]+4+bo);ctx.lineTo(p[0]+38,p[1]+10+bo);ctx.lineTo(p[0]+30,p[1]+10+bo);ctx.lineTo(p[0]+30,p[1]+4+bo);ctx.lineTo(p[0]+24,p[1]+4+bo);ctx.closePath();ctx.fill();ctx.stroke();}
    const q=rt[i].queue.length;
    if(q>0){const pp=P(sl.cx+(sl.side<0?2.7:-2.7),sl.cy,0.2);label(String(q),pp[0],pp[1]+20,14,'#fff');}
  });
  for(let i=0;i<S.piles.length;i++){
    if(S.piles[i]<1)continue;
    const p=pilePos(i),q=P(p[0],p[1],1.3);
    label('$'+fmt(S.piles[i]),q[0],q[1],15,'#7dff9b');
  }
  {
    const lp=P(22.2,13.5,.2);
    ctx.fillStyle='rgba(20,30,50,.78)';rr(lp[0]-44,lp[1]-12,88,24,12);ctx.fill();ctx.strokeStyle='#5ad6e8';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#8fe8f4';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('P  Lv '+S.park,lp[0],lp[1]+1);
    if(S.park<PARKMAX&&S.money>=parkCost(S.park)){const bo=Math.sin(clock*6)*2;ctx.fillStyle='#5ae04a';ctx.strokeStyle='#145a10';ctx.beginPath();ctx.moveTo(lp[0]+50,lp[1]-8+bo);ctx.lineTo(lp[0]+60,lp[1]+4+bo);ctx.lineTo(lp[0]+54,lp[1]+4+bo);ctx.lineTo(lp[0]+54,lp[1]+10+bo);ctx.lineTo(lp[0]+46,lp[1]+10+bo);ctx.lineTo(lp[0]+46,lp[1]+4+bo);ctx.lineTo(lp[0]+40,lp[1]+4+bo);ctx.closePath();ctx.fill();ctx.stroke();}
    const ug=guests.filter(g=>g.spot<0&&!g.foot&&g.state!=='wait').length,rp=P(22,9.8,2.3);
    label('🚗 '+ug,rp[0],rp[1],13,ug>0?'#ffe14d':'#b8c4d8');
    const tp=P(22.2,15.6,.1);label(guests.filter(g=>g.spot>=0).length+' / '+SPOT.length,tp[0],tp[1],12,'#fff');
  }
  floaters.forEach(f=>{
    const p=P(f.x,f.y,f.z+f.t*1.3);
    ctx.globalAlpha=Math.max(0,1-f.t/1.2);
    if(f.plain){ctx.font='26px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText(f.txt,p[0],p[1]);}
    else label(f.txt,p[0],p[1],f.big?24:20,'#ffe14d');
    ctx.globalAlpha=1;
  });
}
function targetPoint(pads,tasks){
  const p=pads.find(p=>S.money>=p.price-p.paid);
  if(p)return [p.x+p.w/2,p.y+p.d/2];
  return tasks.length?[tasks[0].x,tasks[0].y]:null;
}
function drawGuide(pads,tasks){
  const t=targetPoint(pads,tasks);if(!t)return;
  const q=P(t[0],t[1],1.9+Math.abs(Math.sin(clock*4))*0.35);
  ctx.fillStyle='#ffe500';ctx.strokeStyle='#8a6a00';ctx.lineWidth=3;ctx.lineJoin='round';
  ctx.save();ctx.translate(q[0],q[1]);ctx.scale(.7,.7);
  ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(-13,-4);ctx.lineTo(-5,-4);ctx.lineTo(-5,-18);ctx.lineTo(5,-18);ctx.lineTo(5,-4);ctx.lineTo(13,-4);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
}

// ----- dodatki in popolnejši videz -----
function bush(x,y,s){
  const p=P(x,y,0);
  ctx.fillStyle='rgba(15,40,10,.25)';ctx.beginPath();ctx.ellipse(p[0]+3,p[1]+1,13*s,5*s,0,0,6.3);ctx.fill();
  ctx.fillStyle=shade(WT.tree[0],.85);ctx.beginPath();ctx.arc(p[0]-6*s,p[1]-5*s,7*s,0,6.3);ctx.arc(p[0]+6*s,p[1]-5*s,7*s,0,6.3);ctx.fill();
  ctx.fillStyle=WT.tree[1];ctx.beginPath();ctx.arc(p[0],p[1]-8*s,8*s,0,6.3);ctx.fill();
  ctx.fillStyle=shade(WT.tree[1],1.2);ctx.beginPath();ctx.arc(p[0]-3*s,p[1]-10*s,4*s,0,6.3);ctx.fill();
  ['#ff6b8a','#ffd34a','#fff'].forEach((c,k)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(p[0]-5*s+k*5*s,p[1]-(4+k%2*5)*s,1.8*s,0,6.3);ctx.fill();});
}
// ----- učinki (kovanci, konfeti) -----
let parts=[];
function toScreen(wx,wy,z){const p=P(wx,wy,z||0);return [cam.x+p[0]*cam.z,cam.y+p[1]*cam.z];}
function spawnCoins(wx,wy,n){
  const s=toScreen(wx,wy,1);
  for(let k=0;k<n;k++)parts.push({k:'coin',sx:s[0]+(Math.random()-.5)*24,sy:s[1]+(Math.random()-.5)*10,t:0,dur:.75+Math.random()*.3,delay:k*.045,off:(Math.random()-.5)*90});
  if(parts.length>160)parts.splice(0,parts.length-160);
}
function fxBurst(wx,wy,n){
  const s=toScreen(wx,wy,1),cols=['#ff5b5b','#ffd34a','#4aa8ff','#8be04a','#c48bff','#ff8fc0'];
  for(let k=0;k<(n||26);k++)parts.push({k:'conf',x:s[0],y:s[1],vx:(Math.random()-.5)*380,vy:-180-Math.random()*300,rot:Math.random()*6,vr:(Math.random()-.5)*14,col:cols[k%6],life:1.3+Math.random()*.4,t:0});
  if(parts.length>200)parts.splice(0,parts.length-200);
}
function updateParts(dt){
  for(const p of parts){
    if(p.k==='coin'){if(p.delay>0){p.delay-=dt;}else p.t+=dt/p.dur;}
    else{p.t+=dt;p.vy+=620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;}
  }
  parts=parts.filter(p=>p.k==='coin'?p.t<1:p.t<p.life);
}
function drawParts(){
  for(const p of parts){
    if(p.k==='coin'){
      if(p.delay>0)continue;
      const e=p.t*p.t*(3-2*p.t),x=p.sx+(hudT.x-p.sx)*e+Math.sin(p.t*Math.PI)*p.off,y=p.sy+(hudT.y-p.sy)*e-Math.sin(p.t*Math.PI)*110;
      const sc=1-.3*p.t,w=Math.abs(Math.cos(p.t*14))*.7+.3;
      ctx.fillStyle='#b8860b';ctx.beginPath();ctx.ellipse(x,y+1,9*sc*w,9*sc,0,0,6.3);ctx.fill();
      ctx.fillStyle='#ffd34a';ctx.beginPath();ctx.ellipse(x,y,8*sc*w,8*sc,0,0,6.3);ctx.fill();
      ctx.fillStyle='#fff3a0';ctx.beginPath();ctx.ellipse(x-1.5*w,y-2,3*sc*w,3*sc,0,0,6.3);ctx.fill();
    }else{
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=clamp(1-(p.t-p.life*.6)/(p.life*.4),0,1);
      ctx.fillStyle=p.col;ctx.fillRect(-4,-2,8,4);ctx.restore();ctx.globalAlpha=1;
    }
  }
}
function drawSnow(){
  if(!WT.snow)return;
  ctx.fillStyle='rgba(255,255,255,.85)';
  for(let k=0;k<60;k++){
    const x=((k*97.3+clock*(12+k%5*4)+Math.sin(clock+k)*14)%(W+20)+W+20)%(W+20)-10,y=((k*61.7+clock*(40+k%7*10))%(H+20));
    ctx.beginPath();ctx.arc(x,y,1.4+k%3*.6,0,6.3);ctx.fill();
  }
}
function drawVignette(){
  const r=Math.max(W,H);
  const g=ctx.createRadialGradient(W/2,H*.5,Math.min(W,H)*.42,W/2,H*.5,r*.78);
  g.addColorStop(0,'rgba(10,30,10,0)');g.addColorStop(1,'rgba(10,30,10,.3)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const w=ctx.createLinearGradient(0,0,W,H);
  w.addColorStop(0,'rgba(255,238,190,.1)');w.addColorStop(.5,'rgba(255,238,190,0)');w.addColorStop(1,'rgba(40,40,90,.08)');
  ctx.fillStyle=w;ctx.fillRect(0,0,W,H);
}
const NEONC={carousel:'#ffd23a',food:'#ff9a3c',ferris:'#4de08a',shop:'#ff5fa8',drop:'#9a7bff',rest:'#ff4a6a',coaster:'#ffcc33',bumper:'#35d3e8'};
function glow(wx,wy,rx,col,a,z){
  const p=P(wx,wy,z||0);ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.5);
  const g=ctx.createRadialGradient(0,0,2,0,0,rx);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,6.3);ctx.fill();ctx.restore();
}
function drawLight(){
  ctx.save();ctx.globalCompositeOperation='lighter';
  SLOTS.forEach((sl,i)=>{if(!S.slots[i].built)return;
    const c=parseInt(NEONC[sl.type].slice(1),16),col='rgba('+(c>>16)+','+((c>>8)&255)+','+(c&255)+',A)';
    const fl=.85+.15*Math.sin(clock*3+i*1.7);
    glow(sl.cx,sl.cy,150,col,(.16+.02*Math.min(S.slots[i].level,8))*fl,0);
  });
  glow(10,12,420,'rgba(255,214,150,A)',.10,0);
  glow(10,21.2,170,'rgba(255,60,60,A)',.22,0);
  ctx.restore();
  // gloss: soft diagonal sheen on lobby floor
  const a=P(2,0),b=P(18,22);const g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
  g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.05)');
  ctx.fillStyle=g;poly([P(2,0),P(18,0),P(18,22),P(2,22)],g);
}
function lampPost(x,y){
  const b=P(x,y,0),t=P(x,y,1.7);ctx.strokeStyle='#2b2f38';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(t[0],t[1]);ctx.lineTo(t[0]+12,t[1]+3);ctx.stroke();
  ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.ellipse(t[0]+13,t[1]+4,6,3,0,0,6.3);ctx.fill();
}
function render(){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  WT=wt();ctx.fillStyle=WT.bg;ctx.fillRect(0,0,W,H);
  ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*cam.x,DPR*cam.y);
  const gk=groundKey();
  if(gk!==gkey||!gcv){gkey=gk;buildGround();}
  drawStreet();
  ctx.drawImage(gcv,-GOX,-GOY,GW,GH);
  drawPondShimmer();
  const pads=getPads(),tasks=getTasks();
  drawTaskGround(tasks);
  drawLight();
  drawPads(pads);
  const items=[];
  SLOTS.forEach((sl,i)=>{
    if(S.slots[i].built)items.push({k:sl.cx+sl.cy,f:()=>drawBuilding(i)});
    else if(!slotOpen(i))items.push({k:sl.cx+sl.cy,f:()=>drawLockedSlot(i)});
  });
  tasks.forEach(t=>items.push({k:t.x+t.y,f:()=>drawTaskItem(t)}));
  for(let i=0;i<S.piles.length;i++){if(S.piles[i]>=1){const p=pilePos(i);items.push({k:p[0]+p[1],f:()=>drawPile(i)});}}
  guests.forEach(g=>{if(g.state!=='ride'&&g.state!=='drive')items.push({k:g.x+g.y,f:()=>drawGuest(g)});});
  staff.forEach(s=>items.push({k:s.x+s.y,f:()=>drawStaff(s)}));
  cars.forEach(c=>{if(c.hide)return;items.push({k:c.x+c.y+.1,f:()=>drawCar(c)});});
  
  TREES.forEach(t=>items.push({k:t.x+t.y,f:()=>drawTree(t)}));
  PROPS.forEach(o=>items.push({k:o.x+o.y,f:()=>drawProp(o)}));
  items.push({k:29,f:drawGarage});
  items.push({k:10+21.4,f:drawGate});
  [7.5,12.5].forEach(tx=>items.push({k:tx+21.2,f:()=>topiary(tx,21.2)}));
  [[5,22.3],[13.4,22.3]].forEach(b=>items.push({k:b[0]+b[1]+.4,f:()=>bench(b[0],b[1])}));
  [[-1.5,22.4],[3.6,22.4],[15.2,22.4],[20.5,22.4]].forEach(t=>items.push({k:t[0]+t[1],f:()=>drawTree({x:t[0],y:t[1],s:11,ci:0,kind:'round'})}));
  items.push({k:18.3+14.4,f:()=>parkSign(18.3,14.4)});
  [[18.2,11.6],[18.2,17],[25.6,13],[25.6,19],[1.2,22.8],[17.5,22.8]].forEach(l=>items.push({k:l[0]+l[1]+.5,f:()=>lampPost(l[0],l[1])}));
  items.sort((a,b)=>a.k-b.k);
  items.forEach(it=>it.f());
  drawBeams();
  drawOverlays();
  drawGuide(pads,tasks);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  drawSnow();
  drawVignette();
  drawParts();
}

// ---------- vnos ----------
let tap=null,panel=null,pkey='';
const drag={active:false,id:-1,x:0,y:0};
function endDrag(){drag.active=false;drag.id=-1;tap=null;}
function screenToWorld(px,py,z){const X=(px-cam.x)/cam.z,Y=(py-cam.y)/cam.z+z*32;return [(Y/16+X/32)/2,(Y/16-X/32)/2];}
function handleTap(px,py){
  if(panel)return;
  for(const z of [0,1,2]){
    const w=screenToWorld(px,py,z);
    for(const pd of getPads()){if(pd.kind==='gate'&&w[0]>=pd.x-1&&w[0]<=pd.x+pd.w+1&&w[1]>=pd.y-1&&w[1]<=pd.y+pd.d+1){if(!completePad(pd))toast('Need 💵 '+fmt(pd.price-pd.paid));save();return;}}
    for(let i=0;i<SLOTS.length;i++){const sl=SLOTS[i];
      if(w[0]>=sl.x&&w[0]<=sl.x+4&&w[1]>=sl.y&&w[1]<=sl.y+4){tapSlot(i);return;}}
    if(w[0]>=LOT.x0&&w[0]<=LOT.x1&&w[1]>=LOT.y0&&w[1]<=LOT.y1){openPanel({t:'park'});return;}
  }
}
function tapSlot(i){
  if(S.slots[i].built)openPanel({t:'room',i:i});
  else if(!slotOpen(i))toast('⭐ Reach level '+Tp(i).star+' to unlock this room');
  else if(S.open){
    if(clearedCount(i)<2){S.slots[i].cl=3;sfx('up');addXp(2);fxBurst(SLOTS[i].cx,SLOTS[i].cy,16);toast('Cleared! Tap again to build.');save();return;}
    const pd=getPads().find(p=>p.key==='b'+i);
    if(pd){if(completePad(pd)){fxBurst(SLOTS[i].cx,SLOTS[i].cy,30);save();}else toast('Need 💵 '+fmt(pd.price-pd.paid));}
  }
}
function openPanel(p){panel=p;endDrag();pkey='';refreshPanel();$('panel').classList.add('on');}
function closePanel(){panel=null;$('panel').classList.remove('on');}
function btn(cost,on,act,label){return '<button class="btn'+(on?'':' off')+'" data-a="'+act+'">'+(label||'UPGRADE')+'<small>💵 '+fmt(cost)+'</small></button>';}
function missions(){
  const L=[];
  [25,100,300,1000,3000].forEach((n,k)=>L.push({id:'serv'+n,t:'Busy Floor',d:'Serve '+n+' customers.',n:n,v:S.serv,r:5+k*5}));
  for(let k=2;k<=PARKMAX;k++)L.push({id:'park'+k,t:'Parking Plus',d:'Expand parking to level '+k+'.',n:k,v:S.park,r:3+k*2});
  Object.keys(TYPES).forEach(ty=>{const i=SLOTS.findIndex(s=>s.type===ty);if(i<0)return;[4,8,12].forEach((n,k)=>L.push({id:'up'+ty+n,t:TYPES[ty].name+' Boost',d:'Upgrade '+TYPES[ty].name+' to level '+n+'.',n:n,v:S.slots[i].built?S.slots[i].level:0,r:5+k*7}));});
  return L;
}
// osnovni zaslužek brez pospeška, enaka ocena kot pri zaslužku v odsotnosti
const cashPack=min=>Math.max(500,Math.floor(incMin()/(boostOn()?2:1)*0.3*min));
const SHOP=[
  {ic:'⚡',n:'Double income',d:()=>'x2 room income for 10 minutes.',c:10,f:()=>{S.boostUntil=Math.max(Date.now(),S.boostUntil)+600000;toast('⚡ Double income for 10 minutes!');}},
  {ic:'💵',n:'Cash pack',d:()=>'Get 💵 '+fmt(cashPack(30))+' now.',c:10,f:()=>{const v=cashPack(30);S.money+=v;toast('💵 +'+fmt(v));}},
  {ic:'💰',n:'Big cash pack',d:()=>'Get 💵 '+fmt(cashPack(120))+' now.',c:30,f:()=>{const v=cashPack(120);S.money+=v;toast('💵 +'+fmt(v));}}
];
function buyShop(k){
  const o=SHOP[k];if(!o)return;
  if(S.chips<o.c){toast('Need 🪙 '+o.c+'. Complete missions to earn chips.');return;}
  S.chips-=o.c;sfx('coin');o.f();save();
}
function refreshPanel(){
  if(!panel)return;
  let h='',t='';
  if(panel.t==='room'){
    const i=panel.i,sl=SLOTS[i],st=S.slots[i],T=Tp(i);
    if(!st.built){closePanel();return;}
    const rev=Math.round(cap(i)*incRide(i)/dur(i)*60),mx=st.level>=MAXLVL;
    const nsl=Math.min(MAXLVL+1,(Math.floor((st.level-1)/3)+1)*3+1);
    t=T.name.toUpperCase();
    h+='<div class="card"><div class="top"><div class="ic">'+T.icon+'</div><div><h2>Gaming floor</h2><p>Upgrade this room to increase your revenue.</p></div></div>'
     +'<div class="rings"><div class="ring" style="border-color:#e0b01a"><small>WHEN FULL</small><b>💵'+fmt(rev)+'/min</b></div>'
     +'<div class="ring" style="border-color:#8a4a3a"><small>SEATS</small><b>'+cap(i)+'</b></div>'
     +'<div class="ring" style="border-color:#d8404a"><small>QUEUE</small><b>'+rt[i].queue.length+'</b></div>'
     +'<div class="ring" style="border-color:#3a78b0"><small>DURATION</small><b>'+Math.round(dur(i))+'s</b></div></div>'
     +'<div class="lb"><i style="width:'+Math.max(8,st.level/MAXLVL*100)+'%"></i><span>Level '+st.level+'</span><span>Level '+MAXLVL+'</span></div></div>';
    const c1=roomCost(i,1),c5=roomCost(i,5);
    h+='<div class="card"><div class="row"><div class="ri">🪙</div><div class="rt"><b>Upgrade</b><span>Increases income and speed of this room.</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c1,S.money>=c1,'up1'))+'</div>'
     +'<div class="row"><div class="ri">💰</div><div class="rt"><b>Upgrade x5</b><span>Buy up to 5 levels at once.</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c5,S.money>=c5,'up5','UPGRADE x5'))+'</div>'
     +'<div class="row"><div class="ri">🪑</div><div class="rt"><b>Expand room</b>'+(nsl>MAXLVL?'<span>All seats unlocked.</span>':'<span>+1 seat at level '+nsl+'.</span>')+'</div>'+(nsl>MAXLVL?'<div class="ok">✓</div>':'<div class="ok" style="background:#8a8a8a">🔒</div>')+'</div></div>';
    h+='<div class="nav"><button data-a="prev">◀</button>CHANGE FLOOR<button data-a="next">▶</button></div>';
  }else if(panel.t==='park'){
    const mx=S.park>=PARKMAX,c=parkCost(S.park),ug=guests.filter(g=>g.spot<0&&!g.foot&&g.state!=='wait').length;
    t='PARKING';
    h+='<div class="card"><div class="top"><div class="ic">🅿️</div><div><h2>Parking lot</h2><p>More parking lets more guests visit. Extra cars use the garage.</p></div></div>'
     +'<div class="rings"><div class="ring" style="border-color:#e0b01a"><small>GUEST CAP</small><b>'+parkCap()+'</b></div>'
     +'<div class="ring" style="border-color:#8a4a3a"><small>LOT SPOTS</small><b>'+SPOT.length+'</b></div>'
     +'<div class="ring" style="border-color:#d8404a"><small>CARS</small><b>'+guests.filter(g=>g.state!=='wait'&&!g.foot).length+'</b></div>'
     +'<div class="ring" style="border-color:#3a78b0"><small>GARAGE</small><b>'+ug+'</b></div></div>'
     +'<div class="lb"><i style="width:'+Math.max(8,S.park/PARKMAX*100)+'%"></i><span>Level '+S.park+'</span><span>Level '+PARKMAX+'</span></div></div>';
    h+='<div class="card"><div class="row"><div class="ri">🚗</div><div class="rt"><b>Expand parking</b><span>+8 guests. Cars beyond '+SPOT.length+' park in the garage.</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c,S.money>=c,'park'))+'</div></div>';
  }else if(panel.t==='st'){
    t='STATISTICS';const im=incMin(),inl=guests.filter(g=>g.spot>=0).length;
    h+='<div class="card"><div class="top"><div class="ic">📈</div><div><p>Here you can see the overall statistics of your casino and every gaming floor you acquired.</p></div></div></div>';
    h+='<div class="st"><span>Income now</span><span>💵 '+fmt(earnRate())+'/min</span></div><div class="st"><span>From the entrance</span><span>💵 '+fmt(earnRate(0))+'/min</span></div><div class="st"><span>From rooms</span><span>💵 '+fmt(earnRate(1))+'/min</span></div><div class="st"><span>Rooms if always full</span><span>💵 '+fmt(im)+'/min</span></div><div class="st"><span>Parking Space Usage</span><span>'+Math.round(inl/SPOT.length*100)+'%</span></div><div class="st"><span>Customers</span><span>'+guests.length+'</span></div>';
    builtIdx().slice().sort((a,b)=>S.slots[b].level-S.slots[a].level).forEach(i=>{
      h+='<div class="card"><div class="row"><div class="ri"><span class="badge">'+S.slots[i].level+'</span></div><div class="rt"><b>'+Tp(i).icon+' '+Tp(i).name+'</b><span>When full: 💵 '+fmt(cap(i)*incRide(i)/dur(i)*60)+'/min<br>Capacity: 👥 '+(cap(i)*60/dur(i)).toFixed(1)+'/min</span></div></div></div>';
    });
  }else if(panel.t==='mi'){
    const L=missions().filter(m=>!S.claimed[m.id]).sort((a,b)=>b.v/b.n-a.v/a.n).slice(0,4);
    t='MISSIONS '+Object.keys(S.claimed).length+'/'+missions().length;
    h+='<div class="card"><div class="top"><div class="ic">📋</div><div><p>Complete missions to get awesome rewards!</p></div></div></div>';
    L.forEach(m=>{const ok=m.v>=m.n;
      h+='<div class="card"><div class="row"><div class="ri" style="color:#f59a1a">❗</div><div class="rt"><b>'+m.t+'</b><span>'+m.d+'</span><b style="color:#c78a10;font-size:16px">Reward: 🪙 '+m.r+'</b></div><button class="btn'+(ok?'':' off')+'" data-a="claim:'+m.id+'">Collect</button></div><div class="prog"><i style="width:'+Math.min(100,m.v/m.n*100)+'%"></i><b>'+Math.min(m.v,m.n)+' / '+m.n+'</b></div></div>';});
    if(!L.length)h+='<div class="card"><b>All missions complete!</b></div>';
  }else if(panel.t==='shop'){
    t='CHIP SHOP';
    h+='<div class="card"><div class="top"><div class="ic">🪙</div><div><h2>'+S.chips+' chips</h2><p>Earn chips by completing missions 📋 and spend them here.</p></div></div></div><div class="card">';
    SHOP.forEach((o,k)=>{h+='<div class="row"><div class="ri">'+o.ic+'</div><div class="rt"><b>'+o.n+'</b><span>'+o.d()+'</span></div><button class="btn'+(S.chips>=o.c?'':' off')+'" data-a="shop'+k+'">BUY<small>🪙 '+o.c+'</small></button></div>';});
    h+='</div>';
  }else if(panel.t==='news'){
    t='WHAT\'S NEW';
    CHANGES.forEach(c=>{h+='<div class="card"><h2 style="margin:0 0 8px;font-size:19px">Version '+c.v+'</h2><ul class="chg">'+c.t.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';});
  }else if(panel.t==='set'){
    t='SETTINGS';
    h+='<div class="card">'+[['fx','🔊','Sound effects'],['music','🎵','Music']].map(x=>'<div class="row"><div class="ri">'+x[1]+'</div><div class="rt"><b>'+x[2]+'</b></div><button class="btn'+(snd[x[0]]?'':' off')+'" data-a="snd:'+x[0]+'" aria-pressed="'+snd[x[0]]+'">'+(snd[x[0]]?'ON':'OFF')+'</button></div>').join('')+'</div>';
    h+='<div class="card"><div class="row"><div class="ri">🆕</div><div class="rt"><b>What\'s new</b><span>Version '+VERSION+'</span></div><button class="btn" data-a="news">OPEN</button></div>'
     +'<div class="row"><div class="ri">❓</div><div class="rt"><b>How to play</b><span>Short guide to the game.</span></div><button class="btn" data-a="help">OPEN</button></div></div>';
    h+='<div class="card"><div class="row"><div class="ri">🗑️</div><div class="rt"><b>Reset game</b><span>Deletes all progress and starts over.</span></div><button class="btn red" data-a="reset">RESET</button></div></div>';
  }else if(panel.t==='mk'){
    t='MARKETING';const i=S.mkSel|0,m=MKT[i],end=S.mk[i]||0,left=Math.max(0,Math.round((end-Date.now())/1000)),c=mkCost(i);
    h+='<div class="card"><div class="top"><div class="ic">📣</div><div><p>Launch a marketing campaign to increase the number of visitors to your casino.</p></div></div></div>';
    h+='<div class="card"><b>Marketing campaigns: <span style="color:#3a8ed0">'+m.n+'</span></b><div class="mk">'+MKT.map((x,k)=>'<button class="'+(k===i?'sel':'')+'" data-a="mk'+k+'">'+x.ic+'</button>').join('')+'</div>'
     +'<div class="row" style="border:0"><div class="rt"><b style="color:#2fa21a">👥 +'+m.gm+'/min</b></div><div class="rt"><b>⌛ '+m.min+' Minutes</b></div></div>'
     +'<div class="lb"><span>🕒 '+(left>0?Math.floor(left/60)+'m '+(left%60)+'s':'00s')+'</span></div>'
     +'<div style="text-align:right;margin-top:10px">'+(left>0?'<button class="btn off">ACTIVE</button>':btn(c,S.money>=c,'launch','LAUNCH'))+'</div></div>';
  }else if(panel.t==='lo'){
    t='AVAILABLE LOCATIONS';
    const ICS=['🏔️','🌻','🍂','🏜️'],TXT=['Snowy winter with falling snow.','Green meadows and flowers.','Warm autumn colors.','Hot sand and a green oasis.'];
    for(let w=Math.max(1,S.world-1);w<=S.world+3;w++){
      const k=(w-1)%WORLDS.length,st=w<S.world?'DONE':w===S.world?'CURRENT':w===S.world+1?'BUY':'LOCKED';
      h+='<div class="loc"><div class="ic">'+ICS[k]+'</div><div style="flex:1"><h3>'+w+'. '+WORLDS[k].name.toUpperCase()+'</h3><p>'+TXT[k]+'</p><span class="pill">Income: x'+Math.pow(1.5,w-1).toFixed(2)+'</span><div style="margin-top:8px">'
       +(st==='BUY'?btn(worldCost(),worldReady()&&S.money>=worldCost(),'buyworld','PURCHASE')+(worldReady()?'':'<p>Upgrade every room to level '+MAXLVL+' first.</p>'):'<span class="tag" style="background:'+(st==='CURRENT'?'#c76a00':st==='DONE'?'#2b8a14':'#555')+'">'+st+'</span>')+'</div></div></div>';
    }
  }else if(panel.t==='fl'){
    t='FLOOR PLANNER';
    h+='<div class="card"><div class="top"><div class="ic">🏠</div><div><p>Here you can build more gaming floors so your visitors can play a larger selection of casino games.</p></div></div></div>';
    SLOTS.forEach((sl,i)=>{const T=Tp(i),b=S.slots[i].built;
      h+='<div class="card"><div class="row"><div class="ri">'+T.icon+'</div><div class="rt"><b>'+T.name+'</b>'+(b?'<span>Level '+S.slots[i].level+'</span>':slotOpen(i)?'<span>Tap it on the map to clear it and build.</span>':'<em>Reach level '+T.star+' first!</em>')+'</div>'+(b?'<div class="ok">✓</div>':'')+'</div></div>';});
  }else{
    t='STAFF & SERVICES';
    h+='<div class="card">';
    Object.keys(GLOBALS).forEach(k=>{
      const G=GLOBALS[k],l=S.g[k],mx=l>=G.max,c=G.cost(l);
      const d={staff:'Each helper adds +10% room income.',ticket:'Guests pay more at the entrance.'}[k];
      h+='<div class="row"><div class="ri">'+G.icon+'</div><div class="rt"><b>'+G.name+' ('+l+'/'+G.max+')</b><span>'+d+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c,S.money>=c,'g:'+k))+'</div>';
    });
    h+='</div>';
  }
  $('panel').classList.toggle('dark',panel.t==='lo'||panel.t==='mk'||panel.t==='mi'||panel.t==='st'||panel.t==='fl'||panel.t==='shop'||panel.t==='set'||panel.t==='news');
  const full='<div class="ph"><h1>'+t+'</h1><button class="x" data-a="close">✕</button></div>'+h;
  if(full!==pkey){pkey=full;$('panel').innerHTML=full;}
}
$('panel').addEventListener('click',e=>{
  const b=e.target.closest?e.target.closest('[data-a]'):null;if(!b||!panel)return;
  const a=b.getAttribute('data-a');
  if(a==='close'){closePanel();return;}
  if(panel.t==='room'){
    if(a==='up1')buyRoom(panel.i,1);else if(a==='up5')buyRoom(panel.i,5);
    else if(a==='prev'||a==='next'){const bl=builtIdx(),k=bl.indexOf(panel.i),d=a==='next'?1:-1;if(bl.length)panel.i=bl[(k+d+bl.length)%bl.length];}
  }else if(panel.t==='park'){if(a==='park')buyPark();}
  else if(panel.t==='mk'){
    if(a.indexOf('mk')===0)S.mkSel=+a.slice(2);
    else if(a==='launch'){const i=S.mkSel|0,c=mkCost(i);if(S.money>=c&&(S.mk[i]||0)<Date.now()){S.money-=c;S.mk[i]=Date.now()+MKT[i].min*60000;sfx('build');toast('📣 '+MKT[i].n+' campaign launched!');save();}}
  }else if(panel.t==='mi'){
    if(a.indexOf('claim:')===0){const m=missions().find(x=>x.id===a.slice(6));if(m&&m.v>=m.n&&!S.claimed[m.id]){S.claimed[m.id]=1;S.chips+=m.r;sfx('coin');toast('🪙 +'+m.r+' chips!');save();}}
  }else if(panel.t==='lo'){if(a==='buyworld')askNextWorld();}
  else if(panel.t==='shop'){if(a.indexOf('shop')===0)buyShop(+a.slice(4));}
  else if(panel.t==='set'){if(a.indexOf('snd:')===0)setSound(a.slice(4),!snd[a.slice(4)]);if(a==='news'){openPanel({t:'news'});return;}if(a==='help'){closePanel();openHelp();return;}if(a==='reset')confirmBox('Reset game?','All progress will be deleted: rooms, cash, level, chips and worlds. This cannot be undone.','Delete',resetGame);}
  else if(a.indexOf('g:')===0)buyGlobal(a.slice(2));
  pkey='';refreshPanel();
});
$('mgr').addEventListener('click',()=>openPanel({t:'mgr'}));
$('rep').addEventListener('click',()=>{
  endDrag();
  const o=document.createElement('div');o.id='report';
  o.style.cssText='position:fixed;inset:0;z-index:50;background:#000a;display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML='<div style="background:#fff7e0;color:#222;border-radius:18px;padding:16px;width:100%;max-width:380px;font-family:system-ui,sans-serif"><b style="font-size:17px">📨 Report a problem</b><textarea id="repTxt" rows="5" placeholder="What went wrong? What did you tap?" style="width:100%;box-sizing:border-box;margin:10px 0;border-radius:10px;border:2px solid #d9b45a;padding:8px;font-size:15px"></textarea><div style="display:flex;gap:8px"><button id="repNo" style="flex:1;padding:10px;border:0;border-radius:12px;font-weight:800;background:#ddd">Cancel</button><button id="repGo" style="flex:2;padding:10px;border:0;border-radius:12px;font-weight:800;background:#ffd34a">Send</button></div></div>';
  document.body.appendChild(o);
  $('repNo').onclick=()=>o.remove();
  $('repGo').onclick=()=>{
    const t='Lucky Casino Tycoon report\n'+($('repTxt').value||'(no description)')+'\n---\nversion: '+VERSION+'\nworld: '+S.world+' | level: '+S.level+' | money: '+fmt(S.money)+' | chips: '+S.chips+'\nrooms: '+S.slots.filter(x=>x.built).length+'/8 | parking lv: '+S.park+'\nscreen: '+innerWidth+'x'+innerHeight+' | '+navigator.userAgent;
    o.remove();
    const url='https://github.com/lutalica773/lucky-casino-tycoon/issues/new?title='+encodeURIComponent('Report: '+(($('repTxt')&&0)||'in-game'))+'&body='+encodeURIComponent(t);
    try{navigator.clipboard.writeText(t);}catch(e){}
    toast('Opening GitHub - tap "Submit new issue"');
    if(/; wv\)/.test(navigator.userAgent))location.href=url;else window.open(url,'_blank');
  };
});
[['bSt','st'],['bMi','mi'],['bMk','mk'],['bLo','lo'],['bFl','fl']].forEach(x=>$(x[0]).addEventListener('click',()=>openPanel({t:x[1]})));
const ZMIN=.65,ZMAX=2;
function zoomAt(x,y,f){
  const z=clamp(cam.z*f,ZMIN,ZMAX),k=z/cam.z;
  cam.x=x-(x-cam.x)*k;cam.y=y-(y-cam.y)*k;cam.z=z;
}
const fingers=new Map();let pinch=null;
const pinchState=()=>{const [a,b]=[...fingers.values()];return {d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
cv.addEventListener('pointerdown',e=>{
  if(!fingers.size)pinch=null;
  if(fingers.size<2)fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size===2&&fingers.has(e.pointerId)){try{cv.setPointerCapture(e.pointerId);}catch(_){}endDrag();pinch=pinchState();return;}
  if(drag.active)return;
  try{cv.setPointerCapture(e.pointerId);}catch(_){}
  drag.active=true;drag.id=e.pointerId;drag.x=e.clientX;drag.y=e.clientY;
  tap={x:e.clientX,y:e.clientY,t:Date.now(),m:false};
});
cv.addEventListener('pointermove',e=>{
  const fg=fingers.get(e.pointerId);if(fg){fg.x=e.clientX;fg.y=e.clientY;}
  if(pinch&&fingers.size===2){
    const n=pinchState();zoomAt(pinch.x,pinch.y,n.d/pinch.d);
    cam.x+=n.x-pinch.x;cam.y+=n.y-pinch.y;pinch=n;return;
  }
  if(!drag.active||e.pointerId!==drag.id)return;
  if(Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12)tap.m=true;
  if(tap.m){cam.x+=e.clientX-drag.x;cam.y+=e.clientY-drag.y;}
  drag.x=e.clientX;drag.y=e.clientY;
});
function up(e){
  fingers.delete(e.pointerId);
  if(pinch){ // preostali prst naprej premika pogled, brez dotika
    pinch=null;
    if(fingers.size===1){const [id,q]=[...fingers][0];drag.active=true;drag.id=id;drag.x=q.x;drag.y=q.y;tap={x:q.x,y:q.y,t:0,m:true};}
    return;
  }
  if(e.pointerId!==drag.id)return;
  const hit=tap&&!tap.m&&e.type==='pointerup'&&Date.now()-tap.t<450;
  endDrag();
  if(hit)handleTap(e.clientX,e.clientY);
}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY<0?1.08:1/1.08);},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('resize',()=>{if(S)resize();});
$('boost').addEventListener('click',useBoost);
const worldCost=()=>Math.round(2e6*Math.pow(4,S.world-1));
const worldReady=()=>SLOTS.every((s,i)=>S.slots[i].built&&S.slots[i].level>=MAXLVL);
function clearRuntime(){
  guests=[];floaters=[];parts=[];cars.length=0;hold=null;earnLog=[[0,0]];earnT=0;
  SLOTS.forEach((s,k)=>rt[k]={queue:[],riders:[],running:false,t:0});
}
function confirmBox(title,text,yes,fn){
  endDrag();
  const o=document.createElement('div');o.id='confirm';
  o.innerHTML='<div class="cbox"><b></b><p></p><div><button type="button" class="no">Cancel</button><button type="button" class="yes"></button></div></div>';
  o.querySelector('b').textContent=title;o.querySelector('p').textContent=text;o.querySelector('.yes').textContent=yes;
  o.querySelector('.no').onclick=()=>o.remove();
  o.querySelector('.yes').onclick=()=>{o.remove();fn();};
  document.body.appendChild(o);
}
function askNextWorld(){
  if(!worldReady()){toast('Upgrade every room to level '+MAXLVL+' first');return;}
  if(S.money<worldCost()){toast('Next world costs 💵 '+fmt(worldCost()));return;}
  confirmBox('Move to '+WORLDS[S.world%WORLDS.length].name+'?',
    'Your rooms and cash start over. You keep your level, chips, staff and parking, and every room earns 1.5x more.','Move',nextWorld);
}
function nextWorld(){
  if(!worldReady()||S.money<worldCost())return;
  S.money=500;S.world++;
  S.slots=SLOTS.map(()=>({built:false,level:1,paid:0,upPaid:0,cl:0}));
  S.piles=new Array(SLOTS.length+1).fill(0);
  clearRuntime();closePanel();centerCam();save();fxBurst(CAM0[0],CAM0[1],60);
  toast('🌍 World '+S.world+' · '+wt().name+'! Income x'+Math.pow(1.5,S.world-1).toFixed(2));
}
$('nextw').addEventListener('click',askNextWorld);
function resetGame(){
  S=freshState();gkey='';staff=[];
  clearRuntime();closePanel();centerCam();save();toast('Game reset');
}
const HELPKEY='parkTycoon_help',VERKEY='parkTycoon_version';
// po posodobitvi enkrat pokaži novosti (novim igralcem ne)
function showNews(){
  let old=null;try{old=localStorage.getItem(VERKEY);localStorage.setItem(VERKEY,VERSION);}catch(e){return;}
  if(old!==VERSION&&helpSeen())openPanel({t:'news'});
}
function helpSeen(){try{return !!localStorage.getItem(HELPKEY);}catch(e){return false;}}
function openHelp(){endDrag();$('hnow').textContent=questInfo()[1];$('help').classList.add('on');}
function closeHelp(){$('help').classList.remove('on');$('qdot').style.display='none';try{localStorage.setItem(HELPKEY,'1');}catch(e){}}
$('qbtn').addEventListener('click',openHelp);
$('quest').addEventListener('click',openHelp);
$('hclose').addEventListener('click',closeHelp);
$('help').addEventListener('click',e=>{if(e.target===$('help'))closeHelp();});
$('gear').addEventListener('click',()=>openPanel({t:'set'}));
$('coinbar').addEventListener('click',()=>openPanel({t:'shop'}));

// klici iz aplikacije: gumb nazaj (vrne true, če je kaj zaprl) in pripravljena posodobitev
window.__back=()=>{
  const o=$('confirm')||$('report');
  if(o){o.remove();return true;}
  if($('help').classList.contains('on')){closeHelp();return true;}
  if(panel){closePanel();return true;}
  return false;
};
window.__update=()=>{
  if($('confirm'))return;
  confirmBox('New version is ready','Start it now? Your progress is saved. If you choose Cancel, it starts the next time you open the app.','Update',()=>{save();location.href='https://lucky-casino.local/reload';});
};
// ---------- HUD in zanka ----------
function questInfo(){
  if(!S.open)return ['🚪',(waitingCount()>0?'Guests are waiting! ':'')+'Tap the gate to open the casino (cost '+GATE_PRICE+')'];
  if(!S.slots[0].built)return clearedCount(0)<2?['🌿','Tap the marked room to clear the junk']:['🎰','Tap the marked room to build slot machines'];
  for(let i=0;i<SLOTS.length;i++){
    if(S.slots[i].built)continue;
    if(!slotOpen(i))continue;
    return clearedCount(i)<2?['🌿','Tap a junk room to clear it']:[Tp(i).icon,'Build: '+Tp(i).name];
  }
  if(S.g.staff===0)return ['👷','Tap 👥 Staff to hire a helper'];
  for(let i=0;i<SLOTS.length;i++)if(!S.slots[i].built){return ['⭐','Reach level '+Tp(i).star+' for new rooms'];}
  return ['⬆','Tap a room to upgrade it'];
}
const hv={};
function setTxt(id,v){if(hv[id]!==v){$(id).textContent=v;hv[id]=v;}}
function hud(){
  setTxt('money',fmt(S.money));setTxt('coins',S.chips);setTxt('gems',fmt(earnRate())+'/m');
  if(panel&&(hv.pt=(hv.pt||0)+1)%8===0)refreshPanel();
  {const n=missions().filter(m=>!S.claimed[m.id]&&m.v>=m.n).length,d=$('mDot');d.style.display=n?'block':'none';d.textContent=n;}
  {const all=worldReady(),e=$('nextw');
  const t=all?'🌍 World '+(S.world+1)+'<br>💵 '+fmt(worldCost()):'';
  if(hv.nw!==t){hv.nw=t;e.innerHTML=t;e.style.display=all?'block':'none';}}
  setTxt('lvnum',String(S.level));
  setTxt('xptxt',Math.floor(S.xp)+' / '+xpNeed(S.level));
  const w=Math.round(clamp(S.xp/xpNeed(S.level),0,1)*100)+'%';
  if(hv.xpw!==w){$('xpfill').style.width=w;hv.xpw=w;}
  setTxt('guestbox','👥 '+guests.length+' / '+maxGuests());
  const q=questInfo();if(hv.qi!==q[0]){$('qi').innerHTML=q[0];hv.qi=q[0];}setTxt('qt',q[1]);
  const n=Date.now();let b;
  if(n<S.boostUntil){const s=Math.ceil((S.boostUntil-n)/1000);b='⚡ '+(s<60?s+' s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0'));}
  else if(n<S.boostReadyAt)b='⚡ in '+Math.ceil((S.boostReadyAt-n)/1000)+' s';
  else b='⚡ x2';
  if(hv.boost!==b){const e=$('boost');e.textContent=b;e.className=(n<S.boostReadyAt)?'off':'';hv.boost=b;}
}
let lastT=0,lastWall=0;
function frame(t){
  const wall=Date.now();
  if(lastWall&&wall-lastWall>60000){welcome='';awayEarn((wall-lastWall)/1000);save();if(welcome)toast(welcome);}
  lastWall=wall;
  const dt=Math.min(0.05,lastT?(t-lastT)/1000:0.016);lastT=t;
  update(dt);clampCam();updateParts(dt);render();hud();
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save();});
window.addEventListener('pagehide',()=>{if(S)save();});

// zagon po korakih: vrstica napredka kaže, kaj je dejansko že končano
const splash=window.__splash;
const BOOT=[
  ['Opening your save...',()=>{load();resize();cam.z=clamp(W/470,0.75,1.4);for(let i=0;i<S.g.staff;i++)addStaff();centerCam();}],
  ['Building the casino...',()=>{WT=wt();gkey=groundKey();buildGround();}],
  ['Opening the doors...',()=>{if(helpSeen())$('qdot').style.display='none';else openHelp();clampCam();render();hud();}]
];
function boot(k){
  if(k<BOOT.length){
    splash.step(k/BOOT.length,BOOT[k][0]);
    setTimeout(()=>{try{BOOT[k][1]();}catch(e){splash.fail();throw e;}boot(k+1);},60);
    return;
  }
  splash.done(()=>{
    requestAnimationFrame(frame);showNews();
    if(welcome)toast(welcome);else if(!S.open&&helpSeen())toast('Tap the gate to open the casino!');
  });
}
window.__G={S:()=>S,update,render,handleTap,openPanel,getPads,getTasks,builtIdx,guests:()=>guests,staff:()=>staff,cars,rt,cap,incMin,cam,SLOTS,MAXLVL,fmt,P,questInfo};
boot(0);
})();
