let arcade=null
const modes={
 catch:['Hediye yağmuru','Sepeti parmağınla kaydır. Hediyeleri yakala (+50), kömürden kaç (−50).','🎁'],
 pairs:['İkiz avı','Kartları hatırla. Kapandıklarında aynı iki karta dokun. Altı çifti bul, hız bonusu kazan.','🃏'],
 sort:['Paket ekspresi','Kartı doğru tarafa sürükle veya oka dokun. Her doğru +50, yanlış −50.','🛷'],
 beat:['Çan zamanı','Altın halka turkuaz çizgiye geldiğinde çana dokun. Her vuruşta tek şans!','🔔']
}
function arena(r,m){
 const [name,desc,icon]=modes[r.mode]
 if(r.s==='brief')return '<section class="brief"><small>HAZIRLAN • 20 SANİYE</small><div>'+icon+'</div><h2>'+name+'</h2><p>'+desc+'</p></section>'
 return '<h2>'+name+' '+icon+'</h2>'+(m?'<div id="field"></div><div id="points">0</div>':'<p>'+desc+'</p>')+
 '<div class="lanes '+(m?'compact':'')+'">'+r.p.map(x=>'<div class="lane"><label>'+x.name+'</label><div><span id="r'+x.i+'">'+face(x.i)+'</span></div><b id="v'+x.i+'">0</b></div>').join('')+'</div>'
}
function raceUpdate(r){
 for(let x of r.p){
 let v=x.i===r.me&&arcade?arcade.score:(r.live||{})[x.i]||0
 document.getElementById('r'+x.i).style.left=v/10+'%'
 document.getElementById('v'+x.i).textContent=v
 }}
function celebrate(){
 for(let i=0;i<38;i++){
 let c=document.createElement('em');document.body.append(c)
 c.style.cssText='position:fixed;pointer-events:none;top:-20px;left:'+Math.random()*100+'%;width:9px;height:16px;background:hsl('+Math.random()*360+' 95% 65%)'
 c.animate([{transform:'translateY(0)'},{transform:'translateY(110vh) rotate(720deg)'}],{duration:1400+Math.random()*1900,delay:Math.random()*500}).onfinish=()=>c.remove()
 }}
function launch(r){
 let box=document.getElementById('field'),points=document.getElementById('points'),seed=r.seed
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 let a=arcade={score:(r.live||{})[r.me]||0},time=()=>20000-(until-Date.now()),frame=()=>{}
 points.textContent=a.score+" puan"
 function score(delta){
 if(arcade!==a||time()>=20000)return
 a.score=Math.min(1000,Math.max(0,a.score+delta))
 if(online)send()
 points.textContent=a.score+' puan';tone(delta>0?780:160,.24)
 points.animate([{color:delta>0?'#6affbb':'#ff5368',transform:'scale(1.35)'},{transform:'scale(1)'}],330)
 raceUpdate(r)
 }
 if(r.mode==='catch'){
 box.innerHTML='<canvas width="720" height="660"></canvas>'
 let canvas=box.firstChild,c=canvas.getContext('2d'),x=180,stars=[]
 c.scale(2,2);c.textAlign='center';c.textBaseline='middle'
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);move(e)}
 function move(e){let rect=box.getBoundingClientRect();x=Math.min(321,Math.max(39,(e.clientX-rect.left)*360/rect.width))}
 box.onpointermove=move
 const drops=Array.from({length:36},(_,i)=>({x:32+random()*296,t:i*497,bad:i%4===2,used:false}))
 function gift(d,y){
 c.save();c.translate(d.x,y);c.rotate(.22*Math.sin(y/34))
 if(d.bad){c.fillStyle='#10162c';c.strokeStyle='#ff6348';c.lineWidth=3;c.beginPath();c.arc(0,0,17,0,7);c.fill();c.stroke();c.fillStyle='#ff996e';c.font='bold 22px sans-serif';c.fillText('×',0,0)}
 else{c.fillStyle='#ff3473';c.fillRect(-16,-12,32,27);c.fillStyle='#ff7299';c.fillRect(-19,-15,38,8);c.fillStyle='#ffe264';c.fillRect(-4,-15,8,30);c.strokeStyle='#ffe264';c.lineWidth=3;for(let s of [-1,1]){c.beginPath();c.ellipse(s*6,-19,7,4,s*-.5,0,7);c.stroke()}}
 c.restore()}
 frame=t=>{
 c.clearRect(0,0,360,330)
 for(let d of drops){
 let age=(t-d.t)/(2190-d.t*.042),y=365*age*age-30
 if(age<0||age>1.1||d.used)continue
 if(y>270&&y<305&&Math.abs(d.x-x)<49){score(d.bad?-50:50);d.used=true;stars.push({t,x:d.x,bad:d.bad})}else gift(d,y)
 }
 c.fillStyle='#13d5d1';c.beginPath();c.moveTo(x-39,290);c.lineTo(x+39,290);c.lineTo(x+28,319);c.lineTo(x-28,319);c.fill()
 c.fillStyle='#ffe365';c.fillRect(x-41,284,82,8)
 for(let z of stars)if(t-z.t<450){c.font='bold 22px system-ui';c.fillStyle=z.bad?'#ff796c':'#fff6a9';c.fillText(z.bad?'−50':'+50',z.x,257-(t-z.t)/7)}
 }}
 if(r.mode==='pairs'){
 let cards=mix([...('★●▲♥☀◆'.repeat(2))]),open=[],found=new Set(),lock=0
 box.classList.add('pairs')
 cards.forEach((v,i)=>{
 let el=document.createElement('button');box.append(el)
 el.onclick=()=>{
 if(time()<2600||lock>time()||found.has(i)||open.includes(i))return
 open.push(i);tone(380)
 if(open.length===2){
 if(cards[open[0]]===v){open.forEach(j=>found.add(j));open=[];score(150+(found.size===12?Math.min(100,Math.floor((20000-time())/100)):0))}
 else lock=time()+520
 }}
 })
 frame=t=>{
 if(open.length===2&&t>=lock)open=[]
 cards.forEach((v,i)=>{
 let el=box.children[i],show=t<2600||open.includes(i)||found.has(i)
 let text=show?v:'?'
 if(el.textContent!==text)el.textContent=text
 el.className=found.has(i)?'found':show?'turned':''
 })
 }}
 if(r.mode==='sort'){
 const decks=[
 ['Canlı','Cansız','Kaktüs Mantar Mercan Balina Yosun Salyangoz Çam Penguen Lale Arı Bakteri Kelebek','Kristal Kaya Tuz Buz Cam Ay Bulut Heykel Kum Saat Ayna Kaşık'],
 ['Şehir','Ülke','Lyon Napoli Münih İzmir Oslo Kyoto Nice Milano Hamburg Brugge Porto Sevilla','Peru Mali Laos Şili İran Nepal Gana Japonya Kanada Küba Norveç Malta'],
 ['Uçar','Yüzer','Helikopter Planör Uçurtma Zeplin Uçak Drone Balon Jet Roket Paraşüt','Vapur Kano Feribot Yelkenli Şilep Kayık Gondol Yat Sal Tekne']
 ]
 let [left,right,...groups]=decks[r.seed%decks.length]
 let list=mix([].concat(...groups.map((g,j)=>g.split(' ').map(w=>[w.replace('_',' '),j]))))
 box.innerHTML='<div class="tile"></div><div class="arrows"><button>← '+left+'</button><button>'+right+' →</button></div>'
 let tile=box.firstChild,start=null,last=-500
 function paint(){tile.textContent=list.length?list[0][0]:'Bitti!';tile.style.transform=''}
 function fling(j){
 if(!list.length||time()-last<170)return
 last=time();let ok=list.shift()[1]===j;score(ok?50:-50)
 tile.animate([{transform:'translateX('+(j?110:-110)+'px) rotate('+(j?15:-15)+'deg)',opacity:.2},{transform:'none',opacity:1}],190)
 paint()
 }
 paint();box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>fling(i))
 tile.onpointerdown=e=>{start=e.clientX;tile.setPointerCapture(e.pointerId)}
 tile.onpointermove=e=>{if(start!=null)tile.style.transform='translateX('+(e.clientX-start)+'px) rotate('+(e.clientX-start)/9+'deg)'}
 tile.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>32)fling(+(e.clientX>start));start=null;paint()}
 tile.onpointercancel=()=>{start=null;paint()}
 }
 if(r.mode==='beat'){
 box.innerHTML='<div class="target">🔔<i></i></div><strong>Halkalar çakışınca dokun</strong>'
 let ring=box.querySelector('i'),label=box.lastChild,used=-1
 let beats=[],t=0
 while(t<20000){let d=1400+random()*570;beats.push({t,d});t+=d}
 const current=t=>beats.slice().reverse().find(b=>b.t<=t)||beats[0]
 box.onpointerdown=()=>{
 let t=time(),b=current(t);if(used===b.t)return;used=b.t
 let diff=Math.abs((t-b.t)/b.d-.76)
 let gain=diff<.05?100:diff<.12?65:diff<.19?30:0
 label.textContent=gain?'+'+gain:(t-b.t<b.d*.76?'Erken!':'Geç!')
 score(gain)
 }
 frame=t=>{let b=current(t),phase=(t-b.t)/b.d
 ring.style.transform='scale('+(2.52-2*phase)+')';ring.style.opacity=used===b.t?.2:1
 if(used!==b.t&&phase<.2)label.textContent='Hazır ol…'}
 }
 function loop(){if(arcade!==a||time()>20000)return;frame(time());requestAnimationFrame(loop)}
 loop()
}
