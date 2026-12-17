var Snow=(function(){
 var colors=['#41f6fc','#ff9636','#ff78bd','#cb98ff','#b3fa44','#ffdb73'],latest=0,me=null,loop
 function el(id){return document.getElementById(id)}
 function badge(i){return '<i class="iceId" style="background:'+colors[i]+'">'+(i+1)+'</i>'}
 function field(r){
  latest=0;me=null
  return '<div class="rink" id="rink">'+r.p.map(function(p){
   return '<div class="skater" id="sk'+p.i+'"><div class="unit">'+(typeof star==='function'?star(p.i):'<div class="mini" style="background-position:'+p.i%3*50+'% '+(p.i>2?100:0)+'%"></div>')+'</div><div class="tag" style="border-color:'+colors[p.i]+'">'+badge(p.i)+p.name+' <b id="hits'+p.i+'">0</b></div></div>'
  }).join('')+'<div id="balls"></div></div>'
 }
 function panel(r){
  return '<div id="hand">'+badge(r.me)+' <b id="myHits">0 puan</b><div id="feedback">Dokun ve ateş et</div><div id="sticks"><div><div id="walk" class="stick"><i></i></div>Hareket</div><div><div id="aim" class="stick"><i></i></div>Nişan ve atış</div></div><button id="leap">Zıpla</button><p>Sağa dokunarak en yakın rakibe at. Yön vermek için sağ çubuğu sürükleyip bırak.</p></div>'
 }
 function frame(f){
  if(!f||f.at<latest)return
  latest=f.at
  f.players.forEach(function(p){
   var d=el('sk'+p[0])
   if(d){
    d.style.left=p[1]/10+'%';d.style.top=p[2]/5+'%';d.style.zIndex=Math.round(p[2])
    d.className='skater'+(p[3]>0?' up':'')+(p[4]>0?' ouch':'')
    el('hits'+p[0]).textContent=p[5]
   }
   if(el('hand')&&p[0]===me){
    el('myHits').textContent='Tur: '+p[5]+' puan'
    el('feedback').textContent=p[4]>0?'İsabet aldın!':p[3]>0?'Havadasın!':p[6]>0?'Yeni kartopu…':'Atış hazır'
    el('leap').disabled=p[7]>0
    el('aim').style.opacity=p[6]>0 ? 0.62 : 1
   }
  })
  if(el('balls'))el('balls').innerHTML=f.balls.map(function(b){return '<i style="left:'+b[0]/10+'%;top:'+b[1]/5+'%"></i>'}).join('')
 }
 function attach(r){
  clearInterval(loop);latest=0;me=r.me
  var hand=el('hand')
  if(!hand)return
  var dx=0,dy=0,ax=0,ay=0,moving=false
  function emit(shoot,jump){if(hand===el('hand'))send('control',[dx,dy,ax,ay,shoot,jump],r.rev)}
  function stick(id,left){
   var d=el(id),pid=null
   function change(e){
    var b=d.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/(b.width*.34),y=(e.clientY-b.top-b.height/2)/(b.height*.34),n=Math.max(1,Math.sqrt(x*x+y*y))
    x/=n;y/=n
    d.firstChild.style.transform='translate('+x*b.width*.34+'px,'+y*b.height*.34+'px)'
    if(left){dx=x;dy=y}else{ax=x;ay=y}
   }
   d.onpointerdown=function(e){if(pid!==null)return;pid=e.pointerId;d.setPointerCapture(pid);change(e);if(left){moving=true;emit(0,0)}}
   d.onpointermove=function(e){if(pid===e.pointerId)change(e)}
   d.onpointerup=d.onpointercancel=d.onlostpointercapture=function(e){
    if(pid!==e.pointerId)return
    pid=null;d.firstChild.style.transform=''
    if(left){moving=false;dx=dy=0;emit(0,0)}
    else{if(e.type==='pointerup'){emit(1,0);tone(620,.1)}ax=ay=0}
   }
  }
  stick('walk',true);stick('aim',false)
  el('leap').onpointerdown=function(){emit(0,1);tone(360,.15)}
  loop=setInterval(function(){if(hand!==el('hand'))clearInterval(loop);else if(moving&&!busy)emit(0,0)},100)
 }
 return {frame:frame,attach:attach,field:field,panel:panel}
})()
