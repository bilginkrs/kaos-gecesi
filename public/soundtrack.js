// One music bus per arrangement, separate effects bus. All times are AudioContext seconds.
var Music=(function(){
 var ctx,master,music,fx,bus,noise,playing=false,quiet=false,track='lobby',step=0,next=0,variant=0,last=null,previous={},lastFx={},tick=-1
 // tempo, tonic, minor, chords, two phrases in scale degrees, voice, groove
 var tunes={
 lobby:[106,62,0,'04531450','024-74-2 1-42-10- 3245764- 2-1-0---','47-54-20 1-24-4-- 5-743-21 210-----','bell','swing'],
 snow:[136,57,1,'05340654','0-02-43- 2-20-4-- 3-35-76- 4-21-0--','40-4-720 5-3-2-1- 30-3-654 24-2-0--','pluck','drive'],
 gift:[122,59,1,'00430564','0--0-1-- 0--0-4-- 3--3-2-- 1---4---','04-0-4-- 04-0-54- 3-2-10-- 4---1---','wood','clock'],
 dash:[151,65,0,'03405410','0242-4-2 35-6-53- 42-4-20- 12-1-0--','47-4-720 35-3-531 24-2-420 12-4-0--','reed','march'],
 bluff:[90,58,1,'01340530','0--2-1-- --42-1-- 3--5-4-- --2-0---','4--2-0-- --1-2--- 5--3-2-- 1---0---','wood','swing'],
 spy:[76,57,1,'00530140','0---4--- --1---2- 3-----2- ----1---','4-----2- --0----- 1---3--- --2---0-','soft','hush'],
 isle:[98,61,1,'53640354','5-3-2--- 0--2-4-- 6-4-3--- 2--1-0--','7---5-3- 0-4-2--- 6---4-2- 1-2-0---','glass','sea'],
 friends:[111,60,0,'05143040','2-24-5-4 2-1-0--- 1-13-4-3 2---0---','4--2-4-- 5-7-5--- 3--1-3-- 2-4-0---','pluck','swing'],
 quiz:[100,55,1,'03540134','0-2-4--- --3-2--- 5-4-2--- --1-0---','4---2-0- --1---3- 5---4-2- 1-------','soft','clock'],
 gates:[115,62,0,'03450140','0--4-7-- 5--3-1-- 4--6-5-- 2-1-0---','27-4-2-- 35-3-1-- 46-4-2-- 10-2-0--','bell','march'],
 catch:[128,64,0,'03540140','420-2-4- 531-3-5- 754-2-4- 21-0----','7-4-20-- 5-3-10-- 4-2-42-- 1-20----','bell','swing'],
 pairs:[84,65,0,'02453140','0-24-7-- 2-46-5-- 4-20-1-- 0-------','7-54-2-- 6-42-1-- 4-31-2-- 0-------','glass','hush'],
 sort:[117,58,0,'04305140','0-4--20- 4-6--42- 3-5--31- 2-1--0--','24-2--40 46-4--62 35-3--51 10-1--20','wood','drive'],
 beat:[106,60,0,'05243140','0------- 5------- 2------- 4-------','4------- 2------- 1------- 0-------','soft','hush'],
 final:[144,62,1,'05346040','0-24-74- 5-35-76- 3-53-42- 4-21-0--','0-0-24-7 5-5-35-7 6-6-43-2 1-2-0---','reed','drive'],
 win:[118,65,0,'03405140','0-24-7-- 5-35-7-- 6-4-2-4- 7-------','74-2-420 53-1-531 46-4-642 7---0---','bell','march']
 }
 function by(id){return document.getElementById(id)}
 function gain(to,v){var a=ctx.createGain();a.gain.value=v;a.connect(to);return a}
 function init(){
  ctx=new (window.AudioContext||window.webkitAudioContext)()
  var limiter=ctx.createDynamicsCompressor();limiter.connect(ctx.destination)
  master=gain(limiter,0);music=gain(master,Number(by('bgVol').value)/100);fx=gain(master,Number(by('fxVol').value)/100)
  noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
  var a=noise.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1
  setInterval(schedule,45)
 }
 function voice(dest,t,f,end,d,v,type,attack){
  var o=ctx.createOscillator(),a=gain(dest,0)
  o.type=type||'sine';o.frequency.setValueAtTime(f,t)
  if(end!==f)o.frequency.exponentialRampToValueAtTime(end,t+d)
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+(attack||.008));a.gain.exponentialRampToValueAtTime(.00001,t+d)
  o.connect(a);o.start(t);o.stop(t+d+.01)
 }
 function hiss(dest,t,d,v,f){
  var o=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),a=gain(dest,0)
  o.buffer=noise;filter.type='bandpass';filter.frequency.value=f
  o.connect(filter);filter.connect(a);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.start(t);o.stop(t+d)
 }
 function hz(m){return 440*Math.pow(2,(m-69)/12)}
 function note(t,f,type,v,len){
  var timbre=type==='reed'||type==='pluck'?'triangle':'sine'
  voice(bus,t,f,f,len,v,timbre,type==='soft' ? 0.075:.009)
  if(type==='bell'||type==='glass')voice(bus,t,f*2.01,f*2,len*.6,v*.29)
  if(type==='wood')voice(bus,t,f*3,f*2.99,.085,v*.37)
  if(type==='reed')voice(bus,t,f*1.006,f*1.006,len*.88,v*.32)
 }
 function bar(i,t){
  var a=tunes[track],b=30/a[0],pos=i%8,j=Math.floor(i/8),ch=Number(a[3][j%8]),style=a[7],scale=a[2]?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
  function pitch(n){return hz(a[1]+scale[n%7]+12*Math.floor(n/7))}
  var phrase=a[4+((Math.floor(i/32)+variant)%2)].replace(/ /g,''),n=phrase[i%32]
  if(style==='swing'&&pos%2)t+=b*.24
  if(n!=='-'&&j%16!==15)note(t,pitch(+n),a[6],.145,a[6]==='soft'?b*6:a[6]==='wood'?b*1.45:b*3.4)
  if(!pos||pos===4&&style!=='hush')note(t,pitch(ch+(pos?4:0))/4,'bass',.21,b*(style==='hush'?10:3))
  if(pos===0||pos===4&&style==='sea'){
   note(t,pitch(ch+2)/2,'soft',.065,b*7);note(t,pitch(ch+4)/2,'soft',.068,b*7)
  }
  if(style==='hush')return
  if(style==='clock'){if(pos%2===0)note(t,pos%4?1100:820,'wood',.053,.075);return}
  if(style==='sea'){if(!pos)hiss(bus,t,.99,.05,1050);return}
  if(pos===0||pos===4||style==='drive'&&pos%2===0)voice(bus,t,138,44,.23,.21)
  if(pos===2||pos===6)hiss(bus,t,.17,.095,1800)
  if(pos%2)hiss(bus,t,.1,.048,7500)
  if(style==='march'&&pos===7)hiss(bus,t,.12,.07,2400)
  if(j%4===3&&pos===6)note(t,pitch(ch+7),'bell',.05,.55)
 }
 function schedule(){
  if(!playing||quiet||!bus||track==='pause'||ctx.state==='suspended')return
  if(next<ctx.currentTime)next=ctx.currentTime+.02
  while(next<ctx.currentTime+.18){bar(step++,next);next+=30/tunes[track][0]}
 }
 function switchTo(k){
  if(k==='pause'||track===k&&bus)return
  track=k
  if(!ctx)return
  if(bus){var old=bus;old.gain.setTargetAtTime(0,ctx.currentTime,.095);setTimeout(function(){old.disconnect()},850)}
  bus=gain(music,0);bus.gain.setTargetAtTime(1,ctx.currentTime,.12)
  step=0;variant=1-variant;next=ctx.currentTime+.06;schedule()
 }
 function levels(){
  if(!ctx)return
  music.gain.setTargetAtTime(Number(by('bgVol').value)/100,ctx.currentTime,.03)
  fx.gain.setTargetAtTime(Number(by('fxVol').value)/100,ctx.currentTime,.03)
  master.gain.setTargetAtTime(playing&&!quiet?1:0,ctx.currentTime,.02)
  by('sound').textContent=playing?'♫ Sustur':'♫ Ses aç'
 }
 function toggle(){
  try{if(!ctx)init();ctx.resume();playing=!playing;levels();switchTo(track);if(playing)effect('join')}
  catch(e){by('sound').textContent='Ses desteklenmiyor'}
 }
 function tone(f,d,v){if(playing&&!quiet)voice(fx,ctx.currentTime,f,f,d||.25,v||.11)}
 function effect(k){
  if(!playing||quiet)return
  var t=ctx.currentTime
  if(t-(lastFx[k]||-2)<.13)return
  lastFx[k]=t
  var seq={join:[72,79],intro:[60,64,67,72],good:[67,72,76],win:[60,67,72,76,79,84],ice:[83,95,88],lock:[77,72],spy:[57,58,52],step:[58],pass:[64,71],go:[72,79,84],tick:[84]}[k]
  if(seq)seq.forEach(function(n,i){voice(fx,t+i*.095,hz(n),hz(n),.39,.15,'triangle')})
  if(k==='throw'||k==='pass')hiss(fx,t,.29,.27,2800)
  if(k==='jump')voice(fx,t,235,730,.23,.15)
  if(k==='hit'||k==='boom'){hiss(fx,t,k==='boom' ? 0.84:.32,.38,k==='boom'?460:1550);voice(fx,t,176,39,k==='boom' ? 0.8:.25,.38)}
  if(k==='sink'){hiss(fx,t,.75,.22,1900);[0,.09,.18].forEach(function(d){voice(fx,t+d,240+d*950,640,.24,.13)})}
  if(k==='door')voice(fx,t,226,902,.44,.13)
  if(k==='miss')voice(fx,t,340,102,.34,.17,'triangle')
  if(k==='reveal')hiss(fx,t,.48,.22,4400)
 }
 function frame(f){
  if(!f||!playing||quiet)return
  f.players.forEach(function(p){
   var prev=previous[p[0]]
   if(prev){
    if(p[6]>prev[6]+200)effect('throw')
    if(p[3]>prev[3]+200)effect('jump')
    if(p[4]>prev[4]+200)effect('hit')
   }
   previous[p[0]]=p
  })
 }
 function scene(r){
  var s=r.s,m=r.mode,g=r.party||{},k='lobby'
  quiet=r.screen==='tv'&&!r.host
  if(s==='done')k='win'
  else if(s==='result')k='pause'
  else if(s==='lobby'||s==='intro')k='lobby'
  else if(s==='final'||r.n>12&&s!=='play')k='final'
  else if(s==='vote'||s==='door'||s==='attack'||s==='show')k='gates'
  else k=tunes[m]?m:r.cat==='Emoji sineması'?'friends':'quiz'
  if(k==='pause'){
   if(bus&&track!=='pause'){bus.gain.setTargetAtTime(0,ctx.currentTime,.09)};track='pause'
  }else switchTo(k)
  if(last===null||last.rev!==r.rev){
   previous={};tick=-1
   if(ctx)levels()
   effect(({intro:'intro',door:'door',show:'ice',boom:'boom',sink:'sink',done:'win',result:'good',clue:'spy',detect:'reveal',suspect:'spy',play:'go',dash:'go',final:'intro',write:'reveal',pass:'pass'})[s]||'')
  }else{
   if(s==='lobby'&&r.p.length>last.p.length)effect('join')
   if(s==='pass'&&last.party&&last.party.holder!==g.holder)effect('pass')
   if(r.ready>last.ready)effect('lock')
   if(s==='dash'&&r.p.some(function(p){return r.live[p.i]!==last.live[p.i]}))effect('step')
   if(s==='play'&&m!=='snow')r.p.forEach(function(p){
    var delta=(r.live[p.i]||0)-(last.live[p.i]||0)
    if(delta)effect(delta>0?'join':'miss')
   })
  }
  last=r
 }
 function clock(n){if(n!==tick&&n<=3&&n>0&&track!=='pause')effect('tick');tick=n}
 return {scene:scene,frame:frame,toggle:toggle,levels:levels,clock:clock,tone:tone,effect:effect,current:function(){return track}}
})()
