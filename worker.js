import QR from 'qrcode'
const quiz="#Perde açılıyor\nHababam Sınıfı romanının yazarı kim?|Rıfat Ilgaz|Aziz Nesin|Yaşar Kemal|Orhan Kemal\nG.O.R.A.’da Arif’in mesleği ne?|Halı satıcısı|Taksici|Berber|Aşçı\nInception filmini kim yönetti?|Christopher Nolan|Ridley Scott|Guy Ritchie|James Cameron\nFriends dizisinde Joey ne iş yapar?|Oyuncu|Şef|Doktor|Mimar\nOscar kazanan ilk İngilizce dışı En İyi Film hangisi?|Parazit|Roma|Amélie|Hayat Güzeldir\nAvrupa Yakası’nda Aslı’nın ağabeyi kim?|Volkan|Burhan|Cem|Tanrıverdi\nYüzüklerin Efendisi’nde yüzük nerede dövüldü?|Hüküm Dağı|Erebor|Moria|Ayrıkvadi\nLeyla ile Mecnun’da mahallenin bakkalı kim?|Erdal|İsmail|Yavuz|İskender\n#Dünya turu\nKanada’nın başkenti neresi?|Ottawa|Toronto|Montreal|Vancouver\nHangi ülkenin kara komşusu yok?|İzlanda|Portekiz|Katar|Danimarka\nPetra antik kenti nerede?|Ürdün|Mısır|Fas|Lübnan\nHangi şehir daha kuzeyde?|Roma|İstanbul|Madrid|Atina\nTuna Nehri hangi denize dökülür?|Karadeniz|Adriyatik|Ege|Baltık\nHangisi bir ada ülkesi?|Madagaskar|Kenya|Gabon|Gana\nMachu Picchu hangi ülkede?|Peru|Şili|Meksika|Arjantin\nTürkiye’nin yüzölçümü en büyük ili hangisi?|Konya|Sivas|Ankara|Erzurum\n#Ses aç\nTürkiye Eurovision’u hangi sanatçıyla kazandı?|Sertab Erener|Şebnem Ferah|Hadise|Candan Erçetin\nBohemian Rhapsody hangi grubun şarkısı?|Queen|ABBA|Muse|U2\nMFÖ’nün F’si kim?|Fuat Güner|Feridun Düzağaç|Fikret Kızılok|Fatih Erkoç\nDört Mevsim’i kim besteledi?|Vivaldi|Mozart|Chopin|Bach\nStandart gitarda kaç tel vardır?|6|4|5|7\nŞımarık hangi Tarkan albümünde?|Ölürüm Sana|Karma|Dudu|Aacayipsin\nHangi grup Liverpool’da kuruldu?|The Beatles|Metallica|Nirvana|Oasis\nPiyanoda bir oktavda kaç siyah tuş var?|5|6|7|8\n#Bilim molası\nHangi gezegenin bir günü bir yılından uzundur?|Venüs|Dünya|Mars|Jüpiter\nAhtapotun kaç kalbi vardır?|3|1|2|4\nAu hangi elementin simgesi?|Altın|Gümüş|Alüminyum|Argon\nİnsan vücudundaki en küçük kemik nerede?|Kulak|El|Burun|Ayak\nIşık yılı neyi ölçer?|Uzaklık|Zaman|Hız|Enerji\nHangi hayvan memelidir?|Yunus|Penguen|Köpekbalığı|Timsah\nAtmosferimizde en bol bulunan gaz hangisi?|Azot|Oksijen|Helyum|Hidrojen\nElektrik direncinin birimi nedir?|Ohm|Watt|Volt|Amper\n#Tribün\nVoleybolda bir takım sahada kaç kişiyle oynar?|6|5|7|8\n2002 Dünya Kupası’nı hangi ülke kazandı?|Brezilya|Almanya|Fransa|İtalya\nWimbledon hangi zeminde oynanır?|Çim|Toprak|Beton|Parke\nMaraton kaç kilometredir?|42,195|40,125|41,500|43,250\nBasketbolda FIBA maçları normal sürede kaç dakika?|40|48|36|60\nOlimpiyat bayrağında kaç halka vardır?|5|4|6|7\nSatrançta her oyuncu kaç taşla başlar?|16|12|14|18\nFormula 1’de damalı bayrak neyi bildirir?|Bitiş|Ceza|Tehlike|Yol verme\n#Sofrada\nGuacamole’nin ana malzemesi nedir?|Avokado|Nohut|Patlıcan|Kabak\nTiramisu için geleneksel olarak hangi peynir kullanılır?|Mascarpone|Ricotta|Mozzarella|Parmesan\nSafran bitkinin hangi kısmından elde edilir?|Çiçek|Kök|Yaprak|Kabuk\nHumusun temel bakliyatı hangisi?|Nohut|Mercimek|Fasulye|Bakla\nPaella hangi ülkenin yemeği?|İspanya|Fransa|İtalya|Portekiz\nMiso geleneksel olarak hangi baklagilden yapılır?|Soya|Bezelye|Barbunya|Mercimek\nHangisi makarna çeşidi değildir?|Risotto|Fusilli|Penne|Farfalle\nEarl Grey çayına kokusunu ne verir?|Bergamot|Yasemin|Tarçın|Vanilya\n#Emoji\n🧊 🚢 💔|Titanik|Poseidon|Buz Devri|Avatar\n🐀 👨‍🍳 🇫🇷|Ratatuy|Şef|Garfield|Madagaskar\n👦 🏠 🪤 🎄|Evde Tek Başına|Kutup Ekspresi|Elf|Grinç\n🦁 👑 🌅|Aslan Kral|Orman Kitabı|Tarzan|Kral Şakir\n🚗 ⚡ 🕰️|Geleceğe Dönüş|Arabalar|Hızlı ve Öfkeli|Zamana Karşı\n🎈 🏠 👴|Yukarı Bak|Coco|Ters Yüz|Balon\n"
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},pick=a=>a[Math.floor(Math.random()*a.length)]
let bank={},cat
for(let l of quiz.trim().split(/\r?\n/)){
 if(l.startsWith('#'))bank[cat=l.slice(1)]=[]
 else if(l)bank[cat].push(l.split('|'))
}

for(const line of `#Perde açılıyor
Yeşilçam’da Şaban karakteriyle özdeşleşen oyuncu kimdir?|Kemal Sunal|Şener Şen|Tarık Akan|Zeki Alasya
Matrix’te Neo gerçeği öğrenmek için hangi renk hapı alır?|Kırmızı|Mavi|Yeşil|Sarı
Eşkıya filminde Şener Şen’in canlandırdığı karakterin adı nedir?|Baran|Cumali|Berfo|Haydar
Amélie’nin çalıştığı kafe hangi şehirdedir?|Paris|Brüksel|Lyon|Nice
Kürk Mantolu Madonna’nın yazarı kimdir?|Sabahattin Ali|Sait Faik Abasıyanık|Yusuf Atılgan|Orhan Kemal
#Dünya turu
Kapadokya’daki Derinkuyu Yeraltı Şehri hangi ilimizdedir?|Nevşehir|Niğde|Aksaray|Kayseri
İki kıtaya yayılan İstanbul’un Avrupa ve Asya yakalarını hangi boğaz ayırır?|İstanbul Boğazı|Çanakkale Boğazı|Cebelitarık Boğazı|Bering Boğazı
İsviçre’deki Matterhorn Dağı hangi ülkenin sınırında yer alır?|İtalya|Avusturya|Almanya|Fransa
Hangi başkent Tuna Nehri kıyısındadır?|Budapeşte|Prag|Varşova|Berlin
Dünyanın en büyük adası hangisidir?|Grönland|Yeni Gine|Borneo|Sumatra
#Ses aç
Piyanoda iki siyah tuşluk grubun hemen solundaki beyaz tuş hangi notadır?|Do|Fa|Sol|Si
Dudu albümü hangi sanatçıya aittir?|Tarkan|Kenan Doğulu|Mustafa Sandal|Serdar Ortaç
Hangisi üflemeli bir çalgıdır?|Obua|Viyola|Arp|Viyolonsel
Bohemian Rhapsody şarkısının sözlerini kim yazdı?|Freddie Mercury|Brian May|Roger Taylor|John Deacon
Müzikte sesin giderek güçlenmesine ne denir?|Crescendo|Adagio|Staccato|Pizzicato
#Bilim molası
Hangi gezegenin Büyük Kırmızı Leke adı verilen dev bir fırtınası vardır?|Jüpiter|Satürn|Mars|Uranüs
Deniz seviyesinde saf su kaç santigrat derecede donar?|0|4|10|−10
Kimyasal simgesi K olan element hangisidir?|Potasyum|Kalsiyum|Karbon|Kobalt
İnsan gözünde içeri giren ışık miktarını hangi renkli yapı ayarlar?|İris|Retina|Kornea|Göz merceği
Ses hangi ortamda yayılamaz?|Tam boşluk|Su|Çelik|Hava
#Tribün
Basketbolda başarılı bir serbest atış kaç sayıdır?|1|2|3|4
Teniste 40-40 durumuna ne denir?|Deuce|Ace|Love|Let
Futbolda bir oyuncu aynı maçta üç gol atarsa buna ne denir?|Hat-trick|Ofsayt|Röveşata|Korner
Futbolda penaltı noktası kale çizgisinden kaç metre uzaktadır?|11|9|10|12
Bisiklette Fransa Turu genel klasman lideri hangi renk mayoyu giyer?|Sarı|Yeşil|Beyaz|Mavi
#Sofrada
İncecik açılan baklava hamuru katlarına ne denir?|Yufka|Lavaş|Bazlama|Pide
Geleneksel pesto alla genovese sosunun ana yeşilliği hangisidir?|Fesleğen|Roka|Tere|Nane
Tahin hangi tohumdan yapılır?|Susam|Keten|Haşhaş|Ayçiçeği
Hangi baharat bir ağacın iç kabuğundan elde edilir?|Tarçın|Karabiber|Kimyon|Sumak
Japon mutfağında suşinin dışına sarılan kurutulmuş yosunun adı nedir?|Nori|Wasabi|Miso|Tofu
#Emoji
🦈 🌊 🏖️ 🚤|Jaws|Titanik|Kayıp Balık Nemo|Su Dünyası
🦖 🧬 🏝️ 🚙|Jurassic Park|King Kong|Godzilla|Buz Devri
👨‍🚀 🥔 🔴 🪐|Marslı|Yıldızlararası|Yerçekimi|Armageddon
🐼 🥋 🍜|Kung Fu Panda|Karate Kid|Madagaskar|Mulan
👴 💍 🌋 🧝|Yüzüklerin Efendisi|Harry Potter|Narnia Günlükleri|Oz Büyücüsü
🚢 🏴‍☠️ 🧭 💀|Karayip Korsanları|Titanik|Peter Pan|Moana
🐠 🔍 🌊 🇦🇺|Kayıp Balık Nemo|Küçük Deniz Kızı|Köpekbalığı Hikâyesi|Luca
👽 🚲 🌕 👦|E.T.|Uzay Yolu|Yıldız Savaşları|Avatar
📞 😱 🔪 👻|Çığlık|Halka|Testere|Altıncı His
🕶️ 💊 🔴 🔵 💻|Matrix|Başlangıç|Tron|Azınlık Raporu
👠 🎃 🕛 🏰|Külkedisi|Pamuk Prenses|Uyuyan Güzel|Güzel ve Çirkin
🏐 🏝️ 📦 ✈️|Yeni Hayat|Issız Adam|Kumsal|Terminal
🚂 ❄️ 🎅 🎟️|Kutup Ekspresi|Karlar Ülkesi|Evde Tek Başına|Buz Devri
🧹 🪄 ⚡ 👓|Harry Potter|Yüzüklerin Efendisi|Matilda|Fantastik Canavarlar`.split('\n')){
 if(line.startsWith('#'))cat=line.slice(1)
 else bank[cat].push(line.split('|'))
}
function repeats(r){
 return r.n>12||['snow','gift','dash','pairs','spy','sort'].includes(r.mode)?1:3
}
function finalPoints(r,base){
 const points=r.p.map(p=>base(p.i)+(p.i===r.first?200:0))
 const ranks=[...new Set(points)].sort((a,b)=>b-a)
 r.p.forEach((p,i)=>{
  p.gain=points[i]?Math.max(1,3-ranks.indexOf(points[i])):0
  p.steps+=p.gain
 })
}
function stage(r,s,d=0){if(s==='result'){
 const winner=r.p.find(p=>p.i===r.first)
 if(winner&&r.n<=12){winner.gain+=200;winner.score+=200}
 r.bonus=winner?winner.name+' +200'+(r.n>12?' final puanı':' puan'):''
}
r.order=[];r.s=s;r.rev++;r.start=Date.now();r.end=d?r.start+d*1000:0;r.a={}}
function icy(r){return r&&r.mode==='snow'&&r.s==='play'}
function prepareSnow(r){
 const people=r.p.map((p,j)=>{
  let a=2*Math.PI*j/r.p.length
  return {i:p.i,x:500+350*Math.cos(a),y:250+158*Math.sin(a),dx:0,dy:0,last:0,jump:0,hit:0,shot:0}
 })
 r.icefield={people,balls:[],time:r.start}
}
function moveSnow(r,now){
 if(!icy(r))return
 const f=r.icefield,stop=Math.min(now,r.end)
 if(stop-f.time>1500)f.time=stop-1500
 while(f.time<stop){
  let dt=Math.min(25,stop-f.time);f.time+=dt
  for(let p of f.people){
   if(f.time-p.last>460)continue
   p.x=Math.max(70,Math.min(930,p.x+p.dx*dt*.29))
   p.y=Math.max(76,Math.min(428,p.y+p.dy*dt*.29))
  }
  f.balls=f.balls.filter(b=>{
   b.x+=b.dx*dt*.68;b.y+=b.dy*dt*.68
   if(b.x<0||b.x>1000||b.y<0||b.y>500)return false
   for(let p of f.people){
    if(p.i===b.i||p.jump>f.time||p.hit>f.time)continue
    if(Math.hypot(p.x-b.x,p.y-b.y)<36){
     p.hit=f.time+650
     r.live[b.i]=Math.min(1000,(r.live[b.i]||0)+100)
     if(r.live[b.i]>=300)r.first??=b.i
     return false
    }
   }
   return true
  })
 }
}
function control(r,i,v){
 if(!icy(r)||!Array.isArray(v)||v.length!==6||!v.every(Number.isFinite))return
 const now=Date.now(),f=r.icefield,p=f.people.find(x=>x.i===i)
 if(!p||now>=r.end)return
 moveSnow(r,now)
 let [x,y,ax,ay,fire,jump]=v
 let n=Math.max(1,Math.hypot(x,y))
 p.dx=x/n;p.dy=y/n;p.last=now
 if(jump&&now>=p.jump+1200)p.jump=now+650
 if(fire&&now>=p.shot+650){
  if(Math.hypot(ax,ay)<.15){
   const distance=q=>Math.hypot(q.x-p.x,q.y-p.y)
   const target=f.people.filter(q=>q!==p).sort((a,b)=>distance(a)-distance(b))[0]
   ax=target.x-p.x;ay=target.y-p.y
  }
  n=Math.hypot(ax,ay)||1
  f.balls.push({i,born:now,x:p.x,y:p.y,dx:ax/n,dy:ay/n})
  p.shot=now;p.throwX=ax/n;p.throwY=ay/n
 }
}
function iceFrame(r){
 const f=r.icefield,now=Date.now()
 return {at:now,players:f.people.map(p=>[p.i,Math.round(p.x),Math.round(p.y),p.jump-now,p.hit-now,r.live[p.i]||0,p.shot+650-now,p.jump+1200-now,p.throwX||0,p.throwY||0]),balls:f.balls.map(b=>[Math.round(b.x),Math.round(b.y),b.i,Math.round(Math.atan2(b.dy,b.dx)*57.296),b.born])}
}

const partyModes=['gift','dash','bluff','spy']
const challenges=[
 ['Hangi hayvanın parmak izleri insanınkine çok benzer?','Koala','Panda','Lemur','Tembel hayvan'],
 ['Bir salyangozun hareket ederken kullandığı kaslı organa ne denir?','Ayak','Palet','Sürgü','Taban'],
 ['İnsan vücudundaki en küçük kemiğin adı nedir?','Üzengi','Çekiç','Örs','Kaval'],
 ['Güneş sisteminde kendi ekseni etrafında en yavaş dönen gezegen hangisi?','Venüs','Merkür','Neptün','Mars'],
 ['Satrançta oyuna başlarken iki tarafın toplam kaç piyonu vardır?','16','12','8','24'],
 ['Hangisi küp şeklinde dışkı yapar?','Vombat','Kapibara','Kunduz','Kirpi']
]
function partyStart(r){
 const g=r.game={round:0}
 if(r.mode==='bluff')g.quiz=(r.bluffs??=shuffle(challenges)).pop()
 if(r.mode==='spy'){
  g.words=shuffle((r.words??=shuffle([['Kamp','Piknik'],['Kahve','Çay'],['Havuz','Plaj'],['Sinema','Tiyatro'],['Havalimanı','Tren garı'],['Düğün','Mezuniyet'],['Müze','Galeri'],['Pizza','Pide']])).pop())
  g.spy=pick(r.p).i
 }
 stage(r,'explain',7)
}
function bomb(r){
 const g=r.game;g.holder=pick(r.p).i;g.round=r.rep;g.task=shuffle([0,1,2]);g.index=0;g.passes=0
 stage(r,'pass',9+Math.floor(Math.random()*6))
}
function partyView(r,me){
 const g=r.game
 if(!g||!partyModes.includes(r.mode)||['result','done','lobby'].includes(r.s))return
 return {round:g.round,holder:g.holder,passes:g.passes,task:me===g.holder?g.task:undefined,index:g.index,
  question:g.quiz?.[0],options:g.options?.map(x=>x.text),own:g.options?.findIndex(x=>x.owner===me&&me!=null),
  secret:g.words&&me!=null?g.words[+(me===g.spy)]:undefined,
  next:g.feet?.[me]||0,slip:(g.slip?.[me]||0)>Date.now()}
}
function cleanLie(v){
 return typeof v==='string'?v.replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ .,'-]/g,'').trim().replace(/ +/g,' ').slice(0,34):''
}
function normalize(v){return v.toLocaleLowerCase('tr').replace(/[ .,'-]/g,'')}
function partyInput(r,i,v){
 const g=r.game,now=Date.now()
 if(r.s==='dash'&&(v===0||v===1)){
  if(now-(g.times[i]||0)<115||g.slip[i]>now||g.finish.includes(i))return
  g.times[i]=now
  if((g.feet[i]||0)!==v){g.slip[i]=now+540;r.live[i]=Math.max(0,(r.live[i]||0)-1);return}
  g.feet[i]=1-v;r.live[i]=(r.live[i]||0)+1
  if(r.live[i]>=40){r.first??=i;g.finish.push(i);if(g.finish.length===1)r.end=Math.min(r.end,now+4500)}
  if(g.finish.length===r.p.length)r.end=now+400
 }
 if(r.s==='pass'&&i===g.holder){
  if(g.index<3){g.index=g.task[g.index]===v?g.index+1:0}
  else if(v!==i&&r.p.some(p=>p.i===v)){
   r.first??=i
   
   r.live[i]=(r.live[i]||0)+1;g.holder=v;g.index=0;g.task=shuffle([0,1,2]);g.passes++
  }
 }
 if(r.a[i]!=null)return
 if(r.s==='write'){
  const text=cleanLie(v),k=normalize(text)
  if(!k||k===normalize(g.quiz[1])||Object.values(r.a).some(x=>normalize(x)===k))throw Error('Farklı bir blöf yaz.')
  r.a[i]=text
 }
 if(r.s==='detect'&&Number.isInteger(v)&&g.options[v]&&g.options[v].owner!==i)r.a[i]=v
 if(r.s==='suspect'&&i!==v&&r.p.some(p=>p.i===v))r.a[i]=v
 if(r.a[i]!=null)(r.order??=[]).push(i)
 if(Object.keys(r.a).length===r.p.length)r.end=Math.min(r.end,now+800)
}
function partyAdvance(r){
 const g=r.game,who=i=>r.p.find(p=>p.i===i).name
 function finish(report,points){
  r.report=report
  if(r.n>12)finalPoints(r,i=>Math.min(1000,points(i)))
  else for(const p of r.p){p.gain=Math.min(1000,points(p.i));p.score+=p.gain}
  stage(r,'result',9)
 }
 switch(r.s){
 case 'explain':
  if(r.mode==='gift')return bomb(r)
  if(r.mode==='dash'){Object.assign(g,{feet:{},slip:{},times:{},finish:[]});return stage(r,'dash',20)}
  if(r.mode==='spy')return stage(r,'clue',r.p.length*10+8)
  return stage(r,'write',32)
 case 'pass':
  g.losers=g.losers||[];g.losers.push(g.holder)
  return stage(r,'boom',3)
 case 'boom':
  return finish('Paketin patladığı oyuncular • '+g.losers.map(who).join(' / '),i=>200*(1-g.losers.filter(x=>x===i).length)+100*(r.live[i]||0))
 case 'dash':
  return finish(g.finish.length?who(g.finish[0])+' finişi ilk geçti!':'Süre doldu!',i=>15*(r.live[i]||0)+([400,250,150][g.finish.indexOf(i)]||0))
 case 'write':{
  const options=[{text:g.quiz[1],correct:true},...r.p.filter(p=>r.a[p.i]).map(p=>({text:r.a[p.i],owner:p.i}))]
  for(const text of g.quiz.slice(2))if(options.length<4&&!options.some(x=>normalize(x.text)===normalize(text)))options.push({text})
  g.options=shuffle(options);return stage(r,'detect',18)}
 case 'detect':{
  r.first=r.order?.find(i=>g.options[r.a[i]]?.correct)
  const tricked=i=>r.p.filter(p=>g.options[r.a[p.i]]?.owner===i).length
  const authors=r.p.filter(p=>tricked(p.i)).map(p=>p.name+' ×'+tricked(p.i))
  return finish('Doğru cevap • '+g.quiz[1]+(authors.length?' | Kandıranlar • '+authors.join(', '):''),i=>(g.options[r.a[i]]?.correct?500:0)+300*tricked(i))}
 case 'clue':return stage(r,'suspect',16)
 case 'suspect':{
  const votes=r.p.map(p=>Object.values(r.a).filter(i=>i===p.i).length),max=Math.max(...votes)
  r.first=r.order?.find(i=>r.a[i]===g.spy)
  const caught=max>0&&votes.filter(n=>n===max).length===1&&r.p[votes.indexOf(max)].i===g.spy
  return finish(who(g.spy)+(caught?' yakalandı!':' kaçtı!')+' • Grup: '+g.words[0]+' / Ajan: '+g.words[1],i=>i===g.spy?(caught?0:900):r.a[i]===g.spy?700:0)}
 }
}

function next(r){
 r.game=null
 if(!r.n||!r.rep||r.rep>=repeats(r)){r.n++;r.rep=1}else r.rep++
 r.first=null;r.bonus='';r.votes={};r.p.forEach(p=>p.hit='');r.shots=[];r.news=[];r.mode=null;r.report=null;r.live={}
 const mode=r.n>12?[null,'emoji','bluff'][r.n-13]:[null,r.screen==='tv'?'snow':'beat','gift',null,'dash','bluff','pairs','friends',null,r.p.length>=3?'spy':'sort','emoji','sort',null][r.n]
 if(r.n===13&&r.rep===1){
 let ranks=[...new Set(r.p.map(p=>p.score))].sort((a,b)=>b-a)
 r.p.forEach(p=>p.steps=Math.max(0,3-ranks.indexOf(p.score)))
 stage(r,'final',7);return}
 if(mode && mode!=='emoji'){
  r.mode=mode;if(partyModes.includes(mode))return partyStart(r);r.seed=Math.floor(Math.random()*1e8)
 if(mode==='friends'){
   r.prompt=(r.prompts??=shuffle(['Kim yılbaşı geri sayımına uyuyakalır?','Kim yanlış partiye gidip orada arkadaş edinir?','Kim karaoke mikrofonunu sabaha kadar bırakmaz?','Kim bir yarışma programında sunucunun işini elinden alır?'])).pop()
   stage(r,'friends',16)
  }else stage(r,'brief',r.mode==='snow'?9:6)
  return
 }
 if(mode==="emoji"){r.q=r.mini.pop();r.opts=shuffle(r.q.slice(1));r.cat='Emoji sineması';stage(r,'ask',18);return}
 r.opts=shuffle(Object.keys(r.deck).filter(c=>r.deck[c].length)).slice(0,3);stage(r,'vote',8)
}
function ask(r){
 r.q=r.deck[r.cat].pop();r.opts=shuffle(r.q.slice(1));stage(r,'ask',r.n>12?10:16)
}
function advance(r){
 if(partyModes.includes(r.mode)&&r.s!=="result"&&r.s!=="intro")return partyAdvance(r)
 let a=Object.values(r.a)
 switch(r.s){
 case 'brief':stage(r,'play',r.mode==='snow'?30:20);if(icy(r))prepareSnow(r);break
 case 'friends':{
  let votes=r.p.map(p=>a.filter(i=>i===p.i).length),top=Math.max(...votes)
  let names=r.p.filter((p,i)=>votes[i]===top)
  r.first=r.order?.find(i=>names.some(x=>x.i===r.a[i]))
  r.report=top?names.map(x=>x.name).join(' • ')+' · '+top+' oy':'Oy kullanılmadı'
  r.p.forEach((p,i)=>{p.votes=votes[i];p.gain=names.some(x=>x.i===r.a[p.i])?600:0;p.score+=p.gain})
  stage(r,'result',7);break}
 case 'play':{
  const points=p=>(r.live[p.i]||0)+(r.n>12&&r.first===p.i?200:0)
  let order=[...new Set(r.p.map(points))].sort((a,b)=>b-a)
  for(let p of r.p){
   p.gain=r.n>12?(points(p)?Math.max(1,3-order.indexOf(points(p))):0):points(p)
   if(r.n>12)p.steps+=p.gain;else p.score+=p.gain
  }
  r.report=order[0]?r.p.filter(p=>points(p)===order[0]).map(p=>p.name).join(' • ')+' · '+order[0]+' puan':'Bu tur puan çıkmadı'
  stage(r,'result',6);break}
 case 'vote':
 let count=x=>a.filter(y=>x===y).length
 r.cat=r.opts[shuffle([0,1,2]).sort((x,y)=>count(y)-count(x))[0]]
 r.votes={...r.a};stage(r,'door',3);break
 case 'door':stage(r,'attack',10);break
 case 'intro':next(r);break
 case 'attack':
 for(let p of shuffle(r.p)){
 let v=r.a[p.i];if(v==null)continue
 let t=r.p.find(x=>x.i===v%6)
 if(t&&!t.hit){let k=Math.floor(v/6);t.hit=['ice','spin','bomb','mud'][k];r.shots.push([p.i,t.i,k]);r.news.push(p.name+' '+['❄️ Buz','🌀 Sarsıntı','💣 Bomba','🟢 Balçık'][k]+' → '+t.name)}
 }
 stage(r,'show',5);break
 case 'show':ask(r);break
 case 'final':r.opts=shuffle(Object.keys(r.deck).filter(c=>r.deck[c].length)).slice(0,3);stage(r,'vote',8);break
 case 'ask':
 r.first=r.order?.find(i=>r.opts[r.a[i]?.v]===r.q[1])
 const correct=i=>r.opts[r.a[i]?.v]===r.q[1]
 if(r.n>12)finalPoints(r,i=>correct(i)?1000-Math.min(999,r.order.indexOf(i)):0)
 else for(const p of r.p){
  p.gain=correct(p.i)?1000-50*Math.min(12,Math.floor(r.a[p.i].time/1000)):0
  p.score+=p.gain
 }
 stage(r,'result',6);break
 case 'result':if(r.n>=15){r.winner ||= [...r.p].sort((a,b)=>b.steps-a.steps||b.score-a.score)[0].name;stage(r,'done')}else next(r)
 }}
function run(rooms,{progress,id,code,cmd,v,name,rev}){
 if(typeof id!=="string"||!/^[a-f0-9]{32}$/.test(id))throw Error('Kimlik geçersiz')
 if(cmd==='new'){
 if(rooms.has(code))throw Error('Tekrar dene')
 rooms.set(code,{code,screen:v==='tv'?'tv':v==='phone'?'phone':'legacy',host:id,p:[],keys:Object.create(null),s:'lobby',rev:1,a:{},n:0})
 }
 let r=rooms.get(code);if(!r)throw Error('Oda bulunamadı')
 let host=id===r.host,me=r.keys[id]
 if(cmd==='join'&&me==null&&r.s==='lobby'){
 if(host&&r.screen==='tv')throw Error('TV ortak ekran olarak ayrıldı')
 name=String(name).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ ]/g,'').trim().slice(0,14)
 if(!name||r.p.some(p=>p.name===name))throw Error('Farklı bir isim seç')
 if(!Number.isInteger(v)||v<0||v>5||r.p.some(p=>p.i===v))throw Error('Başka karakter seç')
 r.keys[id]=me=v;r.p.push({name,i:v,score:0,steps:0})
 }
 if(host&&cmd==='reset'){stage(r,'lobby');r.game=null;r.mode=null;r.n=0;r.rep=0;r.winner=null;r.bonus='';r.bluffs=r.words=r.prompts=null;r.p.forEach(p=>Object.assign(p,{score:0,steps:0,gain:0,hit:''}))}
 if((host||r.screen==='tv'&&me!=null&&me===r.p[0]?.i)&&(r.screen!=='phone'||me!=null)&&cmd==='start'&&r.s==='lobby'&&r.p.length>=2){
 r.deck=Object.fromEntries(Object.entries(bank).map(([k,v])=>[k,shuffle(v)]));r.mini=r.deck.Emoji;delete r.deck.Emoji;stage(r,'intro',4)}
 if(icy(r))moveSnow(r,Date.now())
 if(r.end&&Date.now()>=r.end+(r.s==='play'?1200:0))advance(r)
 if(cmd==='party'&&r.game&&me!=null&&rev===r.rev&&r.end>Date.now())partyInput(r,me,v)
 if(cmd==='control'&&rev===r.rev)control(r,me,v)
 if(r.mode!=='snow'&&r.s==='play'&&rev===r.rev&&me!=null&&Number.isInteger(progress)&&progress>=0&&progress<=1000){
  r.live[me]=progress
  if(progress>=({pairs:900,sort:1000,beat:500})[r.mode])r.first??=me
 }
 if(cmd==='act'&&rev===r.rev&&me!=null&&r.a[me]==null&&Number.isInteger(v)&&v>=0){
 if(r.s==='friends'&&r.p.some(p=>p.i===v))r.a[me]=v
 if(r.s==='attack'&&v<24&&v%6!==me&&r.p.some(x=>x.i===v%6)||r.s==='vote'&&v<3)r.a[me]=v
 if(r.s==='ask'&&v<4)r.a[me]={v,time:Date.now()-r.start}
 if(r.a[me]!=null)(r.order??=[]).push(me)
 if(Object.keys(r.a).length===r.p.length)r.end=Math.min(r.end,Date.now()+(r.s==='vote'?1700:850))
 }
 return snapshot(r,id)
}
function snapshot(r,id){
 let {p,s,n,opts,cat,news,winner,code}=r,host=id===r.host,me=r.keys[id]
 const goal={snow:'3 isabet',pairs:'6 çift',sort:'20 kart hatasız',beat:'500 puan',gift:'İlk doğru pas',dash:'40 adım',spy:'Ajanı bul',friends:'En çok oyu bil'}[r.mode]||'Doğru cevap'
 return {limit:repeats(r),rep:r.rep,bonus:s==='result'?r.bonus:null,goal,party:partyView(r,me),iceFrame:icy(r)?iceFrame(r):undefined,screen:r.screen||'legacy',seq:r.seq||0,shots:r.shots,votes:s==="vote"?r.a:s==="door"?r.votes:null,answered:Object.keys(r.a).map(Number),mode:r.mode,seed:r.seed,live:r.live,report:r.report,prompt:r.prompt,code,host,me,p,s,n,opts,cat,news,winner,rev:r.rev,left:r.s==='pass'?0:r.end-Date.now(),question:r.q?.[0],answer:s==='result'&&!r.mode?r.q?.[1]:null,locked:r.a[me]!=null,ready:Object.keys(r.a).length}
}
export class Room {
 constructor(ctx){
  this.ctx=ctx
  ctx.blockConcurrencyWhile(async()=>{this.state=await ctx.storage.get('room')})
 }
 tick(){
  if(this.timer||!icy(this.state))return
  this.timer=setInterval(()=>{
   const r=this.state
   if(!icy(r)||Date.now()>r.end+500){clearInterval(this.timer);this.timer=null;return}
   moveSnow(r,Date.now())
   const packet=JSON.stringify({frame:iceFrame(r),rev:r.rev})
   for(const w of this.ctx.getWebSockets())try{if(w.deserializeAttachment())w.send(packet)}catch{}
  },90)
 }
 async alarm(){
  const r=this.state
  if(!r||Date.now()>=r.expires||!r.expires){
   for(const w of this.ctx.getWebSockets())w.close(1000,'expired')
   this.state=null;await this.ctx.storage.deleteAll();return
  }
  moveSnow(r,Date.now())
  if(r.end&&Date.now()>=deadline(r))advance(r)
  await this.save(true)
  this.broadcast()
 }
 async save(schedule){
  const r=this.state
  r.expires??=Date.now()+86400000
  r.seq=(r.seq||0)+1
  await this.ctx.storage.put('room',r)
  if(schedule)await this.ctx.storage.setAlarm(Math.min(r.expires,deadline(r)||Infinity))
 }
 send(w,id){
  try{w.send(JSON.stringify(snapshot(this.state,id)))}catch{}
 }
 broadcast(){
  this.tick()
  for(const w of this.ctx.getWebSockets()){
   const id=w.deserializeAttachment()
   if(id)this.send(w,id)
  }
 }
 async apply(data,w){
  return this.ctx.blockConcurrencyWhile(async()=>{
   const r=this.state
   const oldEnd=r?.end,oldRev=r?.rev,oldLive=r?.live?.[r?.keys[data.id]]
   const map=new Map()
   if(r)map.set(r.code,r)
   try{run(map,data)}catch(e){return {error:e.message}}
   this.state=map.get(data.code)
   const next=this.state
   if(w)w.serializeAttachment(data.id)
   const changed=oldRev!==next.rev||oldEnd!==next.end||!next.expires
   if(icy(next))this.tick()
   if(!changed&&data.cmd==='control')return snapshot(next,data.id)
   if(changed||data.cmd!=='poll'||oldLive!==next.live?.[next.keys[data.id]]){
    await this.save(changed)
    this.broadcast()
   }else if(w)this.send(w,data.id)
   return snapshot(next,data.id)
  })
 }
 async webSocketMessage(w,msg){
  if(msg==='ping'){w.send('pong');return}
  if(typeof msg!=='string'||msg.length>2048)return w.close(1009,'invalid')
  let d
  try{d=JSON.parse(msg)}catch{return w.close(1007,'invalid')}
  if(!this.state||!d||typeof d!=='object'||d.cmd==='new')return w.close(1008,'invalid')
  if(d.cmd==='control'&&w.deserializeAttachment()){
   if(d.rev===this.state.rev)control(this.state,this.state.keys[w.deserializeAttachment()],d.v)
   this.tick();return
  }
  const result=await this.apply({...d,id:w.deserializeAttachment()||d.id,code:this.state.code},w)
  if(result.error)w.send(JSON.stringify(result))
 }
 webSocketClose(w){try{w.close(1000)}catch{}}
 async fetch(req){
  if(req.headers.get('Upgrade')?.toLowerCase()==='websocket'){
   if(!this.state)return new Response('Oda bulunamadı',{status:404})
   const [client,server]=Object.values(new WebSocketPair())
   this.ctx.acceptWebSocket(server)
   return new Response(null,{status:101,webSocket:client})
  }
  return Response.json(await this.apply(await req.json()))
 }
}
function deadline(r){return r.end?r.end+(r.s==='play'?1200:0):0}
export default {async fetch(req,env){
 const u=new URL(req.url)
 if(/^\/ws\/\d{6}$/.test(u.pathname)&&req.headers.get('Upgrade')?.toLowerCase()==='websocket'){
  if(req.headers.get('Origin')!==u.origin)return new Response('Forbidden',{status:403})
  return env.ROOM.get(env.ROOM.idFromName(u.pathname.slice(4))).fetch(req)
 }
 if(u.pathname==='/qr'&&/^\?\d{6}$/.test(u.search)){
  return new Response(await QR.toString(u.origin+'/'+u.search,{type:'svg'}),{headers:{'Content-Type':'image/svg+xml'}})
 }
 if(u.pathname!='/api'||req.method!=='POST'||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>2048)return new Response('Invalid',{status:400})
 const d=await req.json().catch(()=>null)
 if(d?.cmd==='new')d.code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 if(typeof d?.code!=='string'||!/^\d{6}$/.test(d.code))return Response.json({error:'Oda bulunamadı'})
 return env.ROOM.get(env.ROOM.idFromName(d.code)).fetch(req.url,{method:'POST',body:JSON.stringify(d)})
}}
