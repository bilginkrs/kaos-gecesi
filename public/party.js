var Party=(function(){
 var info={
 gift:['Patlayan Hediye','🎁','Üç simgeye gösterilen sırada bas, sonra paketi birine gönder. Yanlış tuş diziyi sıfırlar. Üç patlama var. Her kurtuluş 200, her pas 100 puan.'],
 dash:['Penguen Yarışı','🐧','Sol ile başla, iki ayağa sırayla bas. Aynı ayağı tekrarlarsan kayarsın. 40 adımda bitiş! İlk üçe 400, 250 ve 150 puan bonus.'],
 isle:['Batan Ada','🧊','Gizlice bir buz seç. Her dalgada bir buz batar. Sağlam buzda tek başına 200, paylaşırsan 100 puan. Beş dalga var.'],
 bluff:['Blöf Ustası','🎭','Soruyu okuyup inandırıcı bir yanlış cevap yaz. Doğruyu bulmak 500, kandırdığın her arkadaş 300 puan. Tur sınırı 1000.'],
 spy:['Aramızdaki Ajan','🕵️','Bir kişide farklı bir kelime var. Herkes sırayla sesli ipucu versin. Doğru tahmin 700 puan. Ajan kaçarsa 900 puan. Beraberlikte ajan kaçar.']
 }
 function el(id){return document.getElementById(id)}
 function escapeText(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 function btn(label,i,disabled){return '<button '+(disabled?'disabled':'')+' onclick="Party.tap('+i+')">'+label+'</button>'}
 function tap(i){if(typeof send==='function')send('party',i)}
 function pane(r){
 var d=info[r.mode],g=r.party,s=r.s,m=r.me,player=m!=null,active=player&&!r.locked,ps=r.p
 var out='<div class="party '+r.mode+'"><h2>'+d[1]+' '+d[0]+'</h2>'
 function who(i){return ps.filter(function(p){return p.i===i})[0].name}
 function targets(){return '<div class="picks">'+ps.filter(function(p){return p.i!==m}).map(function(p){return btn(p.name,p.i,false)}).join('')+'</div>'}
 function prompt(){return '<p>'+escapeText(g.question)+'</p>'}
 if(s==='explain')out+='<div class="bigIcon">'+d[1]+'</div><p>'+d[2]+'</p>'
 else if(s==='pass'||s==='boom'){
 var icons=['★','❄','♥']
 out+='<small>PAKET '+g.round+' / 3 • '+g.passes+' pas</small><div class="parcel '+(s==='boom'?'boom':'')+'">'+(s==='boom'?'💥':'🎁')+'</div><h2>'+who(g.holder)+(s==='boom'?' yakalandı!':m===g.holder?' • Sıra sende!':' paketi tutuyor')+'</h2>'
 if(s==='pass'&&m===g.holder){
 if(g.index<3)out+='<div class="order">'+g.task.map(function(n,j){return '<span class="'+(j<g.index?'ok':j===g.index?'now':'')+'">'+icons[n]+'</span>'}).join('')+'</div><div class="keys">'+icons.map(function(x,j){return btn(x,j,false)}).join('')+'</div>'
 else out+='<p>Çabuk, kime göndereceksin?</p>'+targets()
 }else if(s==='pass')out+='<p>Her an patlayabilir…</p>'
 }else if(s==='dash'){
 out+='<div class="races">'+ps.map(function(p){return '<div><label>'+p.name+'</label><div class="iceLane"><span id="bird'+p.i+'">🐧</span></div><b id="meters'+p.i+'">0</b></div>'}).join('')+'</div>'
 if(player)out+='<div id="hint9"></div><div class="feet"><button id="foot0" onpointerdown="Party.tap(0)">◀ Sol</button><button id="foot1" onpointerdown="Party.tap(1)">Sağ ▶</button></div>'
 }else if(s==='floes'||s==='sink'){
 out+='<p>Dalga '+g.round+' / 5 • '+(s==='sink'?(g.bad+1)+'. buz battı!':'Bir buz seç')+'</p><div class="floes">'+g.tiles.map(function(i){
 var names=ps.filter(function(p){return g.positions&&g.positions[p.i]===i}).map(function(p){return p.name}).join(' · ')
 return '<button class="'+(g.bad===i?'sunken':'')+'" '+(s==='floes'&&active?'onclick="Party.tap('+i+')"':'disabled')+'>'+(i+1)+'<small>'+names+'</small></button>'
 }).join('')+'</div>'
 }else if(s==='write'||s==='detect'){
 out+=prompt()
 if(s==='write')out+=active?'<form onsubmit="event.preventDefault();Party.submit()"><input id="lie9" maxlength="34" required autocomplete="off" placeholder="Yanlış bir cevap yaz"><br><button class="go">Blöfünü gönder</button></form>':'<p>Blöfler hazırlanıyor…</p>'
 else out+='<small>Gerçek cevabı bul</small><div class="picks">'+g.options.map(function(x,j){return btn(escapeText(x),j,!active||j===g.own)}).join('')+'</div>'
 }else if(s==='clue'){
 if(player)out+='<button class="secret9" onclick="Party.secret(this)">Gizli kelimeni gör</button>'
 out+='<p>Kelimeyi söylemeden bir ipucu ver. Sıra şu şekilde ilerliyor.</p><p>'+ps.map(function(p){return p.name}).join(' → ')+'</p>'
 }else if(s==='suspect')out+='<p>Farklı kelime kimde?</p>'+(active?targets():'')
 if(!player&&s!=='dash'||player&&r.locked)out+='<p id="tally9"></p>'
 return out+'</div>'
 }
 var word=''
 function update(r){
 var g=r.party
 if(!g)return
 word=g.secret||''
 if(el('tally9'))el('tally9').textContent=['write','detect','suspect','floes'].indexOf(r.s)>=0?r.ready+' / '+r.p.length+' hazır':''
 if(r.s!=='dash')return
 r.p.forEach(function(p){
 var b=el('bird'+p.i),n=r.live[p.i]||0
 if(!b)return
 b.style.left=n*2.5+'%';b.style.transform='rotate('+(n%2?12:-12)+'deg)'
 el('meters'+p.i).textContent=n
 })
 if(el('hint9')){
 el('hint9').textContent=r.live[r.me]>=40?'Bitiş!':g.slip?'Kaydın!':g.next?'Sağ ayak':'Sol ayak'
 el('foot0').className=g.next?'':'go';el('foot1').className=g.next?'go':''
 }
 }
 function secret(b){b.textContent=b.textContent===word?'Gizli kelimeni gör':word}
 function submit(){tap(el('lie9').value)}
 function signature(r){var g=r.party;return g&&r.s==='pass'?[g.holder,g.passes,g.index].join('-'):''}
 return {pane:pane,update:update,tap:tap,secret:secret,submit:submit,signature:signature,name:function(k){return info[k]&&info[k][0]}}
})()
