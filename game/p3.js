function queuePosts(i){
  const sl=SLOTS[i],x=sl.side<0?7.35:12.65;
  const ys=[sl.y+0.3,sl.y+1.4,sl.y+2.5,sl.y+3.6];
  for(let k=0;k<ys.length-1;k++){
    const a=P(x,ys[k],.6),b=P(x,ys[k+1],.6);
    ctx.strokeStyle=_v?dk('#1f9ac0'):['#6f6a66','#2f5fa8','#b81f2a','#7a35b0','#1f9ac0'][_t];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+6,b[0],b[1]);ctx.stroke();
  }
  ys.forEach(y=>{
    const f=P(x,y,0);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(f[0],f[1],5,2.4,0,0,6.3);ctx.fill();
    line(f,P(x,y,.75),shade(trimNow(),.88),4.5);ctx.fillStyle=trimNow();const p=P(x,y,.8);ctx.beginPath();ctx.arc(p[0],p[1],4,0,6.3);ctx.fill();
  });
}
// sobe se osvežujejo izmenično, po ena na sliko
let roomSeen=0;
const roomPix=SLOTS.map(()=>({t:0,vis:0})),roomTop=SLOTS.map(()=>({}));let roomDue=[];
const hasWheel=i=>SLOTS[i].type==='coaster'||SLOTS[i].type==='drop'; // kolo se riše sproti, ostalo v sobi se skoraj ne premika
const roomBox=sl=>[(sl.x-sl.y-4)*32-56,(sl.x+sl.y)*16-125,(sl.x+4-sl.y)*32+56,(sl.x+sl.y+8)*16+40];
let roomLast=0;
function planRooms(now){
  const free=settled&&now-roomLast>=QROOM[Q];let n=0;roomDue=[];
  SLOTS.forEach((sl,i)=>{const c=roomPix[i];
    if(S.slots[i].built&&seen(...roomBox(sl))){c.vis=now;n++;if(free&&now-c.t>(rt[i].running?hasWheel(i)?200:60:400))roomDue.push(i);}
    else if(c.cv&&now-c.vis>4000){c.cv=null;roomTop[i].cv=null;}});
  roomDue=roomDue.sort((a,b)=>roomPix[a].t-roomPix[b].t).slice(0,1);roomSeen=n;if(roomDue.length)roomLast=now;
}
function drawRoom(i,now){
  const b=roomBox(SLOTS[i]),c=roomPix[i],v=S.slots[i].level*2+(rt[i].running?1:0); // ob začetku in koncu igre takoj, da gostje ne izginejo za hip
  if(!seen(b[0],b[1],b[2],b[3]))return;
  if(!CACHE){drawBuilding(i);return;}
  const part=(o,p)=>bake(o,b[0],b[1],b[2],b[3],()=>drawPart(i,p)),w=hasWheel(i),top=roomTop[i];
  if(!c.cv||c.ver!==v||roomDue.includes(i)){part(c,w?1:0);if(w)part(top,3);c.ver=v;c.t=now;}
  stamp(c);
  if(w){drawPart(i,2);if(!top.cv)part(top,3);stamp(top);}
}
function drawPart(i,p){PART=p;try{drawBuilding(i);}finally{PART=0;}}
function drawBuilding(i){
  const sl=SLOTS[i],r=rt[i];setLook(tier(i));
  if(_t>=3&&PART<2)line(P(sl.x+.02,sl.y+.05,1.02),P(sl.x+3.98,sl.y+.05,1.02),_t===4?led(sl.x*30):TRIM[3],3);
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
  if(PART&&PART<3)return;
  if(_t===4)sparkles(sl);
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
// 24 izgledov gostov, da je sličic malo in so vedno pripravljene
const LOOKS=Array.from({length:24},(_,k)=>({col:COATS[k%COATS.length],pants:PANTS[(k*5+(k>>3))%PANTS.length],skin:SKIN[(k*3+(k>>2))%SKIN.length],hair:HAIR[(k*7+(k>>2))%HAIR.length]}));
// o.back = obrnjen stran od kamere, o.sg = smer na zaslonu (1 desno, -1 levo), o.sit = sedi, o.reach = roke naprej
function person(x,y,o){
  const p=P(x,y,o.z||0),s=o.big?1.3:1,bob=o.bob||0,wk=o.walk!=null?Math.sin(o.walk):0,sg=o.sg||1,back=!!o.back;
  const px=p[0],py=p[1]+(o.sit?7*s:0),pants=o.pants||'#1f3560',hp=(o.sit?8.5:10.2)*s,up=py-hp-bob;
  ctx.lineJoin='round';
  if(!o.sit){
    ctx.fillStyle='rgba(15,40,10,.3)';ctx.beginPath();ctx.ellipse(px+2,py+1,6.5*s,3.2*s,0,0,6.3);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=.6;
    // noge in čevlji
    [[-1.9,1],[1.9,-1]].forEach(l=>{const st=l[1]*wk,lx=px+l[0]*s+st*1.6*sg,ly=py-bob+st*(back?-1:1)*.8;
      ctx.fillStyle='#2a2320';ctx.beginPath();ctx.ellipse(lx+sg*.9,ly,2.6*s,1.4*s,0,0,6.3);ctx.fill();
      ctx.fillStyle=l[1]>0?pants:shade(pants,.8);ctx.beginPath();ctx.moveTo(px+(l[0]-1.5)*s,up);ctx.lineTo(px+(l[0]+1.5)*s,up);ctx.lineTo(lx+1.4*s,ly-.4);ctx.lineTo(lx-1.4*s,ly-.4);ctx.closePath();ctx.fill();ctx.stroke();});
  }else if(!back){ // stegna naprej, goleni navzdol
    ctx.lineCap='round';
    [-1.9,1.9].forEach(o2=>{const kx=px+o2+sg*5,ky=py-5.4+Math.abs(sg)*1.4;ctx.strokeStyle=shade(pants,.8);ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(kx+sg*.6,ky+6.5);ctx.stroke();ctx.strokeStyle=pants;ctx.beginPath();ctx.moveTo(px+o2,py-7.6);ctx.lineTo(kx,ky);ctx.stroke();ctx.fillStyle='#2a2320';ctx.beginPath();ctx.ellipse(kx+sg*1.6,ky+8,2.5,1.3,0,0,6.3);ctx.fill();});
    ctx.lineCap='butt';
  }else{ctx.fillStyle=pants;ctx.beginPath();ctx.ellipse(px,py-7,5*s,2.6*s,0,0,6.3);ctx.fill();}
  // roke
  const ay=up-6*s,arms=()=>{
    ctx.lineCap='round';
    [-1,1].forEach(a=>{const sx=px+a*4.3*s,hx=o.reach?sx+sg*3.4*s-a*1.2:sx+a*1*s+wk*a*1.6*sg,hy=o.reach?ay+(back?3.2:4.6)*s:ay+6.4*s-Math.abs(wk)*.5;
      ctx.strokeStyle=shade(o.col,.8);ctx.lineWidth=2.6*s;ctx.beginPath();ctx.moveTo(sx,ay);ctx.lineTo(hx,hy);ctx.stroke();
      ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(hx+(o.reach?sg*.8:0),hy+.4,1.5*s,0,6.3);ctx.fill();});
    ctx.lineCap='butt';};
  if(back)arms();
  // trup
  const tg=ctx.createLinearGradient(px-4.5*s,0,px+4.5*s,0);tg.addColorStop(0,shade(o.col,sg>0?.82:1.1));tg.addColorStop(1,shade(o.col,sg>0?1.1:.82));
  // ramena širša od pasu
  ctx.fillStyle=tg;ctx.beginPath();ctx.moveTo(px-3.4*s,up+.6*s);ctx.lineTo(px-4.5*s,up-5.6*s);ctx.quadraticCurveTo(px-4.3*s,up-7.7*s,px-2*s,up-7.8*s);ctx.lineTo(px+2*s,up-7.8*s);ctx.quadraticCurveTo(px+4.3*s,up-7.7*s,px+4.5*s,up-5.6*s);ctx.lineTo(px+3.4*s,up+.6*s);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=.6;ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(px-3.4*s,up-.3*s,6.8*s,.9*s);
  if(!back&&!o.vest){ctx.fillStyle=o.skin;ctx.beginPath();ctx.moveTo(px+sg*.8-1.5*s,up-7.8*s);ctx.lineTo(px+sg*.8+1.5*s,up-7.8*s);ctx.lineTo(px+sg*.8,up-5.9*s);ctx.closePath();ctx.fill();}
  if(o.vest){ctx.fillStyle=o.vest;rr(px-3.7*s,up-7.2*s,7.4*s,7.6*s,1.6*s);ctx.fill();if(!back){ctx.fillStyle='#f4f4f6';ctx.beginPath();ctx.moveTo(px+sg-1.7,up-7.2*s);ctx.lineTo(px+sg+1.7,up-7.2*s);ctx.lineTo(px+sg,up-3.2*s);ctx.closePath();ctx.fill();ctx.fillStyle='#d8203a';ctx.fillRect(px+sg-1.7,up-7.4*s,3.4,1.5);}}
  if(o.btn&&!back){ctx.fillStyle='#ffd23f';ctx.fillRect(px+sg-.8*s,up-5.8*s,1.6*s,1.6*s);ctx.fillRect(px+sg-.8*s,up-2.9*s,1.6*s,1.6*s);}
  if(!back)arms();
  // glava
  const hy=up-11*s,hr=3.5*s;ctx.fillStyle=shade(o.skin,.8);ctx.fillRect(px-1.2*s,up-8.6*s,2.4*s,1.8*s);
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.ellipse(px,hy,hr*.94,hr*1.06,0,0,6.3);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.24)';ctx.lineWidth=.6;ctx.stroke();
  const hair=o.hat||o.hair||'#3a2a1a';ctx.fillStyle=hair;ctx.beginPath();
  if(back){ctx.arc(px+sg*.2,hy-.4*s,3.75*s,Math.PI*.86,Math.PI*2.14);ctx.quadraticCurveTo(px,hy+3.7*s,px-3.5*s,hy+1.1*s);}
  else{ctx.arc(px-sg*.5,hy-.6*s,3.75*s,Math.PI*1.0,Math.PI*2);ctx.quadraticCurveTo(px+sg*1.3,hy-2.1*s,px-sg*.5-3.75*s,hy-.6*s);}
  ctx.closePath();ctx.fill();
  if(!back){
    ctx.fillStyle='#1c1a1e';[-1.5,.8].forEach(e=>{ctx.beginPath();ctx.ellipse(px+(sg*1.1+e+.35)*s,hy+.55*s,.5*s,.7*s,0,0,6.3);ctx.fill();});
    if(o.hat){ctx.fillStyle=shade(o.hat,.7);ctx.fillRect(px+(sg>0?-.6:-4.6)*s,hy-1.3*s,5.2*s,1.2*s);}
  }
}
// kam gleda: med hojo proti naslednji točki, v vrsti proti njenemu začetku
function heading(o,rest){const w=o.path&&o.path[0];if(w&&Math.abs(w[0]-o.x)+Math.abs(w[1]-o.y)>.02)o.look=look(w[0]-o.x,w[1]-o.y);else if(rest)o.look=rest;return o.look||{back:false,sg:-1};}
const REST={back:true,sg:1};
function drawGuest(g){const w=(g.state==='walk'||g.state==='leave'||g.state==='wait'&&g.path.length>0)&&!g.hold;if(g.vip)vipGlow(g);drawFolk(g,g.x,g.y,w&&!g.halt,g.ph,heading(g,w?null:REST));}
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
  const p=t.o?[0,0]:P(t.x,t.y,0),tc=WT.tree[t.ci],sd=Math.abs(Math.round(t.x*13+t.y*31))+1;
  ctx.fillStyle='rgba(8,14,24,.24)';ctx.beginPath();ctx.ellipse(p[0]+7,p[1]+3,t.s*1.2,t.s*.48,0,0,6.3);ctx.fill();
  if(t.kind==='pine'){
    ctx.fillStyle='#5b3d24';ctx.fillRect(p[0]-1.8,p[1]-9,3.6,9);
    for(let k=0;k<5;k++){ // nazobčane veje, desna stran v senci
      const w=t.s*(1.2-k*.2),y0=p[1]-6-k*t.s*.44,h=t.s*.82,edge=d=>{for(let e=1;e<=4;e++)ctx.lineTo(p[0]+d*w*(1-e/4)+(e<4?d*w*.05:0),y0+(e%2?-1.6:1.6));};
      const l=shade(WT.pine,.92+k*.09),r=shade(WT.pine,.62+k*.07);
      ctx.fillStyle=l;ctx.beginPath();ctx.moveTo(p[0],y0-h);ctx.lineTo(p[0]-w,y0);edge(-1);ctx.closePath();ctx.fill();
      ctx.fillStyle=r;ctx.beginPath();ctx.moveTo(p[0],y0-h);ctx.lineTo(p[0]+w,y0);edge(1);ctx.closePath();ctx.fill();
      if(WT.snow){ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(p[0],y0-h);ctx.lineTo(p[0]-w*.62,y0-h*.38);ctx.lineTo(p[0]-w*.2,y0-h*.5);ctx.lineTo(p[0]+w*.3,y0-h*.55);ctx.closePath();ctx.fill();}
    }
  }else if(t.kind==='bush'){
    leafy(p[0]-5,p[1]-5,t.s*.62,tc,sd);leafy(p[0]+5,p[1]-5,t.s*.6,tc,sd+3);leafy(p[0],p[1]-8,t.s*.62,tc,sd+7);
  }else{
    ctx.fillStyle='#5f4127';ctx.beginPath();ctx.moveTo(p[0]-2.6,p[1]);ctx.lineTo(p[0]-1.5,p[1]-13);ctx.lineTo(p[0]+1.5,p[1]-13);ctx.lineTo(p[0]+2.6,p[1]);ctx.closePath();ctx.fill();
    leafy(p[0]+t.s*.42,p[1]-14.5,t.s*.72,tc,sd);leafy(p[0]-t.s*.5,p[1]-15.5,t.s*.7,tc,sd+4);leafy(p[0],p[1]-21,t.s*.88,tc,sd+9);
    if(WT.snow){ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(p[0]-2,p[1]-21-t.s*.6,t.s*.6,t.s*.26,-.15,0,6.3);ctx.fill();}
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
  const f=P(x,y,0);ctx.fillStyle='rgba(8,10,24,.24)';ctx.beginPath();ctx.ellipse(f[0]+5,f[1]+3,15,7,0,0,6.3);ctx.fill();
  box(x-.2,y-.2,.4,.4,0,.06,'#8a6a2c');box(x-.22,y-.22,.44,.44,.06,.46,'#54505e');box(x-.24,y-.24,.48,.48,.46,.52,'#cfa14a');
  poly([P(x-.19,y-.19,.525),P(x+.19,y-.19,.525),P(x+.19,y+.19,.525),P(x-.19,y+.19,.525)],'#3b2a1c');
  // dolgi listi v dveh vrstah
  const t=P(x,y,.52);ctx.lineCap='round';
  for(let r=0;r<2;r++)for(let k=0;k<9;k++){const a=-Math.PI+(k+.5)*Math.PI/9+(r?.12:0),l=r?17:23,ex=t[0]+Math.cos(a)*l*.8,ey=t[1]+Math.sin(a)*l*(r?.8:1)+Math.abs(Math.cos(a))*4,mx=t[0]+Math.cos(a)*l*.42,my=t[1]+Math.sin(a)*l*.8-4,w=r?3:2.6;
    ctx.fillStyle=shade(r?'#3c9148':'#2a6e38',.85+(k%3)*.14-(k>5?.12:0));ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.quadraticCurveTo(mx-w,my,ex,ey);ctx.quadraticCurveTo(mx+w,my+w,t[0],t[1]);ctx.fill();}
  ctx.lineCap='butt';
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
  const arc=(q,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,q,0,6.3);ctx.fill();};
  arc(R,'#3a0611');arc(R*.95,'#b3162e');
  ctx.fillStyle='#fdf6ea';for(let k=0;k<8;k++){const a=k*Math.PI/4;ctx.beginPath();ctx.arc(x,y,R*.95,a-.15,a+.15);ctx.arc(x,y,R*.72,a+.15,a-.15,true);ctx.closePath();ctx.fill();}
  arc(R*.7,'#e8bf55');const g=ctx.createRadialGradient(x-R*.2,y-R*.25,R*.05,x,y,R*.64);g.addColorStop(0,'#d42a45');g.addColorStop(1,'#86102a');arc(R*.62,g);
  // pik v sredini
  const s=R*.42;ctx.fillStyle='#ffe9ae';ctx.beginPath();ctx.moveTo(x,y-s);ctx.bezierCurveTo(x+s*.25,y-s*.45,x+s*.95,y-s*.15,x+s*.8,y+s*.35);ctx.bezierCurveTo(x+s*.65,y+s*.75,x+s*.2,y+s*.6,x+s*.1,y+s*.35);ctx.lineTo(x+s*.32,y+s*.95);ctx.lineTo(x-s*.32,y+s*.95);ctx.lineTo(x-s*.1,y+s*.35);ctx.bezierCurveTo(x-s*.2,y+s*.6,x-s*.65,y+s*.75,x-s*.8,y+s*.35);ctx.bezierCurveTo(x-s*.95,y-s*.15,x-s*.25,y-s*.45,x,y-s);ctx.closePath();ctx.fill();
}
function gateFloor(){ // del tal: gostje vedno hodijo po njem
  // marmorna obroba in rdeča preproga z zlatim robom
  poly([P(8.9,19.7),P(11.1,19.7),P(11.1,22),P(8.9,22)],'#e9dfd0');
  const a=P(9.2,21),b=P(10.8,21),g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);[[0,'#8d1222'],[.3,'#c4243a'],[.6,'#b01c30'],[1,'#84101f']].forEach(q=>g.addColorStop(q[0],q[1]));
  poly([P(9.2,19.9),P(10.8,19.9),P(10.8,22.5),P(9.2,22.5)],g);
  [[9.27,9.33],[9.38,9.4],[10.6,10.62],[10.67,10.73]].forEach(q=>poly([P(q[0],19.95),P(q[1],19.95),P(q[1],22.5),P(q[0],22.5)],'#e8bf55'));
  [8.24,11.14].forEach(x=>castShadow(x,21.29,.62,.62,2.2));
  for(let k=0;k<3;k++){box(8.9,22.0+k*.2,2.2,.2,0,.14-k*.04,'#e6ded2');poly([P(9.2,22+k*.2,.142-k*.04),P(10.8,22+k*.2,.142-k*.04),P(10.8,22.2+k*.2,.142-k*.04),P(9.2,22.2+k*.2,.142-k*.04)],'#a91b2e');}
}
function gatePost(x){ // steber iz temnega marmorja z zlatimi robovi in svetlobnim trakom
  const y=21.35,G='#d9a942';
  box(x-.1,y-.1,.7,.7,0,.12,'#4a4552');box(x-.06,y-.06,.62,.62,.12,.24,G);
  box(x,y,.5,.5,.24,2.05,'#3a2230');
  // žilice marmorja na obeh vidnih stranicah
  const W=(v,z)=>P(x+v,y+.5,z),E=(v,z)=>P(x+.5,y+.5-v,z);
  [W,E].forEach((f,s)=>{
    ctx.lineCap='round';[[.08,.5,.3,.82],[.3,.82,.2,1.2],[.14,1.3,.4,1.62],[.4,1.62,.32,1.92],[.42,.42,.36,.7]].forEach(q=>line(f(q[0],q[1]),f(q[2],q[3]),'rgba(255,220,230,'+(s?.1:.2)+')',.9));ctx.lineCap='butt';
    [[0,.055],[.445,.5]].forEach(q=>poly([f(q[0],.24),f(q[1],.24),f(q[1],2.05),f(q[0],2.05)],shade(G,s?.62:.95)));
    [.24,1.98].forEach(z=>poly([f(0,z),f(.5,z),f(.5,z+.07),f(0,z+.07)],shade(G,s?.66:1.02)));
    // topla svetloba reflektorja od spodaj
    const a=f(.25,.3),b=f(.25,1.4),g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);g.addColorStop(0,'rgba(255,205,120,'+(s?.28:.5)+')');g.addColorStop(1,'rgba(255,205,120,0)');
    poly([f(.06,.31),f(.44,.31),f(.44,1.5),f(.06,1.5)],g);
  });
  box(x-.05,y-.05,.6,.6,2.05,2.13,G);box(x-.1,y-.1,.7,.7,2.13,2.22,'#f0c763');
  onWall(x+.25,y+.5,1.3,()=>{ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(1,1.4,8,0,6.3);ctx.fill();ctx.fillStyle='#e8bf55';ctx.beginPath();ctx.arc(0,0,7.8,0,6.3);ctx.fill();chipLogo(0,0,6.6);});
}
function drawGate(){
  const G='#d9a942',T=Math.floor(clock*4);
  // nosilna prečka, napisna tabla in zlat venec
  box(8.1,21.4,3.8,.4,2.22,2.36,'#f0c763');
  box(8.12,21.43,3.76,.34,2.36,3.34,'#2a0f1a');
  box(8.0,21.36,4,.48,3.34,3.42,G);box(8.08,21.4,3.84,.4,3.42,3.48,'#f6d884');
  onWall(10,21.78,2.85,()=>{
    const g=ctx.createRadialGradient(0,2,4,0,0,66);g.addColorStop(0,'#c4203f');g.addColorStop(.55,'#8c1230');g.addColorStop(1,'#4a0718');
    ctx.fillStyle=g;rr(-58,-14.6,116,29.2,3.5);ctx.fill();
    // lesk stekla
    ctx.save();rr(-58,-14.6,116,29.2,3.5);ctx.clip();ctx.fillStyle='rgba(255,255,255,.07)';ctx.beginPath();ctx.moveTo(-58,-15);ctx.lineTo(20,-15);ctx.lineTo(-10,15);ctx.lineTo(-58,15);ctx.closePath();ctx.fill();ctx.restore();
    const fg=ctx.createLinearGradient(0,-15,0,15);fg.addColorStop(0,'#fff0b8');fg.addColorStop(.5,'#d9a23a');fg.addColorStop(1,'#8f5e14');
    rr(-58,-14.6,116,29.2,3.5);ctx.strokeStyle=fg;ctx.lineWidth=2.4;ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    // kovinske črke z globino in sijem
    [['LUCKY',-5.4,15.4,['#fffbe0','#ffd55a','#c98516'],66],['CASINO',7.6,10.6,['#ffffff','#f3e6e6','#c9b3b3'],60]].forEach(t=>{
      ctx.font='900 '+t[2]+'px Georgia,"Times New Roman",serif';
      ctx.shadowColor='rgba(255,190,80,.9)';ctx.shadowBlur=7*SC;ctx.fillStyle='#5a2408';ctx.fillText(t[0],.9,t[1]+1.5,t[4]);ctx.shadowBlur=0;ctx.shadowColor='transparent';
      ctx.lineWidth=1.7;ctx.strokeStyle='#3a0a10';ctx.strokeText(t[0],0,t[1],t[4]);
      const q=ctx.createLinearGradient(0,t[1]-t[2]*.42,0,t[1]+t[2]*.4);t[3].forEach((c,k)=>q.addColorStop(k/2,c));ctx.fillStyle=q;ctx.fillText(t[0],0,t[1],t[4]);});
    [-44,44].forEach(x=>{ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.arc(x+.8,1.4,10.6,0,6.3);ctx.fill();ctx.fillStyle='#f0c763';ctx.beginPath();ctx.arc(x,0,10.4,0,6.3);ctx.fill();chipLogo(x,0,8.9);});
    for(let k=0;k<26;k++){const top=k<13,x=-54+(k%13)*9,on=(k+T)&1;if(on){ctx.fillStyle='rgba(255,225,130,.35)';ctx.beginPath();ctx.arc(x,top?-14.6:14.6,3,0,6.3);ctx.fill();}ctx.fillStyle=on?'#fffbe0':'#c98a2a';ctx.beginPath();ctx.arc(x,top?-14.6:14.6,1.35,0,6.3);ctx.fill();}
  });
  // nad sredino isti logotip kot na ikoni aplikacije
  onWall(10,21.8,4.42,()=>{ctx.shadowColor='rgba(255,200,90,.95)';ctx.shadowBlur=9*SC;ctx.fillStyle='#f0c763';ctx.beginPath();ctx.arc(0,7,10,0,6.3);ctx.fill();ctx.shadowBlur=0;ctx.shadowColor='transparent';appLogo(0,0,18.5);});
}

const lblPix=new Map();
function label(txt,x,y,size,col){
  if(!CACHE||ctx!==mainCtx){labelArt(txt,x,y,size,col);return;}
  if(!seen(x-90,y-size,x+90,y+size))return;
  const c=lruGet(lblPix,txt+'|'+size+'|'+col,60);
  if(stale(c,1)){ctx.font='bold '+size+'px system-ui,sans-serif';const w=ctx.measureText(txt).width/2+5;bake(c,-w,-size*.8-3,w,size*.8+3,()=>labelArt(txt,0,0,size,col));c.ver=1;}
  stamp(c,x,y);
}
function labelArt(txt,x,y,size,col){
  ctx.font='bold '+size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=5;ctx.strokeStyle='rgba(20,30,50,.85)';ctx.lineJoin='round';ctx.strokeText(txt,x,y);
  ctx.fillStyle=col||'#fff';ctx.fillText(txt,x,y);
}
const SIGN={carousel:'SLOTS',food:'BAR',ferris:'POKER',shop:'PINBALL',drop:'ROULETTE',rest:'VIP LOUNGE',coaster:'JACKPOT',bumper:'BLACKJACK'};
const airPix={},signPix=SLOTS.map(()=>({})),lotPix={},lot2Pix={},gar2Pix={},gar1Pix={};
function upArrow(ax,ay){const yy=ay+Math.sin(clock*6)*2;ctx.fillStyle='#5ae04a';ctx.strokeStyle='#145a10';ctx.lineWidth=2;ctx.beginPath();[[0,-10],[10,2],[4,2],[4,9],[-4,9],[-4,2],[-10,2]].forEach((v,k)=>k?ctx.lineTo(ax+v[0],yy+v[1]):ctx.moveTo(ax+v[0],yy+v[1]));ctx.closePath();ctx.fill();ctx.stroke();}
function drawOverlays(){
  SLOTS.forEach((sl,i)=>{
    if(!S.slots[i].built)return;
    // napis sobe s stopnjo nad zadnjo steno, da ne prekriva naprav
    const n=SIGN[sl.type],mx=S.slots[i].level>=maxLvl(),lt=mx?'MAX':'Lv '+S.slots[i].level,up=!mx&&S.money>=upCost(sl.type,S.slots[i].level);
    const sp=P(sl.type==='coaster'?sl.cx-.3:sl.x+1,sl.y-.1,sl.type==='coaster'?2.2:1.35),sc=signPix[i];
    cached(sc,lt+tier(i),sp[0]-90,sp[1]-15,sp[0]+90,sp[1]+15,()=>{
    ctx.font='bold 12px system-ui,sans-serif';const w1=ctx.measureText(n).width+16,w2=ctx.measureText(lt).width+14,w=w1+w2,p=sp,x0=p[0]-w/2,y0=p[1]-11;sc.w=w;
    ctx.fillStyle='rgba(15,15,30,.9)';rr(x0,y0,w,22,7);ctx.fill();
    ctx.save();rr(x0,y0,w,22,7);ctx.clip();ctx.fillStyle=tier(i)?TRIM[tier(i)]:'#33406a';ctx.fillRect(x0+w1,y0,w2,22);ctx.restore();
    ctx.strokeStyle=NEONC[sl.type];ctx.lineWidth=2;rr(x0,y0,w,22,7);ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(n,x0+w1/2,p[1]+.5);ctx.fillStyle=tier(i)?'#2a2010':'#ffe14d';ctx.fillText(lt,x0+w1+w2/2,p[1]+.5);
    });
    if(up&&sc.w){const bo=Math.sin(clock*6)*2,ax=sp[0]+sc.w/2+13,yy=sp[1]+bo;ctx.fillStyle='#5ae04a';ctx.strokeStyle='#145a10';ctx.lineWidth=2;ctx.beginPath();[[0,-10],[10,2],[4,2],[4,9],[-4,9],[-4,2],[-10,2]].forEach((v,k)=>k?ctx.lineTo(ax+v[0],yy+v[1]):ctx.moveTo(ax+v[0],yy+v[1]));ctx.closePath();ctx.fill();ctx.stroke();}
  });
  {
    const lp=P(22.2,13.5,.2);
    cached(lotPix,S.park,lp[0]-47,lp[1]-15,lp[0]+47,lp[1]+15,()=>{
    ctx.fillStyle='rgba(20,30,50,.78)';rr(lp[0]-44,lp[1]-12,88,24,12);ctx.fill();ctx.strokeStyle='#5ad6e8';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#8fe8f4';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('P1  Lv '+S.park,lp[0],lp[1]+1);
    });
    if(hasGar()&&S.park<PARKMAX&&S.money>=parkCost(S.park)){const bo=Math.sin(clock*6)*2;ctx.fillStyle='#5ae04a';ctx.strokeStyle='#145a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lp[0]+50,lp[1]-8+bo);ctx.lineTo(lp[0]+60,lp[1]+4+bo);ctx.lineTo(lp[0]+54,lp[1]+4+bo);ctx.lineTo(lp[0]+54,lp[1]+10+bo);ctx.lineTo(lp[0]+46,lp[1]+10+bo);ctx.lineTo(lp[0]+46,lp[1]+4+bo);ctx.lineTo(lp[0]+40,lp[1]+4+bo);ctx.closePath();ctx.fill();ctx.stroke();}
    if(S.open&&!hasGar()){const g=P(22,10,.1),t='P1 GARAGE  💵 '+fmt(parkCost(1));
      cached(gar1Pix,t,g[0]-91,g[1]-17,g[0]+91,g[1]+17,()=>{ctx.fillStyle='rgba(20,30,50,.85)';rr(g[0]-88,g[1]-13,176,26,13);ctx.fill();ctx.strokeStyle='#ffc400';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,g[0],g[1]+1);});
      if(S.money>=parkCost(1))upArrow(g[0]+102,g[1]);}
    if(S.open){const a=S.air?P(-.65,10.7,2.75):P(AIR.x,7,.1),t=S.air?'✈️ Lv '+S.air:'VIP AIRSTRIP  💵 '+fmt(airCost(0)),h=S.air?38:92;
      cached(airPix,t,a[0]-h-3,a[1]-17,a[0]+h+3,a[1]+17,()=>{ctx.fillStyle='rgba(20,30,50,.85)';rr(a[0]-h,a[1]-13,h*2,26,13);ctx.fill();ctx.strokeStyle='#ffc400';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,a[0],a[1]+1);});
      if(S.air<airMax()&&S.money>=airCost(S.air))upArrow(a[0]+h+14,a[1]);}
    if(S.open&&coll.b>.99){const a=S.bus?P(DEP.cx,DEP.y1+.9,0):P(DEP.cx,15,.1),t=S.bus?'🚌 Lv '+S.bus:'BUS STATION  💵 '+fmt(busCost(0)),h=S.bus?38:92;
      cached(busLab,t,a[0]-h-3,a[1]-17,a[0]+h+3,a[1]+17,()=>{ctx.fillStyle='rgba(20,30,50,.85)';rr(a[0]-h,a[1]-13,h*2,26,13);ctx.fill();ctx.strokeStyle='#ffc400';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,a[0],a[1]+1);});
      if(S.bus<BUSMAX&&S.money>=busCost(S.bus))upArrow(a[0]+h+14,a[1]);}
    if(S.open&&coll.a>.99){const a=P(26.3,CG.y1+.55,0),t='🏎️  '+legCount()+' / '+LEG.length;
      cached(collPix,t,a[0]-50,a[1]-17,a[0]+50,a[1]+17,()=>{ctx.fillStyle='rgba(20,30,50,.85)';rr(a[0]-46,a[1]-13,92,26,13);ctx.fill();ctx.strokeStyle='#e0b040';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,a[0],a[1]+1);});}
    // napis drugega parkirišča
    const b2=P(10.2,S.park2?LOT2.y1+.35:32.2,.2),t2=S.park2?'P2  Lv '+S.park2:'BUILD PARKING  💵 '+fmt(park2Cost(0)),h2=S.park2?44:98;
    cached(lot2Pix,t2,b2[0]-h2-3,b2[1]-17,b2[0]+h2+3,b2[1]+17,()=>{
    ctx.fillStyle='rgba(20,30,50,.85)';rr(b2[0]-h2,b2[1]-13,h2*2,26,13);ctx.fill();ctx.strokeStyle=S.park2?'#5ad6e8':'#ffc400';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=S.park2?'#8fe8f4':'#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t2,b2[0],b2[1]+1);
    });
    if(S.park2<p2Max()&&S.money>=park2Cost(S.park2))upArrow(b2[0]+h2+14,b2[1]);
    if(S.park2){ // napis druge garaže, dokler ni zgrajena; stopnja je v oknu parkirišča
      const g2=S.gar2?P(.2,32.2,2.15):P(.2,32.2,.1),t3='P2 GARAGE  💵 '+fmt(gar2Cost(0)),h3=S.gar2?-14:88;
      if(!S.gar2)cached(gar2Pix,t3,g2[0]-h3-3,g2[1]-17,g2[0]+h3+3,g2[1]+17,()=>{
      ctx.fillStyle='rgba(20,30,50,.85)';rr(g2[0]-h3,g2[1]-13,h3*2,26,13);ctx.fill();ctx.strokeStyle='#ffc400';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#ffe28a';ctx.font='bold 14px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t3,g2[0],g2[1]+1);
      });
      if(S.gar2<g2Max()&&S.money>=gar2Cost(S.gar2))upArrow(g2[0]+h3+14,g2[1]);
    }
  }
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
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();
  for(let k=0;k<60;k++){
    const x=((k*97.3+clock*(12+k%5*4)+Math.sin(clock+k)*14)%(W+20)+W+20)%(W+20)-10,y=((k*61.7+clock*(40+k%7*10))%(H+20));
    const q=1.4+k%3*.6;ctx.moveTo(x+q,y);ctx.arc(x,y,q,0,6.3);
  }
  ctx.fill();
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
    glow(sl.cx,sl.cy,150,col,[.17,.2,.26,.27,.27][Math.min(4,tier(i))],0);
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
const collPix={},busLab={},pix=[];const pixOf=k=>pix[k]||(pix[k]={});
const LOT2TREES=[[-2.6,31,'round'],[18.6,31.2,'pine'],[1.2,35.4,'pine'],[18.6,34.8,'round']].map(t=>({x:t[0],y:t[1],s:11,ci:0,kind:t[2]}));
const LAMPS=[[18.2,11.6],[18.2,17],[26.2,13],[25.6,19],[1.2,22.93],[17.5,22.93],[-15,22.93],[-31,22.93],[38.2,22.93],[50,22.93],[-13,28.75],[-26,28.75],[31,28.75],[47,28.75]],BENCHES=[[5,22.16],[13.4,22.16]],
  STREET_TREES=[-26,-19,-12.5,-7,-1.5,3.6,15.2,19.4,39.4,46,52].map(x=>({x:x,y:22.22,s:11,ci:0,kind:'round'}));
function render(){
  const now=performance.now();
  WT=wt();view(now);
  const gk=groundKey(),w=S.world;
  if(gk!==gkey||!gcv){gkey=gk;buildGround();}
  drawBack();airLights();if(air)jetShadow(air.k,air);
  if(Q<2)drawPondShimmer();
  const pads=getPads(),tasks=getTasks();
  drawTaskGround(tasks);
  drawPads(pads);
  planRooms(now);
  const items=[],add=(k,f)=>items.push({k:k,f:f});
  SLOTS.forEach((sl,i)=>{
    if(S.slots[i].built)add(sl.cx+sl.cy,()=>drawRoom(i,now));
    else if(!slotOpen(i)){const b=roomBox(sl);add(sl.cx+sl.cy,()=>cached(roomPix[i],'locked',b[0],b[1],b[2],b[3],()=>drawLockedSlot(i)));}
  });
  tasks.forEach(t=>add(t.x+t.y,()=>drawTaskItem(t)));
  guests.forEach(g=>{if(g.state!=='ride'&&g.state!=='drive')add(gKey(g),()=>drawGuest(g));});
  busItems(add);
  if(leg)add(leg.x+leg.y+.1,drawLeg);
  if(ev)evItems(add);
  if(S.air){const c=pixOf(990);add(10.5,()=>fixed(c,1,LOUNGE.x0,LOUNGE.y1,-60,-90,170,40,drawLounge));add(-1.8,()=>windsock(-8.1,6.3));}
  if(air){const j=air,q=JET[j.k];add(j.x+j.y,()=>jetSprite(j));
    add(j.x+j.y+q.span/2,drawStairs);if(j.vip&&!j.vip.gone)add(Math.max(j.x+j.y+q.span/2,j.vip.x+j.vip.y)+.1,drawAirVip);}
  cars.forEach(c=>{if(c.bus)add(busKey(c),()=>drawBusC(c));else if(!c.hide&&!c.o)add(c.x+c.y+.1,()=>drawCarC(c));});
  // nepremična okolica
  let n=0;const put=(k,ver,x,y,l,t,r,b,f)=>{const c=pixOf(n++);add(k,()=>fixed(c,ver,x,y,l,t,r,b,f));};
  TREES.concat(STREET_TREES).forEach(t=>{if(t.x>=2||t.y>22)put(t.x+t.y,w,t.x,t.y,-24,-58,26,12,()=>drawTree(t));});
  PROPS.forEach(o=>o.k==='statue'?put(o.x+o.y,1,o.x,o.y,-48,-115,52,28,()=>drawProp(o)):put(o.x+o.y,1,o.x,o.y,-30,-54,34,20,()=>drawProp(o)));
  {const c=pixOf(n++);if(hasGar())add(29,()=>fixed(c,1,GAR.x1,GAR.y1,-190,-185,130,50,drawGarage));}
// levi steber je za gosti, ki gredo skozi vhod, desni steber in napis pa pred njimi
  put(30.1,1,8.3,21.4,-34,-100,40,34,()=>gatePost(8.3));put(33,1,11.2,21.4,-34,-100,40,34,()=>gatePost(11.2));
  const g2=Math.floor(clock*4)&1;[0,1].forEach(k=>{const c=pixOf(n++);if(k===g2)add(33.05,()=>fixed(c,1,10,21.4,-100,-200,90,50,drawGate));});
  SLOTS.forEach(s=>{const x=s.side<0?6.82:12.72;put(s.side<0?s.y+6.8:s.y+12.8,1,x,s.y,-16,-66,22,16,()=>{box(x,s.y-.2,.3,.3,.05,1.5,'#8b8e95');box(x-.04,s.y-.24,.38,.38,1.5,1.62,'#a9acb4');});});
  const t2=Math.floor(clock*3)&1;[7.5,12.5].forEach(x=>[0,1].forEach(k=>{const c=pixOf(n++);if(k===t2)add(x+21.2,()=>fixed(c,w,x,21.2,-30,-80,36,20,()=>topiary(x,21.2)));}));
  BENCHES.forEach(b=>put(b[0]+b[1]+.4,1,b[0],b[1],-24,-32,60,40,()=>bench(b[0],b[1])));
  put(32.7,1,18.3,14.4,-16,-76,18,8,()=>parkSign(18.3,14.4));
  LAMPS.forEach(l=>put(l[0]+l[1]+.5,1,l[0],l[1],-6,-62,24,8,()=>lampPost(l[0],l[1])));
  // drugo parkirišče in semafor
  LOT2TREES.forEach(t=>put(t.x+t.y,w,t.x,t.y,-24,-58,26,12,()=>drawTree(t)));
  [[5.4,28.75],[14.9,28.75],[10.2,35.75]].forEach(l=>{const c=pixOf(n++);if(S.park2)add(l[0]+l[1]+.5,()=>fixed(c,1,l[0],l[1],-6,-62,24,8,()=>lampPost(l[0],l[1])));});
  {const c=pixOf(n++);if(S.park2)add(31.6,()=>fixed(c,1,2.7,28.8,-16,-76,18,8,()=>parkSign(2.7,28.8)));}
  {const c=pixOf(n++);if(S.gar2)add(31,()=>fixed(c,1,GAR2.x1,GAR2.y1,-150,-190,150,60,drawGarage2));}
  if(S.park2)[[8.8,22.93],[11.2,28.3]].forEach(l=>add(l[0]+l[1],()=>crossLight(l[0],l[1])));
  add(61,drawColl);
  put(9.9,ev&&ev.open?2:1,8,.45,-40,-60,44,44,()=>drawSafe(!!(ev&&ev.open)));
  items.sort((a,b)=>a.k-b.k);
  items.forEach(it=>it.f());
  drawWild(WILD.front);
  if(Q<2)drawBeams();
  drawOverlays();
  {const g=vipGuest();if(g&&vipSeen(g))vipCrown(g);if(air&&air.vip&&!air.vip.gone)vipCrown(air.vip);}
  if(ev)evTop();else drawGuide(pads,tasks);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  drawSnow();if(ev)drawDark();
  drawParts();
}

// ---------- vnos ----------
let tap=null,panel=null,pkey='';
const drag={active:false,id:-1,x:0,y:0};
function endDrag(){drag.active=false;drag.id=-1;tap=null;}
function screenToWorld(px,py,z){const X=(px-cam.x)/cam.z,Y=(py-cam.y)/cam.z+z*32;return [(Y/16+X/32)/2,(Y/16-X/32)/2];}
function handleTap(px,py){
  if(panel)return;
  if(coll.on){collTap(px,py);return;}
  if(tut||evTap(px,py))return;
  if(legTap(px,py)||vipTap(px,py)||airTap(px,py))return;
  for(const z of [0,1,2]){
    const w=screenToWorld(px,py,z);
    for(const pd of getPads()){if(pd.kind==='gate'&&w[0]>=pd.x-1&&w[0]<=pd.x+pd.w+1&&w[1]>=pd.y-1&&w[1]<=pd.y+pd.d+1){if(!completePad(pd))toast('Need 💵 '+fmt(pd.price-pd.paid));save();return;}}
    for(let i=0;i<SLOTS.length;i++){const sl=SLOTS[i];
      if(w[0]>=sl.x&&w[0]<=sl.x+4&&w[1]>=sl.y&&w[1]<=sl.y+4){tapSlot(i);return;}}
    if(S.open&&inColl(w[0],w[1])){openColl();return;}
    if(S.open&&inDep(w[0],w[1])){S.bus?openColl(true):openPanel({t:'bus'});return;}
    if((w[0]>=LOT.x0&&w[0]<=LOT.x1&&w[1]>=GAR.y0&&w[1]<=LOT.y1)||(S.open&&(inLot2(w[0],w[1])||(S.park2&&w[0]>-2.6&&w[0]<3&&w[1]>28.9&&w[1]<34.4)))){openPanel({t:'park',lot:w[1]>LOT.y1?2:1});return;}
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
function openPanel(p){panel=p;endDrag();pkey='';refreshPanel();const e=$('panel');e.classList.add('on');e.scrollTop=0;
  const c=e.querySelector('.loc.cur');if(c&&S.world>1)c.scrollIntoView({block:'center'});}
function closePanel(){panel=null;$('panel').classList.remove('on');}
function btn(cost,on,act,label){return '<button class="btn'+(on?'':' off')+'" data-a="'+act+'">'+(label||'UPGRADE')+'<small>💵 '+fmt(cost)+'</small></button>';}
function missions(){
  const L=[];
  [25,100,300,1000,3000].forEach((n,k)=>L.push({id:'serv'+n,t:'Busy Floor',d:'Serve '+n+' customers.',n:n,v:S.serv,r:5+k*5}));
  // po zadnji nalogi se nadaljuje vsakih 2000 gostov, da žetonov nikoli ne zmanjka
  for(let n=5000;;n+=2000){const id='serv'+n;if(S.claimed[id])continue;if(S.claimed.serv3000)L.push({id:id,t:'Busy Floor',d:'Serve '+n+' customers.',n:n,v:S.serv,r:15});break;}
  for(let k=2;k<=PARKMAX;k++)L.push({id:'park'+k,t:'Parking Plus',d:k===2?'Build the garage at the parking lot.':'Expand parking to level '+k+'.',n:k,v:S.park,r:3+k*2});
  [1,3,6,9].forEach((k,q)=>k<=p2Max()&&L.push({id:'lot2'+k,t:'Across the Street',d:k===1?'Build the second parking lot.':'Upgrade the second parking lot to level '+k+'.',n:k,v:S.park2,r:10+q*8}));
  [1,3,5].forEach((k,q)=>k<=g2Max()&&L.push({id:'gar2'+k,t:'Second Garage',d:k===1?'Build the garage at the second parking lot.':'Upgrade the second garage to level '+k+'.',n:k,v:S.gar2,r:15+q*10}));
  [1,3,6,8].forEach((k,q)=>L.push({id:'bus'+k,t:'Bus Station',d:k===1?'Build the bus station.':'Own '+k+' casino buses.',n:k,v:S.bus,r:12+q*8}));
  [1,3,6,9].forEach((k,q)=>k<=airMax()&&L.push({id:'air'+k,t:'VIP Airstrip',d:k===1?'Build the VIP airstrip.':'Upgrade the VIP airstrip to level '+k+'.',n:k,v:S.air,r:12+q*8}));
  Object.keys(TYPES).forEach(ty=>{const i=SLOTS.findIndex(s=>s.type===ty);if(i<0)return;[4,8,12,20,30,40,50].filter(n=>n<=maxLvl()).forEach((n,k)=>L.push({id:'up'+ty+n,t:TYPES[ty].name+' Boost',d:'Upgrade '+TYPES[ty].name+' to level '+n+'.',n:n,v:S.slots[i].built?S.slots[i].level:0,r:5+k*7}));});
  return L;
}
// osnovni zaslužek brez pospeška
const cashPack=min=>Math.max(500,Math.floor(incMin()/(boostOn()?2:1)*0.3*min));
const SHOP=[
  {ic:'⚡',n:'Double income',d:()=>'x2 room income for 10 minutes.',c:10,f:()=>{S.boostUntil=Math.max(Date.now(),S.boostUntil)+600000;toast('⚡ Double income for 10 minutes!');}},
  {ic:'💵',n:'Cash pack',d:()=>'Get 💵 '+fmt(cashPack(15))+' now.',c:10,f:()=>{const v=cashPack(15);S.money+=v;toast('💵 +'+fmt(v));}},
  {ic:'💰',n:'Big cash pack',d:()=>'Get 💵 '+fmt(cashPack(60))+' now.',c:30,f:()=>{const v=cashPack(60);S.money+=v;toast('💵 +'+fmt(v));}}
];
// ----- dnevno darilo in kolo sreče -----
const DAILY=[['💵',10],['🪙',3],['💵',20],['🪙',5],['💵',30],['🪙',8],['🎁',15]];
const SPIN=[['💵',5],['🪙',3],['⚡',5],['💵',10],['🪙',5],['💵',30],['⚡',10],['🪙',10]],SPINC=['#c4243a','#f2b92e','#2f7fd0','#2f9e4a','#8a3fc0','#e2702a','#1f9aa8','#d8408a'];
let spinning=0,spinRot=0;
const giftReady=()=>S.open&&dayNo()>S.gift.day,spinReady=()=>S.open&&!spinning&&Date.now()>=S.spin.at;
// darila v nizu: izpuščen dan začne znova
const giftStep=()=>(dayNo()<=S.gift.day?Math.max(0,S.gift.n-1):dayNo()===S.gift.day+1?S.gift.n:0)%7;
const prizeTxt=q=>q[0]==='💵'?'💵 '+fmt(cashPack(q[1])):q[0]==='🪙'?'🪙 '+q[1]:q[0]==='⚡'?'⚡ x2 for '+q[1]+' min':'🪙 '+q[1]+' + ⚡ x2 for 10 min';
function givePrize(q){
  const t=prizeTxt(q);
  if(q[0]==='💵')S.money+=cashPack(q[1]);
  if(q[0]==='🪙'||q[0]==='🎁')S.chips+=q[1];
  if(q[0]==='⚡'||q[0]==='🎁')S.boostUntil=Math.max(Date.now(),S.boostUntil)+(q[0]==='⚡'?q[1]:10)*60000;
  sfx('level');save();return t;
}
// novoletno darilo razvijalcev: enkrat na igro, samo 1. 1. 2027 po uri telefona
const NYDAY='2027-1-1',nyReady=()=>{const d=new Date();return S.open&&!S.ny&&d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()===NYDAY;};
const NYMSG='Happy New Year! Thank you for playing our game and helping us make it better. Here is a small gift from us. We wish you a lucky 2027!';
const nyList=()=>'<div class="ny"><div><i>🪙</i><b>27</b><small>chips</small></div><div><i>💵</i><b>'+fmt(cashPack(27))+'</b><small>cash</small></div><div><i>⚡</i><b>27 min</b><small>x2 income</small></div></div>';
function takeNY(){
  if(!nyReady()){toast('This gift was only here on 1 January 2027.');return;}
  S.ny=1;S.chips+=27;S.money+=cashPack(27);S.boostUntil=Math.max(Date.now(),S.boostUntil)+27*60000;sfx('level');save();
  [[6,8],[10,11],[14,14]].forEach(q=>fxBurst(q[0],q[1],44));toast('🎆 Happy New Year 2027! 🪙 27, cash and x2 income are yours.');
}
let nyShown=false;
function tellNY(){
  if(nyShown||!booted||!nyReady()||document.hidden||panel||leg||busy()||!helpSeen())return;nyShown=true;
  confirmBox('🎆 Happy New Year 2027!','','COLLECT',takeNY);const e=$('confirm');e.querySelector('.no').textContent='Later';
  const z=e.querySelector('.scr');z.innerHTML='<div class="devm"><b>Message from the developers</b><p>'+NYMSG+'</p><i>'+BYDEVS(DEVS)+'</i></div>'+nyList()+'<p>Collect it today. The gift is gone after midnight.</p>';__more(z);
}
setInterval(()=>{if(S)tellNY();},1000);
// kode z darili: game/codes.json vsebuje le zgoščene vrednosti, zato kode v javnem repozitoriju ni mogoče prebrati
const CODEKEY='parkTycoon_codes',codeClean=t=>String(t).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,24);
const codesUsed=()=>{try{const a=JSON.parse(localStorage.getItem(CODEKEY));return Array.isArray(a)?a:[];}catch(e){return [];}};
async function codeHash(c){
  const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(c),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('lucky-casino-tycoon'),iterations:150000},k,128);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
// vrne besedilo nagrade ali vrže sporočilo za igralca
async function redeem(txt){
  const c=codeClean(txt);if(c.length<4)throw 'Type the whole code.';
  let q,h;try{q=await newest('codes.json');h=await codeHash(c);}catch(e){throw 'No connection. Check your internet and try again.';}
  const o=(Array.isArray(q.codes)?q.codes:[]).find(x=>x&&x.h===h);
  if(!o)throw 'This code does not exist. Check the spelling.';
  const used=codesUsed();if(used.includes(h))throw 'You have already used this code.';
  if(!(Date.parse(o.until)>Date.now()))throw 'This code is no longer valid.';
  try{localStorage.setItem(CODEKEY,JSON.stringify(used.concat(h)));}catch(e){throw 'Your phone could not save the code. Free up some space and try again.';}
  const n=(x,m)=>clamp(Math.floor(+x)||0,0,m),ch=n(o.chips,500),mi=n(o.cash,480),bo=n(o.boost,240),t=[];
  if(ch){S.chips+=ch;t.push('🪙 '+ch);}
  if(mi){const m=cashPack(mi);S.money+=m;t.push('💵 '+fmt(m));}
  if(bo){S.boostUntil=Math.max(Date.now(),S.boostUntil)+bo*60000;t.push('⚡ x2 for '+bo+' min');}
  sfx('level');save();return t.join('  ');
}
// aplikacija zunanje povezave odpre v Discordu ali brskalniku
const DISCORD='https://discord.gg/5yZxucyGS',openUrl=u=>{save();if(/; wv\)/.test(navigator.userAgent))location.href=u;else window.open(u,'_blank','noopener');};
const DCPIC='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#fff" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>'; // znak Discord
const HOWTO='<div class="how"><b>How to get codes</b><ol><li>Join our Discord server.</li><li>Look for new codes from the developers there.</li><li>Type the code here and collect your gift.</li></ol></div>';
function codeBox(){
  closePanel();confirmBox('🎟️ Redeem a code','','REDEEM',()=>{});
  const e=$('confirm'),y=e.querySelector('.yes'),z=e.querySelector('.scr');e.querySelector('.no').textContent='Close';
  z.innerHTML='<p>Each code works once.</p><input id="codeIn" type="text" maxlength="30" placeholder="YOUR CODE" aria-label="Code" autocomplete="off" autocapitalize="characters" spellcheck="false"><p id="codeMsg" role="status"></p><p class="hs">No code yet? You get them on our Discord server:</p><button type="button" id="codeDc" class="dc">'+DCPIC+'JOIN OUR DISCORD</button>';
  const i=$('codeIn'),m=$('codeMsg');let wait=false;$('codeDc').onclick=()=>openUrl(DISCORD);
  y.onclick=()=>{
    if(wait)return;wait=true;y.textContent='...';m.className='';m.textContent='';
    redeem(i.value).then(t=>{i.value='';i.blur();m.className='good';m.textContent='You got '+t;fxBurst(10,11,50);},x=>{m.className='bad';m.textContent=typeof x==='string'?x:'Something went wrong. Try again.';}).then(()=>{wait=false;y.textContent='REDEEM';});
  };
  i.onkeydown=k=>{if(k.key==='Enter')y.onclick();};
}
function takeGift(){
  if(!giftReady())return;const k=giftStep();
  S.gift={day:dayNo(),n:k+1};toast('🎁 Day '+(k+1)+': '+givePrize(DAILY[k])+'. Come back tomorrow for day '+((k+1)%7+1)+'!');
}
function endSpin(){const w=S.spin.win;clearTimeout(spinning);spinning=0;if(w<0)return;S.spin.win=-1;const t=givePrize(SPIN[w]);toast('🎉 You won '+t+'!');pkey='';refreshPanel();}
function startSpin(){
  if(!spinReady())return;
  // nagrada je izbrana in shranjena takoj, zato je ne izgubiš, če igro med vrtenjem zapreš
  const w=Math.floor(Math.random()*8);S.spin={at:Date.now()+SPINH*36e5,win:w};save();
  spinRot+=1800+((360-w*45-spinRot%360)+360)%360+(Math.random()*30-15|0);
  const e=$('wheel'),b=document.querySelector('#panel [data-a=spin]');if(e)e.style.transform='rotate('+spinRot+'deg)';if(b){b.textContent='GOOD LUCK!';b.classList.add('off');}
  spinning=setTimeout(endSpin,4300);
}
const WHEELIC='<svg class="wi" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" fill="#a8641a"/><circle r="45" fill="#f2c14a"/>'+SPINC.map((c,k)=>'<path d="M0 0L-15.3 -37A40 40 0 0 1 15.3 -37Z" fill="'+c+'" transform="rotate('+k*45+')"/>').join('')+'<circle r="10" fill="#fff3c4" stroke="#8a5a0c" stroke-width="3"/></svg>';
// čas do dogodka, ki teče le med igranjem
const aboutTxt=s=>s<60?'in less than a minute of play':'in about '+Math.ceil(s/60)+' min of play';
function wheelPic(){
  let s='';SPIN.forEach((q,k)=>{const a=(k*45-22.5)*Math.PI/180,b=a+Math.PI/4,c=x=>(100+90*Math.sin(x)).toFixed(1)+' '+(100-90*Math.cos(x)).toFixed(1);
    s+='<path d="M100 100L'+c(a)+'A90 90 0 0 1 '+c(b)+'Z" fill="'+SPINC[k]+'" stroke="#fff3c4" stroke-width="1.5"/><g transform="rotate('+k*45+' 100 100)" text-anchor="middle"><text x="100" y="37" font-size="21">'+q[0]+'</text><text x="100" y="54" font-size="'+(q[0]==='💵'?10.5:13)+'" font-weight="900" fill="#fff" stroke="#0007" stroke-width="2.4" paint-order="stroke">'+(q[0]==='💵'?fmt(cashPack(q[1])):q[0]==='⚡'?q[1]+' min':q[1])+'</text></g>';});
  let d='';for(let k=0;k<16;k++){const a=k*Math.PI/8;d+='<circle cx="'+(100+95*Math.sin(a)).toFixed(1)+'" cy="'+(100-95*Math.cos(a)).toFixed(1)+'" r="2.4" fill="#fff6c8"/>';}
  return '<div class="wh"><svg id="wheel" viewBox="0 0 200 200" style="transform:rotate('+spinRot+'deg)" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#a8641a"/><circle cx="100" cy="100" r="97" fill="#f2c14a"/>'+s+d+'<circle cx="100" cy="100" r="17" fill="#f2c14a" stroke="#8a5a0c" stroke-width="2"/><text x="100" y="107" font-size="19" font-weight="900" text-anchor="middle" fill="#8d1222">★</text></svg><i></i></div>';
}
const waitTxt=ms=>{const m=Math.max(1,Math.ceil(ms/60000));return m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min';};
function giftPanel(){
  const k=giftStep(),on=giftReady(),sp=spinReady(),n=new Date(),mid=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n;
  return (nyReady()?'<div class="card"><h2 class="gh">🎆 New Year gift</h2><p class="gp">From the developers, only today, 1 January 2027.</p>'+nyList()+'<button class="btn wide" data-a="ny">COLLECT</button></div>':'')+'<div class="card"><h2 class="gh">🎁 Daily gift</h2><p class="gp">Come back every day. The gifts get better for 7 days in a row. A new day starts at midnight. If you miss a day, you start again from day 1.</p><div class="days">'
    +DAILY.map((q,i)=>'<div class="'+(i<k||(i===k&&!on)?'got':i===k?'now':'')+'">'+(i===k?'<em>TODAY</em>':i===k+1?'<em class="tm">TOMORROW</em>':'')+'<small>DAY '+(i+1)+'</small><i>'+(i<k||(i===k&&!on)?'✅':q[0])+'</i><b>'+(q[0]==='💵'?fmt(cashPack(q[1])):q[0]==='🎁'?q[1]+' 🪙 + ⚡':q[1]+' chips')+'</b></div>').join('')+'</div>'
    +'<button class="btn wide'+(on?'':' off')+'" data-a="gift">'+(on?'COLLECT DAY '+(k+1):'DAY '+((k+1)%7+1)+' IN '+waitTxt(mid))+'</button></div>'
    +'<div class="card"><h2 class="gh">'+WHEELIC+' Lucky wheel</h2><p class="gp">One free spin every '+SPINH+' hours. Every field has the same chance.</p>'+wheelPic()
    +'<button class="btn wide'+(sp?'':' off')+'" data-a="spin">'+(spinning?'GOOD LUCK!':sp?'SPIN':'FREE SPIN IN '+waitTxt(S.spin.at-Date.now()))+'</button></div>'
    +'<div class="card"><h2 class="gh">🎟️ Redeem a code</h2><p class="gp">Got a gift code from the developers? Use it here.</p>'+HOWTO+'<button class="btn wide" data-a="code">ENTER CODE</button><button class="btn wide dc" data-a="dc">'+DCPIC+'JOIN OUR DISCORD</button></div>';
}
function buyShop(k){
  const o=SHOP[k];if(!o)return;
  if(S.chips<o.c){toast('Need 🪙 '+o.c+'. Missions, rewards and events give you chips.');return;}
  S.chips-=o.c;sfx('coin');o.f();save();
}
const isFix=x=>/^Fixed: /.test(x),cap1=x=>x[0].toUpperCase()+x.slice(1),fixTxt=x=>isFix(x)?'🐞 Bug fixed: '+x.slice(7):x;
function chgList(t){
  const f=t.filter(isFix),n=t.filter(x=>!isFix(x)),ul=(a,q)=>a.length?q+'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
  return '<div class="chg">'+ul(f.length?n.map(x=>/^New: /.test(x)?cap1(x.slice(5)):x):n,f.length?'<b>✨ New</b>':'')+ul(f.map(x=>cap1(x.slice(7))),'<b class="bf">🐞 Bugs fixed</b>')+'</div>';
}
function refreshPanel(){
  if(!panel||(spinning&&panel.t==='gift'&&pkey))return; // med vrtenjem se kolo ne sme narisati znova
  let h='',t='';
  if(panel.t==='room'){
    const i=panel.i,sl=SLOTS[i],st=S.slots[i],T=Tp(i);
    if(!st.built){closePanel();return;}
    const rev=Math.round(cap(i)*incRide(i)/dur(i)*60),ML=maxLvl(),mx=st.level>=ML;
    const nsl=(Math.floor((st.level-1)/3)+1)*3+1;
    h+='<div class="card"><div class="top"><div class="ic">'+T.icon+'</div><div><h2>'+T.name+'</h2><p>'+(sl.type==='rest'?'The VIP lounge boosts all rooms: now +'+Math.round((restBonus()-1)*100)+'% income.':T.tx+' Upgrade this room to earn more.')+'</p></div></div>'
     +'<div class="rings"><div class="ring" style="border-color:#e0b01a"><small>WHEN FULL</small><b>'+fmt(rev)+'</b><small>💵/min</small></div>'
     +'<div class="ring" style="border-color:#8a4a3a"><small>SEATS</small><b>'+cap(i)+'</b></div>'
     +'<div class="ring" style="border-color:#d8404a"><small>QUEUE</small><b>'+rt[i].queue.length+'</b></div>'
     +'<div class="ring" style="border-color:#3a78b0"><small>TIME</small><b>'+Math.round(dur(i))+'s</b></div></div>'
     +'<div class="lb"><i style="width:'+Math.max(8,st.level/ML*100)+'%"></i><span>Level '+st.level+'</span><span>Level '+ML+'</span></div></div>';
    const c1=roomCost(i,1),c5=roomCost(i,5);
    h+='<div class="card"><div class="row"><div class="ri">🪙</div><div class="rt"><b>Upgrade</b><span>'+(sl.type==='rest'?'Also adds +12% income to all rooms.':T.time===30||st.level>=12?'Increases income of this room.':'Increases income and speed of this room.')+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c1,S.money>=c1,'up1'))+'</div>'
     +'<div class="row"><div class="ri">💰</div><div class="rt"><b>Upgrade x5</b><span>Buy up to 5 levels at once.</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c5,S.money>=c5,'up5','UPGRADE x5'))+'</div>'
     +'<div class="row"><div class="ri">🪑</div><div class="rt"><b>Expand room</b>'+(nsl>SEATLVL?'<span>All seats unlocked.</span>':'<span>+1 seat at level '+nsl+'.</span>')+'</div>'+(nsl>SEATLVL?'<div class="ok">✓</div>':'<div class="ok" style="background:#8a8a8a">🔒</div>')+'</div></div>';
    {const q=tierOf(st.level),nx=TIERS[q+1];
    h+='<div class="card"><div class="row"><div class="ri">✨</div><div class="rt"><b>Look: '+TIERS[q][1]+'</b><span>'+(!nx?'Best look unlocked.':nx[0]>ML?nx[1]+' look at level '+nx[0]+', in a later world.':nx[1]+' look at level '+nx[0]+'.')+'</span></div></div><div class="tiers">'+TIERS.map((x,k)=>'<i'+(k<=q?' class="on" style="background:'+TRIM[k]+'"':'')+'></i>').join('')+'</div></div>';}
    h+='<div class="nav"><button data-a="prev">◀</button>CHANGE ROOM<button data-a="next">▶</button></div>';
  }else if(panel.t==='park'){
    const mx=S.park>=PARKMAX,c=parkCost(S.park),ug=guests.filter(g=>g.spot<0&&!isP2(g)&&!g.foot&&g.state!=='wait').length,l2=S.park2,m2=l2>=p2Max();
    const two=panel.lot===2;t=two?'P2 PARKING':'P1 PARKING';
    const gc=guests.filter(isG2).length,lc=guests.filter(g=>isP2(g)&&!isG2(g)).length;
    if(two)h+='<div class="card"><div class="top"><div class="ic">🅿️</div><div><h2>P2 parking</h2><p>'+(l2?'Your second parking lot, in front of the entrance.':'Build a second parking lot across the street, in front of the entrance.')+'</p></div></div>'
     +'<div class="rings"><div class="ring" style="border-color:#e0b01a"><small>GUESTS</small><b>+'+(3*l2+4*S.gar2)+'</b></div><div class="ring" style="border-color:#8a4a3a"><small>LOT SPOTS</small><b>'+l2*2+'</b></div>'
     +'<div class="ring" style="border-color:#d8404a"><small>CARS</small><b>'+lc+'</b></div><div class="ring" style="border-color:#3a78b0"><small>GARAGE</small><b>'+gc+'</b></div></div>'
     +'<div class="lb"><i style="width:'+Math.max(l2?8:0,l2/p2Max()*100)+'%"></i><span>Level '+l2+'</span><span>Level '+p2Max()+'</span></div></div>';
    else h+='<div class="card"><div class="top"><div class="ic">🅿️</div><div><h2>P1 parking</h2><p>More parking lets more guests visit. Extra cars use the garage.</p></div></div>'
     +'<div class="rings"><div class="ring" style="border-color:#e0b01a"><small>GUEST CAP</small><b>'+parkCap()+'</b></div>'
     +'<div class="ring" style="border-color:#8a4a3a"><small>LOT SPOTS</small><b>'+SPOT.length+'</b></div>'
     +'<div class="ring" style="border-color:#d8404a"><small>CARS</small><b>'+guests.filter(g=>g.state!=='wait'&&!g.foot&&!isP2(g)).length+'</b></div>'
     +'<div class="ring" style="border-color:#3a78b0"><small>GARAGE</small><b>'+ug+'</b></div></div>'
     +'<div class="lb"><i style="width:'+Math.max(8,S.park/PARKMAX*100)+'%"></i><span>Level '+S.park+'</span><span>Level '+PARKMAX+'</span></div></div>';
    h+=(two?'':'<div class="card"><div class="row"><div class="ri">'+(hasGar()?'🚗':'🏢')+'</div><div class="rt"><b>'+(hasGar()?'Expand P1 parking':'Build the P1 garage')+'</b><span>'+(!hasGar()?'+8 guests. Cars that find no spot in the lot park here. Then you can expand the parking.':roomCap()<=parkCap()&&!mx?'+8 guests. Your casino is still small, so they come when it has more games.':'+8 guests. Cars beyond '+SPOT.length+' park in the garage.')+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c,S.money>=c,'park',hasGar()?'UPGRADE':'BUILD'))+'</div></div>');
    if(two)h+='<div class="card"><div class="row"><div class="ri">🅿️</div><div class="rt"><b>'+(l2?'P2 parking, level '+l2+' / '+p2Max():'Build P2 parking')+'</b><span>'+(m2?(l2<P2MAX?'Top level in this world. The next world allows more.':'All '+P2MAX*2+' spots are open.'):'+2 spots and +3 guests, on top of all other limits.')+'</span></div>'+(m2?'<button class="btn off">MAX</button>':btn(park2Cost(l2),S.money>=park2Cost(l2),'park2',l2?'UPGRADE':'BUILD'))+'</div></div>';
    if(two&&l2){const q=S.gar2,m3=q>=g2Max();h+='<div class="card"><div class="row"><div class="ri">🏢</div><div class="rt"><b>'+(q?'P2 garage, level '+q+' / '+g2Max():'Build the P2 garage')+'</b><span>'+(m3?(q<G2MAX?'Top level in this world. The next world allows more.':'Room for '+G2MAX*4+' cars.'):(q?'':'Next to the P2 parking. ')+'+4 cars and +4 guests.')+'</span></div>'+(m3?'<button class="btn off">MAX</button>':btn(gar2Cost(q),S.money>=gar2Cost(q),'gar2',q?'UPGRADE':'BUILD'))+'</div></div>';}
    if(S.open)h+='<div class="nav"><button data-a="lot" aria-label="Other parking">◀</button>GO TO '+(two?'P1':'P2')+'<button data-a="lot" aria-label="Other parking">▶</button></div>';
  }else if(panel.t==='bus'){
    const l=S.bus,mx=l>=BUSMAX,k=Math.min(l,BUSMAX-1);t='BUS STATION';
    h+='<div class="card jet"><h2>'+(l?BUSES[l-1].n:'Build a bus station')+'</h2><img src="'+busPic(Math.max(0,l-1))+'" alt=""><p>'+(l?'Your buses take turns. Each one picks up guests in town and drops them at the two bus stops.':'Your own buses bring guests from town to two bus stops, one on each side of the road.')+'</p>'
     +'<div class="lb"><i style="width:'+Math.max(6,l/BUSMAX*100)+'%"></i><span>Level '+l+'</span><span>Level '+BUSMAX+'</span></div></div>'
     +'<div class="card"><div class="row"><div class="ri">👥</div><div class="rt"><b>Guests</b><span>'+(l?'Up to '+BUSES[l-1].s+' per stop, +'+busBonus()+' guests in the casino.':'+2 guests in the casino with every level.')+'</span></div></div>'
     +'<div class="row"><div class="ri">🚌</div><div class="rt"><b>'+(l?'New bus':'Build')+'</b><span>'+(mx?'You own every bus.':BUSES[k].n+', up to '+BUSES[k].s+' guests.')+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(busCost(l),S.money>=busCost(l),'bus',l?'BUY':'BUILD'))+'</div>'+(l?'<button class="btn wide" data-a="depot">🚌 VISIT THE STATION</button>':'')+'</div>'
     +'<div class="card"><b>Buses</b><div class="jets">'+BUSES.map((q,i)=>'<div class="'+(l>i?'':'no')+'"><img src="'+busPic(i)+'" alt=""><b>'+q.n+'</b><span>Level '+(i+1)+', '+q.s+' guests</span></div>').join('')+'</div></div>';
  }else if(panel.t==='air'){
    const l=S.air,k=jetOf(Math.max(1,l)),mx=l>=airMax(),nx=JETS[k+1];t='VIP AIRSTRIP';
    h+='<div class="card jet"><h2>'+(l?JETS[k][1]:'Build a VIP airstrip')+'</h2><img src="'+jetPic(k)+'" alt="">'
     +'<p>'+(l?'VIP guests land every few minutes and bring cash to your lounge. Tap a VIP for an extra tip.</p><p><b>'+(air||S.vipT<=0?'Your VIP is on the way.':'🕒 Next plane '+aboutTxt(S.vipT)+'.')+'</b>':'A VIP guest flies in with a golden plane every few minutes and brings cash.')+'</p>'
     +'<div class="lb"><i style="width:'+Math.max(6,l/airMax()*100)+'%"></i><span>Level '+l+'</span><span>Level '+airMax()+'</span></div></div>'
     +'<div class="card"><div class="row"><div class="ri">💰</div><div class="rt"><b>Cash per visit</b><span>💵 '+fmt(airPay(l))+(l&&!mx?' now, 💵 '+fmt(airPay(l+1))+' at the next level':'')+'</span></div></div>'
     +'<div class="row"><div class="ri">✈️</div><div class="rt"><b>'+(l?'Upgrade':'Build')+'</b><span>'+(mx?'The best airstrip there is.':nx&&l?nx[1]+' at level '+nx[0]+'.':'More cash and better planes.')+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(airCost(l),S.money>=airCost(l),'air',l?'UPGRADE':'BUILD'))+'</div></div>'
     +'<div class="card"><b>Planes</b><div class="jets">'+JETS.map((q,i)=>'<div class="'+(l>=q[0]?'':'no')+'"><img src="'+jetPic(i)+'" alt=""><b>'+q[1]+'</b><span>Level '+q[0]+'</span></div>').join('')+'</div></div>';
  }else if(panel.t==='st'){
    t='STATISTICS';const im=incMin(),inl=guests.filter(g=>g.spot>=0||(isP2(g)&&!isG2(g))).length;
    h+='<div class="card"><div class="top"><div class="ic">📈</div><div><p>Here you can see the overall statistics of your casino and every room you own.</p></div></div></div>';
    h+='<div class="st"><span>Income now</span><span>💵 '+fmt(earnRate())+'/min</span></div><div class="st"><span>From the entrance</span><span>💵 '+fmt(earnRate(0))+'/min</span></div><div class="st"><span>From rooms</span><span>💵 '+fmt(earnRate(1))+'/min</span></div><div class="st"><span>Rooms if always full</span><span>💵 '+fmt(im)+'/min</span></div><div class="st"><span>Parking Space Usage</span><span>'+Math.round(inl/(SPOT.length+S.park2*2)*100)+'%</span></div><div class="st"><span>Customers</span><span>'+guests.length+'</span></div>';
    builtIdx().slice().sort((a,b)=>S.slots[b].level-S.slots[a].level).forEach(i=>{
      h+='<div class="card"><div class="row"><div class="ri"><span class="badge">'+S.slots[i].level+'</span></div><div class="rt"><b>'+Tp(i).icon+' '+Tp(i).name+'</b><span>When full: 💵 '+fmt(cap(i)*incRide(i)/dur(i)*60)+'/min<br>Capacity: 👥 '+(cap(i)*60/dur(i)).toFixed(1)+'/min</span></div></div></div>';
    });
  }else if(panel.t==='mi'){
    const L=missions().filter(m=>!S.claimed[m.id]).sort((a,b)=>b.v/b.n-a.v/a.n).slice(0,4);
    t='MISSIONS';
    h+='<div class="card"><div class="top"><div class="ic">📋</div><div><p>Complete missions to get awesome rewards!</p></div></div></div>';
    {const q=missions().filter(m=>!S.claimed[m.id]&&m.v>=m.n);if(q.length>1)h+='<button class="btn wide" data-a="claimall" style="margin:0 0 10px">COLLECT ALL ('+q.length+')<small>🪙 '+q.reduce((a,m)=>a+m.r,0)+'</small></button>';}
    L.forEach(m=>{const ok=m.v>=m.n;
      h+='<div class="card"><div class="row"><div class="ri" style="color:#f59a1a">❗</div><div class="rt"><b>'+m.t+'</b><span>'+m.d+'</span><b style="color:#c78a10;font-size:16px">Reward: 🪙 '+m.r+'</b></div><button class="btn'+(ok?'':' off')+'" data-a="claim:'+m.id+'">Collect</button></div><div class="prog"><i style="width:'+Math.min(100,m.v/m.n*100)+'%"></i><b>'+Math.min(m.v,m.n)+' / '+m.n+'</b></div></div>';});
    if(!L.length)h+='<div class="card"><b>All missions complete!</b></div>';
  }else if(panel.t==='shop'){
    t='CHIP SHOP';
    h+='<div class="card"><div class="top"><div class="ic">🪙</div><div><h2>'+S.chips+' chips</h2><p>Spend your chips here. You earn them in missions 📋, rewards 🎁 and events 🚨.</p></div></div>'
     +'</div><div class="card">';
    SHOP.forEach((o,k)=>{h+='<div class="row"><div class="ri">'+o.ic+'</div><div class="rt"><b>'+o.n+'</b><span>'+o.d()+'</span></div><button class="btn'+(S.chips>=o.c?'':' off')+'" data-a="shop'+k+'">BUY<small>🪙 '+o.c+'</small></button></div>';});
    h+='</div>';
  }else if(panel.t==='caught'){
    const o=LEG.find(x=>x.id===panel.id),n=legCount();t=panel.isNew?'NEW CAR!':'CAUGHT!';
    h+='<div class="card legbig"><img src="'+legPic(o)+'" alt=""><i class="cls '+legClass(o).k+'">'+legClass(o).t+'</i><h2>'+o.n+'</h2><p>'+o.t+'</p><b class="cash">+💵 '+fmt(panel.v)+'</b><p>'+(panel.isNew?(n===LEG.length?'Collection complete! You own every legendary car.':'Added to your collection: '+n+' / '+LEG.length):'You already own this one, so you keep the cash. Caught '+S.legs[o.id]+' times.')+'</p></div>'
     +'<div class="card"><div class="row"><div class="ri">📖</div><div class="rt"><b>Car collection</b><span>See all cars.</span></div><button class="btn" data-a="legs">OPEN</button></div><div class="row"><div class="ri">🏠</div><div class="rt"><b>Your garage</b><span>'+(panel.isNew?'The car is parked there now.':'All your cars are parked there.')+'</span></div><button class="btn" data-a="garage">VISIT</button></div></div>';
  }else if(panel.t==='gift'){
    t='REWARDS';h+=giftPanel();
  }else if(panel.t==='legs'){
    const n=legCount();t='CAR COLLECTION';
    h+='<div class="card"><div class="top"><div class="ic">🏎️</div><div><h2>'+n+' / '+LEG.length+' cars</h2><p>A legendary car drives past your casino every few minutes. Tap it before it gets away to add it here and win cash. New cars pay double.</p><p><b>'+(leg?'A car is on the road right now!':'🕒 Next car '+aboutTxt(S.legT)+'.')+'</b></p></div></div>'
     +'<div class="lb" style="margin-top:10px"><i style="width:'+Math.max(4,n/LEG.length*100)+'%"></i><span></span><span></span></div><button class="btn wide" data-a="garage">🏠 VISIT YOUR GARAGE</button></div>'
     +[['Ultra legendary','Rare and worth about three times more cash.',o=>o.u],['Legendary','Watch the road, one comes every few minutes.',o=>!o.u&&!o.cl],['Classics','Old cars that never go out of style.',o=>o.cl]].map(g=>{const G=LEG.filter(g[2]);return '<div class="legh"><b>'+g[0]+' '+G.filter(o=>S.legs[o.id]).length+' / '+G.length+'</b><span>'+g[1]+'</span></div><div class="legs">'
     +G.map(o=>{const q=S.legs[o.id]|0;return '<div class="'+(q?'':'no')+(o.u?' u':'')+'"><img src="'+legPic(o)+'" alt=""><b>'+(q?o.n:'???')+'</b><span>'+(q?'Caught '+q+'x':'Not caught yet')+'</span></div>';}).join('')+'</div>';}).join('');
  }else if(panel.t==='news'){
    t='WHAT\'S NEW';
    CHANGES.forEach(c=>{h+='<div class="card"><h2 style="margin:0 0 8px;font-size:19px">Beta '+c.v+'</h2>'+(c.m?'<div class="devm"><b>Message from the developers</b><p>'+c.m+'</p><i>'+BYDEVS(DEVS)+'</i></div>':'')+chgList(c.t)+'</div>';});
  }else if(panel.t==='set'){
    t='SETTINGS';
    h+='<div class="card">'+[['fx','🔊','Sound effects'],['music','🎵','Music']].map(x=>'<div class="row"><div class="ri">'+x[1]+'</div><div class="rt"><b>'+x[2]+'</b></div><button class="btn'+(snd[x[0]]?'':' off')+'" data-a="snd:'+x[0]+'" aria-pressed="'+snd[x[0]]+'">'+(snd[x[0]]?'ON':'OFF')+'</button></div>').join('')+'<div class="row"><div class="ri">🎨</div><div class="rt"><b>Graphics</b><span>'+({auto:'The game finds the best setting for your phone.',low:'Less detail, runs smoother and saves battery.',high:'Sharpest picture, for fast phones.'}[gfx])+'</span></div><button class="btn" data-a="gfx">'+gfx.toUpperCase()+'</button></div></div>';
    if(inApp()){const q=noteState(),T={on:['ON','They come 1, 3 and 8 hours after you leave, then once a day. Only between 9:00 and 21:00.'],off:['OFF','Phone notifications when cash or a legendary car is waiting.'],blocked:['ALLOW','Your phone blocks them. Tap ALLOW and turn on notifications.'],old:['GET APP','Reminders need the new app version. Download it and install it over this one. Your progress stays.']}[q];
      h+='<div class="card"><div class="row"><div class="ri">🔔</div><div class="rt"><b>Reminders</b><span>'+T[1]+'</span></div><button class="btn'+(q==='off'?' off':'')+'" data-a="note" aria-pressed="'+(q==='on')+'">'+T[0]+'</button></div>'
       +(q==='on'?'<div class="row"><div class="ri">📨</div><div class="rt"><b>Test</b><span>Sends one now. If later ones never arrive, set battery use for this app to Unrestricted in your phone settings.</span></div><button class="btn" data-a="notetest">SEND</button></div>':'')+'</div>';}
    h+='<div class="card"><div class="row"><div class="ri">🆕</div><div class="rt"><b>What\'s new</b><span>Version '+VERTXT+'</span></div><button class="btn" data-a="news">OPEN</button></div>'
     +''+'<div class="row"><div class="ri">🗓️</div><div class="rt"><b>Updates</b><span>'+(upd.ready?'Update '+upd.ready.v+' is ready.':nextUpd().slice(4)||'The game checks every 3 minutes.')+'</span></div>'+(upd.ready?'<button class="btn" data-a="upd">UPDATE</button>':'')+'</div>'+(inApp()?'<div class="row"><div class="ri">📣</div><div class="rt"><b>Tell me right away</b><span>'+(updNow()?'The game tells you as soon as an update is out, and you choose when to install it.':'Off: updates wait until you open the game again.')+'</span></div><button class="btn'+(updNow()?'':' off')+'" data-a="updnow" aria-pressed="'+updNow()+'">'+(updNow()?'ON':'OFF')+'</button></div>':'')+'<div class="row"><div class="ri">❓</div><div class="rt"><b>How to play</b><span>Short guide to the game.</span></div><button class="btn" data-a="help">OPEN</button></div><div class="row"><div class="ri">🎓</div><div class="rt"><b>Tutorial</b><span>Shows what every button does.</span></div><button class="btn" data-a="tut">START</button></div></div>';
    h+='<div class="card about"><b>Lucky Casino Tycoon</b><span>'+VERTXT+'</span><p>Developed by '+BYDEVS(DEVS.map(x=>'<b>'+x+'</b>'))+'</p>'+(BETA?'<p>This is a beta. Things can still change or break.</p>':'')+'<p>For fun only. The money in the game is not real and cannot be won or paid out.</p><p><a href="https://github.com/lutalica773/lucky-casino-tycoon/blob/main/store/privacy-policy.md" target="_blank" rel="noopener">Privacy policy</a></p></div>';
    h+='<div class="card"><div class="row"><div class="ri">🔄</div><div class="rt"><b>Reset current world</b><span>Starts '+worldName(S.world)+' over. You keep your worlds, level, chips and cars.</span></div><button class="btn red" data-a="resetw">RESET</button></div></div><div class="card"><div class="row"><div class="ri">🏎️</div><div class="rt"><b>Reset car collection</b><span>Empties your garage, so you can catch every car again. Everything else stays.</span></div><button class="btn red" data-a="resetc">RESET</button></div></div><div class="card"><div class="row"><div class="ri">🗑️</div><div class="rt"><b>Reset game</b><span>Deletes all progress and starts over.</span></div><button class="btn red" data-a="reset">RESET</button></div></div>';
  }else if(panel.t==='mk'){
    t='MARKETING';const i=S.mkSel|0,m=MKT[i],end=S.mk[i]||0,left=Math.max(0,Math.round((end-Date.now())/1000)),c=mkCost(i);
    h+='<div class="card"><div class="top"><div class="ic">📣</div><div><p>A campaign lets more guests into your casino while it is active. Campaigns add up.</p></div></div></div>';
    h+='<div class="card"><b>Marketing campaigns: <span style="color:#3a8ed0">'+m.n+'</span></b><div class="mk">'+MKT.map((x,k)=>'<button class="'+(k===i?'sel':'')+'" data-a="mk'+k+'" aria-label="'+x.n+'">'+x.ic+((S.mk[k]||0)>Date.now()?'<em>'+waitTxt(S.mk[k]-Date.now())+'</em>':'')+'</button>').join('')+'</div>'
     +'<div class="row" style="border:0"><div class="rt"><b style="color:#2fa21a">👥 +'+m.gm+' guests</b></div><div class="rt"><b>⌛ '+waitTxt(m.min*60000)+'</b></div></div>'
     +'<div class="lb"><span>🕒 '+(left>0?'Ends in '+(left>=3600?waitTxt(left*1000):Math.floor(left/60)+' min '+left%60+' s'):'Not active')+'</span></div>'
     +'<div style="text-align:right;margin-top:10px">'+(left>0?'<button class="btn off">ACTIVE</button>':btn(c,S.money>=c,'launch','LAUNCH'))+'</div></div>';
  }else if(panel.t==='lo'){
    t='AVAILABLE LOCATIONS';
    for(let w=1;w<=Math.max(WORLDS.length,S.world+3);w++){ // vedno vsi svetovi
      const W0=WORLDS[(w-1)%WORLDS.length],st=w<S.world?'DONE':w===S.world?'CURRENT':w===S.world+1?'BUY':'LOCKED';
      h+='<div class="loc'+(st==='CURRENT'?' cur':'')+'"><div class="ic">'+W0.ic+'</div><div style="flex:1"><h3>'+w+'. '+worldName(w).toUpperCase()+'</h3><p>'+W0.tx+' Rooms go up to level '+Math.min(50,10+5*w)+'.</p><span class="pill">Income: x'+Math.pow(1.5,w-1).toFixed(2)+'</span><div style="margin-top:8px">'
       +(st==='BUY'?btn(worldCost(),worldReady()&&S.money>=worldCost(),'buyworld','PURCHASE')+(worldReady()?'':'<p><b>Still to do:</b><br>'+worldNeeds().join('<br>')+'</p>'):'<span class="tag" style="background:'+(st==='CURRENT'?'#c76a00':st==='DONE'?'#2b8a14':'#555')+'">'+st+'</span>')+'</div></div></div>';
    }
  }else if(panel.t==='fl'){
    t='ROOMS';
    h+='<div class="card"><div class="top"><div class="ic">🏠</div><div><p>Here you can build more rooms so your visitors can play a larger selection of casino games.</p></div></div></div>';
    SLOTS.forEach((sl,i)=>{const T=Tp(i),b=S.slots[i].built;
      h+='<div class="card"><div class="row"><div class="ri">'+T.icon+'</div><div class="rt"><b>'+T.name+'</b>'+(b?'<span>Level '+S.slots[i].level+'</span>':slotOpen(i)?'<span>Tap it on the map to clear it and build.</span>':'<em>Reach level '+T.star+' first!</em>')+'</div>'+(b?'<div class="ok">✓</div>':'')+'</div></div>';});
  }else{
    t='SERVICES';
    h+='<div class="card">';
    Object.keys(GLOBALS).forEach(k=>{
      const G=GLOBALS[k],l=S.g[k],mx=l>=G.max,c=G.cost(l);
      const d='Guests pay more at the entrance. Now 💵 '+fmt(gateFee())+' each.';
      h+='<div class="row"><div class="ri">'+G.icon+'</div><div class="rt"><b>'+G.name+' ('+l+'/'+G.max+')</b><span>'+d+'</span></div>'+(mx?'<button class="btn off">MAX</button>':btn(c,S.money>=c,'g:'+k))+'</div>';
    });
    h+='</div>';
  }
  $('panel').classList.toggle('dark',panel.t==='lo'||panel.t==='mk'||panel.t==='mi'||panel.t==='st'||panel.t==='fl'||panel.t==='shop'||panel.t==='set'||panel.t==='news'||panel.t==='legs'||panel.t==='gift'||panel.t==='caught');
  const full='<div class="ph"><h1>'+t+'</h1><button class="x" data-a="close">✕</button></div>'+h;
  if(full!==pkey){pkey=full;$('panel').innerHTML=full;}
}
// dokler je prst na oknu, se vsebina ne zamenja, sicer bi se dotik gumba izgubil
let pressT=0,pressH=0;const pressed=()=>performance.now()-pressT<1500;
$('panel').addEventListener('pointerdown',()=>{clearTimeout(pressH);pressT=performance.now();});
['pointerup','pointercancel'].forEach(n=>window.addEventListener(n,()=>{if(pressT){clearTimeout(pressH);pressH=setTimeout(()=>{pressT=0;},60);}},true));
$('panel').addEventListener('click',e=>{
  const b=e.target.closest?e.target.closest('[data-a]'):null;if(!b||!panel)return;
  const a=b.getAttribute('data-a');
  if(a==='close'){closePanel();return;}
  if(panel.t==='room'){
    if(a==='up1')buyRoom(panel.i,1);else if(a==='up5')buyRoom(panel.i,5);
    else if(a==='prev'||a==='next'){const bl=builtIdx(),k=bl.indexOf(panel.i),d=a==='next'?1:-1;if(bl.length)panel.i=bl[(k+d+bl.length)%bl.length];}
  }else if(panel.t==='caught'){if(a==='legs'){openPanel({t:'legs'});return;}if(a==='garage'){openColl();return;}}
  else if(panel.t==='legs'){if(a==='garage'){openColl();return;}}
  else if(panel.t==='air'){if(a==='air')buyAir();}
  else if(panel.t==='bus'){if(a==='bus')buyBus();if(a==='depot'){openColl(true);return;}}
  else if(panel.t==='park'){if(a==='lot')panel.lot=panel.lot===2?1:2;else if(a==='park')buyPark();else if(a==='park2')buyPark2();else if(a==='gar2')buyGar2();}
  else if(panel.t==='mk'){
    if(a.indexOf('mk')===0)S.mkSel=+a.slice(2);
    else if(a==='launch'){const i=S.mkSel|0,c=mkCost(i);if(S.money>=c&&(S.mk[i]||0)<Date.now()){S.money-=c;S.mk[i]=Date.now()+MKT[i].min*60000;sfx('build');toast('📣 '+MKT[i].n+' campaign launched!');save();}}
  }else if(panel.t==='mi'){
    if(a==='claimall'){let n=0;missions().forEach(m=>{if(m.v>=m.n&&!S.claimed[m.id]){S.claimed[m.id]=1;n+=m.r;}});if(n){S.chips+=n;sfx('level');toast('🪙 +'+n+' chips!');save();}}
    if(a.indexOf('claim:')===0){const m=missions().find(x=>x.id===a.slice(6));if(m&&m.v>=m.n&&!S.claimed[m.id]){S.claimed[m.id]=1;S.chips+=m.r;sfx('coin');toast('🪙 +'+m.r+' chips!');save();}}
  }else if(panel.t==='lo'){if(a==='buyworld')askNextWorld();}
  else if(panel.t==='gift'){if(a==='spin'){startSpin();return;}if(a==='gift')takeGift();if(a==='ny')takeNY();if(a==='code'){codeBox();return;}if(a==='dc'){openUrl(DISCORD);return;}}
  else if(panel.t==='shop'){if(a.indexOf('shop')===0)buyShop(+a.slice(4));}
  else if(panel.t==='set'){if(a.indexOf('snd:')===0)setSound(a.slice(4),!snd[a.slice(4)]);if(a==='gfx')setGfx({auto:'low',low:'high',high:'auto'}[gfx]);if(a==='upd'){updateNow();return;}if(a==='updnow')setUpdNow(!updNow());if(a==='note')tapNote();if(a==='notetest'){let k=false;try{k=window.App.testNotify();}catch(e){}toast(k?'Sent! Swipe down from the top of the screen to see it.':'Your phone blocks notifications for this game.');}if(a==='news'){openPanel({t:'news'});return;}if(a==='help'){closePanel();openHelp();return;}if(a==='tut'){startTut();return;}if(a==='resetc'){if(!legCount()){toast('Your garage is empty.');return;}confirmBox('Reset car collection?','All '+legCount()+' cars will leave your garage and you start collecting again. Your cash, rooms and worlds stay. This cannot be undone.','Reset',resetCars);}if(a==='resetw')confirmBox('Reset '+worldName(S.world)+'?','All rooms, parking, garages, the airstrip, the bus station and your cash in this world will be deleted. You stay in world '+S.world+' and keep your level, chips, ticket price and car collection. This cannot be undone.','Reset',resetWorld);if(a==='reset')confirmBox('Reset game?','All progress will be deleted: rooms, cash, level, chips and worlds. This cannot be undone.','Delete',resetGame);}
  else if(a.indexOf('g:')===0)buyGlobal(a.slice(2));
  pkey='';refreshPanel();
});
$('bCar').addEventListener('click',()=>openPanel({t:'legs'}));$('gift').addEventListener('click',()=>openPanel({t:'gift'}));$('legb').addEventListener('click',lookAtLeg);
$('mgr').addEventListener('click',()=>openPanel({t:'mgr'}));
$('rep').addEventListener('click',()=>{
  endDrag();
  const o=document.createElement('div');o.id='report';
  o.style.cssText='position:fixed;inset:0;z-index:50;background:#000a;display:flex;align-items:flex-start;justify-content:center;padding:12vh 18px 18px';
  o.innerHTML='<div style="background:#fff7e0;color:#222;border-radius:18px;padding:16px;width:100%;max-width:380px;font-family:system-ui,sans-serif"><b style="font-size:17px">📨 Report a problem</b><textarea id="repTxt" rows="5" placeholder="What went wrong? What did you tap?" style="width:100%;box-sizing:border-box;margin:10px 0;border-radius:10px;border:2px solid #d9b45a;padding:8px;font-size:15px"></textarea><div style="display:flex;gap:8px"><button id="repNo" style="flex:1;padding:10px;border:0;border-radius:12px;font-weight:800;background:#ddd">Cancel</button><button id="repGo" style="flex:2;padding:10px;border:0;border-radius:12px;font-weight:800;background:#ffd34a">Send</button></div></div>';
  document.body.appendChild(o);
  $('repNo').onclick=()=>o.remove();
  $('repGo').onclick=()=>{
    const title=$('repTxt').value.trim().split('\n')[0].slice(0,60)||'in-game';
    const t='Lucky Casino Tycoon report\n'+($('repTxt').value||'(no description)')+'\n---\nversion: '+VERSION+'\nworld: '+S.world+' | level: '+S.level+' | money: '+fmt(S.money)+' | chips: '+S.chips+'\nrooms: '+S.slots.filter(x=>x.built).length+'/8 | parking lv: '+S.park+'\nscreen: '+innerWidth+'x'+innerHeight+' | '+navigator.userAgent;
    o.remove();
    const url='https://github.com/lutalica773/lucky-casino-tycoon/issues/new?title='+encodeURIComponent('Report: '+title)+'&body='+encodeURIComponent(t);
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
  if(evAim(e))return;
  if(!fingers.size)pinch=null;
  if(fingers.size<2)fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size===2&&fingers.has(e.pointerId)){try{cv.setPointerCapture(e.pointerId);}catch(_){}endDrag();pinch=pinchState();return;}
  if(drag.active)return;
  try{cv.setPointerCapture(e.pointerId);}catch(_){}
  drag.active=true;drag.id=e.pointerId;drag.x=e.clientX;drag.y=e.clientY;
  tap={x:e.clientX,y:e.clientY,t:Date.now(),m:false};
});
cv.addEventListener('pointermove',e=>{
  if(evAim(e))return;
  const fg=fingers.get(e.pointerId);if(fg){fg.x=e.clientX;fg.y=e.clientY;}
  if(pinch&&fingers.size===2){
    freeCam();const n=pinchState();zoomAt(pinch.x,pinch.y,n.d/pinch.d);
    cam.x+=n.x-pinch.x;cam.y+=n.y-pinch.y;pinch=n;return;
  }
  if(!drag.active||e.pointerId!==drag.id)return;
  if(Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12)tap.m=true;
  if(tap.m){freeCam();cam.x+=e.clientX-drag.x;cam.y+=e.clientY-drag.y;}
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
cv.addEventListener('wheel',e=>{e.preventDefault();freeCam();zoomAt(e.clientX,e.clientY,e.deltaY<0?1.08:1/1.08);},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('resize',()=>{if(S)resize();});
$('boost').addEventListener('click',useBoost);
// toliko kot še ena stopnja za vse sobe
const worldCost=()=>SLOTS.reduce((s,sl)=>s+upCost(sl.type,maxLvl()-1),0);
// kaj še manjka za selitev: vse sobe, parkirišče, drugo parkirišče in garaža morajo biti na najvišji stopnji
const roomsReady=()=>SLOTS.every((s,i)=>S.slots[i].built&&S.slots[i].level>=maxLvl());
function worldNeeds(){
  const L=[],n=SLOTS.filter((s,i)=>!(S.slots[i].built&&S.slots[i].level>=maxLvl())).length;
  if(n)L.push('Rooms at level '+maxLvl()+': '+(SLOTS.length-n)+' / '+SLOTS.length);
  if(S.park<PARKMAX)L.push('Parking: level '+S.park+' / '+PARKMAX);
  if(S.park2<p2Max())L.push('P2 parking: level '+S.park2+' / '+p2Max());
  if(S.gar2<g2Max())L.push('P2 garage: level '+S.gar2+' / '+g2Max());
  if(S.air<airMax())L.push('VIP airstrip: level '+S.air+' / '+airMax());
  if(S.bus<BUSMAX)L.push('Bus station: level '+S.bus+' / '+BUSMAX);
  return L;
}
const worldReady=()=>!worldNeeds().length;
function clearRuntime(){
  bus.run=null;bus.t=6;bus.last=-1;
  evClear();
  air=null;airCam=false;$('legb').classList.remove('on');zeb.ph=0;zeb.t=9;if(leg){leg=null;legBanner(false);S.legT=Math.min(S.legT,20);}
  guests=[];parts=[];cars.length=0;hold=null;earnLog=[[0,0]];earnT=0;
  SLOTS.forEach((s,k)=>rt[k]={queue:[],riders:[],running:false,t:0});
}
function confirmBox(title,text,yes,fn,no,news){
  endDrag();
  const o=document.createElement('div');o.id='confirm';
  o.innerHTML='<div class="cbox"><b></b><div class="scr"><p></p></div><div class="act"><button type="button" class="no">Cancel</button><button type="button" class="yes"></button></div></div>';
  o.querySelector('b').textContent=title;o.querySelector('p').textContent=text;o.querySelector('.yes').textContent=yes;
  o.querySelector('.no').onclick=()=>{o.remove();if(no)no();};
  o.querySelector('.yes').onclick=()=>{o.remove();fn();};
  const z=o.querySelector('.scr');if(news){const p=z.firstChild;__news(z,news[0],news[1],BYDEVS(DEVS));z.appendChild(p);}
  document.body.appendChild(o);__more(z);
}
function askNextWorld(){
  if(!worldReady()){toast('Need: '+worldNeeds()[0]);return;}
  if(S.money<worldCost()){toast('Next world costs 💵 '+fmt(worldCost()));return;}
  confirmBox('Move to '+worldName(S.world+1)+'?',
    'Your rooms, parking, garage and cash start over. You keep your level, chips, ticket price and car collection, and every room earns 1.5x more. Prices are higher there and rooms go up to level '+Math.min(50,15+5*S.world)+'.','Move',nextWorld);
}
function nextWorld(){
  if(!worldReady()||S.money<worldCost())return;
  S.world++;startWorld();fxBurst(CAM0[0],CAM0[1],60);
  toast('🌍 World '+S.world+' · '+worldName(S.world)+'! Income x'+Math.pow(1.5,S.world-1).toFixed(2));
}
// sobe, parkirišči, garaži, letališče in denar tega sveta gredo na začetek, ostalo ostane
function startWorld(){
  S.money=Math.round(500*worldPrice());
  S.slots=SLOTS.map(()=>({built:false,level:1,paid:0,upPaid:0,cl:0}));
  S.piles=new Array(SLOTS.length+1).fill(0);S.park=1;S.park2=0;S.gar2=0;S.air=0;S.bus=0; // tudi parkirišči in garaža gredo od začetka
  closeColl(true);legCam=null;clearRuntime();closePanel();centerCam();save();
}
function resetCars(){S.legs={};S.legLast='';S.legU=0;save();toast('🏎️ Your garage is empty. Happy hunting!');if(panel)openPanel({t:'set'});}
function resetWorld(){S.away=null;startWorld();toast('🔄 '+worldName(S.world)+' starts over!');}
$('nextw').addEventListener('click',askNextWorld);
function resetGame(){
  if($('away'))$('away').remove();
  S=freshState();clearTimeout(spinning);spinning=0;gkey='';closeColl(true);leg=legCam=null;legBanner(false);
  clearRuntime();closePanel();centerCam();save();
  try{localStorage.removeItem(HELPKEY);}catch(e){}questBtn();startTut(); // nova igra se začne z vodičem
}
// ---------- zaslužek v odsotnosti ----------
const VAULTPIC=(()=>{
  let s='<svg viewBox="0 0 220 150" aria-hidden="true"><ellipse cx="112" cy="141" rx="96" ry="8" fill="rgba(60,30,0,.22)"/>'
   +'<rect x="62" y="12" width="126" height="122" rx="14" fill="#6d7890" stroke="#39425a" stroke-width="4"/><rect x="75" y="25" width="100" height="96" rx="8" fill="#1d2233" stroke="#f2c14a" stroke-width="4"/>'
   +'<rect x="74" y="134" width="20" height="8" rx="3" fill="#39425a"/><rect x="156" y="134" width="20" height="8" rx="3" fill="#39425a"/>';
  // svežnji bankovcev in kovanci v trezorju
  [[84,102],[114,102],[144,102],[98,88],[129,88],[113,74]].forEach(q=>{s+='<rect x="'+q[0]+'" y="'+q[1]+'" width="27" height="13" rx="2" fill="#3fae4a" stroke="#1c6a2a" stroke-width="1.6"/><rect x="'+(q[0]+10)+'" y="'+q[1]+'" width="7" height="13" fill="#f4f7d0"/>';});
  [[46,136,4],[70,139,3],[160,139,3],[184,137,5],[205,139,2]].forEach(q=>{for(let k=0;k<q[2];k++)s+='<ellipse cx="'+q[0]+'" cy="'+(q[1]-k*6)+'" rx="13" ry="5.5" fill="#ffd34a" stroke="#a86a0c" stroke-width="1.6"/>';});
  // odprta vrata s kolesom
  s+='<path d="M62 14L22 28V126L62 132Z" fill="#8b97b0" stroke="#39425a" stroke-width="4" stroke-linejoin="round"/><path d="M55 25L29 35V118L55 123Z" fill="none" stroke="#c4cde0" stroke-width="2.5"/><g stroke="#f2c14a" stroke-width="4" stroke-linecap="round">';
  for(let k=0;k<3;k++){const a=k*Math.PI/3+.3,x=Math.cos(a)*11,y=Math.sin(a)*19;s+='<path d="M'+(42-x).toFixed(1)+' '+(77-y).toFixed(1)+'L'+(42+x).toFixed(1)+' '+(77+y).toFixed(1)+'"/>';}
  return s+'</g><ellipse cx="42" cy="77" rx="5" ry="8" fill="#ffe28a" stroke="#a86a0c" stroke-width="2"/></svg>';
})();
const awayTxt=s=>{const m=Math.floor(s/60),h=Math.floor(m/60),d=Math.floor(h/24);return d?d+' d'+(h%24?' '+h%24+' h':''):h?h+' h'+(m%60?' '+m%60+' min':''):m+' min';};
// kaj si igralec s pobranim denarjem lahko takoj privošči
function awayNext(m){
  let b=null;builtIdx().forEach(i=>{const l=S.slots[i].level;if(l<maxLvl()){const c=upCost(SLOTS[i].type,l);if(!b||c<b.c)b={i:i,c:c,l:l+1};}});
  if(!b)return '';const ok=S.money+m>=b.c;
  return '<p class="nx">'+(ok?'✅ Enough for ':'🎯 Next goal: ')+Tp(b.i).name+' level '+b.l+' (💵 '+fmt(b.c)+')</p>';
}
function showAway(){
  const a=S.away;if(!a)return;
  let e=$('away');if(e)e.remove();
  endDrag();e=document.createElement('div');e.id='away';
  const full=a.s>=VAULT*3600,p=Math.min(100,a.s/VAULT/36);
  e.innerHTML='<div class="rw"><div class="rays"></div></div><div class="box" role="dialog" aria-label="Welcome back"><h2>WELCOME BACK!</h2><div class="scr">'+VAULTPIC+'<p>Your casino kept working while you were away and earned:</p><b class="sum">💵 '+fmt(a.m)+'</b>'
   +'<div class="st"><div><i>⏱️</i><b>'+awayTxt(a.s)+'</b><span>away</span></div><div><i>📈</i><b>'+fmt(a.m/Math.min(a.s,VAULT*3600)*60)+'</b><span>per minute</span></div><div><i>👥</i><b>'+maxGuests()+'</b><span>max guests</span></div></div>'
   +'<div class="vb"><i style="width:'+Math.max(5,p)+'%"></i><span>'+(full?'VAULT FULL':'Vault '+Math.floor(p)+'% full')+'</span></div>'
   +'<p class="full">'+(full?'The vault holds '+VAULT+' hours of earnings. Come back sooner to earn more!':'The vault holds up to '+VAULT+' hours of earnings.')+'</p>'+awayNext(a.m)+'</div><button type="button">COLLECT</button></div>';
  document.body.appendChild(e);__more(e.querySelector('.scr'));
  e.querySelector('button').onclick=takeAway;
  // znesek se prešteje navzgor
  const n=e.querySelector('.sum'),t0=performance.now();
  (function tick(){if(!n.isConnected)return;const k=Math.min(1,(performance.now()-t0)/1100);n.textContent='💵 '+fmt(a.m*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);})();
}
function takeAway(){
  const e=$('away');if(e)e.remove();
  if(!S.away)return;
  S.money+=S.away.m;const m=S.away.m;S.away=null;save();sfx('coin');toast('+💵 '+fmt(m));
  for(let k=0;k<26;k++)parts.push({k:'coin',sx:W/2+(Math.random()-.5)*150,sy:H*.55+(Math.random()-.5)*60,t:0,dur:.7+Math.random()*.35,delay:k*.035,off:(Math.random()-.5)*130});
}
// ob zagonu odigra zadnjo minuto in pol, da casino ni prazen; denar in čas ostaneta nespremenjena
function warmUp(){
  if(!S.open||!builtIdx().length)return;
  const k=[S.money,S.serv,S.legT,S.piles.slice()],t=performance.now();
  S.legT=1e9;saveT=-1e9;
  try{for(let i=0;i<1800&&performance.now()-t<900;i++)update(.05);}
  finally{S.money=k[0];S.serv=k[1];S.legT=k[2];S.piles=k[3];saveT=0;clock=0;}
}
const HELPKEY='parkTycoon_help',VERKEY='parkTycoon_version';
// po posodobitvi enkrat pokaži novosti (novim igralcem ne)
// prvi zagon nove različice: novosti ostanejo na loading zaslonu, dokler igralec ne pritisne PLAY
function showNews(go){
  const seen=()=>{try{localStorage.setItem(VERKEY,VERSION);return localStorage.getItem(VERKEY)===VERSION;}catch(e){return false;}};
  let old=null;try{old=localStorage.getItem(VERKEY);}catch(e){}
  if(old===VERSION||!helpSeen()){seen();go();return;}
  const L=CHANGES.filter((c,k)=>!k||old&&newer(c.v,old)).slice(0,6); // tudi izpuščene različice
  splash.hold("What's new in "+VERTXT,'',[['PLAY',()=>{seen();splash.resume();go();}]],[].concat(...L.map(c=>c.t)).slice(0,10).map(fixTxt),CHANGES[0].m,BYDEVS(DEVS));
}
// gumb za Discord v kotu: napis se po nekaj sekundah skrči v ikono; med dogodki in lovom na avto ga ni, da ni v napoto
$('dcb').insertAdjacentHTML('afterbegin',DCPIC);$('dcb').addEventListener('click',()=>openUrl(DISCORD));
let dcT=0;function dcHud(){const b=$('dcb');b.classList.toggle('off',!!(ev||leg));if(!dcT&&booted&&!busy()&&!panel)dcT=setTimeout(()=>b.classList.add('min'),8000);}
function questBtn(){document.body.classList.toggle('newbie',!helpSeen());}
function helpSeen(){try{return !!localStorage.getItem(HELPKEY);}catch(e){return false;}}
function openHelp(){endDrag();$('hnow').textContent=questInfo()[1];const e=$('help');e.classList.add('on');const z=e.querySelector('.scr');z.scrollTop=0;__more(z);}
function closeHelp(){$('help').classList.remove('on');try{localStorage.setItem(HELPKEY,'1');}catch(e){}questBtn();}
$('qbtn').addEventListener('click',openHelp);
$('quest').addEventListener('click',openHelp);
$('hclose').addEventListener('click',closeHelp);
$('help').addEventListener('click',e=>{if(e.target===$('help'))closeHelp();});
// en gumb za vse: meni se zapre ob izbiri
function openMenu(){endDrag();if(leg||airCam)freeCam();$('menu').classList.add('on');menuInfo();hud();}
function closeMenu(){$('menu').classList.remove('on');}
$('gear').addEventListener('click',openMenu);$('mclose').addEventListener('click',closeMenu);
$('menu').addEventListener('click',e=>{if(e.target===$('menu')||e.target.closest('.mg button,#nextw'))closeMenu();},true);
$('bSet').addEventListener('click',()=>openPanel({t:'set'}));$('bAir').addEventListener('click',()=>openPanel({t:'air'}));$('bBus').addEventListener('click',()=>openPanel({t:'bus'}));$('collb').addEventListener('click',e=>{if(e.target.dataset.bus){if(!buyBus())toast('Need 💵 '+fmt(busCost(S.bus)));coll.sel=null;collHud();}});$('bPark').addEventListener('click',()=>openPanel({t:'park'}));
function menuInfo(){const e=$('mnews'),t=nextUpd();e.textContent=t;e.style.display=t?'block':'none';}
$('coinbar').addEventListener('click',()=>openPanel({t:'shop'}));

// ---------- vodeni začetek ----------
// Korak: t naslov, d besedilo, el element ali at() točka na zemljevidu [x,y,z,polmer]; do() pomeni, da mora igralec to narediti sam (tap je dotik na zemljevidu).
let tut=null;
const roomAt=i=>()=>[SLOTS[i].cx,SLOTS[i].cy,.4,112];
const TUT=[
  {ic:'🎩',t:'Welcome, boss!',d:'This empty building is yours. Let us turn it into the best casino in the world. I will show you how.',b:'Let\'s go'},
  {ic:'🚪',t:'Open the casino',d:'Tap the gate. It costs 💵 '+GATE_PRICE+'.',at:()=>[10,20.6,1.5,84],tap:()=>{const p=getPads().find(q=>q.kind==='gate');if(p){completePad(p);save();}},do:()=>S.open},
  {ic:'🌿',t:'Clear a room',d:'This room is full of junk. Tap it to clean it up.',at:roomAt(0),tap:()=>tapSlot(0),do:()=>S.slots[0].built||clearedCount(0)>=2},
  {ic:'🎰',t:'Build your first room',d:()=>'The room is clean. Tap it again to build slot machines for 💵 '+fmt(TYPES.carousel.cost)+'.',at:roomAt(0),tap:()=>tapSlot(0),do:()=>S.slots[0].built},
  {ic:'💃',t:'Guests make you money',d:'Guests come in, play and pay. The cash goes straight to you, even while you are away.',at:roomAt(0)},
  {ic:'👆',t:'Open the room',d:'Better rooms earn more. Tap the slot machines to see the room.',at:roomAt(0),tap:()=>tapSlot(0),do:()=>S.slots[0].level>1||(panel&&panel.t==='room'),pre:()=>{S.money=Math.max(S.money,upCost(SLOTS[0].type,S.slots[0].level));}},
  {ic:'⬆️',t:'Upgrade it',d:'Tap UPGRADE. A higher level earns more, and the room looks better at some levels.',el:'#panel [data-a="up1"]',do:()=>S.slots[0].level>1,pre:()=>{if(!panel||panel.t!=='room')openPanel({t:'room',i:0});},end:()=>closePanel()},
  {ic:'🏗️',t:'Build more rooms',d:'Clear and build the other rooms the same way. Some open only when you reach a higher level.',at:roomAt(1)},
  {ic:'⭐',t:'Your level',d:'Building, upgrading and missions fill this bar. A higher level opens new rooms.',el:'#lvl',all:1},
  {ic:'💵',t:'Your cash',d:'You build and upgrade with this. The small box below shows guests inside and the most that fit.',el:'#cashwrap',all:1},
  {ic:'📈',t:'Income',d:'How much your casino really earns every minute.',el:'#incbar',all:1},
  {ic:'🪙',t:'Chips',d:'You win chips in missions. Tap here to spend them on boosts and cash.',el:'#coinbar',all:1},
  {ic:'☰',t:'Menu',d:'Everything else is behind this one button. A red number means something is waiting for you.',el:'#gear',all:1},
  {ic:'📈',t:'Statistics',d:'See where your money comes from.',el:'#bSt',menu:1,all:1},
  {ic:'📋',t:'Missions',d:'Finish missions and collect chips. A red number means a reward is waiting.',el:'#bMi',menu:1,all:1},
  {ic:'🏎️',t:'Car collection',d:'Legendary cars drive past every few minutes. Tap one on the road to win cash and add it here.',el:'#bCar',menu:1,all:1},
  {ic:'🎁',t:'Rewards',d:'Collect a free gift every day and spin the lucky wheel every '+SPINH+' hours.',el:'#gift',menu:1,all:1},
  {ic:'📣',t:'Marketing',d:'Pay for a campaign to bring more guests for a while.',el:'#bMk',menu:1,all:1},
  {ic:'📍',t:'Worlds',d:'When all rooms, both parking lots, the garage and the VIP airstrip are at the top level, you can move to a new and harder world here.',el:'#bLo',menu:1,all:1},
  {ic:'🏠',t:'Rooms',d:'A list of all rooms and the level that opens them.',el:'#bFl',menu:1,all:1},
  {ic:'⚡',t:'Double income',d:'Tap this for 30 seconds of double income. Then it needs time to recharge.',el:'#boost',menu:1,all:1},
  {ic:'🛎️',t:'Services',d:'Raise the ticket price so guests pay more at the entrance.',el:'#mgr',menu:1,all:1},
  {ic:'🅿️',t:'Parking',d:'More parking means more guests. Build the garage, then expand the lot. Later you can build a second one across the street.',at:()=>[(LOT.x0+LOT.x1)/2,(LOT.y0+LOT.y1)/2,.2,150],all:1},
  {ic:'✈️',t:'VIP airstrip',d:'Build a runway later. VIPs land in golden planes and bring cash.',el:'#bAir',menu:1,all:1},
  {ic:'⚙️',t:'Settings',d:'Sound, reminders and this tutorial are here.',el:'#bSet',menu:1,all:1},
  {ic:'🏆',t:'You are ready!',d:'Drag to look around and pinch to zoom. Build all rooms, upgrade them to the top and move on to the next world. Good luck!',b:'Play',cam:()=>[CAM0[0],CAM0[1],0],all:1}
];
function startTut(){
  if(tut)return;closeMenu();closePanel();endDrag();$('help').classList.remove('on');
  // kdor že igra, dobi samo ogled gumbov
  const fresh=S.world===1&&S.slots.every((s,i)=>!s.built||i===0)&&S.slots[0].level<2,o=document.createElement('div');
  o.id='tut';o.setAttribute('role','dialog');o.setAttribute('aria-label','Tutorial');
  o.innerHTML='<div class="s"></div><div class="s"></div><div class="s"></div><div class="s"></div><div class="cov"></div><div class="ring"></div><div class="hand">👆</div>'
   +'<div class="bub"><div class="row"><div class="ico"></div><div><h3></h3><p></p></div></div><div class="ft"><button type="button" class="skip">Skip</button><span></span><button type="button" class="next"></button></div></div>';
  document.body.appendChild(o);document.body.classList.add('tut');
  tut={i:-1,steps:TUT.filter(s=>fresh||s.all),o:o,q:c=>o.querySelector(c),sh:[...o.querySelectorAll('.s')]};
  tut.q('.skip').onclick=endTut;// dotik, ki je končal prejšnji korak, ne sme preskočiti še naslednjega
  tut.q('.next').onclick=tut.q('.cov').onclick=()=>{if(Date.now()-tut.t0<350)return;const s=tut.steps[tut.i];if(s.tap)s.tap();else nextTut();};
  nextTut();
}
function endTut(){
  if(!tut)return;tut.o.remove();tut=null;document.body.classList.remove('tut');closeMenu();closePanel();endDrag();
  try{localStorage.setItem(HELPKEY,'1');}catch(e){}questBtn();
  if(!S.open)toast('Tap the gate to open the casino!');
}
function nextTut(){
  const old=tut.steps[tut.i];if(old&&old.end)old.end();
  do{tut.i++;}while(tut.i<tut.steps.length&&tut.steps[tut.i].do&&tut.steps[tut.i].do());
  if(tut.i>=tut.steps.length){endTut();return;}
  tut.t0=Date.now();
  const s=tut.steps[tut.i];endDrag();if(s.pre)s.pre();$('menu').classList.toggle('on',!!s.menu);
  if(s.el){const e=document.querySelector(s.el);if(e&&(panel||s.menu))e.scrollIntoView({block:'center'});}
  tut.q('.ico').textContent=s.ic;tut.q('h3').textContent=s.t;tut.q('p').textContent=typeof s.d==='function'?s.d():s.d;
  tut.q('.ft span').textContent=(tut.i+1)+' / '+tut.steps.length;
  const n=tut.q('.next');n.textContent=s.b||'Next';n.style.display=s.do?'none':'';
  tut.q('.hand').style.display=s.do?'':'none';tut.q('.cov').style.display=s.do&&!s.tap?'none':'';
  tut.q('.skip').style.visibility=tut.i===tut.steps.length-1?'hidden':'';
  tutPlace();
}
// pogled se zapelje do točke, o kateri govori korak
function tutCam(dt){
  if(!tut)return;const s=tut.steps[tut.i];if(!s.at&&!s.cam)return;
  const a=(s.at||s.cam)(),p=P(a[0],a[1],a[2]),yy=H*(H<620?.29:.42),k=Math.min(1,dt*7);
  cam.x+=(W/2-p[0]*cam.z-cam.x)*k;cam.y+=(yy-p[1]*cam.z-cam.y)*k;
}
function tutPlace(){
  if(!tut)return;
  let s=tut.steps[tut.i];if(s.do&&s.do()){nextTut();if(!tut)return;s=tut.steps[tut.i];}
  let b=null;const w=innerWidth,h=innerHeight,px=(e,l,t,q,u)=>{e.style.left=l+'px';e.style.top=t+'px';e.style.width=Math.max(0,q)+'px';e.style.height=Math.max(0,u)+'px';};
  if(s.el){const e=document.querySelector(s.el);if(e){const q=e.getBoundingClientRect();if(q.width)b=[q.left-6,q.top-6,q.right+6,q.bottom+6];}}
  else if(s.at){const a=s.at(),q=toScreen(a[0],a[1],a[2]),m=Math.min(a[3]*cam.z,h<480?w*.17:999);b=[q[0]-m,q[1]-m*.85,q[0]+m,q[1]+m*.85];}
  const on=!!b;b=b?[Math.max(2,b[0]),Math.max(2,b[1]),Math.min(w-2,b[2]),Math.min(h-2,b[3])]:[0,0,0,0];
  const bw=b[2]-b[0],bh=b[3]-b[1];
  px(tut.sh[0],0,0,w,b[1]);px(tut.sh[1],0,b[3],w,h-b[3]);px(tut.sh[2],0,b[1],b[0],bh);px(tut.sh[3],b[2],b[1],w-b[2],bh);
  const ring=tut.q('.ring'),hand=tut.q('.hand'),bub=tut.q('.bub');
  ring.style.visibility=on?'':'hidden';px(ring,b[0],b[1],bw,bh);px(tut.q('.cov'),b[0],b[1],bw,bh);
  const hs=!!s.do&&on;hand.style.left=clamp((b[0]+b[2])/2-26,0,w-52)+'px';hand.style.top=(b[3]-(bh>90?46:12))+'px';hand.style.visibility=on?'':'hidden';
  // na nizkem ležečem zaslonu gre oblaček ob stran
  const side=on&&h<480&&b[3]>h*.4&&b[1]<h*.7,lf=b[0]>w-b[2];
  bub.style.left=side&&!lf?b[2]+14+'px':'';bub.style.right=side&&lf?w-b[0]+14+'px':'';
  const v=bub.offsetHeight,below=b[3]+(hs&&bh<=90?52:14),y=!on||side?(h-v)/2:below+v<h-10?below:b[1]-v-14;
  bub.style.top=clamp(y,8,Math.max(8,h-v-8))+'px';
}

// klici iz aplikacije: gumb nazaj (vrne true, če je kaj zaprl) in pripravljena posodobitev
// ---------- obvestila na telefonu (samo v aplikaciji; most je window.App) ----------
const NOTEKEY='parkTycoon_note2',APKURL='https://github.com/lutalica773/lucky-casino-tycoon/releases/download/latest/LuckyCasinoTycoon.apk';
const inApp=()=>!!window.App||/; wv\)/.test(navigator.userAgent);
// on, off, blocked (telefon jih ne dovoli) ali old (nameščena je starejša aplikacija brez novih obvestil)
function noteState(){try{return window.App&&window.App.notifyState?String(window.App.notifyState()):'old';}catch(e){return 'old';}}
function tapNote(){const q=noteState();if(q==='old')location.href=APKURL;else if(q==='blocked')try{window.App.notifySettings();}catch(e){}else setNote(q!=='on');}
function setNote(on){try{window.App.setNotify(on);}catch(e){}}
// enkrat vpraša, ko igralec že igra in ni odprto nič drugega
function askNote(){
  if(!inApp()||!S.open||panel||leg||busy())return;
  const q=noteState();if(q==='on')return;
  try{if(localStorage.getItem(NOTEKEY))return;localStorage.setItem(NOTEKEY,'1');}catch(e){return;}
  if(q==='old')confirmBox('Get reminders?','Reminders about your cash and legendary cars need the new app version. Download it and install it over this one. Your progress stays.','Download',tapNote);
  else confirmBox('Get reminders?','We can tell you when your vault is filling up or a legendary car is near your casino. A few messages at most, never at night. You can turn them off in Settings.','Turn on',()=>setNote(true),()=>setNote(false));
}
setInterval(()=>{if(S&&clock>25)askNote();},5000);
$('collx').addEventListener('click',()=>closeColl());
window.__back=()=>{
  if($('evd')&&!evUi()){const b=$('evd').querySelector('button:not([disabled])');if(b)b.click();return true;}
  if($('away')&&!$('confirm')){takeAway();return true;}
  if(tut&&!$('confirm'))return false;
  if($('menu').classList.contains('on')&&!$('confirm')){closeMenu();return true;}
  const o=$('confirm')||$('report');
  if(o){o.remove();return true;}
  if($('help').classList.contains('on')){closeHelp();return true;}
  if(panel){closePanel();return true;}
  if(coll.on){closeColl();return true;}
  return false;
};
// ---------- dogodki: veliki rop, zvezdnik v mestu, izpad elektrike ----------
// Stanje ev živi le med igranjem; shrani se samo čas do naslednjega (S.evT), zaporedna številka (S.evN) in morebitni obljubljeni dogodek (S.evNext).
const EVON=true,EVS=['heist','star','dark'],EVGAP=1200;
const evUi=()=>!!(panel||$('tut')||$('away')||$('confirm')||$('report')||$('splash')||$('menu').classList.contains('on')||$('help').classList.contains('on'));
const evBusy=()=>!!ev&&(ev.ph!=='leave'||ev.road),evRoad=()=>!!ev&&ev.road; // road: cesta je zaprta za običajne avte
const evPlay=()=>!!ev&&(ev.ph==='flee'||ev.ph==='play'||ev.ph==='find'),evDark=()=>!!ev&&ev.k==='dark'&&ev.ph==='find';
function startEv(k){
  ev={k:k,ph:'wait',t:0,idle:0,vs:[],ps:[],fx:[],road:k!=='dark',free:false,home:null,dark:0};
  S.evN++;S.evNext='';S.evT=EVGAP+Math.random()*300;
  if(k==='dark'){ev.ph='ask';sfx('down');darkAsk();}
  save();
}
function evClear(){ev=null;const d=$('evd');if(d)d.remove();evBar('');$('evk').classList.remove('on');}
function evEnd(){if(ev&&ev.home&&!ev.free)legCam=ev.home;evClear();}
function evBar(t){const e=$('evb');if(e.textContent!==t)e.textContent=t;e.classList.toggle('on',!!t);}
// obrazi v pogovornih oknih
function evFace(k){
  const q={boss:['#e8b48a','#4a2c1a','#a3182f'],guard:['#c98f62','#1b2740','#23355c'],star:['#f2c6a0','#e0409a','#3b1d66'],tech:['#e0a87c','#5a3a20','#e8742a']}[k],s=q[0];
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="'+{boss:'#f6d98a',guard:'#a9c4ee',star:'#ffc2e4',tech:'#ffe08a'}[k]+'"/><path d="M14 100q2-30 24-32h24q22 2 24 32z" fill="'+q[2]+'"/><path d="M42 58h16v12l-8 8-8-8z" fill="'+s+'"/>'
   +(k==='star'?'<path d="M25 44q-3-32 25-32t25 32q3 22-5 30H30q-8-8-5-30z" fill="'+q[1]+'"/>':'')
   +'<ellipse cx="50" cy="43" rx="19" ry="23" fill="'+s+'"/>'
   +(k==='star'?'<path d="M30 36q4-20 20-20t20 20q-12-10-22-9t-18 9z" fill="'+q[1]+'"/><rect x="32" y="37" width="16" height="11" rx="5" fill="#20162e"/><rect x="52" y="37" width="16" height="11" rx="5" fill="#20162e"/><path d="M46 41h8" stroke="#20162e" stroke-width="3"/><path d="M36 40l5-1M56 40l5-1" stroke="#fff" stroke-width="2" opacity=".7"/>'
     :'<circle cx="42" cy="43" r="2.6" fill="#22190f"/><circle cx="58" cy="43" r="2.6" fill="#22190f"/><path d="M37 36q5-3 9 0M54 36q5-3 9 0" stroke="'+q[1]+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
   +(k==='boss'?'<path d="M30 38q-1-22 20-22t20 22q-6-12-20-12t-20 12z" fill="'+q[1]+'"/><path d="M50 78l-11-6v12zM50 78l11-6v12z" fill="#1c1420"/>':'')
   +(k==='guard'?'<path d="M28 31q2-17 22-17t22 17z" fill="'+q[1]+'"/><path d="M26 31h48l3 6q-27-7-54 0z" fill="#0f1728"/><path d="M50 17l2.2 4.4 4.8.7-3.5 3.4.9 4.8-4.4-2.3-4.4 2.3.9-4.8-3.5-3.4 4.8-.7z" fill="#ffd23f"/><path d="M26 84h12v10H26z" fill="#ffd23f"/>':'')
   +(k==='tech'?'<path d="M28 33q0-21 22-21t22 21z" fill="#ffc81e"/><path d="M24 32h52v5H24z" fill="#e0a500"/><path d="M36 70l6 30h-7l-7-29zM64 70l-6 30h7l7-29z" fill="#fff3a0"/>':'')
   +'<path d="M43 54q7 '+(k==='boss'?'-4':'6')+' 14 0" stroke="#8a3a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>';
}
// okno, v katerem nekdo govori; btns: [napis, dejanje]; gumb nazaj izbere prvega
function evTalk(who,name,text,btns,html){
  let d=$('evd');if(d)d.remove();endDrag();d=document.createElement('div');d.id='evd';ev.idle=0;
  d.innerHTML='<div class="eb" role="dialog"><div class="et">'+evFace(who)+'<div><b></b><p></p></div></div><div class="scr">'+(html||'')+'</div><div class="ec"></div></div>';
  d.querySelector('b').textContent=name;const p=d.querySelector('p');p.setAttribute('aria-label',text);
  // besedilo se izpisuje, kot da oseba govori; dotik ga pokaže v celoti; neviden preostanek drži velikost okna
  const a=document.createElement('span'),z=document.createElement('span');z.style.visibility='hidden';p.append(a,z);let n=0;
  const put=()=>{a.textContent=text.slice(0,n);z.textContent=text.slice(n);};put();
  const h=setInterval(()=>{if(!d.isConnected||n>=text.length){clearInterval(h);return;}n+=2;put();},28);
  d.querySelector('.et').onclick=()=>{n=text.length;put();};
  btns.forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q[0];b.onclick=()=>{d.remove();q[1]();};d.querySelector('.ec').appendChild(b);});
  document.body.appendChild(d);__more(d.querySelector('.scr'));return d;
}
// ----- vozila in osebe dogodka -----
function evCar(x,d,k,col,to,max,kind){const c=newCar(col,k,-2);c.x=x;c.y=LANE_W;c.d=d;c.a=d<0?Math.PI:0;c.to=to;c.max=max;c.kind=kind;c.state='ambient';c.v=max*.8;ev.vs.push(c);return c;}
function evDrive(c,dt){
  const D=(c.to-c.x)*c.d,vt=D<=.02?0:Math.min(c.max,Math.sqrt(9*D));
  c.brake=vt<c.v-.05;c.v=vt>c.v?Math.min(vt,c.v+4.5*dt):Math.max(vt,c.v-11*dt);
  c.x+=c.d*Math.min(c.v*dt,Math.max(0,D));if(c.v>.02)rollCar(c,dt);return c.v<.05;
}
function evWalk(a,dt){ // true, ko je na cilju
  if(a.wait>0){a.wait-=dt;return false;}
  const w=a.path&&a.path[0];if(!w)return true;
  const dx=w[0]-a.x,dy=w[1]-a.y,q=Math.hypot(dx,dy),s=a.spd*dt;
  if(q<=s){a.x=w[0];a.y=w[1];a.path.shift();}else{heading(a,null);a.x+=dx/q*s;a.y+=dy/q*s;}
  return !a.path.length;
}
const evGone=c=>c.x<viewL(LANE_W)-2;
function evWaitRoad(dt){ // počaka, da zadnji avti zapustijo cesto
  if(zeb.ph===0&&!cars.some(c=>moving(c)&&c.y>22.6&&c.y<27.7&&c.x>-14&&c.x<38))return true;
  if(ev.t>70){S.evT=120;evEnd();}
  return false;
}
// ----- veliki rop -----
const GUARDS=[
  {n:'Bob & Sons',ic:'🚲',d:'Cheap and a bit slow. They stop the van if you catch 3 robbers.',need:3,cost:()=>0,chips:0},
  {n:'Iron Shield',ic:'🛡️',d:'A well trained team. They stop the van if you catch 2 robbers.',need:2,cost:()=>cashPack(3),chips:0},
  {n:'Royal Guard',ic:'🦅',d:'The best in town. They always stop the van.',need:0,cost:()=>0,chips:4}
];
const robOut=()=>ev.ps.filter(r=>!r.got&&!r.in),robGot=()=>ev.ps.filter(r=>r.got).length;
function heistStep(dt){
  const ph=ev.ph,van=ev.van;
  if(ph==='wait'){
    if(!evWaitRoad(dt)||!ev)return;
    ev.van=evCar(fromEast(LANE_W),-1,11,'#2b2f38',13,7,'van');ev.ph='van';evBar('👀 Who is that?');
  }else if(ph==='van'){
    if(van.v<.05&&van.x<13.1){ev.ph='enter';ev.ps=[0,1,2,3].map(i=>({x:12.5+i*.25,y:23.55,i:i,o:(i-1.5),col:['#23262f','#30303a','#1f2b33','#33262c'][i],pants:'#15171d',skin:SKIN[i%SKIN.length],hair:'#111',hat:'#14161c',spd:2.3,ph:i,wait:i*.45,path:[[11.2+i*.1,22.9],[9.9+(i-1.5)*.3,22.3],[9.75+(i-1.5)*.55,19.9+(i&1)*.6]]}));}
  }else if(ph==='enter'){
    if(ev.ps.map(r=>evWalk(r,dt)).every(x=>x)){ev.ph='ask';sfx('siren');evBar('🚨 Robbery!');heistAsk();}
  }else if(ph==='run'){
    if(ev.ps.map(r=>evWalk(r,dt)).every(x=>x)){ev.ph='crack';ev.t=0;ev.ps.forEach(r=>{r.look={back:true,sg:-1};});evBar('🔓 They are opening the safe!');}
  }else if(ph==='crack'){
    if((ev.sn=(ev.sn||0)-dt)<0){ev.sn=.45;sfx('no');}
    if(ev.t>4){ev.ph='flee';ev.t=0;ev.open=true;sfx('siren');ev.ps.forEach(r=>{r.bag=true;r.spd=1.95+r.i*.07;r.wait=[0,1.1,.5,1.6][r.i];r.path=[[9.75+r.o*.85,4.2+r.i*.3],[9.75+r.o*.85,18.6],[9.8+r.o*.3,21],[10.1+r.o*.2,22.4],[12.6,23.5]];});}
  }else if(ph==='flee'){
    ev.ps.forEach(r=>{if(r.got||r.in)return;if(evWalk(r,dt)){r.in=true;sfx('tap');}});
    evBar('👆 Tap the robbers! '+robGot()+' of 4 caught');
    if(!ev.sec&&ev.ps.some(r=>!r.got&&r.y>12||r.got)&&ev.t>5){ev.sec=evCar(fromEast(LANE_W),-1,1,'#1d2a44',16,7.5,'sec');ev.pol=evCar(fromEast(LANE_W)+3.4,-1,0,'#f4f6fa',18.5,7.5,'pol');}
    evSiren(dt);
    if(!robOut().length&&ev.sec){ev.stop=robGot()>=ev.g.need;ev.ph='chase';ev.t=0;
      van.to=ev.stop?-4.6:-90;van.max=7.5;ev.sec.to=ev.stop?-1.8:-90;ev.pol.to=ev.stop?.9:-90;ev.sec.max=ev.pol.max=ev.stop?7.6:6.6;
      if(ev.stop){const b=evCar(fromWest(LANE_W),1,0,'#f4f6fa',-8.2,7,'pol');b.v=2;}
      evBar('🚓 The chase is on!');}
  }else if(ph==='chase'){
    evSiren(dt);
    // ujete odpeljejo varnostniki
    if(!ev.esc){ev.esc=[];ev.ps.forEach(r=>{if(r.got)ev.esc.push({x:10,y:21.2,r:r,col:'#23355c',pants:'#1b2336',skin:SKIN[1],hair:'#222',hat:'#1b2740',spd:3,ph:r.i,path:[[9.8,19],[r.x+.5,r.y+.1]]});});}
    ev.esc.forEach(g=>evWalk(g,dt));
    if(ev.stop){if(van.v<.05&&ev.t>2&&(ev.pol.v<.05||ev.t>12)){ev.ph='bust';ev.t=0;sfx('level');evBar('🚔 Busted!');
      ev.bu=ev.ps.filter(r=>r.in).concat({i:4,col:'#3a3030',pants:'#15171d',skin:SKIN[2],hair:'#111',hat:'#14161c',ph:0});ev.bu.forEach((r,k)=>{r.got=r.bust=true;r.in=r.bag=false;r.x=-5.6+k*.55;r.y=23.35+(k&1)*.12;r.look={back:false,sg:1};});}}
    else if(ev.t>2&&evGone(van)||ev.t>12)heistDone();
  }else if(ph==='bust'){evSiren(dt);if(ev.t>3.2)heistDone();}
}
function evSiren(dt){if((ev.sn=(ev.sn||0)-dt)<0){ev.sn=1.3;sfx('siren');}}
function heistAsk(){
  evTalk('boss','Casino manager','Oh no, robbers! They are running into the casino! What do we do now? We have no security! Can you get us some, please? Hurry!',[['🔎 FIND SECURITY',heistHire]]);
}
function heistHire(){
  const can=g=>S.money>=g.cost()&&S.chips>=g.chips;
  const d=evTalk('boss','Casino manager','These three can be here in a minute. Who do we call?',[],GUARDS.map((g,i)=>'<div class="eg"><i>'+g.ic+'</i><div><b>'+g.n+'</b><span>'+g.d+'</span></div><button type="button" data-g="'+i+'"'+(can(g)?'':' disabled')+'>'+(g.chips?'🪙 '+g.chips:g.cost()?'💵 '+fmt(g.cost()):'FREE')+'</button></div>').join(''));
  d.querySelectorAll('[data-g]').forEach(b=>{b.onclick=()=>{const g=GUARDS[+b.dataset.g];if(!can(g))return;S.money-=g.cost();S.chips-=g.chips;ev.g=g;sfx('coin');save();d.remove();heistTalk();};});
}
function heistTalk(){
  evTalk('guard',ev.g.n,'Thank you for trusting us! We are already on our way and the police are right behind us. Slow the robbers down: tap them when they run out with the bags!',[['🚨 GO, GO, GO!',()=>{
    ev.ph='run';ev.t=0;sfx('siren');evBar('🏃 They are running to the safe!');
    ev.ps.forEach(r=>{r.spd=3.1;r.wait=r.i*.2;r.path=[[9.75+r.o*.6,15],[9.6+r.o*.5,4],[8.45+r.o*.42,1.95+(r.i&1)*.25]];});}]]);
}
function heistTap(px,py){
  let b=null,bd=1e9;robOut().forEach(r=>{const p=P(r.x,r.y,.4),d=Math.hypot(cam.x+p[0]*cam.z-px,cam.y+p[1]*cam.z-py);if(d<bd){bd=d;b=r;}});
  if(!b||bd>Math.max(44,34*cam.z))return;
  b.got=true;b.bag=false;b.path=[];b.look={back:false,sg:1};fxBurst(b.x,b.y,24);spawnCoins(b.x,b.y,10);sfx('coin');
}
function heistDone(){
  const n=ev.stop?4:robGot(),m=n*cashPack(3),c=ev.stop?3:0;ev.ph='done';evBar('');
  S.money+=m;S.chips+=c;save();
  const gift=m||c?'<div class="er">'+(m?'<span>💵 '+fmt(m)+'</span>':'')+(c?'<span>🪙 '+c+'</span>':'')+'</div>':'';
  evTalk(ev.stop?'guard':'boss',ev.stop?ev.g.n:'Casino manager',ev.stop?'We stopped the van and the police have them all! Every bag is back in the safe. The bank thanks you with this reward.'
    :n?'The van got away, but you saved '+n+(n>1?' bags':' bag')+'! The insurance covers the rest, so your own cash is safe. Here is your reward.':'They got away with all the bags... The insurance covers it, so your own cash is safe. We will be faster next time!',[[ev.stop?'GREAT!':'OK',evLeave]],gift);
}
// ----- zvezdnik v mestu -----
const STARS=['Stella Nova','Ruby Diamond','Lola Fontane','Gigi Star'],WANTS=[['🍹','Drink'],['🎰','Game'],['📸','Photo'],['🍔','Food']],STARN=8;
const STAGE=[[9.8,17],[9,14.2],[10.8,12],[9.2,9.6],[10.8,7.4],[9.6,5.2]];
function starStep(dt){
  const ph=ev.ph;
  if(ph==='wait'){
    if(!evWaitRoad(dt)||!ev)return;
    ev.name=STARS[Math.floor(Math.random()*STARS.length)];ev.limo=evCar(fromEast(LANE_W),-1,4,'#1d1f27',12.4,6,'limo');ev.ph='limo';evBar('🎬 A limousine is coming...');
  }else if(ph==='limo'){
    if(ev.limo.v<.05&&ev.limo.x<12.5){
      const pap=(i,x,y)=>({x:11.9,y:23.5,pap:true,col:['#4a5a3a','#6a4a3a','#3a4a6a'][i],pants:'#2a2a30',skin:SKIN[i%SKIN.length],hair:HAIR[i%HAIR.length],spd:2.6,ph:i,wait:i*.5,path:[[10.2,22.5],[9.8,20.8],[x,y]]});
      ev.ps=[pap(0,8.6,18.6),pap(1,11.2,18.3),pap(2,8.8,15.8)];
      ev.star={x:11.9,y:23.5,star:true,col:'#ff5fb0',pants:'#fff4fb',skin:SKIN[0],hair:'#e0409a',spd:1.7,ph:0,wait:1.9,path:[[10.2,22.5],[9.8,20.8],[9.8,17]]};
      const gd=(i,o)=>({x:11.9,y:23.5,col:'#17181f',pants:'#17181f',skin:SKIN[(i+1)%SKIN.length],hair:'#111',spd:1.7,ph:i,wait:2.4+i*.3,o:o,path:[[10.2,22.5],[9.8+o,20.8],[9.8+o,17.7]]});
      ev.ps.push(ev.star,gd(0,-.8),gd(1,.8));ev.ph='walk';evBar('🌟 '+ev.name+' is here!');sfx('leg');
    }
  }else if(ph==='walk'){
    if(ev.ps.map(a=>evWalk(a,dt)).every(x=>x)){ev.ph='ask';evTalk('star',ev.name,'Hi! What a lovely casino! I am in a hurry, so be quick: look at the bubble above my head and tap what I want. Make me happy and I will tell everyone about this place!',[['⭐ LET\'S GO!',()=>{ev.ph='play';ev.n=0;ev.score=0;ev.last=-1;starNext();}]]);}
  }else if(ph==='play'){
    ev.ps.forEach(a=>evWalk(a,dt));ev.wt-=dt;
    $('evk').querySelector('.tm i').style.transform='scaleX('+clamp(ev.wt/ev.wm,0,1)+')';
    if(ev.wt<=0)starPick(-1);
  }
}
function starNext(){
  if(ev.n>=STARN){starDone();return;}
  let w;do w=Math.floor(Math.random()*4);while(w===ev.last);ev.want=ev.last=w;ev.wm=ev.wt=Math.max(2.6,5-ev.n*.3);
  $('evk').classList.add('on');evBar('🌟 Request '+(ev.n+1)+' of '+STARN+'   ❤️ '+ev.score);
  const q=STAGE[ev.n%STAGE.length];ev.star.path=[q.slice()];ev.ps.forEach(a=>{if(a.o)a.path=[[q[0]+a.o,q[1]+.7]];});
}
function starPick(k){
  if(!ev||ev.ph!=='play'||evUi())return;
  const good=k===ev.want;ev.n++;if(good)ev.score++;
  ev.fx.push({x:ev.star.x,y:ev.star.y,t:0,s:good?'❤️':'💔'});sfx(good?'up':'no');starNext();
}
function starDone(){
  const n=ev.score,b=n>=7?12:n>=4?6:2,c=n>=7?3:0;ev.ph='done';evBar('');$('evk').classList.remove('on');
  S.boostUntil=Math.max(Date.now(),S.boostUntil)+b*60000;S.chips+=c;save();sfx('level');
  evTalk('star',ev.name,n>=7?'Wow, that was perfect! This is my new favorite casino, and all my fans will hear about it!':n>=4?'That was fun, thank you! I will post a nice picture of this place.':'Hmm, that was a bit slow. But the red carpet was nice. See you next time!',[['THANK YOU!',evLeave]],
    '<div class="er"><span>❤️ '+n+' of '+STARN+'</span><span>⚡ x2 for '+b+' min</span>'+(c?'<span>🪙 '+c+'</span>':'')+'</div>');
}
// ----- izpad elektrike -----
const FUSEAT=[[7.6,18.1],[12.2,17.2],[9.4,15.2],[7.5,12.5],[12.3,11.3],[10.2,8.8],[7.4,7],[12.3,6.6],[9.4,3.6],[11.8,2.9],[9.3,20.2],[11.2,19.6]],DARKT=60;
function darkAsk(){
  evTalk('tech','Electrician','The casino has no power! The guests are standing in the dark and nothing works. Please help us bring it back: slide your finger over the screen to move the flashlight, and find the 5 fuses!',[['🔦 TURN ON THE FLASHLIGHT',()=>{
    const a=FUSEAT.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    ev.fu=a.slice(0,5).map((q,i)=>({x:q[0],y:q[1],ok:false,h:0,i:i}));ev.ph='find';ev.t=0;ev.lx=W/2;ev.ly=H*.52;}]]);
}
const fuseAt=f=>{const p=P(f.x,f.y,.25);return [cam.x+p[0]*cam.z,cam.y+p[1]*cam.z];};
function darkStep(dt){
  ev.dark=clamp(ev.dark+(ev.ph==='ask'||ev.ph==='find'?dt*3:-dt*1.6),0,1);
  if(ev.ph==='find'){
    const n=ev.fu.filter(f=>f.ok).length,left=Math.max(0,DARKT-ev.t);evBar('🔌 Fuses '+n+' of 5   ⏱ '+Math.ceil(left)+' s');
    if(ev.t>.8)ev.fu.forEach(f=>{if(f.ok)return;const q=fuseAt(f);f.h=Math.hypot(q[0]-ev.lx,q[1]-ev.ly)<30?f.h+dt:0;if(f.h>.22){f.ok=true;fxBurst(f.x,f.y,18);sfx('coin');}});
    if(ev.fu.every(f=>f.ok)||left<=0){ev.took=ev.t;ev.won=ev.fu.every(f=>f.ok);ev.ph='on';ev.t=0;sfx(ev.won?'level':'up');evBar('💡 The lights are back!');}
  }else if(ev.ph==='on'&&ev.t>1.3)darkDone();
}
function darkDone(){
  const fast=ev.won&&ev.took<=25,m=cashPack(fast?10:ev.won?7:2),c=fast?3:0;ev.ph='done';evBar('');S.money+=m;S.chips+=c;save();
  evTalk('tech','Electrician',ev.won?(fast?'Only '+Math.ceil(ev.took)+' seconds! You are faster than any electrician I know.':'You did it! The lights are on and the guests are playing again.')+' Here is a thank you from everyone.':'The emergency generator is running, so the lights are back. Thank you for trying! Next time we will find all the fuses.',[['GREAT!',evLeave]],
    '<div class="er"><span>💵 '+fmt(m)+'</span>'+(c?'<span>🪙 '+c+'</span>':'')+'</div>');
}
// ----- skupno -----
function evLeave(){
  if(!ev)return;ev.ph='leave';ev.t=0;if(ev.home&&!ev.free){legCam=ev.home;ev.home=null;}ev.free=true;evBar('');
  if(ev.k==='heist'){ev.ps=ev.ps.filter(r=>r.got&&!r.bust);ev.bu=null;ev.vs.forEach(c=>{c.d=-1;c.a=Math.PI;c.to=-90;c.max=5.5;});
    ev.ps.forEach(r=>{r.spd=2.2;r.path=[[9.7,20.9],[9.9,22.3],[-40,22.4]];r.wait=.3;});(ev.esc||[]).forEach(g=>{g.spd=2.2;g.wait=0;g.path=[[9.8,20.3],[9.9,22.1],[-40,22.2]];});}
  if(ev.k==='star')ev.ps.forEach((a,i)=>{a.spd=2.3;a.wait=i*.15;a.path=[[9.8,20.8],[10.2,22.5],[11.9,23.4]];});
}
function updateEv(dt){
  if(!ev){
    if(!EVON||!booted||!S.open||tut||document.hidden)return;
    S.evT-=dt;if(S.evT>0)return;S.evT=0;
    if(panel||busy()||leg||legCam||air||pinch||drag.active||!helpSeen()||builtIdx().length<3)return;
    startEv(S.evNext||EVS[S.evN%3]);return;
  }
  if(evUi())return;
  if($('evd')){ev.idle+=dt;if(ev.k==='dark')ev.dark=clamp(ev.dark+(ev.ph==='ask'?dt*3:-dt*3),0,1);
    if(ev.idle>90){if(ev.ph==='done'){$('evd').remove();evLeave();}else evEnd();}return;} // nihče ne odgovori: igra teče naprej
  ev.t+=dt;ev.fx.forEach(f=>f.t+=dt);ev.fx=ev.fx.filter(f=>f.t<1.2);ev.vs.forEach(c=>evDrive(c,dt));
  if(ev.ph==='leave'){
    const far=a=>evWalk(a,dt)||ev.k==='heist'&&a.x<viewL(a.y)-1;ev.ps=ev.ps.filter(a=>!far(a));if(ev.esc)ev.esc=ev.esc.filter(a=>!far(a));
    if(ev.k==='star'&&!ev.ps.length&&ev.limo.to>-50){ev.limo.to=-90;ev.limo.max=5.5;}
    ev.vs=ev.vs.filter(c=>!evGone(c));ev.road=ev.vs.length>0;ev.dark=Math.max(0,ev.dark-dt*2);
    if(!ev.road&&!ev.ps.length&&!(ev.esc||[]).length||ev.t>60)evClear();
    return;
  }
  if(ev.k==='heist')heistStep(dt);else if(ev.k==='star')starStep(dt);else darkStep(dt);
}
// dotik med igro dogodka ne odpira sob
function evTap(px,py){if(!evPlay())return false;if(ev.ph==='flee')heistTap(px,py);return true;}
function evAim(e){if(!evDark())return false;ev.lx=e.clientX;ev.ly=e.clientY-(e.pointerType==='touch'?34:0);return true;} // luč je malo nad prstom, da ga ne zakrije
function followEv(dt){
  if(!ev||ev.free||ev.ph==='wait'||ev.ph==='leave'||drag.active&&!evPlay())return false;
  const cy=legY();if(!ev.home)ev.home={w:screenToWorld(W/2,cy,0),z:cam.z};
  const mid=a=>a.length?[a.reduce((s,r)=>s+r.x,0)/a.length,a.reduce((s,r)=>s+r.y,0)/a.length]:null;let t,z=1.15;
  if(ev.k==='dark'){t=[10.4,11.2];z=clamp((W-60)/640,.38,.95);}
  else if(ev.k==='heist'){const p=ev.ph;t=p==='van'?[clamp(ev.van.x-1,8,20),23]:p==='crack'?[8.8,3]:p==='chase'||p==='bust'||p==='done'&&ev.stop?[clamp(ev.van.x+1,-4,16),23.6]:mid(robOut())||[10,16];}
  else t=ev.ph==='limo'?[clamp(ev.limo.x-1,9,20),22.5]:ev.star?[ev.star.x,ev.star.y]:[10,20];
  const c=screenToWorld(W/2,cy,0),k=1-Math.exp(-dt*3.6);
  if(cam.z===z&&Math.hypot(t[0]-c[0],t[1]-c[1])<.03)return true;
  const x=c[0]+(t[0]-c[0])*k,y=c[1]+(t[1]-c[1])*k;zoomTo(z,k);
  const p=P(x,y,0);cam.x=W/2-p[0]*cam.z;cam.y=cy-p[1]*cam.z;return true;
}
// ----- risanje -----
function drawSafe(open){
  box(8,.45,.95,.75,0,.1,'#3a3f4b');box(8,.45,.95,.75,.1,1.2,'#8f98a8');
  const Y=1.2,q=(a,b,c,d,f,s)=>poly([P(a,Y,b),P(c,Y,b),P(c,Y,d),P(a,Y,d)],f,s,1.4);
  if(open){q(8.08,.18,8.87,1.12,'#15171d');for(let k=0;k<3;k++)q(8.2+k*.2,.18,8.33+k*.2,.34,'#4fae5c');poly([P(8.08,1.2,.18),P(7.75,1.85,.18),P(7.75,1.85,1.12),P(8.08,1.2,1.12)],'#aab3c2','#565e6c',1.4);return;}
  q(8.08,.18,8.87,1.12,'#aab3c2','#565e6c');const p=P(8.47,Y,.68);ctx.fillStyle='#2b303b';ctx.beginPath();ctx.ellipse(p[0],p[1],6,7,0,0,6.3);ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(p[0],p[1],4.2,5,0,0,6.3);ctx.stroke();for(let k=0;k<3;k++){const a=k*Math.PI/3+.3;line([p[0]-Math.cos(a)*4.2,p[1]-Math.sin(a)*5],[p[0]+Math.cos(a)*4.2,p[1]+Math.sin(a)*5],'#ffd23f',1.3);}
}
function drawEvCar(c){
  drawCarC(c);if(c.kind!=='pol'&&c.kind!=='sec')return;
  const M=CARS[c.k],y=c.y+M.w+.012,s=(a,b,z,w,f)=>poly([P(c.x+a,y,z),P(c.x+b,y,z),P(c.x+b,y,z+w),P(c.x+a,y,z+w)],f);
  if(c.kind==='pol'){s(-.56,.56,.2,.09,'#1f4fc0');}else s(-.58,.58,.27,.08,'#ffcf2e');
  const h=c.k===1?.81:.67,on=Math.floor(clock*7)&1,col=c.kind==='pol'?['#ff3a3a','#3a7bff']:['#ffb31e','#ffe08a'];
  box(c.x-.1,c.y-.22,.14,.44,h,h+.05,'#22252d');
  [[-.13,0],[.13,1]].forEach(q=>{const p=P(c.x-.03,c.y+q[0],h+.09),lit=on===q[1];ctx.fillStyle=lit?col[q[1]]:shade(col[q[1]],.45);ctx.beginPath();ctx.ellipse(p[0],p[1],4.6,3.2,0,0,6.3);ctx.fill();
    if(lit){const g=ctx.createRadialGradient(p[0],p[1],1,p[0],p[1],30);g.addColorStop(0,col[q[1]]+'aa');g.addColorStop(1,col[q[1]]+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],30,0,6.3);ctx.fill();}});
}
function drawEvMan(a){
  const walk=!!(a.path&&a.path.length)&&!(a.wait>0),lk=a.look||(a.look={back:true,sg:-1}),rob=a.i!==undefined;
  if(a.star){const p=P(a.x,a.y,0);ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.5);ctx.fillStyle='rgba(255,140,210,.42)';ctx.beginPath();ctx.arc(0,0,17,0,6.3);ctx.fill();ctx.restore();}
  if(rob&&ev.ph==='flee'&&!a.got){const p=P(a.x,a.y,0),q=(clock*1.3+a.i*.2)%1;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.5);ctx.globalAlpha=1-q;ctx.strokeStyle='#ff4a3a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,11+q*17,0,6.3);ctx.stroke();ctx.restore();}
  const p=P(a.x,a.y,0),X=p[0],Y=p[1],sack=()=>{ctx.fillStyle='#b98a4e';ctx.strokeStyle='#6e4a20';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(X-lk.sg*5,Y-15,6.4,7,0,0,6.3);ctx.fill();ctx.stroke();ctx.fillStyle='#2f5a24';ctx.font='bold 9px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',X-lk.sg*5,Y-14.5);};
  if(a.bag&&!lk.back)sack();
  drawFolk(a,a.x,a.y,walk,a.ph,lk);
  if(a.bag&&lk.back)sack();
  if(rob&&!lk.back){ctx.fillStyle='#0d0e12';ctx.fillRect(X-3.5,Y-22.2,7,3);ctx.fillStyle='#fff';ctx.fillRect(X+lk.sg-2.2,Y-21.3,1.5,1.3);ctx.fillRect(X+lk.sg+.7,Y-21.3,1.5,1.3);}
  if(a.got){ctx.lineCap='round';[-1,1].forEach(s=>{line([X+s*4.2,Y-16],[X+s*6.6,Y-26],a.col,2.8);ctx.fillStyle=a.skin;ctx.beginPath();ctx.arc(X+s*6.7,Y-27,1.8,0,6.3);ctx.fill();});ctx.lineCap='butt';}
  if(a.star&&!lk.back){ctx.fillStyle='#1a1226';rr(X+lk.sg-3.9,Y-22.1,7.4,2.8,1.3);ctx.fill();}
  if(a.pap&&!walk&&(ev.ph!=='leave')){ctx.fillStyle='#16181d';ctx.fillRect(X+lk.sg*3-3,Y-20,6,4.4);
    if(Math.sin(clock*9+a.ph*2.3)*Math.sin(clock*3.1+a.ph)>.72){const g=ctx.createRadialGradient(X,Y-18,1,X,Y-18,40);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-18,40,0,6.3);ctx.fill();}}
}
function evItems(add){
  ev.vs.forEach(c=>add(c.x+c.y+.1,()=>drawEvCar(c)));
  ev.ps.forEach(a=>{if(!a.in&&!a.bust&&!(a.wait>0&&a.y>23.3))add(a.x+a.y+.05,()=>drawEvMan(a));});
  (ev.esc||[]).concat(ev.bu||[]).forEach(a=>add(a.x+a.y+.05,()=>drawEvMan(a)));
}
function evText(s,x,y,z,size,dy){const p=P(x,y,z);ctx.font=size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText(s,p[0],p[1]+(dy||0));}
function evTop(){ // oblački in znaki nad glavami
  const near=(x,y,r,s)=>guests.forEach((g,i)=>{if((g.state==='walk'||g.state==='wait')&&g.y<21&&Math.hypot(g.x-x,g.y-y)<r&&(i+Math.floor(clock*1.5))%3)evText(s,g.x,g.y,0,12,-35);});
  if(ev.k==='heist'&&(ev.ph==='ask'||ev.ph==='run'||ev.ph==='flee')){const r=robOut()[0];if(r)near(r.x,r.y,3.4,'😱');}
  if(ev.k==='heist'&&ev.ph==='crack')for(let k=0;k<6;k++){const a=(clock*2+k/6)%1,p=P(8.5,1.2,.6);ctx.fillStyle=k&1?'#fff3a0':'#ff9a2e';ctx.globalAlpha=1-a;ctx.fillRect(p[0]+Math.cos(k*1.9)*a*26-1.5,p[1]+Math.sin(k*2.7)*a*16+a*a*14-1.5,3,3);ctx.globalAlpha=1;}
  if(ev.k==='heist'&&ev.ph==='bust'){const p=P(ev.van.x,ev.van.y,2.6);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(-.08);const s=Math.min(1,ev.t*5);ctx.scale(s,s);ctx.font='900 34px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=8;ctx.strokeStyle='#14224a';ctx.strokeText('BUSTED!',0,0);ctx.fillStyle='#ffe14d';ctx.fillText('BUSTED!',0,0);ctx.restore();}
  if(ev.star&&ev.ph!=='leave')near(ev.star.x,ev.star.y,2.8,'😍');
  if(ev.ph==='play'){const p=P(ev.star.x,ev.star.y,0),x=p[0],y=p[1]-56;ctx.fillStyle='#fff';ctx.strokeStyle='#3b1d66';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x-5,y+16);ctx.lineTo(x,y+25);ctx.lineTo(x+5,y+16);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(x,y,19,0,6.3);ctx.fill();ctx.stroke();ctx.fillRect(x-4,y+14,8,5);evText(WANTS[ev.want][0],ev.star.x,ev.star.y,0,21,-55);}
  ev.fx.forEach(f=>{ctx.globalAlpha=1-f.t/1.2;evText(f.s,f.x,f.y,0,24,-50-f.t*40);ctx.globalAlpha=1;});
}
function drawDark(){ // v slikovnih pikah zaslona, prek cele slike
  if(!(ev.dark>0))return;
  const fl=ev.ph==='on'&&Math.sin(ev.t*38)>0?.35:1,A=.93*ev.dark*fl,on=ev.ph==='find',x=Math.round(on?ev.lx:W/2),y=Math.round(on?ev.ly:H*.52),R=on?78:10;
  const g=ctx.createRadialGradient(x,y,R*.35,x,y,R);g.addColorStop(0,'rgba(255,236,170,'+(on?.1:0)+')');g.addColorStop(.55,on?'rgba(40,34,30,.18)':'rgba(5,7,20,'+A+')');g.addColorStop(1,'rgba(5,7,20,'+A+')');
  ctx.fillStyle=g;ctx.fillRect(x-R,y-R,2*R,2*R); // preliv le ob luči, ostalo je enobarvno
  ctx.fillStyle='rgba(5,7,20,'+A+')';ctx.fillRect(0,0,W,Math.max(0,y-R));ctx.fillRect(0,y+R,W,Math.max(0,H-y-R));ctx.fillRect(0,y-R,Math.max(0,x-R),2*R);ctx.fillRect(x+R,y-R,Math.max(0,W-x-R),2*R);
  if(!on)return;
  ev.fu.forEach(f=>{
    const q=fuseAt(f),d=Math.hypot(q[0]-x,q[1]-y),vis=f.ok?1:clamp(1.5-d/58,0,1),sp=!f.ok&&Math.sin(clock*2.1+f.i*2.4)>.93;
    if(sp&&vis<.3){ctx.fillStyle='rgba(150,210,255,.85)';ctx.beginPath();ctx.arc(q[0],q[1],2.4,0,6.3);ctx.fill();}
    if(vis<=0)return;
    ctx.globalAlpha=vis;ctx.fillStyle=f.ok?'#3fae22':'#d8213b';ctx.strokeStyle='#2b1c00';ctx.lineWidth=2;rr(q[0]-13,q[1]-13,26,26,7);ctx.fill();ctx.stroke();
    ctx.font='16px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2b1c00';ctx.fillText(f.ok?'✔':'⚡',q[0],q[1]+1);ctx.globalAlpha=1;
  });
}
$('evk').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)starPick(+b.dataset.w);});
$('evb').addEventListener('click',()=>{if(ev)ev.free=false;});
// ---------- posodobitve (samo v aplikaciji) ----------
// Nameščajo se same na loading zaslonu in v ozadju; med igranjem le, če igralec izbere takojšnje obvestilo in potrdi. release.json pove, katera različica velja (live)
// in katera pride (next) ob času at; sha je commit z deli igre, zato delo na veji main igralcev ne doseže pred časom.
const VERREF=['main','refs/heads/main','HEAD'],REPORAW='https://raw.githubusercontent.com/lutalica773/lucky-casino-tycoon/',RELAPI='https://api.github.com/repos/lutalica773/lucky-casino-tycoon/contents/game/';
const upd={next:null,ready:null,asked:'',t:-1e9},mono=()=>performance.now(); // mono: prestavljena ura telefona ne ustavi preverjanja
const newer=(a,b)=>{const x=String(a).split('.'),y=String(b).split('.');for(let k=0;k<3;k++){const d=(x[k]|0)-(y[k]|0);if(d)return d>0;}return false;};
const goodRel=q=>!!q&&/^\d+(\.\d+){1,2}$/.test(q.v)&&/^[0-9a-f]{40}$/.test(q.sha);
const relAt=q=>{const t=q&&/^\d+(\.\d+){1,2}$/.test(q.v)?Date.parse(q.at):NaN;return isNaN(t)?0:t;};
const askRel=(u,o)=>fetch(u,Object.assign({cache:'no-store'},o)).then(q=>{if(!q.ok)throw 0;return q.json();});
// raw.githubusercontent.com vsak naslov do 5 minut vrača iz predpomnilnika, API pa ima omejitev na uro: vpraša vse in vzame najnovejše
const newest=f=>Promise.all(VERREF.map(r=>askRel(REPORAW+r+'/game/'+f)).concat(askRel(RELAPI+f+'?ref=main',{headers:{Accept:'application/vnd.github.raw+json'}})).map(p=>Promise.race([p,new Promise((a,b)=>setTimeout(b,12000))]).catch(()=>null))).then(L=>{
  let best=null;L.forEach(q=>{if(q&&typeof q==='object'&&(!best||(q.n|0)>(best.n|0)))best=q;});if(!best)throw 0;return best;
});
function getRel(){
  upd.t=mono();
  return newest('release.json').then(best=>{
    const now=Date.now(),nx=best.next,at=relAt(nx);let rel=goodRel(best.live)?best.live:null;
    if(at&&now>=at&&goodRel(nx)&&(!rel||newer(nx.v,rel.v)))rel=nx;
    upd.next=at&&now<at&&newer(nx.v,VERSION)?{v:nx.v,at:at,m:String(nx.m||'').slice(0,300)}:null;
    return upd.ready=rel&&newer(rel.v,VERSION)?rel:null;
  });
}
const whenTx=t=>{try{return new Date(t).toLocaleString('en-GB',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});}catch(e){return new Date(t).toString().slice(0,21);}};
const nextUpd=()=>upd.next&&upd.next.at>Date.now()?'🗓️ Update '+upd.next.v+' comes on '+whenTx(upd.next.at)+'.':'';
// napoved se v igri pokaže enkrat na različico, potem pa ostane v meniju in nastavitvah
const TOLDKEY='parkTycoon_told';
function tellNext(){
  if(!booted||!nextUpd()||panel||leg||busy()||!helpSeen())return;const id=upd.next.v+'|'+upd.next.at;
  try{if(localStorage.getItem(TOLDKEY)===id)return;localStorage.setItem(TOLDKEY,id);}catch(e){return;}
  confirmBox('Update '+upd.next.v+' is coming!',whenTx(upd.next.at)+'. It installs by itself when you open the game after that. You can keep playing until then.'+(upd.next.m?' '+upd.next.m:''),'OK',()=>{});
}
// Igra prenese vse dele istega commita in se zamenja sama, še preden se naloži napredek.
async function selfLoad(rel){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);let html='';
  try{html=(await Promise.all(['p1.html','p2.js','p3.js','p4.html'].map(async f=>{const q=await fetch(REPORAW+rel.sha+'/game/'+f,{signal:c.signal});if(!q.ok)throw 0;return q.text();}))).join('');}finally{clearTimeout(t);}
  const m=html.match(/const VERSION='([\d.]+)'/);
  if(html.length<5000||!html.includes('</html>')||!m||m[1]!==rel.v)throw 0;
  if(S)save();gone=true;try{ac.close();}catch(e){}
  for(let i=setTimeout(()=>{},0);i>0;i--)clearTimeout(i); // ustavi vse časovnike stare igre
  document.open();document.write(html);document.close();
}
// starejša aplikacija po prenosu pokliče igro; nova različica se uporabi ob naslednjem zagonu
window.__update=()=>{};window.__updateFail=()=>{};
// vsi preverjajo na 3 minute, da novo različico dobijo hkrati; kdor noče okna med igro, ga lahko izklopi
const UPKEY='parkTycoon_updnow';
const updNow=()=>{try{return localStorage.getItem(UPKEY)!=='0';}catch(e){return true;}};
function setUpdNow(on){try{localStorage.setItem(UPKEY,on?'1':'0');}catch(e){}upd.asked='';if(on)upd.t=-1e9;}
function tellReady(){
  const q=upd.ready;if(!q||!updNow()||upd.asked===q.v||!booted||panel||leg||busy()||!helpSeen())return;upd.asked=q.v;
  confirmBox('Update '+q.v+' is ready!','It takes a few seconds and your progress stays. You will see what is new right after it. Choose Later and it installs the next time you open the game.','Update now',updateNow);
  $('confirm').querySelector('.no').textContent='Later';
}
function updateNow(){
  const q=upd.ready;if(!q)return;closePanel();save();
  confirmBox('Updating to '+q.v+'...','The game starts again by itself in a moment.','',()=>{});const e=$('confirm');e.querySelector('.act').remove();
  selfLoad(q).catch(()=>{e.remove();toast('The update could not be downloaded. Check your internet and try again in Settings.');});
}
setInterval(()=>{if(!S||document.hidden||!inApp())return;if(mono()-upd.t>18e4)getRel().catch(()=>{});tellNext();tellReady();},5000);
// ---------- HUD in zanka ----------
function questInfo(){
  if(!S.open)return ['🚪',(waitingCount()>0?'Guests are waiting! ':'')+'Tap the gate to open the casino (cost '+GATE_PRICE+')'];
  if(!S.slots[0].built)return clearedCount(0)<2?['🌿','Tap the marked room to clear the junk']:['🎰','Tap the marked room to build slot machines'];
  for(let i=0;i<SLOTS.length;i++){
    if(S.slots[i].built)continue;
    if(!slotOpen(i))continue;
    return clearedCount(i)<2?['🌿','Tap a junk room to clear it']:[Tp(i).icon,'Build: '+Tp(i).name];
  }
  if(S.g.ticket===0&&S.money>=GLOBALS.ticket.cost(0))return ['🎟','Open ☰ Menu and Services to raise the ticket price'];
  for(let i=0;i<SLOTS.length;i++)if(!S.slots[i].built){return ['⭐','Reach level '+Tp(i).star+' for new rooms'];}
  if(worldReady())return ['🌍','Everything is at the top level. Open ☰ Menu to move to the next world'];
  if(roomsReady())return ['🅿️','Rooms are done! Tap a parking lot to upgrade it to the top level'];
  return ['⬆','Tap a room to upgrade it'];
}
const hv={};
const fitW={};
function setTxt(id,v){
  v=String(v);if(hv[id]===v)return;const e=$(id);e.textContent=v;hv[id]=v;
  const k=v.length+'|'+W;if(fitW[id]===k)return;fitW[id]=k;e.style.fontSize='';
  let s=parseFloat(getComputedStyle(e).fontSize);for(let n=0;n<8&&s>9&&e.scrollWidth>e.clientWidth+1;n++)e.style.fontSize=(s-=1)+'px';
}
// skupno število stvari, ki čakajo
function mdot(all){const n=(+$('mDot').textContent||0)*($('mDot').style.display==='block')+(hv.gift>>1)+(all?1:0),d=$('gearDot');if(hv.md!==n){hv.md=n;d.textContent=n;d.style.display=n?'block':'none';}}
function hud(){
  setTxt('money',fmt(S.money));setTxt('coins',S.chips<1e4?S.chips:fmt(S.chips).replace(/\.\d+/,''));setTxt('gems',fmt(earnRate())+'/m');
  if(panel&&(hv.pt=(hv.pt||0)+1)%2===0&&!pressed())refreshPanel();
  {const n=missions().filter(m=>!S.claimed[m.id]&&m.v>=m.n).length,d=$('mDot');d.style.display=n?'block':'none';d.textContent=n;}
  if(S.spin.win>=0&&!spinning&&!busy())endSpin(); // vrtenje, prekinjeno z zaprtjem igre
  {const g=(S.open?1:0)+(giftReady()?2:0)+(spinReady()?2:0)+(nyReady()?2:0);if(hv.gift!==g){hv.gift=g;$('gDot').style.display=g>1?'block':'none';$('gDot').textContent=g>>1;}}
  {const all=worldReady(),e=$('nextw');
  mdot(all);
  const t=all?'🌍 World '+(S.world+1)+'<br>💵 '+fmt(worldCost()):'';
  if(hv.nw!==t){hv.nw=t;e.innerHTML=t;e.style.display=all?'block':'none';}}
  if(hv.lvnum!==String(S.level))$('lvnum').style.fontSize=S.level>99?'11px':'';
  setTxt('lvnum',String(S.level));
  setTxt('xptxt',Math.floor(S.xp)+'/'+xpNeed(S.level));
  const w=Math.round(clamp(S.xp/xpNeed(S.level),0,1)*100)+'%';
  if(hv.xpw!==w){$('xpfill').style.width=w;hv.xpw=w;}
  setTxt('guestbox','👥 '+Math.min(inCount(),maxGuests())+'/'+maxGuests());
  dcHud();
  if(document.body.classList.contains('newbie')){const q=questInfo();if(hv.qi!==q[0]){$('qi').innerHTML=q[0];hv.qi=q[0];}setTxt('qt',q[1]);}
  const n=Date.now();let b;
  if(n<S.boostUntil){const s=Math.ceil((S.boostUntil-n)/1000);b='⚡ '+(s<60?s+' s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0'));}
  else if(n<S.boostReadyAt)b='⚡ in '+Math.ceil((S.boostReadyAt-n)/1000)+' s';
  else b='⚡ x2';
  if(hv.boost!==b){const e=$('boost'),on=n<S.boostUntil,q=$('bpill');$('bTx').textContent=on?b.slice(2):n<S.boostReadyAt?b.slice(2):'2x cash';e.className=(n<S.boostReadyAt)?'off':'';q.textContent=b+' · 2x cash';q.style.display=on?'block':'none';hv.boost=b;}
}
let lastT=0,lastWall=0,frameN=0,fpsN=0,fpsT=0,slow=0;
// če je dve sekundi zapored pod približno 48 slik na sekundo, se zniža kakovost risanja
let slowMs=0,qLock=false;
function fps(raw){
  if(raw>250||panel||tut||document.hidden){fpsN=fpsT=slow=0;return;} // vrnitev iz ozadja, odprto okno
  fpsN++;fpsT+=raw;if(fpsT<1000)return;
  const ms=fpsT/fpsN;fpsN=fpsT=0;slow=ms>(Q>2?25:21)?slow+1:0;
  if(slow<2||qLock||gfx==='high'||Q>3)return;slow=0;
  // varčevanje z baterijo omeji zaslon na 30 slik: nižja kakovost tam ne pomaga, zato se vrne
  if(slowMs&&ms>31&&ms<36&&slowMs>31&&slowMs<36){qLock=true;if(Q>0)setQ(Q-1);return;}
  slowMs=ms;setQ(Q<3&&(window.devicePixelRatio||1)<=QCAP[Q+1]?3:Q+1);
}
function frame(t){
  if(gone)return;
  if(lastT&&t>=lastT&&t-lastT<10.5){requestAnimationFrame(frame);return;} // zaslon s 120 Hz: zadošča 60 slik
  if(Q>3&&t>=lastT&&t-lastT<26){requestAnimationFrame(frame);return;} // enakomernih 30 slik je bolj gladko kot neenakomernih 40
  const wall=Date.now();
  if(lastWall&&wall-lastWall>60000){awayEarn((wall-lastWall)/1000);save();showAway();}
  lastWall=wall;
  const raw=lastT?t-lastT:16,dt=Math.min(0.05,raw/1000);lastT=t;
  requestAnimationFrame(frame); // najprej, da napaka v eni sliki ne ustavi igre
  try{update(dt);}catch(e){console.error(e);}
  fps(raw);frameN++;
  // pod odprtim oknom zadošča vsaka tretja slika; napisi se osvežijo vsako četrto
  try{if(softT>0)softT-=dt;if(tut)tutCam(dt);else if(!followColl(dt)&&!followLeg(dt)&&!followAir(dt)&&!followEv(dt))clampCam();tutPlace();updateParts(dt);if(!panel||frameN%3===0)render();if(frameN%4===0)hud();}
  catch(e){console.error(e);ctx=mainCtx;for(let k=0;k<16;k++)ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.setLineDash([]);}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save();});
window.addEventListener('pagehide',()=>{if(S)save();});

// zagon po korakih: vrstica napredka kaže, kaj je dejansko že končano
const splash=window.__splash;
// Ob zagonu se nova različica namesti sama. Brez interneta ali ob neuspelem prenosu se odpre dosedanja.
let booted=false;
function preBoot(){
  if(!inApp()||navigator.onLine===false){boot(0);return;}
  splash.step(.05,'Checking for updates...');
  let done=false;const end=q=>{
    if(done)return;done=true;clearTimeout(tm);
    if(!q){if(nextUpd())splash.note(nextUpd());boot(0);return;}
    splash.wait('Updating to '+q.v+'...','Your progress stays.'); // novosti se pokažejo enkrat, po posodobitvi
    selfLoad(q).catch(()=>{splash.resume();boot(0);});
  };
  const tm=setTimeout(end,4000);getRel().then(end,()=>end());
}
const BOOT=[
  ['Opening your save...',()=>{load();resize();lowFx();cam.z=clamp(W/470,0.75,1.4);centerCam();}],
  ['Building the casino...',()=>{WT=wt();gkey=groundKey();buildGround();}],
  ['Welcoming the guests...',warmUp],
  ['Opening the doors...',()=>{questBtn();clampCam();render();hud();}]
];
function boot(k){
  if(k<BOOT.length){
    splash.step(k/BOOT.length,BOOT[k][0]);
    setTimeout(()=>{try{BOOT[k][1]();}catch(e){splash.fail();throw e;}boot(k+1);},60);
    return;
  }
  showNews(()=>splash.done(()=>{
    booted=true;try{window.App&&App.playing&&App.playing(VERSION);}catch(e){}
    requestAnimationFrame(frame);if(!helpSeen())startTut();
    showAway();if(!S.open&&helpSeen())toast('Tap the gate to open the casino!');
  }));
}
window.__G={coll,bus,BUSES,DEP,BSTOP,buyBus,busCost,legTap,carPen,carLen,moving,maxGuests,inCount,worldNeeds,openColl,closeColl,collTap,COLLP,drawCar,startEv,ev:()=>ev,evNow:k=>{S.evT=0;S.evNext=k;},zeb,walkLight,SPOT2,LEG,leg:()=>leg,S:()=>S,update,render,handleTap,openPanel,getPads,getTasks,builtIdx,guests:()=>guests,cars,rt,cap,incMin,cam,SLOTS,get MAXLVL(){return maxLvl();},upCost,worldCost,buyRoom,fmt,P,questInfo};
preBoot();
})();
