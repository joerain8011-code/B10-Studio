const {cars,render,stickers,dims}=require('../../render')
const palette=['#7b9eba','#f8f8f8','#353535','#b7c0c9','#41624d','#e5c4b5','#442d59','#eb2541','#c3fa45']
const tip=title=>xhs.showToast({title,icon:'none'})
const clone=list=>list.map(l=>Object.assign({},l))
Page({
 data:{car:'B10',models:[{id:'B10',name:'零跑 B10'},{id:'B01',name:'零跑 B01'},{id:'Seagull',name:'海鸥'},{id:'Lynk03',name:'25款领克03'},{id:'Zeekr007',name:'25款极氪007'},{"id":"LiL6","name":"理想 L6"},{"id":"LiL7","name":"理想 L7"},{"id":"LiL8","name":"理想 L8"},{"id":"LiL9","name":"理想 L9"},{"id":"LiMega","name":"理想 MEGA"},{"id":"LiI6","name":"理想 i6"},{"id":"LiI8","name":"理想 i8"},{"id":"XpG6","name":"小鹏 G6"},{"id":"XpG9","name":"小鹏 G9"},{"id":"XpP7","name":"小鹏 P7"},{"id":"XpM03","name":"小鹏 MONA M03"},{"id":"XpX9","name":"小鹏 X9"},{"id":"XpPlus","name":"小鹏 P7+"},{"id":"XpG7","name":"小鹏 G7"}],stickerNames:stickers.map(t=>t[0]),
  views:[{id:'preview',name:'预览'},{id:'gray',name:'灰模'},{id:'flat',name:'平面'}],
  palette,color:palette[0],text:'',bold:false,layers:[],right:0,view:'preview',hint:'添加底图或星芒，开始试贴',error:''},
 onLoad(){
  this.serial=0;this.store={}
  for(let id of Object.keys(cars))this.store[id]={sides:[[],[],[],[]],color:cars[id].paint||palette[0],history:[]}
  this.activate('B10',0)
 },
 onReady(){
  const fail=()=>this.setData({error:'画布初始化失败'})
  try{
   xhs.createSelectorQuery().select('#wrap').fields({node:true,size:true,rect:true}).exec(res=>{
    let entry=res&&res[0]
    if(!entry||!entry.node||!entry.width)return fail()
    this.box=entry;this.canvas=entry.node;this.setData({error:''})
    this.resetCanvas();this.sync()
   })
  }catch(e){fail()}
 },
 resetCanvas(){
  this.canvas.width=1440;this.canvas.height=Math.round(1440*this.box.height/this.box.width)
 },
 activate(id,right){
  this.gesture=null;this.sliding=false
  this.state=this.store[id];this.list=this.state.sides[Number(right)]
  this.current=this.list[this.list.length-1]
  this.setData({car:id,right,view:'preview'});this.sync()
 },
 sync(){
  const l=this.current
  this.setData({layers:this.list.map(a=>({id:a.id,name:(a.hidden?'○ ':'')+a.name})).reverse(),
   selected:l?l.id:0,color:this.state.color,angle:l?l.angle:0,size:l?l.size:0,opacity:l?l.opacity:100,
   hidden:!!(l&&l.hidden),tintable:!!(l&&!l.img),tint:l&&l.color||'',hint:this.data.view==='gray'?'灰模不显示图案':l?'拖动当前层 · '+l.name:'添加底图或星芒，开始试贴'})
  this.draw()
 },
 draw(){
  if(!this.canvas||this.saving)return
  this.scale=render(this.canvas,this.data.car,this.data.right,this.state.color,this.list,this.data.view)*this.box.width/this.canvas.width
 },
 record(){
  let h=this.state.history
  h.push({sides:this.state.sides.map(clone),color:this.state.color,right:this.data.right})
  if(h.length>12)h.shift()
 },
 undo(){
  let prev=this.state.history.pop()
  if(!prev)return tip('暂无可撤销的操作')
  this.state.sides=prev.sides;this.state.color=prev.color;this.activate(this.data.car,prev.right)
 },
 model(e){this.activate(e.currentTarget.dataset.id,this.data.right)},
 side(e){this.activate(this.data.car,Number(e.currentTarget.dataset.n))},
 mode(e){this.setData({view:e.currentTarget.dataset.id});this.sync()},
 paint(e){this.record();this.state.color=e.currentTarget.dataset.color;this.setData({view:'preview'});this.sync()},
 typing(e){this.setData({text:e.detail.value})},
 bold(){this.setData({bold:!this.data.bold});if(this.current&&this.current.word){this.record();this.current.bold=this.data.bold;this.draw()}},
 letter(){
  const word=this.data.text.trim()
  if(!word)return tip('请先填写文字')
  this.add({word,name:word,bold:this.data.bold,size:Math.min(1800,word.length*230)})
  this.setData({text:''})
 },
 sticker(e){let [name,shape]=stickers[e.currentTarget.dataset.n];this.add({name,shape,size:this.data.right>1?235:390,color:'#eb2541'})},
 star(){this.add({name:'星芒',size:390,shape:'M50 0Q53 47 100 50Q53 53 50 100Q47 53 0 50Q47 47 50 0Z'})},
 add(opts){
  if(this.list.length>=12)return tip('每侧最多 12 层')
  this.record()
  let car=dims(this.data.car,this.data.right)
  const l=Object.assign({id:++this.serial,x:car.w/2,y:car.h*(this.data.right===3?.50:.57),opacity:100,angle:0,r:1,color:'#ffffff'},opts)
  if(l.base){let i=0;this.list.forEach((a,j)=>{if(a.base)i=j+1});this.list.splice(i,0,l)}
  else this.list.push(l)
  this.current=l;this.setData({view:'preview'});this.sync()
 },
 pick(e){
  if(!this.canvas||this.loading)return
  const list=this.list,base=e.currentTarget.dataset.kind==='base'
  this.loading=true
  xhs.chooseImage({count:1,sourceType:['album'],sizeType:[base?'compressed':'original'],success:r=>{
   const img=this.canvas.createImage()
   img.onload=()=>{
    this.loading=false;if(list!==this.list)return
    let c=dims(this.data.car,this.data.right),ratio=img.height/img.width
    this.add({img,base,name:(base?'底图 ':'贴图 ')+(this.serial+1),r:ratio,size:base?Math.round(Math.min(c.w,c.h*.65/ratio)):520})
   }
   img.onerror=()=>{this.loading=false;tip('图片加载失败，请换一张图片')}
   img.src=r.tempFilePaths[0]
  },fail:err=>{this.loading=false;if(!/cancel/i.test(err.errMsg||''))tip('无法读取图片，请检查相册权限')}})
 },
 select(e){
  this.current=this.list.find(l=>l.id===Number(e.currentTarget.dataset.id))
  if(this.current&&this.current.word)this.setData({bold:this.current.bold})
  this.sync()
 },
 start(e){
  if(!this.current||this.current.hidden||this.data.view==='gray'||!this.scale)return
  let t=e.touches[0];this.gesture={x:t.x==null?t.clientX:t.x,y:t.y==null?t.clientY:t.y,left:this.current.x,top:this.current.y}
 },
 move(e){
  let g=this.gesture,t=e.touches[0],l=this.current
  if(!g||!t||!l)return
  if(!g.moved){this.record();g.moved=true}
  let car=dims(this.data.car,this.data.right)
  l.x=Math.min(car.w,Math.max(0,g.left+((t.x==null?t.clientX:t.x)-g.x)/this.scale))
  l.y=Math.min(car.h,Math.max(0,g.top+((t.y==null?t.clientY:t.y)-g.y)/this.scale))
  this.draw()
 },
 end(){this.gesture=null},
 adjust(e){
  if(!this.current)return
  if(!this.sliding)this.record()
  this.sliding=true;let k=e.currentTarget.dataset.k
  this.current[k]=+e.detail.value;this.setData({[k]:this.current[k]});this.draw()
 },
 done(e){this.adjust(e);this.sliding=false},
 edit(fn){if(this.current){this.record();fn(this.current,this.list.indexOf(this.current));this.sync()}},
 recolor(e){this.edit(l=>l.color=e.currentTarget.dataset.color)},
 up(){this.edit((l,i)=>{if(i+1<this.list.length)this.list.splice(i+1,0,this.list.splice(i,1)[0])})},
 down(){this.edit((l,i)=>{if(i>0)this.list.splice(i-1,0,this.list.splice(i,1)[0])})},
 hide(){this.edit(l=>l.hidden=!l.hidden)},
 remove(){this.edit((l,i)=>{this.list.splice(i,1);this.current=this.list[this.list.length-1]})},
 copy(){if(this.data.right>1)return
  if(!this.list.length)return
  let id=this.data.car,right=this.data.right,other=Number(!right)
  const apply=()=>{
   this.record();this.state.sides[other]=this.list.map(l=>Object.assign({},l,{x:cars[id].w-l.x}))
   this.activate(id,other)
  }
  if(!this.state.sides[other].length)return apply()
  xhs.showModal({title:'替换另一侧的图层？',content:'复制当前设计，文字保持正向。',success:r=>{if(r.confirm)apply()}})
 },
 save(){
  if(!this.canvas||this.saving)return
  xhs.showActionSheet({itemList:['车身效果图','带参考线的平面图','透明图案 PNG'],success:r=>this.exportImage(['preview','flat','clean'][r.tapIndex])})
 },
 exportImage(view){
  if(view==='clean'&&!this.list.some(l=>!l.hidden&&l.opacity))return tip('请先添加可见图层')
  const canvas=this.canvas,car=dims(this.data.car,this.data.right)
  this.saving=true
  const reset=()=>{this.saving=false;this.resetCanvas();this.draw()}
  try{
   canvas.width=2400;canvas.height=view==='clean'?Math.round(2400*car.h/car.w):this.data.right>1?1800:1200
   render(canvas,this.data.car,this.data.right,this.state.color,this.list,view)
   xhs.canvasToTempFilePath({canvas,canvasId:'wrap',fileType:'png',destWidth:canvas.width,destHeight:canvas.height,
    success:r=>{
     reset()
     xhs.saveImageToPhotosAlbum({filePath:r.tempFilePath,success:()=>tip('已保存到相册'),fail:()=>tip('保存失败，请检查相册权限')})
    },fail:()=>{reset();tip('导出失败，请重试')}},this)
  }catch(e){reset();tip('当前客户端暂不支持导出')}
 }
})

