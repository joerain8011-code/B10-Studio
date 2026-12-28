const fs=require('fs')
for(const f of ['viewer/build','viewer/LICENSE','viewer/inspect.js','models.js','studio.js','layers.js','typography.js','index.html','fonts','paint','matte/bundle.js','matte/credits.txt'])fs.cpSync('../'+f,'assets/'+f,{recursive:true})
let h=fs.readFileSync('assets/index.html','utf8')
h=h.replace('<title>','<meta name="viewport" content="width=device-width,initial-scale=1"><title>').replace('</style>',`
@media(max-width:900px){
 header{padding:8px;gap:5px}header b{font-size:16px}button,select{padding:9px 6px;font-size:13px}article{padding:8px}aside{padding:12px}
 article>nav{gap:4px}article>nav button{font-size:12px}
 #badge{font-size:9px;left:8px;top:8px}#stage{margin:7px 0}footer{flex-wrap:wrap;gap:4px}footer nav{margin-left:auto}#msg{margin:6px 0}
 .mobileStage{position:sticky;top:0;background:#111318;z-index:2;padding:3px 8px}
 .mobileStage #stage{margin:3px 0}
 .mobileStage nav{gap:4px}
 #colors{grid-template-columns:repeat(3,1fr)}
 #prop input[type=range]{width:40%}input[type=range]{height:30px}
}
@media(max-height:470px){.mobileStage{position:static}}
</style>`).replace('</html>','<script src="device.js"></script></html>')
fs.writeFileSync('assets/index.html',h)
let js=fs.readFileSync('assets/studio.js','utf8')
.replace("function download(blob,name){","function download(blob,name){if(!blob)return alert('导出失败，请减少图层或缩小原图');if(window.WrapFiles)return sendFile(blob,key+'-'+name);")
.replace("el.accept=accept","el.accept=window.WrapFiles?(accept==='.json'?'*/*':'image/*'):accept")
.replace("if(e.shiftKey)","if(e.shiftKey||window.panMode)").replace("if(edit&&e.altKey)","if(edit&&(e.altKey||window.holeMode))")
.replace("s.holes.push([[a-90","s.holes.push([[a-90")
fs.writeFileSync('assets/studio.js',js)
