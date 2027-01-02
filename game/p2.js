
(()=>{
'use strict';
// ---------- različica in seznam sprememb ----------
// ob vsaki izdaji: povečaj VERSION, dodaj vnos na vrh in posodobi android/AndroidManifest.xml
const VERSION='3.3.2',BETA=(()=>{try{return !window.App.store();}catch(e){return true;}})(),VERTXT=(BETA?'BETA ':'')+VERSION; // beta do objave v trgovini Play
const DEVS=['lutalica773','jemburek45','sebastian23'],BYDEVS=l=>l.slice(0,-1).join(', ')+' & '+l[l.length-1];
const CHANGES=[
  {v:'3.3.2',m:"Everyone should get a new update at the same time, no matter where in the world you play. The game now looks for updates every few minutes. Have fun!",t:["Better: the game looks for a new update every 3 minutes and tells you right away", "Better: with the game closed, your phone checks day and night. Night messages make no sound", "Better: P1 and P2 parking now have separate windows", "Fixed: the P2 parking could build the garage of P1"]},
  {v:'3.3.1',m:"Thank you for all the bug reports! This small update fixes what you told us about. We also want to let you know when something new is out, so turn on reminders in Settings.",t:["New: your phone tells you when a new update is out, even when the game is closed", "Better: P2 parking has its own window with its own level", "Fixed: the news of an update is shown only once"]},
  {v:'3.3',m:"The casino buses are here! Build a bus station, buy bigger and bigger buses and watch them bring guests to the door. Any car you catch now drives home to your garage by itself.",t:["New: a bus station with 8 casino buses, from a small shuttle van to a double decker", "New: two bus stops, one on each side of the road", "New: a caught car turns around and drives to your garage", "New: you can reset your car collection in Settings", "Better: the sign above the entrance matches the game icon", "Fixed: cars no longer get stuck together after a robbery"]},
  // m: kratko sporočilo razvijalcev, vedno nad seznamom (tudi v version.json)
  {v:'3.2',m:"Your legendary cars finally have a home! Visit the new car collection across the street, tap it and the roof opens. Nine new cars are on the road too. Can you catch all five ultra legendary ones?",t:["New: a guarded garage for the cars you caught, with a fence, cameras and a roof that opens", "New: five ultra legendary cars, rare and worth about three times more cash", "New: Money Truck, Ice Queen and Galaxy X", "New: Retro King, the first classic car", "Better: the car collection is sorted by class", "Fixed: the guest counter no longer goes above the maximum"]},
  {v:'3.1.2',m:"It is now much easier to see when something is ready: your daily gift, the free spin, campaigns, the VIP plane and the next legendary car. Thank you for telling us what was not clear!",t:["New: today's and tomorrow's gifts are marked, and the button says which day comes next", "New: see when the next VIP plane and the next legendary car arrive", "New: collect all finished missions with one tap", "Better: every campaign shows how long it still runs", "Better: a new lucky wheel icon", "Fixed: the walk light stays green and blinks until everyone has crossed the street"]},
  {v:'3.1.1',m:"Our Discord is now just one tap away. Come and say hello, share your casino and get new gift codes!",t:["New: a small Discord button in the corner of the screen", "Fixed: in the power cut, every fuse can now be reached on all screens"]},
  {v:'3.1',m:"Something is always going on in the casino now! Watch out for robbers, look after famous guests and bring the lights back when the power goes out. Good luck!",t:["New: the Great Robbery; hire a security team, tap the robbers and stop their van", "New: a Star in Town; give a famous guest what they want and earn double income", "New: Power Cut; find the five fuses with your flashlight", "New: a safe in the casino, where your cash is kept"]},
  {v:'3.0.11',m:"Looking for gift codes? You get them on our Discord server. The game now shows you step by step how it works.",t:["New: a short guide in the game on how to get gift codes", "Better: the Discord button now has the Discord logo"]},
  {v:'3.0.10',m:"We now have a Discord server! Join us there for new gift codes, news and a chat with other players.",t:["New: a Discord button next to the gift codes, under Menu and Rewards"]},
  {v:'3.0.9',m:"You can now redeem gift codes. We will share new codes with you from time to time, so keep an eye out for them!",t:["New: redeem gift codes under Menu and Rewards", "New: the app can tell you about gifts and events; for this, install the newest app over the one you have"]},
  {v:'3.0.8',m:"Happy New Year! A small gift is waiting for you in the game. Collect it before 1 January 2027 is over. We wish you a lucky 2027!",t:["New: a New Year gift from the developers with 27 chips, cash and 27 minutes of double income, only on 1 January 2027"]},
  {v:'3.0.7',m:"We heard you: the game was not smooth enough. We rebuilt how the casino is drawn, so your phone has far less work to do.",t:["Fixed: the game stuttered, above all when the casino was full or you moved the map", "Fixed: every update made the game stutter again until it found the right picture quality", "New: Graphics in Settings; choose Auto, Low or High"]},
  {v:'3.0.6',m:"You asked for more time to read what is new, so this screen now waits for you. Tap Play when you are ready!",t:["Fixed: the loading screen was too fast to read what is new; now it waits until you tap Play"]},
  {v:'3.0.5',m:"You decide how updates reach you: right away while you play, or quietly the next time you open the game.",t:["New: choose in Settings if the game tells you about an update right away or waits until you open it again"]},
  {v:'3.0.4',m:"Want to play your world again from the start? Now you can, without losing everything else.",t:["New: reset only the current world in Settings; you keep your worlds, level, chips and cars"]},
  {v:'3.0.3',m:"Thank you for the report! You now build the garage first and then expand the parking lot around it.",t:["Fixed: the parking lot could be expanded before you built a garage", "Better: the garage is now a building of its own that you build in every world", "Fixed: cars could block the way into the parking lot for a few minutes"]},
  {v:'3.0.2',m:"Good catch by one of our players! The second garage now comes before the upgrades of the second parking lot.",t:["Fixed: the second parking lot could be upgraded before its garage was built"]},
  {v:'3.0.1',m:"Thank you for telling us so quickly! The game should run much smoother now, and every golden plane can be reached in every world.",t:["Fixed: the game stuttered, most of all near the airstrip", "Fixed: the airstrip stopped before its last level; now it has 10 levels in every world", "Better: slower phones now find the right picture quality faster"]},
  {v:'3.0',m:"Welcome to the VIP life! Guests now land beside your casino with a golden plane. The screen is much cleaner too: all buttons are in one menu.",t:["New: a VIP airstrip with 10 levels and 4 golden planes", "New: VIP guests land and bring cash to your casino", "New: one menu button for everything", "New: updates install by themselves, with the date announced first", "Fixed: the top row was too low on some phones"]},
  {v:'2.9.6',m:"Legendary cars now follow the traffic rules. That gives you a little more time to catch them!",t:['Fixed: legendary cars drive in their own lane, not in the middle', 'Fixed: legendary cars no longer drive through other cars']},
  {v:'2.9.5',m:"The game now tells you about new versions much sooner. Enjoy the clearer view of your casino!",t:['Fixed: a new version was sometimes not shown for minutes', 'Fixed: a tutorial hint stayed on the screen after the tutorial']},
  {v:'2.9.4',m:"Thank you for your reports! We fixed the things you found. Keep them coming.",t:['Fixed: the wheels of the cars now turn while they drive', 'Fixed: the Report button is in line with the other buttons']},
  {v:'2.9.3',m:"Three new things to play with: daily gifts, a lucky wheel and VIP guests. Have fun!",t:['New: a free gift every day, better each day', 'New: spin the lucky wheel every 4 hours', 'New: tap golden VIP guests for a big tip', 'Fixed: the help still talked about old chip limits']},
  {v:'2.9.2',m:"Every text in the game should now be easy to read. Thank you for telling us what was cut off!",t:['Fixed: this message was cut off', 'Fixed: small and hidden texts are easy to read']},
  {v:'2.9.1',m:"This update is all about bugs. We made the map bigger and went through the whole casino to fix what looked wrong. Seen something strange? Tap Report.",t:['New: a much bigger map with forest, a lake and an endless road', 'Fixed: cars and guests no longer appear or disappear on the screen', 'Fixed: you can no longer see the edge of the map', 'Fixed: cars could block the parking lot forever','Fixed: the ground of the second parking lot could disappear']},
  {v:'2.9',m:"Thank you for playing our beta! We made the casino look better and run smoother. If something breaks, tap Report and tell us. Your reports help us a lot.",t:['New: more realistic cars, guests, trees, floors and roads', 'New: new casino entrance, pillars and logo', 'New: Welcome back window every time you return to the game', 'Fixed: the game stutters less and tells you right away about a new update', 'New: parking lots and the garage start from the beginning in every new world', 'New: your phone can tell you when an update is out (needs the new app)', 'Better: prices for parking and the garage grow with each world', 'Fixed: cars in the parking lots no longer drive through each other']},
  {v:'2.8',m:"Watch the road! Cars now show where they are going, and the parking lots are safer for guests.",t:['New: cars use their turn signals before they turn','Fixed: guests in the parking lots wait for moving cars']},
  {v:'2.7.3',m:"The road in front of the casino was too crowded. Traffic should now keep moving, even on busy days.",t:['Fixed: cars no longer queue on the road when parking is full, they drive on and the guest walks in']},
  {v:'2.7.2',m:"We looked at the casino up close and fixed many small things you may have noticed too.",t:['Fixed: guests no longer walk under the red carpet or show through the entrance pillars','Fixed: guests walk around benches, trees and pillars','Fixed: every room window shows the name of its game and a short description','Fixed: texts that were cut off on small phones']},
  {v:'2.7',m:"Catching legendary cars is now much more fun. Look at the jackpot wheel too, a prize car is waiting there!",t:['New: the camera zooms in and follows a legendary car until you catch it','New: a prize car stands next to the jackpot wheel','Better: chips have no limits, spend them whenever you want','New: the next world also needs both parking lots and the garage at the top level','Fixed: some taps on buttons in open windows were lost','The top level of the second lot and garage grows with every world','The Quest button is only shown until the tutorial is finished, a reset starts the tutorial again','Better: cars leave the second parking lot sooner','Fixed: guest numbers were cut off on some phones','Fixed: boost and campaign timers after a phone clock change']},
  {v:'2.6.2',m:"Updating should be easy, so we made it simpler. Now you also see what is new before you update.",t:['New: the update message shows what changed','Fixed: updates now work without a new app or a restart','Fixed: the update message comes on the loading screen']},
  {v:'2.6.1',m:"You now always start with the newest version of the game. Thank you for keeping it up to date!",t:['Updates are now installed on the loading screen, before the game opens']},
  {v:'2.6',m:"No more restarting the game to look for updates. It now tells you when a new version is ready.",t:['The game tells you about a new version while you play, no restart needed','New Update button, and CHECK in Settings','One-tap updates need the new app version']},
  {v:'2.5',m:"Welcome to all new players! The game now shows you step by step how to build your casino.",t:['New players get a guided start that shows how to build and what every button does','You can replay it any time: open Settings and tap Tutorial']},
  {v:'2.4',m:"We made the casino calmer and easier to understand. Enjoy watching your guests!",t:['All guests now walk at the same speed','Better: the room income bonus now grows by itself','The Staff button is now Services']},
  {v:'2.3',m:"Your guests asked for more parking, so here is a new garage across the street.",t:['New: build and upgrade a garage at the second parking lot']},
  {v:'2.2',m:"More space for cars and better reminders. We hope your casino is always full!",t:['Reminders come sooner: the first one an hour after you leave','Settings show if reminders work, with a test button','Reminders need the new app version: open Settings to get it','New: build and upgrade a second parking lot across the street','Guests cross the street at a traffic light','Fixed: numbers no longer show up on the floor']},
  {v:'2.1',m:"Good to see you again! Your casino now greets you with everything it earned while you were away.",t:['New welcome back window: see how long you were away and collect your earnings','New loading screen, and guests are already inside when the game opens','Legendary cars wait while a window is open','Fixed: extra helpers walked through rooms, and a boost could double all earnings from your time away']},
  {v:'2.0.2',m:"Thank you for playing so much! We made the jackpot wheel smoother and the game fairer.",t:['Collected cash no longer flashes on the floor','Jackpot wheel is smaller and turns smoothly, roulette too','Helpers walk around the casino instead of chasing cash','You can now spend up to 30 chips per hour and 100 per day, and cash packs are smaller']},
  {v:'2.0.1',m:"Now you can see every world that is waiting for you. Which one do you want to reach first?",t:['The location list now shows all 12 worlds, not only the next few']},
  {v:'2.0',m:"This is our biggest update so far: 12 worlds and many more upgrades. How far can you get?",t:['12 different worlds instead of 4, and new ones keep coming after that','More upgrades: rooms go up to level 15 in world 1 and up to level 50 later','Every world is harder and takes longer than the last','4 new room looks: Ruby, Emerald, Amethyst and Legend','More helpers and ticket upgrades','If your rooms were at the top level, you can now upgrade them further']},
  {v:'1.9',m:"Keep an eye on the road! Something fast and very rare may drive past your casino.",t:['Legendary cars drive past your casino: tap them to win cash','Car collection book with 12 cars to catch','Optional phone reminders (needs the new app version)']},
  {v:'1.8.1',m:"The game should now run better on every phone. Thank you for telling us where it was slow.",t:['Faster drawing for a smoother game','Slower phones lower the drawing resolution on their own']},
  {v:'1.8',m:"Upgrades should feel special, so your rooms now look better as they grow.",t:['Rooms get a new look at levels 4, 7, 10 and 12: Silver, Gold, Royal and Diamond','Floors, walls, chairs and ropes change with the machines','Each room shows its look and when the next one comes','New Busy Floor missions never run out, so you can always earn chips','Small fixes']},
  {v:'1.7',m:"We drew every room again and gave every guest a seat. Take a closer look at your casino!",t:['All machines and tables redrawn: slots, poker, roulette, blackjack, pinball, bar, VIP lounge and jackpot wheel','Guests sit down, face their game and every guest has a seat','Dealers, a croupier and a bartender','Room name and level in one sign that no longer covers the room','Marketing now really brings more guests and costs less','Ticket upgrades and the last parking levels are worth buying','Later worlds are cheaper','Your casino earns more while you play than while you are away','Many small fixes to texts and the screen']},
  {v:'1.6',m:"Turn on the sound and zoom in. Your casino feels much more alive now.",t:['Sound effects and optional music (turn on in Settings)','Pinch with two fingers to zoom','Your casino also earns while the app is in the background','New versions can start right away, without closing the app','The back button closes the open window first']},
  {v:'1.5',m:"New cars, a new entrance and a chip shop. The casino is starting to look like the real thing!",t:['New cars that drive in lanes, brake, park and queue','Two-way road and a real garage building','New casino entrance, loading screen and app icon','Chip shop: spend mission chips on boosts and cash','Helpers now add 10% room income each','Moving to a new world and resetting now ask first','Income shows what you really earn','Fixed: every upgrade you can buy now has a real effect','Fixed parking spots that stayed blocked after changing world']},
  {v:'1.4',m:"A small update with a nicer start. More is on the way!",t:['Loading screen']},
  {v:'1.3',m:"Hello and welcome to Lucky Casino Tycoon! Thank you for being here from the beginning.",t:['Guests arrive by car and use the parking lot','Links open in your browser']}
];
document.getElementById('splV').textContent=VERTXT;
// ---------- zvok (sintetiziran, brez datotek) ----------
const SNDKEY='parkTycoon_sound';
const snd={fx:true,music:false};
try{Object.assign(snd,JSON.parse(localStorage.getItem(SNDKEY)||'{}'));}catch(e){}
let ac=null,fxBus=null,musBus=null,musT=0,musN=0,musI=0;
function audioOn(){
  if(document.hidden||!(snd.fx||snd.music))return false;
  if(!ac){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
    try{ac=new C();}catch(e){return false;}
    const lim=ac.createDynamicsCompressor();lim.connect(ac.destination);
    fxBus=ac.createGain();fxBus.gain.value=.5;fxBus.connect(lim);
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;lp.connect(lim);
    musBus=ac.createGain();musBus.gain.value=.16;musBus.connect(lp);
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  return true;
}
function note(bus,f,at,len,vol,type,to){
  const o=ac.createOscillator(),g=ac.createGain(),t=Math.max(ac.currentTime,at);
  o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+len+.03);
}
const SFX={
  tap:t=>note(fxBus,620,t,.06,.3,'triangle',420),
  no:t=>{note(fxBus,210,t,.12,.22,'triangle',170);note(fxBus,160,t+.11,.16,.22,'triangle',125);},
  up:t=>[523,659,784].forEach((f,k)=>note(fxBus,f,t+k*.065,.16,.24,'triangle')),
  coin:t=>{note(fxBus,988,t,.09,.2,'square');note(fxBus,1319,t+.08,.3,.16,'square');},
  build:t=>{note(fxBus,130,t,.16,.45,'sine',62);[392,523,659,1047].forEach((f,k)=>note(fxBus,f,t+.1+k*.08,.24,.22,'triangle'));},
  siren:t=>[0,1,2].forEach(k=>{note(fxBus,620,t+k*.36,.2,.1,'sawtooth',900);note(fxBus,900,t+k*.36+.18,.2,.1,'sawtooth',620);}),
  down:t=>{note(fxBus,420,t,1.1,.3,'sawtooth',45);note(fxBus,210,t+.05,1.2,.25,'triangle',30);},
  ultra:t=>[523,659,784,1047,784,1047,1319,1568,2093].forEach((f,k)=>{note(fxBus,f,t+k*.1,.22,.2,'triangle');note(fxBus,f/2,t+k*.1,.22,.1,'sawtooth');}),
  leg:t=>[659,880,1175,880,1175,1568].forEach((f,k)=>note(fxBus,f,t+k*.1,.16,.2,'triangle')),
  level:t=>[523,659,784,1047,1319].forEach((f,k)=>{note(fxBus,f,t+k*.09,.34,.22,'triangle');note(fxBus,f*2,t+k*.09,.18,.05,'sine');})
};
function sfx(n){if(snd.fx&&audioOn())try{SFX[n](ac.currentTime+.005);}catch(e){}}
// umirjena zanka: štirje akordi, bas in redka melodija
const CHORDS=[[146.8,[349.2,440,523.3]],[98,[349.2,493.9,587.3]],[130.8,[329.6,493.9,587.3]],[110,[329.6,440,523.3]]];
function musicTick(){
  if(!snd.music||!audioOn()||ac.state!=='running')return;
  if(musT<ac.currentTime)musT=ac.currentTime+.1;
  while(musT<ac.currentTime+.6){
    const c=CHORDS[(musN>>3)%4],s=musN&7;
    if(s===0||s===5)note(musBus,c[0],musT,.7,.7,'sine');
    if(s===0||s===3)c[1].forEach((f,k)=>note(musBus,f,musT+k*.012,s?.5:1.1,.2,'triangle'));
    if((s&1)&&Math.random()<.4){musI=(musI+1+(Math.random()*2|0))%3;note(musBus,c[1][musI]*2,musT,.45,.14,'sine');}
    musN++;musT+=s&1?.27:.33;
  }
}
setInterval(musicTick,200);
function setSound(k,v){
  snd[k]=v;try{localStorage.setItem(SNDKEY,JSON.stringify(snd));}catch(e){}
  if(k==='music'&&!v)musT=0;
  if(v)sfx('up');
}
document.addEventListener('visibilitychange',()=>{if(ac&&document.hidden)ac.suspend().catch(()=>{});else if(ac)audioOn();});
document.addEventListener('pointerdown',()=>audioOn(),true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,#quest,#coinbar'))sfx('tap');},true);
// ---------- konstante ----------
const MAPW=20, MAPH=22, ROAD0=8, ROAD1=12, GATE=8;
// za ruleto ni emojija, zato je ikona narisana (HTML v oknih, slika na platnu)
const ROULETTE=(()=>{
  let s='';const pt=(a,q)=>(32+Math.cos(a)*q).toFixed(1)+' '+(32+Math.sin(a)*q).toFixed(1);
  for(let k=0;k<16;k++){const a=k*Math.PI/8,b=a+Math.PI/8;s+='<path d="M'+pt(a,24)+' A24 24 0 0 1 '+pt(b,24)+' L'+pt(b,13)+' A13 13 0 0 0 '+pt(a,13)+' Z" fill="'+(k===0?'#1f9a4a':k&1?'#d8203a':'#1c1c22')+'" stroke="#f2cf6a" stroke-width=".8"/>';}
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" class="rico"><circle cx="32" cy="32" r="31" fill="#6b3a16"/><circle cx="32" cy="32" r="28" fill="#a8652a"/><circle cx="32" cy="32" r="25" fill="#f2cf6a"/>'+s
    +'<circle cx="32" cy="32" r="13" fill="#8a4a1c"/><path d="M32 21V43M21 32H43" stroke="#f2cf6a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="4.5" fill="#ffe28a"/><circle cx="47" cy="19" r="3.6" fill="#fff"/></svg>';
})();
const rouletteImg=new Image();rouletteImg.src='data:image/svg+xml,'+encodeURIComponent(ROULETTE);
const TYPES={
  carousel:{name:'Slot machines',icon:'🎰',cost:100,inc:8,time:6,cap:4,star:1,tx:'Guests spin the reels and hope for 777.'},
  food:{name:'Bar',icon:'🍸',cost:400,inc:10,time:3,cap:2,star:1,tx:'Guests relax here with a drink.'},
  shop:{name:'Pinball',icon:'🕹',cost:3500,inc:14,time:3,cap:3,star:2,tx:'Quick games on flashing pinball machines.'},
  ferris:{name:'Poker',icon:'🃏',cost:1500,inc:71,time:30,cap:6,star:3,tx:'Guests play cards against each other at the table.'},
  rest:{name:'VIP lounge',icon:'👑',cost:20000,inc:5,time:4,cap:4,star:3},
  drop:{name:'Roulette',icon:ROULETTE,cost:9000,inc:245,time:30,cap:6,star:4,tx:'Guests bet on a number and wait for the ball.'},
  coaster:{name:'Jackpot wheel',icon:'💎',cost:50000,inc:380,time:30,cap:8,star:5,tx:'One spin of the big wheel can win the prize car.'},
  bumper:{name:'Blackjack',icon:'♠️',cost:120000,inc:150,time:10,cap:6,star:6,tx:'Guests try to beat the dealer to 21.'}
};
const SLOT_TYPES=['carousel','food','ferris','shop','drop','rest','coaster','bumper'];
// zadnja stopnja sob raste s svetovi: 15, 20, 25 ... do 50
const maxLvl=()=>Math.min(50,10+5*(S?S.world:1)), GATE_PRICE=30;
// zaslužek raste za 1.5x na svet, cene pa malo hitreje, da je vsak svet težji od prejšnjega
const worldPrice=()=>Math.pow(1.5,S.world-1)*(1+.3*Math.pow(S.world-1,.7));
const LOT={x0:18.4,x1:26,y0:11,y1:20.8};
const SPOT=[];for(let k=0;k<7;k++)SPOT.push([18.95,12.55+k*1.15]);for(let k=0;k<7;k++)SPOT.push([24.05,12.55+k*1.15]);
// drugo parkirišče čez cesto: vsaka stopnja doda 2 mesti in 3 goste
// cene parkirišč in garaže rastejo s svetom tako kot sobe: prva stopnja s cenami sveta, zadnja z vrednostjo vseh sob
let lotSumW=0,lotSum=0;
function roomsSum(){
  if(lotSumW!==S.world){lotSumW=S.world;lotSum=0;SLOTS.forEach(s=>{for(let l=1;l<Math.min(50,10+5*S.world);l++)lotSum+=upCost(s.type,l);});}
  return lotSum;
}
function lotCost(l,n,base,share){const a=base*worldPrice();return Math.round(n<2?a*Math.pow(3,l):a*Math.pow(Math.max(1.5,share*roomsSum()/a),l/(n-1)));}
const P2MAX=9,park2Cost=l=>lotCost(l,Math.min(P2MAX,3*S.world),1e6,.0317);
// garaža ob drugem parkirišču: vsaka stopnja 4 avti in 4 gostje
const G2MAX=5,gar2Cost=l=>lotCost(l,Math.min(G2MAX,2*S.world-1),5e6,.03);
// najvišja stopnja drugega parkirišča in garaže raste s svetom, kot pri sobah; kar je že kupljeno, ostane
const p2Max=()=>Math.min(P2MAX,Math.max(S.park2,3*S.world)),g2Max=()=>Math.min(G2MAX,Math.max(S.gar2,2*S.world-1));
const PARKMAX=8,parkCost=l=>lotCost(l-1,PARKMAX-1,800,.00069);
const WORLDS=[
 {name:'Snow Land',ic:'🏔️',tx:'Snowy winter with falling snow.',bg:'#e6eff7',greens:['#eef4fa','#e6eff7','#f4f8fc','#dfe9f3'],dry:['#cdd9e6','#c5d2e0'],blade:['#b4c4d6','#ffffff'],bladeD:['#aab8c8','#e8f0f8'],pathBase:'#aeb4c0',path:['#d6d9e0','#dde0e7','#cfd3db','#e2e5ec','#c9cdd6'],pond:['#aee0f2','#bde8f7'],flowers:0,tree:['#2f6f4a','#3a7f55'],pine:'#2a6b45',snow:1},
 {name:'Sunny Meadow',ic:'🌻',tx:'Green meadows and flowers.',bg:'#58b238',greens:['#5cb83c','#58b238','#63bf41','#55ad35'],dry:['#86ad3f','#7fa63b'],blade:['#3f9a2c','#7fd45a'],bladeD:['#6f9230','#9bc04e'],pathBase:'#caa77a',path:['#efd0a6','#f3d8b2','#ebc99c','#f5dcbb','#e8c595'],pond:['#37a6c8','#3db0d0'],flowers:1,tree:['#2f8f3a','#3aa347'],pine:'#1f7a3a'},
 {name:'Autumn Valley',ic:'🍂',tx:'Warm autumn colors.',bg:'#b49a38',greens:['#bfa63c','#b89c38','#c8ad42','#b39836'],dry:['#a8742f','#9c6a2c'],blade:['#8a6a1c','#d9a43a'],bladeD:['#7a4a18','#c0742a'],pathBase:'#b58a5a',path:['#dcb98a','#e2c295','#d4ae7e','#e6c99e','#d0a876'],pond:['#4a93a8','#549fb4'],flowers:0,tree:['#d9792a','#c9552a'],pine:'#6a7a2a'},
 {name:'Desert Oasis',ic:'🏜️',tx:'Hot sand and a green oasis.',bg:'#e2bf6e',greens:['#e8c778','#e2bf6e','#edd085','#dfb967'],dry:['#c99a52','#c2924c'],blade:['#b88a3a','#f4dc98'],bladeD:['#a87a30','#e0c078'],pathBase:'#b9784a',path:['#d9a574','#e0af80','#d29c6a','#e4b78a','#cc9462'],pond:['#2fb3b8','#3cc0c4'],flowers:0,tree:['#7aa23a','#8fb04a'],pine:'#5f8f2a'},
 {name:'Cherry Blossom',ic:'🌸',tx:'Pink trees over a soft green park.',bg:'#a9cf86',greens:['#b2d68f','#a9cf86','#bddd9b','#a3c980'],blade:['#7fae5c','#f7c6da'],pond:['#7cc4dc','#8ad0e6'],flowers:1,tree:['#f08db4','#f7aac8'],pine:'#d9709c'},
 {name:'Tropical Beach',ic:'🏝️',tx:'White sand and a turquoise lagoon.',bg:'#f3e2b3',greens:['#f6e7bd','#f3e2b3','#faedc9','#eedca8'],blade:['#dcc688','#fff8e0'],pond:['#1fc3cf','#35d3dc'],flowers:0,tree:['#2fae5a','#48c26a'],pine:'#1f9a55'},
 {name:'Volcano Ridge',ic:'🌋',tx:'Black rock and a pool of lava.',bg:'#3b3436',greens:['#40393b','#3b3436','#463e40','#372f32'],blade:['#5a4c4c','#c4502a'],pond:['#f0641e','#ff8a2a'],flowers:0,tree:['#7a4a3a','#94543a'],pine:'#5e3a30'},
 {name:'Candy Kingdom',ic:'🍭',tx:'Everything here is made of sugar.',bg:'#f7c3dc',greens:['#fbcde2','#f7c3dc','#fdd8e9','#f3b8d4'],blade:['#ea94bd','#ffffff'],pond:['#8a5a3a','#99684a'],flowers:1,tree:['#5fd6c0','#ff8ac0'],pine:'#58c8b4'},
 {name:'Aurora Night',ic:'🌌',tx:'Arctic night under northern lights.',bg:'#2c426b',greens:['#314973','#2c426b','#37517d','#283c63'],blade:['#4a6a9a','#7de8c8'],pond:['#4fd8c0','#66e6cf'],flowers:0,tree:['#2f8f8a','#3fa89a'],pine:'#257a78',snow:1},
 {name:'Neon City',ic:'🌃',tx:'Lights that never go out.',bg:'#241c3d',greens:['#291f45','#241c3d','#2f2450','#201937'],blade:['#ff4fb0','#35d3e8'],pond:['#2a6af0','#3f80ff'],flowers:0,tree:['#c23ae0','#35b8e8'],pine:'#7a3af0'},
 {name:'Moon Base',ic:'🌙',tx:'A casino where every jump is high.',bg:'#9a9ca6',greens:['#a2a4ae','#9a9ca6','#acaeb8','#93959f'],blade:['#7d7f8a','#c8cad4'],pond:['#5a5c68','#656774'],flowers:0,tree:['#6aa8c8','#86c0da'],pine:'#5a94b4'},
 {name:'Golden Empire',ic:'👑',tx:'The richest place in the world.',bg:'#d9a93a',greens:['#e0b244','#d9a93a','#e8bd52','#d2a032'],blade:['#b07e1c','#fff0b0'],pond:['#fff0b8','#ffe58a'],flowers:0,tree:['#f2cf4a','#e0b030'],pine:'#c8921e'}
];
const worldName=w=>WORLDS[(w-1)%WORLDS.length].name+(w>WORLDS.length?' '+(1+Math.floor((w-1)/WORLDS.length)):'');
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
  ticket:{icon:'🎟',name:'Ticket',max:15,cost:l=>Math.round(200*Math.pow(3,Math.min(l,7))*Math.pow(6,Math.max(0,l-7))),x:14.6}
};
const xpNeed=l=>5+2*l;

// ---------- stanje ----------
const KEY='parkTycoon_v3';
let S=null;
const rt=SLOTS.map(()=>({queue:[],riders:[],running:false,t:0}));
const VAULT=8; // toliko ur casino služi brez igralca
let guests=[],clock=0,spawnT=1,saveT=0;
const CAM0=[10,20.4];
const SPINH=4,dayNo=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);};
function freshState(){
  return {chips:5,serv:0,claimed:{},mk:{},mkSel:0,park:1,park2:0,gar2:0,air:0,world:1,money:500,open:false,gatePaid:0,level:1,xp:0,
    slots:SLOTS.map(()=>({built:false,level:1,paid:0,upPaid:0,cl:0})),piles:new Array(SLOTS.length+1).fill(0),
    bus:0,g:{staff:0,ticket:0},legs:{},legLast:'',legU:0,legT:75,boostUntil:0,boostReadyAt:0,away:null,gift:{day:0,n:0},ny:0,evT:150,evN:0,evNext:'',spin:{at:0,win:-1},vipT:50,last:Date.now()};
}
function load(){
  S=freshState();
  try{
    const raw=localStorage.getItem(KEY);
    if(!raw)return;
    const d=JSON.parse(raw);
    if(!d||!d.slots||d.slots.length!==SLOTS.length)return;
    S.money=Math.max(0,Math.floor(+d.money||0));
    S.open=!!d.open;S.gatePaid=+d.gatePaid||0;S.world=Math.max(1,d.world|0||1);S.park=Math.max(1,Math.min(PARKMAX,d.park|0||1));S.park2=Math.max(0,Math.min(P2MAX,d.park2|0));S.gar2=S.park2?Math.max(0,Math.min(G2MAX,d.gar2|0)):0;S.air=Math.max(0,Math.min(AIRMAX,d.air|0));S.bus=clamp(d.bus|0,0,BUSMAX);
    S.level=Math.max(1,d.level|0||1);S.xp=Math.max(0,+d.xp||0);
    S.slots=d.slots.map(s=>({built:!!s.built,level:Math.max(1,Math.min(maxLvl(),s.level|0||1)),paid:+s.paid||0,upPaid:+s.upPaid||0,cl:(s.cl|0)&3}));
    if(Array.isArray(d.piles)&&d.piles.length===S.piles.length)S.piles=d.piles.map(v=>Math.max(0,+v||0));
    if(d.g){
      S.g.ticket=Math.max(0,Math.min(GLOBALS.ticket.max,d.g.ticket|0));S.g.staff=Math.max(0,Math.min(10,d.g.staff|0));
      // stara nadgradnja "Speed" je odstranjena: vrni porabljen denar
      const sp=Math.max(0,Math.min(6,d.g.speed|0));let back=0;
      for(let l=0;l<sp;l++)back+=Math.round(300*Math.pow(2.5,l));
      S.money+=back;
    }
    S.chips=Math.max(0,+d.chips||0);S.serv=+d.serv||0;S.claimed=d.claimed&&typeof d.claimed==='object'?d.claimed:{};S.mk=d.mk&&typeof d.mk==='object'?d.mk:{};
    if(d.legs&&typeof d.legs==='object')LEG.forEach(o=>{const n=d.legs[o.id]|0;if(n>0)S.legs[o.id]=n;});S.legLast=String(d.legLast||'');S.legU=clamp(d.legU|0,0,9);S.legT=clamp(+d.legT||75,5,400);
    S.boostUntil=+d.boostUntil||0;S.boostReadyAt=+d.boostReadyAt||0;S.last=+d.last||Date.now();
    {const n=Date.now();S.boostReadyAt=Math.min(S.boostReadyAt,n+120000);MKT.forEach((m,i)=>{if(S.mk[i])S.mk[i]=Math.min(+S.mk[i]||0,n+m.min*60000);});}
    // dnevno darilo in kolo sreče; če je ura telefona prestavljena nazaj, čakanje ne traja dlje kot običajno
    S.vipT=clamp(+d.vipT||50,5,300);
    S.ny=d.ny===1?1:0;
    S.evT=clamp(d.evT===undefined?150:+d.evT||0,45,1500);S.evN=Math.max(0,d.evN|0);S.evNext=d.evNext==='dark'?'dark':'';
    if(d.gift)S.gift={day:Math.min(d.gift.day|0,dayNo()),n:Math.max(0,d.gift.n|0)};
    if(d.spin){S.spin={at:Math.min(+d.spin.at||0,Date.now()+SPINH*36e5),win:-1};const w=d.spin.win;if(Number.isInteger(w)&&w>=0&&w<8)S.spin.win=w;}
    if(d.away&&+d.away.m>0)S.away={m:Math.floor(+d.away.m),s:Math.max(0,+d.away.s||0)};
    awayEarn((Date.now()-S.last)/1000);
  }catch(e){S=freshState();try{const bad=localStorage.getItem(KEY);if(bad)localStorage.setItem(KEY+'_backup',bad);}catch(_){}} // nečitljiv zapis shrani, preden ga nova igra prepiše
}
// zaslužek, ko igra ne teče (zaprta ali v ozadju): največ 8 ur, 15 % polne zasedenosti (med igranjem je približno 25 %)
function awayEarn(secs){
  if(secs>86400){S.evNext='dark';S.evT=6;} // po enem dnevu v casinu res zmanjka elektrike, kot pove obvestilo
  if(secs>7200)S.legT=Math.min(S.legT,12); // po daljši odsotnosti legendarni avto pride takoj, kot obljubi obvestilo
  if(!(secs>60)||!S.open)return;
  const gone=secs,now=Date.now();secs=Math.min(secs,VAULT*3600);
  // pospešek velja le za čas, ko je še tekel
  const st=now-gone*1000,x2=clamp((S.boostUntil-st)/1000,0,secs);
  let r=0;SLOTS.forEach((s,i)=>{if(S.slots[i].built)r+=cap(i)*incRide(i)/dur(i)*0.15;});
  const m=Math.floor(r/(boostOn()?2:1)*(secs+x2));if(!(m>0))return;
  // denar čaka v S.away, dokler ga igralec ne pobere, tudi če vmes zapre igro
  S.away={m:(S.away?S.away.m:0)+m,s:(S.away?S.away.s:0)+gone};
}
let gone=false; // nova različica je že prevzela zaslon: stara igra ne shranjuje in ne teče več
function save(){if(gone)return;try{S.last=Date.now();localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

// ---------- pomožne ----------
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fmt(n){
  n=Math.floor(n);
  if(n<1000)return String(n);
  const suf=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
  let i=Math.min(suf.length-1,Math.floor(Math.log10(n)/3));
  if(n/Math.pow(10,i*3)>=999.5&&i<suf.length-1)i++; // 999.999 -> 1.00M
  const v=n/Math.pow(10,i*3);
  return v.toFixed(v<10?2:v<100?1:0)+suf[i];
}
function toast(t){
  if(/^(Need|⭐ Reach|Next world costs|Upgrade every)/.test(t))sfx('no');
  const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),3200);}
const Tp=i=>TYPES[SLOTS[i].type];
const lvlMult=l=>Math.pow(1.4,Math.min(l,12)-1)*Math.pow(1.3,Math.max(0,l-12));
const mult=i=>lvlMult(S.slots[i].level);
// Osebja ni več. Bonus sob (največ +100 %), ki ga je prinašalo, zdaj raste sam s sobami in svetovi; kdor je osebje že kupil, ga obdrži.
const crewBonus=()=>{let n=0;S.slots.forEach(s=>{if(s.built)n+=s.level;});return 1+.1*Math.max(S.g.staff,S.world>1?Math.min(10,6+S.world):Math.min(7,n/17));};
const boostOn=()=>Date.now()<S.boostUntil;
const restBonus=()=>1+(S.slots[5].built?0.12*S.slots[5].level:0);
const incRide=i=>Math.pow(1.5,S.world-1)*Tp(i).inc*mult(i)*restBonus()*crewBonus()*(boostOn()?2:1);
const dur=i=>{const t=SLOTS[i].type;return(t==='ferris'||t==='drop'||t==='coaster')?30:Tp(i).time/(1+0.1*(Math.min(S.slots[i].level,12)-1));};
const SEATLVL=10,cap=i=>Tp(i).cap+Math.floor((Math.min(S.slots[i].level,SEATLVL)-1)/3); // več mest v sobo ne gre
// izgled naprav se spremeni na teh stopnjah
const TIERS=[[1,'Basic'],[4,'Silver'],[7,'Gold'],[10,'Royal'],[12,'Diamond'],[20,'Ruby'],[30,'Emerald'],[40,'Amethyst'],[50,'Legend']];
const tierOf=l=>{let t=0;TIERS.forEach((x,k)=>{if(l>=x[0])t=k;});return t;};
const tier=i=>tierOf(S.slots[i].level);
const upCost=(type,lvl)=>Math.round(TYPES[type].cost*0.7*worldPrice()*Math.pow(1.7,Math.min(lvl,12)-1)*Math.pow(1.4,Math.max(0,lvl-12)));
const builtIdx=()=>{const a=[];for(let i=0;i<SLOTS.length;i++)if(S.slots[i].built)a.push(i);return a;};
// vsaka stopnja vstopnice doda še 7 % povprečne igre (skupaj do približno +14 % zaslužka)
const gateFee=()=>{const b=builtIdx();let a=0;b.forEach(i=>a+=incRide(i));if(b.length)a/=b.length*(boostOn()?2:1);return Math.round(2*Math.pow(1.7,S.g.ticket)+S.g.ticket*.07*a);};
const clearedCount=i=>((S.slots[i].cl&1)?1:0)+((S.slots[i].cl&2)?1:0);
const slotOpen=i=>S.level>=Tp(i).star;
function pilePos(i){
  if(i===GATE)return [10,20.55];
  const sl=SLOTS[i];return [sl.side<0?7.5:12.5,sl.y+4.5];
}
function addXp(n){
  S.xp+=n;
  while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;sfx('level');toast('⭐ Level '+S.level+'! '+(SLOTS.some(s=>TYPES[s.type].star===S.level)?'New room unlocked.':''));}
}
function useBoost(){
  const n=Date.now();
  if(n<S.boostReadyAt)return;
  S.boostUntil=Math.max(n,S.boostUntil)+30000;S.boostReadyAt=n+120000;sfx('coin');toast('⚡ Double income for 30 s!');
}
function ensureStart(){
  if(S.slots[0].built)return;
  const need=(S.open?0:Math.max(0,GATE_PRICE-S.gatePaid))+Math.max(0,TYPES.carousel.cost-S.slots[0].paid);
  if(S.money<need)S.money=need;
}
function openPark(){
  S.open=true;S.gatePaid=0;
  guests.forEach(g=>{if(g.state==='wait'){const y=g.y;g.foot=true;g.y=20.8;chooseNext(g);g.y=y;g.path.unshift([gateX(g),y],[gateX(g),20.8]);S.piles[GATE]+=gateFee();}});
  addXp(1);toast('🎉 The casino is open!');
}

// ---------- plošče in naloge ----------
function getPads(){
  const pads=[];
  if(!S.open){
    pads.push({key:'gate',kind:'gate',x:9,y:18.6,w:2,d:1.3,icon:'🚪',name:'Open casino',price:GATE_PRICE,paid:S.gatePaid,
      set:v=>{S.gatePaid=v;},done:openPark});
    return pads;
  }
  SLOTS.forEach((sl,i)=>{
    const st=S.slots[i];
    if(!st.built){
      if(slotOpen(i)&&clearedCount(i)>=2){
        const t=Tp(i);
        pads.push({key:'b'+i,kind:'build',i:i,x:sl.cx-1,y:sl.cy-1,w:2,d:2,icon:t.icon,name:t.name,price:Math.round(t.cost*worldPrice()),paid:st.paid,
          set:v=>{st.paid=v;},done:()=>{st.built=true;st.level=1;st.paid=0;rt[i]={queue:[],riders:[],running:false,t:0};addXp(2);toast(t.name+' built!');sfx('build');}});
      }
    }
  });
  return pads;
}
function buyRoom(i,n){
  const st=S.slots[i];let c=0,k=0;
  while(k<n&&st.level+k<maxLvl()){c+=upCost(SLOTS[i].type,st.level+k);k++;}
  if(!k||S.money<c)return false;
  const t0=tier(i);
  S.money-=c;st.level+=k;st.upPaid=0;const t1=tier(i);sfx(t1>t0?'build':'up');addXp(k);fxBurst(SLOTS[i].cx,SLOTS[i].cy,t1>t0?60:22);
  if(t1>t0)toast('✨ '+Tp(i).name+': new '+TIERS[t1][1]+' look!');
  save();return true;
}
function roomCost(i,n){const st=S.slots[i];let c=0;for(let k=0;k<n&&st.level+k<maxLvl();k++)c+=upCost(SLOTS[i].type,st.level+k);return c;}
function buyGlobal(k){
  const G=GLOBALS[k],l=S.g[k];if(l>=G.max)return false;const c=G.cost(l);if(S.money<c)return false;
  S.money-=c;S.g[k]++;sfx('up');addXp(1);toast(G.icon+' '+G.name+' upgraded!');save();return true;
}
function buyPark(){if(S.park>=PARKMAX)return false;const c=parkCost(S.park);if(S.money<c)return false;S.money-=c;S.park++;sfx('build');addXp(2);fxBurst(22,16,26);toast(S.park===2?'🏢 Garage is open!':'🅿 Parking expanded!');save();return true;}
function buyGar2(){if(!S.park2||S.gar2>=g2Max())return false;const c=gar2Cost(S.gar2);if(S.money<c)return false;S.money-=c;S.gar2++;sfx('build');addXp(4);fxBurst(1,32.2,40);toast(S.gar2===1?'🏢 P2 garage is open!':'🏢 P2 garage expanded!');save();return true;}
// garaža ob prvem parkirišču: prva nadgradnja jo zgradi, naslednje širijo parkirišče
const hasGar=()=>S.park>1;
function buyPark2(){if(S.park2>=p2Max())return false;const c=park2Cost(S.park2);if(S.money<c)return false;S.money-=c;S.park2++;sfx('build');addXp(3);fxBurst(10,32,40);toast(S.park2===1?'🅿 Second parking lot is open!':'🅿 Second parking lot expanded!');save();return true;}
function getTasks(){
  const a=[];
  if(!S.open)return a;
  SLOTS.forEach((sl,i)=>{
    if(S.slots[i].built||!slotOpen(i))return;
    sl.tasks.forEach((t,k)=>{if(!(S.slots[i].cl&(1<<k)))a.push({i:i,k:k,key:i+':'+k,kind:t.kind,x:t.x,y:t.y});});
  });
  return a;
}
function completePad(p){
  const rem=p.price-p.paid;
  if(S.money<rem)return false;
  S.money-=rem;p.set(p.price);p.done();return true;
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
  return {x:x,y:y,...LOOKS[(Math.random()*LOOKS.length)|0],
    state:'walk',path:[],stops:2+((Math.random()*4)|0),lane:ROAD0+0.5+Math.random()*3,cur:-1,spd:1.35,ph:Math.random()*6,target:-1,slot:-1,spot:-1,dead:false};
}
function waitingCount(){let n=0;guests.forEach(g=>{if(g.state==='wait')n++;});return n;}
// ----- avti: poti in vožnja -----
const cars=[];
const LANE_W=24.2,LANE_E=26.5,IN_X=22.6,OUT_X=21.6,FOOT_X=20.8,ROAD_W=-90,ROAD_E=110;
// Vsi pridejo in odidejo zunaj vidnega dela: x na levem in desnem robu zaslona pri dani vrstici y.
const viewL=y=>y-OX/SC/32,viewR=y=>y+((cv.width||0)-OX)/SC/32;
const fromWest=y=>clamp(viewL(y)-2,-60,S.bus?-15:-6),fromEast=y=>clamp(viewR(y)+2,S.bus?45:38,80);
const outside=(x,y,d)=>d<0?x<viewL(y)-1.6:x>viewR(y)+1.6;
// gost, ki se po pločniku šele bliža ali že odhaja, ne zaseda mesta v casinu
const farOff=g=>!!g.foot&&g.x<-1&&g.y>22||g.state==='busw'||!!g.brd,inCount=()=>{let n=0;guests.forEach(g=>{if(!farOff(g))n++;});return n;};
const onLane=(o,y)=>Math.abs(o.y-y)<.5;
// stavba garaže; avti zapeljejo skozi vrata v steni y=G.y1
const GAR={x0:20.2,x1:23.8,y0:8.4,y1:11.2,h:1.75,dx0:20.5,dx1:23.3,dh:1.08},GAR_IN=9,GAR_OUT=8;
const PDS=.12,BRAKE=5,carHalf=c=>c.bus?BUSES[c.bus.i].w/2:.31;
const carLen=c=>c.bus?BUSES[c.bus.i].l:c.o?1.59:c.k===4?1.84:1.3; // o: legendarni avto, narisan malo večji
function spotCenter(k){return [SPOT[k][0]+.65,SPOT[k][1]+.42];}
// lomljenka z zaobljenimi zavoji -> enakomerne točke s smerjo in dovoljeno hitrostjo
function mkPath(way,end){
  const raw=[way[0]];
  for(let i=1;i<way.length-1;i++){
    const a=way[i-1],b=way[i],c=way[i+1],la=Math.hypot(b[0]-a[0],b[1]-a[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]);
    const r=Math.min(b[2]||1.1,la*.9,lc*.9);
    const p=[b[0]+(a[0]-b[0])/la*r,b[1]+(a[1]-b[1])/la*r],q=[b[0]+(c[0]-b[0])/lc*r,b[1]+(c[1]-b[1])/lc*r];
    for(let k=0;k<=10;k++){const t=k/10,u=1-t;raw.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}
  }
  raw.push(way[way.length-1]);
  const X=[],Y=[],A=[],V=[];let carry=0;
  for(let i=1;i<raw.length;i++){
    const a=raw[i-1],b=raw[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;
    let d=carry;
    for(;d<l;d+=PDS){X.push(a[0]+(b[0]-a[0])*d/l);Y.push(a[1]+(b[1]-a[1])*d/l);}
    carry=d-l;
  }
  const e=way[way.length-1];X.push(e[0]);Y.push(e[1]);
  const n=X.length;
  for(let i=0;i<n;i++){const p=Math.max(0,i-1),q=Math.min(n-1,i+1);A.push(Math.atan2(Y[q]-Y[p],X[q]-X[p]));}
  for(let i=0;i<n;i++){
    const j=Math.min(n-1,i+1),da=Math.abs(Math.atan2(Math.sin(A[j]-A[i]),Math.cos(A[j]-A[i])));
    V.push(da>.02?2.3:(Y[i]<23?3:5));
  }
  V[n-1]=Math.min(V[n-1],end);
  for(let i=n-2;i>=0;i--)V[i]=Math.min(V[i],Math.sqrt(V[i+1]*V[i+1]+2*BRAKE*PDS));
  return {X:X,Y:Y,A:A,V:V,n:n,len:(n-1)*PDS};
}
function setPath(c,way,end,rev){c.p=mkPath(way,end);c.s=0;c.rev=!!rev;c.stuck=0;placeCar(c);}
function placeCar(c){
  const p=c.p,f=Math.min(p.n-1,c.s/PDS),i=Math.floor(f),j=Math.min(p.n-1,i+1),t=f-i;
  c.x=p.X[i]+(p.X[j]-p.X[i])*t;c.y=p.Y[i]+(p.Y[j]-p.Y[i])*t;
  const d=Math.atan2(Math.sin(p.A[j]-p.A[i]),Math.cos(p.A[j]-p.A[i]));
  c.a=p.A[i]+d*t+(c.rev?Math.PI:0);
}
// smernik: na katero stran avto kmalu zavije (1 ali -1, 0 = naravnost)
function turnSide(c){
  const p=c.p;if(!p||c.rev)return 0;
  const i=Math.min(p.n-1,Math.floor(c.s/PDS)),e=Math.min(p.n-1,i+Math.ceil((c.y>23&&c.y<27.6?5:2.6)/PDS));
  for(let j=i+1;j<=e;j++){const d=Math.atan2(Math.sin(p.A[j]-p.A[i]),Math.cos(p.A[j]-p.A[i]));if(Math.abs(d)>.3)return d>0?1:-1;}
  return 0;
}
function newCar(col,k,spot){
  return {x:0,y:0,a:Math.PI,col:col,k:k,spot:spot,state:'drive',v:0,s:0,p:null,rev:false,brake:false,hide:false,guest:null,left:false,stuck:0,still:0,tries:0,by:null,direct:false,patient:false,force:0,wait:0,toY:0,east:false,fromW:false,res:'',from:'',mv:'',no:0,passed:false,full:false};
}
const CARCOL=['#eef1f5','#b4bcc6','#2b2f38','#59626f','#1d3b74','#a51c28','#27583f','#cdbb98','#2a6fb0','#6d2740','#c9622a'];
const rndCar=()=>[CARCOL[(Math.random()*CARCOL.length)|0],[0,0,12,12,9,9,1,1,10,11,2,3,3,4][(Math.random()*14)|0]];
const moving=c=>!c.hide&&(c.state==='drive'||c.state==='back'||c.state==='out'||c.state==='ambient');
function sendCar(g){
  const r=rndCar(),c=newCar(r[0],r[1],g.spot);
  // polovica gostov pride z vzhoda, polovica z zahoda
  const fromW=Math.random()<.5,y=fromW?LANE_E:LANE_W;
  let sx=fromW?fromWest(y):fromEast(y);
  cars.forEach(o=>{if(!moving(o)||!onLane(o,y))return;if(fromW){if(o.x<10)sx=Math.min(sx,o.x-2.4);}else if(o.x>26)sx=Math.max(sx,o.x+2.4);});
  c.fromW=fromW;
  const way=[[sx,y],[IN_X,y]];
  if(g.spot>=0){const q=spotCenter(g.spot);way.push([IN_X,q[1]],q);c.toY=q[1];}
  else{way.push([IN_X,GAR_IN]);c.toY=GAR_IN;}
  setPath(c,way,g.spot>=0?.25:2,false);c.v=4;c.guest=g;g.carObj=c;cars.push(c);
}
// koliko se avta prekrivata (0 = nič); m je dodatna razdalja
function carPen(a,b,m){
  const dx=b.x-a.x,dy=b.y-a.y,R=(carLen(a)+carLen(b))/2+.1;if(dx*dx+dy*dy>R*R)return 0;
  const A=carLen(a)/2+m,B=carLen(b)/2+m,w=carHalf(a)+m,w2=carHalf(b)+m;let p=9;
  for(let k=0;k<4;k++){
    const t=(k<2?a.a:b.a)+(k&1?Math.PI/2:0),x=Math.cos(t),y=Math.sin(t);
    const ca=Math.abs(Math.cos(a.a)*x+Math.sin(a.a)*y),sa=Math.abs(-Math.sin(a.a)*x+Math.cos(a.a)*y),cb=Math.abs(Math.cos(b.a)*x+Math.sin(b.a)*y),sb=Math.abs(-Math.sin(b.a)*x+Math.cos(b.a)*y);
    p=Math.min(p,A*ca+w*sa+B*cb+w2*sb-Math.abs(dx*x+dy*y));if(p<=0)return 0;
  }
  return p;
}
// avto se nikoli ne premakne v prostor drugega avta: raje obstoji
function stepCar(c,ds){
  const s0=c.s,near=[];
  cars.forEach(o=>{if(o!==c&&!o.hide&&Math.abs(o.x-c.x)<3.6&&Math.abs(o.y-c.y)<3.6)near.push([o,carPen(c,o,0)]);});
  c.s=Math.min(c.p.len,s0+ds);placeCar(c);
  if(c.ghost)return;
  for(const q of near)if(carPen(c,q[0],0)>q[1]+.001){c.s=s0;placeCar(c);c.v=0;c.by=q[0];c.bump=true;return;}
}
// prosta razdalja pred avtom (po njegovi poti)
function freeAhead(c){
  c.by=null;
  const L=carLen(c)/2,look=.45+c.v*c.v/(2*BRAKE)+.3,p=c.p;
  for(let d=0;d<=look;d+=.24){
    const i=Math.round((c.s+L+d)/PDS);if(i>=p.n)break;
    const x=p.X[i],y=p.Y[i];
    for(const o of cars){
      if(o===c||!moving(o))continue;
      if(o.by===c&&o.v<.05&&c.state==='drive'&&o.state==='out')continue; // stoji zaradi mene: zavoj ima prednost
      if(Math.abs(o.x-x)>(o.bus?2.6:1.7)||Math.abs(o.y-y)>(o.bus?2.6:1.7))continue;
      if(o.bus){const ca=Math.cos(o.a),sa=Math.sin(o.a),u=(x-o.x)*ca+(y-o.y)*sa,v=(y-o.y)*ca-(x-o.x)*sa;if(Math.hypot(Math.max(0,Math.abs(u)-carLen(o)/2),Math.max(0,Math.abs(v)-carHalf(o)))<.37){c.by=o;return d-.35;}continue;}
      const h=carLen(o)/2-.25,ca=Math.cos(o.a)*h,sa=Math.sin(o.a)*h;
      if(Math.hypot(o.x-x,o.y-y)<.62||Math.hypot(o.x+ca-x,o.y+sa-y)<.62||Math.hypot(o.x-ca-x,o.y-sa-y)<.62){c.by=o;return d-.35;}
    }
    if(y<23||y>27.6)for(const g of guests){
      if((g.state==='walk'||g.state==='leave')&&!g.hold&&(y<23?g.x>18:g.y>28.2)&&Math.hypot(g.x-x,g.y-y)<.42)return d-.25;
    }
  }
  return 99;
}
// odhod: del avtov zavije desno (zahod), del levo čez cesto (vzhod)
function driveOut(c,x,y){
  if(isP2(c)){c.state='out';c.left=true;c.yield=0;c.res='';c.from='';c.no=0;c.passed=false;setPath(c,(isG2(c)?[[x,y],[4.4,G2OUT],[6.4,AI2]]:[[x,y]]).concat([[OUT2,AI2],[OUT2,LANE_E],[ROAD_E,LANE_E]]),5,false);return;}
  c.state='out';c.left=true;c.east=Math.random()<(roadBusy()?.12:.45);c.res='';c.from='';c.no=0;c.passed=false;
  setPath(c,c.east?[[x,y],[OUT_X,LANE_E],[ROAD_E,LANE_E]]:[[x,y],[OUT_X,LANE_W],[ROAD_W,LANE_W]],5,false);
}
// križišče pred parkiriščem: avto zapelje vanj šele, ko so vse smeri, ki jih seka, proste
// WR/EL = na parkirišče z vzhoda/zahoda, OR/OL = s parkirišča na zahod/vzhod, WT/ET = naravnost
const CROSS={WR:['EL','OR'],WT:['EL','OL','OR'],EL:['WR','WT','OL'],ET:['OL'],OR:['WT','WR'],OL:['WT','ET','EL']};
let waitNo=0;
// zavoj na levo parkirno mesto čez izvozni pas: avto ga najprej rezervira, izvozni pas pusti prehod prost
const leftTurn=c=>c.state==='drive'&&c.spot>=0&&c.spot<7;
const hy2=()=>spotCenter(hold.spot)[1];
// pred njim v dovozu še stoji avto, ki bi mu zaprl zavoj
const aheadBusy=c=>cars.some(o=>o!==c&&moving(o)&&o.x>IN_X-.5&&o.x<IN_X+.8&&o.y<c.y&&o.y>c.toY-2.2&&o.y+carLen(o)/2>c.toY-.75);
const wantsTurn=c=>leftTurn(c)&&!c.turn&&c.y-c.toY<1.4&&c.x<IN_X+.3&&!aheadBusy(c);
function turnGate(c){
  const L=carLen(c)/2;let d=99;
  if(leftTurn(c)&&c.x>IN_X-.3&&c.x<IN_X+.3&&!c.turn){
    const t=c.y-(c.toY+1.25);
    if(t<1.2){
      if(aheadBusy(c)||hold&&hold.state==='back'&&hy2()-2.1<c.toY+1.05&&hy2()+.75>c.toY-1.1||cars.some(o=>o!==c&&moving(o)&&o.state!=='drive'&&o.x>20.7&&o.x<22.3&&o.y-carLen(o)/2<c.toY+1.05&&o.y+carLen(o)/2+(o.v>.3?o.v*o.v/(2*BRAKE)+.1:0)>c.toY-1.185))d=Math.max(0,t);
      else c.turn=true;
    }
  }else if(c.state==='out'&&!isP2(c)&&c.x>OUT_X-.3&&c.x<OUT_X+.3&&c.y<21.5){
    for(const o of cars)if(leftTurn(o)&&(o.turn||o.y-o.toY<1.4&&o.y-o.toY>1&&o.v<.3&&!aheadBusy(o))){const z=o.toY-1.25-c.y-L;if(z>-.055)d=Math.min(d,Math.max(0,z));}
  }
  return d;
}
// za avtom, ki v dovozu čaka na zavoj, mora biti dovolj prostora, sicer bi naslednji zaprl cesto
function laneFull(c){
  const q=cars.filter(o=>o!==c&&o.state==='drive'&&!isP2(o)&&!o.hide&&o.x>IN_X-1&&o.x<IN_X+1.2&&o.y<23.9);
  return q.some(o=>leftTurn(o)&&!o.turn&&o.toY+1.25+carLen(o)/2+carLen(c)+.45+q.reduce((t,z)=>z.y>o.y?t+carLen(z)+.45:t,0)>23.35);
}
function junction(c){
  if(isP2(c)&&c.state!=='ambient')return 99;
  const L=carLen(c)/2;let d=99,mv='';
  if(c.state==='ambient')mv=c.fromW?'ET':'WT';
  else if(c.state==='drive')mv=c.fromW?'EL':'WR';
  else if(c.state==='out')mv=c.east?'OL':'OR';
  if(mv==='ET'||mv==='EL')d=onLane(c,LANE_E)?20.7-c.x-L:-1;
  else if(mv==='WT'||mv==='WR')d=onLane(c,LANE_W)||c.bus&&c.y>22.3&&c.x<31?c.x-L-24.3:-1;
  else d=c.y<23?22.75-c.y-L:-1;
  if(c.res){ // sprosti, ko je zadnji del avta zunaj
    if(mv==='EL'||mv==='WR'?c.y<(c.v<.05?23.78:23.4)-L:mv==='OL'||mv==='ET'?c.x>23.6+L:c.x<20.4-L)c.res='',c.passed=true;
    return 99;
  }
  if(c.passed||d<-.3||d>2.5)return 99;
  // rezervira lahko le prvi v svojem pasu
  const from=mv[0]==='O'?'O':mv==='EL'||mv==='ET'?'E':'W';
  if(cars.some(o=>o!==c&&o.from===from&&!o.res&&!o.passed&&o.no))return 99;
  c.from=from;
  if(!c.no)c.no=++waitNo;
  const into=mv==='EL'||mv==='WR';
  // na parkirišče le, če je v dovozu prostor in ga ne zapira avto, ki zapelje vzvratno
  const full=into&&(laneFull(c)||(hold&&spotCenter(hold.spot)[1]+2.4>20.4)||cars.some(o=>o!==c&&(o.res==='EL'||o.res==='WR'||(moving(o)&&o.x>IN_X-.5&&o.x<IN_X+.6&&o.y>19.8&&o.y<23.6&&o.v<1.5))));
  c.full=full;
  const no=full||cars.some(o=>o!==c&&((o.res&&CROSS[mv].includes(o.res))||(o.no&&!o.res&&!o.passed&&!o.full&&o.no<c.no&&!(evRoad()&&o.mv[0]==='O')&&CROSS[mv].includes(o.mv))));
  c.mv=mv;
  if(no||mv[0]==='O'&&evRoad())return Math.max(0,d);
  c.res=mv;return 99;
}
// ----- drugo parkirišče: uvoz in izvoz z bližnjega pasu, med vrstama enosmerna pot -----
const LOT2={x0:2.8,x1:17.4,y0:28.9,y1:35.6},IN2=4,OUT2=16.2,AI2=32.2;
// mesta se odpirajo od sredine navzven, izmenično v severni in južni vrsti
const SPOT2=[];[0,-1,1,-2,2,-3,3,-4,4].forEach(k=>SPOT2.push([10.2+k*1.1,30.2],[10.2+k*1.1,34.2]));
// od številke P2MAX*2 naprej so mesta v garaži; vrata gledajo proti dovozu, uvoz in izvoz imata svoj pas
const GAR2={x0:-1.6,x1:2,y0:30.4,y1:34,h:1.75,dy0:30.75,dy1:33.65,dh:1.08},G2IN=31.5,G2OUT=32.9;
const isP2=o=>o.p2>=0,isG2=o=>o.p2>=P2MAX*2;
const inGar2=c=>c.y>GAR2.y0&&c.y<GAR2.y1&&c.x>-2&&c.x<GAR2.x1+1.1;
const inLot2=(x,y)=>x>=LOT2.x0&&x<=LOT2.x1&&y>=28.2&&y<=LOT2.y1;
function freeSpot2(){
  const used=new Set();guests.forEach(g=>{if(isP2(g))used.add(g.p2);});cars.forEach(c=>{if(isP2(c)&&!c.left)used.add(c.p2);});
  for(let k=0;k<S.park2*2;k++)if(!used.has(k))return k;
  for(let k=0;k<S.gar2*4;k++)if(!used.has(P2MAX*2+k))return P2MAX*2+k;
  return -1;
}
function sendCar2(g){
  const q=rndCar(),c=newCar(q[0],q[1]===4?0:q[1],-3),s=SPOT2[g.p2];let sx=fromWest(LANE_E);
  cars.forEach(o=>{if(moving(o)&&onLane(o,LANE_E)&&o.x<10)sx=Math.min(sx,o.x-2.4);});
  c.p2=g.p2;c.fromW=true;setPath(c,isG2(g)?[[sx,LANE_E],[IN2,LANE_E],[IN2,G2IN],[.2,G2IN]]:[[sx,LANE_E],[IN2,LANE_E],[IN2,AI2],[s[0],AI2],s],isG2(g)?1.5:.25,false);
  c.v=4;c.guest=g;g.carObj=c;cars.push(c);
}
// vzvratno šele, ko na poti med vrstama ni nikogar, ki bi se mu zaletel
const clear2=x=>!cars.some(o=>{if(!moving(o)||o.y<28.4||o.x>OUT2+.5)return false;if(x<7.5&&o.x<5.2&&o.y>28.6)return true;const m=o.v>.3&&o.x<x?1.6:0;return (Math.abs(o.y-AI2)<1.75&&o.x>x-3.3-m&&o.x<x+1.7)||(o.state==='back'&&Math.abs(o.x-x)<3.4);});
// vključitev na cesto: počaka na vrzel; če je ni dolgo, ga avti na cesti spustijo
function merge2(c){
  const d=c.y-carLen(c)/2-28.3;
  if(d<-.3||d>2.5||Math.abs(c.x-OUT2)>.4)return 99;
  if(evRoad())return Math.max(0,d);
  if(!cars.some(o=>o!==c&&moving(o)&&onLane(o,LANE_E)&&o.x>OUT2-9&&o.x<OUT2+2.4&&(o.x+carLen(o)/2>OUT2-1.7||(OUT2-1.7-o.x-carLen(o)/2)/Math.max(.01,o.v)<1.8)))return 99;
  return Math.max(0,d);
}
// ----- prehod za pešce s semaforjem: 0 avti vozijo, 1 avti se ustavljajo, 2 pešci začnejo, 3 pešci končujejo -----
const zeb={ph:0,t:9};
const southG=g=>isP2(g)||g.bus===1; // pride z druge strani ceste
const onRoad=g=>southG(g)&&g.y>22.95&&g.y<27.95;
const wantCross=(g,wp)=>southG(g)&&!onRoad(g)&&Math.abs(wp[1]-g.y)>4.5&&(g.y>27.9||wp[1]>27.9);
// avto je na prehodu ali tik pred njim in se ne more več ustaviti
function onZebra(o){
  if(!moving(o)||o.y<23||o.y>27.9)return false;
  const L=carLen(o)/2,br=o.v*o.v/(2*BRAKE);
  if(o.x+L>8.9&&o.x-L<11.1)return true; // tudi avto, ki stoji tik na črti
  const z=onLane(o,LANE_E)?8.75-o.x-L:onLane(o,LANE_W)?o.x-L-11.25:99;return o.v>.05&&z>-.2&&z<br;
}
function updateZebra(dt){
  zeb.t+=dt;
  if(zeb.ph===0){if(zeb.t>11&&!evRoad()&&guests.some(g=>g.hold)){zeb.ph=1;zeb.t=0;}}
  else if(zeb.ph===1){if(!cars.some(onZebra)){zeb.ph=2;zeb.t=0;}}
  else if(zeb.ph===2){if(zeb.t>2.4){zeb.ph=3;zeb.t=0;}}
  else if(zeb.t>.6&&!guests.some(onRoad)){zeb.ph=0;zeb.t=0;}
}
// luč za pešce: 1 zelena, 2 zelena utripa (ne stopi več na cesto, kdor je na njej, konča), 0 rdeča šele, ko je cesta prazna
const walkLight=()=>zeb.ph===2?1:zeb.ph===3?2:0;
// razdalja do mesta, kjer mora avto na cesti počakati (prehod ali avto, ki se vključuje)
// prednost avtobusu, ki zapelje s postajališča ali postaje na cesto
function busYield(c){
  const r=bus.run,o=r&&r.c;if(!o||o===c||!moving(o)||!(r.out||r.leg===0))return 99;
  const W=o.y<25.3,ln=W?LANE_W:LANE_E;if(!onLane(c,ln)||onLane(o,ln)&&Math.abs(Math.sin(o.a))<.06)return 99;
  if(r.leg===0&&o.y+carLen(o)/2<22.9)return 99;
  const d=(W?c.x-o.x:o.x-c.x)-carLen(c)/2-carLen(o)/2-.8;return d<-.9||d>9?99:Math.max(0,d);
}
function roadStop(c){
  if((isP2(c)&&c.state==='drive'||c.home&&c.lt===IN2)&&Math.abs(c.x-IN2)<.4&&c.y<31&&cars.some(o=>(o.state==='back'&&isP2(o)&&SPOT2[o.p2][0]<7.5)||(o.state==='out'&&isG2(o)&&!o.hide&&o.x<5.6&&o.y>31))){const z=30-c.y-carLen(c)/2;if(z>-.4)return Math.max(0,z);}
  if(isP2(c)&&Math.abs(c.y-AI2)<.8&&c.state!=='back'&&!(isG2(c)&&c.state==='drive')){ // na parkirišču pusti vzvratno zapeljati avto pred seboj
    let m=99;cars.forEach(o=>{if(o.state==='back'&&isP2(o)){const z=SPOT2[o.p2][0]-2.45-c.x-carLen(c)/2;if(z>-.4)m=Math.min(m,Math.max(0,z));}});return m;
  }
  const L=carLen(c)/2,E=onLane(c,LANE_E),W=onLane(c,LANE_W),br=c.v*c.v/(2*BRAKE);let d=99;
  if(zeb.ph&&(E||W)){const z=E?8.75-c.x-L:c.x-L-11.25;if(z>-.2&&(z>=br-.15||zeb.ph>1))d=Math.max(0,z);}
  if(E&&!isP2(c)&&!evRoad()&&cars.some(o=>isP2(o)&&o.state==='out'&&o.yield>2)){const z=OUT2-1.9-c.x-L;if(z>-.1&&z>=br-.15)d=Math.min(d,Math.max(0,z));}
  return d;
}
// avto, ki ne more na parkirišče, ne dela kolone na cesti: pelje naprej, gost pa pride peš
function passBy(c){
  const g=c.guest,y=c.fromW?LANE_E:LANE_W;
  c.guest=null;c.state='ambient';c.spot=-2;c.p2=-1;c.no=0;c.mv=c.from=c.res='';c.full=c.passed=false;c.rw=0;
  setPath(c,[[c.x,y],[c.fromW?ROAD_E:ROAD_W,y]],5,false);
  if(g){g.carObj=null;g.spot=g.p2=-1;g.foot=true;guestFromCar(g);}
}
// na cesti se že ustavlja ali je avtov preveč: novih za zdaj ne spuščaj
function roadBusy(){if(evRoad())return true;let n=0,q=0;cars.forEach(c=>{if(moving(c)&&c.y>23&&c.y<27.6&&c.x>-16&&c.x<40){n++;if(c.v<.6)q++;}});return q>=2||n>=9;}
// še na cesti pred zavojem na parkirišče
const beforeTurn=c=>c.state==='drive'&&!c.res&&!c.passed&&onLane(c,c.fromW?LANE_E:LANE_W)&&(isP2(c)?c.x<IN2-1.15:c.fromW?c.x<IN_X-1.15:c.x>IN_X+1.15);
let hold=null,ambT=1;
// je v dovozu ob mestu y kdo, ki se pred vzvratnim avtom ne more več ustaviti
function zoneBusy(y){return cars.some(o=>{if(!moving(o)||o.x<20.4||o.x>23.8)return false;const m=o.v>.3?1.4:0;return o.y>y-3.25-(o.state==='out'?m:0)&&o.y<y+2.35+(o.state==='drive'?m:0);});}
function updateCars(dt){
  updateZebra(dt);
  // iz parkirišča naenkrat vzvratno zapelje le en avto, ostali ga počakajo
  if(hold&&(hold.state==='out'||cars.indexOf(hold)<0))hold=null;
  // če se dovoz dolgo ne sprosti, ta avto spusti druge naprej in poskusi kasneje
  if(hold&&hold.state==='wantout'&&hold.wait>7){hold.wait=-6;hold=null;}
  cars.forEach(c=>{if(c.wait<0)c.wait+=dt;});
  // kdor čaka na zavoj čez izvozni pas, ima prednost pred vzvratno vožnjo
  const tw=cars.some(wantsTurn);if(tw&&hold&&hold.state==='wantout')hold=null;
  if(!hold&&!tw)hold=cars.find(c=>c.state==='wantout'&&c.spot>=0&&c.wait>=0)||null;
  if(hold&&hold.state==='wantout'){
    hold.wait+=dt;const q=spotCenter(hold.spot);
    if(!zoneBusy(q[1])&&!(q[0]<OUT_X&&hold.wait<6&&walkBehind(q[1]))&&!cars.some(o=>leftTurn(o)&&o.turn&&o.toY>q[1]-3.3&&o.toY<q[1]+2.1)){
      hold.state='back';hold.v=0;setPath(hold,[q,[OUT_X,q[1]],[OUT_X,q[1]-1.35]],.2,true);
    }
  }
  const hy=hold?spotCenter(hold.spot)[1]:0;
  // drugo parkirišče: kdor na izhod čaka najdlje, ima po 40 s prednost pred ostalimi
  let old2=null;cars.forEach(c=>{if(c.state==='wantout'&&isP2(c)&&c.wait>40&&(!old2||c.wait>old2.wait))old2=c;});
  for(const c of cars){
    if(c.state==='wantout'&&isP2(c)){
      c.wait+=dt;if(old2&&c!==old2)continue;
      if(isG2(c)){ // iz garaže šele, ko je dovoz prazen
        if(!cars.some(o=>moving(o)&&o.x<7.6&&o.y>27.4)){c.hide=false;c.v=1;driveOut(c,.2,G2OUT);}
        continue;
      }
      const q=SPOT2[c.p2];if(c.wait>=0&&clear2(q[0])){c.state='back';c.v=0;setPath(c,[q,[q[0],AI2],[q[0]-1.35,AI2]],.2,true);}
      continue;
    }
    if(c.state==='wantout'&&c.spot<0){ // iz garaže
      if(!cars.some(o=>moving(o)&&o.x<OUT_X+.5&&o.x>OUT_X-1&&o.y<GAR_OUT+3)){c.hide=false;c.v=1;driveOut(c,OUT_X,GAR_OUT);}
      continue;
    }
    if(!moving(c))continue;
    if(beforeTurn(c)){c.rw=c.v<.4&&!zeb.ph?(c.rw||0)+dt:0;if(c.rw>1.2)passBy(c);}
    const p=c.p;let vt=p.V[Math.min(p.n-1,Math.floor(c.s/PDS))];
    if(c.state!=='back'){
      let free=99;
      // po dolgem čakanju najprej prezre pravila prednosti, šele nato druge aute
      if(c.force>0)c.force-=dt;
      c.ghost=c.force>0&&c.tries>11;if(!c.ghost)free=freeAhead(c);
      const tg=turnGate(c);if(!(c.force>0&&c.state==='out'))free=Math.min(free,tg); // kdor odhaja, po čakanju spelje prvi
      let held=99;
      if(hold&&hold!==c){
        if(c.state==='drive'&&!c.turn&&c.x<IN_X+.3&&c.x>IN_X-.3&&c.toY<hy+2.4&&c.y>=hy+2.35)held=Math.min(held,c.y-(hy+2.4));
        if(c.state==='out'&&c.x>OUT_X-.3&&c.y<=hy-3.25)held=Math.min(held,hy-3.3-c.y);
      }
      let gate=Math.min(junction(c),roadStop(c),busYield(c),c.bus?busGate(c):c.home?legGate(c):99);
      if(c.state==='out'&&isP2(c)){
        const m=merge2(c);gate=Math.min(gate,m);c.yield=c.x>OUT2-.4&&c.y<29.8&&c.y>28&&c.v<.5?c.yield+dt:0; // čaka na vrzel, dokler se zares ne vključi
        if(onLane(c,LANE_E)&&c.x>OUT2+.6)c.state='ambient'; // naprej kot navaden avto na cesti
      }
      free=Math.min(free,held,gate);
      // čakanje na vrsto je običajno; tudi za tistega, ki stoji za čakajočim
      c.direct=held<.1||gate<.1;let q=c;for(let k=0;k<12&&q&&!q.direct;k++)q=q.v<.05?q.by:null;c.patient=!!(q&&q.direct);
      if(free<99)vt=Math.min(vt,free<.06?0:Math.sqrt(2*BRAKE*free));
      if(c.bus)vt=Math.min(vt,3.6);
      if(c.o){vt=c.halt?0:Math.min(vt,c.home?3.8:c.x>4&&c.x<26?2+c.o.m*.15:4.5);if(c.halt){c.direct=c.patient=true;c.still=0;}} // pred casinom pelje počasneje, ob odprtem oknu počaka
      if(evRoad())c.still=0; // med dogodkom je zastoj običajen
      if(vt<.05&&c.v<.05){c.still+=dt;if(!c.patient)c.stuck+=dt;if(c.still>90){c.still=0;c.tries=12;c.stuck=6;}if(c.stuck>5){c.stuck=0;c.tries++;c.force=1.5;}}else if(c.v>.3&&!(c.force>0))c.stuck=c.tries=c.still=0;
    }else vt=Math.min(vt,1.7);
    c.brake=vt<c.v-.02||c.v<.05;
    c.v=vt>c.v?Math.min(vt,c.v+3.2*dt):Math.max(vt,c.v-9*dt);
    c.bump=false;stepCar(c,c.v*dt);if(c.v>.02)rollCar(c,dt);
    if(c.s>=p.len-.02){
      c.s=p.len;placeCar(c);c.v=0;
      if(c.state==='drive'){
        c.state='parked';if(c.spot<0&&(!isP2(c)||isG2(c)))c.hide=true;
        if(c.guest)guestFromCar(c.guest);
      }else if(c.state==='back'){
        driveOut(c,c.x,c.y);
      }else if(!busStopped(c))c.dead=true;
    }
    if((c.x<-16||c.x>44)&&(c.left||c.state==='ambient')){const d=Math.cos(c.a)<0?-1:1;if(d*c.x>0&&outside(c.x,c.y,d))c.dead=true;} // izgine šele zunaj pogleda
    const b=moving(c)&&c.state!=='back'?turnSide(c):0;
    if(b!==(c.sig||0)){c.sig=b;c.sigT=0;}else c.sigT=(c.sigT||0)+dt;
  }
  for(let i=cars.length-1;i>=0;i--)if(cars[i].dead)cars.splice(i,1);
  ambT-=dt;
  if(ambT<=0){
    ambT=4+Math.random()*4;
    const east=Math.random()<.5,y=east?LANE_E:LANE_W,x=east?fromWest(y):fromEast(y);
    const queue=cars.filter(o=>moving(o)&&onLane(o,y)&&o.v<1).length;
    if(queue<2&&!roadBusy()&&!cars.some(o=>moving(o)&&onLane(o,y)&&(east?o.x<x+4:o.x>x-4))){
      const r=rndCar(),c=newCar(r[0],r[1],-2);c.state='ambient';c.fromW=east;
      setPath(c,[[x,y],[east?ROAD_E:ROAD_W,y]],5,false);c.v=4.5;cars.push(c);
    }
  }
}
// ----- legendarni avti -----
// vozijo v prometu po svojem pasu kot ostali avti; ujeti gredo v zbirko (S.legs: id -> kolikokrat ujet)
const LEG=[
  {id:'ace',n:'Golden Ace',k:5,col:'#f2b92e',acc:'#fff3c4',m:1,t:'Every casino owner dreams of this one.'},
  {id:'flush',n:'Royal Flush',k:6,col:'#b3142c',acc:'#f2cf6a',m:1.2,t:'Five aces under the hood.'},
  {id:'joker',n:'Midnight Joker',k:5,col:'#5b2a9a',acc:'#7dff9b',m:1.4,t:'You never know where it turns up next.'},
  {id:'diamond',n:'Diamond Dealer',k:8,col:'#8fdcf2',acc:'#ffffff',m:1.6,t:'Polished every morning by three butlers.'},
  {id:'viper',n:'Neon Viper',k:5,col:'#2fd64a',acc:'#14181f',m:1.8,t:'Glows brighter than the slot machines.'},
  {id:'seven',n:'Lucky Seven',k:6,col:'#f4f4f6',acc:'#d8203a',m:1.8,t:'Its number plate is 777, of course.'},
  {id:'rocket',n:'Jackpot Rocket',k:5,col:'#f0641e',acc:'#ffe14d',m:2,t:'Gone before the coins stop falling.'},
  {id:'bull',n:'Iron Bull',k:7,col:'#5f6875',acc:'#f2b92e',m:2,t:'Parks wherever it wants.'},
  {id:'spade',n:'Phantom Spade',k:8,col:'#1d2030',acc:'#9aa8ff',m:2.2,t:'Only the headlights give it away.'},
  {id:'ruby',n:'Ruby Comet',k:5,col:'#e0246a',acc:'#ffd1e2',m:2.4,t:'Seen once in a lucky night.'},
  {id:'baron',n:'Emerald Baron',k:7,col:'#0f8a5a',acc:'#f2cf6a',m:2.6,t:'Belongs to a very rich, very secret guest.'},
  {id:'high',n:'Rainbow High Roller',k:8,col:'#ff5b5b',acc:'#ffffff',rainbow:true,m:3,t:'The rainbow never looks the same twice.'},
  {id:'truck',n:'Money Truck',k:13,col:'#e9b32c',acc:'#fff3c4',m:2.6,tr:'cash',t:'Nobody told the driver that the roof is open.'},
  {id:'ice',n:'Ice Queen',k:14,col:'#a5def5',acc:'#ffffff',m:2.2,tr:'snow',t:'So cool that the road freezes behind it.'},
  {id:'retro',n:'Retro King',k:15,col:'#22b3ab',acc:'#fff6e0',m:2.4,cl:1,t:'Seventy years old and still the star of the Strip.'},
  {id:'galaxy',n:'Galaxy X',k:16,col:'#5a2fc0',acc:'#59f0ff',m:3.5,rare:1,t:'It needs no wheels and nobody knows where it lands.'},
  // ultra legendarni: redkejši in trikrat več denarja
  {id:'tokyo',n:'Tokyo Legend',k:17,col:'#1f5ad6',acc:'#dfe8ff',m:5,u:1,t:'Every night racer has a poster of it.'},
  {id:'demon',n:'Street Demon',k:18,col:'#8fe01c',acc:'#14161c',m:5,u:1,t:'It lifts its front wheels when the light turns green.'},
  {id:'drift',n:'Drift Samurai',k:19,col:'#f2701a',acc:'#ffffff',m:5.5,u:1,t:'It takes every corner sideways.'},
  {id:'forty',n:'Red Forty',k:20,col:'#dc1820',acc:'#ffffff',m:6,u:1,t:'Loud, red and older than most of its fans.'},
  {id:'matador',n:'Golden Matador',k:22,col:'#f8d010',acc:'#14161c',m:7,u:1,t:'The doors open up to the sky.'}
];
let leg=null,ev=null; // ev: dogodek (rop, zvezdnik, izpad elektrike)
const legCount=()=>LEG.filter(o=>S.legs[o.id]).length;
// denar: nekaj minut običajnega zaslužka, za nov avto dvojno
const legCash=(o,isNew)=>Math.max(100,Math.floor(incMin()/(boostOn()?2:1)*.3*o.m*(isNew?2:1)));
function legNext(){
  // približno vsak osmi je ultra legendaren, najpozneje pa deseti
  const u=S.legU>=9||S.legU>0&&Math.random()<.125;S.legU=u?0:S.legU+1;
  const pool=LEG.filter(o=>!!o.u===u),fresh=pool.filter(o=>!S.legs[o.id]),all=fresh.length?fresh:pool;let L=all.filter(o=>o.id!==S.legLast);
  if(L.length>1&&Math.random()<.7)L=L.filter(o=>!o.rare);
  return L.length?L[(Math.random()*L.length)|0]:all[0];
}
const busy=()=>!!(coll.on||evBusy()||$('tut')||$('away')||$('confirm')||$('report')||$('menu').classList.contains('on')||$('help').classList.contains('on'));
function updateLeg(dt){
  const halt=!!(panel||!S.open||busy()||!leg&&air&&air.st==='in');if(leg)leg.halt=halt;
  if(halt)return; // ne beži, ko je odprto okno
  if(leg&&leg.home){legHome(dt);return;}
  if(!leg){
    S.legT-=dt;if(S.legT>0)return;
    const o=legNext(),d=Math.random()<.5?1:-1;S.legLast=o.id;S.legT=240+Math.random()*120;
    // v desno po spodnjem, v levo po zgornjem pasu; začne za zadnjim avtom v svojem pasu
    const y=d>0?LANE_E:LANE_W;let x=d>0?fromWest(y):fromEast(y);
    cars.forEach(c=>{if(moving(c)&&onLane(c,y)){if(d>0){if(c.x<10)x=Math.min(x,c.x-2.6);}else if(c.x>26)x=Math.max(x,c.x+2.6);}});
    leg=newCar(o.col,o.k,-2);leg.o=o;leg.d=d;leg.state='ambient';leg.fromW=d>0;
    setPath(leg,[[x,y],[d>0?ROAD_E:ROAD_W,y]],5,false);leg.v=4.5;cars.push(leg);sfx(o.u?'ultra':'leg');legBanner(true);return;
  }
  if(cars.indexOf(leg)<0){const n=leg.o.n;leg=null;legBanner(false);toast(n+' got away! Another legendary car comes in a few minutes.');}
}
function legCol(o){return o.rainbow?hexHue(clock*70):o.col;}
function hexHue(h){const f=n=>{const k=(n+(((h%360)+360)%360)/30)%12;return Math.round(255*(.58-.4*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return '#'+f(0)+f(8)+f(4);}
const legSpr=new Map();
function drawLeg(){
  const p=P(leg.x,leg.y,0);if(!seen(p[0]-90,p[1]-90,p[0]+90,p[1]+50))return;
  const lc=Math.cos(leg.a),ls=Math.sin(leg.a),tr=(s,t,z)=>P(-s*lc-t*ls,-s*ls+t*lc,z); // sled za avtom
  const o=leg.o,col=legCol(o),glowC=o.id==='spade'?o.acc:col;
  ctx.save();ctx.translate(p[0],p[1]);
  // sij pod avtom in utripajoč krog, ki vabi k dotiku
  ctx.save();ctx.scale(1,.5);const g=ctx.createRadialGradient(0,0,6,0,0,62);g.addColorStop(0,glowC+'cc');g.addColorStop(1,glowC+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,62,0,6.3);ctx.fill();
  const q=(clock*.9)%1;ctx.globalAlpha=leg.home?0:1-q;ctx.strokeStyle='#fff6c0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,34+q*34,0,6.3);ctx.stroke();ctx.restore();
  // avto je vnaprej narisan v šestih zasukih koles, mavrični menja barvo in se riše sproti
  {const st=Math.PI*2/(CARS[o.k].spokes||5),n=CARS[o.k].hover?0:((Math.floor((leg.roll||0)/st*6)%6)+6)%6,art=roll=>{ctx.save();ctx.scale(1.22,1.22);drawCar({x:0,y:0,a:leg.home?leg.a:leg.d>0?0:Math.PI,roll:roll,k:o.k,col:col,acc:o.acc,brake:false,state:'drive'});ctx.restore();};
   if(o.rainbow||!CACHE||Math.abs(Math.sin(leg.a))>.03)art(leg.roll);
   else{const c=lruGet(legSpr,o.id+leg.d+n,6);if(stale(c,1)){bake(c,-76,-92,76,54,()=>art(n*st/6));c.ver=1;}ctx.restore();stamp(c,p[0],p[1]);ctx.save();ctx.translate(p[0],p[1]);}}
  // za avtom ostajajo iskrice, bankovci ali snežinke
  if(o.tr)for(let k=0;k<9;k++){const a=(clock*(o.tr==='cash'?.8:.55)+k/9)%1,b=tr(.8+a*2.6,((k*.37)%1-.5)*1.1,o.tr==='cash'?1.15*(1-a*a)+.12*Math.sin(clock*5+k):.9*(1-a)+.1);ctx.globalAlpha=Math.min(1,(1-a)*2);
    if(o.tr==='cash'){ctx.save();ctx.translate(b[0],b[1]);ctx.rotate(Math.sin(clock*4+k*2)*.8);ctx.scale(1,.55+.4*Math.cos(clock*5+k));ctx.fillStyle='#4fae5c';ctx.strokeStyle='#1d4a27';ctx.lineWidth=.7;ctx.fillRect(-5,-2.8,10,5.6);ctx.strokeRect(-5,-2.8,10,5.6);ctx.fillStyle='#d9f2c8';ctx.beginPath();ctx.arc(0,0,1.6,0,6.3);ctx.fill();ctx.restore();}
    else{ctx.strokeStyle='#eafaff';ctx.lineWidth=1.1;ctx.beginPath();for(let q=0;q<3;q++){const e=q*Math.PI/3+clock+k,X=Math.cos(e)*3.6,Y=Math.sin(e)*3.6;ctx.moveTo(b[0]-X,b[1]-Y);ctx.lineTo(b[0]+X,b[1]+Y);}ctx.stroke();}}
  else for(let k=0;k<(o.u?14:8);k++){const a=(clock*1.6+k/(o.u?14:8))%1,b=tr(.9+a*1.9,((k*.37)%1-.5)*.7,.12+((k*.61)%1)*.5),s=(1-a)*4.5;ctx.globalAlpha=1-a;ctx.fillStyle=k&1?'#fff6c0':glowC;ctx.beginPath();ctx.moveTo(b[0],b[1]-s);ctx.lineTo(b[0]+s*.5,b[1]);ctx.lineTo(b[0],b[1]+s);ctx.lineTo(b[0]-s*.5,b[1]);ctx.closePath();ctx.fill();}
  ctx.globalAlpha=1;ctx.restore();
}
function legTap(px,py){
  if(!leg||leg.home)return false;
  const p=P(leg.x,leg.y,.3),d=Math.hypot(cam.x+p[0]*cam.z-px,cam.y+p[1]*cam.z-py);
  if(d>Math.max(48,64*cam.z))return false;
  const o=leg.o,isNew=!S.legs[o.id],v=legCash(o,isNew);
  fxBurst(leg.x,leg.y,70);spawnCoins(leg.x,leg.y,16);
  S.legs[o.id]=(S.legs[o.id]|0)+1;S.money+=v;legBanner(false);sfx('level');save();
  leg.got={t:'caught',id:o.id,isNew:isNew,v:v};leg.home=1;leg.ht=0;legRoute(leg);
  toast('🏎️ Caught! '+o.n+' drives to your garage. 💵 +'+fmt(v));return true;
}
// pot do garaže po predpisih: z desne strani ceste naravnost noter, z nasprotnega pasu pa obrne čez drugo parkirišče
const GATEX=26.2;
function legRoute(c){
  const in2=[[GATEX,31.4]],E=c.y>25.3;c.lt=0;
  if(E&&c.x<GATEX-2){setPath(c,[[c.x,LANE_E],[GATEX,LANE_E]].concat(in2),.4,false);return;}
  if(!E&&S.park2&&c.x>IN2+2.6){c.lt=IN2;setPath(c,[[c.x,LANE_W],[IN2,LANE_W],[IN2,AI2],[OUT2,AI2],[OUT2,LANE_E],[GATEX,LANE_E]].concat(in2),.4,false);return;}
  if(!E&&c.x>GATEX+2.6){c.lt=GATEX;setPath(c,[[c.x,LANE_W],[GATEX,LANE_W]].concat(in2),.4,false);return;}
  c.away=true;c.free=true; // prepozno za zavoj: obrne zunaj mape in se vrne po drugem pasu
}
// pri zavoju čez nasprotni pas počaka, da je prost
function legGate(c){
  if(!c.lt||!onLane(c,LANE_W)||c.x<c.lt+.9)return 99;
  const d=c.x-carLen(c)/2-c.lt-1.25;if(d<-.4||d>3||(c.lw||0)>16)return 99;
  if(cars.some(o=>o!==c&&moving(o)&&(onLane(o,LANE_E)&&o.x>c.lt-9&&o.x<c.lt+2.2||c.lt===IN2&&o.y>27.4&&o.y<33&&o.x<7.4&&o.x>1.5))){if(c.v<.1)c.lw=(c.lw||0)+.03;return Math.max(0,d);}
  return 99;
}
function legHome(dt){ // vožnja ujetega avta domov
  const c=leg,done=()=>{const g=c.got,i=cars.indexOf(c);if(i>=0)cars.splice(i,1);leg=null;openPanel(g);};
  if(cars.indexOf(c)<0){
    if(!c.away){done();return;}
    const E=!c.fromW,y=E?LANE_E:LANE_W;let x=E?fromWest(y):Math.max(30,fromEast(y));cars.forEach(o=>{if(moving(o)&&onLane(o,y)){const g=carLen(o)/2+1.5;x=E?(o.x<10?Math.min(x,o.x-g):x):o.x>26?Math.max(x,o.x+g):x;}});
    Object.assign(c,{x:x,y:y,a:E?0:Math.PI,away:false,dead:false,fromW:E,state:'ambient',res:'',passed:false,no:0,from:'',v:3.6,stuck:0,still:0});cars.push(c);legRoute(c);return;
  }
  c.ht+=dt;if(c.ht>75){done();return;}
  if(c.lt===IN2&&c.state==='ambient'&&c.y>28.8){c.state='out';c.left=true;c.p2=0;c.yield=0;c.fromW=true;c.res=c.from='';c.passed=false;c.no=0;}
  else if(c.state==='ambient'&&c.p2>=0){c.p2=-1;c.left=false;}
  c.d=Math.cos(c.a)>=-.1?1:-1;
}
function legBanner(on){const e=$('legb');e.classList.toggle('on',on);if(on){const o=leg.o;e.classList.toggle('ultra',!!o.u);e.querySelector('b').textContent=(o.u?'🏁 ':'🏎️ ')+(S.legs[o.id]?o.n+' is back!':o.u?'ULTRA LEGENDARY!':o.cl?'Legendary classic!':'Legendary car!');e.querySelector('span').textContent='Tap the car to catch it!';}}
// kamera na cesto, proti avtu
function lookAtLeg(){closeColl(true);if(!leg){if(air){closePanel();airCam=true;}return;}airCam=false;closePanel();leg.free=false;}
// Približa se avtu in mu sledi, dokler ni ujet ali ne odpelje, nato se vrne na prejšnji pogled. Premik s prstom sledenje prekine (napis ga vrne).
let legCam=null,softT=0; // pogled pred sledenjem
const LEGZ=1.5,legY=()=>Math.max(H*.52,Math.min(H-85,300)); // na nizkem zaslonu pod napisom
function freeCam(){if(coll.on)coll.free=true;if(ev)ev.free=true;if(airCam){airCam=false;softT=.7;}if(legCam){legCam=null;softT=.7;}if(leg)leg.free=true;}
const zoomTo=(z,k)=>{cam.z=Math.abs(z-cam.z)<.012?z:cam.z+(z-cam.z)*k;}; // povečava se mora ustaliti, sicer se vse slike rišejo znova
function followLeg(dt){
  if(!leg&&!legCam)return false;
  if(leg&&!leg.free&&!legCam){if(drag.active||pinch)return false;legCam={w:screenToWorld(W/2,legY(),0),z:cam.z};}
  if(!legCam)return false;
  const t=leg?[clamp(leg.x+(leg.home?0:leg.d*.8),0,leg.home?27:23),leg.y,Math.max(LEGZ,legCam.z)]:[legCam.w[0],legCam.w[1],legCam.z],c=screenToWorld(W/2,legY(),0),k=1-Math.exp(-dt*(leg?4.5:6));
  const x=c[0]+(t[0]-c[0])*k,y=c[1]+(t[1]-c[1])*k;zoomTo(t[2],k);
  const p=P(x,y,0);cam.x=W/2-p[0]*cam.z;cam.y=legY()-p[1]*cam.z;
  if(!leg&&Math.hypot(t[0]-x,t[1]-y)<.05&&Math.abs(cam.z-t[2])<.01){cam.z=t[2];legCam=null;}
  return true;
}
// ----- zbirateljska garaža: samo ujeti avti, ograja, kamere, stražar in streha, ki se odpre -----
const CG={x0:20.3,x1:32.3,y0:29.5,y1:38.7,rz:1.9,gx0:25.1,gx1:27.3},inColl=(x,y)=>x>CG.x0-.2&&x<CG.x1+.2&&y>CG.y0-.2&&y<CG.y1+.3;
const COLLP=(()=>{const L=[];let a=0,u=0;LEG.forEach(o=>{L.push(o.u?{o:o,x:21.6+u++*1.6,y:36.85}:{o:o,x:21.35+(a%8)*1.42,y:a<8?31.15:34,i:a++});});return L;})();
const coll={on:false,bus:false,b:1,a:1,home:null,free:false,sel:null},collBase={},collRoofP={};
const collKey=()=>LEG.map(o=>S.legs[o.id]?1:0).join('');
function openColl(b){
  if(coll.on||!S.open||ev||tut||b===true&&!S.bus)return;
  coll.bus=b===true;  closePanel();airCam=false;if(leg)leg.free=true;
  coll.home=legCam||{w:screenToWorld(W/2,legY(),0),z:cam.z};legCam=null;coll.on=true;coll.free=false;coll.sel=null;collHud();sfx('up');
}
function closeColl(now){
  if(!coll.on)return;coll.on=false;coll.sel=null;collHud();
  if(now){coll.a=coll.b=1;return;}
  legCam=coll.home;sfx('tap');
}
function followColl(dt){
  coll.a=clamp(coll.a+(coll.on&&!coll.bus?-dt:dt)*2.6,0,1);coll.b=clamp(coll.b+(coll.on&&coll.bus?-dt:dt)*2.6,0,1);
  if(!coll.on)return false;
  const fy=H*.5,c=screenToWorld(W/2,fy,0);let x,y;
  if(!coll.free){const k=1-Math.exp(-dt*5);x=c[0]+((coll.bus?38.2:26.3)-c[0])*k;y=c[1]+((coll.bus?14.6:34.1)-c[1])*k;zoomTo(clamp(Math.min(W/560,H/420),.72,1.35),k);}
  else if(coll.bus){x=clamp(c[0],34,42);y=clamp(c[1],9,21);}else{x=clamp(c[0],21,31.6);y=clamp(c[1],30,38);}
  const p=P(x,y,0);cam.x=W/2-p[0]*cam.z;cam.y=fy-p[1]*cam.z;return true;
}
function collHud(){
  document.body.classList.toggle('coll',coll.on);if(!coll.on)return;if(coll.bus){busHud();return;}
  const o=coll.sel,n=legCount(),q=o&&(S.legs[o.id]|0),c=o?legClass(o):null;
  $('collb').innerHTML=o?'<i class="'+c.k+'">'+c.t+'</i><b>'+(q?o.n:'???')+'</b><span>'+(q?o.t+' Caught '+q+'x.':'Not caught yet. Watch the road!')+'</span>'
    :'<b>🏎️ '+n+' / '+LEG.length+' cars</b><span>'+(n?'Tap a car to see its story.':'Catch a legendary car on the road and it will be parked here.')+'</span>';
}
function collTap(px,py){
  if(coll.bus){let b=null,m=1e9;BUSES.forEach((q,i)=>{const p=P(DEP.cx,depY(i),q.h*.5),d=Math.hypot((cam.x+p[0]*cam.z-px)*.55,cam.y+p[1]*cam.z-py);if(d<m){m=d;b=i;}});coll.sel=m<34*cam.z?b:null;if(coll.sel!=null)sfx('tap');collHud();return;}
  let b=null,m=1e9;COLLP.forEach(q=>{const p=P(q.x,q.y,.3),d=Math.hypot(cam.x+p[0]*cam.z-px,cam.y+p[1]*cam.z-py);if(d<m){m=d;b=q;}});
  coll.sel=m<Math.max(30,34*cam.z)?b.o:null;if(coll.sel)sfx('tap');collHud();
}
const legClass=o=>o.u?{k:'u',t:'Ultra legendary'}:o.cl?{k:'c',t:'Classic'}:{k:'l',t:'Legendary'};
function collFence(side,gate){ // ograja: zid, palice in zlate konice
  const g=CG,X=side==='x0'?g.x0:g.x1,Y=side==='y0'?g.y0:g.y1,al=side[0]==='y',a=al?g.x0:g.y0,b=al?g.x1:g.y1,pt=(t,z)=>al?P(t,Y,z):P(X,t,z);
  [[a,gate?g.gx0:b]].concat(gate?[[g.gx1,b]]:[]).forEach(r=>{
    if(al)box(r[0],Y-.06,r[1]-r[0],.12,0,.13,'#4a4e5a');else box(X-.06,r[0],.12,r[1]-r[0],0,.13,'#4a4e5a');
    const n=Math.round((r[1]-r[0])/.24);ctx.strokeStyle='#14161d';ctx.lineWidth=1.1;ctx.beginPath();for(let k=0;k<=n;k++){const t=r[0]+(r[1]-r[0])*k/n,p=pt(t,.1),q=pt(t,.72);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);}ctx.stroke();
    line(pt(r[0],.24),pt(r[1],.24),'#14161d',1.5);line(pt(r[0],.62),pt(r[1],.62),'#14161d',1.5);
    ctx.fillStyle='#e0b040';for(let k=0;k<=n;k++){const q=pt(r[0]+(r[1]-r[0])*k/n,.74);ctx.fillRect(q[0]-.8,q[1]-2.2,1.6,2.8);}
    for(let t=r[0];t<=r[1]+.01;t+=(r[1]-r[0])/Math.max(1,Math.round((r[1]-r[0])/3)))al?box(t-.09,Y-.09,.18,.18,0,.84,'#2b2f3a'):box(X-.09,t-.09,.18,.18,0,.84,'#2b2f3a');
  });
}
const COLLCAM=[[CG.x0,CG.y0,-1,-1],[CG.x1,CG.y0,1,-1],[CG.x0,CG.y1,-1,1],[CG.x1,CG.y1,1,1]];
function collCam(q){ // kamera na drogu
  const x=q[0],y=q[1],t=P(x,y,2.5),e=P(x+q[2]*.34,y+q[3]*.34,2.38);line(P(x,y,0),t,'#2b2f3a',3);line(P(x,y,0),P(x,y,2.5),'rgba(255,255,255,.18)',.8);
  line([t[0],t[1]+1],[e[0],e[1]-2],'#4a4e5a',2);ctx.lineCap='round';line([t[0]+(e[0]-t[0])*.35,t[1]+(e[1]-t[1])*.35-1],e,'#eef1f6',7);line([t[0]+(e[0]-t[0])*.95,t[1]+(e[1]-t[1])*.95-.4],e,'#14161d',5.4);ctx.lineCap='butt';
}
function collBaseArt(){
  const g=CG,R=(x0,y0,x1,y1,c)=>poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],c);
  R(g.x0-.35,g.y0-.35,g.x1+.35,g.y1+.35,'#8f939d');R(g.gx0,27.9,g.gx1,g.y0+.2,ASPH);
  // poliran temen pod s ploščami
  R(g.x0,g.y0,g.x1,g.y1,'#2c303c');for(let a=0;a<12;a++)for(let b=0;b<9.2;b++)if(a+b&1)R(g.x0+a,g.y0+b,g.x0+a+1,Math.min(g.y1,g.y0+b+1),'#343947');
  {const a=P(g.x0,g.y0),b=P(g.x1,g.y1),gr=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.45,'rgba(190,210,255,.13)');gr.addColorStop(.6,'rgba(255,255,255,0)');poly([P(g.x0,g.y0),P(g.x1,g.y0),P(g.x1,g.y1),P(g.x0,g.y1)],gr);}
  R(21,35.55,31.6,38.3,'#8e1730');R(21.12,35.67,31.48,38.18,'#b3203e');
  COLLP.forEach(q=>{const have=S.legs[q.o.id],p=P(q.x,q.y);
    if(q.o.u){[[.9,'#15171f'],[.85,'#e0b040'],[.77,'#3a3f4e']].forEach(e=>{ctx.fillStyle=e[1];ctx.beginPath();ctx.ellipse(p[0],p[1]-3,e[0]*45,e[0]*22.5,0,0,6.3);ctx.fill();});
      const gr=ctx.createRadialGradient(p[0],p[1]-3,2,p[0],p[1]-3,35);gr.addColorStop(0,'rgba(255,120,215,.6)');gr.addColorStop(1,'rgba(255,120,215,0)');ctx.save();ctx.translate(0,(p[1]-3)*.5);ctx.scale(1,.5);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p[0],p[1]-3,35,0,6.3);ctx.fill();ctx.restore();}
    else{ctx.strokeStyle=q.o.cl?'#f0a050':'#e0b040';ctx.lineWidth=1.4;ctx.beginPath();[[-.62,1.15],[-.62,-1.15],[.62,-1.15],[.62,1.15]].forEach((e,k)=>{const c=P(q.x+e[0],q.y+e[1]);k?ctx.lineTo(c[0],c[1]):ctx.moveTo(c[0],c[1]);});ctx.stroke();}
    if(!have){ctx.save();ctx.translate(p[0],p[1]-(q.o.u?3:0));ctx.transform(.9,.45,-.9,.45,0,0);ctx.fillStyle='rgba(255,255,255,.42)';ctx.font='900 30px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',0,1);ctx.restore();}});
  collCam(COLLCAM[0]);collFence('x0');collFence('y0',1);collCam(COLLCAM[1]);
  // stražarska hišica in stražar ob vhodu
  box(27.75,28.5,.95,.8,0,1.15,'#e9edf4');box(27.66,28.41,1.13,.98,1.15,1.27,'#1f2b4d');poly([P(27.85,29.3,.5),P(28.6,29.3,.5),P(28.6,29.3,1),P(27.85,29.3,1)],'#58788f','#1f2b4d',1);poly([P(28.7,28.6,.5),P(28.7,29.2,.5),P(28.7,29.2,1),P(28.7,28.6,1)],'#46647a','#1f2b4d',1);
  person(27.35,29.15,{col:'#23355c',pants:'#1b2740',skin:'#c98f62',hair:'#1b2740',hat:'#1b2740'});
  COLLP.slice().sort((a,b)=>a.x+a.y-b.x-b.y).forEach(q=>{if(S.legs[q.o.id]){ctx.save();if(q.o.u)ctx.translate(0,-3);drawCar({x:q.x,y:q.y,a:Math.PI/2,k:q.o.k,col:q.o.rainbow?'#ff4fa0':q.o.col,acc:q.o.acc,brake:false,state:'parked'});ctx.restore();}});
  collFrontArt();
}
function collFrontArt(){collCam(COLLCAM[2]);collFence('y1');collFence('x1');collCam(COLLCAM[3]);}
function collRoofArt(){
  const g=CG,x0=g.x0+.3,x1=g.x1-.3,y0=g.y0+.3,y1=g.y1-.45,z=g.rz;
  poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],'rgba(6,8,18,.42)');
  const post=(x,y)=>box(x-.1,y-.1,.2,.2,0,z,'#3a3f4e');[x0+.2,(x0+x1)/2,x1-.2].forEach(x=>{post(x,y0+.2);});[(y0+y1)/2,y1-.2].forEach(y=>{post(x0+.2,y);post(x1-.2,y);});post((x0+x1)/2,y1-.2);
  box(x0,y0,x1-x0,y1-y0,z,z+.3,'#27304f');
  const t=z+.3,R=(a,b,c,d,f,s)=>poly([P(a,b,t),P(c,b,t),P(c,d,t),P(a,d,t)],f,s||f,.8);
  // rob, pločevina in strešna okna
  R(x0+.16,y0+.16,x1-.16,y1-.16,'#33406a','#e0b040');for(let x=x0+.7;x<x1-.3;x+=.6)line(P(x,y0+.2,t),P(x,y1-.2,t),'rgba(0,0,0,.16)',1.2);
  for(let a=0;a<3;a++)[0,1].forEach(b=>{const X=x0+.9+a*3.5,Y=y0+.9+b*3.9;if(a===1)return;R(X,Y,X+2.6,Y+2.3,'#1b2338','#aeb8cc');const p=P(X,Y,t),q=P(X+2.6,Y+2.3,t),gr=ctx.createLinearGradient(p[0]-60,p[1],q[0]+60,q[1]);gr.addColorStop(0,'#bfe4f6');gr.addColorStop(.5,'#6fa6c8');gr.addColorStop(1,'#3e6a8c');R(X+.1,Y+.1,X+2.5,Y+2.2,gr);line(P(X+1.3,Y+.1,t),P(X+1.3,Y+2.2,t),'#aeb8cc',1.4);});
  // znak na sredini strehe
  {const c=P((x0+x1)/2,(y0+y1)/2,t);ctx.save();ctx.translate(c[0],c[1]);ctx.scale(1,.5);ctx.rotate(Math.PI/4);[[58,'#e0b040'],[52,'#8e1730'],[47,'#b3203e']].forEach(e=>{ctx.fillStyle=e[1];ctx.beginPath();ctx.arc(0,0,e[0],0,6.3);ctx.fill();});ctx.fillStyle='#ffe9a8';ctx.font='900 17px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('LEGENDS',0,-10);ctx.fillText('GARAGE',0,11);ctx.restore();}
  // svetlobni napis na sprednjem robu
  {const c=P((x0+x1)/2,y1,z+.1);ctx.save();ctx.translate(c[0],c[1]);ctx.transform(1,.5,0,1,0,0);ctx.fillStyle='#14182a';rr(-84,-13,168,26,5);ctx.fill();ctx.strokeStyle='#e0b040';ctx.lineWidth=1.8;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='900 15px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#ffb020';ctx.shadowBlur=6;ctx.fillText('RARE SUPERCARS',0,1);ctx.restore();}
  collFrontArt();
}
function collView(q){ // pas, ki ga kamera pregleduje, in rdeča lučka
  const s=Math.sin(clock*.7+q[0]),x=q[0]+q[2]*.34,y=q[1]+q[3]*.34,a=Math.atan2(q[3],q[2])+s*.55,f=(d,r)=>P(x+Math.cos(a+d)*r,y+Math.sin(a+d)*r),e=P(x,y,2.36),g=f(0,2.6),gr=ctx.createLinearGradient(e[0],e[1],g[0],g[1]);
  gr.addColorStop(0,'rgba(120,215,255,.34)');gr.addColorStop(1,'rgba(120,215,255,.03)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(e[0],e[1]);[-.3,-.1,.1,.3].forEach(d=>{const p=f(d,2.9);ctx.lineTo(p[0],p[1]);});ctx.closePath();ctx.fill();
  if(clock%1.2<.6){const p=P(q[0],q[1],2.56);ctx.fillStyle='rgba(255,50,40,.35)';ctx.beginPath();ctx.arc(p[0],p[1],4,0,6.3);ctx.fill();ctx.fillStyle='#ff3a2a';ctx.beginPath();ctx.arc(p[0],p[1],1.8,0,6.3);ctx.fill();}
}
function drawColl(){
  const g=CG,x0=P(g.x0,g.y1)[0]-34,x1=P(g.x1,g.y0)[0]+34,y0=P(g.x0,g.y0)[1]-92,y1=P(g.x1,g.y1)[1]+16;if(!seen(x0,y0,x1,y1))return;
  cached(collBase,collKey(),x0,y0,x1,y1,collBaseArt);
  if(coll.sel){const q=COLLP.find(e=>e.o===coll.sel),p=P(q.x,q.y,1.25),b=Math.sin(clock*6)*2;ctx.fillStyle='#ffe14d';ctx.strokeStyle='#5a3d00';ctx.lineWidth=1.5;ctx.beginPath();[[0,9],[-8,-2],[-3,-2],[-3,-10],[3,-10],[3,-2],[8,-2]].forEach((e,k)=>k?ctx.lineTo(p[0]+e[0],p[1]+e[1]+b):ctx.moveTo(p[0]+e[0],p[1]+e[1]+b));ctx.closePath();ctx.fill();ctx.stroke();}
  if(coll.a>0){ctx.save();ctx.globalAlpha=coll.a;cached(collRoofP,1,x0,y0,x1,y1,collRoofArt);ctx.restore();}
  if(Q<4)COLLCAM.forEach(collView);
}
const legPics={};
function legPic(o){ // slika za knjigo
  if(legPics[o.id])return legPics[o.id];
  const c=document.createElement('canvas');c.width=300;c.height=200;const old=ctx;ctx=c.getContext('2d');
  try{ctx.setTransform(2.55,0,0,2.55,150,118);drawCar({x:0,y:0,a:0,k:o.k,col:o.rainbow?'#ff4fa0':o.col,acc:o.acc,brake:false,state:'drive'});}finally{ctx=old;}
  return legPics[o.id]=picURL(c);
}

function footPath(g){ // pot med avtom in pločnikom
  if(g.bus)return busFoot(g);
  if(isP2(g)){const z=9.35+(g.ph/6)*1.3;if(isG2(g))return [[2.3,30.55],[2.35,28.6],[z,28.35],[z,22.74]];const q=SPOT2[g.p2],x=q[0]+.55;return [[x,q[1]],[x,28.6],[z,28.35],[z,22.74]];}
  if(g.foot)return [[g.state==='leave'?-60:clamp(viewL(22.74)-1.5,-40,-1),22.74]];
  if(g.spot<0)return [[20.72,11.3],[FOOT_X,13],[FOOT_X,20.8],[21.05,21.5],[20.75,22.74]];
  const q=spotCenter(g.spot),y=q[1]+.56;
  return [[q[0],y],[FOOT_X,y],[FOOT_X,Math.max(y,20.8)],[21.05,21.6],[20.75,22.74]];
}
const gateX=g=>10+(g.lane-10)*.6; // med stebroma vhoda
function guestFromCar(g){
  const f=footPath(g);
  g.x=g.lane;g.y=20.8;chooseNext(g);
  g.x=f[0][0];g.y=f[0][1];g.path=f.slice(1).concat([[gateX(g),22.74],[gateX(g),20.8]],g.path);
}
// na parkirišču počaka, če mu avto ravno zapelje pred nos
function carNear(g,wp){
  if(!(g.y<23?g.x>18.6:g.y>28.2))return false;
  const dx=wp[0]-g.x,dy=wp[1]-g.y,d=Math.hypot(dx,dy)||1,x=g.x+dx/d*.3,y=g.y+dy/d*.3;
  return cars.some(c=>{
    if(!moving(c)||c.v<.35||Math.abs(c.x-x)>1.6||Math.abs(c.y-y)>1.6)return false;
    const h=carLen(c)/2,ca=Math.cos(c.a),sa=Math.sin(c.a),q=(c.rev?-1:1)*.35;
    const D=(px,py)=>{const u=(px-c.x)*ca+(py-c.y)*sa-q,v=-(px-c.x)*sa+(py-c.y)*ca;return Math.hypot(Math.max(0,Math.abs(u)-h),Math.max(0,Math.abs(v)-.3));};
    const n=D(x,y);return n<.22&&n<=D(g.x,g.y);
  });
}
// za avtom na prvem parkirišču nekdo hodi
const walkBehind=y=>guests.some(g=>(g.state==='walk'||g.state==='leave')&&g.x>19.5&&g.x<22.6&&Math.abs(g.y-y)<.62);
// VIP gost v zlatem: pride vsakih nekaj minut, dotik prinese napitnino
// čas do naslednjega se shrani, zato ga ponovni zagon ne prikliče prej
const vipGuest=()=>guests.find(g=>g.vip&&!g.dead);
function makeVip(g){
  if(S.air||S.vipT>0||panel||busy()||leg||vipGuest())return; // z letališčem pride VIP z letalom
  S.vipT=200+Math.random()*100;g.vip=true;g.col='#f2c14a';g.pants='#fffaf0';g.hat='#1d1f27';g.stops=5;
  toast('👑 A VIP guest is coming! Tap them for a big tip.');sfx('up');
}
const vipSeen=g=>g.vip&&(g.state==='walk'||g.state==='leave');
function vipTap(px,py){
  const g=vipGuest();if(!g||!vipSeen(g))return false;
  const p=P(g.x,g.y,.4);if(Math.hypot(cam.x+p[0]*cam.z-px,cam.y+p[1]*cam.z-py)>Math.max(40,32*cam.z))return false;
  const v=cashPack(1);g.vip=false;S.money+=v;fxBurst(g.x,g.y,40);spawnCoins(g.x,g.y,10);sfx('coin');toast('👑 VIP tip: 💵 +'+fmt(v));save();return true;
}
function vipGlow(g){
  const p=P(g.x,g.y,0),q=(clock*.8)%1;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.5);
  ctx.fillStyle='rgba(255,214,90,.45)';ctx.beginPath();ctx.arc(0,0,15,0,6.3);ctx.fill();ctx.globalAlpha=1-q;ctx.strokeStyle='#fff1a8';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,13+q*17,0,6.3);ctx.stroke();ctx.restore();
}
function vipCrown(g){ // krona nad glavo, vidna tudi v gneči
  const p=P(g.x,g.y,0),y=p[1]-37+Math.sin(clock*4)*2,x=p[0];
  ctx.save();ctx.lineJoin='round';ctx.fillStyle='#ffd23f';ctx.strokeStyle='#7a4a00';ctx.lineWidth=1.3;
  ctx.beginPath();[[-8,5],[-9,-5],[-4,-1],[0,-8],[4,-1],[9,-5],[8,5]].forEach((q,k)=>k?ctx.lineTo(x+q[0],y+q[1]):ctx.moveTo(x+q[0],y+q[1]));ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#d8213b';ctx.beginPath();ctx.arc(x,y+1.5,1.8,0,6.3);ctx.fill();ctx.restore();
}
function spawnGuest(){
  if(!S.open){
    const n=waitingCount();
    if(n>=6)return;
    const y=22.25+((n/3)|0)*0.5,g=newGuest(clamp(viewL(y)-1.5,-40,-1),y); // pred zaprta vrata pride po pločniku
    g.path=[[9.4+(n%3)*0.6,y]];g.state='wait';guests.push(g);return;
  }
  if(!builtIdx().length||busTake())return;
  const g=newGuest(FOOT_X,13);makeVip(g);
  // ob gneči na cesti ali polni garaži gost pride peš po pločniku
  const k2=freeSpot2();
  const jam=roadBusy();
  // ko avti predolgo čakajo na izhod, drugo parkirišče nekaj časa ne sprejema novih
  if(!jam&&k2>=0&&Math.random()<.6&&!cars.some(c=>isP2(c)&&c.state==='wantout'&&c.wait>45)&&cars.filter(c=>isP2(c)&&c.state==='drive'&&c.y<28.5).length<2){
    g.p2=k2;S.piles[GATE]+=gateFee();g.state='drive';guests.push(g);sendCar2(g);return;
  }
  if(jam||cars.filter(c=>c.state==='drive'&&c.y>23&&c.x>-7&&c.x<39&&!isP2(c)).length>=4||cars.filter(c=>c.state!=='ambient'&&!c.left&&!isP2(c)).length>=38){
    g.foot=true;S.piles[GATE]+=gateFee();guests.push(g);guestFromCar(g);return;
  }
  const used=new Set(guests.map(x=>x.spot));cars.forEach(c=>{if(c.spot>=0&&!c.left)used.add(c.spot);});
  g.spot=-1;for(let k=0;k<SPOT.length;k++)if(!used.has(k)){g.spot=k;break;}
  if(g.spot<0&&!hasGar()){g.foot=true;S.piles[GATE]+=gateFee();guests.push(g);guestFromCar(g);return;} // polno, garaže še ni
  S.piles[GATE]+=gateFee();
  g.state='drive';guests.push(g);sendCar(g);
}
function leave(g){
  S.serv++;g.state='leave';g.target=-1;
  if(g.bus&&(!S.bus||waitAt(g.bus)>8)){g.bus=0;g.foot=true;} // na postaji je gneča, gre peš
  g.path=[[g.lane,g.y],[g.lane,20.8],[gateX(g),20.8],[gateX(g),22.74]].concat(footPath(g).reverse());
}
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
  if(g.state==='leave'&&g.bus&&!g.brd){g.state='busw';g.path=[];return;}
  if(g.state==='leave'){g.dead=true;const c=g.carObj;if(c){c.guest=null;c.state='wantout';c.wait=0;}return;}
  const i=g.target;
  if(i<0||!S.slots[i].built){g.cur=-1;g.stops-=0.5;chooseNext(g);return;}
  if(rt[i].queue.length>=16){g.cur=i;g.stops-=0.5;chooseNext(g);return;}
  rt[i].queue.push(g);g.state='queue';g.slot=i;
}
const parkCap=()=>14+8*S.park;
const roomCap=()=>22+7*builtIdx().length;
const maxGuests=()=>Math.min(roomCap(),parkCap())+3*S.park2+4*S.gar2+mkBonus()+busBonus(); // kampanje začasno dvignejo največje število gostov
const MKT=[{n:'News',ic:'📰',gm:6,min:30,k:.25},{n:'Radio',ic:'📻',gm:10,min:60,k:.7},{n:'Social Media',ic:'❤️',gm:13,min:120,k:1.8},{n:'TV',ic:'📺',gm:16,min:240,k:4.5}];
function mkBonus(){let b=0;const t=Date.now();MKT.forEach((m,i)=>{if((S.mk[i]||0)>t)b+=m.gm;});return b;}
function incMin(){let r=0;SLOTS.forEach((s,i)=>{if(S.slots[i].built)r+=cap(i)*incRide(i)/dur(i)*60;});return r;}
function mkCost(i){return Math.round(Math.max(300,incMin()/(boostOn()?2:1)*MKT[i].k));}
function spawnInterval(){
  let P=0;builtIdx().forEach(i=>P+=Math.min(12,S.slots[i].level));
  const b=2.2/(1+P*0.1),mb=mkBonus();
  return clamp(60/(60/b+mb),0.25,2.2);
}

// ---------- simulacija ----------
// dejanski zaslužek: pobran denar po sekundah za zadnjo minuto (vhod in sobe posebej)
let earnLog=[[0,0]],earnT=0;
function earn(i,v){S.money+=v;earnLog[earnLog.length-1][i===GATE?0:1]+=v;}
function earnTick(dt){earnT+=dt;if(earnT>=1){earnT-=1;earnLog.push([0,0]);if(earnLog.length>61)earnLog.shift();}}
function earnRate(k){let s=0;earnLog.forEach(e=>s+=k===undefined?e[0]+e[1]:e[k]);return s*60/Math.max(10,earnLog.length-1);}
let _ac=0;
function autoCollect(dt){
  _ac+=dt;if(_ac<1)return;_ac=0;
  for(let i=0;i<S.piles.length;i++){const v=Math.floor(S.piles[i]);if(v>=1){earn(i,v);S.piles[i]-=v;}}
}
function clampCam(){
  const fy=H*0.52,w=screenToWorld(W/2,fy,0),s=softT>0?.15:1; // po prekinjenem sledenju se vrne mehko
  let cx=clamp(w[0],w[1]<20?Math.max(-3,6-(20-w[1])*1.4):clamp(6-(w[1]-20)*.75,0,6),w[1]<18?19.5+clamp((w[1]-7)*3,0,S.open?17:0):Math.max(16+Math.max(0,20-w[1])*1.75+clamp((w[1]-25)*2.6,0,10.5),S.open&&w[1]<23?36.5-Math.max(0,w[1]-19)*4:0)),cy=clamp(w[1],6.5,30+clamp((w[0]-16)*.5,0,4));
  cx=w[0]+(cx-w[0])*s;cy=w[1]+(cy-w[1])*s;
  if(cx!==w[0]||cy!==w[1]){const p=P(cx,cy,0);cam.x=W/2-p[0]*cam.z;cam.y=fy-p[1]*cam.z;}
}
// kot jackpot in ruletnega kolesa teče zvezno: pospeši ob začetku igre in se pred koncem ustavlja
const spin=SLOTS.map(()=>({a:0,v:.3,b:0,bv:0,br:.3}));
function updateSpin(dt){
  SLOTS.forEach((sl,i)=>{const jp=sl.type==='coaster';if(!jp&&sl.type!=='drop'||!S.slots[i].built)return;
    const s=spin[i],r=rt[i],on=r.running&&r.t<dur(i)-4,k=Math.min(1,dt*(on?1.6:.9)),T=Math.PI*2;
    s.v+=((on?(jp?3.2:2.6):.3)-s.v)*k;s.a=(s.a+s.v*dt)%T;
    s.bv+=((on?-5:s.v)-s.bv)*k;s.b=(s.b+s.bv*dt)%T;s.br+=((on?.41:.3)-s.br)*k;});
}
function update(dt){
  clock+=dt;if(S.open&&S.vipT>0&&!panel&&!$('splash'))S.vipT-=dt;updateLeg(dt);updateAir(dt);earnTick(dt);ensureStart();autoCollect(dt);updateSpin(dt);
  const bl=builtIdx();
  spawnT-=dt;
  if(spawnT<=0){
    if(inCount()+busLoad()<maxGuests()&&guests.length<maxGuests()+40)spawnGuest();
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
      if(!evDark())r.t+=dt; // brez elektrike igre stojijo
      if(r.t>=dur(i)){
        S.piles[i]+=incRide(i)*r.riders.length;
        const d=doorPos(i);
        r.riders.forEach(g=>{g.x=d[0];g.y=d[1];g.stops--;g.cur=i;chooseNext(g);});
        r.riders=[];r.running=false;
      }
    }
  }
  for(const g of guests){
    if(g.state==='walk'||g.state==='leave'||g.state==='wait'&&g.path.length){
      if(g.state==='leave'&&g.foot&&g.x<-1&&outside(g.x,g.y,-1)){arrive(g);continue;}
      const wp=g.path[0];
      if(!wp){arrive(g);continue;}
      g.hold=wantCross(g,wp)&&zeb.ph!==2;if(g.hold)continue;
      g.halt=carNear(g,wp);if(g.halt)continue;
      const dx=wp[0]-g.x,dy=wp[1]-g.y,d=Math.hypot(dx,dy),step=g.spd*dt;
      if(d<=step){g.x=wp[0];g.y=wp[1];g.path.shift();if(!g.path.length&&g.state!=='wait')arrive(g);}
      else{g.x+=dx/d*step;g.y+=dy/d*step;}
    }
  }
  guests=guests.filter(g=>!g.dead);
  updateCars(dt);updateBus(dt);updateEv(dt);
  saveT+=dt;
  if(saveT>5){saveT=0;save();}
}

// ---------- risanje ----------
const cv=$('c');
let ctx=cv.getContext('2d',{alpha:false}),VW=cv.width,VH=cv.height; // VW, VH: velikost platna, na katerega se riše
const mainCtx=ctx;
let W=1,H=1,DPR=1,hudT={x:60,y:30};
const cam={x:0,y:0,z:1};
const QCAP=[2,1.5,1.25,1.15,1.15],QROOM=[50,90,140,220,260],QKEY='parkTycoon_quality2',GFXKEY='parkTycoon_gfx';
// izbira igralca: auto (igra sama znižuje kakovost, 4 = enakomernih 30 slik), low ali high
let gfx=(()=>{try{const g=localStorage.getItem(GFXKEY);return g==='low'||g==='high'?g:'auto';}catch(e){return 'auto';}})();
let Q=(()=>{if(gfx==='high')return 0;let q=0;try{q=clamp(localStorage.getItem(QKEY)|0,0,3);}catch(e){}return gfx==='low'?3:q;})(),dprCap=QCAP[Q];
function setQ(q){Q=q;dprCap=QCAP[q];resize();lowFx();try{if(gfx==='auto')localStorage.setItem(QKEY,q);}catch(e){}}
function setGfx(g){gfx=g;try{localStorage.setItem(GFXKEY,g);}catch(e){}setQ(g==='low'?3:0);}
const lowFx=()=>document.body.classList.toggle('lowq',Q>1);
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,dprCap);W=window.innerWidth||360;H=window.innerHeight||640;
  cv.width=VW=Math.floor(W*DPR);cv.height=VH=Math.floor(H*DPR);
  try{const r=$('money').getBoundingClientRect();hudT={x:(+r.left||0)-4,y:(+r.top||0)+(+r.height||38)/2};}catch(e){}
}
function P(x,y,z){return [(x-y)*32,(x+y)*16-(z||0)*32];}
function centerCam(){
  const p=P(CAM0[0],CAM0[1],0);
  cam.x=W/2-p[0]*cam.z;cam.y=H*0.56-p[1]*cam.z;
}
const _sc={};
function shade(hex,f){
  const k=hex+f;if(_sc[k])return _sc[k];
  let c;
  if(hex[0]==='#'){const n=parseInt(hex.slice(1),16);c=[(n>>16)&255,(n>>8)&255,n&255];}
  else c=hex.match(/\d+/g).map(Number); // že osenčena barva rgb(...)
  const m=v=>Math.min(255,Math.round(v*f)),r=m(c[0]),g=m(c[1]),b=m(c[2]);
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

// ----- predpomnjene sličice -----
// Zahtevni deli se narišejo enkrat na svoje platno, potem se samo prilepijo.
const CACHE=true;
let SC=1,OX=0,OY=0,scT=0,settled=true,budget=0,pageBudget=0;
function wtr(){ctx.setTransform(SC,0,0,SC,OX,OY);}
function view(now){
  const s=DPR*cam.z;if(s!==SC){SC=s;scT=now;}
  settled=now-scT>160;budget=8;pageBudget=1;OX=Math.round(DPR*cam.x);OY=Math.round(DPR*cam.y);wtr();
}
function seen(x0,y0,x1,y1){return x1*SC+OX>0&&x0*SC+OX<VW&&y1*SC+OY>0&&y0*SC+OY<VH;}
function bake(c,x0,y0,x1,y1,f){
  const s=SC,ix=Math.floor(x0*s),iy=Math.floor(y0*s),w=Math.ceil(x1*s)-ix+1,h=Math.ceil(y1*s)-iy+1;
  if(!c.cv){c.cv=document.createElement('canvas');c.g=c.cv.getContext('2d');}
  const g=c.g;
  if(c.cv.width!==w||c.cv.height!==h){c.cv.width=w;c.cv.height=h;}else{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);}
  const old=ctx;ctx=g;g.setTransform(s,0,0,s,-ix,-iy);g.lineJoin='round';
  try{f();}catch(e){c.cv=null;throw e;}finally{ctx=old;}
  c.sc=s;c.ix=ix;c.iy=iy;
}
function stamp(c,px,py){
  const r=SC/c.sc,x=OX+Math.round((px||0)*SC),y=OY+Math.round((py||0)*SC);
  ctx.setTransform(r,0,0,r,x+c.ix*r,y+c.iy*r);ctx.drawImage(c.cv,0,0);wtr();
}
const stale=(c,ver)=>!c.cv||c.ver!==ver||(c.sc!==SC&&settled&&budget-->0);
function cached(c,ver,x0,y0,x1,y1,f){ // nepremičen del sveta
  if(!seen(x0,y0,x1,y1))return;
  if(!CACHE){f();return;}
  if(stale(c,ver)){bake(c,x0,y0,x1,y1,f);c.ver=ver;}
  stamp(c);
}
function fixed(c,ver,x,y,l,t,r,b,f){const p=P(x,y,0);cached(c,ver,p[0]+l,p[1]+t,p[0]+r,p[1]+b,f);}
// premični deli z istim izgledom si delijo sličico; najdlje neuporabljena se zamenja
function lruGet(m,key,cap){
  let c=m.get(key);if(c)m.delete(key);
  else if(m.size>=cap){const k=m.keys().next().value;c=m.get(k);m.delete(k);c.ver=null;}
  else c={};
  m.set(key,c);return c;
}
const carPix=new Map(),AQ=Math.PI/64;
function drawCarC(c){
  const p=P(c.x,c.y,0);if(!seen(p[0]-50,p[1]-64,p[0]+50,p[1]+30))return;
  if(!CACHE||inGar2(c)||c.y<GAR.y1+1.1&&c.x>GAR.x0&&c.x<GAR.x1){drawCar(c);return;}
  const q=((Math.round(c.a/AQ/2)*2%128)+128)%128,on=!!c.brake&&c.state!=='parked'&&c.state!=='wantout';
  const s=lruGet(carPix,c.k+'|'+(c.k===3||c.k===4?'':c.col)+'|'+q,110);
  if(stale(s,1)){bake(s,-50,-64,50,30,()=>drawCar({x:0,y:0,a:q*AQ,k:c.k,col:c.col,brake:false,state:'drive'}));s.ver=1;}
  stamp(s,p[0],p[1]);
  if(c.roll&&c.state!=='parked'&&Q<3)drawWheels(c,q*AQ);
  if(on&&Math.cos(c.a)+Math.sin(c.a)<0)drawBrake(c);
  if(c.sig&&c.state!=='parked'&&c.sigT%.7<.4)drawSignal(c);
}
// vrteča se platišča čez shranjeno sliko avta; hitro vrtenje je umirjeno, da na zaslonu ne utripa ali teče nazaj
function rollCar(c,dt){const w=c.v/CARS[c.k].r;c.roll=((c.roll||0)-(c.rev?-1:1)*w/(1+w/20)*dt)%(Math.PI*2);}
const wheelPix=new Map();
function drawWheels(c,a){
  const M=CARS[c.k],ca=Math.cos(a),sa=Math.sin(a),near=ca-sa>=0?1:-1,v=near*(M.w+.016),w=Math.PI*.4,n=Math.floor(((c.roll%w+w)%w)/w*6)%6,q=Math.round(a/AQ);
  const s=lruGet(wheelPix,c.k+'|'+q+'|'+n,360),e=34*M.r+2,p=P(c.x,c.y,0),X=Math.round(p[0]*SC),Y=Math.round(p[1]*SC);
  if(stale(s,1)){bake(s,-e,-e,e,e,()=>wheelArt(M,ca,sa,n*w/6));s.ver=1;}
  M.ax.forEach(u=>{const o=P(u*ca-v*sa,u*sa+v*ca,M.r);stamp(s,(X+Math.round(o[0]*SC))/SC,(Y+Math.round(o[1]*SC))/SC);});
}
function wheelArt(M,ca,sa,roll){
  const R=M.r*.68;
  ctx.save();ctx.transform((ca-sa)*32,(ca+sa)*16,0,-32,0,0);
  ctx.fillStyle='#3a3e47';ctx.beginPath();ctx.arc(0,0,R,0,6.3);ctx.fill();
  ctx.strokeStyle='#d5dae2';ctx.lineWidth=.046;ctx.beginPath();
  for(let k=0;k<5;k++){const b=k*Math.PI*.4+.3+roll;ctx.moveTo(0,0);ctx.lineTo(Math.cos(b)*R,Math.sin(b)*R);}
  ctx.stroke();ctx.strokeStyle='#c3c9d2';ctx.lineWidth=.028;ctx.beginPath();ctx.arc(0,0,R,0,6.3);ctx.stroke();
  ctx.fillStyle='#8d95a1';ctx.beginPath();ctx.arc(0,0,M.r*.16,0,6.3);ctx.fill();ctx.restore();
}
function drawBrake(c){
  const M=CARS[c.k],q=M.body[M.body.length-2],ca=Math.cos(c.a),sa=Math.sin(c.a);
  [-1,1].forEach(s=>{const v=s*(M.w-.075),e=P(c.x+(q[0]+.02)*ca-v*sa,c.y+(q[0]+.02)*sa+v*ca,q[1]-.04);
    ctx.fillStyle='rgba(255,50,30,.22)';ctx.beginPath();ctx.arc(e[0],e[1],5,0,6.3);ctx.fill();ctx.fillStyle='#ff4a38';ctx.beginPath();ctx.ellipse(e[0],e[1],2.2,1.5,0,0,6.3);ctx.fill();});
}
// oranžna utripalka spredaj in zadaj na strani zavoja
function drawSignal(c){
  const M=CARS[c.k],B=M.body,ca=Math.cos(c.a),sa=Math.sin(c.a),near=ca-sa>=0?1:-1,q=B[B.length-2];
  [[B[1][0],B[1][1]-.03,ca+sa>0],[q[0],q[1]-.04,ca+sa<0]].forEach(l=>{
    if(!l[2]&&c.sig!==near)return;
    const v=c.sig*M.w,e=P(c.x+l[0]*ca-v*sa,c.y+l[0]*sa+v*ca,l[1]);
    ctx.fillStyle='rgba(255,150,20,.38)';ctx.beginPath();ctx.arc(e[0],e[1],5.5,0,6.3);ctx.fill();
    ctx.fillStyle='#ffb01f';ctx.beginPath();ctx.arc(e[0],e[1],2.3,0,6.3);ctx.fill();
  });
}
// hoja gostov: 8 korakov in mirovanje, v štirih smereh, na skupnem platnu za vsak izgled
const folk=new Map();
function folkPage(o,g){
  const s=SC,w=Math.ceil(28*s),h=Math.ceil(35*s),ax=Math.ceil(13*s),ay=Math.ceil(28*s);
  if(!g){g={cv:document.createElement('canvas')};g.g=g.cv.getContext('2d');}
  g.cv.width=w*9;g.cv.height=h*4;
  const old=ctx;ctx=g.g;
  try{for(let d=0;d<4;d++)for(let k=0;k<9;k++){ctx.setTransform(s,0,0,s,k*w+ax,d*h+ay);step(0,0,o,k,!!(d&1),d&2?1:-1);}}finally{ctx=old;}
  g.sc=s;g.w=w;g.h=h;g.ax=ax;g.ay=ay;return g;
}
function step(x,y,o,k,back,sg){const a=k*Math.PI/4;person(x,y,{col:o.col,pants:o.pants,skin:o.skin,hair:o.hair,hat:o.hat,btn:o.btn,walk:k<8?a:null,bob:k<8?Math.abs(Math.sin(a))*1.2:0,back:back,sg:sg});}
function drawFolk(o,x,y,walk,ph,lk){
  const p=P(x,y,0);if(!seen(p[0]-13,p[1]-28,p[0]+15,p[1]+7))return;
  const k=walk?Math.floor((clock*12+(ph||0))*4/Math.PI)&7:8;
  const id=o.col+o.pants+o.skin+(o.hat||o.hair);let g=folk.get(id);
  if(!CACHE||SC>2.4){step(x,y,o,k,lk.back,lk.sg);return;}
  if((!g||g.sc!==SC&&settled)&&pageBudget>0){pageBudget--;g=folkPage(o,g);folk.set(id,g);}
  if(!g){step(x,y,o,k,lk.back,lk.sg);return;}
  const r=SC/g.sc,d=(lk.back?1:0)+(lk.sg>0?2:0);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.drawImage(g.cv,k*g.w,d*g.h,g.w,g.h,OX+Math.round(p[0]*SC)-g.ax*r,OY+Math.round(p[1]*SC)-g.ay*r,g.w*r,g.h*r);wtr();
}

// ----- predhodno narisana tla (kakovostna tekstura) -----
const GS=1.75,GOX=1100,GOY=320,GW=2300,GH=1176;
let gcv=null,gkey='';
function groundKey(){let k=''+S.world;for(let i=0;i<SLOTS.length;i++)k+=S.slots[i].built?'b'+tier(i):slotOpen(i)?'o':'l';return k;}
const FLOOR={carousel:['#3f6bb0','#4a78c0'],food:['#e9954c','#f2a35c'],ferris:['#6fbf9f','#7fcaad'],shop:['#c27a98','#cd88a5'],drop:['#7258b0','#7e66bd'],rest:['#a8445a','#b6526a'],coaster:['#d6ac46','#e0b956'],bumper:['#2c8c9c','#389aaa']};
// ----- izgled avtov -----
// u = naprej, v = desno, z = gor; profil trupa teče od sprednjega spodnjega roba čez streho nazaj
const CARS=[
 {w:.31,r:.125,ax:[.4,-.4],body:[[.63,.1],[.66,.24],[.61,.33],[.27,.4],[-.43,.41],[-.62,.38],[-.65,.26],[-.63,.1]],cab:[.31,.1,-.25,-.47,.4,.66,.275,.22],win:2},
 {w:.33,r:.15,ax:[.4,-.4],body:[[.62,.14],[.65,.32],[.6,.43],[.32,.48],[-.61,.5],[-.65,.32],[-.63,.14]],cab:[.36,.2,-.55,-.62,.48,.8,.3,.25],win:3},
 {w:.33,r:.13,ax:[.41,-.4],body:[[.64,.08],[.68,.17],[.52,.27],[.2,.33],[-.46,.36],[-.64,.34],[-.66,.1]],cab:[.24,-.02,-.24,-.5,.33,.53,.27,.2],win:1},
 null,
 {w:.32,r:.13,ax:[.64,-.64],body:[[.9,.1],[.92,.25],[.87,.34],[.52,.41],[-.7,.42],[-.88,.39],[-.92,.27],[-.9,.1]],cab:[.56,.36,-.58,-.76,.41,.68,.28,.23],win:4},
 // legendarni: klinast športnik, mišičnjak, pošast na velikih kolesih, dolg kupe
 {w:.37,r:.14,ax:[.46,-.46],body:[[.78,.07],[.8,.13],[.42,.27],[.1,.33],[-.45,.38],[-.72,.41],[-.76,.3],[-.74,.1]],cab:[.32,-.06,-.28,-.62,.33,.54,.3,.2],win:1},
 {w:.36,r:.155,ax:[.47,-.46],body:[[.76,.1],[.79,.25],[.74,.36],[.2,.4],[-.5,.41],[-.76,.43],[-.8,.28],[-.77,.1]],cab:[.1,-.1,-.4,-.62,.4,.63,.3,.22],win:2},
 {w:.36,r:.24,ax:[.46,-.46],body:[[.66,.3],[.7,.46],[.64,.58],[.3,.64],[-.64,.66],[-.7,.5],[-.66,.3]],cab:[.34,.2,-.5,-.6,.64,.95,.32,.27],win:2},
 {w:.35,r:.145,ax:[.62,-.6],body:[[.9,.09],[.94,.22],[.88,.33],[.3,.4],[-.7,.41],[-.92,.38],[-.95,.26],[-.92,.1]],cab:[.2,0,-.44,-.7,.4,.65,.3,.23],win:2},
 // kombi s petimi vrati, poltovornjak, kombi, luksuzna limuzina
 {w:.31,r:.13,ax:[.38,-.38],body:[[.56,.1],[.6,.24],[.55,.34],[.28,.42],[-.48,.45],[-.58,.36],[-.58,.1]],cab:[.36,.1,-.42,-.56,.42,.7,.28,.235],win:2},
 {w:.33,r:.155,ax:[.4,-.4],body:[[.64,.15],[.67,.32],[.62,.43],[.3,.47],[-.62,.47],[-.66,.36],[-.64,.15]],cab:[.34,.18,-.08,-.16,.47,.79,.29,.25],win:1},
 {w:.33,r:.135,ax:[.41,-.4],body:[[.62,.12],[.66,.28],[.61,.42],[.47,.5],[-.62,.52],[-.65,.32],[-.63,.12]],cab:[.5,.31,-.6,-.63,.5,.93,.305,.27],win:3},
 {w:.32,r:.14,ax:[.41,-.41],body:[[.65,.09],[.68,.25],[.63,.36],[.28,.41],[-.45,.42],[-.64,.39],[-.67,.25],[-.65,.1]],cab:[.3,.08,-.3,-.57,.41,.665,.28,.22],win:2}
];
CARS[3]=CARS[0];
// ----- posebni modeli: vsak ima svoj sprednji, zadnji in stranski del -----
const rnd1=n=>{const q=Math.sin(n*127.1)*43758.5453;return q-Math.floor(q);};
const HERO={};
// skupni deli
const wingH=(H,u,z,h,col,v,lift)=>{ // prečno krilo na nosilcih
  [-v*.72,v*.72].forEach(s=>H.ln([u+.06,s,z],[u,s,z+h],'#17181e',2.2));
  H.box(u-.1,u+.07,-v,v,z+h,z+h+.022,col);
  [-1,1].forEach(s=>H.box(u-.13,u+.1,s*v-.012,s*v+.012,z+h-.05,z+h+.045,col));
};
HERO[13]={w:.35,r:.17,ax:[.48,-.44],body:[[.74,.15],[.78,.36],[.74,.5],[.56,.56],[-.74,.56],[-.79,.34],[-.76,.15]],cab:[.6,.47,.16,.13,.55,.93,.33,.3],win:1,rim:'#f6e3a0',
  cargo(H){const g=H.sh(1);H.box(-.77,.1,-.355,.355,.5,1.06,H.raw);
    const s=H.near*.358;if(H.sl){for(let k=0;k<3;k++)H.ln([-.74+k*.275,s,.55],[-.74+k*.275,s,1.02],'rgba(90,55,0,.45)',1.4);H.ln([-.74,s,.98],[.07,s,.98],'rgba(255,255,255,.5)',1);H.ln([-.74,s,.6],[.07,s,.6],'rgba(90,55,0,.5)',1.4);
      H.cirS(-.335,s,.79,.15,'#1d4a27','#fff0b0');H.cirS(-.335,s*1.002,.79,.118,'#2f7a3f','#9fe0a8');H.ln([-.335,s,.69],[-.335,s,.89],'#fff6c8',1.5);H.sS(-.335,s,.79,.062,'#fff6c8');}
    if(H.back){const u=-.775;H.ln([u,0,.52],[u,0,1.03],'rgba(90,55,0,.7)',1.5);[-.3,.06].forEach(v=>H.poly([[u,v,.58],[u,v+.24,.58],[u,v+.24,.98],[u,v,.98]],'rgba(255,240,180,.16)','rgba(90,55,0,.55)',.9));[-.05,.05].forEach(v=>H.cir(u-.004,v,.77,.03,'#5a3d08','#fff0b0'));}
    // odprt pokrov z denarjem
    H.poly([[-.6,-.22,1.062],[-.6,.22,1.062],[-.12,.22,1.062],[-.12,-.22,1.062]],'#3a2a08','#fff0b0',1);
    for(let k=0;k<6;k++){const u=-.55+(k%3)*.145,v=(k>2?.03:-.17);H.box(u,u+.12,v,v+.13,1.05,1.1+rnd1(k)*.07,k&1?'#4fae5c':'#3f9a4c');}
  },
  front(H){const e=H.e;H.slab(-e+.02,e-.02,.17,.25,'#4a3206','#fff0b0');H.slab(-.2,.2,.29,.43,'#2a1d05','#fff0b0');for(let q=1;q<4;q++)H.sl2(-.18,.18,.29+q*.035,'#f2cf6a',1);[-1,1].forEach(s=>{H.cir(H.U(.38)+.012,s*(e-.07),.38,.055,'#eef6ff','#7a560c');H.cir(H.U(.38)+.014,s*(e-.07),.38,.028,'#fff');});},
  rear(H){const e=H.e;H.slab(-e,e,.17,.25,'#4a3206','#fff0b0');[-1,1].forEach(s=>H.slab(s*e,s*(e-.07),.36,.5,H.on?'#ff3b30':'#b0141c','#3a0206'));H.slab(-.1,.1,.3,.38,'#f4f4f4');},
  post(H){H.box(.22,.4,-.12,.12,.94,.98,'#2a2d36');[-.06,.06].forEach((v,k)=>H.glow(.31,v,1.02,4,k?'#ff5a3a':'#ffd23f'));}};
HERO[14]={w:.37,r:.145,ax:[.46,-.46],body:[[.78,.07],[.81,.13],[.42,.28],[.1,.35],[-.42,.41],[-.72,.43],[-.77,.3],[-.74,.09]],cab:[.34,-.04,-.24,-.62,.34,.56,.31,.2],win:1,rim:'#eafaff',glass:['#eafcff','#8fd4f4','#3f8fc4'],
  pre(H){ // ledene ploskve in snežinka na pokrovu
    H.topTri([[.74,-.2],[.4,-.05],[.5,-.33]],'rgba(255,255,255,.55)');H.topTri([[.72,.05],[.42,.3],[.36,.02]],'rgba(90,180,230,.35)');H.topTri([[-.3,-.33],[-.68,-.1],[-.66,-.34]],'rgba(255,255,255,.5)');H.topTri([[-.3,.32],[-.5,.12],[-.7,.3]],'rgba(80,170,225,.35)');
    for(let k=0;k<3;k++){const a=k*Math.PI/3,c=.46,R=.1,p=(s)=>{const u=c+Math.cos(a)*R*s,v=Math.sin(a)*R*1.5*s;return [u,v,H.zt(u)+.012];};H.ln(p(-1),p(1),'#ffffff',.9);}},
  side(H){const s=H.near*(H.w+.004);[[.5,.12,.3,.26,.1,.13],[.05,.12,-.12,.33,-.28,.13],[-.3,.38,-.5,.16,-.62,.36]].forEach((q,k)=>H.poly([[q[0],s,q[1]],[q[2],s,q[3]],[q[4],s,q[5]]],k&1?'rgba(70,165,225,.38)':'rgba(255,255,255,.5)'));for(let k=0;k<9;k++){const u=.3-k*.075;H.poly([[u,s,.11],[u-.045,s,.11],[u-.02,s,.03+rnd1(k)*.04]],'#e6f9ff','rgba(80,160,210,.5)',.5);}},
  front(H){const e=H.e;H.slab(-e+.04,e-.04,.075,.115,'#1f5f8e');[-1,1].forEach(s=>H.poly([[H.U(.13)+.01,s*e,.14],[.6,s*(e+.01),.235],[.66,s*.16,.205],[H.U(.13)+.01,s*.17,.135]],'#f4fdff','#2f9fe0',1));},
  rear(H){const e=H.e;H.slab(-e+.03,e-.03,.1,.2,'#1f5f8e');H.slab(-e+.02,e-.02,.33,.38,H.on?'#ff4a40':'#4fc8ff','#dff8ff');[-.1,.1].forEach(v=>H.cir(H.U(.15)-.01,v,.15,.035,'#0e3350','#dff8ff'));},
  post(H){const S=[[-.6,-.27,.2,.06],[-.64,-.13,.27,.065],[-.62,.01,.34,.075],[-.64,.15,.25,.065],[-.6,.28,.18,.06]];S.sort((a,b)=>H.dep(a[0],a[1])-H.dep(b[0],b[1])).forEach(q=>{const [u,v,h,d]=q,z=.4,m=z+h*.62,t=[u-.03,v*1.06,z+h],K=[[u+d,v-d],[u+d,v+d],[u-d,v+d],[u-d,v-d]];
    K.map((a,k)=>[a,K[(k+1)%4]]).sort((a,b)=>H.dep((a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2)-H.dep((b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2)).forEach((e,k)=>{const c=k===3?'#f0fbff':k===2?'#9fdcf7':'#6fc0ea',w=.72,l=p=>[u+(p[0]-u)*w,v+(p[1]-v)*w];H.poly([[...e[0],z],[...e[1],z],[...e[1],m],[...e[0],m]],c,'rgba(255,255,255,.9)',.5);H.poly([[...e[0],m],[...e[1],m],t],c,'rgba(255,255,255,.9)',.5);});});}};
HERO[15]={w:.37,r:.155,ax:[.56,-.54],body:[[.92,.13],[.96,.25],[.92,.36],[.42,.41],[-.4,.41],[-.9,.43],[-.98,.34],[-.94,.14]],open:1,rim:'#eef1f5',white:1,
  side(H){const s=H.near*(H.w+.004);H.poly([[.5,s,.33],[-.9,s,.37],[-.93,s,.2],[-.1,s,.22]],'#fdf6e6');H.ln([.84,s,.33],[-.1,s,.22],'#eef2f6',1.6);H.ln([-.1,s,.22],[-.93,s,.2],'#eef2f6',1.6);H.ln([.5,s,.33],[-.92,s,.37],'#eef2f6',1.6);},
  front(H){const e=H.e;H.slab(-e+.05,e-.05,.18,.3,'#2b3038','#f4f7fa');for(let q=1;q<4;q++)H.sl2(-e+.06,e-.06,.18+q*.03,'#dfe5ec',1);for(let q=-3;q<4;q++)H.ln([H.U(.2)+.01,q*.07,.185],[H.U(.29)+.01,q*.07,.295],'#dfe5ec',.8);[-1,1].forEach(s=>[0,1].forEach(k=>{H.cir(H.U(.32)+.016,s*(e-.045-k*.085),.325,.042,'#f2f6fa','#8a94a2');H.cir(H.U(.32)+.018,s*(e-.045-k*.085),.325,.026,'#fffbe0','#c9b46a');}));H.box(.93,.99,-e,e,.12,.18,'#dfe5ec');[-1,1].forEach(s=>H.cir(.995,s*.16,.17,.035,'#f8fafc','#8a94a2'));},
  rear(H){const e=H.e;H.slab(-e+.08,e-.08,.22,.31,'#d8dee6','#8a94a2');H.box(-1.01,-.93,-e,e,.12,.18,'#dfe5ec');H.slab(-.08,.08,.235,.295,'#fff7d8');},
  cabin(H){const Z=.415;H.poly([[.3,-.3,Z],[.3,.3,Z],[-.5,.3,Z],[-.5,-.3,Z]],'#3a1016','#eef2f6',1.6);
    const one=u=>{const back=()=>H.box(u-.17,u-.1,-.26,.26,Z,Z+.15,'#d8323c'),sit=()=>H.box(u-.1,u+.1,-.26,.26,Z,Z+.055,'#f6ead2');if(H.fwd){back();sit();}else{sit();back();}},seats=()=>{const w=()=>H.cir(.17,-.13,Z+.1,.06,'rgba(0,0,0,0)','#fff8e8');if(H.fwd){one(-.34);one(0);w();}else{w();one(0);one(-.34);}};
    const scr=()=>{H.poly([[.34,-.31,Z],[.34,.31,Z],[.24,.27,Z+.19],[.24,-.27,Z+.19]],'rgba(190,230,245,.45)','#eef2f6',1.8);};
    if(H.fwd){seats();scr();}else{scr();seats();}
    H.box(-.66,-.52,-.3,.3,Z,Z+.07,'#fdf6e6');},
  post(H){[-H.near,H.near].forEach(s=>{const v=s*(H.w-.02),q=[[-.35,v,.41],[-.93,v,.56],[-1.02,v,.55],[-.97,v,.35]];H.poly(q,H.sh(s===H.near?1.05:.8),'rgba(0,0,0,.3)',.7);H.ln(q[0],q[1],'#f4f7fa',1.6);if(H.back)[.5,.43].forEach(z=>H.cir(-1.0,v,z,.03,H.on?'#ff5a40':'#d01824','#f4f7fa'));});H.ln([.86,0,H.zt(.86)+.01],[.3,0,H.zt(.3)+.01],'#f4f7fa',1.1);}};
HERO[16]={w:.39,r:.1,ax:[],body:[[.88,.3],[.9,.33],[.5,.43],[.05,.5],[-.45,.5],[-.84,.45],[-.88,.38],[-.8,.27]],open:1,hover:1,
  pre(H){for(let k=0;k<42;k++){const u=-.78+rnd1(k)*1.5,v=(rnd1(k+50)-.5)*.66,p=H.pt(u,v,H.zt(u)+.008);ctx.fillStyle=['#fff','#9fe8ff','#ffb0f4'][k%3];ctx.globalAlpha=.55+rnd1(k+9)*.45;ctx.beginPath();ctx.arc(p[0],p[1],.35+rnd1(k+77)*.75,0,6.3);ctx.fill();}ctx.globalAlpha=1;
    [-1,1].forEach(s=>H.curve(.8,-.8,u=>[u,s*(.13+.12*Math.cos(u*2)),H.zt(u)+.01],'#59f0ff',1.5));},
  side(H){const s=H.near;H.curve(.82,-.82,u=>[u,s*(H.wu(u)+.004),.38+.03*Math.sin(u*3)],'#59f0ff',2);for(let k=0;k<14;k++){const u=-.72+rnd1(k+20)*1.44,p=H.pt(u,s*(H.wu(u)+.003),.31+rnd1(k+30)*.1);ctx.fillStyle='#fff';ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(p[0],p[1],.5,0,6.3);ctx.fill();}ctx.globalAlpha=1;},
  front(H){const e=H.e;H.slab(-e+.02,e-.02,.305,.335,'#c8fbff','#59f0ff');H.glow(H.U(.32)+.02,-e+.07,.33,7,'#59f0ff');H.glow(H.U(.32)+.02,e-.07,.33,7,'#59f0ff');},
  rear(H){[-.24,0,.24].forEach(v=>{H.cir(-.87,v,.385,.07,'#15102e','#a9b4d8');H.cir(-.875,v,.385,.045,H.on?'#ff6a5a':'#8ff6ff','#fff');H.glow(-.89,v,.385,10,H.on?'#ff5a4a':'#48e0ff');});},
  cabin(H){const Z=.49,a=H.pt(-.06,0,Z),g0=ctx;H.curveF(k=>{const t=k*Math.PI/12;return [-.06+Math.cos(t)*.4,Math.sin(t)*.27,Z];},24,'#0f0b24','#59f0ff',1.4);
    // kupola
    const top=H.pt(-.08,0,Z+.27);ctx.beginPath();const L=[];for(let k=0;k<24;k++){const t=k*Math.PI/12;L.push(H.pt(-.06+Math.cos(t)*.38,Math.sin(t)*.255,Z));}const xs=L.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs),li=L[xs.indexOf(x0)],ri=L[xs.indexOf(x1)];
    ctx.moveTo(li[0],li[1]);ctx.bezierCurveTo(li[0]+1,top[1]-1,ri[0]-1,top[1]-1,ri[0],ri[1]);const lowY=Math.max(...L.map(p=>p[1]));ctx.bezierCurveTo(ri[0]-2,lowY+1.5,li[0]+2,lowY+1.5,li[0],li[1]);ctx.closePath();
    const g=ctx.createLinearGradient(x0,top[1],x1,lowY);g.addColorStop(0,'rgba(215,250,255,.95)');g.addColorStop(.35,'rgba(100,190,240,.85)');g.addColorStop(.75,'rgba(70,50,170,.9)');g.addColorStop(1,'rgba(240,120,255,.85)');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(225,250,255,.9)';ctx.lineWidth=.9;ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse((x0*2+x1)/3,(top[1]*1.4+lowY*.6)/2+1,4.4,1.8,-.35,0,6.3);ctx.fill();},
  post(H){[-H.near,H.near].forEach(s=>H.poly([[-.45,s*.3,.49],[-.86,s*.44,.74],[-.95,s*.44,.72],[-.82,s*.32,.45]],H.sh(s===H.near?1.25:.95),'#59f0ff',1));}};
// ----- ultra legendarni -----
HERO[17]={w:.35,r:.155,ax:[.47,-.45],body:[[.75,.07],[.79,.17],[.77,.32],[.7,.37],[.28,.42],[-.48,.43],[-.75,.42],[-.79,.28],[-.75,.09]],cab:[.3,.05,-.33,-.56,.42,.665,.31,.255],win:2,rim:'#d9dde4',spokes:6,
  pre(H){[-.16,.09].forEach(v=>H.topQ(.56,.44,v,v+.07,'#14161c'));[-1,1].forEach(s=>H.curve(.72,.32,u=>[u,s*(.2+.06*(.72-u)),H.zt(u)+.006],'rgba(0,0,0,.28)',1));H.curve(.3,.72,u=>[u,0,H.zt(u)+.006],'rgba(255,255,255,.22)',2.4);},
  side(H){const s=H.near*(H.w+.004);H.poly([[.3,s,.15],[-.27,s,.15],[-.27,s,.085],[.3,s,.085]],H.sh(.62),'rgba(0,0,0,.4)',.6);H.arch(.47);H.arch(-.45);H.ln([.28,s,.33],[.2,s,.33],'#e04040',1.6);},
  front(H){const e=H.e;H.slab(-.22,.22,.09,.225,'#0d0f14','rgba(0,0,0,.5)');H.sl2(-.2,.2,.155,'#525a68',1);H.slab(-.15,.15,.265,.305,'#0d0f14');[-1,1].forEach(s=>{H.slab(s*e,s*(e-.16),.255,.335,'#1a2430','#0b0d12');H.cir(H.U(.3)+.012,s*(e-.05),.298,.033,'#f4fbff','#8fb0d0');H.cir(H.U(.3)+.012,s*(e-.115),.298,.026,'#cfe6fa','#8fb0d0');H.slab(s*(e-.01),s*(e-.08),.11,.17,'#0d0f14');});H.slab(-.07,.07,.185,.225,'#f4f4f4');H.box(.77,.83,-e,e,.055,.075,'#17181e');},
  rear(H){const e=H.e;H.slab(-e+.02,e-.02,.09,.16,'#15171d');H.slab(-.3,.3,.265,.385,H.sh(.72));[-1,1].forEach(s=>{[[.07,.052],[.18,.043]].forEach(q=>{H.cir(H.U(.325)-.01,s*(e-q[0]),.325,q[1],'#3a0508','#14080a');H.cir(H.U(.325)-.013,s*(e-q[0]),.325,q[1]*.76,H.on?'#ff4a38':'#d8101c','#ff8a7a');});});H.slab(-.08,.08,.19,.25,'#f4f4f4');H.cir(H.U(.12)-.02,H.w*.55,.125,.045,'#0a0b0e','#cfd5dd');},
  post(H){wingH(H,-.67,.42,.17,H.raw,.345);}};
HERO[18]={w:.39,r:.172,ax:[.5,-.47],body:[[.81,.09],[.84,.2],[.83,.39],[.75,.44],[.2,.47],[-.3,.475],[-.46,.5],[-.79,.495],[-.84,.34],[-.8,.1]],cab:[.17,-.09,-.4,-.7,.47,.675,.325,.25],win:2,rim:'#0f1014',rimLip:'#5c616d',spokes:5,roof:'#16181d',gap:1.1,
  pre(H){ // črn pokrov s širokim zajemalnikom zraka
    H.topQ(.76,.17,-.25,.25,'#15171c');H.box(.34,.64,-.17,.17,.44,.495,'#1d2027');if(H.fwd)H.poly([[.643,-.15,.452],[.643,.15,.452],[.643,.15,.487],[.643,-.15,.487]],'#000','#4a4e58',.6);[-1,1].forEach(s=>H.curve(.74,.2,u=>[u,s*.25,H.zt(u)+.008],'rgba(0,0,0,.3)',.8));},
  side(H){const s=H.near*(H.w+.004),n=H.near;
    // razširjena blatnika: gladek obroč v barvi avta, kolo sedi v njem
    [.5,-.47].forEach(u=>{const A=[],R=.25,r0=.172;for(let k=0;k<=16;k++){const a=-.3+k*(Math.PI+.6)/16;A.push([u+Math.cos(a)*R,s,Math.max(.1,r0+Math.sin(a)*R)]);}H.poly(A,H.sh(1.1),H.sh(.72),.7);H.pl(A.slice(4,13).map(q=>[q[0]*.985+u*.015,s,q[2]-.012]),'rgba(255,255,255,.28)',.9);});
    H.poly([[.27,s,.145],[-.24,s,.145],[-.24,s,.085],[.27,s,.085]],'#121318');
    H.curve(.22,-.22,u=>[u,s,.375],'rgba(255,255,255,.4)',1);H.curve(.2,-.2,u=>[u,s,.2],'rgba(0,0,0,.2)',1);
    H.ln([.77,s,.3],[.7,s,.3],'#e03020',1.8);H.ln([-.74,s,.34],[-.79,s,.34],'#e03020',1.6);H.cirS(-.62,s,.43,.028,'#15171c');},
  front(H){const e=H.e;H.slab(-e+.01,e-.01,.275,.395,'#0a0b0f','#2a2d35');for(let q=1;q<4;q++)H.sl2(-.14,.14,.275+q*.03,'#3a3e48',.7);
    [-1,1].forEach(s=>[.06,.155].forEach(d=>{H.cir(H.U(.335)+.012,s*(e-d),.335,.046,'#2a2f3a','#f2f6fb');H.cir(H.U(.335)+.014,s*(e-d),.335,.022,'#e8f2ff');}));
    H.slab(-e+.07,e-.07,.135,.215,'#0a0b0f','rgba(0,0,0,.4)');for(let q=1;q<3;q++)H.sl2(-e+.09,e-.09,.135+q*.027,'#33373f',.7);
    H.box(.79,.89,-e,e,.055,.08,'#15171c');[-1,1].forEach(s=>H.box(.8,.9,Math.min(s*e,s*(e-.13)),Math.max(s*e,s*(e-.13)),.058,.088,'#f2a81c'));},
  rear(H){const e=H.e;H.slab(-e+.01,e-.01,.35,.45,'#0a0b0f','#2a2d35');[-1,1].forEach(s=>H.slab(s*(e-.03),s*.11,.375,.428,H.on?'#ff5a40':'#d0141e','#ff8a7a'));H.slab(-.08,.08,.235,.3,'#f4f4f4');H.slab(-e+.03,e-.03,.1,.19,'#121318');[-1,1].forEach(s=>H.cir(H.U(.14)-.02,s*.23,.145,.045,'#000','#9aa0ac'));},
  post(H){H.box(-.84,-.73,-.35,.35,.5,.54,'#15171c');}};
HERO[19]={w:.355,r:.155,ax:[.47,-.45],body:[[.74,.08],[.8,.17],[.74,.28],[.42,.38],[.1,.42],[-.42,.47],[-.72,.46],[-.8,.33],[-.76,.1]],cab:[.26,-.03,-.3,-.68,.42,.66,.31,.22],win:2,rim:'#eef1f5',spokes:5,
  pre(H){[-1,1].forEach(s=>H.curve(.7,.28,u=>[u,s*(.17+.1*(.7-u)),H.zt(u)+.006],'rgba(0,0,0,.25)',1.1));H.topQ(.5,.38,-.16,-.06,'#14161c');H.topQ(.5,.38,.06,.16,'#14161c');},
  side(H){const s=H.near*(H.w+.004);H.arch(.47);H.arch(-.45);H.poly([[.26,s,.16],[.2,s,.3],[.13,s,.31],[.14,s,.16]],'#14161c');H.poly([[.2,s,.12],[-.24,s,.12],[-.24,s,.075],[.2,s,.075]],H.sh(.6));H.curve(.1,-.25,u=>[u,s,.24+.03*Math.sin(u*9)],'rgba(0,0,0,.22)',1);},
  front(H){const e=H.e;H.slab(-.17,.17,.095,.2,'#0c0e13');[-1,1].forEach(s=>{H.poly([[H.U(.2)+.01,s*(e+.005),.205],[H.U(.2)-.02,s*(e-.15),.2],[.6,s*(e-.13),.325],[.58,s*(e+.015),.315]],'#10161e','#e8f2fa',.8);H.cir(H.U(.24)+.02,s*(e-.055),.243,.03,'#fff','#bcd');H.cir(H.U(.24)+.01,s*(e-.115),.243,.022,'#dcecf8','#bcd');H.slab(s*(e-.01),s*(e-.1),.11,.17,'#0c0e13');});},
  rear(H){const e=H.e;H.slab(-e+.03,e-.03,.1,.17,'#15171d');[-1,1].forEach(s=>{H.slab(s*e,s*(e-.2),.29,.385,'#220406','#000');[[.035,.36,.021],[.075,.34,.036],[.15,.34,.03],[.035,.31,.018]].forEach((q,k)=>H.cir(H.U(q[1])-.013,s*(e-q[0]-.005),q[1],q[2],k===3?'#ffd28a':H.on?'#ff4a38':'#d8101c','#ff9a8a'));});H.slab(-.08,.08,.2,.265,'#f4f4f4');H.cir(H.U(.13)-.02,H.w*.5,.13,.05,'#0a0b0e','#e8ecf2');},
  post(H){const z=.45,u=-.69,h=.2;[-1,1].forEach(s=>H.poly([[u+.1,s*.33,z],[u-.02,s*.33,z],[u-.1,s*.31,z+h],[u+.02,s*.31,z+h]],H.sh(s===H.near?1:.82),'rgba(0,0,0,.35)',.7));H.box(u-.11,u+.03,-.315,.315,z+h,z+h+.028,H.raw);}};
HERO[20]={w:.38,r:.155,ax:[.47,-.45],body:[[.78,.07],[.81,.14],[.5,.28],[.16,.35],[-.35,.42],[-.74,.44],[-.8,.32],[-.76,.1]],cab:[.3,.02,-.2,-.66,.355,.575,.315,.23],win:2,rim:'#e9ecf0',spokes:5,sharp:1,
  pre(H){[-1,1].forEach(s=>{H.topQ(.62,.5,s*.25-.065,s*.25+.065,H.sh(.88),'rgba(0,0,0,.35)');H.topQ(.4,.28,s*.17-.03,s*.17+.03,'#14161c');});},
  side(H){const s=H.near*(H.w+.004);H.arch(.47);H.arch(-.45);H.ln([.74,s,.2],[-.76,s,.235],'rgba(0,0,0,.55)',1.3);H.poly([[-.08,s,.27],[-.22,s,.36],[-.24,s,.27]],'#101217');H.poly([[.14,s,.2],[.0,s,.2],[-.02,s,.13],[.18,s,.13]],'#101217');},
  front(H){const e=H.e;H.slab(-e+.03,e-.03,.075,.12,'#0c0e13');[-1,1].forEach(s=>H.poly([[H.U(.14)+.006,s*(e-.02),.145],[H.U(.14)+.006,s*(e-.16),.145],[.66,s*(e-.15),.21],[.66,s*(e-.01),.21]],'#dfeefa','#5a1014',.9));},
  rear(H){const e=H.e;H.slab(-e+.01,e-.01,.2,.4,'#101217');for(let q=0;q<5;q++)H.sl2(-e+.03,e-.03,.22+q*.04,'#2e323c',.8);[-1,1].forEach(s=>[.06,.155].forEach(d=>H.cir(H.U(.32)-.013,s*(e-d),.32,.042,H.on?'#ff5a40':'#d8101c','#ffb0a0')));H.slab(-e+.02,e-.02,.1,.19,H.raw);[-.05,0,.05].forEach((v,k)=>H.cir(H.U(.14)-.02,v,k===1?.15:.135,.024,'#000','#dfe4ea'));},
  post(H){for(let q=0;q<5;q++){const t=q/5,u=-.25-t*.36,z=.555-t*.19,v=.225+t*.07;H.ln([u,-v,z+.008],[u,v,z+.008],'rgba(10,12,18,.8)',1.6);}
    [-H.near,H.near].forEach(s=>H.poly([[-.5,s*.365,.42],[-.8,s*.365,.43],[-.84,s*.365,.64],[-.7,s*.365,.64]],H.sh(s===H.near?1.02:.82),'rgba(0,0,0,.35)',.7));H.box(-.85,-.69,-.365,.365,.63,.66,H.raw);}};
const lerpL=(L,u)=>{for(let i=1;i<L.length;i++)if(u>=L[i][0]){const a=L[i-1],b=L[i],t=(u-a[0])/(b[0]-a[0]),k=t*t*(3-2*t);return a[1]+(b[1]-a[1])*(t*.5+k*.5);}return L[L.length-1][1];};
const BUG={ // rob boka, sredina karoserije: nizek nos, mišičasti blatniki, dolg zadek
  sh:[[.86,.165],[.7,.225],[.47,.305],[.2,.255],[-.1,.275],[-.46,.36],[-.7,.345],[-.95,.29]],mid:[[.86,.18],[.66,.235],[.42,.275],[.1,.33],[-.4,.39],[-.7,.37],[-.95,.315]],
  w:u=>.405*(1-.2*Math.pow(Math.abs(u+.045)/.905,6)-.045*Math.exp(-Math.pow((u-.02)/.2,2))),
  cab:u=>{const t=(u+.86)/1.28;return t<=0||t>=1?0:.205*Math.pow(Math.sin(Math.PI*Math.pow(t,1.35)),.9);},cw:u=>.3-.1*Math.pow(Math.max(0,-u)/.86,1.5),
  z(u,v){const w=this.w(u),q=Math.min(1,Math.abs(v)/w),a=lerpL(this.sh,u)-.035,b=lerpL(this.mid,u),c=this.cab(u),k=Math.max(0,1-Math.pow(Math.abs(v)/this.cw(u),2.5)),f=.045*(Math.exp(-Math.pow((u-.47)/.19,2))+Math.exp(-Math.pow((u+.46)/.22,2)))*Math.exp(-Math.pow((q-.78)/.2,2));return a+(b-a)*Math.pow(1-Math.pow(q,4),.5)+c*Math.pow(k,.66)+f;}
};
HERO[21]={w:.4,r:.172,ax:[.47,-.48],body:[[.8,.07],[.85,.13],[.78,.19],[.62,.235],[.47,.27],[.2,.22],[-.1,.24],[-.48,.32],[-.72,.31],[-.94,.26],[-.9,.09]],open:1,rim:'#2c3038',rimLip:'#8b919c',spokes:10,gap:1.1,
  two:'#ff6a1a',
  side(H){const s=H.near*(H.w+.005);H.poly([[.2,s,.1],[-.24,s,.1],[-.3,s,.16],[.24,s,.13]],'#0b0d12');H.ln([.24,s,.105],[-.26,s,.105],'rgba(215,222,235,.55)',.9);},
  front(H){const e=H.e;H.slab(-e+.02,-.1,.085,.16,'#07090d');H.slab(.1,e-.02,.085,.16,'#07090d');H.slab(-e+.01,e-.01,.06,.08,'#3a3f4a');},
  rear(H){const e=H.e;H.slab(-e+.01,e-.01,.09,.25,'#07090d');for(let q=0;q<3;q++)H.sl2(-e+.05,e-.05,.1+q*.03,'#2b3039',.8);[-1,1].forEach(s=>[.12,.175].forEach(z=>{H.cir(H.U(.15)-.02,s*.2,z,.034,'#000','#9aa1ad');}));},
  cabin(H){
    const Zf=(u,v)=>BUG.z(u,v),c=[],N=30,M=16,U=k=>.86-1.81*k/N;
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const u0=U(i),u1=U(i+1),V=(u,k)=>BUG.w(u)*Math.sin((k/M-.5)*Math.PI),q=[[u0,V(u0,j)],[u0,V(u0,j+1)],[u1,V(u1,j+1)],[u1,V(u1,j)]].map(p=>[p[0],p[1],Zf(p[0],p[1])]);
      const a=[q[2][0]-q[0][0],q[2][1]-q[0][1],q[2][2]-q[0][2]],b=[q[3][0]-q[1][0],q[3][1]-q[1][1],q[3][2]-q[1][2]];let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];if(n[2]<0)n=n.map(e=>-e);
      const l=H.face(n[0],n[1],n[2]);if(!l)continue;c.push({d:H.dep((u0+u1)/2,(q[0][1]+q[2][1]+q[1][1]+q[3][1])/4),q:q,l:l});}
    // temen lak se svetlika: svetle ploskve dobijo odsev neba
    c.sort((a,b)=>a.d-b.d).forEach(e=>{const g=Math.max(0,e.l-.8),f=shade(H.raw,Math.round((e.l*.9+g*g*5.5)*50)/50);H.poly(e.q,f,f,.8);});
    const S=(u,v)=>[u,v,Zf(u,v)+.006],arc=(u0,bow,v,n)=>{const L=[];for(let k=0;k<=n;k++){const t=k/n*2-1;L.push(S(u0-bow*t*t,t*v));}return L;},gl=(L,hi)=>{const p=L.map(q=>H.pt(q[0],q[1],q[2])),ys=p.map(q=>q[1]),g=ctx.createLinearGradient(0,Math.min(...ys),0,Math.max(...ys));g.addColorStop(0,hi?'#9db9cd':'#6c8599');g.addColorStop(.5,'#31424f');g.addColorStop(1,'#0e131a');poly(p,g,'rgba(5,6,10,.85)',.8);};
    const near=H.near,or=H.two;
    // oranžni progi: od maske čez pokrov, streho in do zadnjega krila
    const stripe=(a,b,v0,v1)=>[-1,1].forEach(s=>{for(let k=0;k<10;k++){const u0=a+(b-a)*k/10,u1=a+(b-a)*(k+1)/10,A=(u,i)=>{const t=(u-a)/(b-a);return v0[i]+(v1[i]-v0[i])*t;};const q=[S(u0,s*A(u0,0)),S(u0,s*A(u0,1)),S(u1,s*A(u1,1)),S(u1,s*A(u1,0))],n=H.face((q[0][2]-q[3][2])/(u1-u0)*1,0,1);if(n>0||H.fwd)H.poly(q,or,or,.5);}});
    stripe(.78,.37,[.07,.115],[.15,.25]);stripe(.02,-.9,[.05,.12],[.05,.12]);
    const ring=s=>{const L=[];for(let k=0;k<=10;k++){const u=.25-k*.052;L.push(S(u,s*(.265-.035*Math.pow(Math.abs(k-4)/6,2))));}for(let k=10;k>=0;k--){const u=.14-k*.037;L.push(S(u,s*(.185-.015*Math.pow(Math.abs(k-4)/6,2))));}return L;};
    gl(ring(near));if(H.fwd)gl(arc(.38,.11,.25,10).concat(arc(.12,.05,.18,10).reverse()),1);
    if(!H.fwd)for(let k=0;k<4;k++){const u=-.3-k*.07;H.pl([S(u,-.045),S(u,.045)],'#07090d',1.5);}
    // črta C za vrati: rob v barvi karoserije, ki ga izda le tanek odsev, za njo temen zajem zraka
    const s=near*(H.w+.012),K=[S(.2,near*.262),S(.02,near*.252),S(-.16,near*.262),S(-.27,near*.3),S(-.325,near*.35),[-.325,s,.235],[-.285,s,.18],[-.2,s,.142],[-.06,s,.12],[.1,s,.11],[.24,s,.108]],C=[];
    for(let k=0;k<K.length-1;k++){const a=K[Math.max(0,k-1)],b=K[k],c=K[k+1],d=K[Math.min(K.length-1,k+2)];for(let q=0;q<5;q++){const t=q/5;C.push([0,1,2].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t)));}}C.push(K[K.length-1]);
    H.poly([[-.13,s,.25],[-.25,s,.275],[-.295,s,.235],[-.27,s,.19],[-.2,s,.16]],'#07090d');
    H.pls(C,'#0b0c10',1.9);H.pls(C.slice(4,24),shade(H.raw,1.75),.75);H.pls(C.slice(26,47),'rgba(196,203,216,.62)',.6);
    {const a=H.pt(.27,near*.39,.33);ctx.fillStyle='#14161b';ctx.strokeStyle='rgba(190,200,215,.5)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(a[0],a[1],2.6,1.7,0,0,6.3);ctx.fill();ctx.stroke();}
    if(H.fwd){ // podkvasta maska in štiri lučke v vsakem žarometu
      const g=[];for(let k=0;k<=14;k++){const t=-.55+k*(Math.PI+1.1)/14;g.push([.868,Math.cos(t)*.066,.128+Math.sin(t)*.066]);}g.push([.868,-.05,.055],[.868,.05,.055]);H.poly(g,'#05060a','#d8dee8',1.2);H.pl([[.872,-.014,.185],[.872,.014,.185]],'#e0243c',1.7);
      [-1,1].forEach(q=>{const L=[];for(let k=0;k<=6;k++)L.push(S(.8-.11*Math.pow(k/6,1.5),q*(.15+k*.031)));H.pls(L,'#05060a',3.4);for(let k=0;k<4;k++){const a=H.pt(...L[1+Math.round(k*1.5)]);ctx.fillStyle='#f4fbff';ctx.fillRect(a[0]-.9,a[1]-.9,1.8,1.8);}});
    }else{const L=[],W=[];for(let k=0;k<=12;k++){const v=(k/6-1)*.31;L.push([-.945+.05*Math.pow(Math.abs(k/6-1),2.6),v,.275]);W.push([-.9+.04*Math.pow(Math.abs(k/6-1),2.6),v*1.03,.345]);}H.pls(W,'#0a0b0f',3);H.pls(W,or,1);H.pls(L,'#05060a',4.2);H.pls(L,H.on?'#ff7a60':'#ff2430',1.8);}
  }};
HERO[22]={w:.395,r:.165,ax:[.48,-.46],body:[[.82,.07],[.86,.13],[.36,.32],[.0,.4],[-.45,.44],[-.76,.43],[-.82,.3],[-.78,.1]],cab:[.44,-.0,-.22,-.66,.3,.55,.315,.18],win:1,rim:'#555b68',rimLip:'#8a909c',spokes:5,sharp:1,
  pre(H){[-1,1].forEach(s=>{H.topTri([[.8,s*.1],[.44,s*.28],[.5,s*.07]],H.sh(1.32));H.curve(.82,.42,u=>[u,s*(.06+.3*(.82-u)),H.zt(u)+.006],'rgba(0,0,0,.4)',1.2);});for(let k=0;k<4;k++){const u=-.34-k*.085;H.topTri([[u,-.17],[u-.06,0],[u,.17]],'#14161c');}},
  side(H){const s=H.near*(H.w+.005);H.arch(.48);H.arch(-.46);H.poly([[.02,s,.22],[-.24,s,.37],[-.27,s,.2],[-.2,s,.13]],'#101217');H.poly([[.3,s,.11],[.0,s,.17],[-.28,s,.11]],'#101217');H.ln([.68,s,.19],[-.22,s,.37],'rgba(0,0,0,.35)',1.2);H.ln([.68,s,.205],[-.2,s,.385],'rgba(255,255,255,.45)',.9);},
  front(H){const e=H.e;[-1,1].forEach(s=>{H.poly([[H.U(.08)+.01,s*(e-.01),.085],[H.U(.08)+.01,s*.1,.085],[H.U(.12)+.01,s*.15,.13],[H.U(.12)-.02,s*(e-.0),.155]],'#0c0e13','rgba(255,255,255,.25)',.6);const a=[.66,s*(e-.02),.215],b=[.73,s*(e-.09),.19],q=[.79,s*(e-.16),.165];H.poly([[.6,s*(e+.005),.235],[.62,s*(e-.13),.225],[.77,s*(e-.19),.17],[.77,s*(e-.04),.17]],'#14161c');H.ln(a,b,'#fff',1.1);H.ln(b,q,'#fff',1.1);H.ln(b,[.765,s*(e-.06),.178],'#fff',1.1);});},
  rear(H){const e=H.e;H.slab(-e+.01,e-.01,.11,.4,'#0f1116');H.slab(-.16,.16,.33,.4,H.raw);[-1,1].forEach(s=>{const u=H.U(.34)-.014,a=s*(e-.03),b=s*(e-.1),d=s*(e-.19),f=H.on?'#ff6a50':'#ff2a30';H.ln([u,a,.37],[u,b,.34],f,1.3);H.ln([u,b,.34],[u,d,.34],f,1.3);H.ln([u,b,.34],[u,a,.3],f,1.3);});const x=[];for(let k=0;k<6;k++)x.push([H.U(.18)-.018,Math.cos(k*Math.PI/3)*.07,.19+Math.sin(k*Math.PI/3)*.05]);H.poly(x,'#000','#cfd5dd',1.3);},
  post(H){wingH(H,-.7,.43,.13,'#14161c',.37);}};
for(const k in HERO)CARS[k]=HERO[k];
// orodja, ki jih uporabljajo modeli
function heroKit(c,M,o){
  const H=Object.assign({c:c,w:M.w,raw:o.col,two:M.two,sh:f=>shade(o.col,f),on:c.brake,fwd:o.face(1,0,0)>0,back:o.face(-1,0,0)>0},o);
  const pt=o.pt,face=o.face;
  H.poly=(L,f,s,l)=>poly(L.map(q=>pt(q[0],q[1],q[2])),f,s||f,l===undefined?.3:l);H.ln=(a,b,f,l)=>line(pt(a[0],a[1],a[2]),pt(b[0],b[1],b[2]),f,l);
  H.pl=(L,f,l)=>{ctx.strokeStyle=f;ctx.lineWidth=l;ctx.lineCap='round';ctx.beginPath();L.forEach((q,k)=>{const p=pt(q[0],q[1],q[2]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.stroke();ctx.lineCap='butt';};
  H.pls=(L,f,l)=>{const p=L.map(q=>pt(q[0],q[1],q[2])),n=p.length;ctx.strokeStyle=f;ctx.lineWidth=l;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let k=1;k<n-1;k++)ctx.quadraticCurveTo(p[k][0],p[k][1],(p[k][0]+p[k+1][0])/2,(p[k][1]+p[k+1][1])/2);ctx.lineTo(p[n-1][0],p[n-1][1]);ctx.stroke();ctx.lineCap='butt';};
  H.curve=(a,b,f,col,l)=>{const L=[];for(let k=0;k<=12;k++)L.push(f(a+(b-a)*k/12));H.pl(L,col,l);};
  H.curveF=(f,n,fill,st,l)=>{const L=[];for(let k=0;k<n;k++)L.push(f(k));H.poly(L,fill,st,l);};
  const ring=(g,f,s)=>{ctx.beginPath();for(let k=0;k<18;k++){const q=g(k*Math.PI/9),p=pt(q[0],q[1],q[2]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.closePath();ctx.fillStyle=f;ctx.fill();if(s){ctx.strokeStyle=s;ctx.lineWidth=.8;ctx.stroke();}};
  H.cir=(u,v,z,r,f,s)=>ring(a=>[u,v+Math.cos(a)*r,z+Math.sin(a)*r],f,s);H.cirS=(u,v,z,r,f,s)=>ring(a=>[u+Math.cos(a)*r,v,z+Math.sin(a)*r],f,s);
  H.sS=(u,v,z,r,f)=>{const L=[];for(let k=0;k<=16;k++){const t=k/16;L.push([u+(H.near>0?-1:1)*Math.cos(t*Math.PI*3+.3)*r*-1,v,z+r*(1-2*t)]);}H.pl(L,f,1.8);};
  H.box=(u0,u1,v0,v1,z0,z1,f)=>{const F=[[1,0],[-1,0],[0,1],[0,-1]];F.forEach(n=>{const l=face(n[0],n[1],0);if(!l)return;const u=n[0]>0?u1:u0,v=n[1]>0?v1:v0;H.poly(n[0]?[[u,v0,z0],[u,v1,z0],[u,v1,z1],[u,v0,z1]]:[[u0,v,z0],[u1,v,z0],[u1,v,z1],[u0,v,z1]],shade(f,l),'rgba(0,0,0,.28)',.5);});H.poly([[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],shade(f,1.14),'rgba(0,0,0,.25)',.5);};
  H.topQ=(a,b,v0,v1,f,s)=>{const n=4,L=[];for(let k=0;k<=n;k++){const u=a+(b-a)*k/n;L.push([u,v0,H.zt(u)+.006]);}for(let k=n;k>=0;k--){const u=a+(b-a)*k/n;L.push([u,v1,H.zt(u)+.006]);}H.poly(L,f,s||f,.6);};
  H.topTri=(L,f)=>H.poly(L.map(q=>[q[0],q[1],H.zt(q[0])+.007]),f,f,.3);
  H.glow=(u,v,z,r,f)=>{const p=pt(u,v,z),g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],r);g.addColorStop(0,f);g.addColorStop(1,f+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.3);ctx.fill();};
  H.arch=(u,d)=>{const L=[],R=M.r*1.3,s=H.near*(M.w+.006);for(let k=0;k<=12;k++){const a=k*Math.PI/12;L.push([u+Math.cos(a)*R,s,M.r*.95+Math.sin(a)*R]);}H.pl(L,d?'#0d0e12':H.sh(.7),1);};
  H.mix=(f,k)=>shade(f,k*(o.sl||1));H.dep=(u,v)=>{const p=pt(u,v,0);return p[1];};
  return H;
}

// zaobljen profil trupa: vogali se dvakrat porežejo, konca ostaneta
CARS.forEach(M=>{let b=M.body;for(let n=0;n<(M.sharp?1:2);n++){const q=[b[0]];for(let i=0;i<b.length-1;i++){const a=b[i],c=b[i+1];if(i)q.push([a[0]*.78+c[0]*.22,a[1]*.78+c[1]*.22]);if(i<b.length-2)q.push([a[0]*.22+c[0]*.78,a[1]*.22+c[1]*.78]);}q.push(b[b.length-1]);b=q;}M.sm=b;});
function drawCar(c){
  const M=CARS[c.k],ca=Math.cos(c.a),sa=Math.sin(c.a),w=M.w,col=c.k===3?'#f2b91e':c.k===4?'#1d1f27':c.col,k=c.k;
  const pt=(u,v,z)=>P(c.x+u*ca-v*sa,c.y+u*sa+v*ca,z);
  // svetlost in vidnost ploskve glede na normalo (pogled je iz smeri 1,1,1)
  const face=(nu,nv,nz)=>{const l=Math.hypot(nu,nv,nz)||1,x=(nu*ca-nv*sa)/l,y=(nu*sa+nv*ca)/l,z=nz/l;return x+y+z>.01?(1-z*z)*(.78+.16*(y-x))+z*z*1.14:0;};
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const disc=(u,v,r,fill)=>{ctx.beginPath();for(let k=0;k<20;k++){const a=k*Math.PI/10,q=pt(u+Math.cos(a)*r,v,M.r+Math.sin(a)*r);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.closePath();ctx.fillStyle=fill;ctx.fill();};
  const B=M.body,S0=M.sm,f0=B[0][0],b0=B[B.length-1][0],near=ca-sa>=0?1:-1;
  // trup je proti obema koncema malo ožji; položaj sprednje in zadnje ploskve na višini z
  const mid=(f0+b0)/2,hf=(f0-b0)/2+.03,wu=u=>w*(1-.15*Math.pow(Math.min(1,Math.abs(u-mid)/hf),5));
  const uf=z=>{for(let i=1;i<S0.length;i++)if(S0[i][1]>=z){const a=S0[i-1],b=S0[i];return a[0]+(b[0]-a[0])*(z-a[1])/((b[1]-a[1])||1);}return f0;};
  const ub=z=>{for(let i=S0.length-2;i>=0;i--)if(S0[i][1]>=z){const a=S0[i+1],b=S0[i];return a[0]+(b[0]-a[0])*(z-a[1])/((b[1]-a[1])||1);}return b0;};
  const zt=u=>{for(let i=1;i<S0.length;i++)if(S0[i][0]<=u&&S0[i][1]>.2){const a=S0[i-1],b=S0[i];return a[1]+(b[1]-a[1])*(a[0]-u)/((a[0]-b[0])||1);}return S0[S0.length-2][1];};
  const H=M.front?heroKit(c,M,{pt,face,near,wu,zt,col,sl:face(0,near,0)}):null;
  ctx.save();ctx.lineJoin='round';
  if(c.y<GAR.y1+1.1&&c.x>GAR.x0&&c.x<GAR.x1){ // v garaži: vidno le skozi vrata in pred steno
    const y=GAR.y1,d=[P(GAR.dx0,y,GAR.dh),P(GAR.dx1,y,GAR.dh),P(GAR.dx1,y),P(GAR.x1+6,y),P(GAR.x1+6,y+8),P(GAR.x0-6,y+8),P(GAR.x0-6,y),P(GAR.dx0,y)];
    ctx.beginPath();d.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
  }
  if(inGar2(c)){
    const g=GAR2,x=g.x1,d=[P(x,g.dy0,g.dh),P(x,g.dy1,g.dh),P(x,g.dy1),P(x,g.y1+6),P(x+8,g.y1+6),P(x+8,g.y0-6),P(x,g.y0-6),P(x,g.dy0)];
    ctx.beginPath();d.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
  }
  // mehka senca
  [[.15,.09],[.08,.12],[.0,.2]].forEach(s=>{const e=s[0],o=.08,n=.12;poly([[f0+e-n,-w-e],[f0+e,-w-e+n],[f0+e,w+e-n],[f0+e-n,w+e],[b0-e+n,w+e],[b0-e,w+e-n],[b0-e,-w-e+n],[b0-e+n,-w-e]].map(q=>P(c.x+q[0]*ca-q[1]*sa+o,c.y+q[0]*sa+q[1]*ca+o,0)),'rgba(8,10,24,'+s[1]+')');});
  M.ax.forEach(u=>disc(u,-near*(w-.03),M.r,'#101116'));
  if(M.hover)[[0,46,'#48e0ff'],[0,30,'#c060ff']].forEach(q=>{const p=pt(0,0,0);ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,.5);ctx.globalAlpha=.55;const g=ctx.createRadialGradient(0,0,3,0,0,q[1]);g.addColorStop(0,q[2]);g.addColorStop(1,q[2]+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,q[1],0,6.3);ctx.fill();ctx.restore();});
  // zgornje ploskve trupa
  for(let i=1;i<S0.length;i++){
    const a=S0[i-1],b=S0[i],l=face(b[1]-a[1],0,a[0]-b[0]);if(!l)continue;
    const fc=shade(M.two&&(a[0]+b[0])/2<.1?M.two:col,Math.round(l*50)/50),wa=wu(a[0]),wb2=wu(b[0]);poly([pt(a[0],-wa,a[1]),pt(a[0],wa,a[1]),pt(b[0],wb2,b[1]),pt(b[0],-wb2,b[1])],fc,fc,.7);
    if(c.acc&&!H){const ac=shade(c.acc,l);[-.1,.03].forEach(v=>poly([pt(a[0],v,a[1]),pt(a[0],v+.07,a[1]),pt(b[0],v+.07,b[1]),pt(b[0],v,b[1])],ac,ac,.3));}
  }
  // odsev neba in gube na pokrovu
  if(H){if(M.pre)M.pre(H);}else if(!c.acc){const h1=M.cab[0]+.03,h0=f0-.1,zt=u=>{for(let i=1;i<S0.length;i++)if(S0[i][0]<=u&&S0[i][1]>.2){const a=S0[i-1],b=S0[i];return a[1]+(b[1]-a[1])*(a[0]-u)/((a[0]-b[0])||1);}return M.cab[4];};
    if(h0-h1>.12){[-1,1].forEach(s=>line(pt(h0,s*w*.45,zt(h0)),pt(h1,s*w*.62,zt(h1)),'rgba(0,0,0,.16)',.9));poly([pt(h0-.03,-w*.3,zt(h0-.03)),pt(h0-.03,w*.1,zt(h0-.03)),pt(h1,w*.25,zt(h1)),pt(h1,-w*.4,zt(h1))],'rgba(255,255,255,.13)');}
    if(k===10)poly([pt(-.2,-.27,.475),pt(-.2,.27,.475),pt(-.6,.27,.475),pt(-.6,-.27,.475)],'#1b1d23','rgba(255,255,255,.2)',.8);}
  const sl=face(0,near,0);
  if(sl){
    const side=S0.map(q=>pt(q[0],near*wu(q[0]),q[1])),ys=side.map(q=>q[1]),g=ctx.createLinearGradient(0,Math.min.apply(0,ys),0,Math.max.apply(0,ys));
    [[0,1.3],[.32,1.02],[.5,.88],[.62,1],[1,.6]].forEach(q=>g.addColorStop(q[0],shade(col,sl*q[1])));poly(side,g);
    if(!M.hover)line(pt(f0-.04,near*w,.12),pt(b0+.04,near*w,.12),'rgba(0,0,0,.6)',2);
    if(H){if(!M.hover&&!M.cargo&&M.cab&&M.side){line(pt(.2,near*w,.15),pt(.2,near*w,M.cab[4]-.04),'rgba(0,0,0,.3)',.8);line(pt(-.2,near*w,.15),pt(-.24,near*w,M.cab[4]-.03),'rgba(0,0,0,.3)',.8);}if(M.side)M.side(H);}else{
    const top=M.cab[4]-.02,dv=k===4?[.3,-.05,-.4]:k===2||k===10?[.02]:k===11?[.2,-.05]:[.2,-.12];
    dv.forEach(u=>{line(pt(u,near*w,.15),pt(u,near*w,top),'rgba(0,0,0,.34)',.8);line(pt(u-.05,near*(w+.004),top-.07),pt(u-.13,near*(w+.004),top-.07),k===12||k===4?'#e8ebf0':'rgba(255,255,255,.6)',1.2);});
    line(pt(f0-.12,near*w,top-.03),pt(b0+.07,near*w,top-.03),'rgba(255,255,255,.34)',.9);
    line(pt(f0-.16,near*w,.2),pt(b0+.12,near*w,.2),'rgba(0,0,0,.2)',.8);
    if(k===3)for(let q=0;q<12;q++)for(let m=0;m<2;m++){if((q+m)&1)continue;const u=.42-q*.075,z=.24+m*.035;poly([pt(u,near*w,z),pt(u-.075,near*w,z),pt(u-.075,near*w,z+.035),pt(u,near*w,z+.035)],'#17171c');}
    if(k===4||k===12)line(pt(f0-.06,near*w,k===4?.3:.165),pt(b0+.06,near*w,k===4?.3:.165),k===4?'#d8b24a':'#dfe4ea',1.2);
  }}
  // spredaj: žarometi, maska, odbijač; zadaj: luči, tablica
  const slab=(U,v0,v1,z0,z1,fill,st)=>poly([pt(U(z0),v0,z0),pt(U(z0),v1,z0),pt(U(z1),v1,z1),pt(U(z1),v0,z1)],fill,st,.6);
  const lz=B[1][1];
  const hs=U=>{H.U=U;H.slab=(a,b,z0,z1,f,st)=>slab(U,a,b,z0,z1,f,st||f);H.sl2=(a,b,z,f,l)=>line(pt(U(z),a,z),pt(U(z),b,z),f,l);};
  if(H){if(face(1,0,0)){hs(z=>uf(z)+.008);H.e=wu(f0)-.012;M.front(H);}if(face(-1,0,0)){hs(z=>ub(z)-.008);H.e=wu(b0)-.012;M.rear(H);}}
  if(!H&&face(1,0,0)){
    const U=z=>uf(z)+.008,e=wu(f0)-.012,sp=k===2||k===5,big=k===1||k===10||k===11||k===7;
    slab(U,-e+.03,e-.03,M.body[0][1]+.005,lz-.12,'#16181e');
    slab(U,big?-.17:-.13,big?.17:.13,lz-.09,lz+(big?.03:0),'#0f1116',k===12||k===4?'#e3e7ee':'rgba(255,255,255,.35)');
    if(big||k===12)for(let q=1;q<4;q++){const z=lz-.09+q*(big?.03:.022);line(pt(U(z),-.12,z),pt(U(z),.12,z),k===12?'#cfd5dd':'rgba(255,255,255,.3)',.7);}
    [-1,1].forEach(s=>{slab(U,s*e,s*(e-(sp?.13:.11)),lz-.045,lz+(sp?.005:.035),'#eaf4ff','rgba(20,24,34,.8)');slab(U,s*(e-.015),s*(e-.06),lz-.03,lz+(sp?0:.02),'#ffffff');});
    slab(U,-.075,.075,lz-.15,lz-.105,'#f4f4f4');
  }
  if(!H&&face(-1,0,0)){
    const q=B[B.length-2],U=z=>ub(z)-.008,on=c.brake&&c.state!=='parked'&&c.state!=='wantout',e=wu(b0)-.012,z=q[1];
    slab(U,-e+.03,e-.03,B[B.length-1][1]+.005,z-.15,'#16181e');
    [-1,1].forEach(s=>{slab(U,s*e,s*(e-.13),z-.075,z,on?'#ff3b30':'#a3121b','rgba(40,0,0,.7)');slab(U,s*(e-.015),s*(e-.05),z-.06,z-.02,on?'#ffd0c0':'#e2554e');});
    if(k===12||k===2||k===0)slab(U,-e+.13,e-.13,z-.045,z-.02,on?'#ff3b30':'#8c1018');
    slab(U,-.08,.08,z-.135,z-.085,'#f4f4f4');
    if(on)[-1,1].forEach(s=>{const e2=pt(U(z-.04),s*(w-.08),z-.04),g=ctx.createRadialGradient(e2[0],e2[1],0,e2[0],e2[1],8);g.addColorStop(0,'rgba(255,60,40,.55)');g.addColorStop(1,'rgba(255,60,40,0)');ctx.fillStyle=g;ctx.fillRect(e2[0]-8,e2[1]-8,16,16);});
  }
  // kolesa z aluminijastimi platišči
  M.ax.forEach(u=>{disc(u,near*(w-.002),M.r*(M.gap||1.24),M.gap?'#08090d':'rgba(5,6,10,.82)');disc(u,near*(w+.012),M.r,'#1b1c21');if(M.white)disc(u,near*(w+.013),M.r*.86,'#f6f3ea');disc(u,near*(w+.014),M.r*.7,M.white?'#c43038':'#2a2d35');
    for(let q=0;q<(M.spokes||5);q++){const a=q*Math.PI*2/(M.spokes||5)+.3+(c.roll||0),R=M.r*.66;line(pt(u,near*(w+.016),M.r),pt(u+Math.cos(a)*R,near*(w+.016),M.r+Math.sin(a)*R),M.rim||c.acc||'#d5dae2',M.spokes>6?.9:1.5);}
    ctx.strokeStyle=M.rimLip||M.rim||c.acc||'#c3c9d2';ctx.lineWidth=.9;ctx.beginPath();for(let q=0;q<=20;q++){const a=q*Math.PI/10,e=pt(u+Math.cos(a)*M.r*.68,near*(w+.016),M.r+Math.sin(a)*M.r*.68);q?ctx.lineTo(e[0],e[1]):ctx.moveTo(e[0],e[1]);}ctx.stroke();disc(u,near*(w+.017),M.r*.16,'#8d95a1');});
  // kabina: steklo z odsevom, stebrički v barvi trupa, zaobljena streha
  if(M.cargo&&H.fwd)M.cargo(H);
  if(M.open){if(M.cabin)M.cabin(H);if(M.post)M.post(H);ctx.restore();return;}
  const C=M.cab,z0=C[4],z1=C[5],wb=C[6],wt=C[7],mir=s=>{const a=pt(C[0]-.07,s*(wb+.075),z0+.055);ctx.fillStyle=shade(col,.92);ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(a[0],a[1],2.6,1.8,0,0,6.3);ctx.fill();ctx.stroke();};
  mir(-near);
  const pane=(q,l,side)=>{ // q: spodaj levo, spodaj desno, zgoraj desno, zgoraj levo
    const ys=q.map(e=>e[1]),g=ctx.createLinearGradient(0,Math.min.apply(0,ys),0,Math.max.apply(0,ys));
    const gl=M.glass||['#8fb0c8','#3f566b','#1a2430'];g.addColorStop(0,shade(gl[0],l));g.addColorStop(.45,shade(gl[1],l));g.addColorStop(1,shade(gl[2],l));poly(q,g);
    const f=(s,t)=>lerp(lerp(q[0],q[1],s),lerp(q[3],q[2],s),t),wh='rgba(255,255,255,.2)';
    if(side){poly([f(.16,.04),f(.3,.04),f(.42,.96),f(.28,.96)],wh);poly([f(.62,.04),f(.68,.04),f(.8,.96),f(.74,.96)],wh);}else poly([f(.12,.05),f(.34,.05),f(.56,.95),f(.34,.95)],wh);
    const bc=shade(col,l*.96);line(q[0],q[3],bc,1.9);line(q[1],q[2],bc,1.9);line(q[3],q[2],bc,1.7);line(q[0],q[1],side&&k===12?'#dfe4ea':'rgba(10,12,18,.6)',1);
    if(side){const n=M.win;for(let e=1;e<n;e++)line(f(e/n,0),f(e/n,1),k===11?bc:'#14171d',1.9);
      if(k===11)poly([f(.36,.02),f(.98,.02),f(.98,.98),f(.36,.98)],bc);}
  };
  const rear=face(z0-z1,0,C[2]-C[3]),front=face(z1-z0,0,C[0]-C[1]),sd=face(0,near*(z1-z0),wb-wt),off=face(0,-near*(z1-z0),wb-wt);
  const sideQ=s=>[pt(C[0],s*wb,z0),pt(C[3],s*wb,z0),pt(C[2],s*wt,z1),pt(C[1],s*wt,z1)];
  if(off)pane(sideQ(-near),off,1);
  if(rear)pane([pt(C[3],-wb,z0),pt(C[3],wb,z0),pt(C[2],wt,z1),pt(C[2],-wt,z1)],rear);
  if(front)pane([pt(C[0],-wb,z0),pt(C[0],wb,z0),pt(C[1],wt,z1),pt(C[1],-wt,z1)],front);
  if(sd)pane(sideQ(near),sd,1);
  {const n=.045,m=.035,R=[[C[1]-n,-wt],[C[1],-wt+m],[C[1],wt-m],[C[1]-n,wt],[C[2]+n,wt],[C[2],wt-m],[C[2],-wt+m],[C[2]+n,-wt]].map(q=>pt(q[0],q[1],z1+.012)),a=pt(C[1],0,z1),b=pt(C[2],0,z1),g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
   g.addColorStop(0,shade(M.roof||col,1.3));g.addColorStop(.5,shade(M.roof||col,1.1));g.addColorStop(1,shade(M.roof||col,1.02));poly(R,g,shade(M.roof||col,.8),.8);
   if(k===12||k===1||k===9)poly([pt(C[1]-.08,-wt+.05,z1+.014),pt(C[1]-.08,wt-.05,z1+.014),pt((C[1]+C[2])/2-.06,wt-.05,z1+.014),pt((C[1]+C[2])/2-.06,-wt+.05,z1+.014)],'#1c2530','rgba(255,255,255,.18)',.6);}
  mir(near);
  if(M.cargo&&!H.fwd)M.cargo(H);
  if(H){if(M.post)M.post(H);}
  else if(c.acc){
    [-.1,.03].forEach(v=>poly([pt(C[1],v,z1+.013),pt(C[1],v+.07,z1+.013),pt(C[2],v+.07,z1+.013),pt(C[2],v,z1+.013)],shade(c.acc,1.1)));
    if(k!==7){const e=B[B.length-3][0]+.02,h=B[B.length-3][1];[-.24,.24].forEach(v=>line(pt(e,v,h),pt(e-.03,v,h+.15),'#15171d',2));poly([pt(e+.09,-w,h+.15),pt(e+.09,w,h+.15),pt(e-.1,w,h+.19),pt(e-.1,-w,h+.19)],c.acc,'rgba(0,0,0,.4)',.7);}
    else{line(pt(C[1]-.02,-wt,z1+.05),pt(C[1]-.02,wt,z1+.05),'#22242b',2.5);[-.18,-.06,.06,.18].forEach(v=>{const q=pt(C[1],v,z1+.07);ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(q[0],q[1],2,0,6.3);ctx.fill();});}
  }
  if(k===1)[-1,1].forEach(s=>line(pt(C[1]-.03,s*(wt-.02),z1+.035),pt(C[2]+.03,s*(wt-.02),z1+.035),'#c6ccd4',1.4));
  if(k===2){line(pt(-.56,-.2,.34),pt(-.56,-.2,.43),'#22242b',1.6);line(pt(-.56,.2,.34),pt(-.56,.2,.43),'#22242b',1.6);poly([pt(-.5,-.31,.44),pt(-.5,.31,.44),pt(-.62,.31,.45),pt(-.62,-.31,.45)],shade(col,.8),'rgba(0,0,0,.35)',.6);}
  if(k===3){const q=pt(-.07,0,z1+.08);ctx.fillStyle='#fff3b0';rr(q[0]-9,q[1]-5,18,9,2);ctx.fill();ctx.strokeStyle='#17171c';ctx.lineWidth=.8;ctx.stroke();ctx.fillStyle='#17171c';ctx.font='bold 7px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TAXI',q[0],q[1]);}
  ctx.restore();
}
function topiary(x,y){
  const f=P(x,y,0);ctx.fillStyle='rgba(8,10,24,.26)';ctx.beginPath();ctx.ellipse(f[0]+6,f[1]+3,20,8,0,0,6.3);ctx.fill();
  cyl(x,y,.2,0,.06,'#8a6a2c');cyl(x,y,.3,.06,.46,'#3a3540');cyl(x,y,.32,.46,.52,'#d9a942');cyl(x,y,.26,.5,.53,'#3b2a1c');
  line(P(x,y,.52),P(x,y,.95),'#5b3d24',3.4);
  const c=P(x,y,1.35);leafy(c[0],c[1],17.5,WT.tree[1],5);
  for(let k=0;k<9;k++){const a=k*.7+1,q=k%2?13:8;ctx.fillStyle=((k+Math.floor(clock*3))&1)?'#fff6c8':'#ffc76a';ctx.beginPath();ctx.arc(c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q,1.3,0,6.3);ctx.fill();}
}
// krošnja iz prekrivajočih se listov: temna spodaj desno, osvetljena zgoraj levo
function leafy(x,y,R,col,seed){
  let q=seed*7919+13;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647;};
  const g=ctx.createRadialGradient(x-R*.35,y-R*.45,R*.1,x,y,R*1.08);g.addColorStop(0,shade(col,1.12));g.addColorStop(.6,shade(col,.86));g.addColorStop(1,shade(col,.55));
  ctx.fillStyle=g;ctx.beginPath();for(let k=0;k<=18;k++){const a=k*Math.PI/9,d=R*(k%2?.9:1.02);const X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.94;k?ctx.quadraticCurveTo(x+Math.cos(a-.17)*R*1.1,y+Math.sin(a-.17)*R*1.03,X,Y):ctx.moveTo(X,Y);}ctx.closePath();ctx.fill();
  const n=Math.round(R*2.6);
  for(let k=0;k<n;k++){const a=rn()*6.28,d=Math.sqrt(rn())*R*.93,dx=Math.cos(a)*d,dy=Math.sin(a)*d*.94,l=1-(dx*.5+dy*.8)/R*.42;
    ctx.fillStyle=shade(col,Math.round((l+rn()*.22-.13)*20)/20);ctx.beginPath();ctx.ellipse(x+dx,y+dy,R*.17,R*.1,a+rn(),0,6.3);ctx.fill();}
}
function bench(x,y){
  const f=P(x+.55,y+.15,0);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(f[0]+3,f[1]+2,34,10,0,0,6.3);ctx.fill();
  box(x+.05,y+.02,.08,.26,0,.26,'#3a3d46');box(x+.97,y+.02,.08,.26,0,.26,'#3a3d46');
  box(x,y,1.1,.3,.26,.32,'#9a6a36');box(x,y-.02,1.1,.06,.32,.72,'#8a5a2a');
}
// riše besedilo/obliko na navpično steno, obrnjeno proti cesti (vzdolž x)
// soba z vrtečim se kolesom se riše v treh plasteh: 1 ozadje, 2 kolo, 3 ospredje (0 = vse)
let PART=0;
function onWall(x,y,z,fn){const p=P(x,y,z);ctx.save();ctx.translate(p[0],p[1]);ctx.transform(1,.5,0,1,0,0);fn();ctx.restore();}
function drawGarage(){
  const g=GAR,y=g.y1;
  box(g.x0,g.y0,g.x1-g.x0,y-g.y0,0,g.h,'#8d93a3');
  box(g.x0-.08,g.y0-.08,g.x1-g.x0+.16,y-g.y0+.16,g.h,g.h+.14,'#666c7c');
  // notranjost
  const door=[P(g.dx0,y),P(g.dx1,y),P(g.dx1,y,g.dh),P(g.dx0,y,g.dh)];
  ctx.save();ctx.beginPath();door.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
  poly(door,'#15171e');
  const f0=P(22,y),f1=P(22,y-2),fg=ctx.createLinearGradient(f0[0],f0[1],f1[0],f1[1]);fg.addColorStop(0,'#4b4e58');fg.addColorStop(1,'#15171e');
  poly([P(g.dx0,y),P(g.dx1,y),P(g.dx1,y-2.6),P(g.dx0,y-2.6)],fg);
  const w1=P(g.dx0,y-2.2,.5),w0=P(g.dx0,y,.5),wg=ctx.createLinearGradient(w0[0],w0[1],w1[0],w1[1]);wg.addColorStop(0,'#5d6270');wg.addColorStop(1,'#1d2028');
  poly([P(g.dx0,y),P(g.dx0,y-2.6),P(g.dx0,y-2.6,1.3),P(g.dx0,y,1.3)],wg);
  line(P(g.dx0,y,.42),P(g.dx0,y-2.6,.42),'#e8b830',2.5);
  line(P(22.1,y),P(22.1,y-2.2),'rgba(255,255,255,.5)',1.6);
  ctx.restore();
  // rumeno-črn okvir vrat
  for(let k=0;k<14;k++){const a=g.dx0+k*.2;poly([P(a,y,g.dh),P(a+.2,y,g.dh),P(a+.2,y,g.dh+.1),P(a,y,g.dh+.1)],k&1?'#1c1c20':'#f2c230');}
  [g.dx0-.07,g.dx1].forEach(x=>poly([P(x,y),P(x+.07,y),P(x+.07,y,g.dh+.1),P(x,y,g.dh+.1)],'#f2c230'));
  // tabla
  const cx=(g.dx0+g.dx1)/2;
  onWall(cx,y,1.46,()=>{
    ctx.fillStyle='#1f5fbf';rr(-44,-8.5,88,17,3);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 12.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P  GARAGE',0,.5);
  });
}
function drawGarage2(){
  const g=GAR2,x=g.x1,ym=(g.dy0+g.dy1)/2,Q=(y,d,z)=>P(x-d,y,z);
  box(g.x0,g.y0,x-g.x0,g.y1-g.y0,0,g.h,'#8d93a3');
  box(g.x0-.08,g.y0-.08,x-g.x0+.16,g.y1-g.y0+.16,g.h,g.h+.14,'#666c7c');
  const door=[Q(g.dy0,0),Q(g.dy1,0),Q(g.dy1,0,g.dh),Q(g.dy0,0,g.dh)];
  ctx.save();ctx.beginPath();door.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
  poly(door,'#15171e');
  const f0=Q(ym,0),f1=Q(ym,2),fg=ctx.createLinearGradient(f0[0],f0[1],f1[0],f1[1]);fg.addColorStop(0,'#4b4e58');fg.addColorStop(1,'#15171e');
  poly([Q(g.dy0,0),Q(g.dy1,0),Q(g.dy1,2.6),Q(g.dy0,2.6)],fg);
  const w0=Q(g.dy0,0,.5),w1=Q(g.dy0,2.2,.5),wg=ctx.createLinearGradient(w0[0],w0[1],w1[0],w1[1]);wg.addColorStop(0,'#6b7080');wg.addColorStop(1,'#1d2028');
  poly([Q(g.dy0,0),Q(g.dy0,2.6),Q(g.dy0,2.6,1.3),Q(g.dy0,0,1.3)],wg);
  line(Q(g.dy0,0,.42),Q(g.dy0,2.6,.42),'#e8b830',2.5);line(Q(ym,0),Q(ym,2.2),'rgba(255,255,255,.5)',1.6);
  ctx.restore();
  const s=(g.dy1-g.dy0)/14;
  for(let k=0;k<14;k++){const a=g.dy0+k*s;poly([Q(a,0,g.dh),Q(a+s,0,g.dh),Q(a+s,0,g.dh+.1),Q(a,0,g.dh+.1)],k&1?'#1c1c20':'#f2c230');}
  [g.dy0-.07,g.dy1].forEach(y=>poly([Q(y,0),Q(y+.07,0),Q(y+.07,0,g.dh+.1),Q(y,0,g.dh+.1)],'#f2c230'));
  const p=P(x,ym,1.46);ctx.save();ctx.translate(p[0],p[1]);ctx.transform(1,-.5,0,1,0,0);
  ctx.fillStyle='#1f5fbf';rr(-44,-8.5,88,17,3);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold 12.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P2 GARAGE',0,.5);ctx.restore();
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
    const o=P(b[0],21.6,3.5),a=-Math.PI/2+Math.sin(clock*.7+b[1])*.45,len=240,w=.09;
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
  for(let ty=-18;ty<=22;ty++)for(let tx=-20;tx<=29;tx++){
    if(inside(tx,ty)||(tx+ty)*16<-GOY-32||Math.abs((tx-ty)*32)>1240)continue;
    if(ty>=22){
      if(ty===22&&(tx===21||tx===22)){tile(tx,ty,ASPH);continue;}
      continue;
    }
    if((tx>=18&&tx<=25&&ty>=11&&ty<=20)||((tx===21||tx===22)&&ty===21)){tile(tx,ty,ASPH);continue;}
  }
  drawLake();
  // parkirišče
  asphalt(18,11,26,21,4242);SPOT.forEach((s,k)=>{if(k%3)oil(s[0]+(k<7?.9:.7),s[1]+.4,6+k%4);});
  ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;
  for(let k=0;k<=7;k++){const y=12.4+k*1.15;[[18.5,20.4],[23.8,25.7]].forEach(r=>{const a=P(r[0],y),b=P(r[1],y);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});}
  ctx.setLineDash([10,8]);{const a=P(22.1,12.4),b=P(22.1,22.4);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}ctx.setLineDash([]);
  SPOT.forEach((s,k)=>box(k<7?s[0]-.22:s[0]+1.4,s[1]+.2,.14,.32,0,.07,'#b9bcc4'));
  poly([P(20.5,10.9),P(23.5,10.9),P(23.5,12.3),P(20.5,12.3)],'#4b4e58');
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
      // poliran marmor: žilice, svetel rob plošče in vložek na vogalih
      const m=((tx+ty)&1)?'#d8c4aa':'#cbb498',e=.97+R()*.05;tile(tx,ty,shade(m,Math.round(e*50)/50));
      ctx.save();ctx.beginPath();[P(tx,ty),P(tx+1,ty),P(tx+1,ty+1),P(tx,ty+1)].forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
      for(let k=0;k<2;k++){let a=R(),b=R()*.4;const d=.25+R()*.3;ctx.strokeStyle=k?'rgba(255,250,240,.3)':'rgba(120,90,62,.2)';ctx.lineWidth=.8;ctx.beginPath();for(let e2=0;e2<4;e2++){const q=P(tx+a,ty+b);e2?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);a+=(R()-.5)*.36;b+=d;}ctx.stroke();}
      ctx.restore();
      line(P(tx,ty),P(tx+1,ty),'rgba(255,255,255,.22)',.8);line(P(tx,ty),P(tx,ty+1),'rgba(255,255,255,.16)',.8);line(P(tx+1,ty),P(tx+1,ty+1),'rgba(90,64,44,.22)',.8);line(P(tx,ty+1),P(tx+1,ty+1),'rgba(90,64,44,.22)',.8);
      poly([P(tx-.09,ty),P(tx,ty-.09),P(tx+.09,ty),P(tx,ty+.09)],'#a98a6c');
      continue;
    }
    tile(tx,ty,((tx+ty)&1)?'#6e6c88':'#67657f');
  }
  // robovi sob in tla glede na izgled sobe
  SLOTS.forEach((s,i)=>{
    if(!S.slots[i].built)return;
    setLook(tier(i));const t=_t,tc=trimNow(),fr=(o,c,w)=>poly([P(s.x+o,s.y+o),P(s.x+4-o,s.y+o),P(s.x+4-o,s.y+4-o),P(s.x+o,s.y+4-o)],'rgba(0,0,0,0)',c,w);
    if(t>=3)poly([P(s.x,s.y),P(s.x+4,s.y),P(s.x+4,s.y+4),P(s.x,s.y+4)],t===4?dk('#1c2146'):'rgba(66,18,96,.8)');
    if(t>=2)for(let a=0;a<4;a++)for(let b=0;b<4;b++){const x=s.x+a+.5,y=s.y+b+.5,q=t===2?.13:.2;poly([P(x-q,y-q),P(x+q,y-q),P(x+q,y+q),P(x-q,y+q)],t===4?tc+'61':'rgba(255,214,110,.34)');}
    if(t>=1)fr(.26,tc,t>=2?2.4:1.5);
    if(t>=3)fr(.38,tc,1);
    ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();
    const a=P(s.x+.12,s.y+.12),b=P(s.x+3.88,s.y+.12),c=P(s.x+3.88,s.y+3.88),d=P(s.x+.12,s.y+3.88);
    ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.stroke();
  });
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
  // letve in senca ob stenah
  [[.0,.13,'#4c5478'],[1.36,1.41,'#d9b25c']].forEach(q=>{poly([P(2,0,q[0]),P(18,0,q[0]),P(18,0,q[1]),P(2,0,q[1])],q[2]);poly([P(2,0,q[0]),P(2,21.3,q[0]),P(2,21.3,q[1]),P(2,0,q[1])],shade(q[2],.82));});
  {const sh=(a,b,c,d)=>{const p=P(a[0],a[1]),q=P(b[0],b[1]),m=P(a[0]+b[0]-c[0],a[1]+b[1]-c[1]),g=ctx.createLinearGradient(p[0],p[1],p[0]+(d[0]-d[1])*32,p[1]+(d[0]+d[1])*16);g.addColorStop(0,'rgba(20,14,40,.34)');g.addColorStop(1,'rgba(20,14,40,0)');return g;};
   poly([P(2,0),P(18,0),P(18,.8),P(2,.8)],sh([10,0],[10,0],[10,0],[0,.8]));poly([P(2,0),P(2.8,0),P(2.8,21.7),P(2,21.7)],sh([2,10],[2,10],[2,10],[.8,0]));}
  for(let fx=3.5;fx<17.5;fx+=2.6)frame(fx,0,false);
  for(let fy=2;fy<21;fy+=3)frame(2,fy,true);
  const rows=SLOTS.slice().sort((a,b)=>(a.y-b.y)||(a.x-b.x));
  rows.forEach(s=>{
    const i=s.id,st=S.slots[i];
    const col=st.built?hexMul(FLOOR[s.type][0],1.22):(slotOpen(i)?'#aab0cc':'#8d92ab');
    box(s.x,s.y-.12,4,.16,0,1.0,col);
    if(st.built){
      setLook(tier(i));const t=_t,tc=trimNow(),y=s.y+.045;
      if(t>=1){line(P(s.x+.02,y,.94),P(s.x+3.98,y,.94),tc,2.6);line(P(s.x+.02,y,.1),P(s.x+3.98,y,.1),tc,1.6);}
      if(t>=2)for(let k=0;k<=4;k++){const x=s.x+.06+k*.96;poly([P(x,y,.1),P(x+.07,y,.1),P(x+.07,y,.94),P(x,y,.94)],tc);}
      if(t>=3)for(let k=0;k<4;k++){const x=s.x+.2+k*.96;poly([P(x,y,.18),P(x+.76,y,.18),P(x+.76,y,.86),P(x,y,.86)],t===4?dk('#1a2450'):'#4a1a66');}
    }
    if(st.built&&tier(i)<3){frame(s.x+.7,s.y-.12+.16,false);frame(s.x+2.8,s.y-.12+.16,false);}
    castShadow(s.side<0?6.82:12.72,s.y-.2,.3,.3,1.5); // steber se riše med gosti, tu je le senca
  });
  box(17.7,0,.3,21.7,0,.5,'#8c8894');box(17.66,0,.38,21.76,.5,.56,'#cdb98f');
  box(2,21.7,6.2,.3,0,.5,'#8c8894');box(11.8,21.7,6.2,.3,0,.5,'#8c8894');box(2,21.66,6.2,.38,.5,.56,'#cdb98f');box(11.8,21.66,6.2,.38,.5,.56,'#cdb98f');
  gateFloor();
  drawLight();
  TREES.forEach(t=>{if(t.x<2)drawTree(t);}); // levo od stene ni ničesar, kar bi jih lahko prekrilo
  ctx=old;
}

function drawStreet(){
  const vx=x=>(x-OX)/SC/32+25.35,X0=vx(0)-8,X1=vx(VW)+8,walk=WT.snow?'#dfe6ed':'#bdb8ae',strip=(y0,y1,c)=>poly([P(X0,y0),P(X1,y0),P(X1,y1),P(X0,y1)],c);
  strip(22,23,walk);strip(28,28.9,walk);
  strip(22.86,28.14,'#d3d1ca');strip(22.94,28.06,'#8b8d94');strip(23.02,27.98,ASPH);
  [23.55,24.45,25.95,26.85].forEach(y=>strip(y,y+.34,'rgba(12,14,22,.13)'));strip(23.02,23.16,'rgba(0,0,0,.16)');strip(27.84,27.98,'rgba(0,0,0,.16)');
  strip(23.22,23.27,'rgba(240,240,235,.6)');strip(27.73,27.78,'rgba(240,240,235,.6)');
  // stiki plošč na pločniku in prekinjena črta: samo vidni deli, z enim klicem
  ctx.strokeStyle='rgba(60,56,50,.2)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=Math.floor(X0);x<X1;x++)[[22,22.86],[28.14,28.9]].forEach(q=>{const a=P(x,q[0]),b=P(x,q[1]);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);});
  ctx.stroke();
  const st=40/35.777,ln=22/35.777;ctx.strokeStyle='rgba(240,240,235,.72)';ctx.lineWidth=2.2;ctx.beginPath();
  for(let k=Math.floor((X0+70)/st);-70+k*st<X1;k++){const a=P(-70+k*st,25.35),b=P(-70+k*st+ln,25.35);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}
  ctx.stroke();
  // prehod za pešce pred vhodom
  poly([P(9.1,23.3),P(10.9,23.3),P(10.9,27.7),P(9.1,27.7)],ASPH);
  for(let k=0;k<8;k++){const y=23.4+k*.54;poly([P(9.2,y),P(10.8,y),P(10.8,y+.28),P(9.2,y+.28)],'rgba(244,244,240,.78)');}
}
const ASPH='#474a53';
// zrnat asfalt in oljni madeži; riše se samo v shranjene sličice
function asphalt(x0,y0,x1,y1,seed){
  let q=seed;const R=()=>{q=(q*16807)%2147483647;return q/2147483647;},n=Math.round((x1-x0)*(y1-y0)*16);
  for(let k=0;k<n;k++){const p=P(x0+R()*(x1-x0),y0+R()*(y1-y0));ctx.fillStyle=k&1?'rgba(255,255,255,.07)':'rgba(0,0,0,.12)';ctx.fillRect(p[0],p[1],1+R()*1.4,.9);}
}
const oil=(x,y,r)=>{const p=P(x,y);ctx.fillStyle='rgba(8,9,14,.16)';ctx.beginPath();ctx.ellipse(p[0],p[1],r,r*.5,0,0,6.3);ctx.fill();ctx.beginPath();ctx.ellipse(p[0]+2,p[1],r*.5,r*.26,0,0,6.3);ctx.fill();};
const lot2Base={};
function drawLot2(){
  const a=P(-1.8,LOT2.y1+.3),b=P(LOT2.x1+.3,27.8),t=P(-1.8,27.8),d=P(LOT2.x1+.3,LOT2.y1+.3);
  cached(lot2Base,S.world+'|'+S.park2+'|'+S.gar2,a[0],t[1],b[0],d[1],lot2Art);
}
function lawn(x0,y0,x1,y1,seed){
  let q=seed*991;const R=()=>{q=(q*16807)%2147483647;return q/2147483647;};
  poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],shade(WT.greens[1],.93),shade(WT.greens[1],.93),.8);
  for(let k=0;k<Math.round((x1-x0)*(y1-y0)*26);k++){const p=P(x0+R()*(x1-x0),y0+R()*(y1-y0));ctx.strokeStyle=k%3?shade(WT.greens[1],.78+R()*.2):shade(WT.greens[1],1.1);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+(R()-.5)*2,p[1]-2-R()*2);ctx.stroke();}
}
function lot2Art(){
  const q=[P(-1.6,28),P(LOT2.x1,28),P(LOT2.x1,LOT2.y1),P(-1.6,LOT2.y1)];
  const w='rgba(255,255,255,.75)',R=(x0,y0,x1,y1,c)=>poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],c);
  if(!S.park2){ // prazna parcela
    R(LOT2.x0,LOT2.y0+.2,LOT2.x1,LOT2.y1,'rgba(120,85,45,.38)');
    ctx.strokeStyle='#ffc400';ctx.lineWidth=3;ctx.setLineDash([12,9]);ctx.beginPath();[[3,29.3],[17.2,29.3],[17.2,35.4],[3,35.4]].forEach((c,k)=>{const p=P(c[0],c[1]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.stroke();ctx.setLineDash([]);
    return;
  }
  if(S.gar2){R(GAR2.x1,30.3,3,33.95,ASPH);}
  else{ctx.strokeStyle='#ffc400';ctx.lineWidth=3;ctx.setLineDash([12,9]);poly([P(-1.6,30.4),P(2,30.4),P(2,34),P(-1.6,34)],'rgba(120,85,45,.38)');ctx.beginPath();[[-1.6,30.4],[2,30.4],[2,34],[-1.6,34]].forEach((c,k)=>{const p=P(c[0],c[1]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.stroke();ctx.setLineDash([]);}
  R(LOT2.x0-.12,LOT2.y0-.02,LOT2.x1+.12,LOT2.y1+.12,'#9a9da5');R(LOT2.x0,LOT2.y0,LOT2.x1,LOT2.y1,ASPH);
  [IN2,OUT2].forEach(x=>{R(x-.95,27.9,x+.95,29,ASPH);});
  asphalt(LOT2.x0,LOT2.y0,LOT2.x1,LOT2.y1,777);
  // še nezgrajena mesta so zelenica
  const n=S.park2*2;
  SPOT2.forEach((s,k)=>{const y0=s[1]<32?29:33.25,y1=s[1]<32?31.15:35.5;
    if(k>=n){lawn(s[0]-.56,y0,s[0]+.56,y1,k+5);return;}
    if(k%3)oil(s[0],s[1],6+k%4);
    ctx.strokeStyle=w;ctx.lineWidth=2;ctx.beginPath();[-.55,.55].forEach(o=>{const a=P(s[0]+o,y0+.05),b=P(s[0]+o,y1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);});ctx.stroke();});
  if(S.gar2)R(2.6,30.75,2.9,33.65,ASPH);
  // puščice za smer vožnje in ustavna črta
  const arrow=(x,y,dx,dy)=>{const a=P(x-dx*.45,y-dy*.45),b=P(x+dx*.2,y+dy*.2);line(a,b,w,3);poly([P(x+dx*.55,y+dy*.55),P(x+dx*.15-dy*.2,y+dy*.15-dx*.2),P(x+dx*.15+dy*.2,y+dy*.15+dx*.2)],w);};
  arrow(IN2,30,0,1);arrow(7.5,AI2,1,0);arrow(13,AI2,1,0);arrow(OUT2,30.6,0,-1);R(OUT2-.7,28.98,OUT2+.7,29.12,w);
}
// semafor za pešce ob prehodu
const crossPix={};
function crossLight(x,y){const l=walkLight(),s=l===2?clock*2.5%1<.5?1:2:l,k=x+'|'+s;fixed(crossPix[k]||(crossPix[k]={}),1,x,y,-8,-56,8,4,()=>crossArt(x,y,s));}
function crossArt(x,y,s){
  const b=P(x,y,0),t=P(x,y,1.35);line(b,t,'#2b2f38',3);
  ctx.fillStyle='#1a1d25';rr(t[0]-5,t[1]-9,10,18,3);ctx.fill();
  ctx.fillStyle=s?'#4a1a1a':'#ff4a3a';ctx.beginPath();ctx.arc(t[0],t[1]-4,3,0,6.3);ctx.fill();
  ctx.fillStyle=s===1?'#4dff6a':'#1a4a22';ctx.beginPath();ctx.arc(t[0],t[1]+4,3,0,6.3);ctx.fill();
}
function drawPondShimmer(){
  const o=P(-4,19);if(!seen(o[0]-300,o[1]-170,o[0]+260,o[1]+130))return;
  ctx.lineWidth=1.4;
  for(let k=0;k<14;k++){
    const q=P(-8+((k*3.37)%9.4),17.5+((k*.61)%3));
    ctx.strokeStyle='rgba(255,255,255,'+(.28+.28*Math.sin(clock*1.6+k*1.7)).toFixed(2)+')';
    ctx.beginPath();ctx.ellipse(q[0],q[1],8+3*Math.sin(clock*1.6+k),3,0,0,3.3);ctx.stroke();
  }
}
// ----- okolica brez konca -----
// jezero z naravnim bregom ob levi steni
function drawLake(){
  const E=[[1.7,16.9],[-2,16.6],[-5.5,16.8],[-8.6,17.1],[-10.4,18.2],[-10.2,19.8],[-8.3,20.9],[-4.6,21.1],[-1,20.9],[1.7,21.1]];
  const path=o=>{const c=[-4.5,19],q=E.map(e=>e[0]>1?[e[0],e[1]+(e[1]<19?-o:o)]:[e[0]+(e[0]-c[0])/7*o,e[1]+(e[1]-c[1])/2.2*o]).map(e=>P(e[0],e[1]));
    ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(let k=1;k<q.length-1;k++){const m=[(q[k][0]+q[k+1][0])/2,(q[k][1]+q[k+1][1])/2];ctx.quadraticCurveTo(q[k][0],q[k][1],m[0],m[1]);}const z=q[q.length-1];ctx.lineTo(z[0],z[1]);ctx.closePath();};
  path(.32);ctx.fillStyle=shade(WT.greens[1],.72);ctx.fill();path(.2);ctx.fillStyle=WT.snow?'#f4f8fc':'#cdbf9c';ctx.fill();
  path(0);const a=P(-4,16.8),b=P(-4,21.2),g=ctx.createLinearGradient(0,a[1],0,b[1]);g.addColorStop(0,shade(WT.pond[0],.82));g.addColorStop(.5,WT.pond[0]);g.addColorStop(1,WT.pond[1]);ctx.fillStyle=g;ctx.fill();
  ctx.save();path(0);ctx.clip();path(0);ctx.strokeStyle='rgba(10,30,50,.22)';ctx.lineWidth=9;ctx.stroke();ctx.restore();
  for(let k=0;k<16;k++){const x=-9.6+k*.72,s=k&1,y=s?21.12+(k%3)*.05:16.55-(k%3)*.05,p=P(x,y);if(k%4===3)continue;
    if(k%5===0){ctx.fillStyle='#8d9096';ctx.beginPath();ctx.ellipse(p[0],p[1]-2,6,4,.2,0,6.3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(p[0]-1.5,p[1]-3.5,3,1.6,.2,0,6.3);ctx.fill();}
    else for(let e=0;e<6;e++)line(p,[p[0]-6+e*2.4,p[1]-9-(e%3)*3],shade(WT.tree[e&1],.8),1.2);}
}
// brezšivna trava: vzorec sledi svetu in se ponavlja čez cel zaslon
const TW=768,TH=384;let grass=null,grassW=0,grassC=null,grassS=null,grassK='';
function drawGrass(){
  if(grassW!==S.world||!grass){
    const c=document.createElement('canvas');c.width=TW;c.height=TH;const old=ctx;ctx=c.getContext('2d');
    try{
      let q=4711;const R=()=>{q=(q*16807)%2147483647;return q/2147483647;},b=WT.greens[1];
      const wrap=(x,y,m,f)=>{for(let a=-1;a<2;a++)for(let e=-1;e<2;e++){const X=x+a*TW,Y=y+e*TH;if(X>-m&&X<TW+m&&Y>-m&&Y<TH+m)f(X,Y);}};
      ctx.fillStyle=shade(b,.94);ctx.fillRect(0,0,TW,TH);
      for(let k=0;k<70;k++){const x=R()*TW,y=R()*TH,s=40+R()*90,d=k&1;wrap(x,y,s,(X,Y)=>{ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);const g=ctx.createRadialGradient(0,0,2,0,0,s);g.addColorStop(0,d?'rgba(0,0,0,.05)':'rgba(255,255,220,.055)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-s,-s,s*2,s*2);ctx.restore();});}
      for(let k=0;k<5200;k++){const x=R()*TW,y=R()*TH,h=3+R()*4,dx=(R()-.5)*4;ctx.strokeStyle=k%9===0?WT.blade[k&1]:shade(b,k&1?.8:1.05);ctx.lineWidth=1.4;wrap(x,y,9,(X,Y)=>{ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+dx,Y-h);ctx.stroke();});}
      if(WT.flowers)for(let k=0;k<46;k++){const x=R()*TW,y=R()*TH;ctx.fillStyle=['#fff','#ffe14d','#ff8fc0'][k%3];wrap(x,y,4,(X,Y)=>{ctx.beginPath();ctx.arc(X,Y,2.2,0,6.3);ctx.fill();});}
    }finally{ctx=old;}
    grass=ctx.createPattern(c,'repeat');grassC=c;grassW=S.world;grassK='';
  }
  if(!grass)return;
  // ko povečava miruje, se ploščica pripravi v točni velikosti in se le prekopira (veliko hitreje)
  const tw=Math.round(TW/1.5*SC),th=Math.round(TH/1.5*SC),key=S.world+':'+tw;
  if(settled&&grassK!==key){
    const nx=Math.max(1,Math.ceil(700/tw)),ny=Math.max(1,Math.ceil(700/th));
    if(!grassS)grassS=document.createElement('canvas');grassS.width=tw*nx;grassS.height=th*ny;const g=grassS.getContext('2d',{alpha:false});
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)g.drawImage(grassC,i*tw,j*th,tw,th);
    grassK=key;
  }
  if(grassK===key){
    const w=grassS.width,h=grassS.height,x0=((OX%w)+w)%w-w,y0=((OY%h)+h)%h-h;
    ctx.save();ctx.setTransform(1,0,0,1,0,0);
    for(let x=x0;x<VW;x+=w)for(let y=y0;y<VH;y+=h)if(x+w>0&&y+h>0)ctx.drawImage(grassS,x,y);
    ctx.restore();return;
  }
  ctx.save();ctx.scale(1/1.5,1/1.5);ctx.fillStyle=grass;
  const k=1.5/SC;ctx.fillRect(-OX*k,-OY*k,VW*k,VH*k);ctx.restore();
}
// ----- plast ozadja -----
// Trava, gozd, cesta, tla casina, drugo parkirišče in steza so ena pripravljena slika z robom okoli zaslona.
// Znova se nariše šele, ko se kaj zgradi, ko se povečava umiri ali ko kamera pride čez rob.
const back={cv:null,g:null,cv2:null,g2:null,key:'',sc:0,ox:0,oy:0,m:0,rough:false};
function paintBack(){
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=WT.bg;ctx.fillRect(0,0,VW,VH);wtr();
  drawGrass();drawWild(WILD.back);drawStreet();ctx.drawImage(gcv,-GOX,-GOY,GW,GH);drawLot2();drawAirGround();drawBusGround();
}
function drawBack(){
  const b=back,key=gkey+'|'+S.park2+'|'+S.gar2+'|'+(S.air?1:0)+'|'+S.bus+'|'+VW+'x'+VH,same=b.cv&&b.key===key;
  if(same&&b.sc!==SC&&!settled){ // med povečevanjem se ista slika le raztegne
    const q=SC/b.sc,x=OX-(b.ox+b.m)*q,y=OY-(b.oy+b.m)*q;
    if(x<=0&&y<=0&&x+b.cv.width*q>=VW&&y+b.cv.height*q>=VH){ctx.setTransform(q,0,0,q,x,y);ctx.drawImage(b.cv,0,0);wtr();return;}
  }
  const dx=OX-b.ox,dy=OY-b.oy;
  if(!same||b.sc!==SC||b.rough&&settled||Math.abs(dx)>b.m||Math.abs(dy)>b.m){
    const m=Math.round(90*DPR),w=VW+2*m,h=VH+2*m,shift=same&&b.sc===SC&&!(b.rough&&settled)&&Math.abs(dx)<w*.7&&Math.abs(dy)<h*.7;
    const cv2=b.cv2||document.createElement('canvas'),g=b.g2||cv2.getContext('2d',{alpha:false}),o=[ctx,VW,VH,OX,OY,budget];
    if(cv2.width!==w||cv2.height!==h){cv2.width=w;cv2.height=h;}
    b.cv2=b.cv;b.g2=b.g;b.cv=cv2;b.g=g; // stara slika postane pomožna
    ctx=g;ctx.lineJoin='round';VW=w;VH=h;OX+=m;OY+=m;budget=999;ctx.save();
    try{
      if(shift){ // premik: staro se prekopira, na novo se nariše le odkriti rob
        ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(b.cv2,dx,dy);ctx.beginPath();
        if(dx)ctx.rect(dx>0?0:w+dx,0,Math.abs(dx),h);
        if(dy)ctx.rect(dx>0?dx:0,dy>0?0:h+dy,w-Math.abs(dx),Math.abs(dy));
        ctx.clip();
      }
      paintBack();
    }catch(e){b.key='';throw e;}finally{ctx.restore();[ctx,VW,VH,OX,OY,budget]=o;}
    b.key=key;b.sc=SC;b.ox=OX;b.oy=OY;b.m=m;b.rough=!settled;
  }
  ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(b.cv,OX-b.ox-b.m,OY-b.oy-b.m);wtr();
}
// ----- letalska steza za VIP goste -----
// Leži na travniku ob zahodni steni. Letalo pristane v smeri +y, VIP gost odnese denar v svoj salon, nato letalo odleti.
const AIRMAX=10,AIR={x:-5.6,y0:-8,y1:14.6,w:1.75,stop:8.6,touch:-3.5},LOUNGE={x0:-1.8,x1:.5,y0:9.2,y1:12.2,h:1.35};
const airCost=l=>lotCost(l,AIRMAX,2e6,.03),airMax=()=>AIRMAX; // vsa letala so dosegljiva v vsakem svetu
const JETS=[[1,'Golden Propeller'],[3,'Golden Jet'],[6,'Golden Long-Range Jet'],[9,'Royal Golden Airliner']],jetOf=l=>{let k=0;JETS.forEach((q,i)=>{if(l>=q[0])k=i;});return k;};
const airPay=l=>cashPack(.5+.08*(Math.max(1,l)-1));
// mere letal: dolžina, polmer trupa, razpon kril, višina podvozja, naklon kril nazaj, mesto motorjev
const JET=[{L:3.5,r:.33,span:4.3,g:.3,sweep:.05,eng:'prop',win:4},{L:4.3,r:.34,span:4,g:.28,sweep:.13,eng:'rear',win:5},{L:5.6,r:.41,span:5,g:.36,sweep:.16,eng:'rear',win:8},{L:7,r:.56,span:6.6,g:.5,sweep:.17,eng:'wing',win:13}];
const jetMesh=[];
// Letalo je sestavljeno iz delov s ploskvami v lokalnih merah: u naprej, v desno, z gor; o je smer navzven.
function buildJet(k){
  if(jetMesh[k])return jetMesh[k];
  const J=JET[k],L=J.L,R=J.r,zc=J.g+R,parts=[],U=t=>(t-.5)*L,part=()=>{const a=[];parts.push(a);return a;};
  const tube=(a,rings,seg,col)=>{for(let i=0;i<rings.length-1;i++)for(let s=0;s<seg;s++){
    const q=(r,h)=>{const e=h*Math.PI*2/seg;return [r[0],(r[3]||0)+Math.sin(e)*r[1],r[2]+Math.cos(e)*r[1]];},A=rings[i],B=rings[i+1],m=(s+.5)*Math.PI*2/seg,sl=(B[1]-A[1])/((A[0]-B[0])||1);
    a.push({p:[q(A,s),q(A,s+1),q(B,s+1),q(B,s)],o:[sl,Math.sin(m),Math.cos(m)],c:col(i,m)});}};
  // trup
  const F=[[1,.05,-.22],[.985,.24,-.18],[.96,.44,-.12],[.93,.62,-.07],[.895,.78,-.03],[.85,.92,0],[.79,1,0],[.6,1,0],[.4,1,0],[.3,.95,.03],[.2,.77,.14],[.1,.5,.32],[.03,.26,.48],[0,.1,.54]].map(f=>[U(f[0]),f[1]*R,zc+f[2]*R]);
  const body=part();
  tube(body,F,20,(i,m)=>{const a=Math.min(m,Math.PI*2-m);return i>=3&&i<=4&&a>.2&&a<1.25?'glass':a>1.62&&a<1.95&&i>1&&i<12?'red':a>=1.95?'dark':'gold';});
  // okna in vrata na obeh straneh
  [-1,1].forEach(s=>{const n=J.win,a=1.22,w=.045+R*.05,h=.05+R*.09;
    for(let e=0;e<n;e++){const u=U(.75)-(U(.75)-U(.33))*e/(n-1||1),c=[u,s*Math.sin(a)*R*1.012,zc+Math.cos(a)*R*1.012];body.push({p:[[c[0]-w,c[1]+s*.01,c[2]-h],[c[0]+w,c[1]+s*.01,c[2]-h],[c[0]+w,c[1]-s*.03,c[2]+h],[c[0]-w,c[1]-s*.03,c[2]+h]],o:[0,s,.35],c:'win',top:1});}
    const d=U(.82),z0=zc-R*.42,z1=zc+R*.62,y0=Math.sqrt(R*R-(z0-zc)*(z0-zc))*1.012,y1=Math.sqrt(R*R-(z1-zc)*(z1-zc))*1.012;
    body.push({p:[[d-.13,s*y0,z0],[d+.13,s*y0,z0],[d+.13,s*R*1.012,zc],[d+.13,s*y1,z1],[d-.13,s*y1,z1],[d-.13,s*R*1.012,zc]],o:[0,s,.2],c:'door',top:1,door:s});});
  // ravna ploskev z debelino: spredaj in zadaj ob trupu ter na koncu
  const slab=(a,q,t,c)=>{const up=q.map(e=>[e[0],e[1],e[2]+t/2]),dn=q.map(e=>[e[0],e[1],e[2]-t/2]);a.push({p:up,o:[0,0,1],c:c},{p:dn,o:[0,0,-1],c:'dark'});
    for(let e=0;e<4;e++){const f=(e+1)%4,mu=(q[e][0]+q[f][0])/2-(q[0][0]+q[2][0])/2,mv=(q[e][1]+q[f][1])/2-(q[0][1]+q[2][1])/2;a.push({p:[up[e],up[f],dn[f],dn[e]],o:[mu,mv,0],c:c});}};
  [-1,1].forEach(s=>{
    const w=part(),tp=J.span/2,rf=U(.6),rb=U(.38),tf=rf-J.sweep*L-.06*L,tb=tf-.075*L,zr=zc-R*.55,zt=zr+J.span*.045,V=e=>s*e;
    // notranji in zunanji del krila z zakrilci
    const mid=.45,mf=rf+(tf-rf)*mid,mb=rb+(tb-rb)*mid*1.05,zm=zr+(zt-zr)*mid,mv=R*.6+(tp-R*.6)*mid;
    slab(w,[[rf,V(R*.6),zr],[mf,V(mv),zm],[mb,V(mv),zm],[rb,V(R*.6),zr]],.07,'gold');slab(w,[[mf,V(mv),zm],[tf,V(tp),zt],[tb,V(tp),zt],[mb,V(mv),zm]],.05,'gold');
    w.push({p:[[rb+.1,V(R*.9),zr+.045],[mb+.09,V(mv),zm+.045],[mb+.03,V(mv),zm+.045],[rb+.03,V(R*.9),zr+.045]],o:[0,0,1],c:'line',top:1});
    if(k){const z2=zt+.1+J.span*.055;w.push({p:[[tf,V(tp),zt],[tb,V(tp),zt],[tb-.1,V(tp+.09),z2],[tb+.02,V(tp+.09),z2]],o:[0,s,.2],c:'red',two:1});}
    const e=part(),en=(uf,ub,v,z,r)=>{tube(e,[[uf,r*.86,z,v],[uf-.05,r,z,v],[uf-(uf-ub)*.5,r*1.02,z,v],[ub+.08,r*.8,z,v],[ub,r*.55,z,v]],12,(i,m)=>i===0?'lip':'gold');
      const ring=[];for(let h=0;h<12;h++){const x=h*Math.PI/6;ring.push([uf,v+Math.sin(x)*r*.8,z+Math.cos(x)*r*.8]);}e.push({p:ring,o:[1,0,0],c:'intake',top:1});
      e.push({p:ring.map(q=>[ub,v+(q[1]-v)*.6,z+(q[2]-z)*.6]),o:[-1,0,0],c:'intake',top:1});};
    if(J.eng==='rear'){en(U(.36),U(.17),V(R*1.42),zc+R*.42,R*.4);slab(e,[[U(.31),V(R*.7),zc+R*.4],[U(.31),V(R*1.1),zc+R*.42],[U(.21),V(R*1.1),zc+R*.42],[U(.21),V(R*.7),zc+R*.4]],.05,'gold');}
    else if(J.eng==='wing')en(U(.63),U(.46),V(tp*.38),zr-R*.3,R*.42);
    else{en(U(.7),U(.44),V(tp*.36),zr+.05,R*.44);e.prop=[U(.7)+.03,V(tp*.36),zr+.05,.42];}
    // vodoravni rep
    const h=part(),T=J.eng==='rear',hz=T?zc+R*2.55:zc+R*.5,ho=J.span*.2;
    slab(h,[[U(T?.06:.13),V(.02),hz],[U(T?-.005:.06),V(ho),hz+.03],[U(T?-.045:.015),V(ho),hz+.03],[U(T?-.05:.02),V(.02),hz]],.045,'gold');
  });
  const f=part(),z0=zc+R*.55,z1=zc+R*2.6;
  [-1,1].forEach(s=>{const v=s*.03;f.push({p:[[U(.25),v,z0],[U(.055),v,z1],[U(-.045),v,z1],[U(.03),v,z0-.05]],o:[0,s,.1],c:'gold'},{p:[[U(.115),s*.034,zc+R*1.95],[U(.055),s*.034,z1],[U(-.045),s*.034,z1],[U(-.022),s*.034,zc+R*1.95]],o:[0,s,.1],c:'red',top:1});});
  f.push({p:[[U(.25),-.03,z0],[U(.055),-.03,z1],[U(.055),.03,z1],[U(.25),.03,z0]],o:[1,0,.5],c:'gold'});
  parts.forEach(a=>{let n=0;a.m=[0,0,0];a.forEach(e=>e.p.forEach(q=>{n++;for(let i=0;i<3;i++)a.m[i]+=q[i];}));a.m=a.m.map(e=>e/n);});
  return jetMesh[k]={J:J,parts:parts,zc:zc,U:U};
}
const GOLDS=[[70,40,6],[128,82,14],[196,138,30],[236,184,62],[255,224,130],[255,250,222]];
function goldAt(i){const q=clamp(i,0,.999)*5,k=q|0,f=q-k,a=GOLDS[k],b=GOLDS[k+1];return 'rgb('+[0,1,2].map(e=>Math.round(a[e]+(b[e]-a[e])*f)).join()+')';}
// položaj j: x, y, z, a smer, p naklon; spin zavrti propeler
function drawJet(k,j,spin){
  const M=buildJet(k),ca=Math.cos(j.a),sa=Math.sin(j.a),cp=Math.cos(j.p||0),sp=Math.sin(j.p||0);
  const T=q=>{const u=q[0]*cp-q[2]*sp,z=q[0]*sp+q[2]*cp;return [j.x+u*ca-q[1]*sa,j.y+u*sa+q[1]*ca,j.z+z];},N=o=>{const u=o[0]*cp-o[2]*sp,z=o[0]*sp+o[2]*cp;return [u*ca-o[1]*sa,u*sa+o[1]*ca,z];};
  const J=M.J,U=M.U,R=J.r;
  // podvozje: vidno pri tleh
  if(j.z<4&&!j.noGear){const leg=(u,v)=>{const a=T([u,v,M.zc-R*.7]),b=T([u,v,.1]),p=P(a[0],a[1],a[2]),q=P(b[0],b[1],b[2]);line(p,q,'#8d95a1',2.6);[-.05,.05].forEach(e=>{const w=T([u,v+e,.1]),c=P(w[0],w[1],w[2]);ctx.fillStyle='#17191f';ctx.beginPath();ctx.ellipse(c[0],c[1],3.6+R*2,4.2+R*2,0,0,6.3);ctx.fill();ctx.fillStyle='#aab1bc';ctx.beginPath();ctx.arc(c[0],c[1],1.5,0,6.3);ctx.fill();});};
    leg(U(.86),0);[-1,1].forEach(s=>leg(U(.45),s*(R+.22)));}
  const face=f=>{
    let n=N(f.o),l=Math.hypot(n[0],n[1],n[2])||1;n=n.map(e=>e/l);
    if(n[0]+n[1]+n[2]<=.02){if(!f.two)return;n=n.map(e=>-e);}
    const li=Math.max(0,-.28*n[0]+.42*n[1]+.86*n[2]),i=.2+.62*li+Math.pow(li,14)*.5+(n[2]<-.2?-.08:0);
    const c=f.c==='gold'?goldAt(i):f.c==='dark'?goldAt(i*.55+.02):f.c==='red'?shade('#a3162c',Math.round((.6+li*.75)*20)/20):f.c==='glass'?shade('#24384c',Math.round((.55+li*1.1)*20)/20):f.c==='win'?'#1c2b3c':f.c==='lip'?shade('#eef1f5',Math.round((.6+li*.5)*20)/20):f.c==='intake'?'#1a1d25':f.c==='line'?'rgba(90,54,8,.55)':goldAt(i+.1);
    poly(f.p.map(q=>{const w=T(q);return P(w[0],w[1],w[2]);}),c,f.c==='door'?'#7a4d08':f.c==='win'?'#fff0b8':f.top?null:c,f.top?.8:.7);
  };
  M.parts.map(a=>{const m=T(a.m);return [m[0]+m[1]+m[2],a];}).sort((a,b)=>a[0]-b[0]).forEach(e=>{
    const a=e[1],L=a.filter(f=>!f.top).map(f=>{let d=0;f.p.forEach(q=>{const w=T(q);d+=w[0]+w[1]+w[2];});return [d/f.p.length,f];}).sort((x,y)=>x[0]-y[0]);
    L.forEach(f=>face(f[1]));a.forEach(f=>{if(f.top)face(f);});
    if(a.prop){const q=a.prop,ring=[];for(let h=0;h<16;h++){const x=h*Math.PI/8,w=T([q[0],q[1]+Math.sin(x)*q[3],q[2]+Math.cos(x)*q[3]]);ring.push(P(w[0],w[1],w[2]));}
      if(spin>.3)poly(ring,'rgba(255,240,190,.24)','rgba(255,255,255,.4)',1);
      for(let h=0;h<4;h++){const x=h*Math.PI/2+(j.prop||0),w=T([q[0],q[1]+Math.sin(x)*q[3],q[2]+Math.cos(x)*q[3]]),c=T([q[0],q[1],q[2]]);line(P(c[0],c[1],c[2]),P(w[0],w[1],w[2]),spin>.3?'rgba(30,30,36,.35)':'#23262e',3);}
      const c=T([q[0]+.06,q[1],q[2]]),p=P(c[0],c[1],c[2]);ctx.fillStyle='#ffe28a';ctx.beginPath();ctx.arc(p[0],p[1],3.4,0,6.3);ctx.fill();}
  });
  // utripajoče luči na koncih kril in repu
  if(j.lights){const on=(clock*1.4)%1<.16;[[U(.38)-J.sweep*J.L,-J.span/2,'#4dff6a'],[U(.38)-J.sweep*J.L,J.span/2,'#ff4a3a']].forEach(q=>{const w=T([q[0],q[1],M.zc-J.r*.3]),p=P(w[0],w[1],w[2]);ctx.fillStyle=q[2];ctx.beginPath();ctx.arc(p[0],p[1],on?3.4:1.8,0,6.3);ctx.fill();});}
}
const jetPix=new Map();
function jetSprite(j){
  const p=P(j.x,j.y,j.z),h=[125,150,190,245][j.k];if(!seen(p[0]-h,p[1]-h,p[0]+h,p[1]+h*.8))return;
  if(!CACHE){drawJet(j.k,j,1);return;}
  const live=j.st!=='stay'||j.t<=1,q=Math.round(j.a/(Math.PI/40)),n=Math.round((j.p||0)/.04),pr=j.k===0&&live?1+((clock*18|0)&1):0,s=lruGet(jetPix,j.k+'|'+q+'|'+n+'|'+pr+'|'+(j.z<4?1:0),6);
  if(stale(s,1)){bake(s,-h,-h,h,h*.8,()=>drawJet(j.k,{x:0,y:0,z:0,noGear:j.z>=4,a:q*Math.PI/40,p:n*.04,prop:pr*.8},pr));s.ver=1;}
  stamp(s,p[0],p[1]);
}
function jetShadow(k,j){
  const J=JET[k],L=J.L,ca=Math.cos(j.a),sa=Math.sin(j.a),o=j.z*.55,s=clamp(.32-j.z*.03,.05,.32),Q=(u,v)=>P(j.x+o+u*ca-v*sa,j.y+o*.7+u*sa+v*ca);ctx.fillStyle='rgba(8,10,26,'+s.toFixed(3)+')';
  const w=J.span/2,sw=J.sweep*L,a=[[.5,0],[.46,J.r*.7],[.3,J.r],[.1,J.r],[.1-sw/L-.06,w],[-.03-sw/L,w],[-.12,J.r],[-.4,J.r*.5],[-.46,w*.4],[-.52,w*.4],[-.5,0]];
  ctx.beginPath();a.concat(a.slice().reverse().map(e=>[e[0],-e[1]])).forEach((e,h)=>{const p=Q(e[0]*L,e[1]);h?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.fill();
}
const picURL=c=>{const d=c.toDataURL();try{const b=atob(d.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:'image/png'}));}catch(e){return d;}};
const jetPics={};
function jetPic(k){
  if(jetPics[k])return jetPics[k];
  const c=document.createElement('canvas'),old=ctx;c.width=520;c.height=360;ctx=c.getContext('2d');
  try{const s=5.4/Math.max(4.6,JET[k].L)*1.75;ctx.setTransform(s,0,0,s,262,214);const j={x:0,y:0,z:0,a:Math.PI/2,p:0};jetShadow(k,j);drawJet(k,j,0);}finally{ctx=old;}
  return jetPics[k]=picURL(c);
}
// tla: steza, ploščad, rdeča preproga; prazna parcela, dokler ni zgrajena
const airPixG={};
function drawAirGround(){
  const A=AIR,a=P(A.x-A.w-1.3,A.y1+.5),b=P(1.2,A.y0),t=P(A.x-A.w,A.y0-.5),d=P(1,A.y1+.5);
  cached(airPixG,S.world+'|'+(S.air?1:0),a[0]-6,t[1]-10,b[0]+20,d[1]+10,airGroundArt);
}
function airLights(){
  const A=AIR,a=P(A.x-A.w-1.3,A.y1+.5),b=P(1.2,A.y0),t=P(A.x-A.w,A.y0-.5),d=P(1,A.y1+.5);
  if(!air||!S.air||!seen(a[0],t[1]-10,b[0]+20,d[1]+10))return;
  const f=(clock*1.5)%6|0;ctx.fillStyle='#fff8c8';ctx.beginPath();
  for(let y=A.y0+.4+f*1.5;y<A.y1;y+=9)[A.x-A.w-.2,A.x+A.w+.2].forEach(x=>{const p=P(x,y,.06);ctx.moveTo(p[0]+3,p[1]);ctx.arc(p[0],p[1],3,0,6.3);});ctx.fill();
}
function airGroundArt(){
  const A=AIR;
  const Rc=(x0,y0,x1,y1,c)=>poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],c);
  if(!S.air){
    Rc(A.x-A.w,-2,A.x+A.w,A.y1-.4,'rgba(120,85,45,.38)');ctx.strokeStyle='#ffc400';ctx.lineWidth=3;ctx.setLineDash([12,9]);ctx.beginPath();
    [[A.x-A.w+.2,-1.8],[A.x+A.w-.2,-1.8],[A.x+A.w-.2,A.y1-.6],[A.x-A.w+.2,A.y1-.6]].forEach((c,k)=>{const p=P(c[0],c[1]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.stroke();ctx.setLineDash([]);return;
  }
  const x0=A.x-A.w,x1=A.x+A.w,W='rgba(255,255,255,.86)';
  Rc(x0-1.25,5.6,.75,A.y1+.25,'#a4a7ae');Rc(x0-1.1,5.75,.6,A.y1+.1,'#7d818b');               // ploščad
  for(let x=-8;x<.6;x+=1.4)line(P(x,5.75),P(x,A.y1+.1),'rgba(40,44,54,.22)',1);for(let y=7;y<A.y1;y+=1.4)line(P(x0-1.1,y),P(.6,y),'rgba(40,44,54,.22)',1);
  Rc(x0-.12,A.y0,x1+.12,A.y1+.1,'#b4b7bd');Rc(x0,A.y0,x1,A.y1,'#3d4049');                       // steza
  Rc(x0+.14,A.y0+.1,x0+.21,A.y1-.1,W);Rc(x1-.21,A.y0+.1,x1-.14,A.y1-.1,W);
  for(let k=0;k<8;k++){const x=x0+.42+k*.35;Rc(x,A.y0+.3,x+.17,A.y0+1.7,W);}
  for(let y=A.y0+3.4;y<A.y1-1.4;y+=1.7)Rc(A.x-.05,y,A.x+.05,y+.95,W);
  [-1,1].forEach(s=>Rc(A.x+s*.75-.16,A.touch-1.4,A.x+s*.75+.16,A.touch+.2,W));
  for(let k=0;k<5;k++){const y=A.touch+k*.8;Rc(A.x-.62,y,A.x-.5,y+2.1,'rgba(12,13,18,.16)');Rc(A.x+.5,y,A.x+.62,y+2.1,'rgba(12,13,18,.16)');} // sledi gum
  // zlata obroba in preproga do salona
  const C='#a91b2e',G='#e8bf55';Rc(-3.62,9.3,-2.78,13.62,G);Rc(-3.62,12.78,-.33,13.62,G);Rc(-1.07,12.2,-.33,13.62,G);
  Rc(-3.55,9.37,-2.85,13.55,C);Rc(-3.55,12.85,-.4,13.55,C);Rc(-1,12.2,-.4,13.55,C);
  for(let y=A.y0+.4;y<A.y1;y+=1.5)[x0-.2,x1+.2].forEach(x=>{const p=P(x,y,.06);ctx.fillStyle='#ffd36a';ctx.beginPath();ctx.arc(p[0],p[1],2,0,6.3);ctx.fill();});
}
// VIP salon: marmor, zlate obrobe, steklo in krona
function drawLounge(){
  const q=LOUNGE,G='#e8bf55',y=q.y1,x=q.x1,cx=(q.x0+q.x1)/2;
  box(q.x0-.12,q.y0-.12,q.x1-q.x0+.24,y-q.y0+.24,0,.08,'#cfc5b4');box(q.x0,q.y0,q.x1-q.x0,y-q.y0,.08,q.h,'#f3ece0');
  const Fy=(a,b,z0,z1,c)=>poly([P(a,y,z0),P(b,y,z0),P(b,y,z1),P(a,y,z1)],c),Fx=(a,b,z0,z1,c)=>poly([P(x,a,z0),P(x,b,z0),P(x,b,z1),P(x,a,z1)],c);
  Fy(q.x0+.1,-1.12,.2,.86,'#22364c');Fy(-.28,q.x1-.1,.2,.86,'#22364c');[[q.x0+.1,-1.12],[-.28,q.x1-.1]].forEach(e=>{const w=(e[1]-e[0]);poly([P(e[0]+w*.15,y,.2),P(e[0]+w*.4,y,.2),P(e[0]+w*.75,y,.86),P(e[0]+w*.5,y,.86)],'rgba(190,225,255,.22)');});
  Fy(-1.06,-.34,.08,.98,G);Fy(-1,-.4,.08,.92,'#2a1210');Fy(-1,-.72,.08,.92,'rgba(255,210,120,.28)');line(P(-.7,y,.08),P(-.7,y,.92),G,1.4);
  for(let k=0;k<3;k++){const a=q.y0+.25+k*.93;Fx(a,a+.7,.24,.86,G);Fx(a+.05,a+.65,.28,.82,'#1b2a3c');}
  Fy(q.x0,q.x1,1.27,q.h,G);Fx(q.y0,y,1.27,q.h,'#b98a2a');Fy(q.x0,q.x1,.08,.15,G);Fx(q.y0,y,.08,.15,'#b98a2a');
  box(q.x0-.1,q.y0-.1,q.x1-q.x0+.2,y-q.y0+.2,q.h,q.h+.12,'#f0c763');box(q.x0+.12,q.y0+.12,q.x1-q.x0-.24,y-q.y0-.24,q.h+.12,q.h+.17,'#d9cdb8');
  // nadstrešek nad vrati
  poly([P(-1.14,y,1.02),P(-.26,y,1.02),P(-.26,y+.42,.95),P(-1.14,y+.42,.95)],'#a91b2e');poly([P(-1.14,y+.42,.95),P(-.26,y+.42,.95),P(-.26,y+.42,.89),P(-1.14,y+.42,.89)],G);
  onWall(cx,y,1.5,()=>{ctx.fillStyle='#7a0e26';rr(-30,-13,60,22,4);ctx.fill();ctx.strokeStyle='#ffd86a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe28a';ctx.font='900 17px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('VIP',0,-1.4);});
}
function windsock(x,y){
  const a=P(x,y,0),b=P(x,y,1.5);line(a,b,'#c9ced6',2.6);for(let k=0;k<4;k++){const w=Math.sin(clock*3+k*.7)*1.6;ctx.fillStyle=k&1?'#fff':'#e8541f';ctx.beginPath();ctx.moveTo(b[0]+k*8,b[1]-5+k*.7+w*k*.3);ctx.lineTo(b[0]+k*8+8,b[1]-4.3+k*.7+w*(k+1)*.3);ctx.lineTo(b[0]+k*8+8,b[1]+3.6+w*(k+1)*.3);ctx.lineTo(b[0]+k*8,b[1]+5+w*k*.3);ctx.closePath();ctx.fill();}
}
// ----- pristanek, obisk in vzlet -----
let air=null,airCam=false;
function airStart(){
  const k=jetOf(S.air);air={k:k,st:'in',t:0,x:AIR.x,y:-46,z:12,a:Math.PI/2,p:0,v:6.6,door:0,prop:0,lights:true,vip:null,tip:false};
  airBanner(true);sfx('up');
}
function airBanner(on){if(leg)return;const e=$('legb');e.classList.toggle('on',on);if(on){e.querySelector('b').textContent='👑 VIP jet is landing!';e.querySelector('span').textContent='Tap here to watch.';}}
const jetDoor=j=>[j.x+JET[j.k].r+.42,j.y+(.82-.5)*JET[j.k].L];
function updateAir(dt){
  if(!air){if(S.air&&S.open&&S.vipT<=0&&!busy()&&!leg&&!$('splash')&&!vipGuest())airStart();return;}
  const j=air;j.t+=dt;j.prop+=dt*(j.st==='stay'&&j.t>1?0:26);
  if(j.st==='in'){
    const d=AIR.stop-j.y;j.v=j.y<AIR.touch?6.6:Math.min(6.6,Math.sqrt(2*1.8*Math.max(0,d))+.12);j.y+=j.v*dt;
    const h=AIR.touch-j.y;j.z=h>0?(h>5?h*.3-.6:h*h*.018*2):0;j.p=h>5?-.02:h>0?.09*(1-h/5)+.0:Math.max(0,.09-(-h)*.03);
    if(j.y>=AIR.stop-.02){j.y=AIR.stop;j.v=j.p=0;j.st='stay';j.t=0;airBanner(false);}
  }else if(j.st==='stay'){
    j.door=clamp(j.leave?1-j.t/.9:j.t/.9,0,1);const v=j.vip;
    if(!v&&!j.leave&&j.t>1.2){const d=jetDoor(j);j.vip={x:d[0]-.3,y:d[1],col:'#f2c14a',pants:'#fffaf0',skin:'#e8b48a',hair:'#3a2a1c',hat:'#1d1f27',spd:1.55,ph:0,path:[[-3.2,d[1]],[-3.2,13.2],[-.7,13.2],[-.7,LOUNGE.y1+.12]],bag:true,to:true};}
    if(v&&!v.gone){const w=v.path[0],dx=w[0]-v.x,dy=w[1]-v.y,q=Math.hypot(dx,dy),s=v.spd*dt;if(q<=s){v.x=w[0];v.y=w[1];v.path.shift();
        if(!v.path.length){if(v.to){v.gone=true;v.w=4.5;airPaid(v);}else{j.vip=null;j.leave=true;j.t=0;}}}else{v.x+=dx/q*s;v.y+=dy/q*s;}}
    else if(v&&v.gone&&(v.w-=dt)<=0){const d=jetDoor(j);v.gone=v.bag=v.to=false;v.path=[[-.7,13.2],[-3.2,13.2],[-3.2,d[1]],[d[0]-.3,d[1]]];}
    if(j.leave&&j.t>1.3){j.st='turn';j.t=0;}
  }else if(j.st==='turn'){
    const q=Math.min(1,j.t/4),e=q*q*(3-2*q);j.a=Math.PI/2+Math.PI*e;j.x=AIR.x-Math.sin(e*Math.PI)*.35;if(q>=1){j.st='out';j.t=0;j.v=0;j.x=AIR.x;}
  }else{
    j.v=Math.min(9.5,j.v+3.1*dt);j.y-=j.v*dt;const h=-4-j.y;j.p=clamp((h+1.4)*.07,0,.24);j.z=h>0?h*h*.022/(1+h*.06):0;
    if(j.y<-48)air=null;
  }
}
function airPaid(v){
  const m=airPay(S.air);S.money+=m;S.vipT=200+Math.random()*100;spawnCoins(-.7,LOUNGE.y1+.6,14);fxBurst(-.7,LOUNGE.y1+.6,40);sfx('coin');toast('👑 Your VIP brought 💵 '+fmt(m));save();
}
// dotik na VIP gosta doda napitnino, dotik letala, steze ali salona odpre okno
function airTap(px,py){
  const at=(x,y,z,r)=>{const p=P(x,y,z);return Math.hypot(cam.x+p[0]*cam.z-px,cam.y+p[1]*cam.z-py)<r;};
  if(air&&air.vip&&!air.vip.gone&&!air.tip&&at(air.vip.x,air.vip.y,.4,Math.max(36,28*cam.z))){air.tip=true;const m=Math.max(100,Math.floor(airPay(S.air)*.25));S.money+=m;spawnCoins(air.vip.x,air.vip.y,8);sfx('coin');toast('👑 VIP tip: 💵 +'+fmt(m));save();return true;}
  if(!S.open)return false;
  const w=screenToWorld(px,py,0),u=screenToWorld(px,py,.8);
  if((w[0]>AIR.x-AIR.w-.4&&w[0]<AIR.x+AIR.w+.3&&w[1]>-3&&w[1]<AIR.y1)||(S.air&&u[0]>LOUNGE.x0-.3&&u[0]<LOUNGE.x1+.3&&u[1]>LOUNGE.y0-.3&&u[1]<LOUNGE.y1+.6)){openPanel({t:'air'});return true;}
  return false;
}
function buyAir(){if(S.air>=airMax())return false;const c=airCost(S.air);if(S.money<c)return false;const a=S.air?jetOf(S.air):-1;S.money-=c;S.air++;sfx('build');addXp(4);fxBurst(AIR.x,8,50);if(S.air===1)S.vipT=Math.min(S.vipT,12);const n=jetOf(S.air);toast(S.air===1?'✈️ The airstrip is open! Your first VIP jet is on its way.':n!==a?'✨ New jet: '+JETS[n][1]+'!':'✈️ Airstrip upgraded!');save();return true;}
// stopnice in gost so risani posebej, da stojijo pred letalom
function drawAirVip(){
  const v=air.vip;if(!v||v.gone)return;vipGlow(v);drawFolk(v,v.x,v.y,true,0,heading(v,null));
  if(v.bag){const p=P(v.x,v.y,.2),x=p[0]+7,y=p[1]-1;ctx.fillStyle='#3b2412';rr(x-5,y-4,11,8,1.5);ctx.fill();ctx.strokeStyle='#e8bf55';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='#5ad06a';ctx.fillRect(x-3,y-6,7,2.4);}
}
function drawStairs(){
  const j=air,d=jetDoor(j),M=buildJet(j.k),h=(M.zc-M.J.r*.42)*j.door;if(j.door<=0)return;const x=d[0]-.42,n=5;
  for(let k=0;k<n;k++){const a=k/n,z=h*(1-a);box(x+a*.75*j.door,d[1]-.16,.75/n*j.door+.01,.32,Math.max(0,z-.07),z+.01,'#e8bf55');}
}
function followAir(dt){
  if(!airCam)return false;if(!air||air.st==='out'&&air.y<-14){airCam=false;softT=.7;return false;}
  const c=screenToWorld(W/2,legY(),0),k=1-Math.exp(-dt*3.2),tx=air.x+1.6,ty=clamp(air.y,-3,9.5),x=c[0]+(tx-c[0])*k,y=c[1]+(ty-c[1])*k,p=P(x,y,0);zoomTo(clamp(W/430,.8,1.3),k);const q=P(x,y,0);cam.x=W/2-q[0]*cam.z;cam.y=legY()-q[1]*cam.z;return true;
}
// gozd in skale okoli casina; blizu je redko, da casina nič ne moti, proti robu gosteje
// ----- avtobusi casina: postaja s streho, dve postajališči in vsakič drug avtobus -----
const BUSES=[ // ime, dolžina, širina, višina, sedeži
  {n:'Shuttle Van',l:1.5,w:.62,h:.74,s:4},{n:'Minibus',l:1.8,w:.66,h:.86,s:6},{n:'City Shuttle',l:2.1,w:.7,h:.94,s:8},{n:'City Bus',l:2.45,w:.74,h:1,s:11},
  {n:'Express Bus',l:2.75,w:.76,h:1.06,s:14},{n:'Tourist Coach',l:3.05,w:.78,h:1.2,s:18},{n:'Grand Coach',l:3.35,w:.8,h:1.3,s:23},{n:'Double Decker',l:3.5,w:.82,h:1.78,s:30,dd:1}];
const BUSMAX=BUSES.length,busCost=l=>lotCost(l,BUSMAX,3e6,.03),busBonus=()=>2*S.bus;
const DEP={x0:35.4,x1:41,y0:8.4,y1:20,rz:2.15,cx:38.2,ox:34.4,ix:42},depY=i=>19.15-i*1.42,inDep=(x,y)=>x>32.8&&x<43.2&&y>8&&y<21.8;
const BSTOP=[null,{x:-6.9,y:28.42,lane:LANE_E},{x:30,y:22.58,lane:LANE_W}]; // 1: nasproti casina, 2: na strani casina
const bus={run:null,t:6,last:-1};
const busTrip=['','across the street','next to the casino','across the street',''];
// gostje, ki pridejo z avtobusom; dokler je avtobus v mestu, prosta mesta v casinu čakajo nanje
const busLoad=()=>bus.run?bus.run.load:0;
function busTake(){const r=bus.run;if(!r||r.c||r.leg<1||r.leg>3||r.load>=BUSES[r.i].s)return false;r.load++;return true;}
const waitAt=k=>guests.filter(g=>g.bus===k&&(g.state==='busw'||g.state==='leave')).length;
function busFoot(g){ // pot od postajališča do vhoda
  const k=Math.floor(g.ph*1.3)%8,z=9.35+(g.ph/6)*1.3;
  return g.bus===1?[[-8.5+k*.46,29.5],[-3.7,29.5],[-3,28.35],[z,28.35],[z,22.74]]:[[28.2+k*.46,21.5],[26.9,21.5],[26.3,22.5]];
}
function busPath(r){ // začetek vožnje za del poti; false, če na cesti še ni prostora
  const y=depY(r.i),B=BUSES[r.i],W=r.leg===2||r.leg===4,ln=r.leg===0?0:W?LANE_W:LANE_E;let way;
  if(!r.leg)way=[[DEP.cx,y],[DEP.ox,y,1.3],[DEP.ox,LANE_W,1.7],[ROAD_W,LANE_W]];
  else{
    let x=W?Math.max(r.leg===4?46.5:38.5,fromEast(ln)+B.l/2):Math.min(-15.5,fromWest(ln)-B.l/2); // vedno dovolj pred zavojem
    if(cars.some(o=>moving(o)&&onLane(o,ln)&&(W?o.x>x-5:o.x<x+5)))return false;
    way=r.leg===4?[[x,LANE_W],[DEP.ix,LANE_W,1.7],[DEP.ix,y,1.3],[DEP.cx,y]]:W?[[x,LANE_W],[34.9,LANE_W],[32.7,BSTOP[2].y],[BSTOP[2].x,BSTOP[2].y]]:[[x,LANE_E],[-11.8,LANE_E],[-9.6,BSTOP[1].y],[BSTOP[1].x,BSTOP[1].y]];
  }
  const c=newCar('#a5142f',0,-2);c.bus=r;c.state='ambient';c.fromW=!W&&r.leg>0;setPath(c,way,r.leg?.25:5,false);c.v=r.leg?4:0;r.c=c;r.out=false;cars.push(c);return true;
}
// avtobus počaka na vrzel, preden zapelje na cesto
function busGate(c){
  const L=carLen(c)/2;
  if(c.bus.leg===0&&Math.abs(c.x-DEP.ox)<.5&&c.y+L<23.2){const d=22.7-c.y-L;if(d<3&&(c.gw||0)<20&&cars.some(o=>o!==c&&moving(o)&&onLane(o,LANE_W)&&o.x>30.6&&o.x<45)){if(c.v<.1)c.gw=(c.gw||0)+.03;return Math.max(0,d);}}
  return 99;
}
function busDoor(r){const c=r.c;return r.leg===2?[c.x-BUSES[r.i].l*.34,21.95]:[c.x+BUSES[r.i].l*.34,29.05];}
function updateBus(dt){
  const r=bus.run;
  if(!r){
    if(!S.bus||!S.open)return;bus.t-=dt;
    if(bus.t<=0&&!evRoad()&&!$('splash')){bus.last=(bus.last+1)%S.bus;bus.run={i:bus.last,leg:0,load:0,c:null,t:0,w:0,out:false};busPath(bus.run);}
    return;
  }
  if(!r.c){r.w-=dt;if((r.w<=0&&(r.leg===4||r.load>=BUSES[r.i].s)||r.w<-9)&&!evRoad())busPath(r);return;}
  if(cars.indexOf(r.c)<0){ // zapeljal iz pogleda ali je spet na svojem mestu
    r.c=null;if(r.leg===4){bus.run=null;bus.t=9+Math.random()*6;return;}
    r.leg++;r.w=r.leg===4?2:4;return;
  }
  const c=r.c;if(c.state!=='stop')return;
  const k=r.leg===2?2:1,d=busDoor(r);r.t+=dt;
  if(r.load>0&&r.t>.6){r.e=(r.e||0)-dt;if(r.e<=0){r.e=.3;r.load--;S.piles[GATE]+=gateFee();
    const g=newGuest(0,0);g.bus=k;guests.push(g);guestFromCar(g);g.x=d[0];g.y=d[1];const f=busFoot(g);g.path.unshift([d[0],f[0][1]]);}}
  else if(r.t>1.2){let n=guests.filter(g=>g.brd).length;guests.forEach(g=>{if(g.state==='busw'&&g.bus===k&&n<BUSES[r.i].s){n++;g.brd=true;g.state='leave';g.path=[[d[0],g.y],d];}});}
  if(r.load<=0&&r.t>4.5&&(!guests.some(g=>g.brd)||r.t>24)){
    const W=k===2,x=c.x,busy=cars.some(o=>o!==c&&moving(o)&&onLane(o,BSTOP[k].lane)&&(W?o.x<x+9&&o.x>x-6.5:o.x>x-9&&o.x<x+6.5));
    if(!busy||r.t>45){c.state='ambient';c.v=0;r.out=true;r.t=0;const s=BSTOP[k];setPath(c,W?[[c.x,s.y],[c.x-1.9,s.y],[c.x-4,LANE_W],[ROAD_W,LANE_W]]:[[c.x,s.y],[c.x+1.9,s.y],[c.x+4.1,LANE_E],[ROAD_E,LANE_E]],5,false);guests.forEach(g=>{if(g.brd)g.dead=true;});}
  }
}
function busStopped(c){if(!c.bus||c.bus.leg<1||c.bus.leg>3||c.bus.out)return false;c.state='stop';c.bus.t=0;c.bus.e=0;return true;}
function buyBus(){
  if(S.bus>=BUSMAX)return false;const c=busCost(S.bus);if(S.money<c)return false;
  S.money-=c;S.bus++;sfx('build');addXp(4);fxBurst(DEP.cx,depY(S.bus-1),50);bus.last=S.bus-2;bus.t=Math.min(bus.t,3); // novi avtobus gre prvi na pot
  toast(S.bus===1?'🚌 The bus station is open! The first bus is on its way.':'✨ New bus: '+BUSES[S.bus-1].n+'!');save();return true;
}
// logotip z ikone aplikacije: karti in igralni žeton; s je polovica višine
function appLogo(x,y,s){
  const k=s/112;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineJoin='round';
  const pip=(h,x,y,q,c)=>{ctx.fillStyle=c;ctx.beginPath();if(h){ctx.moveTo(x,y+q);ctx.bezierCurveTo(x-q*2,y-q*.3,x-q*.8,y-q*1.5,x,y-q*.45);ctx.bezierCurveTo(x+q*.8,y-q*1.5,x+q*2,y-q*.3,x,y+q);}else{ctx.moveTo(x,y-q);ctx.bezierCurveTo(x-q*2,y+q*.4,x-q*.8,y+q*1.3,x,y+q*.5);ctx.bezierCurveTo(x+q*.8,y+q*1.3,x+q*2,y+q*.4,x,y-q);ctx.moveTo(x,y+q*.2);ctx.lineTo(x-q*.45,y+q*1.15);ctx.lineTo(x+q*.45,y+q*1.15);}ctx.fill();};
  [['A',0,'#1c1c24',-15,-46],['7',1,'#d8203a',15,46]].forEach(q=>{ctx.save();ctx.translate(q[4],-28);ctx.rotate(q[3]*Math.PI/180);ctx.fillStyle='rgba(20,0,8,.35)';rr(-54,-73,112,158,14);ctx.fill();ctx.fillStyle='#fffdf6';rr(-56,-79,112,158,14);ctx.fill();ctx.strokeStyle='#d9b45a';ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle=q[2];ctx.font='900 54px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(q[0],-26,-44);pip(q[1],22,-46,20,q[2]);ctx.restore();});
  const C=(r,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.arc(0,44,r,0,6.3);ctx.fill();};C(80,'rgba(20,0,8,.35)');C(78,'#ffd25e');C(74,'#d8203a');
  ctx.fillStyle='#fff';for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;ctx.beginPath();ctx.moveTo(0,44);ctx.arc(0,44,74,t-.21,t+.21);ctx.closePath();ctx.fill();}
  C(53,'#ffd25e');C(49,'#fff6dc');ctx.fillStyle='#d8203a';ctx.beginPath();for(let a=0;a<10;a++){const t=-Math.PI/2+a*Math.PI/5,q=74*(a&1?.25:.56);ctx.lineTo(Math.cos(t)*q,44+Math.sin(t)*q);}ctx.closePath();ctx.fill();ctx.restore();
}
// ploskev vozila kot raven list papirja: x teče v desno po zaslonu, 32 enot na polje
function busFace(A,B,n,fn){const fl=A[0]>B[0];if(fl){const t=A;A=B;B=t;}if(B[0]-A[0]<1.5)return;ctx.save();ctx.translate(A[0],A[1]);ctx.transform((B[0]-A[0])/n,(B[1]-A[1])/n,0,1,0,0);fn(fl);ctx.restore();}
const busPt=(B,a)=>{const ca=Math.cos(a),sa=Math.sin(a);return (u,v,z)=>P(u*ca-v*sa,u*sa+v*ca,z);};
function busWheels(B,a,roll){
  const pt=busPt(B,a),L=B.l/2,w=B.w/2,n=B.l*32,R=(.15+B.l*.016)*32;
  [1,-1].forEach(s=>{if(s*(Math.cos(a)-Math.sin(a))<=.02)return;
    busFace(pt(-L,s*w,0),pt(L,s*w,0),n,fl=>{(B.l>2.9?[.18,.3,.8]:[.2,.8]).forEach(t=>{const x=(fl?1-t:t)*n;
      ctx.fillStyle='#0b0c10';ctx.beginPath();ctx.arc(x,-R*.95,R*1.16,0,6.3);ctx.fill();ctx.fillStyle='#1b1d24';ctx.beginPath();ctx.arc(x,-R,R,0,6.3);ctx.fill();ctx.fillStyle='#e9c86a';ctx.beginPath();ctx.arc(x,-R,R*.62,0,6.3);ctx.fill();
      ctx.strokeStyle='#5b4312';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<5;k++){const q=(fl?-1:1)*-roll+k*Math.PI*.4;ctx.moveTo(x,-R);ctx.lineTo(x+Math.cos(q)*R*.58,-R+Math.sin(q)*R*.58);}ctx.stroke();});});});
}
function busArt(k,a){
  const B=BUSES[k],L=B.l/2,w=B.w/2,H=B.h,pt=busPt(B,a),ca=Math.cos(a),sa=Math.sin(a),red='#a8152f',gold='#f0c763',hp=H*32,z0=.1;
  const lt=(u,v)=>.8+.16*((u*sa+v*ca)-(u*ca-v*sa)),vis=(u,v)=>(u*ca-v*sa)+(u*sa+v*ca)>.02;
  poly([pt(-L-.06,-w-.06,0),pt(L+.06,-w-.06,0),pt(L+.06,w+.1,0),pt(-L-.06,w+.1,0)],'rgba(6,8,16,.38)');
  const glass=(x,y,ww,h,r)=>{const g=ctx.createLinearGradient(x,y,x+ww*.3,y+h);g.addColorStop(0,'#9fc4dc');g.addColorStop(.45,'#3f5b73');g.addColorStop(1,'#1b2735');ctx.fillStyle=g;rr(x,y,ww,h,r||1.5);ctx.fill();};
  [1,-1].forEach(s=>{if(!vis(0,s))return;const n=B.l*32,f=lt(0,s);
    busFace(pt(-L,s*w,0),pt(L,s*w,0),n,fl=>{const X=(t,ww)=>fl?n-t-ww:t; // t: razdalja od zadka
      const g=ctx.createLinearGradient(0,-hp,0,-3);g.addColorStop(0,shade(red,f*1.18));g.addColorStop(.6,shade(red,f));g.addColorStop(1,shade(red,f*.62));ctx.fillStyle=g;ctx.fillRect(0,-hp,n,hp-z0*32);
      ctx.fillStyle=shade('#4a0a18',f);ctx.fillRect(0,-z0*32-2.6,n,2.6);ctx.fillStyle=shade(gold,f*1.05);ctx.fillRect(0,-z0*32-4.2,n,1.5);ctx.fillRect(0,-hp+1.2,n,1.5);
      // zadnji del je polepljen z logotipom casina, spredaj so okna
      const pw=Math.max(27,n*.47),wh=(B.dd?hp*.29:hp*.4),wy=-hp+4.6,x0=X(pw+1,n-pw-3),ww=n-pw-3,doors=s>0;
      const band=y=>{const c=Math.max(1,Math.round(ww/12));for(let q=0;q<c;q++)glass(x0+q*ww/c+.5,y,ww/c-1,wh);};
      ctx.fillStyle='#14161d';rr(x0-.6,wy-.8,ww+1.2,wh+1.6,2);ctx.fill();band(wy);
      if(B.dd){ctx.fillStyle='#14161d';rr(x0-.6,wy+wh+4.4,ww+1.2,wh+1.6,2);ctx.fill();band(wy+wh+5.2);}
      if(doors){const dw=Math.min(9,ww*.42),x=X(n-dw-2.5,dw),y=B.dd?wy+wh+4.6:wy-.6,h=-z0*32-y-.6;ctx.fillStyle='#14161d';rr(x-.7,y-.7,dw+1.4,h+.7,1.4);ctx.fill();glass(x,y,dw/2-.4,h-1.6,1);glass(x+dw/2+.4,y,dw/2-.4,h-1.6,1);}
      const px=X(1,pw),ph=hp-z0*32-7.4,py=-hp+3.6;ctx.save();ctx.beginPath();ctx.rect(px,py,pw,ph);ctx.clip();
      const q=ctx.createRadialGradient(px+pw/2,py+ph/2,2,px+pw/2,py+ph/2,pw*.7);q.addColorStop(0,shade('#c4203f',f*1.05));q.addColorStop(1,shade('#5c0a1e',f));ctx.fillStyle=q;ctx.fillRect(px,py,pw,ph);
      ctx.restore();ctx.strokeStyle=shade(gold,f);ctx.lineWidth=.8;ctx.strokeRect(px+.4,py+.4,pw-.8,ph-.8);
      const up=ph-(.3+B.l*.03)*32*.62,ls=Math.min(up*.47,pw*.2),tx=px+ls*2+3,tw=pw-ls*2-5,cy=py+up*.52;appLogo(px+ls+1.6,cy,ls);
      ctx.textAlign='left';ctx.textBaseline='middle';const fs=Math.min(up*.27,tw/5.4),T=(t,y,z,c,b)=>{ctx.font=(b||900)+' '+z+'px system-ui,sans-serif';ctx.fillStyle=c;ctx.fillText(t,tx,y,tw);};
      T('Lucky Casino',cy-fs*.98,fs,'#ffe28a');T('Tycoon',cy+fs*.1,fs,'#fff');T('TRANSPORT',cy+fs*1.05,fs*.62,'#ffd6a0',700);
    });});
  [1,-1].forEach(s=>{if(!vis(s,0))return;const n=B.w*32,f=lt(s,0);
    busFace(pt(s*L,-w,0),pt(s*L,w,0),n,()=>{
      ctx.fillStyle=shade(red,f);ctx.fillRect(0,-hp,n,hp-z0*32);ctx.fillStyle=shade('#4a0a18',f);ctx.fillRect(0,-z0*32-3.4,n,3.4);ctx.fillStyle=shade(gold,f);ctx.fillRect(0,-z0*32-4.8,n,1.3);
      if(s>0){const sh=Math.min(6,hp*.16);ctx.fillStyle='#0d0f15';rr(2,-hp+1.4,n-4,sh,1.2);ctx.fill();ctx.fillStyle='#ffb52e';ctx.font='900 '+(sh*.82)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('CASINO',n/2,-hp+1.6+sh/2,n-6);
        const y=-hp+2.4+sh;if(B.dd){glass(1.6,y,n-3.2,hp*.24,2);glass(1.6,y+hp*.24+4,n-3.2,hp*.3,2);}else glass(1.6,y,n-3.2,hp*.42,2.4);
        appLogo(n/2,-hp*.24,Math.min(4.4,hp*.11));[1.6,n-5.6].forEach(x=>{ctx.fillStyle='#fffbe0';rr(x,-hp*.27,4,3.2,1);ctx.fill();});
      }else{glass(2.4,-hp+4,n-4.8,hp*(B.dd?.22:.3),2);appLogo(n/2,-hp*(B.dd?.48:.43),Math.min(6,hp*.15));[1.2,n-3.8].forEach(x=>{ctx.fillStyle='#ff2a30';rr(x,-hp*.34,2.6,4.4,1);ctx.fill();});ctx.fillStyle='#f4f4f4';ctx.fillRect(n/2-4,-z0*32-8.4,8,2.8);}
    });});
  // streha
  const z=H,t=(a0,a1,b0,b1,c,s)=>poly([pt(a0,b0,z),pt(a1,b0,z),pt(a1,b1,z),pt(a0,b1,z)],c,s||c,.8);
  t(-L,L,-w,w,shade(red,1.12),'rgba(255,220,150,.55)');t(-L+.07,L-.07,-w+.07,w-.07,shade(red,1.22));t(-L+.1,L-.1,-.05,.05,gold);
  for(let u=-L+.35;u<L-.4;u+=.95){t(u,u+.4,-w*.5,w*.5,'#d9dde4','#8c929e');t(u+.08,u+.32,-w*.3,w*.3,'#aab0bc');}
}
const busPix=new Map();
function drawBusC(c){
  const k=c.bus.i,p=P(c.x,c.y,0);if(!seen(p[0]-90,p[1]-110,p[0]+90,p[1]+60))return;
  const q=((Math.round(c.a/Math.PI*32)%64)+64)%64,a=q*Math.PI/32;
  if(CACHE){const s=lruGet(busPix,k+'|'+q,14);if(stale(s,1)){bake(s,-86,-106,86,54,()=>busArt(k,a));s.ver=1;}stamp(s,p[0],p[1]);}else{ctx.save();ctx.translate(p[0],p[1]);busArt(k,a);ctx.restore();}
  const B=BUSES[k],pt=busPt(B,a);ctx.save();ctx.translate(p[0],p[1]);busWheels(B,a,c.roll||0);
  const ca=Math.cos(a),sa=Math.sin(a),dot=(u,v,col)=>{const e=pt(u,v,.36);ctx.fillStyle=col;ctx.beginPath();ctx.arc(e[0],e[1],2.6,0,6.3);ctx.fill();};
  const blink=c.state==='stop'?1:c.sig;
  if(blink&&clock%.7<.4)[1,-1].forEach(s=>{if(s*(ca+sa)>.02)dot(s*B.l/2,blink*B.w*.46,'#ffa51e');});
  if(c.brake&&ca+sa<-.02)[1,-1].forEach(s=>dot(-B.l/2,s*B.w*.44,'#ff4030'));
  ctx.restore();
}
const busKey=c=>c.x>32.9&&c.y<21.9?(c.x>41?61.6:c.y>20.4?61.6:c.x<35.6?46:c.x+c.y):c.x+c.y+.1;
const busPics={};
function busPic(k){if(busPics[k])return busPics[k];const c=document.createElement('canvas'),old=ctx;c.width=460;c.height=330;ctx=c.getContext('2d');try{const s=3.1*Math.min(1,1.9/(.7+BUSES[k].l*.45));ctx.setTransform(s,0,0,s,230,BUSES[k].dd?238:205);busArt(k,0);busWheels(BUSES[k],0,0);}finally{ctx=old;}return busPics[k]=picURL(c);}
// tla: postaja, uvoza in postajališči
const busG=[{},{},{}];
function drawBusGround(){
  const R=(x0,y0,x1,y1,c)=>poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],c),Q=(L,c)=>poly(L.map(q=>P(q[0],q[1])),c),b=(x0,y0,x1,y1)=>[P(x0,y1)[0]-6,P(x0,y0)[1]-6,P(x1,y0)[0]+6,P(x1,y1)[1]+6],v=S.world+'|'+S.bus,w=WT.snow?'#dfe6ed':'#bdb8ae';
  cached(busG[0],v,...b(32.6,7.9,43.4,23.1),()=>{
    if(!S.bus){R(33.4,9,42.6,20.6,'rgba(120,85,45,.38)');ctx.strokeStyle='#ffc400';ctx.lineWidth=3;ctx.setLineDash([12,9]);ctx.beginPath();[[33.6,9.2],[42.4,9.2],[42.4,20.4],[33.6,20.4]].forEach((c,k)=>{const p=P(c[0],c[1]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.stroke();ctx.setLineDash([]);return;}
    R(32.8,8.1,43.2,21.9,'#9a9da5');R(32.92,8.22,43.08,21.8,ASPH);[DEP.ox,DEP.ix].forEach(x=>R(x-1.05,21.7,x+1.05,23.06,ASPH));asphalt(33,8.3,43,21.8,515);
    R(DEP.x0,DEP.y0,DEP.x1,DEP.y1,'#3a3e4a');lawn(36,20.7,40.4,21.7,91);
    const l='rgba(255,255,255,.75)';ctx.strokeStyle='#e0b040';ctx.lineWidth=1.6;for(let k=0;k<=BUSMAX;k++){const a=P(36.1,depY(k)+.71),c=P(40.4,depY(k)+.71);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1]);ctx.stroke();}
    const ar=(x,y,dy)=>{line(P(x,y-dy*.5),P(x,y+dy*.2),l,3);poly([P(x,y+dy*.6),P(x-.24,y+dy*.15),P(x+.24,y+dy*.15)],l);};ar(DEP.ox,15,1);ar(DEP.ix,15,-1);R(DEP.ox-.8,21.9,DEP.ox+.8,22.05,l);
    for(let k=S.bus;k<BUSMAX;k++){const p=P(DEP.cx,depY(k));ctx.save();ctx.translate(p[0],p[1]);ctx.transform(.9,.45,-.9,.45,0,0);ctx.fillStyle='rgba(255,255,255,.3)';ctx.font='900 20px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',0,0);ctx.restore();}
  });
  if(!S.bus)return;
  const mark=(x,y)=>groundText('BUS',x,y,20,'#ffd23a',null),edge=L=>{ctx.strokeStyle='#d3d1ca';ctx.lineWidth=3;ctx.beginPath();L.forEach((q,k)=>{const p=P(q[0],q[1]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.stroke();};
  cached(busG[1],v,...b(-11.8,27.7,-2.6,30.2),()=>{R(-10.4,28.6,-3.3,30.1,w);const L=[[-11.3,27.92],[-9.7,28.98],[-4.2,28.98],[-2.9,27.92]];Q(L,ASPH);edge(L);mark(-7,28.3);});
  cached(busG[2],v,...b(26.2,20.9,33.6,23.2),()=>{R(26.5,21,32.9,22.3,w);const L=[[26.3,23.08],[27.6,22.02],[32.8,22.02],[34,23.08]];Q(L,ASPH);edge(L);mark(30.2,22.6);});
}
function busShelter(x,y,front){ // streha, steklena stena, klop in znak z logotipom
  const w=3.4,d=.55,z=1.12,back=front?y+d:y;
  const wall=()=>{poly([P(x,back,.12),P(x+w,back,.12),P(x+w,back,z),P(x,back,z)],'rgba(160,215,240,'+(front?.2:.34)+')','rgba(20,26,40,.7)',1.2);line(P(x+w*.5,back,.1),P(x+w*.5,back,z),'rgba(20,26,40,.6)',1.2);};
  if(!front)wall();box(x+.4,y+d*(front?.5:.15),1.9,.2,.2,.28,'#8a5a30');
  [[x,y],[x+w-.08,y],[x,y+d-.08],[x+w-.08,y+d-.08]].forEach(q=>box(q[0],q[1],.08,.08,0,z,'#2b2f3a'));
  if(front)wall();box(x-.12,y-.12,w+.24,d+.24,z,z+.1,'#8e1730');box(x-.12,y-.12,w+.24,d+.24,z+.1,z+.14,'#e0b040');
}
function busSign(x,y){line(P(x,y,0),P(x,y,1.5),'#2b2f38',3);onWall(x,y,1.62,()=>{ctx.fillStyle='#14182a';rr(-13,-13,26,27,4);ctx.fill();ctx.strokeStyle='#e0b040';ctx.lineWidth=1.6;ctx.stroke();appLogo(0,-3.4,7.6);ctx.fillStyle='#ffe28a';ctx.font='900 7px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('BUS',0,9);});}
function depRoofArt(){
  const x0=DEP.x0,x1=DEP.x1,y0=DEP.y0,y1=DEP.y1,z=DEP.rz,t=z+.26,R=(a,b,c,d,f,s)=>poly([P(a,b,t),P(c,b,t),P(c,d,t),P(a,d,t)],f,s||f,.8);
  poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],'rgba(6,8,18,.3)');
  [depY(7)-.71,depY(3)-.71,y1-.2].forEach(y=>[x0+.15,x1-.2].forEach(x=>box(x-.1,y-.1,.2,.2,0,z,'#3a3f4e')));
  box(x0,y0,x1-x0,y1-y0,z,t,'#5a1020');R(x0+.14,y0+.14,x1-.14,y1-.14,'#8e1730','#e0b040');
  for(let y=y0+.7;y<y1-.3;y+=.62)line(P(x0+.2,y,t),P(x1-.2,y,t),'rgba(0,0,0,.16)',1.2);
  for(let k=0;k<4;k++){const Y=y0+.55+k*3+(k>1?.1:0);if(k===1||k===2)continue;R(x0+.7,Y,x1-.7,Y+1.7,'#1b2338','#aeb8cc');const p=P(x0+.7,Y,t),q=P(x1-.7,Y+1.7,t),g=ctx.createLinearGradient(p[0]-40,p[1],q[0]+40,q[1]);g.addColorStop(0,'#bfe4f6');g.addColorStop(.5,'#6fa6c8');g.addColorStop(1,'#3e6a8c');R(x0+.8,Y+.1,x1-.8,Y+1.6,g);}
  {const c=P((x0+x1)/2,(y0+y1)/2-.1,t);ctx.save();ctx.translate(c[0],c[1]);ctx.transform(.95,.475,-.95,.475,0,0);ctx.fillStyle='#14182a';ctx.beginPath();ctx.arc(0,0,60,0,6.3);ctx.fill();ctx.strokeStyle='#e0b040';ctx.lineWidth=4;ctx.stroke();appLogo(0,0,40);ctx.restore();}
  {const c=P((x0+x1)/2,y1,z+.1);ctx.save();ctx.translate(c[0],c[1]);ctx.transform(1,.5,0,1,0,0);ctx.fillStyle='#14182a';rr(-78,-13,156,26,5);ctx.fill();ctx.strokeStyle='#e0b040';ctx.lineWidth=1.8;ctx.stroke();appLogo(-64,0,10);ctx.fillStyle='#ffe28a';ctx.font='900 15px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('CASINO BUSES',9,1);ctx.restore();}
}
const depRoofP={},depBusP=BUSES.map(()=>({})),busStreetP=[{},{},{},{}];
function busItems(add){
  if(!S.bus)return;
  const out=bus.run&&bus.run.c?bus.run.i:bus.run?bus.run.i:-1;
  for(let k=0;k<S.bus;k++)if(k!==out)add(DEP.cx+depY(k),()=>fixed(depBusP[k],1,DEP.cx,depY(k),-86,-106,86,54,()=>{const p=P(DEP.cx,depY(k));ctx.save();ctx.translate(p[0],p[1]);busArt(k,Math.PI);busWheels(BUSES[k],Math.PI,0);ctx.restore();}));
  add(61,()=>{if(coll.b<=.01)return;const a=P(DEP.x0,DEP.y1),b=P(DEP.x1,DEP.y0);if(coll.b<1)ctx.globalAlpha=coll.b;cached(depRoofP,1,a[0]-24,P(DEP.x0,DEP.y0)[1]-92,b[0]+24,P(DEP.x1,DEP.y1)[1]+14,depRoofArt);ctx.globalAlpha=1;});
  add(25,()=>fixed(busStreetP[0],1,-8.6,29.5,-40,-70,130,90,()=>busShelter(-8.7,29.3,true)));add(23.9,()=>fixed(busStreetP[1],1,-4.5,29.3,-20,-80,20,12,()=>busSign(-4.5,29.3)));
  add(49.9,()=>fixed(busStreetP[2],1,28.2,21.3,-40,-70,130,90,()=>busShelter(28.2,21.05,false)));add(49.95,()=>fixed(busStreetP[3],1,32.3,21.5,-20,-80,20,12,()=>busSign(32.3,21.5)));
}
const gKey=g=>g.y<22.1&&g.x>26.5&&g.x<33.4?50+(g.x+g.y)*.01:g.y>29&&g.x<-3.4?24+(g.x+g.y)*.01:g.x+g.y;
function busHud(){
  const o=coll.sel,l=S.bus,mx=l>=BUSMAX,c=busCost(l),r=bus.run;
  $('collb').innerHTML=(o!=null?'<i class="'+(o<l?'l':'c')+'">'+(o<l?'In service':'Level '+(o+1))+'</i><b>'+BUSES[o].n+'</b><span>Brings up to '+BUSES[o].s+' guests per stop.</span>'
    :'<b>🚌 '+l+' / '+BUSMAX+' buses</b><span>'+(r?BUSES[r.i].n+' is on the road.':'The next bus leaves soon.')+' Tap a bus.</span>')
    +(mx?'':'<button type="button" class="'+(S.money>=c?'':'no')+'" data-bus="1">NEW BUS 💵 '+fmt(c)+'</button>');
}
const WILD=(()=>{
  const back=[],front=[],h=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v);};
  for(let iu=-40;iu<=34;iu++)for(let iv=-34;iv<=62;iv++){ // u = x-y, v = x+y
    const u=(iu+h(iu,iv,1)*.8)*2,v=(iv+h(iu,iv,2)*.8)*2,x=(u+v)/2,y=(v-u)/2;
    if(y>20.6&&y<30)continue; // pločnik in cesta
    if(x>-13&&x<3&&y>15.2&&y<21)continue; // jezero
    if(x>-4.4&&x<20.6&&y>29&&y<38.4)continue; // drugo parkirišče
    if(x>31.6&&x<46.6&&y>6.6&&y<25||x>-12.4&&x<-2&&y>29&&y<32)continue; // avtobusna postaja in postajališče
    if(x>19&&x<34.6&&y>28.4&&y<41.6)continue; // zbirateljska garaža
    if(x>-9.4&&x<2&&y>-15&&y<16||x>-8.4&&x<-3&&y>-32&&y<0)continue; // letalska steza in prilet
    if(x>.5&&x<28&&y>-1.5&&y<21&&!(x>21.6&&y<6.6))continue; // casino in parkirišče
    const far=y>=30?Math.max(y-38.4,-4.4-x,x-20.6,0):y<0||x<.5?Math.max(x<.5?-x:0,-y)-3.5:x-28;
    if(far<0)continue;
    const clump=Math.sin(x*.33+1.3)*Math.cos(y*.29)+Math.sin((x+y)*.13+.6)*.8,p=.1+Math.min(.34,far*.03)+(clump>.35?.34:0);
    if(h(iu,iv,3)>p)continue;
    const q=h(iu,iv,4),kind=q<.4?'pine':q<.76?'round':q<.92?'bush':'rock',s=[10,12.5,15][Math.floor(h(iu,iv,5)*3)],ci=h(iu,iv,6)<.5?0:1;
    (v<26&&(x<1||y<7)?back:front).push({x:x,y:y,k:v,kind:kind,s:s,ci:ci,id:kind+s+ci+(kind==='rock'?0:Math.floor(h(iu,iv,7)*2))});
  }
  [back,front].forEach(a=>a.sort((a,b)=>a.k-b.k));return {back:back,front:front};
})();
const wildPix=new Map();
function drawWild(list){
  for(const t of list){
    const p=P(t.x,t.y,0);if(!seen(p[0]-26,p[1]-62,p[0]+28,p[1]+12))continue;
    if(!CACHE){t.kind==='rock'?rock(t.x,t.y,t.s):drawTree(t);continue;}
    let c=wildPix.get(t.id);if(!c)wildPix.set(t.id,c={});
    if(stale(c,S.world)){const v=+t.id.slice(-1);bake(c,-26,-62,28,12,()=>t.kind==='rock'?rock(0,0,t.s):drawTree({x:v,y:v,s:t.s,ci:t.ci,kind:t.kind,o:1}));c.ver=S.world;}
    stamp(c,p[0],p[1]);
  }
}
function rock(x,y,s){
  const p=P(x,y,0),c=WT.snow?'#c3ccd6':'#8c8f96';ctx.fillStyle='rgba(8,14,24,.24)';ctx.beginPath();ctx.ellipse(p[0]+4,p[1]+2,s,s*.42,0,0,6.3);ctx.fill();
  const q=(a,f)=>{ctx.fillStyle=f;ctx.beginPath();a.forEach((e,k)=>{const X=p[0]+e[0]*s,Y=p[1]+e[1]*s;k?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.closePath();ctx.fill();};
  q([[-.9,0],[-.7,-.5],[-.15,-.85],[.45,-.7],[.85,-.25],[.8,.1],[.1,.3],[-.6,.22]],shade(c,.8));q([[-.9,0],[-.7,-.5],[-.15,-.85],[.05,-.35],[-.2,.24],[-.6,.22]],shade(c,1));q([[-.7,-.5],[-.15,-.85],[.45,-.7],[.05,-.35]],shade(c,1.18));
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
    const frac=clamp(p.paid/p.price,0,1);
    const x=p.x,y=p.y,cx=x+p.w/2,cy=y+p.d/2,rem=p.price-p.paid,afford=S.money>=rem;
    const q=[P(x,y),P(x+p.w,y),P(x+p.w,y+p.d),P(x,y+p.d)];
    if(afford){ // sij
      const pu=.25+.2*Math.sin(clock*5);
      poly([P(x-.18,y-.18),P(x+p.w+.18,y-.18),P(x+p.w+.18,y+p.d+.18),P(x-.18,y+p.d+.18)],'rgba(255,240,120,'+pu.toFixed(2)+')');
    }
    if(p.kind==='up'){
      poly(q,'rgba(255,255,255,.52)');
      if(frac>0)poly([P(x,y),P(x+p.w*frac,y),P(x+p.w*frac,y+p.d),P(x,y+p.d)],'rgba(255,214,0,.7)');
      brackets(x,y,p.w,p.d,'#ffd400');
      groundText('UP ⬆',cx-0.35,cy,20,'#ffffff','#5a4a2a');
      groundText('💵'+fmt(rem),cx+0.45,cy,15,afford?'#0a7a2a':'#33363f',null);
      return;
    }
    poly(q,'rgba(255,255,255,.6)');
    if(frac>0)poly([P(x,y),P(x+p.w,y),P(x+p.w,y+p.d*frac),P(x,y+p.d*frac)],'rgba(255,214,0,.55)');
    brackets(x,y,p.w,p.d,'#ffd400');
    if(p.kind==='build'||p.kind==='gate'){
      if(p.icon===ROULETTE){
        groundText('+',cx-.4,cy-p.d*.17,26,'#1f2430',null);
        const q=P(cx+.3,cy-p.d*.17,.02);ctx.save();ctx.translate(q[0],q[1]);ctx.transform(.62,.31,-.62,.31,0,0);if(rouletteImg.complete&&rouletteImg.naturalWidth)ctx.drawImage(rouletteImg,-15,-15,30,30);ctx.restore();
      }else groundText('+ '+p.icon,cx,cy-p.d*0.17,p.kind==='gate'?22:26,'#1f2430',null);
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
}
function emojiAt(txt,x,y,z,size){
  const p=P(x,y,z);ctx.font=size+'px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText(txt,p[0],p[1]);
}
function hue(h,l){return 'hsl('+(((h%360)+360)%360)+',85%,'+(l||58)+'%)';}
function ell(cx,cy,z,r,fill,stroke){
  const p=P(cx,cy,z);ctx.beginPath();ctx.ellipse(p[0],p[1],r*45.25,r*22.6,0,0,6.2832);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();}
}
// ----- sobe: naprave, mize in gostje -----
// vsaka soba ima natanko toliko mest, kolikor gostov lahko igra hkrati (cap)
function lb(x,y,w,d,z0,z1,col){ // preprost kvader brez prelivov, za manjše dele
  poly([P(x,y+d,z0),P(x+w,y+d,z0),P(x+w,y+d,z1),P(x,y+d,z1)],shade(col,.84));
  poly([P(x+w,y,z0),P(x+w,y+d,z0),P(x+w,y+d,z1),P(x+w,y,z1)],shade(col,.62));
  poly([P(x,y,z1),P(x+w,y,z1),P(x+w,y+d,z1),P(x,y+d,z1)],shade(col,1.08));
}
function oval(cx,cy,z,rx,ry,fill,stroke,lw,a0,a1){ // elipsa, položena na vodoravno ploskev
  const s=a0||0,e=a1===undefined?Math.PI*2:a1;ctx.beginPath();
  for(let k=0;k<=26;k++){const a=s+(e-s)*k/26,q=P(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,z);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}
}
// barve po izgledih: Basic, Silver, Gold, Royal, Diamond
const TRIM=['#85796b','#cfd6e2','#f2c14a','#ffcf5a','#9af0ff','#ff9ab0','#9affc0','#dfa6ff','#ffe28a'];
const RIM=['#6b5a48','#3c2018','#33190f','#321642','#12162a'],RIMT=['#8a745c','#5e3222','#6e3a1a','#582a78','#262e52'];
const FELT=['#54805a','#1f7a4a','#0f7040','#8a1f3e','#17489a'];
// Ruby, Emerald, Amethyst in Legend so narisani kot Diamond, le z drugo barvo temnih delov
let _t=0,_v=0; // izgled sobe, ki se trenutno riše
const setLook=q=>{_t=Math.min(4,q);_v=Math.max(0,q-4);},trimNow=()=>TRIM[_t+_v];
const VHUE=[0,350,152,285,40],_dk={};
function dk(hex){ // temna barva diamantnega izgleda v odtenku trenutnega izgleda
  if(!_v)return hex;
  const id=hex+_v;if(_dk[id])return _dk[id];
  const n=parseInt(hex.slice(1),16),R=n>>16,G=(n>>8)&255,B=n&255,mx=Math.max(R,G,B)/255,mn=Math.min(R,G,B)/255,l=(mx+mn)/2,s=mx===mn?0:(mx-mn)/(1-Math.abs(2*l-1));
  const L=_v===4?Math.min(.9,l*1.15):l,a=Math.min(1,s*1.15)*Math.min(L,1-L),f=k=>{const q=(k+VHUE[_v]/30)%12;return Math.round(255*(L-a*Math.max(-1,Math.min(q-3,9-q,1)))).toString(16).padStart(2,'0');};
  return _dk[id]='#'+f(0)+f(8)+f(4);
}
const dk4=(t,A)=>t===4?dk(A[4]):A[t];
const seatCol=c=>_t===0?'#75695c':_t===3?'#62309a':_t===4?dk('#24345e'):c;
const led=(o,l)=>hue(clock*60+(o||0),l||62);
function gem(x,y,s,col){ // narisan diamant (na zaslonu)
  ctx.fillStyle=col||trimNow();ctx.beginPath();ctx.moveTo(x-s,y-s*.35);ctx.lineTo(x-s*.55,y-s);ctx.lineTo(x+s*.55,y-s);ctx.lineTo(x+s,y-s*.35);ctx.lineTo(x,y+s);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.moveTo(x-s*.55,y-s);ctx.lineTo(x+s*.1,y-s);ctx.lineTo(x-s*.2,y-s*.35);ctx.lineTo(x-s,y-s*.35);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(20,60,100,.6)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-s,y-s*.35);ctx.lineTo(x+s,y-s*.35);ctx.stroke();
}
function sparkles(sl){
  for(let k=0;k<7;k++){const a=(clock*.7+k*.37)%1,p=P(sl.x+.4+(k*1.37)%3.3,sl.y+.3+(k*.83)%3.2,.5+(k*.41)%1),s=Math.sin(a*Math.PI)*4.2;
    ctx.fillStyle='rgba(225,250,255,.9)';ctx.beginPath();ctx.moveTo(p[0],p[1]-s);ctx.lineTo(p[0]+s*.22,p[1]-s*.22);ctx.lineTo(p[0]+s,p[1]);ctx.lineTo(p[0]+s*.22,p[1]+s*.22);ctx.lineTo(p[0],p[1]+s);ctx.lineTo(p[0]-s*.22,p[1]+s*.22);ctx.lineTo(p[0]-s,p[1]);ctx.lineTo(p[0]-s*.22,p[1]-s*.22);ctx.closePath();ctx.fill();}
}
function lampAt(x,y,z){ // viseča luč nad mizo
  const a=P(x,y,z),g=ctx.createRadialGradient(a[0],a[1],1,a[0],a[1],22);line([a[0],a[1]-26],a,'rgba(40,34,30,.7)',1);
  g.addColorStop(0,'rgba(255,230,150,.5)');g.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(a[0],a[1],22,0,6.3);ctx.fill();
  ctx.fillStyle=trimNow();ctx.beginPath();ctx.moveTo(a[0]-2,a[1]-6);ctx.lineTo(a[0]+2,a[1]-6);ctx.lineTo(a[0]+7,a[1]+1);ctx.lineTo(a[0]-7,a[1]+1);ctx.closePath();ctx.fill();ctx.fillStyle='#fff3c0';ctx.fillRect(a[0]-4,a[1]+1,8,1.6);
}
// smer gosta (x,y v svetu) -> obrnjen stran od kamere in levo/desno na zaslonu
const look=(fx,fy)=>({back:fx+fy<0,sg:fx-fy>=0?1:-1});
function layers(){const a=[];return {add:(k,f)=>a.push({k:k,f:f}),draw:ok=>{a.sort((p,q)=>p.k-q.k);a.forEach(o=>{if(!ok||ok(o.k))o.f();});}};}
function player(i,k,x,y,fx,fy,sit){
  const g=rt[i].riders[k];if(!g)return;
  person(x,y,Object.assign({col:g.col,pants:g.pants,skin:g.skin,hair:g.hair,z:sit||0,sit:!!sit,reach:true},look(fx,fy)));
}
function worker(x,y,fx,fy,z){person(x,y,Object.assign({z:z||0,col:'#f4f4f6',vest:'#1b1b24',pants:'#15151c',skin:'#e8b98a',hair:'#2b1b10',reach:true},look(fx,fy)));}
function chairAt(i,k,x,y,fx,fy,col){
  const ax=Math.abs(fx)>Math.abs(fy)?Math.sign(fx):0,ay=ax?0:Math.sign(fy),away=ax+ay<0;
  col=seatCol(col);const hb=_t>=2?.62:_t?.58:.5;
  const rest=()=>{
    if(ax)lb(x-ax*.17-.03,y-.16,.06,.32,.3,hb,shade(col,.92));else lb(x-.16,y-ay*.17-.03,.32,.06,.3,hb,shade(col,.92));
    if(_t>=2)ax?line(P(x-ax*.17+.03,y-.16,hb),P(x-ax*.17+.03,y+.16,hb),trimNow(),1.8):line(P(x-.16,y-ay*.17+.03,hb),P(x+.16,y-ay*.17+.03,hb),trimNow(),1.8);
  };
  const f=P(x+.05,y+.05,0);ctx.fillStyle='rgba(10,12,30,.24)';ctx.beginPath();ctx.ellipse(f[0],f[1],11,5.5,0,0,6.3);ctx.fill();
  [[-.13,.13],[.13,.13],[.13,-.13]].forEach(o=>line(P(x+o[0],y+o[1],0),P(x+o[0],y+o[1],.24),_t>=2?trimNow():'#2a2026',2));
  lb(x-.17,y-.17,.34,.34,.22,.3,col);
  if(!away)rest();
  if(k>=0)player(i,k,x,y,fx,fy,.31);
  if(away)rest();
}
function stoolAt(i,k,x,y,fx,fy,col){
  col=seatCol(col);
  const f=P(x,y,0),t=P(x,y,.42);
  ctx.fillStyle='rgba(10,12,30,.24)';ctx.beginPath();ctx.ellipse(f[0]+3,f[1]+1,9,4.5,0,0,6.3);ctx.fill();
  ctx.fillStyle='#8d939f';ctx.beginPath();ctx.ellipse(f[0],f[1],6.5,3.2,0,0,6.3);ctx.fill();
  line(f,t,_t?trimNow():'#7a6a58',2.4);const r=P(x,y,.16);ctx.strokeStyle='#aab0bc';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(r[0],r[1],5,2.5,0,0,6.3);ctx.stroke();
  ctx.fillStyle=shade(col,.65);ctx.beginPath();ctx.ellipse(t[0],t[1]+2.4,7.6,3.9,0,0,6.3);ctx.fill();
  ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(t[0],t[1],7.6,3.9,0,0,6.3);ctx.fill();if(_t>=2){ctx.strokeStyle=trimNow();ctx.lineWidth=1.3;ctx.stroke();}
  if(k>=0)player(i,k,x,y,fx,fy,.44);
}
function coinStack(x,y,z){
  const b=z||0;for(let k=0;k<3;k++){const q=P(x,y,b+k*.045);ctx.fillStyle=k&1?'#ffe07a':'#d99c1e';ctx.beginPath();ctx.ellipse(q[0],q[1],3.4,1.8,0,0,6.3);ctx.fill();}
}
function playCard(x,y,z,red){
  poly([P(x-.06,y-.09,z),P(x+.06,y-.09,z),P(x+.06,y+.09,z),P(x-.06,y+.09,z)],'#fdfdf8','rgba(0,0,0,.35)',.5);
  const q=P(x,y,z);ctx.fillStyle=red?'#d8203a':'#1c1c24';ctx.beginPath();ctx.arc(q[0],q[1],1.3,0,6.3);ctx.fill();
}
// znak na valju avtomata: 7, češnji, BAR, zvonec
function reelSym(n){
  if(n===0){ctx.fillStyle='#d8203a';ctx.font='900 7.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('7',0,.4);}
  else if(n===1){ctx.strokeStyle='#2f8f3a';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-1.3,.8);ctx.lineTo(.6,-2.8);ctx.lineTo(1.3,1.2);ctx.stroke();ctx.fillStyle='#d8203a';ctx.beginPath();ctx.arc(-1.3,1.4,1.4,0,6.3);ctx.arc(1.3,1.7,1.4,0,6.3);ctx.fill();}
  else if(n===2){ctx.fillStyle='#1c1c24';ctx.fillRect(-2,-1.6,4,3.2);ctx.fillStyle='#ffd34a';ctx.fillRect(-1.2,-.4,2.4,.8);}
  else{ctx.fillStyle='#e8a51e';ctx.beginPath();ctx.arc(0,0,1.9,Math.PI,0);ctx.lineTo(2.4,1.8);ctx.lineTo(-2.4,1.8);ctx.closePath();ctx.fill();}
}
function slotM(x,y,body,n,run){
  const f=y+.46;
  castShadow(x,y,.62,.6,1.2);const t=_t,tr=trimNow();
  if(t===0)body=['#7d7670','#6f7680','#857a68','#74706c'][n%4];else if(t===4)body=dk('#20264a');
  lb(x+.03,y,.56,.5,0,.3,'#2a1a28');
  box(x,y,.62,.46,.3,1.0,body);
  // pult z gumbi
  lb(x,f,.62,.2,.3,.44,shade(body,.9));
  poly([P(x+.03,f+.02,.445),P(x+.59,f+.02,.445),P(x+.59,f+.18,.445),P(x+.03,f+.18,.445)],'#22202a');
  ['#e8334a','#ffd34a','#4de06a','#3ab0ff'].forEach((c,k)=>{const q=P(x+.1+k*.14,f+.1,.46);ctx.fillStyle=run&&((Math.floor(clock*5)+k+n)%4)===0?'#fff':c;ctx.beginPath();ctx.ellipse(q[0],q[1],2,1.2,0,0,6.3);ctx.fill();});
  // okno z valji
  const fz=f+.005;
  poly([P(x+.05,fz,.52),P(x+.57,fz,.52),P(x+.57,fz,.93),P(x+.05,fz,.93)],t===4?led(n*50,70):tr);
  poly([P(x+.08,fz,.55),P(x+.54,fz,.55),P(x+.54,fz,.9),P(x+.08,fz,.9)],'#14111a');
  for(let k=0;k<3;k++){
    const a=x+.095+k*.148,m=run?clock*(7+k)+n+k*1.7:n*1.3+k*2.1,s=Math.floor(m)%4,o=run?(m%1-.5)*4:0;
    poly([P(a,fz,.57),P(a+.135,fz,.57),P(a+.135,fz,.88),P(a,fz,.88)],'#fbf8ee');
    onWall(a+.067,fz,.725,()=>{ctx.translate(0,o);reelSym(s);});
  }
  line(P(x+.07,fz,.725),P(x+.55,fz,.725),'rgba(216,32,58,.45)',.7);
  if(t>=2){[.0,.62].forEach(o=>line(P(x+o,fz,.32),P(x+o,fz,.99),t>=3?led(n*50+o*200):tr,t>=3?2:1.6));line(P(x,f+.205,.32),P(x+.62,f+.205,.32),tr,1.8);}
  // vrh: raven pokrov, svetleča tabla, tabla z lučkami, dodaten zaslon, diamant
  let z=1.0;
  if(t===0)lb(x-.01,y+.02,.64,.44,z,z+.07,'#5a544e');
  else{
    if(t>=3){lb(x+.01,y+.08,.6,.38,z,z+.3,t===4?dk('#151a36'):'#4a1f66');
      poly([P(x+.06,fz,z+.04),P(x+.56,fz,z+.04),P(x+.56,fz,z+.26),P(x+.06,fz,z+.26)],run?led(n*70,45):'#1c2a5a');
      onWall(x+.31,fz,z+.15,()=>{const q=run?Math.sin(clock*4+n)*3:0;ctx.fillStyle='#ffe28a';[-4.5,0,4.5].forEach((o,k)=>{ctx.beginPath();ctx.arc(o,k===1?-q*.4:q*.4,1.5,0,6.3);ctx.fill();});});z+=.3;}
    lb(x-.02,y+.08,.66,.38,z,z+.24,t>=3?'#2a1440':'#3a1a2c');
    poly([P(x+.02,fz,z+.03),P(x+.6,fz,z+.03),P(x+.6,fz,z+.21),P(x+.02,fz,z+.21)],run?hue(clock*120+n*70,52):t===1?'#4a5a78':'#8a2338');
    onWall(x+.31,fz,z+.12,()=>{ctx.fillStyle='#fff6c0';ctx.font='900 5.4px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('777',0,.3);});
    if(t>=2){for(let k=0;k<6;k++){const q=P(x+.03+k*.112,fz,z+.24);ctx.fillStyle=((Math.floor(clock*5)+k)&1)?'#fffbd0':tr;ctx.beginPath();ctx.arc(q[0],q[1],1.5,0,6.3);ctx.fill();}}
    if(t===4){const q=P(x+.31,y+.27,z+.44);gem(q[0],q[1]+Math.sin(clock*2+n)*1.2,5);}
  }
  // ročica
  const l0=P(x+.64,y+.24,.6),l1=P(x+.68,y+.24,.9);line(l0,l1,'#c9cedb',2);ctx.fillStyle='#e8334a';ctx.beginPath();ctx.arc(l1[0],l1[1],2.7,0,6.3);ctx.fill();
}
function roomSlots(i,sl,r){
  const n=cap(i),L=layers(),col=['#c8372f','#2f6fc4','#7a3fb0','#d9861f','#1f8f6a','#c23a7a','#3a4fb8'];
  for(let k=0;k<n;k++){
    const a=k<4,x=sl.x+(a?.25+k*.92:.4+(k-4)*1.08),y=sl.y+(a?.25:2.05);
    L.add((a?0:100)+x+y,()=>slotM(x,y,col[k],k,r.running&&k<r.riders.length));
    L.add((a?50:150)+x+y,()=>chairAt(i,k,x+.31,y+1.0,0,-1,'#33406e'));
  }
  L.draw();
}
function roomBar(i,sl,r){
  const x=sl.x,y=sl.y,lv=S.slots[i].level,L=layers();
  // omara s steklenicami
  const t=_t,tr=trimNow();
  box(x+.35,y+.18,3.3,.24,0,1.35,['#7a6450','#4a2c1c','#3a2014','#35184a',dk('#161c38')][t]);
  const f=y+.425;
  poly([P(x+.45,f,.62),P(x+3.55,f,.62),P(x+3.55,f,1.28),P(x+.45,f,1.28)],t===4?led(0,30):t===3?'#a8641e':t===2?'#6e4018':'#2c1a14');
  if(t>=2)line(P(x+.35,f,1.35),P(x+3.65,f,1.35),tr,2.4);
  [.66,.98].forEach((z,row)=>{
    line(P(x+.45,f,z),P(x+3.55,f,z),tr,1.6);
    for(let k=0;k<15;k++){if(t===0&&(k+row)%3)continue;const q=P(x+.6+k*.2,f,z),h=5+((k*7+row*3)%3);ctx.fillStyle=['#3f8f5a','#c98a2a','#a8324a','#5aa0c8','#d8d2c0','#6a4a9a'][(k*5+row)%6];ctx.fillRect(q[0]-1.7,q[1]-h,3.4,h);ctx.fillRect(q[0]-.7,q[1]-h-2.6,1.4,2.6);}
  });
  // natakar za pultom
  worker(x+1.9+Math.sin(clock*.5)*.7,y+.78,0,1,.26);
  box(x+.35,y+1.05,3.3,.42,0,.58,['#8a755e','#7a4526','#5e2f18','#4a2068',dk('#1c2446')][t]);
  for(let k=0;k<6;k++)poly([P(x+.45+k*.54,y+1.475,.1),P(x+.9+k*.54,y+1.475,.1),P(x+.9+k*.54,y+1.475,.48),P(x+.45+k*.54,y+1.475,.48)],'rgba(0,0,0,.16)');
  if(t>=3)for(let k=0;k<6;k++)poly([P(x+.45+k*.54,y+1.478,.1),P(x+.9+k*.54,y+1.478,.1),P(x+.9+k*.54,y+1.478,.48),P(x+.45+k*.54,y+1.478,.48)],t===4?led(k*40,55):'#7a3aa8',tr,1);
  lb(x+.28,y+.98,3.44,.58,.58,.65,['#a89478','#c98f55','#f0e8da','#f0e8da',dk('#dff6ff')][t]);
  if(t>=2){line(P(x+.28,y+1.565,.61),P(x+3.72,y+1.565,.61),tr,2.2);line(P(x+.4,y+1.62,.12),P(x+3.6,y+1.62,.12),tr,2);}
  // točilna pipa in kozarci
  {const a=P(x+.8,y+1.15,.65),b=P(x+.8,y+1.15,.95);line(a,b,'#dfe3ea',3);line([b[0]-5,b[1]],[b[0]+5,b[1]+4],'#dfe3ea',2.4);}
  for(let k=0;k<cap(i);k++){const q=P(x+.75+k*.62,y+1.4,.65);ctx.fillStyle=k<r.riders.length?'#f2b43a':'rgba(220,240,250,.7)';ctx.fillRect(q[0]-1.8,q[1]-5.5,3.6,5.5);ctx.fillStyle='#fff';ctx.fillRect(q[0]-1.8,q[1]-6.8,3.6,1.6);}
  const n=Math.max(3,cap(i));
  for(let k=0;k<n;k++)L.add(10+k,()=>stoolAt(i,k,x+.75+k*.62,y+1.9,0,-1,'#b3352f'));
  [[1.15,3.05],[2.95,3.05]].slice(0,lv>7?2:lv>3?1:0).forEach((t,q)=>{
    const tx=x+t[0],ty=y+t[1];
    L.add(30+q*4,()=>chairAt(i,-1,tx-.52,ty,1,0,'#8f3a34'));
    L.add(31+q*4,()=>{const b=P(tx,ty,0);ctx.fillStyle='rgba(10,12,30,.24)';ctx.beginPath();ctx.ellipse(b[0]+3,b[1]+1,15,7.5,0,0,6.3);ctx.fill();line(b,P(tx,ty,.44),'#3a2a22',4);oval(tx,ty,.43,.33,.33,'#6a4526');oval(tx,ty,.47,.33,.33,'#d9b07a','rgba(255,255,255,.3)');const c=P(tx,ty,.47);ctx.fillStyle='#ffe28a';ctx.fillRect(c[0]-1.2,c[1]-5,2.4,5);});
    L.add(32+q*4,()=>chairAt(i,-1,tx+.52,ty,-1,0,'#8f3a34'));
  });
  L.draw();
  if(t===4){const b=[x+3.35,y+1.25];for(let a=0;a<3;a++)for(let k=0;k<3-a;k++){const q=P(b[0]-.12*(2-a)/2+k*.12,b[1],.65+a*.17);ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.ellipse(q[0],q[1]-4,1.9,2.8,0,0,6.3);ctx.fill();line(q,[q[0],q[1]-2],'#fff',1);}}
  if(t>=2)[.9,2,3.1].forEach(a=>lampAt(x+a,y+1.3,1.5));
}
function pinball(x,y,n,run){
  const w=.58,len=1.1,zb=.8,zf=.62,z0=.44,top=v=>zb-(zb-zf)*v,q=(u,v)=>P(x+u*w,y+v*len,top(v));
  const t=_t,tr=t?trimNow():'#a09888',art=t===0?['#7d6a58','#6c7076','#7a7060'][n%3]:t===4?dk('#1c2450'):['#b3202c','#1f5fbf','#6a2fa0','#1f8a5a','#d9701f','#a82a78'][n%6];
  castShadow(x,y,w,len,.9);
  [[.03,.08],[w-.03,.08],[.03,len-.05],[w-.03,len-.05]].forEach(o=>line(P(x+o[0],y+o[1],0),P(x+o[0],y+o[1],z0+.05),t?tr:'#6a5a48',2.6));
  // ohišje: stranica z grafiko in sprednja plošča
  poly([P(x+w,y,z0),P(x+w,y+len,z0),P(x+w,y+len,zf),P(x+w,y,zb)],shade(art,.68));
  if(t)poly([P(x+w,y+.12,z0+.05),P(x+w,y+.75,z0+.05),P(x+w,y+.5,z0+.2)],t===4?led(n*50):'rgba(255,220,90,.75)');
  if(t>=2){line(P(x+w,y,z0),P(x+w,y+len,z0),t>=3?led(n*50):tr,2);line(P(x,y+len,z0),P(x+w,y+len,z0),t>=3?led(n*50):tr,2);}
  poly([P(x,y+len,z0),P(x+w,y+len,z0),P(x+w,y+len,zf),P(x,y+len,zf)],shade(art,.92));
  {const d=P(x+w*.5,y+len,z0+.08);ctx.fillStyle='#15151c';ctx.fillRect(d[0]-4,d[1]-3,8,5);const s=P(x+w*.86,y+len,zf-.08);ctx.fillStyle='#e8e8ee';ctx.beginPath();ctx.arc(s[0],s[1],1.8,0,6.3);ctx.fill();}
  // igralna površina pod steklom
  poly([q(0,0),q(1,0),q(1,1),q(0,1)],'#c9ced8');
  poly([q(.08,.04),q(.92,.04),q(.92,.96),q(.08,.96)],run?'#17306e':'#13244e');
  poly([q(.8,.12),q(.92,.12),q(.92,.96),q(.8,.96)],'#0d1838');
  ctx.strokeStyle='#ffd34a';ctx.lineWidth=1.4;ctx.beginPath();{const a=q(.14,.42),b=q(.2,.06),c=q(.74,.06),d=q(.76,.36);ctx.moveTo(a[0],a[1]);ctx.bezierCurveTo(b[0],b[1],c[0],c[1],d[0],d[1]);}ctx.stroke();
  [[.3,.26,'#ff4a6a'],[.6,.24,'#4de0a0'],[.45,.42,'#ffb43a']].forEach((b,k)=>{const p=q(b[0],b[1]),on=run&&((Math.floor(clock*7)+k+n)%3)===0;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(p[0]+1,p[1]+1,3.8,2.2,0,0,6.3);ctx.fill();ctx.fillStyle='#f4f4f8';ctx.beginPath();ctx.ellipse(p[0],p[1]-1,3.6,2.1,0,0,6.3);ctx.fill();ctx.fillStyle=on?'#fff7a0':b[2];ctx.beginPath();ctx.ellipse(p[0],p[1]-2.2,2.5,1.5,0,0,6.3);ctx.fill();});
  line(q(.12,.62),q(.26,.78),'#e8506a',1.8);line(q(.76,.62),q(.64,.78),'#e8506a',1.8);
  line(q(.24,.84),q(.41,.92),'#fff',2.2);line(q(.66,.84),q(.51,.92),'#fff',2.2);
  if(run){const p=q(.45+Math.sin(clock*5+n)*.26,.5+Math.sin(clock*3.1+n*2)*.3);ctx.fillStyle='#f2f5fa';ctx.beginPath();ctx.arc(p[0],p[1]-1,1.7,0,6.3);ctx.fill();}
  poly([q(.1,.05),q(.34,.05),q(.6,.95),q(.36,.95)],'rgba(255,255,255,.09)');
  line(q(0,0),q(0,1),tr,t>=2?2.4:1.6);line(q(1,0),q(1,1),tr,t>=2?2.4:1.6);
  // pokončna omarica z rezultatom
  lb(x-.02,y-.1,w+.04,.17,.76,1.4,shade(art,.8));
  const f=y+.072;
  if(t>=1)poly([P(x-.02,f,.76),P(x+w+.02,f,.76),P(x+w+.02,f,1.4),P(x-.02,f,1.4)],'rgba(0,0,0,0)',tr,t>=2?2.2:1.2);
  if(t>=3){lb(x+.06,y-.08,w-.12,.13,1.4,1.52,t===4?dk('#101630'):'#4a1f66');for(let k=0;k<4;k++){const o=P(x+.12+k*.115,y+.055,1.46);ctx.fillStyle=((Math.floor(clock*6)+k+n)&1)?led(k*80,65):'#fff';ctx.beginPath();ctx.arc(o[0],o[1],1.7,0,6.3);ctx.fill();}}
  if(t===4){const o=P(x+w/2,y,1.7);gem(o[0],o[1]+Math.sin(clock*2+n)*1.2,4.5);}
  poly([P(x+.02,f,.98),P(x+w-.02,f,.98),P(x+w-.02,f,1.36),P(x+.02,f,1.36)],run?hue(clock*70+n*60,48):shade(art,1.15));
  onWall(x+w/2,f,1.19,()=>{ctx.fillStyle='#ffe28a';ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,o=k&1?2:4.8;ctx.lineTo(Math.cos(a)*o,Math.sin(a)*o);}ctx.closePath();ctx.fill();});
  poly([P(x+.04,f,.82),P(x+w-.04,f,.82),P(x+w-.04,f,.95),P(x+.04,f,.95)],'#120d14');
  onWall(x+w/2,f,.885,()=>{ctx.fillStyle='#ff9a2a';ctx.font='800 4px ui-monospace,monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(run?String(10000+Math.floor(clock*37+n*911)%9999*10).slice(0,5):'00000',0,.2);});
}
function roomPinball(i,sl,r){
  const n=cap(i),L=layers();
  for(let k=0;k<n;k++){
    const a=k<3,x=sl.x+.4+(k%3)*1.2,y=sl.y+(a?.32:2.2);
    L.add((a?0:100)+x,()=>pinball(x,y,k,r.running&&k<r.riders.length));
    L.add((a?50:150)+x,()=>player(i,k,x+.29,y+1.34,0,-1));
  }
  L.draw();
}
function roomPoker(i,sl,r){
  const cx=sl.cx,cy=sl.cy+.05,rx=1.28,ry=.8,L=layers(),n=cap(i),run=r.running;
  const at=k=>{const a=-Math.PI/2+(k+1)*Math.PI/5;return [Math.cos(a),Math.sin(a)];};
  L.add(-9,()=>worker(cx,cy-ry-.22,0,1));
  [4,0,8,2,6,1,7,3,5].slice(0,n).forEach((p,k)=>{
    const d=at(p),x=cx+d[0]*(rx+.36),y=cy+d[1]*(ry+.42),fr=d[0]/rx+d[1]/ry>0;
    L.add((fr?100:0)+x+y,()=>chairAt(i,k,x,y,-d[0]*.8,-d[1],'#7a2636'));
  });
  L.add(50,()=>{
    oval(cx+.12,cy+.12,0,rx+.05,ry+.05,'rgba(10,12,30,.3)');
    oval(cx,cy,.02,.62,.34,'#241a1e');for(let k=0;k<6;k++)oval(cx,cy,.05+k*.06,.5,.26,'#2e2126');
    const t=_t,tr=trimNow();
    if(t>=3)oval(cx,cy,.03,rx+.12,ry+.12,t===4?'rgba(110,225,255,.3)':'rgba(255,190,90,.28)');
    for(let k=0;k<4;k++)oval(cx,cy,.36+k*.035,rx,ry,dk4(t,RIM));
    if(t>=2)oval(cx,cy,.4,rx+.01,ry+.01,null,t===4?led(0):tr,2.4);
    oval(cx,cy,.5,rx,ry,dk4(t,RIMT),t?tr:'rgba(255,255,255,.18)',t>=2?2:1);
    oval(cx,cy,.505,rx-.13,ry-.13,dk4(t,FELT),t>=2?tr:'#123f28',t>=2?2:1.4);
    if(t>=2)for(let k=0;k<9;k++){const d=at(k),q=P(cx+d[0]*(rx-.065),cy+d[1]*(ry-.065),.51);ctx.fillStyle='#15151c';ctx.beginPath();ctx.ellipse(q[0],q[1],2.4,1.3,0,0,6.3);ctx.fill();ctx.strokeStyle=tr;ctx.lineWidth=.8;ctx.stroke();}
    oval(cx,cy,.507,rx-.4,ry-.33,null,'rgba(255,255,255,.35)',1);
    lb(cx-.26,cy-ry+.17,.52,.1,.5,.56,'#2a1a14');
    ['#e8334a','#3ab0ff','#ffd34a','#4de06a','#f4f4f4'].forEach((c,k)=>lb(cx-.24+k*.1,cy-ry+.18,.07,.07,.56,.6,c));
    for(let k=0;k<5;k++)playCard(cx-.36+k*.18,cy-.03,.51,k%2===0);
    if(t>=3){const q=P(cx+.75,cy+.1,.51);t===4?gem(q[0],q[1],5):chipLogo(q[0],q[1],5);const u=P(cx-.75,cy+.1,.51);t===4?gem(u[0],u[1],5):chipLogo(u[0],u[1],5);}
    if(run){const o=.05*Math.sin(clock*3);coinStack(cx-.1,cy+.24+o,.51);coinStack(cx+.08,cy+.28,.51);coinStack(cx+.22,cy+.2-o,.51);}
    for(let k=0;k<9;k++){const d=at(k),x=cx+d[0]*(rx-.3),y=cy+d[1]*(ry-.24);if([4,0,8,2,6,1,7,3,5].indexOf(k)<r.riders.length){playCard(x-.05,y,.51,k&1);playCard(x+.06,y+.02,.512,!(k&1));}}
  });
  L.draw();
}
function roomRoulette(i,sl,r){
  const x=sl.x,y=sl.y,run=r.running,L=layers(),n=cap(i);
  const x0=x+.5,x1=x+3.4,y0=y+1.4,y1=y+2.45,wx=x+1.06,wy=y+1.92;
  L.add(-9,()=>worker(x+1.5,y+1.08,0,1));
  const seats=[];for(let k=0;k<5;k++)seats.push([.8+k*.62,2.86,0,-1,1]);
  seats.push([3.78,1.92,-1,0,1]);[2.15,2.72,3.28].forEach(a=>seats.push([a,.98,0,1,0]));
  seats.slice(0,n).forEach((s,k)=>L.add((s[4]?100:0)+s[0]+s[1],()=>stoolAt(i,k,x+s[0],y+s[1],s[2],s[3],'#5a3a9a')));
  L.add(50,()=>{
    castShadow(x0,y0,x1-x0,y1-y0,.8);
    lb(x0+.15,y0+.15,.5,y1-y0-.3,0,.42,'#3a2018');lb(x1-.65,y0+.15,.5,y1-y0-.3,0,.42,'#3a2018');
    const t=_t,tr=trimNow();
    if(t>=3)poly([P(x0-.1,y0-.1),P(x1+.1,y0-.1),P(x1+.1,y1+.1),P(x0-.1,y1+.1)],t===4?'rgba(110,225,255,.3)':'rgba(255,190,90,.28)');
    lb(x0,y0,x1-x0,y1-y0,.38,.52,t===1?'#6a3a22':dk4(t,RIMT));
    poly([P(x0+.08,y0+.08,.525),P(x1-.08,y0+.08,.525),P(x1-.08,y1-.08,.525),P(x0+.08,y1-.08,.525)],dk4(t,FELT),t>=1?tr:null,t>=2?2:1);
    if(t>=2){const c=t===4?led(0):tr;line(P(x0,y1,.42),P(x1,y1,.42),c,2.4);line(P(x1,y0,.42),P(x1,y1,.42),c,2.4);}
    // polja za stave
    const gx=x+1.78,gw=.128,gy=y+1.56,gh=.17;
    poly([P(gx-.13,gy,.527),P(gx,gy,.527),P(gx,gy+gh*3,.527),P(gx-.13,gy+gh*3,.527)],'#23a35c','rgba(255,255,255,.7)',.6);
    for(let a=0;a<11;a++)for(let b=0;b<3;b++)poly([P(gx+a*gw,gy+b*gh,.527),P(gx+a*gw+gw,gy+b*gh,.527),P(gx+a*gw+gw,gy+b*gh+gh,.527),P(gx+a*gw,gy+b*gh+gh,.527)],(a+b)&1?'#c4202e':'#17171c','rgba(255,255,255,.55)',.5);
    for(let a=0;a<4;a++)poly([P(gx+a*.352,gy+gh*3,.527),P(gx+a*.352+.352,gy+gh*3,.527),P(gx+a*.352+.352,gy+gh*3+.16,.527),P(gx+a*.352,gy+gh*3+.16,.527)],a===1?'#c4202e':a===2?'#17171c':dk4(t,FELT),'rgba(255,255,255,.55)',.5);
    for(let k=0;k<Math.min(7,r.riders.length);k++)coinStack(gx+.1+(k*.37)%1.3,gy+.08+(k*.23)%.6,.53);
  });
  // kolo
  L.add(51,()=>{const t=_t,tr=trimNow();
    for(let k=0;k<4;k++)oval(wx,wy,.52+k*.035,.46,.46,dk4(t,RIM));
    if(t>=3)oval(wx,wy,.57,.47,.47,null,led(90),2.2);
    oval(wx,wy,.66,.46,.46,t===1?'#8a4a24':dk4(t,RIMT),tr,t>=2?2.4:1.2);
    const rot=spin[i].a;
    for(let k=0;k<18;k++){const a=rot+k*Math.PI/9,b=a+Math.PI/9,p=(t,q)=>P(wx+Math.cos(t)*q,wy+Math.sin(t)*q,.655);poly([p(a,.37),p(b,.37),p(b,.24),p(a,.24)],k===0?'#1f9a4a':k&1?'#c4202e':'#17171c');}
    oval(wx,wy,.65,.24,.24,'#a8652a','#e0b04e',1);
    for(let k=0;k<2;k++){const a=rot+k*Math.PI/2;line(P(wx+Math.cos(a)*.17,wy+Math.sin(a)*.17,.68),P(wx-Math.cos(a)*.17,wy-Math.sin(a)*.17,.68),'#f2cf6a',1.8);}
    const h=P(wx,wy,.76);line(P(wx,wy,.66),h,'#e0b04e',3);ctx.fillStyle='#fff0b8';ctx.beginPath();ctx.arc(h[0],h[1],2.4,0,6.3);ctx.fill();
    const a=spin[i].b,q=spin[i].br,b=P(wx+Math.cos(a)*q,wy+Math.sin(a)*q,.69);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b[0],b[1],1.9,0,6.3);ctx.fill();
  });
  if(_t>=2)L.add(-20,()=>{ // tabla z zadnjimi številkami
    const a=x+2.75,b=y+.3,tr=trimNow(),m=Math.floor(clock/8);line(P(a+.3,b,0),P(a+.3,b,.9),tr,3);lb(a,b-.05,.62,.1,.85,1.45,'#14141c');
    poly([P(a,b+.055,.85),P(a+.62,b+.055,.85),P(a+.62,b+.055,1.45),P(a,b+.055,1.45)],'#0d0d14',_t>=3?led(40):tr,2);
    for(let k=0;k<3;k++){const v=((m-k)*17+5)%37;onWall(a+.31,b+.06,1.33-k*.18,()=>{ctx.fillStyle=v===0?'#3fd070':v&1?'#ff5a66':'#f4f4f8';ctx.font='900 '+(k?4.4:6)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(v),0,0);});}
  });
  L.draw(k=>!PART||PART===(k<51?1:k>51?3:2));
}
function roomBlackjack(i,sl,r){
  const n=cap(i),L=layers();
  [[1.02,.92],[2.95,.92],[2.0,2.62]].slice(0,Math.ceil(n/3)).forEach((t,q)=>{
    const cx=sl.x+t[0],cy=sl.y+t[1],R=.74,b=q*10;
    L.add(b,()=>worker(cx,cy-.26,0,1));
    L.add(b+1,()=>{
      oval(cx+.1,cy+.1,0,R,R,'rgba(10,12,30,.3)',null,0,0,Math.PI);
      lb(cx-.2,cy+.06,.4,.3,0,.4,'#2a1c18');
      for(let k=0;k<4;k++)oval(cx,cy,.36+k*.035,R,R,dk4(_t,RIM),null,0,0,Math.PI);
      if(_t>=2)oval(cx,cy,.4,R+.01,R+.01,null,_t===4?led(q*90):trimNow(),2.2,0,Math.PI);
      if(_t>=3)oval(cx,cy,.02,R+.1,R+.1,_t===4?'rgba(110,225,255,.28)':'rgba(255,190,90,.26)',null,0,0,Math.PI);
      oval(cx,cy,.5,R,R,dk4(_t,RIMT),_t?trimNow():'rgba(255,255,255,.2)',_t>=2?2:1,0,Math.PI);
      oval(cx,cy+.05,.505,R-.12,R-.14,['#5a7486','#155a96','#0f4f8e','#8a1f3e',dk('#142a66')][_t],'rgba(0,0,0,.3)',1,0,Math.PI);
      oval(cx,cy+.05,.507,R-.36,R-.38,null,'rgba(255,226,138,.75)',1.2,0,Math.PI);
      lb(cx-.2,cy+.07,.4,.09,.5,.55,'#221510');['#e8334a','#ffd34a','#4de06a','#f4f4f4'].forEach((c,k)=>lb(cx-.18+k*.095,cy+.08,.07,.06,.55,.59,c));
      if(_t>=3){const e=P(cx,cy+.47,.51);_t===4?gem(e[0],e[1],3.6):chipLogo(e[0],e[1],3.6);}
      playCard(cx-.07,cy+.27,.51,true);playCard(cx+.07,cy+.27,.51,false);
      for(let k=0;k<3;k++){if(q*3+k>=r.riders.length)continue;const a=Math.PI*(.5+(k?(k===1?.31:-.31):0)),x=cx+Math.cos(a)*.52,y=cy+Math.sin(a)*.5;playCard(x-.04,y,.51,k&1);playCard(x+.06,y+.02,.512,!(k&1));}
    });
    for(let k=0;k<3;k++){if(q*3+k>=n)continue;
      const a=Math.PI*(.5+(k?(k===1?.31:-.31):0)),x=cx+Math.cos(a)*1.02,y=cy+Math.sin(a)*1.02;
      L.add(b+2+(x+y-sl.x-sl.y)/10,()=>chairAt(i,q*3+k,x,y,-Math.cos(a)*.6,-1,'#23507e'));}
  });
  L.draw();
}
function roomVip(i,sl,r){
  const x=sl.x,y=sl.y,n=cap(i),L=layers(),t=_t,tr=trimNow(),C=['#77727a','#8a2438','#9a1f38','#5e2a90',dk('#222c58')][t],sofa=(a,b,w,d)=>{castShadow(a,b,w,d,.6);lb(a,b,w,d,.05,.3,C);if(t>=2){line(P(a,b+d,.08),P(a+w,b+d,.08),t===4?led(0):tr,2);line(P(a+w,b,.08),P(a+w,b+d,.08),t===4?led(0):tr,2);}};
  if(t>=1)poly([P(x+1.15,y+1.15),P(x+3.6,y+1.15),P(x+3.6,y+3.6),P(x+1.15,y+3.6)],t===4?dk('#141a3a'):t===3?'#3a1656':'#5a1626',tr,2);
  if(t>=1)poly([P(x+1.3,y+1.3),P(x+3.45,y+1.3),P(x+3.45,y+3.45),P(x+1.3,y+3.45)],t===4?dk('#1b2450'):t===3?'#4c1f70':'#6e1d30','rgba(255,255,255,.25)',1);
  if(t>=3)for(let k=0;k<3;k++){const o=[[1.6,1.6],[3.15,1.6],[3.15,3.15]][k],e=P(x+o[0],y+o[1]);t===4?gem(e[0],e[1],4):chipLogo(e[0],e[1],4);}
  // zofa ob steni
  sofa(x+.3,y+.25,3.45,.72);
  lb(x+.3,y+.25,3.45,.17,.3,.74,shade(C,1.1));if(t>=2)line(P(x+.3,y+.42,.74),P(x+3.75,y+.42,.74),tr,2.4);
  if(t>=3)for(let k=0;k<13;k++){const e=P(x+.45+k*.255,y+.425,k&1?.6:.48);ctx.fillStyle=tr;ctx.beginPath();ctx.arc(e[0],e[1],1.1,0,6.3);ctx.fill();}
  for(let k=1;k<4;k++){const a=x+.35+k*.84;line(P(a,y+.42,.31),P(a,y+.97,.31),'rgba(0,0,0,.35)',1);line(P(a,y+.425,.32),P(a,y+.425,.7),'rgba(0,0,0,.3)',1);}
  for(let k=0;k<4;k++)if(k<n)player(i,k,x+.8+k*.82,y+.68,0,1,.31);
  lb(x+3.62,y+.25,.15,.74,.05,.48,shade(C,.9));
  // zofa ob strani
  sofa(x+.3,y+1.2,.72,2.25);
  lb(x+.3,y+1.2,.17,2.25,.3,.74,shade(C,1.1));if(t>=2)line(P(x+.47,y+1.2,.74),P(x+.47,y+3.45,.74),tr,2.4);
  [1.95,2.7].forEach(a=>line(P(x+.47,y+a,.31),P(x+1.02,y+a,.31),'rgba(0,0,0,.35)',1));
  for(let k=4;k<7;k++)if(k<n)player(i,k,x+.72,y+1.58+(k-4)*.74,1,0,.31);
  lb(x+.3,y+3.42,.74,.15,.05,.48,shade(C,.95));
  // mizica s šampanjcem
  const cx=x+2.4,cy=y+2.35;
  oval(cx+.08,cy+.08,.01,.6,.6,'rgba(10,8,14,.35)');cyl(cx,cy,.13,0,.3,'#c79a3e');
  oval(cx,cy,.3,.58,.58,shade(tr,.75));oval(cx,cy,.34,.58,.58,['#a08a70','#d9b07a','#f3ece0','#f3ece0',dk('#dff6ff')][t],tr,t>=2?2.2:1.2);
  oval(cx-.1,cy-.05,.342,.34,.2,'rgba(160,150,140,.18)');
  if(t>=1)cyl(cx-.08,cy-.08,.12,.34,.52,t>=2?tr:'#c9ced8');
  if(t>=1){const b=P(cx-.06,cy-.08,.52);ctx.save();ctx.translate(b[0],b[1]);ctx.rotate(.3);ctx.fillStyle='#1f5a34';ctx.fillRect(-2,-8,4,8);ctx.fillRect(-1,-12,2,4);ctx.fillStyle='#ffd34a';ctx.fillRect(-1.3,-13,2.6,2.6);ctx.restore();}
  [[.28,.05],[.1,.3],[-.32,.2]].forEach(g=>{const b=P(cx+g[0],cy+g[1],.34);line(b,[b[0],b[1]-4],'rgba(255,255,255,.8)',1);ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.ellipse(b[0],b[1]-6.5,1.7,3,0,0,6.3);ctx.fill();});
  // stoječa svetilka
  if(t===4)for(let a=0;a<3;a++)for(let k=0;k<3-a;k++){const q=P(cx+.3-(2-a)*.06+k*.12,cy-.2,.34+a*.17);ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.ellipse(q[0],q[1]-4,1.9,2.8,0,0,6.3);ctx.fill();}
  if(t>=1){const a=P(x+3.55,y+1.35,0),b=P(x+3.55,y+1.35,1.25);ctx.fillStyle='#8a6a2a';ctx.beginPath();ctx.ellipse(a[0],a[1],6,3,0,0,6.3);ctx.fill();line(a,b,'#d8b24a',2.2);ctx.fillStyle='rgba(255,220,140,.25)';ctx.beginPath();ctx.arc(b[0],b[1],16,0,6.3);ctx.fill();ctx.fillStyle='#ffe9b0';ctx.beginPath();ctx.moveTo(b[0]-5,b[1]-7);ctx.lineTo(b[0]+5,b[1]-7);ctx.lineTo(b[0]+8,b[1]+4);ctx.lineTo(b[0]-8,b[1]+4);ctx.closePath();ctx.fill();}
  L.draw();
}
// obraz kolesa se nariše enkrat na izgled, nato se samo vrti
const JR=24,jface={};
function jackFace(){
  const id=_t+'_'+_v;if(jface.id===id)return jface.cv;
  const t=_t,s=4,N=(JR+1)*2*s,c=document.createElement('canvas');c.width=c.height=N;
  const g=c.getContext('2d');g.setTransform(s,0,0,s,N/2,N/2);
  const C=[['#8a5a48','#d8cbb0','#6f7680','#d8cbb0','#75805e','#d8cbb0'],['#c4202e','#f7edd0','#1f5fa8','#f2b92e','#1f8a4a','#f7edd0'],['#c4202e','#f7edd0','#1f5fa8','#f2b92e','#1f8a4a','#f7edd0'],['#6a2fa0','#ffe28a','#b3204a','#f7edd0','#3a2f9a','#ffe28a'],[dk('#17489a'),dk('#dff6ff'),dk('#2a2f6a'),dk('#8fe4f4'),'#5a3ab0',dk('#dff6ff')]][t],T=['10','2','25','5','50','1'];
  for(let k=0;k<12;k++){const a=k*Math.PI/6;g.fillStyle=C[k%6];g.beginPath();g.moveTo(0,0);g.arc(0,0,JR,a,a+Math.PI/6);g.closePath();g.fill();
    g.save();g.rotate(a+Math.PI/12);g.fillStyle=k%2?'#2a1a14':'#fff';g.font='800 5.5px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(k===0?'★':T[k%6],JR*.76,0);g.restore();}
  g.strokeStyle='rgba(90,50,10,.7)';g.lineWidth=.6;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*JR,Math.sin(a)*JR);g.stroke();}
  jface.id=id;return jface.cv=c;
}
// glavna nagrada: legendarni avto se počasi vrti na podstavku, v vsakem svetu drug
const PRIZE=[.98,.96];
const prizePix={};
function drawPrize(x,y){fixed(prizePix,S.world+'|'+Math.round(clock*12),x,y,-46,-52,46,30,()=>prizeArt(x,y));}
function prizeArt(x,y){
  const o=LEG[(S.world-1)%LEG.length],s=.84;
  const p=P(x,y,.16),g=ctx.createRadialGradient(0,0,3,0,0,30);g.addColorStop(0,'rgba(255,246,200,.55)');g.addColorStop(1,'rgba(255,246,200,0)');
  ctx.save();ctx.translate(p[0],p[1]);ctx.save();ctx.scale(1,.5);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,30,0,6.3);ctx.fill();ctx.restore();
  ctx.scale(s,s);drawCar({x:0,y:0,a:clock*.35,k:o.k,col:o.rainbow?hexHue(clock*40):o.col,acc:o.acc,brake:false,state:'parked'});ctx.restore();
}
function prizeSign(x,y){ // tablica pred avtom, čez vrv
  const b=P(x+.62,y+.72,.12);ctx.save();ctx.translate(b[0],b[1]);ctx.fillStyle='#15151c';rr(-15,-12,30,12,3);ctx.fill();ctx.strokeStyle='#f2cf6a';ctx.lineWidth=1.2;ctx.stroke();
  ctx.fillStyle='#ffe28a';ctx.font='900 8.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('WIN ME',0,-5.7,27);ctx.restore();
}
function roomJackpot(i,sl,r){
  const x=sl.x,y=sl.y,run=r.running,n=cap(i),R=JR,wz=1.2,wy=y+.62,cx=x+2.88,t=_t,tr=trimNow();
  if(!PART||PART===1){
  // oder
  castShadow(x+1.98,y+.2,1.86,.95,.3);lb(x+1.98,y+.2,1.86,.95,0,.2,['#7a6650','#7a1a2c','#7a1a2c','#4a1f70',dk('#1a2248')][t]);
  poly([P(x+1.98,y+1.155,.06),P(x+3.84,y+1.155,.06),P(x+3.84,y+1.155,.14),P(x+1.98,y+1.155,.14)],t===4?led(0):tr);
  if(t>=3)[2,3.58].forEach(a=>{lb(x+a,y+.3,.24,.24,.2,1.15,t===4?dk('#242e60'):'#6a3496');for(let k=0;k<4;k++){const e=P(x+a+.12,y+.545,.35+k*.22);ctx.fillStyle=((Math.floor(clock*5)+k)&1)?'#fffbd0':tr;ctx.beginPath();ctx.arc(e[0],e[1],1.8,0,6.3);ctx.fill();}const g=P(x+a+.12,y+.42,1.3);t===4?gem(g[0],g[1],5):chipLogo(g[0],g[1],5);});
  // podstavek za nagradni avto
  const px=x+PRIZE[0],py=y+PRIZE[1],q0=['#7a6650','#8a1f30','#8a1f30','#4a1f70',dk('#1a2248')][t];
  oval(px+.12,py+.12,0,.92,.92,'rgba(8,10,24,.28)');for(let z=0;z<=5;z++)oval(px,py,z*.032,.86,.86,z<5?shade(q0,.62+z*.04):q0);
  oval(px,py,.16,.86,.86,null,t===4?led(0):tr,2.4);oval(px,py,.16,.66,.66,shade(q0,1.25),shade(tr,.8),1);
  // stojalo
  [-.45,.45].forEach(o=>line(P(cx+o,wy,.2),P(cx+o*.12,wy,wz),shade(tr,.7),5));
  lb(cx-.6,wy-.12,1.2,.24,.2,.28,'#a87a26');
  }
  if(!PART||PART===2){
  drawPrize(x+PRIZE[0],y+PRIZE[1]);
  // kolo v ravnini stene
  if(t===4)onWall(cx,wy-.14,wz,()=>{ctx.fillStyle='rgba(150,235,255,.2)';for(let k=0;k<12;k++){const a=k*Math.PI/6+clock*.4;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R+12,a,a+.24);ctx.closePath();ctx.fill();}});
  onWall(cx+.1,wy-.1,wz,()=>{ctx.fillStyle=shade(tr,.5);ctx.beginPath();ctx.arc(0,0,R+3,0,6.3);ctx.fill();});
  onWall(cx,wy,wz,()=>{
    ctx.fillStyle=tr;ctx.beginPath();ctx.arc(0,0,R+3,0,6.3);ctx.fill();
    ctx.save();ctx.rotate(spin[i].a);ctx.drawImage(jackFace(),-R-1,-R-1,R*2+2,R*2+2);ctx.restore();
    if(t)for(let k=0;k<16;k++){const a=k*Math.PI/8;ctx.fillStyle=t===4?((k+Math.floor(clock*4))%4?led(k*22,65):'#fff'):((k+Math.floor(clock*3))&1)?'#fffbd0':'#b8761e';ctx.beginPath();ctx.arc(Math.cos(a)*(R+1.5),Math.sin(a)*(R+1.5),1.2,0,6.3);ctx.fill();}
    ctx.fillStyle='#b8862a';ctx.beginPath();ctx.arc(0,0,6,0,6.3);ctx.fill();ctx.fillStyle='#ffe28a';ctx.beginPath();ctx.arc(0,0,3.8,0,6.3);ctx.fill();
    ctx.fillStyle='#fff';ctx.strokeStyle='#8a1a28';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,-R+4);ctx.lineTo(-4,-R-6);ctx.lineTo(4,-R-6);ctx.closePath();ctx.fill();ctx.stroke();
  });
  }
  if(PART&&PART!==3)return;
  // nagradno zlato in voditelj
  [[2.2,.95],[2.4,1.02],[2.18,1.06]].forEach((c,k)=>{for(let z=0;z<1+t*2-k;z++){oval(x+c[0],y+c[1],.21+z*.06,.12,.12,z&1?'#ffe07a':'#dca22a','rgba(120,70,10,.4)',.6);}});
  person(x+3.62,y+1.02,Object.assign({col:'#c4262e',vest:'#e0b04e',pants:'#15151c',skin:'#ffd9b3',hair:'#1a1a1a',z:.2,reach:run},look(0,1)));
  // ograja in gledalci v dveh vrstah
  for(let k=0;k<5;k++){const a=P(x+.4+k*.8,y+1.88,0),b=P(x+.4+k*.8,y+1.88,.5);line(a,b,'#d8b24a',2.6);if(k){const c=P(x+.4+(k-1)*.8,y+1.88,.46);ctx.strokeStyle='#b81f2a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.quadraticCurveTo((c[0]+b[0])/2,(c[1]+b[1])/2+6,b[0],b[1]+1);ctx.stroke();}}
  prizeSign(x+PRIZE[0],y+PRIZE[1]);
  for(let k=0;k<n;k++){const a=k<5;player(i,k,x+(a?.62+k*.68:.35+(k-5)*.66),y+(a?2.32:3.08),0,-1);}
}
