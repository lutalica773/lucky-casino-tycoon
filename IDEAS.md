# Ideje

## Lestvica najboljših igralcev (na čakanju)
- Brez strežnika: igralec v igri pritisne "Copy my score" (vzdevek, svet, level) in rezultat prilepi na Discord.
- Razvijalci rezultate redno vpišemo v javno datoteko, igra jo prebere in igralce razvrsti od najboljšega navzdol.
- Rezultat je mogoče ponarediti, zato pri najboljših zahtevamo posnetek zaslona.
- Po objavi na Google Play: njihova brezplačna lestvica, ki se posodablja sama.

## Black Emperor, ultra legendarni avto (na čakanju)
- Črn z oranžnima progama, nizek in zaobljen. Model je že v `game/p2.js` (`HERO[21]` in `BUG`), v igri pa še ni.
- Za vklop se na seznam `LEG` pred avto `matador` doda:
  `{id:'emperor',n:'Black Emperor',k:21,col:'#23262d',acc:'#ff6a1a',m:6.5,u:1,t:'Sixteen cylinders and nobody has seen it slow down.'},`
