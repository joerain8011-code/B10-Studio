;(()=>{
const btn=document.getElementById('inspect3d')
if(window.WrapFiles){btn.hidden=true;return}
btn.onclick=()=>{
 const T=window.THREE
 let renderer
 try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}
 catch(e){return alert('3D 检视需要 WebGL，请开启浏览器硬件加速后重试。')}
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,40,40000)
 const {w:L,h:h,width:b,r,front,wb}=car,paint=s.paint
 const profiles={
 B10:[[0,805],[150,703],[500,596],[1135,515],[1700,132],[2100,25],[3000,7],[3930,46],[4210,90],[4515,565]],
 B01:[[0,763],[220,639],[600,540],[1220,446],[1810,127],[2150,21],[2440,4],[2930,31],[3320,108],[4210,378],[4770,446]],
 Seagull:[[0,770],[150,666],[783,491],[1500,49],[1830,7],[2050,5],[3350,44],[3540,88],[3780,575]],
 Zeekr007:[[0,746],[72,632],[290,561],[705,492],[1300,426],[1860,103],[2130,24],[2410,3],[2840,7],[3330,74],[4430,381],[4780,420],[4865,609]],
 Lynk03:[[0,790],[145,582],[400,508],[1330,436],[1910,80],[2150,16],[2440,4],[2950,27],[3300,96],[4030,393],[4684,421]]
 }
 const controls=car.profile||profiles[key],hood=dims(key,2).h
 function top(x){
  let i=1;while(i<controls.length-1&&controls[i][0]<x)i++
  const [a,c]=controls[i-1],[b,d]=controls[i]
  return c+(d-c)*(x-a)/(b-a)
 }
 const width=(x,y)=>b*.5*(.99-.195*Math.max(0,1-y/(h*.44))**1.6-.12*Math.max(0,1-Math.min(x,L-x)/500)**2-.045*Math.max(0,(y/h-.65)/.24)**2)
 const bottom=x=>h*(.88-.075*Math.max(0,1-Math.min(x,L-x)/390))
 function texture(i){
  const old=[idx,s,W,H]
  try{
   idx=i;s={...data[i],show:false};let d=dims(key,i);W=d.w;H=d.h
   const canvas=document.createElement('canvas');canvas.width=Math.round(W*.54);canvas.height=Math.round(H*.54)
   let c=canvas.getContext('2d');c.scale(canvas.width/W,canvas.height/H);c.fillStyle=paint;c.fillRect(0,0,W,H)
   render(c,'preview')
   let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
  }finally{[idx,s,W,H]=old}
 }
 const maps=data.map((_,i)=>texture(i))
 function mesh(g,color,map){
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color,map:map||null,side:T.DoubleSide,roughness:.54}))
  scene.add(m);return m
 }
 function grid(n,m,fn,color,map){
  const p=[],uv=[],ix=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   let u=i/n,v=j/m,[x,y,z,a=u,d=1-v]=fn(u,v)
   p.push(x-L/2,h/2-y,z);uv.push(a,d)
   if(i<n&&j<m){let k=j*(n+1)+i;ix.push(k,k+1,k+n+1,k+n+1,k+1,k+n+2)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals();mesh(g,color,map)
 }
 for(let sign of [1,-1]){
  grid(160,32,(u,v)=>{
   let x=u*L,y=top(x)+(bottom(x)-top(x))*v
   return [x,y,sign*width(x,y),sign===1?u:1-u,1-y/h]
  },0xffffff,maps[sign===1?0:1])
 }
 function cap(start,end,color,map,inset=0){
  grid(56,32,(u,v)=>{
   let x=start+(end-start)*v,y=top(x),z=(2*u-1)*(width(x,y)-inset)
   return [x,y-48*(1-(z/width(x,y))**2)-(inset?5:0),z,u,v]
  },color,map)
 }
 cap(0,hood,0xffffff,maps[2]);cap(hood,L,paint)
 let [roof,back,trunk]=car.roofline||{B10:[2040,4140,L],Seagull:[1510,3490,L],B01:[2170,3210,4170],Zeekr007:[2070,3290,4420],Lynk03:[2040,3190,4000]}[key]
 cap(hood+10,roof,0x233443,null,80);cap(roof+70,back-75,0x19212b,null,100);cap(back,trunk,0x233443,null,78)
 for(const x of [0,L]){
  grid(48,28,(u,v)=>{
   let t=top(x)-48*(1-(2*u-1)**2),y=t+(bottom(x)-t)*v
   return [x,y,(2*u-1)*width(x,Math.max(top(x),y)),1-u,1-y/h]
  },x?0xffffff:paint,x?maps[3]:null)
 }
 function box(x,y,z,a,d,w,col){
  const m=mesh(new T.BoxGeometry(a,d,w),col);m.position.set(x-L/2,h/2-y,z);return m
 }
 box(L/2,h*.855,0,L*.83,75,b*.9,0x181c21)
 let nose=top(0),gap=bottom(0)-nose
 if(key==='Zeekr007'||car.profile){
  box(-2,nose+36,0,18,101,b*.82,0x141920)
  box(-13,nose+30,0,6,14,b*.795,0xeaffff)
 }
 box(-2,nose+gap*.7,0,20,gap*.42,b*.70,0x171d22)
 for(let sign of [-1,1]){
  if(key!=='Zeekr007'&&!car.profile)box(-4,nose+gap*.18,sign*b*.289,24,68,b*.24,0x20272e)
  if(key!=='Zeekr007'&&!car.profile)box(-18,nose+gap*.16,sign*b*.289,6,22,b*.215,0xedffff)
  for(const x of [front,front+wb]){
   function disk(radius,thickness,offset,color){
    const m=mesh(new T.CylinderGeometry(radius,radius,thickness,64),color)
    m.rotation.x=Math.PI/2;m.position.set(x-L/2,r-h/2,sign*(b*.5+offset))
   }
   disk(r,225,-110,0x13151a);disk(r*.73,18,3,0xa3a9b0);disk(r*.67,20,5,0x232a33)
   for(let i=0;i<10;i++){
    let a=i*Math.PI/5
    box(x+r*.37*Math.sin(a),h-r+r*.37*Math.cos(a),sign*(b*.5+17),34,r*.62,8,0xb8c0ca).rotation.z=a
   }
   disk(r*.19,20,18,0x414951)
  }
 }
 const light=new T.DirectionalLight(0xfffafa,1.55);light.position.set(-4,9,5)
 scene.add(light,new T.HemisphereLight(0xf7faff,0xc2c8da,2.1))
 const dialog=document.createElement('dialog')
 dialog.style.cssText='max-width:none;max-height:none;width:100vw;height:100vh;overflow:hidden;padding:0;background:radial-gradient(ellipse at center,#445164,#171c26 75%);color:white;border:none'
 dialog.innerHTML='<header><b>'+car.name+'</b>　3D 贴膜检视 · 估绘模型 <button class="push">返回编辑 ×</button></header><nav style="justify-content:center;flex-wrap:wrap">拖动旋转 · 滚轮缩放　</nav>'
 const canvas=renderer.domElement
 canvas.style.cssText='display:block;width:100%;height:calc(100% - 146px);touch-action:none;cursor:grab;background:transparent'
 dialog.insertBefore(canvas,dialog.lastChild);document.body.append(dialog);dialog.showModal()
 let a=-.64,e=.32,zoom=1,drag
 function draw(){
  const ratio=canvas.clientWidth/canvas.clientHeight
  camera.aspect=ratio;camera.updateProjectionMatrix()
  const d=Math.max(1.21,2.13/ratio)*L/zoom
  camera.position.set(d*Math.sin(a)*Math.cos(e),d*Math.sin(e),d*Math.cos(a)*Math.cos(e));camera.lookAt(0,0,0);renderer.render(scene,camera)
 }
 function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}
 for(const [label,yaw,pitch] of [['复位',-.64,.32],['左侧',0,.02],['右侧',Math.PI,.02],['前盖',-Math.PI/2,1.24],['车尾',Math.PI/2,.03]]){
  let b=document.createElement('button');b.textContent=label;b.onclick=()=>{a=yaw;e=pitch;zoom=1;draw()};dialog.lastChild.append(b)
 }
 canvas.onpointerdown=ev=>{canvas.setPointerCapture(ev.pointerId);drag=[ev.clientX,ev.clientY,a,e]}
 canvas.onpointermove=ev=>{if(drag){a=drag[2]-(ev.clientX-drag[0])*.008;e=Math.min(1.56,Math.max(.01,drag[3]+(ev.clientY-drag[1])*.006));draw()}}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onwheel=ev=>{ev.preventDefault();zoom=Math.min(2.7,Math.max(.66,zoom*Math.exp(-ev.deltaY*.001)));draw()}
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclose=()=>{removeEventListener('resize',resize);scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});maps.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();dialog.remove()}
 addEventListener('resize',resize);resize()
}
})()
