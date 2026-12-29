/* Build mode: quick rooms with real walls, stairs, doors, building parts and floors.
   A walled room is a space (k:'area') with wl:1. Doors and windows on an inside wall carry on = the id of the space or wall line. */
(function(){
var wood='#d9ab74',dark='#a9743f',grey='#c9ced6',blue='#7fb4d9',wht='#f7f7f2',teal='#7ecbb8',yel='#f7d56a',red='#ef8a78',grn='#a4cf86';
var C=['Stairs and ramps','Building parts','Barn and farm','Kitchen and bath'];C.forEach(function(c){CATS.splice(CATS.indexOf('Access and safety'),0,c)});
function a(cat,id,n,s,w,d,h,c,x){var o={id:'b'+id,cat:C[cat]||'Doors, windows, power',n:n,s:s,w:w,d:d,h:h||0,c:c,brand:'',link:'',t:1};for(var k in x||{})o[k]=x[k];STARTER.push(o)}
/* stairs run left to right: w is the length, d is how wide they are, one step is 11 in deep */
a(0,'st','Stairs','stairs',132,36,84,wood,{cols:12});
a(0,'stw','Wide stairs','stairs',132,48,84,wood,{cols:12});
a(0,'stl','L-shaped stairs','stairl',102,91,98,wood);
a(0,'stu','U-shaped stairs','stairu',113,76,98,wood);
a(0,'sp','Spiral stairs','spiral',60,60,98,grey);
a(0,'few','A few steps','stairs',33,48,21,wood,{cols:3});
a(0,'lad','Loft ladder','ladder',20,24,120,dark);
a(0,'ramp','Ramp','ramp',96,36,8,grey);
a(0,'land','Landing or platform','platform',60,60,8,wood);
a(1,'post','Wood post, 6 x 6','post',6,6,96,dark);
a(1,'postr','Round post','stool',6,6,96,grey);
a(1,'beam','Beam overhead','beam',144,8,0,dark);
a(1,'loft','Loft or upper floor above','loft',144,120,0,wood);
a(1,'chim','Chimney','brick',32,24,96,'#c4785c');
a(1,'fire','Wood stove','firebox',28,24,32,'#59615c');
a(1,'heatr','Water heater','stool',22,22,60,grey);
a(1,'panel','Electrical panel','switch',16,4,30,grey,{wall:1});
a(2,'trough','Water trough','trough',60,24,24,grey);
a(2,'feed','Hay feeder','ladder',60,24,48,dark);
a(2,'bale','Hay bale','bale',36,18,14,'#e6c65c');
a(2,'stack','Hay stack','bale',108,72,84,'#e6c65c',{cols:3,rows:4});
a(2,'round','Round hay bale','roundbale',60,60,48,'#e6c65c');
a(2,'fbinn','Feed bin with lid','cabinet',36,24,36,dark);
a(2,'bench','Workbench','table',72,28,36,wood);
a(2,'tack','Tool or tack rack','cabinet',48,12,72,dark,{wall:1});
a(2,'nest','Nest boxes','cubby',60,16,48,wood,{cols:5});
a(3,'toil','Toilet','toilet',18,28,30,wht);
a(3,'bath','Bathtub','bathtub',60,30,20,wht);
a(3,'show','Shower','shower',36,36,84,wht);
a(3,'van','Bathroom sink','sink',24,20,34,wht,{wall:1});
a(3,'stove','Stove','stove',30,26,36,grey);
a(3,'fri','Refrigerator','cabinet',33,30,68,grey);
a(3,'cnt','Counter with cabinets','cabinet',60,25,36,wood);
a(3,'isl','Kitchen island','table',60,36,36,wood);
a(3,'wash','Washer or dryer','washer',27,30,38,wht);
/* doors and windows */
a(9,'slide','Sliding barn door','door',48,5,84,'#b5523b',{k:'door',wall:1,sty:'slide'});
a(9,'slide2','Wide barn doors, sliding','door',120,5,108,'#b5523b',{k:'door',wall:1,sty:'slide',dbl:1});
a(9,'over','Garage or overhead door','door',108,5,96,grey,{k:'door',wall:1,sty:'over'});
a(9,'dutch','Dutch or stall door','door',42,5,84,dark,{k:'door',wall:1,sty:'dutch'});
a(9,'pock','Pocket door','door',36,5,80,wood,{k:'door',wall:1,sty:'pocket'});
a(9,'bif','Folding closet door','door',48,5,80,wood,{k:'door',wall:1,sty:'bifold'});
a(9,'open','Wide opening','door',72,5,80,wood,{k:'door',wall:1,nodoor:1});
a(9,'swin','Small window','window',24,5,24,'#bfe3f5',{k:'window',wall:1});
a(9,'pwin','Picture window','window',84,5,60,'#bfe3f5',{k:'window',wall:1});
SEC.stairs=['step','steps'];
window.DOORSTY={'':'Swings open',slide:'Slides along the wall',pocket:'Slides into the wall',bifold:'Folds',over:'Lifts up, like a garage',dutch:'Top and bottom halves'};
/* ---- drawings, same rules as shapes.js ---- */
function n2(v){return Math.round(v*100)/100}
function R(x,y,w,h,f,e,r){return '<rect x="'+n2(x)+'" y="'+n2(y)+'" width="'+n2(Math.max(0,w))+'" height="'+n2(Math.max(0,h))+'" rx="'+(r||0)+'" fill="'+f+'" '+(e||'')+'/>'}
function E(x,y,a,b,f,e){return '<ellipse cx="'+n2(x)+'" cy="'+n2(y)+'" rx="'+n2(a)+'" ry="'+n2(b)+'" fill="'+f+'" '+(e||'')+'/>'}
function L(p,e){return '<path d="'+p+'" fill="none" '+(e||'')+'/>'}
function arrow(pts,ink){var n=pts.length,b=pts[n-1],a=pts[n-2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,k=5;return '<circle cx="'+n2(pts[0][0])+'" cy="'+n2(pts[0][1])+'" r="2" fill="'+ink+'"/>'+L('M'+pts.map(function(p){return n2(p[0])+' '+n2(p[1])}).join('L')+'M'+n2(b[0]-ux*k-uy*k)+' '+n2(b[1]-uy*k+ux*k)+'L'+n2(b[0])+' '+n2(b[1])+'L'+n2(b[0]-ux*k+uy*k)+' '+n2(b[1]-uy*k-ux*k),'stroke="'+ink+'" vector-effect="non-scaling-stroke" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"')}
var dash='stroke-dasharray="9 5"';
var D={
 stairs:['Stairs',function(q){var n=q.e.cols||Math.max(2,Math.round(q.w/11)),o=q.B(),i,p='';for(i=1;i<n;i++)p+='M'+n2(q.x+q.w*i/n)+' '+q.y+'V'+-q.y;return o+L(p,q.thin)+arrow([[q.x+Math.min(6,q.w*.12),0],[-q.x-Math.min(5,q.w*.1),0]],q.ink)}],
 stairl:['L-shaped stairs',function(q){var t=Math.min(36,q.m*.48),x1=-q.x-t,y1=q.y+t,p='',i,n=Math.max(1,Math.round((q.w-t)/11)),m=Math.max(1,Math.round((q.d-t)/11));for(i=1;i<=n;i++)p+='M'+n2(q.x+(q.w-t)*i/n)+' '+q.y+'v'+t;for(i=0;i<m;i++)p+='M'+n2(x1)+' '+n2(y1+(q.d-t)*i/m)+'h'+t;
  return '<path d="M'+q.x+' '+q.y+'H'+-q.x+'V'+-q.y+'H'+x1+'V'+y1+'H'+q.x+'Z" fill="'+q.c+'" '+q.st+'/>'+L(p,q.thin)+arrow([[q.x+6,q.y+t/2],[-q.x-t/2,q.y+t/2],[-q.x-t/2,-q.y-5]],q.ink)}],
 stairu:['U-shaped stairs',function(q){var g=Math.min(4,q.d*.05),t=(q.d-g)/2,ld=Math.min(36,q.w*.34),n=Math.max(1,Math.round((q.w-ld)/11)),p='',i;for(i=1;i<=n;i++){var X=n2(q.x+(q.w-ld)*i/n);p+='M'+X+' '+q.y+'v'+n2(t)+'M'+X+' '+-q.y+'v'+n2(-t)}
  return q.B()+R(q.x,-g/2,q.w-ld,g,q.k,q.thin)+L(p,q.thin)+arrow([[q.x+6,-q.y-t/2],[-q.x-ld/2,-q.y-t/2],[-q.x-ld/2,q.y+t/2],[q.x+5,q.y+t/2]],q.ink)}],
 spiral:['Spiral stairs',function(q){var p='',i,a;for(i=0;i<13;i++){a=i*Math.PI*2/14-Math.PI/2;p+='M0 0L'+n2(Math.cos(a)*q.w/2)+' '+n2(Math.sin(a)*q.d/2)}var c=[];for(i=0;i<16;i++){a=(i/15*1.55-.45)*Math.PI;c.push([Math.cos(a)*q.w*.33,Math.sin(a)*q.d*.33])}return E(0,0,q.w/2,q.d/2,q.c,q.st)+L(p,q.thin)+E(0,0,q.w*.07,q.d*.07,q.ink)+arrow(c,q.ink)}],
 ladder:['Ladder or rack',function(q){var o='',t=Math.max(1.5,q.m*.09),n=Math.max(3,Math.round(q.d/7)),i;for(i=0;i<n;i++)o+=R(q.x,q.y+q.d*(i+.5)/n-t/2,q.w,t,q.c,q.thin);return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".2"')+o+R(q.x,q.y,t,q.d,q.k,q.st)+R(-q.x-t,q.y,t,q.d,q.k,q.st)}],
 ramp:['Ramp',function(q){var p='',i,n=Math.max(2,Math.floor(q.w/24));for(i=1;i<=n;i++){var X=q.x+q.w*(i-.3)/n;p+='M'+n2(X-5)+' '+n2(q.y+q.d*.1)+'L'+n2(X)+' '+n2(q.y+q.d*.28)+'L'+n2(X-5)+' '+n2(q.y+q.d*.46)}return q.B()+L(p.replace(/L/g,'L'),q.thin)+arrow([[q.x+6,q.d*.12],[-q.x-5,q.d*.12]],q.ink)}],
 platform:['Platform or landing',function(q){var i,p='';for(i=1;i*6<q.d;i++)p+='M'+q.x+' '+n2(q.y+i*6)+'H'+-q.x;return q.B()+L(p,q.thin)}],
 post:['Post',function(q){return q.B()+L('M'+q.x+' '+q.y+'L'+-q.x+' '+-q.y+'M'+-q.x+' '+q.y+'L'+q.x+' '+-q.y,q.thin)}],
 beam:['Beam overhead',function(q){return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".16" stroke="'+q.ink+'" vector-effect="non-scaling-stroke" stroke-width="1.6" '+dash)}],
 loft:['Loft above',function(q){return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".13" stroke="'+q.ink+'" vector-effect="non-scaling-stroke" stroke-width="2" '+dash)+L('M'+q.x+' '+q.y+'L'+-q.x+' '+-q.y+'M'+-q.x+' '+q.y+'L'+q.x+' '+-q.y,'stroke="'+q.ink+'" stroke-opacity=".3" vector-effect="non-scaling-stroke" stroke-width="1" '+dash)}],
 brick:['Brick',function(q){var p='',i,j=0;for(i=q.y+4;i<-q.y;i+=4){p+='M'+q.x+' '+n2(i)+'H'+-q.x;for(var x=q.x+(j++%2?4:8);x<-q.x;x+=8)p+='M'+n2(x)+' '+n2(i-4)+'v4'}return q.B()+L(p,q.thin)+R(-q.w*.2,-q.d*.2,q.w*.4,q.d*.4,'#3d4550')}],
 firebox:['Wood stove',function(q){return q.B(3)+E(0,-q.d*.2,q.m*.14,q.m*.14,'#1d2622',q.thin)+R(-q.w*.3,q.d*.16,q.w*.6,q.d*.24,'#ef8a4a',q.thin,1)}],
 trough:['Trough',function(q){var g=q.m*.12;return q.B(q.m*.4)+R(q.x+g,q.y+g,q.w-2*g,q.d-2*g,'#bfe3f5',q.thin,q.m*.3)}],
 bale:['Hay bales',function(q){var a=q.e.cols||1,b=q.e.rows||1,o='',i,j,w=q.w/a,d=q.d/b;for(j=0;j<b;j++)for(i=0;i<a;i++){var x=q.x+i*w,y=q.y+j*d;o+=R(x,y,w,d,(i+j)%2?q.k:q.c,q.st,1)+L('M'+n2(x+w*.3)+' '+n2(y)+'v'+n2(d)+'M'+n2(x+w*.7)+' '+n2(y)+'v'+n2(d),q.thin)}return o}],
 roundbale:['Round bale',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+[.36,.23,.1].map(function(k){return E(0,0,q.w*k,q.d*k,'none',q.thin)}).join('')}],
 toilet:['Toilet',function(q){return R(-q.w/2,q.y,q.w,q.d*.28,q.c,q.st,2)+E(0,q.d*.16,q.w*.4,q.d*.34,q.c,q.st)+E(0,q.d*.17,q.w*.26,q.d*.23,'#dff0f8',q.thin)}],
 bathtub:['Bathtub',function(q){var g=q.m*.1;return q.B(3)+R(q.x+g,q.y+g,q.w-2*g,q.d-2*g,'#dff0f8',q.thin,q.m*.3)+E(q.x+g*2.6,0,1.4,1.4,'#8d94a0')}],
 shower:['Shower',function(q){return q.B(1)+L('M'+q.x+' '+q.y+'L'+-q.x+' '+-q.y+'M'+-q.x+' '+q.y+'L'+q.x+' '+-q.y,q.thin)+E(0,0,2,2,'#8d94a0',q.thin)}],
 stove:['Stove',function(q){return q.B(1)+[[-.23,-.2],[.23,-.2],[-.23,.17],[.23,.17]].map(function(p){return E(p[0]*q.w,p[1]*q.d,q.m*.15,q.m*.15,'#3d4550',q.thin)}).join('')+R(q.x,-q.y-q.d*.1,q.w,q.d*.1,q.k)}],
 washer:['Washer or dryer',function(q){return q.B(2)+E(0,q.d*.06,q.m*.34,q.m*.34,'#dff0f8',q.thin)+R(q.x+q.w*.1,q.y+q.d*.06,q.w*.8,q.d*.1,q.k,q.thin)}]
};
Object.keys(D).forEach(function(k){SHAPES[k]=D[k][0]});
var base=window.drawShape;
window.drawShape=function(e){var f=Object.prototype.hasOwnProperty.call(D,e.s)&&D[e.s];if(!f)return base(e);var c=e.c||'#d9ab74',w=e.w,d=e.d,st='stroke="'+shade(c,-.55)+'" vector-effect="non-scaling-stroke" stroke-width="1.6"';return f[1]({e:e,w:w,d:d,x:-w/2,y:-d/2,m:Math.min(w,d),c:c,k:shade(c,-.16),ink:shade(c,-.68),st:st,thin:'stroke="'+shade(c,-.42)+'" vector-effect="non-scaling-stroke" stroke-width="1"',B:function(r){return R(-w/2,-d/2,w,d,c,st,r||.6)}})};
})();
/* ---------- floors ---------- */
var FLOORS={
 wood:['Wood','#e8cda6',60,20,'<path d="M0 0H60M0 5H60M0 10H60M0 15H60M14 0v5M44 5v5M26 10v5M54 15v5" stroke="#a9743f" stroke-opacity=".38" stroke-width=".5" fill="none"/>'],
 barn:['Old barn boards','#c9a277',96,20,'<path d="M0 0H96M0 10H96M20 0v10M70 10v10" stroke="#6b4423" stroke-opacity=".5" stroke-width=".7" fill="none"/><path d="M30 4q12 2 26 0M4 15q20-2 40 0" stroke="#6b4423" stroke-opacity=".22" stroke-width=".6" fill="none"/>'],
 tile:['Tile','#f1f4f3',12,12,'<path d="M0 0H12M0 0V12" stroke="#7f8f88" stroke-opacity=".55" stroke-width=".6" fill="none"/>'],
 check:['Checkered tile','#f7f7f2',24,24,'<path d="M0 0h12v12h-12zM12 12h12v12h-12z" fill="#8fa39a" fill-opacity=".5"/>'],
 carpet:['Carpet','#c4d3df',8,8,'<path d="M1 2h2M5 6h2M5 2v1.5M1 6v1.5" stroke="#5f7c94" stroke-opacity=".5" stroke-width=".7" fill="none"/>'],
 rubber:['Rubber mats','#a9b2ae',48,48,'<path d="M0 0H48M0 0V48" stroke="#3d4550" stroke-opacity=".6" stroke-width=".9" fill="none"/><path d="M12 12h.1M36 12h.1M12 36h.1M36 36h.1M24 24h.1" stroke="#3d4550" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>'],
 concrete:['Concrete','#d9dcd9',120,120,'<path d="M0 0H120M0 0V120" stroke="#7d857f" stroke-opacity=".5" stroke-width=".8" fill="none"/><path d="M20 34h.1M71 18h.1M96 80h.1M42 92h.1M60 58h.1M108 40h.1" stroke="#7d857f" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>'],
 straw:['Straw','#efe0a4',24,24,'<path d="M2 4l7 3M13 2l6-1M5 14l5-5M15 10l7 4M3 21l8-1M16 21l4-5" stroke="#b08a2a" stroke-opacity=".6" stroke-width=".8" fill="none"/>'],
 dirt:['Dirt','#d6bd98',36,36,'<path d="M5 8h.1M20 5h.1M30 16h.1M11 22h.1M24 28h.1M4 33h.1" stroke="#8a6a3f" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>'],
 grass:['Grass','#cbe2aa',24,24,'<path d="M4 8l1-4 1 4M16 6l1-4 1 4M10 19l1-4 1 4M20 21l1-4 1 4" stroke="#5a8a3a" stroke-opacity=".6" stroke-width=".8" fill="none"/>']};
function floorDefs(id,list){return list.filter(function(k,i){return FLOORS[k]&&list.indexOf(k)===i}).map(function(k){var f=FLOORS[k];return '<pattern id="'+id+'-'+k+'" patternUnits="userSpaceOnUse" width="'+f[2]+'" height="'+f[3]+'"><rect width="'+f[2]+'" height="'+f[3]+'" fill="'+f[1]+'"/>'+f[4]+'</pattern>'}).join('')}
/* ---------- quick rooms ----------
   it: [bank id, x, y, turn, changes]. dr: [side 0 back 1 right 2 front 3 left, how far along, bank id, changes]. Inches from the top left corner. */
var QUICK=[
 ['Rooms',[
  {id:'sm',n:'Small room',w:120,d:120,dr:[[2,.5,'door']]},
  {id:'md',n:'Medium room',w:168,d:144,dr:[[2,.5,'door']]},
  {id:'lg',n:'Large room',w:240,d:192,dr:[[2,.5,'door']]},
  {id:'ell',n:'L-shaped room',w:216,d:192,pts:[[0,0],[216,0],[216,96],[108,96],[108,192],[0,192]],dr:[[4,.5,'door']]},
  {id:'hall',n:'Hallway',w:240,d:60,fp:'tile',dr:[[1,.5,'frame',{w:48}],[3,.5,'frame',{w:48}]]},
  {id:'clo',n:'Closet',w:72,d:36,dr:[[2,.5,'bbif']]}]],
 ['School and work',[
  {id:'grp',n:'Small group room',w:168,d:156,fp:'carpet',c:'#ef7b5c',it:[['flakid',84,60,180],['offch',84,28,180],['stool',40,86],['stool',68,100],['stool',100,100],['stool',128,86]],dr:[[2,.82,'door',{flip:1}]]},
  {id:'calm',n:'Calm room',w:120,d:120,fp:'carpet',c:'#4fb39a',it:[['rug46',62,42],['bean',28,28],['cush',80,40]],dr:[[2,.75,'door',{out:1}]]},
  {id:'sen',n:'Sensory room',w:192,d:168,fp:'carpet',c:'#3fa7c4',it:[['swing',54,54,0,{w:96,d:96}],['crash',145,34],['jcsens',30,146],['tramp',164,92],['bean',84,144]],dr:[[2,.78,'door',{out:1}]]},
  {id:'off',n:'Office',w:132,d:132,fp:'carpet',c:'#8a6fc0',it:[['hir60',60,20],['offch',60,54,180],['hon4',114,18],['book3',11,98,-90]],dr:[[2,.65,'door',{out:1}]]},
  {id:'craft',n:'Craft workshop',w:240,d:192,fp:'concrete',c:'#e0a92e',it:[['t3072',78,92],['t3072',168,92],['stool',58,64],['stool',98,64],['stool',148,64],['stool',188,64],['stool',58,120],['stool',98,120],['stool',148,120],['stool',188,120],['cab',22,14],['book3',62,10],['art',94,14],['sink',150,15]],dr:[[2,.5,'door2',{out:1}]]},
  {id:'coat',n:'Coat room',w:120,d:84,fp:'tile',c:'#9a7b57',it:[['jclock',30,12],['jclock',82,12],['bench',84,70]],dr:[[2,.22,'door',{out:1}]]}]],
 ['Barn and farm',[
  {id:'stall',n:'Animal stall',w:144,d:144,fp:'straw',c:'#b98d62',it:[['btrough',36,17],['bfeed',108,17]],dr:[[2,.5,'bdutch',{w:48,out:1}]]},
  {id:'st3',n:'Three stalls in a row',w:432,d:144,parts:[0,1,2].map(function(i){return {x:i*144,y:0,w:144,d:144,n:'Stall '+(i+1),fp:'straw',c:'#b98d62',it:[['btrough',36,17]],dr:[[2,.5,'bdutch',{w:48,out:1}]]}})},
  {id:'feed',n:'Feed room',w:132,d:120,fp:'concrete',c:'#e0a92e',it:[['bfbinn',24,16],['bfbinn',64,16],['bstack',95,81,0,{w:72,d:72,cols:2,rows:4}]],dr:[[2,.25,'door',{out:1}]]},
  {id:'tack',n:'Tack or tool room',w:120,d:120,fp:'barn',c:'#9a7b57',it:[['bbench',42,18],['cab',98,13],['bench',11,78,-90]],dr:[[2,.6,'door',{out:1}]]},
  {id:'shop',n:'Farm shop',w:216,d:168,fp:'wood',c:'#d9542f',it:[['bcnt',178,60,90],['t3072',80,92],['book3',24,10],['book3',62,10],['book3',100,10],['book3',11,56,-90],['book3',11,94,-90],['stool',204,60]],dr:[[2,.5,'door2',{out:1}]]}]],
 ['House',[
  {id:'rest',n:'Restroom',w:96,d:96,fp:'tile',c:'#4f9fd6',it:[['btoil',22,18],['bvan',76,13],['turn',50,62]],dr:[[2,.5,'door',{out:1}]]},
  {id:'baths',n:'Bathroom with shower',w:120,d:96,fp:'tile',c:'#4f9fd6',it:[['bshow',99,21],['btoil',56,18],['bvan',22,13],['turn',50,62]],dr:[[2,.4,'door',{out:1}]]},
  {id:'kit',n:'Kitchen',w:180,d:156,fp:'check',c:'#e0a92e',it:[['bfri',21,19],['bcnt',68,16],['bstove',114,17],['bisl',84,82],['sink',165,82,90]],dr:[[2,.25,'frame',{w:42}]]},
  {id:'laun',n:'Laundry room',w:120,d:84,fp:'tile',c:'#7fb4d9',it:[['bwash',18,19],['bwash',47,19],['t2448',90,16]],dr:[[2,.5,'door',{out:1}]]}]],
 ['Upstairs',[
  {id:'lofs',n:'Loft with stairs',w:192,d:168,bare:1,it:[['bloft',96,60,0,{w:192,d:120}],['bst',66,146]]},
  {id:'lofl',n:'Loft with a ladder',w:144,d:136,bare:1,it:[['bloft',72,56,0,{w:144,d:112}],['blad',124,122]]}]]];
function quickEls(T,x,y){var out=[];
 (T.parts||[T]).forEach(function(p){var X=x+(p.x||0),Y=y+(p.y||0),id=uid('a'),g=T.bare?uid('g'):0,poly=(p.pts||[[0,0],[p.w,0],[p.w,p.d],[0,p.d]]).map(function(q){return [q[0]+X,q[1]+Y]});
  if(!T.bare){var ar={id:id,k:'area',wl:1,n:p.n,c:p.c||'#4f9fd6',note:'',mats:[],pts:poly};if(p.fp)ar.fp=p.fp;out.push(ar)}
  (p.it||[]).forEach(function(q){var e=fromBank(bankItem(q[0]));delete e.wi;delete e.wf;Object.assign(e,{x:X+q[1],y:Y+q[2],r:q[3]||0},q[4]||{});if(g)e.g=g;out.push(e)});
  (p.dr||[]).forEach(function(q){var e=fromBank(bankItem(q[2]));Object.assign(e,q[3]||{},{on:id,wi:q[0],wf:seg(poly,q[0]).L*q[1]});out.push(e)})});
 return out}
function quickThumb(T){var far=[[-9e3,-9e3],[9e3,-9e3],[9e3,9e3],[-9e3,9e3]],r={id:'qt'+T.id,poly:far,floor:'#ffffff',els:quickEls(T,0,0)},z=88/Math.max(T.w,T.d);settleWalls(r);var id='qt'+T.id,p=Math.max(T.w,T.d)*.04+3;FID=id;
 return '<svg viewBox="'+[-p,-p,T.w+2*p,T.d+2*p].join(' ')+'"><defs>'+floorDefs(id,r.els.map(function(e){return e.fp}).filter(Boolean))+'</defs>'+layered(r,sorted(r),z,'#ffffff')+'</svg>'}
/* the best open spot: in a corner or against other rooms, with its door side left clear */
function quickSpot(room,T,c){var b=bnd(room.poly),best=null,rs=room.els.filter(function(e){return e.k==='area'&&e.wl}).map(function(e){return bnd(e.pts)}),dr=(T.parts||[T])[0].dr||[],bad=dr.map(function(q){return q[0]});
 function list(lo,hi,s,k0,k1){var o=[lo,hi-s];for(var v=lo;v+s<=hi;v+=12)o.push(v);rs.forEach(function(q){o.push(q[k1],q[k0]-s)});return o.filter(function(v,i){return v>=lo-.01&&v+s<=hi+.01&&o.indexOf(v)===i})}
 var xs=list(b.x,b.x1,T.w,'x','x1'),ys=list(b.y,b.y1,T.d,'y','y1');
 ys.forEach(function(y){xs.forEach(function(x){var q={x:x,y:y,w:T.w,h:T.d};if(!fits(room,q)||rs.some(function(r){return x<r.x1-1&&x+T.w>r.x+1&&y<r.y1-1&&y+T.d>r.y+1})||clash(room,q,0))return;
  var side=[[x+T.w/2,y],[x+T.w,y+T.d/2],[x+T.w/2,y+T.d],[x,y+T.d/2]].map(function(p){return nearWall(room.poly,p[0],p[1]).dist<2||rs.some(function(r){return p[0]>r.x-2&&p[0]<r.x1+2&&p[1]>r.y-2&&p[1]<r.y1+2})}),sc=Math.hypot(x+T.w/2-c[0],y+T.d/2-c[1])/100;side.forEach(function(f,i){if(f)sc+=bad.indexOf(i)>=0&&!T.pts?300:-40});if(!best||sc<best.sc)best={x:x,y:y,sc:sc}})});return best}
/* ---------- the Build panel ---------- */
var BT={rooms:'Rooms',walls:'Walls',doors:'Doors and windows',stairs:'Stairs',parts:'Structure',pub:'Public places',floors:'Floors'};
function buildPanel(host,o){
 var tab=DB.prefs.btab;if(!BT[tab])tab='rooms';
 host.innerHTML='<div class="btabs" role="tablist">'+Object.keys(BT).map(function(k){return '<button data-bt="'+k+'">'+BT[k]+'</button>'}).join('')+'</div><div class="bbody"></div>';var B=$('.bbody',host);
 $$('[data-bt]',host).forEach(function(b){b.onclick=function(){tab=DB.prefs.btab=b.dataset.bt;persist();draw()}});
 function tiles(items){return '<div class="tiles">'+items.map(function(i){return '<button class="tile" data-k="'+i.k+'" title="Tap to add, or drag onto the plan"><span class="tt">'+i.svg+'</span><b>'+esc(i.n)+'</b><small>'+esc(i.s)+'</small></button>'}).join('')+'</div>'}
 function bankTiles(f){return bank().filter(f).map(function(b){return {k:'b:'+b.id,n:b.n,s:FEAT[b.k]?(b.w>=12?ft(b.w)+' wide':'On a wall'):b.s==='stairs'?(b.cols||1)+' steps, '+ft(b.d)+' wide':ft(b.w)+' x '+ft(b.d),svg:shapeThumb(b)}})}
 function tool(k,n,s,p){return '<button class="wide tool" data-tool="'+k+'"><svg viewBox="0 0 60 34">'+p+'</svg><span><b>'+n+'</b><small>'+s+'</small></span></button>'}
 function draw(){$$('[data-bt]',host).forEach(function(b){b.classList.toggle('on',b.dataset.bt===tab)});var h='';
  if(tab==='rooms')h=tool('wroom','Draw your own room','Drag a box, or tap each corner','<path d="M8 6H52V28H38M26 28H8Z" fill="#fffbe9" stroke="#3b4641" stroke-width="4"/>')+QUICK.map(function(g){return '<h3>'+g[0]+'</h3>'+tiles(g[1].map(function(T){return {k:'q:'+T.id,n:T.n,s:ft(T.w)+' x '+ft(T.d),svg:quickThumb(T)}}))}).join('')+'<p class="meta">Sizes are common starting points. Drag any wall to stretch a room.</p>';
  if(tab==='walls')h=tool('wall','Wall','Tap each corner. Doors and windows stick to it','<path d="M6 26H34V8H54" fill="none" stroke="#3b4641" stroke-width="5"/>')+tool('half','Half wall','Low wall you can see over','<path d="M6 17H54" stroke="#59615c" stroke-width="7"/><path d="M6 17H54" stroke="#dfe5e1" stroke-width="4"/>')+tool('fence','Fence or railing','Stalls, lofts, stair openings','<path d="M6 17H54" stroke="#8a5a32" stroke-width="2.5"/><g fill="#8a5a32"><circle cx="8" cy="17" r="4"/><circle cx="30" cy="17" r="4"/><circle cx="52" cy="17" r="4"/></g>')+tool('wroom','Room with four walls','Drag a box on the plan','<path d="M8 6H52V28H8Z" fill="#fffbe9" stroke="#3b4641" stroke-width="4"/>')+'<button class="wide" data-act="walls">Move the outside walls</button><p class="meta">Any space can have walls. Tap the space, then Edit, then Walls around this space.</p>';
  if(tab==='doors')h='<p class="meta">Pick a room first to put a door on it, or drag a door onto any wall.</p>'+tiles(bankTiles(function(b){return b.k==='door'||b.k==='window'}));
  if(tab==='stairs')h=tiles(bankTiles(function(b){return b.cat==='Stairs and ramps'}))+'<p class="meta">Drag the end of a staircase to add or remove steps. The arrow points up.</p>';
  if(tab==='parts')h=['Building parts','Barn and farm','Kitchen and bath'].map(function(c){return '<h3>'+c+'</h3>'+tiles(bankTiles(function(b){return b.cat===c||(c==='Building parts'&&/^(col|heat|closet)$/.test(b.id))}))}).join('');
  if(tab==='pub')h=PUBCATS.concat('Access and safety').map(function(c){return '<h3>'+c+'</h3>'+tiles(bankTiles(function(b){return b.cat===c}))}).join('');
  if(tab==='floors')h='<p class="meta">Pick a room or space first to change just that floor. With nothing picked, the whole floor changes.</p><div class="tiles">'+['plain'].concat(Object.keys(FLOORS)).map(function(k){var f=FLOORS[k];return '<button class="tile fl" data-fp="'+(f?k:'')+'"><span class="tt"><svg viewBox="0 0 72 48" preserveAspectRatio="xMidYMid slice"><defs>'+(f?floorDefs('sw',[k]):'')+'</defs><rect width="72" height="48" fill="'+(f?'url(#sw-'+k+')':'#fdfbf4')+'"/></svg></span><b>'+(f?f[0]:'Plain')+'</b></button>'}).join('')+'</div>';
  B.innerHTML=h;
  $$('[data-tool]',B).forEach(function(b){b.onclick=function(){o.tool(b.dataset.tool)}});$$('[data-act]',B).forEach(function(b){b.onclick=function(){o.act(b.dataset.act)}});$$('[data-fp]',B).forEach(function(b){b.onclick=function(){o.floor(b.dataset.fp)}});
  $$('[data-k]',B).forEach(function(b){var k=b.dataset.k,id=k.slice(2),T=null;if(k[0]==='q')QUICK.forEach(function(g){g[1].forEach(function(t){if(t.id===id)T=t})});
   function add(ev){if(T)o.quick(T,ev);else if(ev)o.drop(bankItem(id),ev);else o.add(bankItem(id))}
   b.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();add()}};tileDrag(b,add)})}
 draw()}
function tileDrag(c,add){c.addEventListener('pointerdown',function(ev){if(ev.button)return;var sx=ev.clientX,sy=ev.clientY,g=null;if(ev.pointerType==='mouse')ev.preventDefault();
 function mv(m){var dx=m.clientX-sx,dy=m.clientY-sy;if(!g){if(Math.hypot(dx,dy)<7)return;if(m.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx))return end();g=document.createElement('div');g.className='ghost';g.innerHTML=$('.tt',c).innerHTML;document.body.appendChild(g)}g.style.left=m.clientX+'px';g.style.top=m.clientY+'px'}
 function up(m){var was=g;end();if(m.type!=='pointerup')return;add(was?m:null)}
 function end(){if(g)g.remove();removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)}
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)})}
