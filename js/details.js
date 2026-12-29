/* Close-ups: small things (visuals, sensory tools, work bins) that belong to one space and only show when that space is open.
   An element with dt = a space's id is one of these. It never shows on the whole room plan. */
var DCATS=['Visuals','Communication','Sensory tools','Calm tools','Work and supplies','Bins and basics'];
(function(){
var wood='#e2b981',blue='#7fb4d9',grey='#c9ced6',teal='#7ecbb8',yel='#f7d56a',red='#ef8a78',pur='#b9a3dd',grn='#a4cf86',wht='#f7f7f2',ink='#3d4550';
DCATS.forEach(function(c){CATS.push(c)});
function a(cat,id,n,s,w,d,h,c,x){var o={id:'z'+id,cat:DCATS[cat],n:n,s:s,w:w,d:d,h:h||0,c:c,brand:'',link:'',t:1};for(var k in x||{})o[k]=x[k];STARTER.push(o)}
/* sizes in inches: letter paper is 8.5 x 11, and wall visuals are drawn facing up */
a(0,'sched','Visual schedule strip','sched',18,4,0,blue,{cols:6});
a(0,'mini','Mini schedule','sched',9,3,0,teal,{cols:3});
a(0,'ft','First / Then board','firstthen',11,8.5,0,grn);
a(0,'token','Token board','token',11,4.25,0,yel,{cols:5});
a(0,'steps','Visual steps, like handwashing','steps',8.5,11,0,blue);
a(0,'choice','Choice board','picgrid',11,8.5,0,pur,{cols:3,rows:2});
a(0,'feel','Feelings check-in chart','faces',11,17,0,yel);
a(0,'rules','Expectations poster','poster',11,17,0,red);
a(0,'anchor','Anchor chart','poster',24,32,0,wht);
a(0,'timer','Visual timer','timer',8,8,8,red);
a(0,'numl','Number line','numline',24,3,0,grn);
a(0,'name','Name label or place card','namecard',9,3,0,yel);
a(0,'cue','Cue card','piccard',4,4,0,blue);
a(0,'spot','Floor spot or marker','spot',10,10,0,red);
a(0,'cal','Calendar','picgrid',22,17,0,blue,{cols:7,rows:5});
a(1,'tab','Talker or tablet','tablet',10,7.5,0,ink);
a(1,'core','Core board','picgrid',11,8.5,0,teal,{cols:6,rows:4});
a(1,'corel','Core board, wall size','picgrid',36,24,0,teal,{cols:9,rows:6});
a(1,'pbook','Picture exchange book','binder',9,8,2,blue);
a(1,'btn','Talking button','bigbutton',5,5,3,red);
a(1,'yn','Yes / No board','firstthen',11,5.5,0,red);
a(1,'brk','Break card','piccard',4,3,0,grn);
a(1,'help','Help card','piccard',4,3,0,yel);
a(2,'fbin','Fidget bin','openbin',12,8,5,teal);
a(2,'pop','Pop fidget','popfid',5,5,1,pur);
a(2,'ball','Squeeze ball','softball',3,3,3,red);
a(2,'putty','Putty tin','jar',3,3,1.5,grn);
a(2,'head','Noise reducing headphones','headphones',7,7,4,blue);
a(2,'lap','Weighted lap pad','pad',20,12,1.5,pur);
a(2,'plush','Weighted stuffed animal','plush',12,14,6,wood);
a(2,'wig','Wiggle seat cushion','bumpdisc',13,13,2.5,blue);
a(2,'band','Chair foot band','stretchband',16,2,0,grn);
a(2,'tile','Texture tile','bumpdisc',12,12,.5,yel);
a(2,'rice','Small sensory bin','openbin',16,11,6,yel);
a(2,'bott','Sensory bottle','jar',3,3,8,blue);
a(2,'vib','Vibrating pillow','pad',12,11,4,teal);
a(2,'chew','Chewy tools cup','cup',4,4,5,red);
a(3,'kit','Calm kit','openbin',13,9,6,pur);
a(3,'brea','Breathing card','piccard',6,6,0,teal);
a(3,'bball','Expanding breathing ball','softball',6,6,6,pur);
a(3,'strat','Calming choices board','picgrid',11,8.5,0,blue,{cols:3,rows:3});
a(3,'glit','Glitter jar','jar',3,3,6,pur);
a(3,'sand','Sand timer','jar',2.5,2.5,6,yel);
a(3,'lamp','Soft lamp','lamp',8,8,14,yel);
a(3,'sound','Sound machine','speaker',6,6,4,wht);
a(3,'pill','Pillow','pad',16,16,5,blue);
a(3,'blan','Folded blanket','pad',15,12,4,grn);
a(3,'jour','Feelings journal','smallbook',6,8.5,.5,red);
a(4,'tbox','Task box','openbin',13,8,5,blue);
a(4,'fold','File folder task','folder',11.75,9.5,0,yel);
a(4,'todo','To do tray','papertray',10,13,3,grn);
a(4,'done','Finished bin','openbin',14,10,6,red);
a(4,'clip','Clipboard','clipbd',9,12.5,.5,wood);
a(4,'pcup','Pencil cup','cup',4,4,5,teal);
a(4,'cad','Supply caddy','caddy',12,8,5,red);
a(4,'wbs','Small whiteboard','minib',12,9,0,wht);
a(4,'puz','Puzzle','puzzle',12,9,.5,grn);
a(4,'book','Book','smallbook',9,11,.5,blue);
a(4,'lapt','Laptop','laptop',13,9,1,grey);
a(4,'dbin','Data binder','binder',10.5,11.5,2,wht);
a(4,'pbox','Pencil box','lidbin',8,5,2.5,pur);
a(4,'manip','Counting pieces tub','openbin',8,6,4,grn);
a(5,'bask','Book basket','openbin',14,10,8,wood);
a(5,'cube','Cube bin','openbin',11,11,11,teal);
a(5,'lid','Clear bin with lid','lidbin',13,8,5,'#bfe3f5');
a(5,'lab','Shelf label','namecard',5,2,0,wht);
a(5,'tiss','Tissue box','tissue',9,4.5,4,blue);
a(5,'wipe','Wipes','jar',4,4,8,wht);
a(5,'sani','Hand sanitizer','jar',3,3,7,teal);
a(5,'plan','Small plant','plant',6,6,8,grn);
/* ---- drawings, same rules as shapes.js ---- */
function R(x,y,w,h,r,f,e){return '<rect x="'+r2(x)+'" y="'+r2(y)+'" width="'+r2(Math.max(0,w))+'" height="'+r2(Math.max(0,h))+'" rx="'+r2(r||0)+'" fill="'+f+'" '+(e||'')+'/>'}
function C(x,y,r,f,e){return '<circle cx="'+r2(x)+'" cy="'+r2(y)+'" r="'+r2(Math.max(0,r))+'" fill="'+f+'" '+(e||'')+'/>'}
function E(x,y,a,b,f,e){return '<ellipse cx="'+r2(x)+'" cy="'+r2(y)+'" rx="'+r2(a)+'" ry="'+r2(b)+'" fill="'+f+'" '+(e||'')+'/>'}
function L(p,e){return '<path d="'+p+'" fill="none" '+(e||'')+'/>'}
function r2(v){return Math.round(v*1000)/1000}
var PAL=['#8cc4e8','#f7d56a','#ef9a8a','#a4cf86','#b9a3dd','#7ecbb8'],W='#fffef9';
var D={
 sched:['Picture strip',function(q){var n=q.n(6),bw=q.w/n,o=q.R(q.m*.1),i,g=Math.min(bw,q.d)*.1;for(i=0;i<n;i++)o+=R(q.x+i*bw+g,q.y+g,bw-2*g,q.d-2*g,g,W,q.thin)+C(q.x+(i+.5)*bw,0,Math.min(bw,q.d)*.2,PAL[i%6]);return o}],
 firstthen:['Two-part board',function(q){var g=q.m*.07,o=q.R(g);[0,1].forEach(function(i){var x=q.x+g+i*(q.w/2-g/2),w=q.w/2-1.5*g;o+=R(x,q.y+g,w,q.d-2*g,g,W,q.thin)+R(x+w*.2,q.y+g*2,w*.6,q.d*.1,g*.4,q.k)+R(x+w*.22,-q.d*.12,w*.56,q.d*.42,g,PAL[i?3:0])});return o}],
 token:['Token board',function(q){var n=q.n(5),bw=q.w/n,o=q.R(q.m*.1),i,r=Math.min(bw*.38,q.d*.26);for(i=0;i<n;i++)o+=C(q.x+(i+.5)*bw,-q.d*.12,r,i<Math.ceil(n/2)?q.k:W,q.thin);return o+R(-q.w*.2,q.d*.24,q.w*.4,q.d*.16,q.d*.04,W,q.thin)}],
 steps:['Steps list',function(q){var o=q.R(q.m*.05,W)+R(q.x,q.y,q.w,q.d*.13,q.m*.05,q.c,q.thin),i;for(i=0;i<4;i++){var y=q.y+q.d*(.19+i*.2);o+=R(q.x+q.w*.1,y,q.w*.26,q.d*.15,q.m*.03,PAL[i],q.thin)+L('M'+q.w*-.06+' '+(y+q.d*.05)+'H'+q.w*.38+'M'+q.w*-.06+' '+(y+q.d*.1)+'H'+q.w*.24,q.thin)}return o}],
 picgrid:['Picture grid',function(q){var a=q.e.cols||4,b=q.e.rows||3,g=Math.min(q.w/a,q.d/b)*.09,bw=(q.w-g)/a,bh=(q.d-g)/b,o=q.R(g),i,j;for(j=0;j<b;j++)for(i=0;i<a;i++)o+=R(q.x+g+i*bw,q.y+g+j*bh,bw-g,bh-g,g,W,q.thin)+C(q.x+g/2+(i+.5)*bw,q.y+g/2+(j+.5)*bh,Math.min(bw,bh)*.22,PAL[(i+j)%6]);return o}],
 faces:['Faces chart',function(q){var o=q.R(q.m*.05,W),i;for(i=0;i<4;i++){var y=q.y+q.d*(.15+i*.235),r=Math.min(q.d*.09,q.w*.17),x=q.x+q.w*.27,s=r*[.45,.1,-.3,-.5][i];o+=C(x,y,r,PAL[[3,0,1,2][i]],q.thin)+C(x-r*.35,y-r*.2,r*.1,'#1d2622')+C(x+r*.35,y-r*.2,r*.1,'#1d2622')+L('M'+(x-r*.4)+' '+(y+r*.35)+'Q'+x+' '+(y+r*.35+s)+' '+(x+r*.4)+' '+(y+r*.35),q.thin)+R(q.w*.02,y-r*.25,q.w*.36,r*.5,r*.1,q.k)}return o}],
 poster:['Poster',function(q){var o=q.R(q.m*.03,W)+R(q.x+q.w*.08,q.y+q.d*.06,q.w*.84,q.d*.13,q.m*.03,shade(q.c,-.1)),i,p='';for(i=0;i<5;i++)p+='M'+(q.x+q.w*.12)+' '+(q.y+q.d*(.32+i*.13))+'h'+q.w*(i%2?.6:.74);return o+L(p,q.thin)}],
 timer:['Round timer',function(q){var r=q.m*.4;return q.R(q.m*.14,W)+C(0,0,r,W,q.thin)+'<path d="M0 0V'+r2(-r*.92)+'A'+r2(r*.92)+' '+r2(r*.92)+' 0 0 1 '+r2(r*.8)+' '+r2(r*.46)+'Z" fill="'+q.c+'"/>'+C(0,0,r*.12,'#3d4550')}],
 numline:['Number line',function(q){var n=Math.max(4,Math.min(20,Math.round(q.w/2.2))),p='M'+q.x*.94+' 0H'+-q.x*.94,i;for(i=0;i<=n;i++)p+='M'+r2(q.x*.94+q.w*.94*i/n)+' '+r2(-q.d*.2)+'v'+r2(q.d*.4);return q.R(q.m*.12)+L(p,'stroke="#1d2622" vector-effect="non-scaling-stroke" stroke-width="1.3"')}],
 namecard:['Label',function(q){return q.R(q.m*.12,W)+R(q.x,q.y,q.w,q.d*.24,q.m*.1,q.c,q.thin)+L('M'+q.x*.7+' '+q.d*.18+'H'+-q.x*.7,'stroke="#3d4550" vector-effect="non-scaling-stroke" stroke-width="2"')}],
 piccard:['Picture card',function(q){return q.R(q.m*.1,W)+R(q.x+q.w*.14,q.y+q.d*.12,q.w*.72,q.d*.54,q.m*.08,q.c,q.thin)+L('M'+q.x*.5+' '+q.d*.31+'H'+-q.x*.5,q.thin)}],
 spot:['Floor spot',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+E(0,0,q.w*.36,q.d*.36,'none',q.thin)}],
 tablet:['Tablet or talker',function(q){var g=q.m*.09,i,j,o=q.R(g),w=(q.w-3*g)/4,h=(q.d-3*g)/3;for(j=0;j<3;j++)for(i=0;i<4;i++)o+=R(q.x+1.5*g+i*w+w*.07,q.y+1.5*g+j*h+h*.07,w*.86,h*.86,g*.4,PAL[(i+2*j)%6]);return o}],
 binder:['Binder',function(q){return q.R(q.m*.04)+R(q.x,q.y,q.w*.14,q.d,q.m*.04,q.k,q.thin)+R(q.x+q.w*.32,q.y+q.d*.18,q.w*.5,q.d*.28,q.m*.03,W,q.thin)}],
 bigbutton:['Big button',function(q){return E(0,0,q.w/2,q.d/2,'#3d4550',q.st)+E(0,0,q.w*.4,q.d*.4,q.c,q.thin)}],
 openbin:['Bin or basket',function(q){var g=q.m*.12;return q.R(g)+R(q.x+g,q.y+g,q.w-2*g,q.d-2*g,g*.6,shade(q.c,-.22),q.thin)+C(-q.w*.2,-q.d*.08,q.m*.13,PAL[1])+C(q.w*.16,-q.d*.12,q.m*.12,PAL[2])+C(q.w*.02,q.d*.13,q.m*.13,PAL[0])+R(-q.w*.17,-q.y-g*1.15,q.w*.34,g*1.3,g*.2,W,q.thin)}],
 lidbin:['Bin with lid',function(q){var g=q.m*.1;return q.R(g)+R(q.x+g,q.y+g,q.w-2*g,q.d-2*g,g,'none',q.thin)+R(-q.w*.2,-q.d*.13,q.w*.4,q.d*.26,g*.4,W,q.thin)}],
 popfid:['Pop fidget',function(q){var i,j,o=q.R(q.m*.16),w=q.w*.92/4,h=q.d*.92/4;for(j=0;j<4;j++)for(i=0;i<4;i++)o+=C(q.x+q.w*.04+(i+.5)*w,q.y+q.d*.04+(j+.5)*h,Math.min(w,h)*.38,(i+j)%3?shade(q.c,.35):q.k,q.thin);return o}],
 jar:['Jar or bottle',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+E(0,0,q.w*.33,q.d*.33,W,q.thin)}],
 softball:['Ball',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+L('M'+q.x*.8+' '+q.y*.5+'Q0 0 '+q.x*.8+' '+-q.y*.5+'M'+-q.x*.8+' '+q.y*.5+'Q0 0 '+-q.x*.8+' '+-q.y*.5,q.thin)}],
 headphones:['Headphones',function(q){return '<path d="M'+q.x*.76+' '+q.d*.12+'A'+q.w*.38+' '+q.d*.5+' 0 0 1 '+-q.x*.76+' '+q.d*.12+'" fill="none" stroke="'+shade(q.c,-.4)+'" stroke-width="'+r2(q.m*.09)+'"/>'+R(q.x,q.d*.02,q.w*.27,q.d*.45,q.m*.1,q.c,q.st)+R(-q.x-q.w*.27,q.d*.02,q.w*.27,q.d*.45,q.m*.1,q.c,q.st)}],
 pad:['Soft pad or pillow',function(q){return q.R(q.m*.2)+R(q.x+q.m*.1,q.y+q.m*.1,q.w-q.m*.2,q.d-q.m*.2,q.m*.14,'none',q.thin+' stroke-dasharray="4 3"')}],
 plush:['Stuffed animal',function(q){var o='';[[-1,-.02],[1,-.02],[-.72,.78],[.72,.78]].forEach(function(p){o+=E(p[0]*q.w*.36,p[1]*q.d*.45+q.d*.06,q.w*.14,q.d*.12,q.c,q.st)});return o+E(0,q.d*.2,q.w*.32,q.d*.3,q.c,q.st)+E(-q.w*.22,-q.d*.41,q.w*.1,q.d*.09,q.k,q.st)+E(q.w*.22,-q.d*.41,q.w*.1,q.d*.09,q.k,q.st)+E(0,-q.d*.25,q.w*.29,q.d*.22,q.c,q.st)+C(-q.w*.1,-q.d*.28,q.m*.025,'#1d2622')+C(q.w*.1,-q.d*.28,q.m*.025,'#1d2622')+E(0,-q.d*.19,q.w*.07,q.d*.04,q.k)}],
 bumpdisc:['Bumpy cushion or tile',function(q){var o=q.R(q.m*.3),i,j;for(j=-2;j<3;j++)for(i=-2;i<3;i++)if(Math.abs(i*j)<4)o+=C(i*q.w*.17,j*q.d*.17,q.m*.045,q.k);return o}],
 stretchband:['Stretchy band',function(q){return q.R(q.d*.5)+R(q.x+q.d*.3,-q.d*.2,q.w-q.d*.6,q.d*.4,q.d*.2,W,q.thin)}],
 cup:['Cup with tools',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+E(0,0,q.w*.4,q.d*.4,shade(q.c,-.3),q.thin)+[[-.16,-.12],[.15,-.15],[.02,.14],[-.2,.12],[.2,.08]].map(function(p,i){return C(p[0]*q.w,p[1]*q.d,q.m*.08,PAL[i])}).join('')}],
 lamp:['Lamp',function(q){return E(0,0,q.w/2,q.d/2,shade(q.c,.55),q.st)+E(0,0,q.w*.3,q.d*.3,q.c,q.thin)+E(0,0,q.w*.1,q.d*.1,W)}],
 speaker:['Speaker',function(q){return E(0,0,q.w/2,q.d/2,q.c,q.st)+E(0,0,q.w*.34,q.d*.34,'none',q.thin)+E(0,0,q.w*.2,q.d*.2,'none',q.thin)+E(0,0,q.w*.06,q.d*.06,'#3d4550')}],
 smallbook:['Book',function(q){return q.R(q.m*.05)+L('M'+q.x*.82+' '+q.y+'V'+-q.y,q.thin)+R(q.x*.5,q.y*.65,q.w*.6,q.d*.2,q.m*.03,W,q.thin)}],
 folder:['File folder',function(q){return '<path d="M'+q.x+' '+-q.y+'V'+q.y+'H'+q.x*.3+'L'+q.x*.2+' '+q.y*.84+'H'+-q.x+'V'+-q.y+'Z" fill="'+q.c+'" '+q.st+' stroke-linejoin="round"/>'+L('M'+q.x+' '+q.y*.7+'H'+-q.x,q.thin)+R(q.x*.6,-q.d*.12,q.w*.26,q.d*.4,q.m*.03,W,q.thin)+R(q.w*.06,-q.d*.12,q.w*.26,q.d*.4,q.m*.03,W,q.thin)}],
 papertray:['Paper tray',function(q){var g=q.m*.07;return q.R(g)+R(q.x+g,q.y+g,q.w-2*g,q.d-g*2.4,0,W,q.thin)+L([.25,.38,.51,.64].map(function(v){return 'M'+q.x*.66+' '+r2(q.y+q.d*v)+'H'+-q.x*.66}).join(''),q.thin)}],
 clipbd:['Clipboard',function(q){return q.R(q.m*.06)+R(q.x*.86,q.y*.8,q.w*.86,q.d*.86,0,W,q.thin)+R(-q.w*.2,q.y,q.w*.4,q.d*.09,q.m*.04,'#8d94a0',q.thin)+L([.3,.42,.54,.66].map(function(v){return 'M'+q.x*.62+' '+r2(q.y+q.d*v)+'H'+-q.x*.62}).join(''),q.thin)}],
 caddy:['Supply caddy',function(q){var o=q.R(q.m*.12),g=q.m*.08,w=(q.w-g)/3,h=(q.d-g)/2,i,j;for(j=0;j<2;j++)for(i=0;i<3;i++)o+=R(q.x+g+i*w,q.y+g+j*h,w-g,h-g,g*.6,PAL[(i+j*2+1)%6],q.thin);return o+R(-q.w*.3,-q.d*.05,q.w*.6,q.d*.1,q.d*.05,q.k,q.thin)}],
 minib:['Small whiteboard',function(q){var g=q.m*.07;return q.R(g,'#8d94a0')+R(q.x+g,q.y+g,q.w-2*g,q.d-2*g,g*.4,W,q.thin)+L('M'+q.x*.55+' '+q.d*.08+'Q'+q.x*.25+' '+-q.d*.25+' 0 0T'+-q.x*.55+' '+-q.d*.08,'stroke="#2f74b5" vector-effect="non-scaling-stroke" stroke-width="2"')}],
 puzzle:['Puzzle',function(q){var o=q.R(q.m*.04,W),g=q.m*.06,w=(q.w-2*g)/3,h=(q.d-2*g)/2,i,j;for(j=0;j<2;j++)for(i=0;i<3;i++)o+=R(q.x+g+i*w,q.y+g+j*h,w,h,0,PAL[(i+j*4)%6],q.thin);[[-1,-1],[0,1],[1,-1]].forEach(function(p){o+=C(p[0]*w,p[1]*h/2,0,W)});for(i=0;i<3;i++)o+=C(q.x+g+(i+.5)*w,0,h*.16,PAL[i],q.thin);return o}],
 laptop:['Laptop',function(q){return q.R(q.m*.05)+R(q.x*.86,q.y*.86,q.w*.86,q.d*.5,q.m*.03,'#3d4550')+R(-q.w*.14,q.d*.18,q.w*.28,q.d*.22,q.m*.03,W,q.thin)}],
 tissue:['Tissue box',function(q){return q.R(q.m*.08)+E(0,0,q.w*.3,q.d*.2,q.k,q.thin)+'<path d="M'+-q.w*.14+' 0Q'+-q.w*.1+' '+-q.d*.4+' 0 '+-q.d*.18+'Q'+q.w*.12+' '+-q.d*.42+' '+q.w*.14+' 0Z" fill="'+W+'" '+q.thin+'/>'}]
};
window.DSHAPES=D;Object.keys(D).forEach(function(k){SHAPES[k]=D[k][0]});
var base=window.drawShape;
window.drawShape=function(e){var f=Object.prototype.hasOwnProperty.call(D,e.s)&&D[e.s];if(!f)return base(e);var c=e.c||'#e2b981',w=e.w,d=e.d,st='stroke="'+shade(c,-.6)+'" vector-effect="non-scaling-stroke" stroke-width="1.5"',q={e:e,w:w,d:d,x:-w/2,y:-d/2,m:Math.min(w,d),c:c,k:shade(c,-.2),st:st,thin:'stroke="'+shade(c,-.5)+'" vector-effect="non-scaling-stroke" stroke-width=".9"',R:function(r,f){return R(-w/2,-d/2,w,d,r,f||c,st)},n:function(k){return e.cols||k}};return f[1](q)};
})();
function isDetCat(b){return DCATS.indexOf(b.cat)>=0}
/* the closest bank item for a typed name, so "sand timer" starts out as a sand timer */
function detGuess(n){var t=String(n||'').toLowerCase(),best=null;STARTER.filter(isDetCat).forEach(function(b){var ws=b.n.toLowerCase().split(/[^a-z]+/).filter(function(w){return w.length>2&&!/^(with|and|for|small|visual|board|card)$/.test(w)}),k=ws.filter(function(w){return t.indexOf(w)>=0}).length;var sc=k/ws.length+k*.1;if(k&&(!best||sc>best.k))best={k:sc,b:b}});return best&&best.b}
/* shown when nothing is open, or when its own space is open */
function shows(e,open){return !e.dt||e.dt===open}
function detailsOf(room,a){return room.els.filter(function(e){return e.dt===a.id})}
/* small things that must come along when these move: everything in a space, and whatever sits on a table or in a bin */
function riders(room,s){return room.els.filter(function(d){if(!d.dt||s.indexOf(d)>=0)return false;var m=mid(d),sz=d.k==='item'?d.w*d.d:0,L=(d.gs||[]).concat(d.g||[]);
 return s.some(function(e){if(e.k==='area')return e.id===d.dt;if(e.k!=='item'||FLOOR[e.s])return false;return (e.gs||[]).concat(e.g||[]).some(function(g){return L.indexOf(g)>=0})||(e.w*e.d>sz&&inPoly(corners(e),m[0],m[1]))})})}
/* a table carried into another space takes its small things to that space's close-up */
function resettle(room,list){list.forEach(function(d){if(!d.dt)return;var m=mid(d),own=room.els.filter(function(a){return a.id===d.dt})[0];if(!own||inPoly(own.pts,m[0],m[1]))return;var to=room.els.filter(function(a){return a.k==='area'&&inPoly(a.pts,m[0],m[1])})[0];if(to)d.dt=to.id})}
