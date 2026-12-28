'use strict'
const $=id=>document.getElementById(id),click=(id,f)=>$(id).onclick=f,cv=$('cv'),ctx=cv.getContext('2d'),cache=new Map()
const hull='M 0 1230 L 22 910 Q 30 835 107 771 Q 155 620 1135 515 Q 1760 36 2110 24 Q 2930 -30 3940 45 L 4290 77 L 4210 151 L 4430 519 Q 4540 603 4507 936 L 4515 1180 L 4350 1340 L 3900 1390 L 3100 1455 L 1200 1455 L 378 1412 L 22 1340 Z'
const b10Seams='M1260 524 Q1183 735 1250 1250 L1310 1348 H3090 Q3135 1090 3310 936 L3410 547 M2375 555 L2360 1348'
let seams=b10Seams
function side(){
 if(key!=='B10')return newSide()
 let pts=[[45,900],[117,782],[263,693],[545,629],[889,581],[1180,540],[2020,565],[3040,560],[3860,526],[4300,528],[4410,552],[4475,797],[4480,1120],[4330,1250]]
 for(let x of [3616,881])for(let j=0;j<=24;j++){let t=j*Math.PI/24;pts.push([Math.round(x+421*Math.cos(t)),Math.round(1315-424*Math.sin(t))])}
 pts.push([237,1322],[43,1244])
 return {pts,holes:[],list:[],paint:'#7b9eba',finish:9,show:false}
}
function allFaces(){let d=side();return [d,side(),2,3].map(v=>typeof v==='number'?{...panel(key,v,d.paint),finish:d.finish}:v)}
function completePanels(){while(data.length<4)data.push({...panel(key,data.length,data[0].paint),finish:data[0].finish})}
let data=allFaces(),idx=0,s=data[0],sel=null,mode='preview',edit=false,lines=true,cal=null,zoom=1,pan=[0,0],drag=null,hist=[]
const rings=()=>[s.pts,...s.holes]
const path=()=> 'M'+s.pts.map(p=>p.join(',')).join(' L')+' Z'+s.holes.map(r=>' M'+r.map(p=>p.join(',')).join(' L')+' Z').join('')
function checkpoint(){hist.push([data.map(d=>({...d,pts:structuredClone(d.pts),holes:structuredClone(d.holes),list:d.list.map(l=>({...l}))})),idx]);if(hist.length>24)hist.shift()}
function fill(c,d,col,stroke,w=4){let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}}
function grad(c,y,h,...colors){let g=c.createLinearGradient(0,y,0,h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function disk(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function wheel(c,x,y=1315,r=340){
 c.save();c.translate(x,y);c.scale(r/340,r/340)
 for(let [r,col] of [[340,'#222327'],[316,'#191a1c'],[255,'#090b0f'],[244,'#a6a9ad'],[237,'#23262b'],[179,'#525458'],[164,'#444549']])disk(c,0,0,r,col)
 for(let i=0;i<10;i++){c.rotate(Math.PI/5);fill(c,'M-28 -41 L-61 -227 L20 -234 L31 -197 L16 -40Z','#34383e');fill(c,'M-17 -42 L-62 -226 L-16 -235 L10 -51Z',grad(c,-230,0,'#fff','#82858a','#dadde1'));disk(c,44,-144,5,'#222')}
 disk(c,0,0,60,'#25282e');disk(c,0,0,30,'#777b82');for(let j=0;j<5;j++){c.rotate(Math.PI*.4);disk(c,0,44,8,'#111')}c.restore()
}
// Domestic B10 page, screen8-N. Follow the page's labels, not the silver icon filenames.
// Swatch base, door reflection and lower door shade sampled from the official assets.
const paints=[
 null,
 ['液态银','galaxy-silver','b7c0c9','e3e3e3','777777'],
 ['风禾青','green','41624d','c1c3c2','2b2f2e'],
 ['光电白','white','f8f8f8','f6f6f6','a0a0a2'],
 ['苔原灰','gray','989697','e3e3e3','686868'],
 ['星河银','liquid-silver','b3b4b9','ebecf1','808791'],
 ['金属黑','blank','353535','c9c8ce','17181d'],
 ['摩根粉','pink','e5c4b5','ece7e4','ad9a96'],
 ['曦露紫','purple','442d59','d5cdd8','41384b'],
 // 2025 B10: PCauto swatch and front door highlights/shadows.
 ['星夜蓝','night','7b9eba','89a8c5','435667']
]
function setPaint(id,hex){
 change(()=>{for(let side of data)Object.assign(side,{finish:id,paint:hex,show:false});view('preview')})
}
for(let id of [9,1,2,8,4,7,5,6,3]){
 let [name,file,base]=paints[id],b=document.createElement('button')
 b.innerHTML='<img alt="" src="paint/'+file+(id===9?'.svg':'.png')+'">'+name
 b.id='paint'+id;b.onclick=()=>setPaint(id,'#'+base);$('colors').append(b)
}
function paintUI(){
 $('colors').hidden=key!=='B10'
 if(key!=='B10'){$('refBox').hidden=true;$('paintName').textContent='自定义预览色';return}
 const p=paints[s.finish]
 $('paintName').textContent=p?p[0]:'自定义'
 for(let b of $('colors').children){let active=b.id==='paint'+s.finish;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)}
 $('refBox').hidden=!p
 if(p){let url='paint/ref'+s.finish+'.jpg';if($('ref').getAttribute('src')!==url){$('refLink').href=url;$('ref').src=url;$('ref').alt=p[0]+' · 零跑 B10 对照图'}}
}
function body(c){
 fill(c,hull,(mode==='gray'&&c===ctx)?'#bbbfc3':s.paint,'#61666b',6)
 c.save();c.clip(new Path2D(hull));const p=paints[s.finish]
 if(p&&!(mode==='gray'&&c===ctx)){
 let g=c.createLinearGradient(0,0,90,1455),base='#'+p[2],light='#'+p[3],dark='#'+p[4]
 for(let [k,col] of [[0,light],[.13,base],[.32,dark],[.44,base],[.504,light],[.55,base],[.655,base],[.86,dark],[.91,base],[1,dark]])g.addColorStop(k,col)
 c.fillStyle=g
 }else c.fillStyle=grad(c,0,1455,'#fff9','#0001','#fff9','#0002','#0000','#0003','#0009');c.fillRect(0,0,W,H)
 fill(c,'M0 1215 L420 1350 H4030 L4515 1160 V1500 H0Z','#292d31')
 fill(c,'M1190 517 Q1775 46 2140 53 Q3090 0 4010 83 L4180 242 L3930 469 Q3800 547 3010 546 L1520 542Z',grad(c,30,545,'#14191f','#414d5a','#202630'),'#101318',17)
 fill(c,'M1220 520 L1460 529 Q1840 132 2110 69 Q1700 124 1220 520 M2330 61 L2440 61 L2420 550 H2300Z M3240 58 L3300 58 L3430 540 H3360Z M3900 68 L4205 150 L4400 510 L3870 500 L4160 251Z','#171b20')
 fill(c,'M1480 500 Q1920 106 2180 98 L2280 98 L1930 512Z M2520 98 H3150 L2810 520 H2460Z','#ffffff0c')
 fill(c,'M1110 518 Q2790 590 3950 488',null,'#747880',8);c.restore()
 for(let x of [881,3616]){c.save();c.beginPath();c.rect(0,0,W,1340);c.clip();disk(c,x,1315,421,'#25272b');disk(c,x,1315,399,'#101114');c.restore();wheel(c,x)}
}
function details(c){
 c.save();c.clip(new Path2D(path()),'evenodd');c.fillStyle=grad(c,520,1360,'#fff5','#fff0','#15151a14','#fff1','#0004');c.fillRect(0,500,W,900)
 fill(c,'M75 813 Q1660 650 4440 659 L3970 674 Q1500 690 75 813 M1270 1300 L3090 1180 L3080 1220Z','#ffffff30')
 if(lines)fill(c,seams,null,'#181a1db0',5)
 for(let x of [2050,3130]){c.beginPath();c.roundRect(x,657,176,34,16);c.strokeStyle='#2229';c.lineWidth=5;c.stroke()}
 c.restore()
 fill(c,'M116 764 L495 697 L433 742 L98 797Z M45 883 L215 854 L167 1019 L47 1025Z','#232932')
 fill(c,'M123 772 L450 711 M64 910 L169 891',null,'#f8ffff',13)
 fill(c,'M4020 563 L4454 564 L4487 685 L4220 651Z','#431117');fill(c,'M4090 582 L4450 596 L4458 625 L4260 609Z','#fd4546')
 fill(c,'M1490 589 L1560 489 Q1440 368 1690 391 Q1780 419 1700 507 L1550 597Z','#1d2228');fill(c,'M1505 440 Q1510 370 1690 396 L1732 450Z','#737a82')
}
let rubbing=false
const erased=new WeakMap()
function visibleImage(l){
 const src=cache.get(l.src)
 if(!src||!l.rubs?.length)return src
 let old=erased.get(l)
 if(old?.src===src&&old.lines===l.rubs)return old.canvas
 const canvas=document.createElement('canvas'),k=Math.min(l.shape?12:1,4096/Math.max(src.width,src.height))
 canvas.width=Math.max(1,Math.round(src.width*k));canvas.height=Math.max(1,Math.round(src.height*k))
 const c=canvas.getContext('2d')
 c.drawImage(src,0,0,canvas.width,canvas.height)
 c.scale(canvas.width,canvas.height/l.r)
 c.globalCompositeOperation='destination-out';c.lineCap=c.lineJoin='round'
 for(const line of l.rubs){
  c.lineWidth=line.width;c.beginPath()
  for(const [x,y] of line.points)c.lineTo(x,y)
  c.stroke()
 }
 erased.set(l,{src,canvas,lines:l.rubs});return canvas
}
function paintedURL(l){return l.rubs?.length?visibleImage(l).toDataURL():l.src}
function erasePoint(x,y){
 const l=drag.target,t=l.a*Math.PI/180,dx=x-l.x,dy=y-l.y
 const p=[.5+(dx*Math.cos(t)+dy*Math.sin(t))*(l.flip?-1:1)/l.w,l.r/2+(dy*Math.cos(t)-dx*Math.sin(t))/l.w]
 drag.line.points.push(p)
 if(drag.line.points.length===1)drag.line.points.push([p[0]+.000001,p[1]])
 erased.delete(l);draw()
}
function rubberUI(){
 if(!sel||sel.hidden||edit||cal||mode==='gray')rubbing=false
 $('rub').classList.toggle('on',rubbing)
 $('rub').textContent=rubbing?'退出橡皮擦':'橡皮擦'
 $('restoreRub').disabled=!sel?.rubs?.length
 cv.style.cursor=rubbing?'crosshair':''
 if(rubbing)$('msg').textContent='拖动擦除当前层 · Ctrl + Z 撤销一笔 · Esc 退出'
}
click('rub',()=>{if(sel&&!sel.hidden){rubbing=!rubbing;view('preview')}})
click('restoreRub',()=>change(()=>delete sel.rubs))
$('rubWidth').oninput=()=>$('rubValue').textContent=$('rubWidth').value+' mm'

function layer(c,l){
 if(l.hidden)return
 c.save();c.translate(l.x,l.y);c.rotate(l.a*Math.PI/180);c.scale(l.flip?-1:1,1);c.globalAlpha=l.o/100
 let im=visibleImage(l);if(im)c.drawImage(im,-l.w/2,-l.w*l.r/2,l.w,l.w*l.r)
 c.restore()
}
function render(c,kind){
 if(idx>=2)return panelArt(c,key,idx,s.paint,kind,path(),()=>s.list.forEach(l=>layer(c,l)),edit&&c===ctx)
 let model=kind==='preview'||kind==='gray',photo=model&&s.show&&s.photo&&kind!=='gray'
 c.save();if(idx){c.translate(W,0);c.scale(-1,1)}
 if(photo){let p=s.photo;c.save();c.translate(car.front,H-car.r);c.rotate(p.a);c.scale(p.k,p.k);if(idx)c.scale(-1,1);c.drawImage(cache.get(p.src),-p.x,-p.y);c.restore()}
 else if(model){c.save();c.translate(W/2,H-43);c.scale(W/4580,.048);let g=c.createRadialGradient(0,0,0,0,0,2290);g.addColorStop(0,'#10141aaa');g.addColorStop(1,'#10141a00');disk(c,0,0,2290,g);c.restore();if(key==='B10')body(c);else vehicleBody(c,kind==='gray')}
 if(kind!=='gray'){
 c.save();c.clip(new Path2D(path()),'evenodd');if(kind==='flat'){c.fillStyle='#fff';c.fillRect(0,0,W,H)}
 if(idx){c.translate(W,0);c.scale(-1,1)}
 if(photo)c.globalCompositeOperation='multiply'
 s.list.forEach(l=>layer(c,l));c.restore()
 if(model&&!photo){if(key==='B10')details(c);else vehicleDetails(c)}
 if(kind==='flat'||edit&&c===ctx){fill(c,path(),null,'#128594',5);if(lines&&!photo)fill(c,seams,null,'#77828a',4)}
 }
 c.restore()
}
const X=x=>idx===1?W-x:x
function viewScale(){return Math.min(2180/W,1140/H)}
function draw(){
 let c=ctx;c.resetTransform();c.clearRect(0,0,2400,1300)
 if(cal){let im=cache.get(cal.src);c.drawImage(im,cal.dx,cal.dy,im.width*cal.k,im.height*cal.k);if(cal.p)disk(c,...cal.p,10,'#f42');return}
 c.translate(1200+pan[0],650+pan[1]);c.scale(viewScale()*zoom,viewScale()*zoom);c.translate(-W/2,-H/2)
 render(c,mode)
 if(edit)rings().flat().forEach(([x,y])=>{disk(c,X(x),y,20/zoom,'#142126');disk(c,X(x),y,12/zoom,'#ccff55')})
 $('fit').textContent=Math.round(zoom*100)+'%'
}
function ui(){
 for(let id of ['gray','preview','flat','left','right','hood','rear','edit','lines','toggle'])$(id).classList.toggle('on',[mode,['left','right','hood','rear'][idx],edit?'edit':'',lines?'lines':'',s.show?'toggle':''].includes(id))
 $('vehicle').value=key
 for(const id of ['copy','toggle','photo','lines'])$(id).hidden=idx>1
 $('badge').textContent=car.name+' / '+faces[idx]+'  '+W+' × '+H+' mm '+(idx>1?'估绘 · 非裁切模板':'  WB '+car.wb)
 $('b10spec').hidden=key!=='B10'
 $('spec').innerHTML=key==='B10'?'':'<a target="_blank" href="'+car.source+'">'+car.name+' 参数</a>　长宽高 '+car.w+' × '+car.width+' × '+car.h+' mm，轴距 '+car.wb+' mm。前悬约 '+car.front+' mm，轮心及悬长均为估算。'
 $('msg').textContent=cal?'点击'+(cal.p?'后':'前')+'轮中心，Esc 取消':edit?'边界编辑中 · Alt + 单击新建避让区，拖动四角调整。避让区须在贴膜范围内且互不重叠。':'二维轮廓估绘，仅供排版。施工前请实车复尺、校对开孔并补足包边。'
 paintUI();$('paint').value=s.paint;$('layers').replaceChildren()
 if(!s.list.length)$('layers').textContent='暂无图层'
 setupLayers()
 rubberUI();$('prop').hidden=!sel;if(sel?.shape)$('color').value=sel.color
 sync();draw()
}
function sync(){if(!sel)return;for(let k of ['x','y','w','a','o']){$(k).value=$(k+'n').value=sel[k]}
 $('info').textContent='投影高度 '+Math.round(sel.w*sel.r)+' mm　'+(sel.shape&&!sel.word?'矢量素材':Math.round(cache.get(sel.src).width*25.4/sel.w)+' PPI（按原图宽估算）')}
for(let [k,name,min,max] of [['x','水平',-5000,9500],['y','垂直',-5000,6500],['w','宽 mm',5,12000],['a','角度',-180,180],['o','透明度%',0,100]]){
 let lab=document.createElement('label');lab.innerHTML=name+'<input type="range" id="'+k+'"><input type="number" id="'+k+'n">';$('sliders').append(lab)
 for(let el of [$(k),$(k+'n')]){el.min=min;el.max=max;el.onfocus=checkpoint;el[el.type==='range'?'oninput':'onchange']=()=>{sel[k]=Math.max(min,Math.min(max,Math.round(+el.value)));sync();draw()}}
}
function change(fn){checkpoint();fn();ui()}
function view(m){drag=null;mode=m;edit=false;cal=null;ui()}
function switchSide(i){rubbing=false;idx=i;let d=dims(key,i);W=d.w;H=d.h;s=data[i];sel=s.list.at(-1);zoom=1;pan=[0,0];view('preview')}
for(let m of ['gray','preview','flat'])click(m,()=>view(m))
click('hood',()=>switchSide(2));click('rear',()=>switchSide(3));click('left',()=>switchSide(0));click('right',()=>switchSide(1))
click('copy',()=>{if(idx>1)return;if(data[1-idx].list.length&&!confirm('替换另一侧的图层？'))return;change(()=>{data[1-idx].list=s.list.map(l=>({...l,x:W-l.x}));switchSide(1-idx)})})
click('lines',()=>{lines=!lines;ui()});click('edit',()=>{cal=null;mode='preview';edit=!edit;ui()})
click('toggle',()=>{if(s.photo){s.show=!s.show;view('preview')}else $('photo').click()})
click('undo',()=>{if(hist.length){[data,idx]=hist.pop();switchSide(idx)}})
function move(n){let i=s.list.indexOf(sel);if(s.list[i+n])change(()=>{s.list.splice(i,1);s.list.splice(i+n,0,sel)})}
click('up',()=>move(1));click('down',()=>move(-1));click('flip',()=>change(()=>sel.flip=!sel.flip));click('hide',()=>change(()=>sel.hidden=!sel.hidden))
click('del',()=>removeLayer(sel))
click('dup',()=>change(()=>s.list.push(sel={...sel,base:false,group:null,x:sel.x+65,y:sel.y+65})))
$('paint').onchange=e=>setPaint(0,e.target.value)
function load(src){return new Promise((ok,no)=>{if(cache.has(src))return ok(cache.get(src));let im=new Image;im.onload=()=>{cache.set(src,im);ok(im)};im.onerror=()=>no(Error('无法读取图片'));im.src=src})}
function read(f){return new Promise((ok,no)=>{let r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})}
function choose(accept,multi,fn){let el=document.createElement('input');el.type='file';el.accept=accept;el.multiple=multi;el.onchange=()=>fn([...el.files]).catch(e=>alert(e.message));el.click()}
async function insert(src,name,base,extra={},target=null){
 const side=s,im=await load(src)
 if(side!==s||target&&!s.list.includes(target))return
 change(()=>{
  sel={src,name,base,group:base?crypto.randomUUID():null,x:Math.round(W/2),y:Math.round(H*(idx===3?.50:.57)),w:base?Math.round(Math.min(W,H*.635*im.width/im.height)):480,r:im.height/im.width,a:0,o:100,...extra}
  if(target){
   for(const k of ['x','y','w','a','o','flip'])sel[k]=target[k]
   s.list.splice(s.list.indexOf(target),1,sel)
  }else if(base){
   const pos=s.list.findLastIndex(l=>l.base)+1
   s.list.splice(pos,0,sel)
  }else s.list.push(sel)
  view('preview')
 })
 $('layers').querySelector('.on')?.scrollIntoView({block:'nearest'})
}
async function files(fs,base,target=null){
 const side=s
 for(let f of fs){
  const src=await read(f)
  if(side!==s)return
  await insert(src,f.name,base,{},target)
  if(target||side!==s)return
 }
}
click('replaceBase',()=>{
 const target=sel
 if(target?.base)choose(accept,false,fs=>files(fs,true,target))
})
const accept='image/png,image/jpeg,image/webp,image/svg+xml'
for(let id of ['add','base'])click(id,()=>choose(accept,true,fs=>files(fs,id==='base')))
window.ondragover=e=>e.preventDefault();window.ondrop=e=>{e.preventDefault();files([...e.dataTransfer.files],!s.list.length).catch(e=>alert(e.message))}
click('photo',()=>choose(accept,false,async ([f])=>{let src=await read(f),im=await load(src),k=Math.min(2400/im.width,1300/im.height);edit=false;cal={src,k,dx:1200-im.width*k/2,dy:650-im.height*k/2};ui()}))
const shapes={'★':'M50 0L62 36H100L70 59L81 97L50 74L19 97L30 59L0 36H38Z','ϟ':'M62 0L8 58H43L27 100L94 35H57L82 0Z','///':'M0 100L42 0H60L18 100ZM24 100L66 0H80L38 100ZM44 100L86 0H98L56 100Z','✦':'M50 0Q53 47 100 50Q53 53 50 100Q47 53 0 50Q47 47 50 0','➤':'M0 25L100 0L70 46L100 41L0 96L31 49Z'}
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function icon(shape,color){
 let w=100,inner='<path d="'+shapes[shape]+'"/>'
 return 'data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="100" fill="'+color+'">'+inner+'</svg>')))
}
function sticker(shape){let color=$('color').value;insert(icon(shape,color),shape,false,{shape,color,w:325})}
for(let key in shapes){let b=document.createElement('button');b.textContent=key;b.onclick=()=>sticker(key);$('stick').append(b)}

$('color').onchange=async e=>{let l=sel;if(l?.word)return updateType();if(l?.shape){let color=e.target.value,src=icon(l.shape,color,l.word,l.font);await load(src);change(()=>Object.assign(l,{color,src}))}}
function z(v){zoom=Math.max(1,Math.min(6,v));if(zoom===1)pan=[0,0];draw()}
click('plus',()=>z(zoom*1.4));click('minus',()=>z(zoom/1.4));click('fit',()=>z(1))
function point(e){let r=cv.getBoundingClientRect(),u=(e.clientX-r.left)*2400/r.width,v=(e.clientY-r.top)*1300/r.height;return {u,v,x:Math.round((u-1200-pan[0])/(viewScale()*zoom)+W/2),y:Math.round((v-650-pan[1])/(viewScale()*zoom)+H/2)}}
function nearest(x,y){for(let r of rings()){let i=r.findIndex(([a,b])=>Math.hypot(a-X(x),b-y)<30/zoom);if(i>=0)return {r,i}}}
cv.onpointerdown=e=>{
 if(e.button!==0)return
 let {u,v,x,y}=point(e)
 if(cal){
 if(!cal.p){cal.p=[u,v];ui();return}
 let [a,b]=cal.p,dx=(u-a)*(idx?-1:1),dy=v-b
 if(dx<120){alert('请检查方向，重新点击前轮和后轮');cal.p=null;ui();return}
 change(()=>{s.photo={src:cal.src,x:(a-cal.dx)/cal.k,y:(b-cal.dy)/cal.k,k:Math.hypot(car.wb,axles()[1][1]-axles()[0][1])*cal.k/Math.hypot(dx,dy),a:Math.atan2(axles()[1][1]-axles()[0][1],car.wb)-Math.atan2(dy,dx)};s.show=true;view('preview')});return}
 cv.setPointerCapture(e.pointerId)
 if(e.shiftKey){drag={u,v,pan};return}
 if(edit&&e.altKey){let a=X(x);if(a>90&&a<W-90&&y>45&&y<H-45&&ctx.isPointInPath(new Path2D(path()),u,v,'evenodd'))change(()=>s.holes.push([[a-90,y-45],[a+90,y-45],[a+90,y+45],[a-90,y+45]]));return}
 if(edit){let i=nearest(x,y);if(i){checkpoint();drag=i}return}
 if(mode==='gray')return
 if(rubbing&&sel){
  checkpoint();const line={width:+$('rubWidth').value/sel.w,points:[]}
  sel.rubs=[...(sel.rubs||[]),line];drag={line,target:sel};erasePoint(x,y);rubberUI();return
 }
 let l=[...s.list].reverse().find(l=>hitLayer(l,x,y))
 if(l){checkpoint();sel=l;drag={x:x-l.x,y:y-l.y};ui()}
}
cv.onpointermove=e=>{if(!drag)return;let {u,v,x,y}=point(e)
 if(drag.line)return erasePoint(x,y)
 if(drag.pan)pan=[drag.pan[0]+u-drag.u,drag.pan[1]+v-drag.v]
 else if(edit)drag.r[drag.i]=[Math.min(W,Math.max(0,X(x))),Math.min(H,Math.max(0,y))]
 else{sel.x=x-drag.x;sel.y=y-drag.y;sync()}draw()}
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=()=>drag=null
cv.oncontextmenu=e=>{e.preventDefault();let {x,y}=point(e),i=nearest(x,y);if(edit&&i)change(()=>{if(i.r.length>3)i.r.splice(i.i,1);else if(i.r!==s.pts)s.holes.splice(s.holes.indexOf(i.r),1)})}
cv.ondblclick=e=>{if(!edit)return;let {x,y}=point(e);x=X(x);let best=50/zoom,j=-1,ring
 for(let r of rings())r.forEach(([a,b],i)=>{let [u,v]=r[(i+1)%r.length],dx=u-a,dy=v-b,t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy))),d=Math.hypot(a+dx*t-x,b+dy*t-y);if(d<best){ring=r;j=i;best=d}})
 if(j>=0&&x>=0&&x<=W&&y>=0&&y<=H)change(()=>ring.splice(j+1,0,[x,y]))}
cv.onwheel=e=>{e.preventDefault();if(sel&&!edit&&!cal&&mode!=='gray'){checkpoint();sel.w=Math.min(12000,Math.max(5,Math.round(sel.w*(e.deltaY>0?.93:1.08))));sync();draw()}}
window.onkeydown=e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){rubbing=false;view('preview')};if(e.target.matches?.('input,select,textarea'))return;if(e.key==='Delete'&&sel&&!cal&&!edit){e.preventDefault();removeLayer(sel);return}if(e.ctrlKey&&e.key==='z')$('undo').click()
 if(sel&&!edit&&!cal&&e.key.startsWith('Arrow')){e.preventDefault();change(()=>{sel.x+=(e.key==='ArrowRight')-(e.key==='ArrowLeft');sel.y+=(e.key==='ArrowDown')-(e.key==='ArrowUp')})}}
function download(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=key+'-'+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
click('save',()=>download(new Blob([JSON.stringify({data,idx,vehicle:key})]),'工程.json'))
click('open',()=>choose('.json',false,async ([f])=>{
 let project=JSON.parse(await f.text())
 if(![2,4].includes(project.data.length)||!Number.isInteger(project.idx)||!project.data[project.idx])throw Error('工程格式错误')
 for(let d of project.data){
 if(!Number.isInteger(d.finish)||!paints[d.finish])d.finish=0;d.holes??=[];if(![d.pts,...d.holes].flat().every(p=>p.length===2&&p.every(Number.isFinite)))throw Error('边界错误')
 if(d.list.length&&!d.list.some(l=>'base' in l)&&!d.list[0].shape)d.list[0].base=true
 for(let l of d.list){
  if(l.word&&!Object.hasOwn(typefaces,l.font))Object.assign(l,await lettering(l.word,l.color,'sans',700))
  if(![l.x,l.y,l.w,l.r,l.a,l.o].every(Number.isFinite))throw Error('参数错误')}
 for(let l of [...d.list,...d.list.filter(l=>l.original).map(l=>({src:l.original})),d.photo].filter(Boolean)){if(!/^data:image\/[\w+.-]+;base64,[a-zA-Z0-9+/=]+$/.test(l.src))throw Error('图片格式错误');await load(l.src)}
 }
 const id=project.vehicle??'B10'
 if(!Object.hasOwn(cars,id))throw Error('未知车型')
 selectCar(id,project)
}))
function svg(plan){
 let tr=idx===1?'translate('+W+' 0) scale(-1 1)':'translate(0 0)'
 let outline='<path clip-rule="evenodd" transform="'+tr+'" d="'+path()+'"/>'
 let layers=s.list.filter(l=>!l.hidden).map(l=>'<image transform="translate('+l.x+' '+l.y+') rotate('+l.a+') scale('+(l.flip?-1:1)+' 1)" opacity="'+l.o/100+'" x="'+(-l.w/2)+'" y="'+(-l.w*l.r/2)+'" width="'+l.w+'" height="'+l.w*l.r+'" xlink:href="'+paintedURL(l)+'"/>').join('')
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'mm" height="'+H+'mm" viewBox="0 0 '+W+' '+H+'"><defs><clipPath id="mask">'+outline+'</clipPath></defs><g id="artwork" clip-path="url(#mask)">'+layers+'</g>'+(plan?'<g id="guides" fill="none" stroke="#118694" stroke-width="3">'+outline+(idx<2&&lines?'<path transform="'+tr+'" d="'+seams+'" stroke-dasharray="14 9"/>':'')+'<g transform="translate(0 '+(H*(idx>1?.48:0))+') scale('+(idx>1?.5:1)+')"><path d="M100 '+(H-90)+'v60m0 -30h1000m0 -30v60"/><text x="1200" y="'+(H-45)+'" font-size="42" fill="#162332" stroke="none">'+(idx>1?500:1000)+' mm　 /　'+car.name+' · '+faces[idx]+'　1:1 正投影示意　未补偿曲面与包边，施工前复尺</text></g></g>':'')+'</svg>'
}
click('out',()=>{
 let f=$('format').selectedIndex,n=faces[idx]+'-'+['图纸','净图案','透明图案','效果'][f]
 if(f<2)return download(new Blob([svg(!f)],{type:'image/svg+xml'}),n+'.svg')
 let b=document.createElement('canvas');b.width=W*(f===2?2:1);b.height=H*(f===2?2:1);let c=b.getContext('2d')
 if(f===2)c.scale(2,2);else{c.fillStyle='#eef0f2';c.fillRect(0,0,W,H)}
 render(c,f===2?'clean':'preview');b.toBlob(blob=>download(blob,n+'.png'))
})



$('vehicle').onchange=e=>selectCar(e.target.value)

