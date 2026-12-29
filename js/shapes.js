/* Top-view drawings for every shape. Local coordinates: centre is 0,0; w is x, d is y; front faces down (+y). */
(function(){
function r(x,y,w,h,rx,f,extra){return '<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+(rx||0)+'" fill="'+f+'" '+(extra||'')+'/>'}
function ln(x1,y1,x2,y2,e){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" fill="none" '+(e||'')+'/>'}
function shade(hex,k){var n=parseInt(String(hex).replace('#',''),16);if(isNaN(n))return hex;var a=[n>>16&255,n>>8&255,n&255].map(function(v){return Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)))});return '#'+a.map(function(v){return ('0'+v.toString(16)).slice(-2)}).join('')}
window.shade=shade;
var LIST={table:'Rectangle',round:'Circle or oval',kidney:'Kidney',horseshoe:'Horseshoe',trap:'Trapezoid',half:'Half round',tri:'Triangle',ell:'L shape',hex:'Hexagon',desk:'Desk',tdesk:'Teacher desk',combo:'Desk with chair',carrel:'Study carrel',chair:'Chair',office:'Rolling chair',stool:'Stool',bean:'Bean bag',cushion:'Cushion',sofa:'Couch',shelf:'Shelf',cubby:'Cubbies',cabinet:'Cabinet',cart:'Cart',rug:'Rug',roundrug:'Round rug',ruggrid:'Rug with squares',mat:'Mat',cot:'Cot',board:'Wall board',screen:'Screen',standboard:'Board on stand',compdesk:'Computer desk',tub:'Sensory table',easel:'Easel',tent:'Tent',plant:'Plant',divider:'Divider',clear:'Open floor space',clearround:'Open circle',sink:'Sink'};
window.SHAPES=LIST;
window.drawShape=function(e){
 var w=e.w,d=e.d,x=-w/2,y=-d/2,c=e.c||'#e2b981',k=shade(c,-.18),l=shade(c,.35),m=Math.min(w,d),i,o='',st='stroke="'+shade(c,-.55)+'" vector-effect="non-scaling-stroke" stroke-width="1.6"',thin='stroke="'+shade(c,-.4)+'" vector-effect="non-scaling-stroke" stroke-width="1"',n;
 function R(rx,f){return r(x,y,w,d,rx,f||c,st)}
 function P(p,f,s){return '<path d="'+p+'" fill="'+(f||c)+'" '+(s||st)+' stroke-linejoin="round"/>'}
 function E(rx,ry,cx,cy,f,s){return '<ellipse cx="'+(cx||0)+'" cy="'+(cy||0)+'" rx="'+rx+'" ry="'+ry+'" fill="'+(f||c)+'" '+(s||st)+'/>'}
 switch(e.s){
 case 'poly':return P('M'+(e.pts||[]).map(function(p){return (p[0]*w).toFixed(2)+' '+(p[1]*d).toFixed(2)}).join('L')+'Z');
 case 'round':return E(w/2,d/2)+E(w/2*.9,d/2*.9,0,0,'none',thin);
 case 'kidney':return P('M'+x+' '+(y+d*.36)+'C'+x+' '+(y-d*.12)+' '+(-x)+' '+(y-d*.12)+' '+(-x)+' '+(y+d*.36)+'C'+(-x)+' '+(-y-d*.05)+' '+(w*.34)+' '+(-y)+' '+(w*.26)+' '+(-y)+'C'+(w*.13)+' '+(-y)+' '+(w*.17)+' '+(d*.1)+' 0 '+(d*.1)+'C'+(-w*.17)+' '+(d*.1)+' '+(-w*.13)+' '+(-y)+' '+(-w*.26)+' '+(-y)+'C'+(-w*.34)+' '+(-y)+' '+x+' '+(-y-d*.05)+' '+x+' '+(y+d*.36)+'Z');
 case 'horseshoe':return P('M'+x+' '+(-y)+'V'+(y+d*.55)+'C'+x+' '+(y-d*.18)+' '+(-x)+' '+(y-d*.18)+' '+(-x)+' '+(y+d*.55)+'V'+(-y)+'H'+(w*.19)+'V'+(d*.14)+'C'+(w*.19)+' '+(-d*.12)+' '+(-w*.19)+' '+(-d*.12)+' '+(-w*.19)+' '+(d*.14)+'V'+(-y)+'Z');
 case 'trap':return P('M'+(-w*.25)+' '+y+'H'+(w*.25)+'L'+(w/2)+' '+(-y)+'H'+x+'Z');
 case 'half':return P('M'+x+' '+y+'H'+(-x)+'A'+(w/2)+' '+d+' 0 0 1 '+x+' '+y+'Z');
 case 'tri':return P('M0 '+y+'L'+(-x)+' '+(-y)+'H'+x+'Z');
 case 'hex':return P('M'+(-w*.25)+' '+y+'H'+(w*.25)+'L'+(-x)+' 0L'+(w*.25)+' '+(-y)+'H'+(-w*.25)+'L'+x+' 0Z');
 case 'ell':return P('M'+x+' '+y+'H'+(-x)+'V'+(y+d*.42)+'H'+(x+w*.42)+'V'+(-y)+'H'+x+'Z');
 case 'desk':return R(1.5)+r(x+w*.08,y+d*.12,w*.84,d*.1,.5,k);
 case 'tdesk':return R(1.5)+r(x+w*.05,y+d*.62,w*.24,d*.38,1,k,thin)+(w>54?r(x+w*.71,y+d*.62,w*.24,d*.38,1,k,thin):'');
 case 'carrel':return R(1)+P('M'+x+' '+(-y)+'V'+y+'H'+(-x)+'V'+(-y),'none','stroke="'+shade(c,-.55)+'" stroke-width="'+(m*.08)+'"');
 case 'combo':return r(x+w*.12,d*.02,w*.76,d*.42,3,'#7fb4d9',st)+r(x+w*.16,d*.42,w*.68,d*.08,1,'#5b93ba',st)+r(x,y,w,d*.49,1.5,c,st);
 case 'chair':return r(x+w*.06,y,w*.88,d*.82,m*.14,c,st)+r(x,-y-d*.2,w,d*.2,m*.08,k,st);
 case 'office':return E(w/2,d/2,0,0,'none',thin+' stroke-dasharray="3 3"')+r(-w*.36,-d*.38,w*.72,d*.66,m*.16,c,st)+r(-w*.38,d*.26,w*.76,d*.16,m*.07,k,st);
 case 'stool':return E(w/2,d/2)+E(w*.32,d*.32,0,0,l,thin);
 case 'bean':return P('M'+x+' '+(d*.12)+'C'+x+' '+(-y*1.05)+' '+(-x)+' '+(-y*1.05)+' '+(-x)+' '+(d*.12)+'C'+(-x)+' '+(y*.6)+' '+(w*.25)+' '+y+' 0 '+y+'C'+(-w*.25)+' '+y+' '+x+' '+(y*.6)+' '+x+' '+(d*.12)+'Z')+E(w*.24,d*.2,0,-d*.04,l,thin);
 case 'cushion':return R(m*.2)+E(m*.05,m*.05,0,0,k,thin);
 case 'sofa':return R(m*.18,k)+r(x+w*.1,y,w*.39,d*.72,m*.08,c,st)+r(w*.01,y,w*.39,d*.72,m*.08,c,st);
 case 'shelf':case 'cubby':o=R(.8);n=e.cols||Math.max(2,Math.round(w/14));for(i=1;i<n;i++)o+=ln(x+w*i/n,y,x+w*i/n,-y,thin);if(e.s==='cubby'&&d>24)o+=ln(x,0,-x,0,thin);o+=r(x,-y-d*.12,w,d*.12,0,k);return o;
 case 'cabinet':return R(1)+r(x,-y-d*.14,w,d*.14,0,k)+ln(0,-y-d*.14,0,-y,thin)+ln(x,y,-x,-y-d*.14,thin);
 case 'cart':return R(m*.12)+r(x+w*.12,y+d*.14,w*.76,d*.72,m*.08,l,thin);
 case 'rug':return R(2)+r(x+m*.06,y+m*.06,w-m*.12,d-m*.12,1,'none',thin+' stroke-dasharray="5 4"');
 case 'roundrug':return E(w/2,d/2)+E(w/2*.86,d/2*.86,0,0,'none',thin+' stroke-dasharray="5 4"');
 case 'ruggrid':var q=['#8cc4e8','#f7d56a','#ef9a8a','#a4cf86','#b9a3dd'],cx=e.cols||6,cy=e.rows||5,j;o=R(2);var bw=(w-m*.08)/cx,bh=(d-m*.08)/cy;for(j=0;j<cy;j++)for(i=0;i<cx;i++)o+=r(x+m*.04+i*bw+1,y+m*.04+j*bh+1,bw-2,bh-2,2,q[j%5]);return o;
 case 'mat':o=R(2);for(i=1;i<4;i++)o+=ln(x+w*i/4,y,x+w*i/4,-y,thin);return o;
 case 'cot':return R(2,'#f3f3ee')+r(x+w*.05,y+d*.08,w*.9,d*.84,1,c,thin);
 case 'board':return R(.4)+r(x+w*.02,-y-d*.35,w*.96,d*.35,0,k);
 case 'screen':return R(.6)+r(x+w*.03,-y-d*.3,w*.94,d*.3,0,'#7fc7e8');
 case 'screenstand':case 'standboard':return r(-w*.32,y,w*.08,d,1,'#9aa3ae',thin)+r(w*.24,y,w*.08,d,1,'#9aa3ae',thin)+r(x,-Math.min(2.5,d*.12),w,Math.min(5,d*.24),.6,c,st);
 case 'compdesk':return R(1.5)+r(-w*.2,y+d*.08,w*.4,d*.14,.5,'#3d4550')+r(-w*.16,d*.02,w*.32,d*.2,.5,'#f3f3ee',thin);
 case 'printer':return R(1)+r(x+w*.12,y+d*.15,w*.76,d*.6,1,'#f3f3ee',thin);
 case 'strip':o=R(.6);for(i=0;i<5;i++)o+=r(x+w*(.1+i*.17),-d*.2,w*.08,d*.4,.2,'#3d4550');return o;
 case 'tub':n=e.cols||1;o=R(2);for(i=0;i<n;i++)o+=r(x+w*(i+.08)/n,y+d*.12,w*.84/n,d*.76,3,'#bfe3f5',thin);return o;
 case 'easel':return P('M'+x+' '+(y+d*.3)+'H'+(-x)+'V'+(y+d*.42)+'H'+x+'Z')+P('M'+x+' '+(-y-d*.42)+'H'+(-x)+'V'+(-y-d*.3)+'H'+x+'Z')+ln(-w*.4,y+d*.42,-w*.4,-y-d*.42,thin)+ln(w*.4,y+d*.42,w*.4,-y-d*.42,thin);
 case 'kitchen':return R(1)+r(x+w*.08,y+d*.2,w*.34,d*.55,2,'#bfe3f5',thin)+E(d*.14,d*.14,w*.17,-d*.03,'#3d4550',thin)+E(d*.14,d*.14,w*.36,-d*.03,'#3d4550',thin);
 case 'tent':return P('M0 '+y+'L'+(-x)+' '+(-d*.1)+'L'+(w*.31)+' '+(-y)+'H'+(-w*.31)+'L'+x+' '+(-d*.1)+'Z')+[[0,y],[-x,-d*.1],[w*.31,-y],[-w*.31,-y],[x,-d*.1]].map(function(p){return ln(0,0,p[0],p[1],thin)}).join('');
 case 'plant':o='';for(i=0;i<7;i++)o+='<ellipse cx="0" cy="'+(-d*.29)+'" rx="'+(w*.11)+'" ry="'+(d*.21)+'" fill="'+c+'" '+thin+' transform="rotate('+(i*360/7)+')"/>';return o+E(w*.13,d*.13,0,0,'#b5793f',thin);
 case 'divider':return R(.5)+ln(-w/6,y-1.5,-w/6,-y+1.5,st)+ln(w/6,y-1.5,w/6,-y+1.5,st);
 case 'clear':return r(x,y,w,d,2,c,'fill-opacity=".22" stroke="'+shade(c,-.4)+'" vector-effect="non-scaling-stroke" stroke-width="1.6" stroke-dasharray="7 5"');
 case 'clearround':return E(w/2,d/2,0,0,c,'fill-opacity=".22" stroke="'+shade(c,-.4)+'" vector-effect="non-scaling-stroke" stroke-width="1.6" stroke-dasharray="7 5"');
 case 'wheelchair':return r(x,y,w,d,2,c,'fill-opacity=".18" stroke="'+shade(c,-.4)+'" vector-effect="non-scaling-stroke" stroke-width="1.4" stroke-dasharray="7 5"')+r(-w*.3,-d*.05,w*.6,d*.36,2,c,st)+r(-w*.42,-d*.08,w*.1,d*.46,2,'#3d4550')+r(w*.32,-d*.08,w*.1,d*.46,2,'#3d4550')+r(-w*.24,-d*.32,w*.18,d*.16,1,k,thin)+r(w*.06,-d*.32,w*.18,d*.16,1,k,thin);
 case 'sink':return R(1)+r(-w*.2,y+d*.22,w*.4,d*.56,4,'#bfe3f5',thin)+r(-1.2,y+d*.04,2.4,d*.32,1,'#8d94a0');
 case 'heater':o=R(1);n=Math.max(4,Math.round(w/5));for(i=1;i<n;i++)o+=ln(x+w*i/n,y+d*.2,x+w*i/n,-y-d*.2,thin);return o;
 case 'switch':return R(.8);
 }
 return R(1.5);
};
/* wall features: 0,0 is on the wall's inside face; +y points into the room; wall is 5 in thick behind it */
window.drawFeature=function(e,z,floor){
 var w=e.w,h=w/2,ink='#26352f',nss='vector-effect="non-scaling-stroke"',o='',s;
 if(e.k==='door'){
  o='<rect x="'+(-h)+'" y="-5.4" width="'+w+'" height="5.9" fill="'+floor+'"/><path d="M'+(-h)+' -5.4V.4M'+h+' -5.4V.4" stroke="'+ink+'" stroke-width="3" '+nss+'/>';
  if(e.nodoor)return o+'<path d="M'+(-h)+' -2.5H'+h+'" stroke="'+ink+'" stroke-width="1" stroke-dasharray="4 4" '+nss+'/>';
  var dir=e.out?-1:1,y0=e.out?-5:0,dc=e.c||'#e2b981',ds='stroke="'+shade(dc,-.5)+'" stroke-width="1.6" '+nss,fl=e.flip?-1:1;
  function pan(x,y,ww,hh,ex){return '<rect x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'" fill="'+dc+'" '+ds+' '+(ex||'')+'/>'}
  var track='<path d="M'+(-h)+' '+(e.out?-6.8:2)+'H'+h+'" stroke="'+shade(dc,-.5)+'" stroke-width="1.2" stroke-dasharray="5 4" '+nss+'/>';
  if(e.sty==='slide')return o+track+(e.dbl?pan(-w,e.out?-8.4:.6,h,3)+pan(h,e.out?-8.4:.6,h,3):pan(fl>0?h:-h-w,e.out?-8.4:.6,w,3));
  if(e.sty==='pocket')return o+pan(fl>0?h:-h-w,-3.6,w,2.2,'fill-opacity=".7"')+'<path d="M'+(-h)+' -2.5H'+h+'" stroke="'+ink+'" stroke-width="1" stroke-dasharray="4 4" '+nss+'/>';
  if(e.sty==='over')return o+'<rect x="'+(-h)+'" y="'+(e.out?-5-Math.min(w,84):0)+'" width="'+w+'" height="'+Math.min(w,84)+'" fill="'+dc+'" fill-opacity=".16" stroke="'+ink+'" stroke-width="1" stroke-dasharray="6 4" '+nss+'/>'+pan(-h,-3.6,w,2.2);
  if(e.sty==='bifold'){var q=w/4,yy=dir*q*.9,zz='';[-1,1].forEach(function(s){zz+='M'+s*h+' '+y0+'L'+s*(h-q*.45)+' '+(y0+yy)+'L'+s*(h-q*.9)+' '+y0});return o+'<path d="'+zz+'" fill="none" stroke="'+shade(dc,-.45)+'" stroke-width="3.4" stroke-linejoin="round" '+nss+'/>'}
  function leaf(x0,x1){var L=Math.abs(x1-x0),sw=((x1>x0)===(dir>0))?0:1;return '<path d="M'+x0+' '+y0+'L'+x1+' '+y0+'A'+L+' '+L+' 0 0 '+(1-sw)+' '+x0+' '+(y0+dir*L)+'Z" fill="'+(e.c||'#e2b981')+'" fill-opacity=".18"/><path d="M'+x1+' '+y0+'A'+L+' '+L+' 0 0 '+(1-sw)+' '+x0+' '+(y0+dir*L)+'" fill="none" stroke="'+ink+'" stroke-width="1" stroke-dasharray="4 4" '+nss+'/><path d="M'+x0+' '+y0+'V'+(y0+dir*L)+'" stroke="'+shade(e.c||'#e2b981',-.45)+'" stroke-width="4" '+nss+'/>'}
  o+=(e.dbl?leaf(-h,0)+leaf(h,0):e.flip?leaf(h,-h):leaf(-h,h));
  if(e.sty==='dutch'){var hx=fl>0?-h:h;o+='<path d="M'+(hx-4)+' '+(y0+dir*w*.5)+'h8M'+(hx-4)+' '+(y0+dir*w*.42)+'h8" stroke="'+ink+'" stroke-width="1.6" '+nss+'/>'}
  return o;
 }
 if(e.k==='window')return '<rect x="'+(-h)+'" y="-5.2" width="'+w+'" height="5.4" fill="'+(e.c||'#bfe3f5')+'" stroke="'+ink+'" stroke-width="1.6" '+nss+'/><path d="M'+(-h)+' -2.5H'+h+'M0 -5.2V.2" stroke="#5b93ba" stroke-width="1.2" '+nss+'/>';
 s=Math.max(5,15/z);
 var f=e.k==='flooroutlet',cy=f?0:s*.55;
 o='<circle cx="0" cy="'+cy+'" r="'+(s/2)+'" fill="'+(e.c||'#f7d56a')+'" stroke="'+ink+'" stroke-width="1.6" '+nss+'/>';
 if(e.k==='outlet'||f)o+='<path d="M'+(-s*.14)+' '+(cy-s*.2)+'v'+(s*.26)+'M'+(s*.14)+' '+(cy-s*.2)+'v'+(s*.26)+'M0 '+(cy+s*.2)+'v.01" stroke="'+ink+'" stroke-width="2" stroke-linecap="round" '+nss+'/>';
 else{var t={data:'net','switch':'S',phone:'T'}[e.k]||'';o+='<text x="0" y="'+(cy+s*.17)+'" font-size="'+(s*(t.length>1?.38:.55))+'" text-anchor="middle" font-weight="800" fill="'+ink+'">'+t+'</text>'}
 return o;
};
})();
