const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('show'))
nav.onclick=()=>{nav.classList.remove('show');menu.setAttribute('aria-expanded',false)}
const contactForm=document.querySelector('#contact-form')
if(contactForm){
 const status=contactForm.querySelector('.form-status')
 const saved=new URLSearchParams(location.search).get('saved')
 if(saved==='1')status.textContent="Thanks. We'll be in touch."
 if(saved==='0')status.textContent='Could not send your message. Try again.'
 contactForm.onsubmit=async event=>{
  event.preventDefault()
  const button=contactForm.querySelector('button')
  if(!contactForm.querySelector('input[name="interest[]"]:checked')){
   status.textContent='Choose what you are interested in.'
   return
  }
  button.disabled=true
  status.textContent='Sending…'
  try{
   const response=await fetch(contactForm.action,{method:'POST',body:new FormData(contactForm),headers:{Accept:'application/json','X-Requested-With':'fetch'}})
   const data=await response.json()
   status.textContent=data.message||(response.ok?"Thanks. We'll be in touch.":'Could not send your message. Try again.')
   if(response.ok)contactForm.reset()
  }catch{
   status.textContent='Could not send your message. Try again.'
  }
  button.disabled=false
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
;(()=>{
 const canvas=document.querySelector('.hero canvas'),ctx=canvas.getContext('2d')
 const {sin,cos,PI}=Math
 const finishes=[
  ['#67ccff','#018aff','#016be2','#003caa','#01277e'],
  ['#498aff','#154dbc','#01277e','#001d68','#00113e'],
  ['#99eaff','#42baff','#008fff','#006ae1','#003994']
 ]
 let visible=false,raf=0,last=-100,start=0
 // Two continuous strokes per digit, ordered by the logo's six rays.
 const curves=[
 [[.19,-.49],[-.015,-.54],[-.28,-.17],[-.27,.216]],
 [[.475,0],[.475,-.68],[1.045,-.68],[1.045,0]],
 [[.475,0],[.475,.68],[1.045,.68],[1.045,0]],
 [[-.27,.216],[-.27,.61],[.27,.61],[.27,.216],[.27,-.14],[-.19,-.14],[-.27,.216]],
 [[-.82,0],[-.36,-.02],[-.43,.73],[-1.045,.45]],
 [[-1.025,-.456],[-.46,-.72],[-.38,-.01],[-.82,0]]
 ]
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(10+x*(-15+6*x))}
 let bag=[],lastMode=-1,cycle=-1,mode
 function nextScene(){
  if(!bag.length){
   bag=[0,1,2]
   for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(bag[2]===lastMode)bag.reverse()
  }
  return lastMode=bag.pop()
 }
 const phoneGame=[
 [[-.7,-.44],[-.2,-.44],[.2,-.44],[.7,-.44]],
 [[.71,-.36],[1,-.36],[.96,-.25],[.96,0]],
 [[.96,0],[.96,.25],[1,.36],[.71,.36]],
 [[-.7,.44],[-.5,.44],[-.25,.44],[0,.44],[.25,.44],[.5,.44],[.7,.44]],
 [[-.96,0],[-.96,.25],[-1,.36],[-.71,.36]],
 [[-.71,-.36],[-1,-.36],[-.96,-.25],[-.96,0]]
 ]
 const bot=[
 [[.55,-.32],[.55,-.37],[.55,-.425],[.55,-.48]],null,null,
 [[.42,.11],[.45,.16],[.50,.18],[.55,.18],[.60,.18],[.65,.16],[.68,.11]]
 ]
 const buffer=document.createElement('canvas')
 const layer=buffer.getContext('2d')
 function details(alpha,t,ctx){
  if(alpha<=0)return
  ctx.save();ctx.globalAlpha=alpha
  const navy='#01277e',blue='#016be2',sky='#008fff',white='#fff'
  function bar(x,y,w,h,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r);ctx.fill()}
  function dot(x,y,r,c){bar(x,y,r*2,r*2,r,c)}
  if(mode===1){
   function finish(a,b,c){
    const g=ctx.createLinearGradient(-.18,-.48,.13,.49)
    g.addColorStop(0,a);g.addColorStop(.48,b);g.addColorStop(1,c);return g
   }
   bar(0,.043,2.2,1.031,.257,'#001958')
   bar(0,0,2.2,1.024,.257,finish('#89ddff',blue,navy))
   bar(0,-.017,2.18,.984,.246,finish('#55c6ff','#0178ef','#013596'))
   bar(0,-.014,1.44,1.012,.084,'#001343')
   bar(0,-.025,1.41,.97,.077,finish('#2264bb','#001442','#001137'))
   ctx.save()
   bar(0,-.025,1.308,.852,.047,finish('#050f48','#0c3897','#008fff'))
   ctx.clip()
   for(let j=0;j<38;j++){
    const x=.71-((j*.381+t*(.24+j%4*.14))%1.43),y=-.45+(j*.173)% .84
    bar(x,y,j%5?.012:.065,.009,.004,'#bcf4ff')
   }
   const px=.415-.1*(t-4)
   ctx.save();ctx.translate(px,-.163);ctx.rotate(-.42)
   ctx.strokeStyle='#70cfff';ctx.lineWidth=.019;ctx.beginPath();ctx.ellipse(0,0,.242,.044,0,0,2*PI);ctx.stroke()
   dot(0,0,.137,finish(white,'#6ae7ff',blue))
   ctx.beginPath();ctx.ellipse(0,0,.242,.044,0,0,PI);ctx.stroke();ctx.restore()
   for(let j=0;j<3;j++){
    ctx.beginPath();ctx.moveTo(-.7,.43)
    for(let k=0;k<=40;k++)ctx.lineTo(-.7+k*.035,.22+j*.078+.047*sin(k*.33+t*(1+j))+.025*cos(k*.54-t))
    ctx.lineTo(.7,.45);ctx.closePath();ctx.fillStyle=['#42baff','#016be2',navy][j];ctx.fill()
   }
   ctx.translate(-.21+.1*sin(t*3),.014+.094*cos(t*4));ctx.rotate(-.21-.18*sin(t*4))
   function shape(path,c){ctx.beginPath();ctx.moveTo(...path[0]);for(let p of path.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=c;ctx.fill()}
   shape([[-.11,-.047],[-.31-.04*sin(26*t),0],[-.11,.047]],'#69faff')
   shape([[-.11,0],[-.18,-.16],[.071,-.055],[.071,.055],[-.18,.16]],'#44caff')
   ctx.beginPath();ctx.moveTo(-.135,-.063);ctx.quadraticCurveTo(.07,-.112,.216,0);ctx.quadraticCurveTo(.07,.112,-.135,.063);ctx.closePath();ctx.fillStyle=white;ctx.fill()
   dot(.055,0,.051,navy);dot(.061,-.009,.027,sky)
   ctx.restore()
   for(let s of [-1,1]){
    const x=s*.898,y=s*.195
    dot(x,y,.135,navy);dot(x,y-.015,.115,'#4da7f7')
    dot(x+.014*sin(t*4),y-.021,.102,finish('#377ef3',navy,'#000934'))
    dot(x+.014*sin(t*4),y-.021,.068,'#0c327d')
    bar(s*.806,-.392,.069,.017,.008,white)
   }
   bar(-.896,.167,.247,.082,.02,navy);bar(-.896,.167,.082,.247,.02,navy)
   for(let j=0;j<4;j++){
    let x=.896+.103*cos(j*PI/2),y=-.189+.103*sin(j*PI/2)
    dot(x,y,.058,navy);dot(x,y-.012,.045,'rgb('+Math.round(255-175*Math.pow(Math.max(0,cos(t*6-j*PI/2)),5))+',250,255)')
   }
  }else{
   for(let j=0;j<4;j++){
    const a=-.716+j%2*.272,b=-.136+Math.floor(j/2)*.272
    const pulse=.107+.015*sin(t*5-j*1.6)
    bar(a,b,2*pulse,2*pulse,.05,[blue,navy,sky,blue][j])
    if(j===0)dot(a,b,.048,white)
    if(j===1)for(let k=-1;k<=1;k++)bar(a+.043*k,b,.021,.09+.03*k,.009,white)
    if(j===2){bar(a,b,.102,.025,.01,white);bar(a,b,.025,.102,.01,white)}
    if(j===3)bar(a,b,.098,.08,.015,white)
   }
   dot(.55,-.488,.067,sky)
   bar(.55,-.054,.639,.235,.11,navy)
   for(let sign of [-1,1]){
    bar(.55+sign*.145+.023*sin(t*4),-.055,.065,.125-.109*Math.pow(Math.max(0,cos(t*5)),38),.032,white)
    bar(.55+sign*.489,0,.088,.208,.044,blue)
   }
  }
  ctx.restore()
 }
 function draw(time){
  const w=canvas.width,h=canvas.height,size=Math.min(w,h)*.39
  ctx.clearRect(0,0,w,h)
  const current=Math.floor(time/8)
  if(current!==cycle){cycle=current;mode=nextScene()}
  const clock=time%8,phase=clock*PI/4
  const mix=ease((clock-2.25)/1.45)-ease((clock-6)/1.55)
  const icon=mode?mix:0
  ctx.setTransform(size,0,0,size,w*(.53-.03*mix),h*.485)
  const t=(1+cos(phase))*.5,turn=2*PI*ease((clock-.35)/2.05)+.23*t
  const tilt=.31*t*(1-mix)+.15*mix,yaw=-.49*t*(1-mix)-.13*mix
  const shadow=ctx.createRadialGradient(0,0,0,0,0,1)
  shadow.addColorStop(0,'#01277e30');shadow.addColorStop(1,'#016be200')
  ctx.save();ctx.translate(0,1.125-.425*mix);ctx.scale(.84+.32*mix,.084);ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore()
  if(mode===1){ctx.translate(0,.042*mix*sin(clock*3));ctx.rotate(mix*(-.13+.045*cos(clock*2)))}
  function project(x,y,z){
   let a=x*cos(yaw)+z*sin(yaw),b=z*cos(yaw)-x*sin(yaw)
   let depth=b*cos(tilt)+y*sin(tilt),k=6/(6-depth)
   return [a*k,(y*cos(tilt)-b*sin(tilt))*k,depth]
  }
  const spokes=Array.from({length:6},(_,i)=>{
   let angle=i*PI/3-PI/2+turn,r=.617+.095*t,z=(i%2?1:-1)*.09*t
   function point(u,v,d){return project((r+u)*cos(angle)-v*sin(angle),(r+u)*sin(angle)+v*cos(angle),z+d)}
   return {i,point,depth:point(0,0,0)[2],colors:finishes[[0,2,2,0,1,1][i]]}
  })
  const blend=mode===1?ease((clock-3.08)/.76)-ease((clock-5.83)/.76):0
  const cross=blend>0 && blend<1
  if(cross){
   if(buffer.width!==w||buffer.height!==h){buffer.width=w;buffer.height=h}
   layer.resetTransform()
   layer.clearRect(0,0,w,h)
   layer.setTransform(ctx.getTransform())
  }
  function strokes(ctx){
  if(ctx.globalAlpha>0)for(const {i,point,colors} of spokes.sort((a,b)=>a.depth-b.depth)){
   const curve=curves[i],n=curve.length-1
   const reverse=[false,false,false,true,false,true][i]
   function vertex(k,d){
    const [x,y]=curve[k],a=point((reverse?-1:1)*.446*(k/n-.5),0,d)
    const target=project(x,y,d*.66)
    const shape=(mode===1?phoneGame:bot)[i]
    const b=mode && shape?[shape[k][0]+d*.055,shape[k][1]-d*.09]:target
    return [a[0]+mix*(b[0]-a[0]),a[1]+mix*(b[1]-a[1])]
   }
   function path(d,radius){
    ctx.beginPath()
    if(mode===2 && icon>0 && (i>=4 || (mode===2 && (i===1||i===2)))){
     const phone=i<3,sign=(i===1||i===5)?-1:1,dir=i===4?-1:1
     const cx=phone?.55:-.58,rx=phone?.408:mode===1?.272:.36,ry=phone?.325:mode===1?.495:.36
     const pts=[0,1,2,3].map(k=>vertex(k,d))
     for(let j=0;j<=40;j++){
      let u=j/40,v=1-u,ang=PI*u
      const power=x=>Math.sign(x)*Math.pow(Math.abs(x),.31)
      let a=[cx-dir*rx*power(cos(ang))+d*.055,sign*ry*power(sin(ang))-d*.09]
      const p=pts[0].map((_,m)=>v**3*pts[0][m]+3*v*v*u*pts[1][m]+3*v*u*u*pts[2][m]+u**3*pts[3][m])
      ctx.lineTo(p[0]+icon*(a[0]-p[0]),p[1]+icon*(a[1]-p[1]))
     }
    }else{
    ctx.moveTo(...vertex(0,d))
    for(let k=1;k<n;k+=3)ctx.bezierCurveTo(...vertex(k,d),...vertex(k+1,d),...vertex(k+2,d))
    }
    ctx.lineWidth=2*radius*(1-.49*mix+icon*(mode===1?(i===0||i===3?-.17:.26):i===0||i===3?-.334:-.238))
    ctx.lineCap=ctx.lineJoin='round'
    ctx.stroke()
   }
   const center=point(0,0,0),mid=[center[0]*(1-mix)+[0,.76,.76,0,-.76,-.76][i]*mix,center[1]*(1-mix)]
   function gradient(stops){
    let g=ctx.createLinearGradient(mid[0]-.24,mid[1]-.28,mid[0]+.24,mid[1]+.28)
    stops.forEach(([p,c])=>g.addColorStop(p,c));return g
   }
   const side=gradient([[0,colors[1]],[.38,colors[3]],[.62,colors[4]],[1,colors[2]]])
   ctx.strokeStyle=side
   for(let j=0;j<=32;j++)path(-.123+.0076*j,.159)
   ctx.strokeStyle=gradient([[0,'#ffffff'],[.35,colors[0]],[.65,colors[2]],[1,colors[4]]])
   path(.125,.159)
   ctx.strokeStyle=gradient([[0,colors[0]],[.26,colors[1]],[.58,colors[2]],[1,colors[3]]])
   path(.139,.149)
  }
  }
  if(cross){
   // Blend complete images so overlapping highlights fade as one.
   strokes(layer)
   ctx.save()
   ctx.resetTransform()
   ctx.globalAlpha=1-blend
   ctx.drawImage(buffer,0,0)
   ctx.restore()
   layer.resetTransform()
   layer.clearRect(0,0,w,h)
   layer.setTransform(ctx.getTransform())
   const grow=.94+.06*blend
   layer.scale(grow,grow)
   details(1,clock,layer)
   ctx.save()
   ctx.resetTransform()
   ctx.globalAlpha=blend
   ctx.drawImage(buffer,0,0)
   ctx.restore()
  }else if(blend===1)details(1,clock,ctx)
  else{
   strokes(ctx)
   if(mode===2)details(ease((clock-3.32)/.4)-ease((clock-5.99)/.38),clock,ctx)
  }
  ctx.resetTransform()
 }
 function loop(ms){
  if(!start)start=ms
  if(ms-last>(mode===1?14:30)){draw((ms-start)/1000);last=ms}
  raf=requestAnimationFrame(loop)
 }
 function update(){
  cancelAnimationFrame(raf)
  if(!visible)return
  const ratio=Math.min(2,devicePixelRatio)
  canvas.width=Math.round(canvas.clientWidth*ratio);canvas.height=Math.round(canvas.clientHeight*ratio)
  draw(start && !reduced.matches?(performance.now()-start)/1000:0)
  if(!reduced.matches)raf=requestAnimationFrame(loop)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
 new ResizeObserver(update).observe(canvas)
 reduced.addEventListener('change',update)
})()
