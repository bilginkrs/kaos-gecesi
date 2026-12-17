const paints=['#24cbd5','#ff7927','#f651a0','#8050de','#7ccf33','#d68036']
let serial=0
function star(i){
 const id='fur'+serial++,c=paints[i],side=fn=>[-1,1].map(s=>'<g transform="translate(60 0) scale('+s+' 1)">'+fn(s)+'</g>').join('')
 const ear=[
 '<path d="M17 34 Q43 34 41 11 Q60 40 32 48" fill="#ffe599"/>',
 '<path d="M13 35 L42 5 Q49 15 40 50" fill="'+c+'"/><path d="M25 32 L40 15 L37 38" fill="#612c44"/>',
 '<path d="M30 40 Q55 4 51 36 L40 43 Q67 31 55 51 L42 54 Q64 64 49 69 L27 56" fill="#ff367a"/>',
 '<circle cx="38" cy="50" r="14" fill="#f33e66"/>',
 '<path d="M0 25 L12 5 L23 29 L34 17 L35 47" fill="#ffaf28"/>',
 '<circle cx="32" cy="30" r="11" fill="'+c+'"/>'][i]
 const hat=[
 '<path d="M22 34Q50 -9 94 13L105 30L81 24L93 37Z" fill="#ff2949"/><circle cx="105" cy="30" r="9" fill="white"/><path d="M24 34Q56 18 92 34" stroke="white" stroke-width="11" stroke-linecap="round"/>',
 '<path d="M52 26L64 15L64 25L73 19L78 35" fill="'+c+'"/>',
 '<path d="M41 29L35 9L51 17L60 3L69 17L85 9L79 29Z" fill="#ffca27" stroke="#fff4ae" stroke-width="3"/><circle cx="60" cy="19" r="4" fill="#ed3782"/>',
 '<path d="M16 50 C12 -5 108 -5 104 50" fill="none" stroke="#ff4a62" stroke-width="8"/>',
 '<ellipse cx="60" cy="69" rx="23" ry="12" fill="#a5e664"/><circle cx="53" cy="65" r="2"/><circle cx="67" cy="65" r="2"/>',
 '<path d="M29 42Q32 18 45 26T64 24T91 43" fill="none" stroke="ivory" stroke-width="5"/>'][i]
 return `<svg class="doll d${i}" viewBox="0 0 120 150" aria-hidden="true" style="--delay:-${i*.31}s">
 <defs><radialGradient id="${id}" cx=".34" cy=".25" r=".8"><stop stop-color="white" stop-opacity=".42"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#1c0c48" stop-opacity=".42"/></radialGradient></defs>
 <g fill="${c}" stroke="#321344" stroke-width="3">
 ${side(s=>'<g class="leg leg'+(s===1?"R":"L")+'"><rect x="5" y="110" width="20" height="29" rx="10"/><rect x="4" y="128" width="30" height="15" rx="7" fill="#351942"/><path d="M8 138H30" stroke="#fff" stroke-width="3"/></g>')}
 <g class="trunk">
 ${side(s=>'<g class="arm arm'+(s===1?"R":"L")+'"><path d="M20 84Q32 76 47 102L34 113Q16 105 20 84"/><circle cx="42" cy="108" r="12"/><path d="M30 104L45 94" stroke="#fff" stroke-width="6"/></g>')}
 <ellipse cx="60" cy="99" rx="30" ry="31"/><ellipse cx="60" cy="99" rx="30" ry="31" fill="url(#${id})" stroke="none"/>
 <ellipse cx="60" cy="106" rx="18" ry="17" fill="#fff1cf" stroke="none"/>
 <path d="M32 90Q60 102 88 90" fill="none" stroke="${['#e32653','#00ae94','#863dd9','#ff335a','#ff9c0b','#2686ff'][i]}" stroke-width="11" stroke-linecap="round"/>
 <g class="noggin">${side(()=>ear)}
 <rect x="18" y="20" width="84" height="68" rx="32"/><rect x="18" y="20" width="84" height="68" rx="32" fill="url(#${id})" stroke="none"/>
 <g stroke="none" fill="#271032">
 ${side(()=>'<ellipse cx="15" cy="58" rx="19" ry="22" fill="'+(i===5?'#f2ad66':'#fff5df')+'"/><g class="eye"><ellipse cx="13" cy="53" rx="7" ry="10"/><circle cx="11" cy="49" r="3" fill="white"/></g><ellipse cx="27" cy="66" rx="6" ry="3" fill="#ff736e"/>')}
 ${hat}
 ${i===3?'<path d="M48 64L60 76L72 64Z" fill="#ffac25"/>':'<path class="smile" d="M49 69Q60 72 71 69Q61 88 49 69"/><path class="frown" d="M50 76Q60 63 70 76" fill="none" stroke="#301531" stroke-width="4"/>'}
 ${i===1?'<ellipse cx="60" cy="63" rx="7" ry="5"/>':''}
 </g></g></g></g></svg>`
}
function cast(r,kind=''){
 const ps=r.p.length?r.p:[1,0,2].map(i=>({i,name:''}))
 return '<div class="cast '+kind+'">'+ps.map((p,j)=>{
 let happy=r.s==='result'&&p.gain>0||r.s==='done'&&p.name===r.winner
 let down=r.s==='result'&&!happy||r.s==='done'&&!happy
 return '<div data-actor="'+p.i+'" class="actor '+(happy?'cheer':down?'sad':'')+'" style="--j:'+j+';--count:'+ps.length+'">'+star(p.i)+(p.name?'<b>'+p.name+'</b>':'')+(r.s==='result'?'<strong>+'+p.gain+'</strong>':'')+'</div>'
 }).join('')+'</div>'
}
function landscape(){
 let town=''
 for(let i=0;i<24;i++){
 let h=32+(i*37)%61
 town+='<g transform="translate('+i*50+' '+(163-h)+')"><rect width="48" height="'+h+'" fill="#200e4a"/><path d="M-4 0L24 -30L52 0" fill="#200e4a" stroke="#ceefff" stroke-width="6"/><path d="M11 10v13m21-13v13M11 34v13m21-13v13" stroke="#ffca68" stroke-width="8"/></g>'
 }
 return '<svg viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice"><circle cx="946" cy="74" r="44" fill="#fffacd"/>'+town+'<path d="M0 148Q270 117 600 157T1200 130V240H0" fill="#a3dfff"/><ellipse cx="600" cy="210" rx="570" ry="60" fill="#61148a" stroke="#ffcd54" stroke-width="8"/><ellipse cx="600" cy="200" rx="570" ry="58" fill="#40176d" stroke="white" stroke-width="6" stroke-dasharray="3 17"/></svg>'
}
function stageHTML(r,kind=''){
 return '<div class="stage '+kind+'"><div class="village">'+landscape()+'</div><div class="lights"></div>'+cast(r)+'</div>'
}
function summit(r){
 return '<div class="summit">'+r.p.map(p=>'<div><label>'+p.name+'</label><div class="track"><i style="left:'+Math.min(100,p.steps*10)+'%">'+star(p.i)+'</i></div><b>'+p.steps+'</b></div>').join('')+'</div>'
}
function updateCast(r){
 for(let p of r.p){
 let actor=document.querySelector('[data-actor="'+p.i+'"]')
 if(!actor)continue
 let selected=(r.votes||{})[p.i]
 if((r.s==='vote'||r.s==='door')&&selected!=null){
 let group=r.p.filter(x=>r.votes[x.i]===selected)
 let row=Math.floor(group.indexOf(p)/3),cols=Math.min(3,group.length-row*3)
 let dest=(selected+.5)*100/3+(group.indexOf(p)%3-(cols-1)/2)*10
 actor.style.bottom=(44+row*27)+'%';actor.style.width='min(10%,8vh)';actor.style.zIndex=2
 actor.style.left=dest+'%';actor.classList.add('run')
 }else if((r.answered||[]).indexOf(p.i)>=0)actor.classList.add('readyActor')
 }
}
function scene(r){
 let s=r.s
 document.body.dataset.scene=s
 document.body.style.setProperty('--hue',r.n>12?336:[260,209,162,327,27,272,195][r.n%7])
 if(['lobby','done'].includes(s))return
 const jingles={intro:[392,494,587,784],show:[240,380,600],result:[523,659,784,1047],final:[392,523,659,784,1047],brief:[523,659,784]}
 ;(jingles[s]||[]).forEach((hz,i)=>setTimeout(()=>tone(hz,.35),160*i))
 if(s==='show'){
 let stage=document.querySelector('.stage')
 ;(r.shots||[]).forEach(([from,to,ice],i)=>{
 let src=stage.querySelector('[data-actor="'+from+'"]'),dst=stage.querySelector('[data-actor="'+to+'"]')
 if(!src||!dst)return
 let ball=document.createElement('div');ball.className='shot';ball.textContent=ice?'❄️':'🌀';stage.append(ball)
 const x=src.offsetLeft,y=dst.offsetLeft,delay=i*360+180
 ball.animate([{left:x+'px',bottom:'32%',opacity:1},{left:(x+y)/2+'px',bottom:'73%',opacity:1},{left:y+'px',bottom:'32%',opacity:1}],{duration:710,delay})
 setTimeout(()=>{src.classList.add('cheer');tone(520,.2)},delay)
 setTimeout(()=>{dst.classList.add(ice?'frost':'twist');tone(135,.4)},delay+710)
 })
 }
 if(r.n>12&&s==='result')document.querySelectorAll('.track i').forEach((el,i)=>{
 let p=r.p[i];el.animate([{left:Math.max(0,(p.steps-p.gain)*10)+'%'},{left:Math.min(100,p.steps*10)+'%'}],{duration:1400,easing:'ease-out'})
 })
}
