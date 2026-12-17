(()=>{
const N=[1,39,126],B=[1,107,226],S=[0,143,255],W=[239,248,255],P=[141,207,255],T=Math.PI*2
const rotate=([x,y,z],a,b,d)=>{
 let c=Math.cos,s=Math.sin
 ;[x,y]=[x*c(d)-y*s(d),y*c(d)+x*s(d)]
 ;[x,z]=[x*c(b)+z*s(b),z*c(b)-x*s(b)]
 return [x,y*c(a)-z*s(a),z*c(a)+y*s(a)]
}
function model(id,t,put){
 const box=(x,y,z,w,h,d,r,color,rz=0,ry=0,rx=0)=>put([x,y,z],[w,h,d],r,color,[rx,ry,rz])
 const disc=(x,y,z,r,h,col)=>box(x,y,z,r*2,h,r*2,'disc',col)
 if(id==='games'){
  box(0,0,0,4.6,.82,3.3,.35,N)
  box(0,.22,0,4.55,.5,3.26,.23,S)
  box(0,.35,0,4.5,.43,3.2,.21,W)
  for(let x of [-1.65,1.65])for(let z of [-1,1])disc(x,-.44,z,.27,.22,B)
  for(let [r,y,col] of [[.88,.59,B],[.74,.68,N],[.55,.78,S],[.41,.86,N]])disc(-.97,y,0,r,.16,col)
  let a=.27*Math.sin(t*1.8)
  box(-.97-.72*Math.sin(a),.83+.72*Math.cos(a),0,.36,1.45,.36,'disc',P,a)
  box(-.97-1.48*Math.sin(a),.83+1.48*Math.cos(a),0,1.34,1.34,1.34,.67,B)
  for(let j=0;j<3;j++){
   let x=[.48,1.39,1.04][j],z=[.47,.24,-.64][j]
   disc(x,.6,z,.437,.14,N);disc(x,.76-.13*Math.max(0,Math.sin(t*3-j*2))**8,z,.35,.29,[S,B,S][j])
  }
  for(let i=-2;i<=2;i++)box(i*.24,-.09,1.65,.13,.12,.04,.02,i===1?W:S)
 }else if(id==='automation'){
  // Two-link inverse kinematics. Transfer the upper cube, then reverse.
  const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
  let u=5-Math.abs(5-t%10),move=ease((u-1.65)/1.75)
  let closed=ease((u-.48)/.32)-ease((u-4.03)/.32)
  let lift=ease((u-.8)/.95)-ease((u-3.28)/.75)
  let x=.34+move*1.55,y=-1.49+.81*move+lift*(1.74-.81*move)
  let wrist=y+.89+.53*(1-ease(u/.48)+ease((u-4.35)/.65))
  const bx=-1.67,by=-.93,L=2.09
  let dx=x-bx,dy=wrist-by,d=Math.hypot(dx,dy)
  let h=Math.sqrt(Math.max(0,L*L-d*d/4))
  const ex=bx+dx/2-h*dy/d,ey=by+dy/2+h*dx/d
  disc(bx,-1.83,0,1.02,.34,N)
  disc(bx,-1.61,0,.94,.13,S)
  disc(bx,-1.43,0,.83,.28,W)
  disc(bx,-1.25,0,.61,.19,B)
  function link(a,b,c,d,w,col){
   let theta=Math.atan2(a-c,d-b),cx=(a+c)/2,cy=(b+d)/2
   box(cx,cy,0,w,L,.54,.18,col,theta)
   box(cx,cy,.276,w*.53,L*.57,.055,.025,N,theta)
   box(cx,cy,.311,w*.16,L*.42,.025,.01,S,theta)
  }
  link(bx,by,ex,ey,.8,B)
  link(ex,ey,x,wrist,.65,W)
  function joint(a,b,r){
   for(let [k,z,col] of [[1,.75,N],[.82,.81,B],[.62,.85,W],[.43,.89,N],[.26,.93,S]])
    box(a,b,0,2*r*k,z,2*r*k,'disc',col,0,0,Math.PI/2)
  }
  joint(bx,by,.56);joint(ex,ey,.49);joint(x,wrist,.35)
  box(x,wrist-.32,0,1.12,.2,.47,.09,N)
  for(let sign of [-1,1]){
   let px=x+sign*(.63-.17*closed)
   box(px,wrist-.64,0,.145,.73,.4,.06,B)
   box(px,wrist-.94,0,.15,.19,.41,.06,S)
  }
  for(let a of [.34,1.89]){
   box(a,-2.03,0,1.22,.18,1.19,.08,N)
   box(a,-1.93,0,1.11,.06,1.05,.025,S)
  }
  function cube(a,b,col){
   box(a,b,0,.8,.8,.8,.115,col)
   for(let i=0;i<6;i++){
    let angle=i*T/6
    box(a+.153*Math.sin(angle),b+.153*Math.cos(angle),.406,.08,.18,.024,.012,W,-angle)
   }
  }
  cube(1.89,-1.49,N);cube(x,y,S)
 }else{
  box(-.28,.35,-.85,4.55,3.04,.24,.12,N)
  box(-.28,-1.19,.38,4.64,.2,2.83,.098,B)
  box(-.28,-1.1,.38,4.61,.12,2.8,.055,P)
  for(let i=0;i<11;i++)for(let j=0;j<4;j++)box(-2.08+i*.36,-1.024,-.42+j*.32,.31,.055,.25,.026,N)
  box(-.28,-1.03,1.2,1.36,.04,.65,.019,W)
  for(let mobile of [false,true]){
   let x=mobile?1.63:-.28,y=mobile?.05+.14*Math.sin(t*1.6):.35,z=mobile?1.38:-.71,w=mobile?1.31:4.26,h=mobile?2.62:2.72
   if(mobile)box(x,y,z-.15,w+.15,h+.16,.32,.155,N)
   box(x,y,z,w,h,.068,.033,W)
   box(x,y+h*.38,z+.04,w*.89,.34,.05,.024,B)
   for(let i=0;i<6;i++){
    let height=.44+.75*(.5+.5*Math.sin(i*1.25+t*1.45))
    box(x+(i-2.5)*w*.14,y-.62+height/2,z+.06,w*.099,height,.08,.038,[N,B,S][i%3])
   }
   box(x,y-.89,z+.05,w*.84,.11,.06,.03,P)
   box(x,y-1.09,z+.05,w*.55,.09,.06,.03,S)
  }
 }
}
const meshes={"automation":[429936,[0,1440,2880,4320,5760,8676,11592,14508,17424,20340,23256,24696,26136,27576,29016,30456,31896,33336,34776,36216,37656,39096,40536,41976,43416,44856,47772,50688,53604,56520,59436,62352,65268,68184,71100,74016,76932,79848,82764,85680,88596,91512,94428,97344,100260,103176,106092,109008,111924]],"games":[189120,[0,2916,5832,8748,10188,11628,13068,14508,15948,17388,18828,20268,21708,51984,53424,54864,56304,57744,59184,60624,61524,62424,63324,64224,65124]],"applications":[116256,[0,2916,5832,6732,7632,8532,9432,10332,11232,12132,13032,13932,14832,15732,16632,17532,18432,19332,20232,21132,22032,22932,23832,24732,25632,26532,27432,28332,29232,30132,31032,31932,32832,33732,34632,35532,36432,37332,38232,39132,40032,40932,41832,42732,43632,44532,45432,46332,47232,48132,49032,49932,50832,51732,52632,53532,54432,55332,56232,59148,60048,60948,61848,62748,63648,64548,65448,66348,67248,68148]]}
const dots=false
document.querySelectorAll('.model').forEach(async canvas=>{
 const name=canvas.closest('section').id
 canvas.style.background='url('+(name==='automation'?'arm':name)+'.webp) center/contain no-repeat'
 if(reduced.matches)return
 const raw=Uint8Array.from(atob(meshData[name==='automation'?'arm':name]),char=>char.charCodeAt(0)).buffer
 const [offset,ranges]=meshes[name]
 if(!raw||raw.byteLength!==offset+2*ranges[ranges.length-1])return
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 if(!gl)return
 const id=canvas.closest('section').id,program=gl.createProgram()
 function shader(type,src){
  let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 shader(gl.VERTEX_SHADER,`attribute vec3 p,n;uniform vec3 c,pos;uniform mat3 local;uniform float heightScale;uniform vec3 view;varying vec3 normal,col,coord,axis;varying float depthTone;
 void main(){
 float a=view.x,b=view.y;
 mat3 rot=mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b));
 vec3 q=rot*(local*(p*vec3(1.,heightScale,1.))+pos);
 gl_Position=vec4(q.xy/view.z,-q.z*.12,1.-q.z*.038);
 depthTone=q.z;normal=rot*local*n;col=c;coord=p*vec3(1.,heightScale,1.);axis=n;}`)
 shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 normal,col,coord,axis;varying float depthTone;
 uniform float resolution;
 uniform float dotted;
 void main(){
 if(dotted>.5){
 vec3 m=normalize(normal),an=abs(axis);
 vec2 uv=an.z>=max(an.x,an.y)?coord.xy:(an.x>an.y?coord.yz:coord.xz);
 float pitch=clamp(135./resolution,.18,.4);
 float dist=length(fract(uv*21.+.5)-.5);
 float rim=1.-abs(m.z);
 float ink=1.-col.r*.77;
 float radius=.17+.105*ink+.105*rim;
 float dots=1.-smoothstep(radius-pitch*.54,radius+pitch*.54,dist);
 float v=clamp(.64+.15*depthTone+.19*m.x+.1*m.y+.09*col.g,.0,1.);
 vec3 blue=floor(vec3(5.+14.*v*v*v,44.+104.*v*v,229.)+.5)/255.;
 float opacity=.19+.79*v;
 float coverage=clamp(dots*(.45+.84*ink)+.19*rim+.065*ink,0.,1.);
 gl_FragColor=vec4(mix(vec3(1.),blue,1.-pow(max(0.,1.-opacity*coverage),1.7)),1.);}
 else {
 vec3 nrm=normalize(normal);
 vec3 refl=reflect(vec3(0.,0.,-1.),nrm);
 vec3 navy=vec3(1.,39.,126.)/255.,azure=vec3(0.,143.,255.)/255.;
 float light=clamp(.46+.34*nrm.y-.23*nrm.x+.22*coord.y+.12*coord.x,0.,1.);
 vec3 base=mix(navy*.44,navy*1.1,light);
 if(col.g>.3)base=mix(navy*.62,vec3(1.,107.,226.)/255.,light);
 if(col.g>.49)base=mix(navy,azure,light);
 if(col.r>.4)base=mix(vec3(.37,.57,.81),vec3(.97,.99,1.),light+.07);
 float edge=pow(1.-abs(nrm.z),3.);
 float strip=abs(refl.x+.46*refl.y+.63);
 float gleam=.19*(1.-smoothstep(.01,.085,strip))+.19*(1.-smoothstep(.08,.34,strip));
 float ceiling=smoothstep(.55,.96,refl.y);
 float spec=pow(max(0.,dot(refl,normalize(vec3(.53,.64,.55)))),36.);
 vec3 finish=base+(col.r>.4?.16:1.)*vec3(.68,.87,1.)*(gleam+.24*ceiling+.74*spec)+edge*vec3(.25,.54,.88);
 gl_FragColor=vec4(finish,1.);
 }
 }`)
 gl.linkProgram(program);gl.useProgram(program);gl.uniform1f(gl.getUniformLocation(program,"dotted"),dots?1:0);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(raw,0,offset/4),gl.STATIC_DRAW)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(raw,offset),gl.STATIC_DRAW)
 const [color,position,orientation,scale]=['c','pos','local','heightScale'].map(k=>gl.getUniformLocation(program,k))
 const parts=[]
 model(id,0,(pos,size)=>parts.push(size[1]))
 ;['p','n'].forEach((name,i)=>{let a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,12*i)})
 const resolution=gl.getUniformLocation(program,'resolution')
 let loc=gl.getUniformLocation(program,'view'),active=false,x=0,y=0,dx=0,dy=0,last=-100
 function frame(ms){
  if(!active)return
  if(!reduced.matches)requestAnimationFrame(frame)
  if(ms-last<30&&ms)return
  last=ms
  let t=ms*(dots?.001:.00068),s=Math.min(1400,Math.round(canvas.clientWidth*Math.max(2,devicePixelRatio)))
  if(canvas.width!==s||canvas.height!==s){canvas.width=canvas.height=s;gl.viewport(0,0,s,s);gl.uniform1f(resolution,s)}
  x+=(dx-x)*.13;y+=(dy-y)*.13
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform3f(loc,(id==='games'?.59:id==='applications'?.32:.29)+x,(id==='applications'?-.38:id==='automation'?-.29:.42)+y+.12*Math.sin(t*.7),3.38)
  let i=0
  model(id,t,(pos,size,r,col,angles)=>{
   gl.uniform3fv(position,pos)
   gl.uniform3fv(color,col.map(k=>k/255))
   gl.uniform1f(scale,size[1]/parts[i])
   gl.uniformMatrix3fv(orientation,false,[[1,0,0],[0,1,0],[0,0,1]].flatMap(axis=>rotate(axis,...angles)))
   gl.drawElements(gl.TRIANGLES,ranges[i+1]-ranges[i],gl.UNSIGNED_SHORT,ranges[i]*2)
   i++
  })
  if(canvas.style.background!=='none')canvas.style.background='none'
 }
 canvas.onpointermove=e=>{let r=canvas.getBoundingClientRect();dx=(e.clientY-r.top-r.height/2)/r.height*.46;dy=(e.clientX-r.left-r.width/2)/r.width*.65}
 canvas.onpointerleave=()=>{dx=dy=0}
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!active){active=true;requestAnimationFrame(frame)}else if(!e.isIntersecting)active=false}).observe(canvas)
})
})()
