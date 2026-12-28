'use strict'
const typefaces={
 smile:{family:'Smiley Sans Oblique',weights:[400,500,600,700,800,900]},
 oppo:{family:'WrapOPPO',weights:[200,300,400,500,700]},
 sans:{family:'WrapSans',weights:[100,200,300,400,500,600,700,800,900]},
 serif:{family:'WrapSerif',weights:[200,300,400,500,600,700,800,900]}
}
const oppoCuts={200:'ExtraLight',300:'Light',400:'Regular',500:'Medium',700:'Bold'}
const typeCache=new Map(),pendingFaces=new Map()
function registerTypeface(name,str){
 let request=pendingFaces.get(name)
 if(!request)return
 try{
  const raw=atob(str),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  let font=new FontFace(request.family,bytes,{weight:request.range})
  document.fonts.add(font);font.load().then(request.ok,request.no)
 }catch(e){request.no(e)}
}
function ensureFace(id,weight){
 if(id==='smile')return Promise.resolve()
 const name=id==='oppo'?'OPlusSans3-'+oppoCuts[weight]:id==='sans'?'NotoSansSC-VF':'NotoSerifSC-VF'
 if(!typeCache.has(name)){
  let tag=document.createElement('script')
  let task=new Promise((ok,no)=>{
   pendingFaces.set(name,{ok,no,family:typefaces[id].family,range:id==='oppo'?String(weight):id==='sans'?'100 900':'200 900'})
   tag.src='fonts/'+name+'.js';tag.onerror=()=>no(Error('字体文件缺失，请检查 fonts 目录'))
   document.head.append(tag)
  }).finally(()=>{pendingFaces.delete(name);tag.remove()})
  typeCache.set(name,task)
 }
 return typeCache.get(name)
}
function weights(id,value){
 const list=typefaces[id].weights
 $('weight').replaceChildren()
 for(let w of list){
  const labels=['','极细','纤细','细体','常规','中等','半粗','粗体','特粗','黑体']
  $('weight').add(new Option(w+' · '+(id==='smile'&&w>400?'模拟加粗':labels[w]),w))
 }
 $('weight').value=list.reduce((a,b)=>Math.abs(value-a)<=Math.abs(value-b)?a:b)
 $('typeHint').textContent=id==='smile'?'得意黑 400 为原生字重，其他档位模拟加粗。':'使用字体原生字重。'
}
function showType(l){
 if(l?.word){
  let id=Object.hasOwn(typefaces,l.font)?l.font:'sans'
  $('font').value=id;weights(id,l.weight||400)
 }else if(!$('weight').options.length)weights($('font').value,400)
}
async function lettering(word,color,font,weight){
 const family=typefaces[font].family,cssWeight=font==='smile'?400:weight
 await Promise.all([ensureFace(font,weight),ensureFace('sans',400)])
 let face=cssWeight+' 600px "'+family+'", WrapSans'
 let loaded=await document.fonts.load(face,word)
 if(!loaded.length)throw Error('字体未加载')
 let c=surface(1,1);c.font=face
 const size=c.measureText(word),fit=Math.min(1,11500/Math.max(1,size.width))
 const px=Math.floor(600*fit)
 face=cssWeight+' '+px+'px "'+family+'", WrapSans'
 c.font=face
 let m=c.measureText(word),pad=Math.ceil(px*.09),x=Math.ceil(m.actualBoundingBoxLeft)+pad,y=Math.ceil(m.actualBoundingBoxAscent)+pad
 c=surface(Math.max(1,x+Math.ceil(m.actualBoundingBoxRight)+pad),Math.max(1,y+Math.ceil(m.actualBoundingBoxDescent)+pad))
 c.font=face;c.fillStyle=c.strokeStyle=color
 if(font==='smile'&&weight>400){c.lineJoin='round';c.lineWidth=px*(weight-400)*.000085;c.strokeText(word,x,y)}
 c.fillText(word,x,y)
 return {src:png(c),r:c.canvas.height/c.canvas.width,color,font,weight}
}
let typeVersion=0
async function updateType(create=false){
 let l=sel,side=s,word=create?$('word').value.trim():l?.word
 if(!word)return
 let id=++typeVersion
 $('typeStatus').textContent='正在排字…'
 try{
  let result=await lettering(word,$('color').value,$('font').value,+$('weight').value)
  await load(result.src)
  if(id!==typeVersion||side!==s)return
  if(create)await insert(result.src,word,false,{shape:'text',word,...result,w:Math.min(1600,Math.round(440/result.r))})
  else if(l===sel&&s.list.includes(l))change(()=>Object.assign(l,result))
 }catch(e){alert('文字生成失败，'+e.message)}
 finally{if(id===typeVersion)$('typeStatus').textContent=''}
}
$('font').onchange=()=>{weights($('font').value,+$('weight').value);return updateType()}
$('weight').onchange=()=>updateType()
click('type',()=>updateType(true))
$('word').onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')updateType(true)}
