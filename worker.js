import QR from 'qrcode'
const quiz="#Perde açılıyor\nHababam Sınıfı romanının yazarı kim?|Rıfat Ilgaz|Aziz Nesin|Yaşar Kemal|Orhan Kemal\nG.O.R.A.’da Arif’in mesleği ne?|Halı satıcısı|Taksici|Berber|Aşçı\nInception filmini kim yönetti?|Christopher Nolan|Ridley Scott|Guy Ritchie|James Cameron\nFriends dizisinde Joey ne iş yapar?|Oyuncu|Şef|Doktor|Mimar\nOscar kazanan ilk İngilizce dışı En İyi Film hangisi?|Parazit|Roma|Amélie|Hayat Güzeldir\nAvrupa Yakası’nda Aslı’nın ağabeyi kim?|Volkan|Burhan|Cem|Tanrıverdi\nYüzüklerin Efendisi’nde yüzük nerede dövüldü?|Hüküm Dağı|Erebor|Moria|Ayrıkvadi\nLeyla ile Mecnun’da mahallenin bakkalı kim?|Erdal|İsmail|Yavuz|İskender\n#Dünya turu\nKanada’nın başkenti neresi?|Ottawa|Toronto|Montreal|Vancouver\nHangi ülkenin kara komşusu yok?|İzlanda|Portekiz|Katar|Danimarka\nPetra antik kenti nerede?|Ürdün|Mısır|Fas|Lübnan\nHangi şehir daha kuzeyde?|Roma|İstanbul|Madrid|Atina\nTuna Nehri hangi denize dökülür?|Karadeniz|Adriyatik|Ege|Baltık\nHangisi bir ada ülkesi?|Madagaskar|Kenya|Gabon|Gana\nMachu Picchu hangi ülkede?|Peru|Şili|Meksika|Arjantin\nTürkiye’nin yüzölçümü en büyük ili hangisi?|Konya|Sivas|Ankara|Erzurum\n#Ses aç\nTürkiye Eurovision’u hangi sanatçıyla kazandı?|Sertab Erener|Şebnem Ferah|Hadise|Candan Erçetin\nBohemian Rhapsody hangi grubun şarkısı?|Queen|ABBA|Muse|U2\nMFÖ’nün F’si kim?|Fuat Güner|Feridun Düzağaç|Fikret Kızılok|Fatih Erkoç\nDört Mevsim’i kim besteledi?|Vivaldi|Mozart|Chopin|Bach\nStandart gitarda kaç tel vardır?|6|4|5|7\nŞımarık hangi Tarkan albümünde?|Ölürüm Sana|Karma|Dudu|Aacayipsin\nHangi grup Liverpool’da kuruldu?|The Beatles|Metallica|Nirvana|Oasis\nPiyanoda bir oktavda kaç siyah tuş var?|5|6|7|8\n#Bilim molası\nHangi gezegenin bir günü bir yılından uzundur?|Venüs|Dünya|Mars|Jüpiter\nAhtapotun kaç kalbi vardır?|3|1|2|4\nAu hangi elementin simgesi?|Altın|Gümüş|Alüminyum|Argon\nİnsan vücudundaki en küçük kemik nerede?|Kulak|El|Burun|Ayak\nIşık yılı neyi ölçer?|Uzaklık|Zaman|Hız|Enerji\nHangi hayvan memelidir?|Yunus|Penguen|Köpekbalığı|Timsah\nAtmosferimizde en bol bulunan gaz hangisi?|Azot|Oksijen|Helyum|Hidrojen\nElektrik direncinin birimi nedir?|Ohm|Watt|Volt|Amper\n#Tribün\nVoleybolda bir takım sahada kaç kişiyle oynar?|6|5|7|8\n2002 Dünya Kupası’nı hangi ülke kazandı?|Brezilya|Almanya|Fransa|İtalya\nWimbledon hangi zeminde oynanır?|Çim|Toprak|Beton|Parke\nMaraton kaç kilometredir?|42,195|40,125|41,500|43,250\nBasketbolda FIBA maçları normal sürede kaç dakika?|40|48|36|60\nOlimpiyat bayrağında kaç halka vardır?|5|4|6|7\nSatrançta her oyuncu kaç taşla başlar?|16|12|14|18\nFormula 1’de damalı bayrak neyi bildirir?|Bitiş|Ceza|Tehlike|Yol verme\n#Sofrada\nGuacamole’nin ana malzemesi nedir?|Avokado|Nohut|Patlıcan|Kabak\nTiramisu için geleneksel olarak hangi peynir kullanılır?|Mascarpone|Ricotta|Mozzarella|Parmesan\nSafran bitkinin hangi kısmından elde edilir?|Çiçek|Kök|Yaprak|Kabuk\nHumusun temel bakliyatı hangisi?|Nohut|Mercimek|Fasulye|Bakla\nPaella hangi ülkenin yemeği?|İspanya|Fransa|İtalya|Portekiz\nMiso geleneksel olarak hangi baklagilden yapılır?|Soya|Bezelye|Barbunya|Mercimek\nHangisi makarna çeşidi değildir?|Risotto|Fusilli|Penne|Farfalle\nEarl Grey çayına kokusunu ne verir?|Bergamot|Yasemin|Tarçın|Vanilya\n#Emoji\n🧊 🚢 💔|Titanik|Poseidon|Buz Devri|Avatar\n🐀 👨‍🍳 🇫🇷|Ratatuy|Şef|Garfield|Madagaskar\n👦 🏠 🪤 🎄|Evde Tek Başına|Kutup Ekspresi|Elf|Grinç\n🦁 👑 🌅|Aslan Kral|Orman Kitabı|Tarzan|Kral Şakir\n🚗 ⚡ 🕰️|Geleceğe Dönüş|Arabalar|Hızlı ve Öfkeli|Zamana Karşı\n🎈 🏠 👴|Yukarı Bak|Coco|Ters Yüz|Balon\n"
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},pick=a=>a[Math.floor(Math.random()*a.length)]
let bank={},cat
for(let l of quiz.trim().split(/\r?\n/)){
 if(l.startsWith('#'))bank[cat=l.slice(1)]=[]
 else if(l)bank[cat].push(l.split('|'))
}

function stage(r,s,d=0){r.s=s;r.rev++;r.start=Date.now();r.end=d?r.start+d*1000:0;r.a={}}
function next(r){
 r.n++;r.p.forEach(p=>p.hit='');r.news=[]
 if(r.n===13){
 let ranks=[...new Set(r.p.map(p=>p.score))].sort((a,b)=>b-a)
 r.p.forEach(p=>p.steps=Math.max(0,3-ranks.indexOf(p.score)))
 stage(r,'final',7);return}
 if(r.n>12)return ask(r)
 if(r.n%4===0){r.q=r.mini.pop();r.opts=shuffle(r.q.slice(1));r.cat='Emoji sineması';stage(r,'ask',18);return}
 r.opts=shuffle(Object.keys(r.deck).filter(c=>r.deck[c].length)).slice(0,3);stage(r,'vote',8)
}
function ask(r){
 if(r.n>12)r.cat=pick(Object.keys(r.deck).filter(c=>r.deck[c].length))
 r.q=r.deck[r.cat].pop();r.opts=shuffle(r.q.slice(1));stage(r,'ask',r.n>12?10:16)
}
function advance(r){
 let a=Object.values(r.a)
 switch(r.s){
 case 'vote':
 let count=x=>a.filter(y=>x===y).length
 r.cat=r.opts[shuffle([0,1,2]).sort((x,y)=>count(y)-count(x))[0]]
 stage(r,'attack',10);break
 case 'attack':
 for(let p of shuffle(r.p)){
 let v=r.a[p.i];if(v==null)continue
 let t=r.p.find(x=>x.i===v%6)
 if(t&&!t.hit){t.hit=v<6?'ice':'spin';r.news.push(p.name+' '+(v<6?'❄️':'🌀')+' → '+t.name)}
 }
 stage(r,'show',4);break
 case 'show':case 'final':ask(r);break
 case 'ask':
 let ok=r.p.filter(p=>r.opts[r.a[p.i]?.v]===r.q[1]).sort((x,y)=>r.a[x.i].time-r.a[y.i].time)
 r.p.forEach(p=>{let j=ok.indexOf(p);p.gain=j<0?0:r.n>12?Math.max(1,3-j):1000-50*Math.min(12,Math.floor(r.a[p.i].time/1000))
 if(r.n>12)p.steps+=p.gain;else p.score+=p.gain})
 r.winner=ok.find(p=>p.steps>=10)?.name
 stage(r,'result',6);break
 case 'result':if(r.winner||r.n>=24){r.winner ||= [...r.p].sort((a,b)=>b.steps-a.steps||b.score-a.score)[0].name;stage(r,'done')}else next(r)
 }}
function run(rooms,{id,code,cmd,v,name,rev}){
 if(typeof id!=="string"||!/^[a-f0-9]{32}$/.test(id))throw Error('Kimlik geçersiz')
 if(cmd==='new'){
 if(rooms.has(code))throw Error('Tekrar dene')
 rooms.set(code,{code,host:id,p:[],keys:Object.create(null),s:'lobby',rev:1,a:{},n:0})
 }
 let r=rooms.get(code);if(!r)throw Error('Oda bulunamadı')
 let host=id===r.host,me=r.keys[id]
 if(cmd==='join'&&me==null&&r.s==='lobby'){
 name=String(name).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ ]/g,'').trim().slice(0,14)
 if(!name||r.p.some(p=>p.name===name))throw Error('Farklı bir isim seç')
 if(!Number.isInteger(v)||v<0||v>5||r.p.some(p=>p.i===v))throw Error('Başka karakter seç')
 r.keys[id]=me=v;r.p.push({name,i:v,score:0,steps:0})
 }
 if(host&&cmd==='reset'){stage(r,'lobby');r.n=0;r.winner=null;r.p.forEach(p=>Object.assign(p,{score:0,steps:0,gain:0,hit:''}))}
 if(host&&cmd==='start'&&r.s==='lobby'&&r.p.length>=2){
 r.deck=Object.fromEntries(Object.entries(bank).map(([k,v])=>[k,shuffle(v)]));r.mini=r.deck.Emoji;delete r.deck.Emoji;next(r)}
 if(r.end&&Date.now()>=r.end)advance(r)
 if(cmd==='act'&&rev===r.rev&&me!=null&&r.a[me]==null&&Number.isInteger(v)&&v>=0){
 if(r.s==='attack'&&v<12&&v%6!==me||r.s==='vote'&&v<3)r.a[me]=v
 if(r.s==='ask'&&v<4)r.a[me]={v,time:Date.now()-r.start}
 if(Object.keys(r.a).length===r.p.length)r.end=Math.min(r.end,Date.now()+600)
 }
 let {p,s,n,opts,cat,news,winner}=r
 return {code,host,me,p,s,n,opts,cat,news,winner,rev:r.rev,left:r.end-Date.now(),question:r.q?.[0],answer:s==='result'?r.q[1]:null,locked:r.a[me]!=null,ready:Object.keys(r.a).length}
}
export class Room {
 constructor(ctx){
  this.ctx=ctx
  ctx.blockConcurrencyWhile(async()=>{this.state=await ctx.storage.get('room')})
 }
 async alarm(){this.state=null;await this.ctx.storage.deleteAll()}
 async fetch(req){
  const data=await req.json()
  return this.ctx.blockConcurrencyWhile(async()=>{
   try{
    const map=new Map()
    if(this.state)map.set(this.state.code,this.state)
    const before=this.state?.rev
    const result=run(map,data)
    this.state=map.get(data.code)
    if(data.cmd!=='poll'||before!==result.rev){
     await this.ctx.storage.put('room',this.state)
     if(!before)await this.ctx.storage.setAlarm(Date.now()+86400000)
    }
    return Response.json(result)
   }catch(e){return Response.json({error:e.message})}
  })
 }
}
export default {async fetch(req,env){
 const u=new URL(req.url)
 if(u.pathname==='/qr'&&/^\?\d{6}$/.test(u.search)){
  return new Response(await QR.toString(u.origin+'/'+u.search,{type:'svg'}),{headers:{'Content-Type':'image/svg+xml'}})
 }
 if(u.pathname!='/api'||req.method!=='POST'||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>2048)return new Response('Invalid',{status:400})
 const d=await req.json().catch(()=>null)
 if(d?.cmd==='new')d.code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 if(typeof d?.code!=='string'||!/^\d{6}$/.test(d.code))return Response.json({error:'Oda bulunamadı'})
 return env.ROOM.get(env.ROOM.idFromName(d.code)).fetch(req.url,{method:'POST',body:JSON.stringify(d)})
}}
