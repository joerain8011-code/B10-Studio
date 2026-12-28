'use strict'
let worker,working=false
function removeLayer(l){
 if(!l||!s.list.includes(l))return
 change(()=>{drag=null;let i=s.list.indexOf(l);s.list.splice(i,1)
 if(sel===l)sel=s.list[Math.min(i,s.list.length-1)]
 if(!s.list.length&&mode==='gray')view('preview')
 })
}
function setupLayers(){
 if(!working&&!s.list.length)$('status').textContent=''
 $('replaceBase').disabled=!sel?.base
 $('clear').disabled=!s.list.length
 $('removePhoto').hidden=!s.photo&&!cal
 $('cut').disabled=working||!sel||!!sel.shape
 $('strokeBox').hidden=!sel||!!sel.shape
 $('outline').value=sel?.stroke||0
 $('amount').textContent=$('outline').value+' px'
 $('outlineColor').value=sel?.ink||'#ffffff'
 showType(sel)
 for(let l of [...s.list].reverse()){
  let row=document.createElement('div'),pick=document.createElement('button'),del=document.createElement('button')
  row.className='layerRow'
  pick.textContent=(l.hidden?'○ ':'● ')+(l.base?'底图 · ':'')+l.name
  pick.title=pick.textContent;pick.className=l===sel?'on':''
  pick.onclick=()=>{sel=l;ui()}
  del.textContent='×';del.title='删除 '+l.name;del.setAttribute('aria-label',del.title)
  del.onclick=()=>removeLayer(l)
  row.append(pick,del);$('layers').append(row)
 }
}
click('clear',()=>{if(s.list.length&&confirm('清空当前侧的全部设计图层？可撤销。'))change(()=>{s.list=[];sel=null;drag=null})})
click('removePhoto',()=>change(()=>{delete s.photo;s.show=false;view('preview')}))
function surface(w,h){
 let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 return canvas.getContext('2d',{willReadFrequently:true})
}
async function infer(pixels){
 if(!worker){
  if(!window.matteBundle)await new Promise((ok,no)=>{
   let script=document.createElement('script');script.src='matte/bundle.js';script.onload=ok;script.onerror=()=>no(Error('找不到本地模型文件'));document.head.append(script)
  })
  let url=URL.createObjectURL(new Blob([window.matteBundle.worker],{type:'text/javascript'}))
  worker=new Worker(url);URL.revokeObjectURL(url)
 }
 return new Promise((ok,no)=>{
  let timer=setTimeout(()=>fail('运行超时，请重试'),180000)
  function fail(message){clearTimeout(timer);worker.terminate();worker=null;no(Error(message))}
  worker.onerror=e=>fail(e.message||'模型启动失败')
  worker.onmessage=({data})=>{clearTimeout(timer);if(data.error)fail(data.error);else ok(data.mask)}
  const {model,wasm}=window.matteBundle
  worker.postMessage(worker.started?{pixels}:{pixels,model,wasm},[pixels.buffer]);worker.started=true
 })
}
function png(c){
 let src=c.canvas.toDataURL('image/png')
 if(!src.startsWith('data:image/png'))throw Error('图像过大，无法生成 PNG')
 return src
}
async function splitImage(l){
 let im=cache.get(l.original||l.src),w=im.width,h=im.height
 if(w*h>30000000)throw Error('请将原图缩小至 3000 万像素以内')
 let input=surface(1024,1024)
 input.fillStyle='#fff';input.fillRect(0,0,1024,1024);input.drawImage(im,0,0,1024,1024)
 let img=input.getImageData(0,0,1024,1024),mask=await infer(img.data.slice())
 for(let i=0;i<mask.length;i++)img.data[4*i+3]=mask[i]
 input.putImageData(img,0,0)
 let c=surface(w,h)
 function part(op){
  c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.drawImage(im,0,0)
  c.globalCompositeOperation=op;c.drawImage(input.canvas,0,0,w,h);return png(c)
 }
 let fg=part('destination-in'),bg=part('destination-out')
 await Promise.all([load(fg),load(bg)])
 return [fg,bg]
}
async function cut(){
 if(!sel||working||sel.shape)return
 let l=sel,source=l.src
 working=true;$('cut').disabled=true;$('status').textContent='正在本机分离主体与背景…'
 try{
  let [fg,bg]=await splitImage(l)
  if(!s.list.includes(l)||l.src!==source)throw Error('图层已变动，结果未写入')
  change(()=>{
   if(l.base&&!l.group)l.group=crypto.randomUUID()
   let name=l.name,part={...l,base:false,stroke:0,original:undefined,hidden:true}
   l.hidden=true;l.name='原图 · '+name
   let person={...part,name:'人物 · '+name,src:fg,hidden:false}
   s.list.splice(s.list.indexOf(l)+1,0,{...part,name:'背景 · '+name,src:bg},person)
   sel=person;view('preview')
  })
  $('status').textContent='已分层。背景与原图已隐藏，可在图层中显示。'
 }catch(e){$('status').textContent='抠图未完成 · '+e.message}
 finally{working=false;ui()}
}
click('cut',cut)
// Two-pass distance transform around the source alpha silhouette.
function outlined(im,r,color){
 let w=im.width,h=im.height
 if(w*h>30000000)throw Error('描边支持 3000 万像素以内的图像')
 let c=surface(w,h);c.drawImage(im,0,0)
 let a=c.getImageData(0,0,w,h),p=a.data,d=new Uint16Array(w*h),n=parseInt(color.slice(1),16)
 for(let i=0;i<d.length;i++){
  let x=i%w
  d[i]=p[i*4+3]>100?0:Math.min(30000,x?d[i-1]+10:30000,i>=w?d[i-w]+10:30000,x&&i>=w?d[i-w-1]+14:30000,x<w-1&&i>=w?d[i-w+1]+14:30000)
 }
 for(let i=d.length-1;i>=0;i--){
  let x=i%w,b=i<d.length-w
  d[i]=Math.min(d[i],x<w-1?d[i+1]+10:30000,b?d[i+w]+10:30000,b&&x?d[i+w-1]+14:30000,b&&x<w-1?d[i+w+1]+14:30000)
  let j=i*4;p[j]=n>>16;p[j+1]=(n>>8)&255;p[j+2]=n&255;p[j+3]=Math.max(0,Math.min(1,r+.5-d[i]/10))*255
 }
 c.putImageData(a,0,0);c.drawImage(im,0,0);return png(c)
}
let revision=0
async function stroke(){
 let l=sel;if(!l||l.shape)return
 let id=++revision,original=l.original||l.src,ink=$('outlineColor').value,r=+$('outline').value
 try{
  let src=r?outlined(cache.get(original),r,ink):original
  await load(src)
  if(id===revision&&s.list.includes(l))change(()=>Object.assign(l,{src,stroke:r,original,ink}))
 }catch(e){$('status').textContent=e.message}
}
$('outline').oninput=e=>$('amount').textContent=e.target.value+' px'
$('outline').onchange=$('outlineColor').onchange=stroke


ui()

const hitPixel=surface(1,1)
function hitLayer(l,x,y){
 if(l.hidden)return false
 const t=l.a*Math.PI/180,dx=x-l.x,dy=y-l.y
 let u=.5+(dx*Math.cos(t)+dy*Math.sin(t))*(l.flip?-1:1)/l.w
 let v=.5+(dy*Math.cos(t)-dx*Math.sin(t))/(l.w*l.r)
 if(u<0||u>=1||v<0||v>=1)return false
 const im=visibleImage(l)
 if(!im)return false
 hitPixel.clearRect(0,0,1,1)
 hitPixel.drawImage(im,Math.floor(u*im.width),Math.floor(v*im.height),1,1,0,0,1,1)
 return hitPixel.getImageData(0,0,1,1).data[3]>12
}
