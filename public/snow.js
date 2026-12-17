var Snow=(function(){
 var colors=['#41f6fc','#ff9636','#ff78bd','#cb98ff','#b3fa44','#ffdb73'],latest=0,me=null,loop
 function el(id){return document.getElementById(id)}
 function badge(i){return '<i class="iceId" style="background:'+colors[i]+'">'+(i+1)+'</i>'}
 function field(r){
  latest=0;me=null
  return '<div class="rink" id="rink">'+r.p.map(function(p){
   return '<div class="skater" id="sk'+p.i+'"><div class="unit"><div class="facing">'+(typeof star==='function'?star(p.i):'<div class="mini" style="background-position:'+p.i%3*50+'% '+(p.i>2?100:0)+'%"></div>')+'</div></div><div class="tag" style="border-color:'+colors[p.i]+'">'+badge(p.i)+p.name+' <b id="hits'+p.i+'">0</b></div></div>'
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
    var prev=d._pose||p,dx=p[1]-prev[1],dy=p[2]-prev[2],firing=p[6]>200
    if(firing&&Math.abs(p[8])>.08)d._left=p[8]<0
    else if(!firing&&dx)d._left=dx<0
    if(dx||dy)d._moving=f.at+130
    var classes='skater'+(p[3]>0?' up':'')+(p[4]>0?' ouch':'')+(d._left?' west':'')+(d._moving>f.at?' moving':'')+(firing?' firing':'')
    if(d.className!==classes)d.className=classes
    if(p[4]>0&&prev[4]<=0)burst(d,'splat','✦')
    if(p[5]>prev[5])burst(d,'bonus','+'+(p[5]-prev[5]))
    if(p[3]<=0&&prev[3]>0)burst(d,'land','')
    d._pose=p
    el('hits'+p[0]).textContent=p[5]
   }
   if(el('hand')&&p[0]===me){
    el('myHits').textContent='Tur: '+p[5]+' puan'
    el('feedback').textContent=p[4]>0?'İsabet aldın!':p[3]>0?'Havadasın!':p[6]>0?'Yeni kartopu…':'Atış hazır'
    el('leap').disabled=p[7]>0
    el('aim').style.opacity=p[6]>0 ? 0.62 : 1
   }
  })
  var layer=el('balls')
  if(layer){
   var used={}
   f.balls.forEach(function(b,j){
    var key='ball'+(b[2]==null?j:b[2])+'_'+(b[4]||j),orb=el(key)
    if(!orb){
     orb=document.createElement('i');orb.id=key;layer.appendChild(orb)
     orb.style.borderColor=colors[b[2]]||'#69a6de'
    }
    used[key]=1;orb.style.left=b[0]/10+'%';orb.style.top=b[1]/5+'%'
    orb.style.transform='translate(-50%,-50%) rotate('+(b[3]||0)+'deg)'
   })
   for(var j=layer.children.length-1;j>=0;j--)if(!used[layer.children[j].id])layer.removeChild(layer.children[j])
  }
 }
 function burst(d,cls,txt){
  var fx=document.createElement('span');fx.className='fx '+cls;fx.textContent=txt;d.appendChild(fx)
  setTimeout(function(){if(fx.parentNode)fx.parentNode.removeChild(fx)},780)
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
