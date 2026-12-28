"use strict";
window.WrapRenderer=(()=>{
const cars={
 Zeekr007:{name:'极氪 007 · 2025',w:4865,width:1900,h:1450,wb:2928,front:922,r:350,paint:'#b5c6dc',
 hull:'M0 1117L21 754Q33 644 145 600Q535 487 1300 426L1860 103Q2070 2 2410 3Q2970 -14 3330 74L4430 381L4790 421Q4850 481 4865 753L4840 1110L4520 1258L505 1300L56 1248Z',
 glass:'M1363 435L1930 109Q2190 16 2610 42Q3110 38 3410 148L3970 363Q3320 484 2230 469Z',
 pillars:'M1340 440L1500 450L2110 60L1950 80Z M2430 35H2530L2520 483H2400Z M3250 83L3340 105L3580 435H3460Z',
 top:[[43,1099],[50,786],[391,697],[543,561],[1300,453],[2245,489],[3090,472],[3910,404],[4380,417],[4770,448],[4800,555],[4265,515],[4270,605],[4820,648],[4814,1089],[4490,1175]],
 seams:'M1400 464Q1275 746 1380 1180H3350L3605 839L3650 408M2410 484L2460 1180',
 lamp:'M32 699L104 619L550 555L417 648L92 737Z',tail:'M4280 528L4840 577L4852 638L4290 589Z',
 handles:[[2110,555],[3310,526]],mirror:[1580,431],crease:'M215 804L4280 524L3730 608L1280 768Z M1280 1168L3430 934L3320 1112Z'},
 Lynk03:{name:'领克 03 · 2025',w:4684,width:1843,h:1460,wb:2730,front:958,r:320,paint:'#87969c',
 hull:'M0 1190L30 811L113 712L154 578Q277 487 1330 436L1910 80Q2080 0 2440 4Q3080 0 3300 96L4030 393L4620 409L4648 465L4684 829L4660 1175L4380 1295H488L55 1265Z',
 glass:'M1386 441L1990 92Q2330 8 2980 70L3210 114L3720 397L3260 458L2230 475Z',
 pillars:'M1375 453L1590 466L2100 59L1980 58Z M2410 30H2520L2500 490H2380Z M3070 57L3180 81L3420 448H3310Z',
 top:[[38,1130],[73,810],[222,753],[481,618],[664,526],[1320,460],[2250,490],[3200,473],[3820,413],[4580,440],[4590,517],[4220,536],[4310,682],[4650,701],[4633,1115],[4320,1182]],
 seams:'M1420 468Q1315 891 1410 1191H3160Q3240 966 3430 838L3500 446M2390 476L2415 1191',
 lamp:'M114 716L207 549L526 517L393 628Z M39 792L270 740L196 830L38 868Z',tail:'M4110 505L4660 477L4680 682L4330 645Z',
 handles:[[2100,574],[3140,551]],mirror:[1630,435],crease:'M342 712L4200 501L3660 567L1210 683Z M1260 1130L3250 1020L3190 1100Z'},

 B10:{name:'零跑 B10',w:4515,width:1885,h:1655,wb:2735,front:881,r:340},
 B01:{name:'零跑 B01',w:4770,width:1880,h:1490,wb:2730,front:963,r:330,paint:'#abbccd',
 
 hull:'M0 1160L28 815Q48 722 198 649Q454 536 1220 446Q1900 4 2300 4Q2900 -20 3320 108L4210 378L4678 426Q4770 459 4755 871L4770 1111L4500 1276L4040 1290H680L63 1280Z',
 glass:'M1290 439Q1960 35 2320 37Q2900 19 3310 153L3835 363Q3410 470 2500 470Z',
 pillars:'M1320 453L1560 460Q1960 120 2230 38L1970 50Z M2470 20H2560L2540 475H2430Z M3220 100L3290 123L3435 443H3350Z',
 top:[[36,1110],[48,833],[106,759],[423,661],[544,580],[840,530],[1250,470],[2420,491],[3190,463],[3810,399],[4200,399],[4610,441],[4660,550],[4732,616],[4748,1070],[4410,1190]],
 seams:'M1380 465Q1280 865 1410 1185H3160Q3180 955 3390 804L3530 426M2440 483L2410 1185',
 lamp:'M84 723L555 569L438 652Z',tail:'M4200 482L4748 495L4752 583L4440 556Z',
 handles:[[2130,563],[3160,545]],mirror:[1650,460],crease:'M420 704Q2640 491 4590 600L3370 588Z M1370 1120L3220 999L3180 1040Z'},
 Seagull:{name:'比亚迪 海鸥',w:3780,width:1715,h:1540,wb:2500,front:720,r:295,paint:'#b6ddc8',
 
 hull:'M0 1120L42 777L153 666L783 491L1500 49Q1680 -5 2050 5L3350 44L3640 72L3540 159L3722 498L3780 683L3770 1145L3590 1292L630 1340L59 1300Z',
 glass:'M837 499L1550 78Q2020 26 3100 85L3440 382L2710 473L2480 546Z',
 pillars:'M850 514L1080 524L1680 53L1540 47Z M1920 43L2010 37L2030 550H1900Z M2600 40H2710L2850 467L2750 478Z M3020 54L3490 61L3700 443L3390 389Z',
 top:[[30,1110],[70,903],[288,848],[487,606],[806,520],[1960,562],[2470,560],[2720,494],[3400,401],[3650,480],[3695,690],[3755,779],[3748,1110],[3600,1195]],
 seams:'M1110 546L1070 812L1150 1240H2715L2930 965L2880 480M1980 556L2030 1240',
 lamp:'M44 786L522 588L284 841L61 886Z',tail:'M3320 504L3710 474L3768 689L3540 621Z',
 handles:[[1670,642],[2600,580]],mirror:[1240,522],crease:'M340 849L1250 608L2920 536L1770 712Z M1100 1210L2840 785L2670 1000Z'}
}
const fleet=[
 ['LiL6','L6',4925,1960,1735,2920,950,373,1260,1990,4120,618,'suv','#adbdb4'],
 ['LiL7','L7',5050,1995,1750,3005,960,380,1290,2070,4310,600,'suv','#a8b2ba'],
 ['LiL8','L8',5080,1995,1800,3005,960,380,1280,2060,4440,630,'suv','#adb9b6'],
 ['LiL9','L9',5218,1998,1800,3105,980,385,1300,2080,4660,605,'suv','#b1b5c7'],
 ['LiMega','MEGA',5350,1965,1850,3300,1000,366,750,1890,4050,680,'van','#b7bdc7'],
 ['LiI6','i6',4950,1935,1670,3000,935,381,1030,1850,3920,620,'fast','#b9c8c0'],
 ['LiI8','i8',5085,1960,1740,3050,950,382,1000,1860,4130,660,'fast','#a7bbce'],
 ['XpG6','G6',4758,1920,1650,2890,910,365,1100,1960,3400,568,'fast','#c8c5bf'],
 ['XpG9','G9',4891,1937,1670,2998,905,375,1260,2010,4070,612,'suv','#a8b2c7'],
 ['XpP7','P7',5017,1970,1427,3008,986,352,1450,2310,3180,471,'sedan','#b6c49e'],
 ['XpM03','MONA M03',4785,1896,1445,2815,952,332,1240,2100,3090,492,'sedan','#acc8dc'],
 ['XpX9','X9',5293,1988,1785,3160,1040,363,860,1850,4520,722,'van','#b3bdc5'],
 ['XpPlus','P7+',5056,1937,1512,3000,973,355,1310,2150,3320,513,'sedan','#bdbece'],
 ['XpG7','G7',4892,1925,1655,2890,966,369,1190,2010,3830,586,'fast','#b2c4bd']
]
for(const [id,label,w,width,h,wb,front,r,hood,roof,back,tail,type,paint] of fleet){
 const li=id.startsWith('Li'),sedan=type==='sedan',van=type==='van',suv=type==='suv',round=Math.round
 const belt=round(h*(van?.36:sedan?.31:suv?.34:.325)),nose=round(h*(suv?.42:van?.51:.47)),end=sedan?w-490:w
 const pillar=round(w*(van?.44:.505)),door=front+wb-r-70,edge=sedan?end-340:suv?w-375:van?w-500:w-660
 const profile=[[0,nose],[100,nose-77],[round(hood*.51),round((nose+belt)/2)-42],[hood,belt],[round((hood+roof)/2),round(belt*.405)],[roof,52],[roof+365,6],[back-275,14],[back,53],[end,sedan?tail-91:tail]]
 if(sedan)profile.push([w,tail])
 const windowTop=back-90,lower=van?belt-98:belt-55
 const hull='M'+profile.map(p=>p.join(' ')).join('L')+'L'+[w-26,h-306]+'L'+[w-300,h-185]+'L'+[470,h-168]+'L'+[18,h-232]+'Z'
 const glass='M'+[hood+65,belt]+'Q'+[roof-60,48,roof+245,52]+'L'+[windowTop,92]+'L'+[edge,lower]+'Q'+[pillar+420,belt+40,hood+65,belt]+'Z'
 const pillars='M'+[pillar-51,36]+'H'+(pillar+53)+'L'+[pillar+22,belt+27]+'H'+(pillar-90)+'Z M'+[hood,belt+6]+'L'+[roof+24,41]+'H'+(roof+165)+'L'+[hood+220,belt+14]+'Z M'+[door-40,45]+'L'+[door+45,39]+'L'+[door+255,belt]+'H'+(door+158)+'Z'
 const seams='M'+[hood+102,belt+28]+'Q'+[hood+18,h-520,hood+116,h-276]+'H'+door+'Q'+[door,h-650,door+205,belt]+'M'+[pillar-28,belt+35]+'V'+(h-276)
 const lamp='M44 '+(nose-16)+'L'+[157,nose-97]+'L'+[li?406:595,nose-135]+'L'+[li?368:490,nose-90]+'Z'
 const rearY=Math.max(belt+32,tail+18)
 cars[id]={name:(li?'理想 ':'小鹏 ')+label+' · 2025',w,width,h,wb,front,r,paint,hood,profile,type,li,roofline:[roof,back,end,tail],
 hull,glass,pillars,seams,lamp,tail:'M'+[w-491,rearY-24]+'L'+[w-9,rearY]+'V'+(rearY+67)+'L'+[w-465,rearY+38]+'Z',
 top:[[46,h-315],[67,nose+60],[480,nose-62],[hood,belt+30],[pillar,belt+58],[edge,lower+36],[w-510,rearY-55],[w-501,rearY+52],[w-55,rearY+105],[w-55,h-343],[w-315,h-270]],
 handles:[[pillar-305,belt+113],[van?pillar+55:door-169,belt+106]],mirror:[hood+250,belt-10],
 crease:'M240 '+(belt+336)+'L'+[w-410,belt+105]+'L'+[door,belt+196]+'Z M'+[front+r+75,h-306]+'L'+[door-50,h-428]+'V'+(h-337)+'Z'}
}


let key='B10',car=cars[key],W=car.w,H=car.h
const drafts=new Map()
function axles(){
 const rear=car.rearR||car.r
 return [[car.front,H-car.r,car.r],[car.front+car.wb,H-rear,rear]]
}
function newSide(){
 const pts=car.top.map(p=>p.slice())
 for(const [x,y,r] of axles().reverse()){
  for(let i=0;i<=32;i++){
   const a=i*Math.PI/32
   pts.push([Math.round(x+(r+56)*Math.cos(a)),Math.round(y-(r+56)*Math.sin(a))])
  }
 }
 pts.push([85,H-310])
 const holes=[]
 return {pts,holes,paint:car.paint,finish:0,list:[],show:false}
}
function vehicleBody(c,gray){
 const paint=gray?'#bfc4c7':s.paint
 fill(c,car.hull,paint,'#50565e',5)
 c.save();trace(c,car.hull);c.clip()
 c.fillStyle=grad(c,0,H,'#fff6','#0002','#fff6','#fff0','#0004','#0009')
 c.fillRect(0,0,W,H)
 fill(c,car.glass,grad(c,0,H*.36,'#0c1119','#49535f','#121820'),'#151921',14)
 fill(c,car.pillars,'#11151b')
 trace(c,car.glass);c.clip()
 fill(c,'M950 670L2090 0H2390L1530 630Z M2080 630L2740 0H3230L2390 630Z','#fff1')
 c.restore()
 for(const [x,y,r] of axles()){
  c.save();c.beginPath();c.rect(0,0,W,y+15);c.clip()
  disk(c,x,y,r+56,'#26292c');disk(c,x,y,r+37,'#101114');c.restore()
  wheel(c,x,y,r)
 }
}
function vehicleDetails(c){
 c.save();trace(c,path());c.clip('evenodd')
 fill(c,car.crease,'#ffffff35')
 c.fillStyle=grad(c,H*.32,H*.87,'#fff2','#fff0','#0001','#0003');c.fillRect(0,0,W,H)
 if(lines)fill(c,seams,null,'#10161caa',5)
 for(const [x,y] of car.handles){c.beginPath();c.rect(x,y,149,30);c.strokeStyle='#1119';c.lineWidth=5;c.stroke()}
 c.restore()
 fill(c,car.lamp,'#354151','#141c23',7);fill(c,car.tail,'#a21122','#350612',9)
 if(car.profile){
  fill(c,car.lamp,'#e7f8ff','#192932',5)
  if(car.li)fill(c,'M62 '+Math.round(H*.51)+'L192 '+Math.round(H*.5)+'V'+Math.round(H*.61)+'H58Z','#222a32')
  if(car.type==='van')fill(c,'M'+Math.round(W*.51)+' '+Math.round(H*.46)+'H'+(W-155),null,'#333946',11)
 }else if(key==='Zeekr007'){
  fill(c,'M62 682L475 588L430 610L61 697Z','#ecffff')
  fill(c,'M38 980L173 918L128 1164L42 1128Z M1320 1205L3420 1122L3390 1255L1310 1274Z','#222832')
 }else if(key==='Seagull'){
  fill(c,'M75 979L268 929L201 1172L61 1122Z M1080 1244L2800 1150L2840 1310L1110 1340Z','#242b31')
 }else fill(c,'M44 851L204 802L127 1120L41 1100Z','#242b31')
 c.save();c.translate(...car.mirror)
 fill(c,'M-47 70L8 -22Q-121 -132 93 -126Q187 -115 125 -26L76 -15L8 77Z','#20262c')
 fill(c,'M-42 -85Q-18 -161 123 -108L140 -74Z','#838d95');c.restore()
}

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
const path=()=> 'M'+s.pts.map(p=>p.join(',')).join(' L')+' Z'+s.holes.map(r=>' M'+r.map(p=>p.join(',')).join(' L')+' Z').join('')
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
function body(c){
 fill(c,hull,(mode==='gray'&&c===ctx)?'#bbbfc3':s.paint,'#61666b',6)
 c.save();trace(c,hull);c.clip();const p=paints[s.finish]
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
 c.save();trace(c,path());c.clip('evenodd');c.fillStyle=grad(c,520,1360,'#fff5','#fff0','#15151a14','#fff1','#0004');c.fillRect(0,500,W,900)
 fill(c,'M75 813 Q1660 650 4440 659 L3970 674 Q1500 690 75 813 M1270 1300 L3090 1180 L3080 1220Z','#ffffff30')
 if(lines)fill(c,seams,null,'#181a1db0',5)
 for(let x of [2050,3130]){c.beginPath();c.rect(x,657,176,34);c.strokeStyle='#2229';c.lineWidth=5;c.stroke()}
 c.restore()
 fill(c,'M116 764 L495 697 L433 742 L98 797Z M45 883 L215 854 L167 1019 L47 1025Z','#232932')
 fill(c,'M123 772 L450 711 M64 910 L169 891',null,'#f8ffff',13)
 fill(c,'M4020 563 L4454 564 L4487 685 L4220 651Z','#431117');fill(c,'M4090 582 L4450 596 L4458 625 L4260 609Z','#fd4546')
 fill(c,'M1490 589 L1560 489 Q1440 368 1690 391 Q1780 419 1700 507 L1550 597Z','#1d2228');fill(c,'M1505 440 Q1510 370 1690 396 L1732 450Z','#737a82')
}
let s,mode,ctx,lines=true
function trace(c,d){
 const t=d.match(/[A-Z]|-?\d+(?:\.\d+)?/g)
 let i=0,x=0,y=0,op
 function n(){return +t[i++]}
 c.beginPath()
 while(i<t.length){
  if(/[A-Z]/.test(t[i]))op=t[i++]
  switch(op){
   case 'M':c.moveTo(x=n(),y=n());op='L';break
   case 'L':c.lineTo(x=n(),y=n());break
   case 'H':c.lineTo(x=n(),y);break
   case 'V':c.lineTo(x,y=n());break
   case 'Q':c.quadraticCurveTo(n(),n(),x=n(),y=n());break
   case 'C':c.bezierCurveTo(n(),n(),n(),n(),x=n(),y=n());break
   case 'Z':c.closePath();op=null;break
   default:throw Error('轮廓格式异常')
  }
 }
}
function fill(c,d,col,stroke,w=4){
 trace(c,d)
 if(col){c.fillStyle=col;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function layer(c,l){
 if(l.hidden)return
 c.save();c.translate(l.x,l.y);c.rotate(l.angle*Math.PI/180);c.globalAlpha=l.opacity/100
 let w=l.size,h=w*l.r
 if(l.pattern){
  c.translate(-w/2,-h/2);c.beginPath();c.rect(0,0,w,h);c.clip()
  c.fillStyle=c.strokeStyle=l.color;c.lineWidth=w/300
  const step=w/18
  if(l.pattern==='纯色')c.fillRect(0,0,w,h)
  else if(l.pattern==='斜纹'){
   c.transform(1,0,-.65,1,0,0)
   for(let x=0;x<w+h;x+=step)c.fillRect(x,0,step*.47,h)
  }else for(let i=0;i<18;i++)for(let j=0;j<h/step;j++){
   const x=i*step,y=j*step
   if(l.pattern==='网格')c.strokeRect(x,y,step,step)
   if(l.pattern==='棋盘'&&(i+j)%2===0)c.fillRect(x,y,step,step)
   if(l.pattern==='波点'){c.beginPath();c.arc(x+step/2,y+step/2,step*.21,0,Math.PI*2);c.fill()}
  }
 }else if(l.img)c.drawImage(l.img,-w/2,-h/2,w,h)
 else if(l.word){
  c.fillStyle=l.color;c.font=(l.bold?'bold ':'')+'150px sans-serif';c.textAlign='center';c.textBaseline='middle'
  let ratio=w/Math.max(1,c.measureText(l.word).width);c.scale(ratio,ratio);c.fillText(l.word,0,0)
 }else{
  c.scale(w/100,w/100);c.translate(-50,-50)
  fill(c,l.shape,l.color)
 }
 c.restore()
}
const faces=['左侧','右侧','前盖','车尾']
function dims(id,i){
 const v=cars[id],hood=v.hood||{B10:1160,B01:1240,Seagull:840,Lynk03:1340,Zeekr007:1290}[id]
 return i<2?v:{w:v.width,h:i===2?hood:v.h}
}
function panel(id,i,paint){
 const {w,h}=dims(id,i),sed=cars[id].type==='sedan'||id==='Zeekr007'||id==='Lynk03'||id==='B01',compact=id==='Seagull',ly=id==='Lynk03'
 const g=cars[id].type==='van'?.38:sed?.30:compact?.355:.34
 const pts=i===2&&id==='Zeekr007'?[[.106,.08],[.5,.016],[.894,.08],[.87,.55],[.79,.83],[.71,.93],[.50,.954],[.29,.93],[.21,.83],[.13,.55]]:i===2?[[.08,.055],[.3,.023],[.5,.016],[.70,.023],[.92,.055],[.885,.44],[ly?.78:.855,.78],[.77,.93],[.5,.982],[.23,.93],[ly?.22:.145,.78],[.115,.44]]:
 [[.052,g+.033],[.18,g],[.82,g],[.948,g+.033],[.96,.705],[.91,.813],[.09,.813],[.04,.705]]
 let lamp=cars[id].profile?[[.06,g+.086],[.306,g+.095],[.306,g+.122],[.068,g+.134]]:id==='Zeekr007'?[[.058,.381],[.306,.395],[.306,.422],[.064,.422]]:[[.064,g+.055],[.302,g+.084],[.305,g+.149],[.071,g+.147]]
 let holes=i===2?[]:[lamp,lamp.map(([x,y])=>[1-x,y]),[[.357,.558],[.643,.558],[.643,.68],[.357,.68]]]
 if(i===3&&id!=='Seagull')holes.push([[.307,g+.095],[.693,g+.095],[.693,g+.122],[.307,g+.122]])
 const scale=arr=>arr.map(([x,y])=>[Math.round(x*w),Math.round(y*h)])
 return {pts:scale(pts),holes:holes.map(scale),paint,finish:0,list:[],show:false}
}
function panelArt(c,id,i,paint,view,outline,drawLayers,guide){
 const {w,h}=dims(id,i),rear=i===3,model=view==='preview'||view==='gray',gray=view==='gray'
 const body=gray?'#bcc2c7':paint,sed=cars[id].type==='sedan'||id==='Zeekr007'||id==='B01'||id==='Lynk03',g=cars[id].type==='van'?380:sed?300:id==='Seagull'?355:340
 c.save()
 if(model){
  c.save();c.scale(w/1000,h/1000)
  const path=(d,v,stroke,width)=>fill(c,d,v,stroke,width)
  const dark='#1d242c'
  if(rear){
   for(let x of [77,804]){c.fillStyle='#191d23';c.fillRect(x,755,119,237)}
   path('M22 760L38 399L114 279L173 61Q504 -28 827 61L886 279L962 399L978 760L915 886H85Z',body,'#444b56',4)
   path('M122 '+g+'L200 71Q500 16 800 71L878 '+g+'Z',grad(c,32,g,'#151a20','#51606e','#1b2129'),dark,8)
   path('M90 327L910 327L940 355L60 355Z',id==='Lynk03'?dark:body)
   path('M26 766L118 808H882L974 766L910 890H90Z',dark)
   path('M130 828H870L832 856H168Z','#555e68')
   for(let x of [90,796]){c.fillStyle='#af1828';c.fillRect(x,789,114,13)}
   if(id==='Zeekr007')path('M133 305L500 273L867 305L888 330H112Z',dark)
   if(id==='Lynk03')for(let x of [125,777]){c.fillStyle='#0d1216';c.fillRect(x,845,98,30)}
  }else{
   path('M36 25Q500 -6 964 25L995 736L930 931Q500 1052 70 931L5 736Z',body,'#515760',4)
   path('M50 8H950L909 73Q500 21 91 73Z',dark)
   path('M37 674L152 815L198 912L55 845Z M963 674L848 815L802 912L945 845Z','#364152',dark,4)
   path('M52 737L151 860 M948 737L849 860',null,'#f7fcff',12)
  }
  c.restore()
  let template=panel(id,i,body)
  if(rear)template.holes.forEach((r,n)=>{
   let d='M'+r.map(p=>p.join(',')).join(' L')+' Z'
   fill(c,d,n===2?'#d3d8df':'#b0192a','#202731',9)
   if(n<2)fill(c,d,'#ff3648',null)
  })
 }
 c.save();trace(c,outline);c.clip('evenodd')
 if(view!=='clean'){c.fillStyle=view==='flat'?'#fff':body;c.fillRect(0,0,w,h)}
 if(!gray)drawLayers()
 if(model){
  c.fillStyle=grad(c,0,h,'#ffffff44','#161d2618','#ffffff22','#00000047');c.fillRect(0,0,w,h)
  c.scale(w/1000,h/1000)
  fill(c,rear?'M40 735Q500 686 960 735L500 735Z':'M193 0L293 939L226 470Z M807 0L707 939L774 470Z','#ffffff38')
 }
 c.restore()
 if(view==='flat'||guide)fill(c,outline,null,'#138888',4)
 else if(model)fill(c,outline,null,'#20252b99',4)
 c.restore()
}

const stickers=[
 ['闪电','M52 0L8 59H43L28 100L96 32H57L76 0Z'],
 ['爱心','M50 93C-46 31 20 -24 50 23C80 -24 146 31 50 93Z'],
 ['赛车旗','M0 10H25V30H0Z M25 30H50V50H25Z M50 10H75V30H50Z M75 30H100V50H75Z M0 50H25V70H0Z M25 70H50V90H25Z M50 50H75V70H50Z M75 70H100V90H75Z'],
 ['疾风','M0 92L42 8H62L20 92Z M30 92L72 8H86L44 92Z M55 92L94 8H100L64 92Z'],
 ['皇冠','M9 71L0 18L30 43L50 6L70 43L100 18L91 71Z M10 78H90V91H10Z'],
 ['猫耳','M6 55L8 4L35 26Q50 21 65 26L92 4L94 55Q97 94 50 94Q3 94 6 55Z M20 52L32 65L40 51Z M60 51L68 65L80 52Z']
]
function render(canvas,id,right,paint,list,view,texture=false){
 key=id;car=cars[key];let face=Number(right);const dim=dims(id,face);W=dim.w;H=dim.h;seams=car.seams||b10Seams
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 ctx=c;mode=view;s=face<2?side():panel(id,face,paint);s.paint=paint;s.finish=key==='B10'?paints.findIndex(p=>p&&'#'+p[2]===paint):0
 c.clearRect(0,0,w,h);c.save()
 if(!texture&&view!=='clean'){c.fillStyle=view==='flat'?'#f1f3f6':'#e4e8ee';c.fillRect(0,0,w,h)}
 const k=texture||view==='clean'?w/W:Math.min(.93*w/W,.86*h/H)
 c.translate(w/2,h/2);c.scale(k,k);c.translate(-W/2,-H/2)
 if(face>1){panelArt(c,id,face,paint,view,path(),()=>list.forEach(l=>layer(c,l)),false);c.restore();return k}
 function mirror(){if(right){c.translate(W,0);c.scale(-1,1)}}
 mirror()
 if(view==='preview'||view==='gray'){
  c.save();c.translate(W/2,H-30);c.scale(1,.04);disk(c,0,0,W*.43,'rgba(0,0,0,.15)');c.restore()
  if(key==='B10')body(c);else vehicleBody(c,view==='gray')
 }
 if(view!=='gray'){
  c.save();trace(c,path());c.clip('evenodd')
  if(view==='flat'){c.fillStyle='#fff';c.fillRect(0,0,W,H)}
  mirror();list.forEach(l=>layer(c,l));c.restore()
  if(view==='preview'){if(key==='B10')details(c);else vehicleDetails(c)}
  if(view==='flat'){fill(c,path(),null,'#158781',6);fill(c,seams,null,'#9097a2',4)}
 }
 c.restore()
 return k
}
return {render,cars,dims,stickers}


})();