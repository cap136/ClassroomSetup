/* Quick setup: turns the form into a room. */
var ARR={none:'Empty for now',rows:'Desks in rows',pairs:'Desks in pairs',pods:'Groups of 4 desks',tables:'Tables of 6',u:'U shape'};
var STATIONS=[['small','Small group table'],['carpet','Carpet for whole group'],['calm','Calm corner'],['tasks','Work task shelves'],['teach','Teacher desk and files'],['lib','Library corner'],['sens','Sensory table'],['coats','Coat cubbies']];
function defSetup(){return {name:'',w:360,l:360,shape:'rect',cut:'br',cw:96,cl:96,ceil:0,walls:[{door:1,win:0,out:1,board:1,sink:0,data:1},{door:0,win:0,out:1,board:0,sink:0,data:0},{door:0,win:0,out:1,board:0,sink:0,data:0},{door:0,win:3,out:1,board:0,sink:0,data:0}],doorw:36,winw:48,arr:'none',n:12,st:{}}}
function polyFor(s){var w=s.w,l=s.l,a=Math.min(s.cw,w-24),b=Math.min(s.cl,l-24);if(s.shape!=='ell')return [[0,0],[w,0],[w,l],[0,l]];
 return {tr:[[0,0],[w-a,0],[w-a,b],[w,b],[w,l],[0,l]],br:[[0,0],[w,0],[w,l-b],[w-a,l-b],[w-a,l],[0,l]],bl:[[0,0],[w,0],[w,l],[a,l],[a,l-b],[0,l-b]],tl:[[a,0],[w,0],[w,l],[0,l],[0,b],[a,b]]}[s.cut]}
function wallFor(poly,side){var want=[0,90,180,-90][side],best=-1,bl=0;poly.forEach(function(_,i){var s=seg(poly,i),d=Math.abs(((s.ang-want+540)%360)-180);if(d<20&&s.L>bl){bl=s.L;best=i}});return best}
function putBank(room,id,x,y,r,extra){var b=bankItem(id),e=fromBank(b);e.x=x;e.y=y;e.r=r||0;delete e.wi;delete e.wf;Object.assign(e,extra||{});room.els.push(e);return e}
function buildRoom(s){
 var room={id:s.id||uid('r'),name:s.name.trim()||'My classroom',floor:'#fdfbf4',ceil:s.ceil||0,note:'',poly:polyFor(s),els:[]};
 s.walls.forEach(function(q,side){var wi=wallFor(room.poly,side);if(wi<0)return;var g=seg(room.poly,wi),L=g.L,list=[],i,half=Math.ceil(q.door/2);
  function add(t,w){list.push({t:t,w:w})}
  for(i=0;i<half;i++)add('door',s.doorw);
  var midl=[];for(i=0;i<q.board;i++)midl.push(['wb8',Math.min(96,L*.45)]);for(i=0;i<q.win;i++)midl.push(['win',s.winw]);for(i=0;i<q.sink;i++)midl.push(['sink',48]);midl.forEach(function(m){add(m[0],m[1])});
  for(i=half;i<q.door;i++)add('door',s.doorw);
  var tot=list.reduce(function(a,b){return a+b.w},0),avail=L-8;if(tot>avail*.94){var k=avail*.94/tot;list.forEach(function(o){o.w=Math.floor(o.w*k)});tot=list.reduce(function(a,b){return a+b.w},0)}
  var gap=(L-tot)/(list.length+1),p=gap;
  if(list.length&&list[0].t==='door'){p=Math.min(12,gap);if(list.length>1)gap=(L-tot-p)/list.length}
  list.forEach(function(o){var e=fromBank(bankItem(o.t));e.w=o.w;e.wi=wi;e.wf=p+o.w/2;onWall(room,e);room.els.push(e);p+=o.w+gap});
  ['out','data'].forEach(function(k){for(i=0;i<q[k];i++){var e=fromBank(bankItem(k==='out'?'outlet':'data')),f=L*(i+1)/(q[k]+1)+(k==='data'?14:0);
   var hit=list.length&&room.els.filter(function(d){return d.wi===wi&&d.k==='door'&&Math.abs(d.wf-f)<d.w/2+8})[0];if(hit)f=hit.wf+hit.w/2+12+(k==='data'?10:0);e.wi=wi;e.wf=f;onWall(room,e);room.els.push(e)}})});
 furnish(room,s);return room}
function clash(room,b,gap){var n=3-gap;return hostSegs(room).some(function(g){for(var t=0;t<=g.L;t+=6){var x=g.a[0]+g.ux*t,y=g.a[1]+g.uy*t;if(x>b.x+n&&x<b.x+b.w-n&&y>b.y+n&&y<b.y+b.h-n)return true}return false})||room.els.some(function(e){if(e.k==='area'||e.k==='line'||e.k==='text')return false;var q;if(e.k==='door'){var sy=e.out?-e.w-13:e.w+8,c=loc2w(e,-e.w/2,0),d=loc2w(e,e.w/2,sy),x=loc2w(e,-e.w/2,sy),y=loc2w(e,e.w/2,0);q=bnd([c,d,x,y])}else{if(FEAT[e.k])return false;q=box(e)}return b.x<q.x1+gap&&b.x+b.w>q.x-gap&&b.y<q.y1+gap&&b.y+b.h>q.y-gap})}
function fits(room,b){var p=room.poly,xs=[b.x+1,b.x+b.w/2,b.x+b.w-1],ys=[b.y+1,b.y+b.h/2,b.y+b.h-1];return xs.every(function(x){return ys.every(function(y){return inPoly(p,x,y)})})}
function spot(room,w,h,pref,gap){/* first free spot, scanning out from a corner or side */
 var b=bnd(room.poly),best=null,x,y;for(y=b.y+3;y+h<=b.y1-2;y+=6)for(x=b.x+3;x+w<=b.x1-2;x+=6){var q={x:x,y:y,w:w,h:h};var sc=Math.hypot((x+w/2-b.x)/b.w-pref[0],(y+h/2-b.y)/b.h-pref[1]);if(best&&sc>=best.sc)continue;if(!fits(room,q)||clash(room,q,gap))continue;best={x:x,y:y,sc:sc}}return best}
function furnish(room,s){
 var b=bnd(room.poly),miss=[],spaces=[];
 function zone(n,c,x,y,w,h){spaces.push({id:uid('a'),k:'area',n:n,c:c,note:'',mats:[],pts:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]})}
 function st(name,c,w,h,pref,fill){var p=spot(room,w,h,pref,3);if(!p){miss.push(name);return}fill(p.x,p.y);zone(name,c,p.x,p.y,w,h)}
 var T=s.st;
 if(T.carpet)st('Whole group','#4f9fd6',144,112,[.5,.05],function(x,y){putBank(room,'rug30',x+72,y+56)});
 if(T.teach)st('Teacher area','#8a6fc0',84,72,[1,1],function(x,y){putBank(room,'hir60',x+34,y+18);putBank(room,'offch',x+34,y+50,180);putBank(room,'hon4',x+75,y+16)});
 if(T.small)st('Small group','#ef7b5c',96,96,[0,1],function(x,y){var g=uid('g');putBank(room,'flakid',x+48,y+42,180,{g:g});putBank(room,'offch',x+48,y+14,180);[[12,60],[32,80],[64,80],[84,60]].forEach(function(p){putBank(room,'stool',x+p[0],y+p[1],0)})});
 if(T.calm)st('Calm corner','#4fb39a',84,72,[1,0],function(x,y){putBank(room,'rug46',x+42,y+40);putBank(room,'bean',x+22,y+24);putBank(room,'cush',x+62,y+22)});
 if(T.tasks)st('Work tasks','#e0a92e',84,60,[0,.55],function(x,y){putBank(room,'jc25',x+42,y+8);putBank(room,'t2448',x+42,y+44)});
 if(T.lib)st('Library','#5a9e4b',72,66,[1,.5],function(x,y){putBank(room,'browse',x+36,y+8);putBank(room,'rugr',x+36,y+42,0,{w:48,d:46})});
 if(T.sens)st('Sensory','#3fa7c4',72,54,[.5,1],function(x,y){putBank(room,'jcsens',x+36,y+24)});
 if(T.coats)st('Coats and bags','#9a7b57',52,36,[0,0],function(x,y){putBank(room,'jclock',x+26,y+8)});
 var n=s.n,placed=0,unit={rows:[24,42,1],pairs:[49,42,2],pods:[50,78,4],tables:[74,74,6],u:[24,42,1]}[s.arr];
 function desk(x,y,r){var g=uid('g'),a=r*Math.PI/180,c=Math.cos(a),q=Math.sin(a);putBank(room,'vir785',x,y,r,{g:g});putBank(room,'vir9018',x-q*18,y+c*18,r,{g:g})}
 function unitAt(x,y){var i,g;if(s.arr==='rows'||s.arr==='u'){desk(x+12,y+9,0);placed++}else if(s.arr==='pairs'){for(i=0;i<2&&placed<n;i++){desk(x+12+i*25,y+9,0);placed++}}else if(s.arr==='pods'){[[13,30,180],[37,30,180],[13,48,0],[37,48,0]].forEach(function(p){if(placed<n){desk(x+p[0],y+p[1],p[2]);placed++}})}else{g=uid('g');putBank(room,'t3072',x+37,y+37,0,{g:g});for(i=0;i<6&&placed<n;i++){putBank(room,'vir9018',x+13+(i%3)*24,y+(i<3?14:60),i<3?180:0,{g:g});placed++}}}
 if(unit&&s.arr==='u'){var side=Math.ceil(n/3),bot=n-2*side,W=Math.max(bot*25,24)+100,H=side*25+40,p=spot(room,W,H,[.5,.55],10);if(p){for(var i=0;i<side;i++){desk(p.x+36,p.y+13+i*25,90);desk(p.x+W-36,p.y+13+i*25,-90);placed+=2}for(i=0;i<bot;i++){desk(p.x+W/2+(i-(bot-1)/2)*25,p.y+H-30,0);placed++}}else miss.push('U shape')}
 else if(unit){var gx=s.arr==='rows'?26:36,gy=s.arr==='rows'||s.arr==='pairs'?14:32,x,y,best=null;
  [84,60,40,24].forEach(function(top){[24,36,18].forEach(function(lft){if(best&&best.c>=n)return;var c=[];for(y=b.y+top;y+unit[1]<=b.y1-10;y+=unit[1]+gy)for(x=b.x+lft;x+unit[0]<=b.x1-18;x+=unit[0]+gx){var q={x:x,y:y,w:unit[0],h:unit[1]};if(fits(room,q)&&!clash(room,q,8))c.push([x,y])}var k=c.length*unit[2];if(!best||k>best.c)best={c:k,l:c}})});
  best.l.forEach(function(q){if(placed<n)unitAt(q[0],q[1])});if(placed<n)miss.push((n-placed)+' of '+n+' student seats')}
 room.els=spaces.concat(room.els);room._miss=miss}
/* ---------- checks ---------- */
function solid(e){return e.k==='item'&&!e.dt&&!FLOOR[e.s]&&!(e.s==='board'||e.s==='screen')&&!/^(strip|switch|printer)$/.test(e.s)&&e.d>=3}
function sat(a,b,tol){var A=corners(a),B=corners(b);function ax(P,Q){for(var i=0;i<4;i++){var p=P[i],q=P[(i+1)%4],nx=-(q[1]-p[1]),ny=q[0]-p[0],L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;var a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;P.forEach(function(v){var d=v[0]*nx+v[1]*ny;a0=Math.min(a0,d);a1=Math.max(a1,d)});Q.forEach(function(v){var d=v[0]*nx+v[1]*ny;b0=Math.min(b0,d);b1=Math.max(b1,d)});if(a1<=b0+tol||b1<=a0+tol)return true}return false}return !(ax(A,B)||ax(B,A))}
var SEAT={chair:1,stool:1,office:1,bean:1,cushion:1},TOP={table:1,round:1,kidney:1,horseshoe:1,trap:1,half:1,desk:1,tdesk:1,compdesk:1,carrel:1,hex:1,ell:1,poly:1,tub:1,recep:1,bencht:1,stoolt:1,cubicle:1,register:1};
function paths(room,wide){
 var C=3,b=bnd(room.poly),nx=Math.ceil(b.w/C),ny=Math.ceil(b.h/C),blk=new Uint8Array(nx*ny),i,j,k,s=room.els.filter(solid),wl=hostSegs(room);
 for(j=0;j<ny;j++)for(i=0;i<nx;i++)if(!inPoly(room.poly,b.x+(i+.5)*C,b.y+(j+.5)*C))blk[j*nx+i]=1;
 s.forEach(function(e){var q=box(e);for(j=Math.max(0,Math.floor((q.y-b.y)/C));j<Math.min(ny,(q.y1-b.y)/C);j++)for(i=Math.max(0,Math.floor((q.x-b.x)/C));i<Math.min(nx,(q.x1-b.x)/C);i++){var l=w2loc(e,b.x+(i+.5)*C,b.y+(j+.5)*C);if(Math.abs(l[0])<=e.w/2&&Math.abs(l[1])<=e.d/2)blk[j*nx+i]=1}});
 wl.forEach(function(g){for(var t=0;t<=g.L;t+=1.5){if(inDoor(room,g,t,2))continue;i=Math.floor((g.a[0]+g.ux*t-b.x)/C);j=Math.floor((g.a[1]+g.uy*t-b.y)/C);if(i>=0&&j>=0&&i<nx&&j<ny)blk[j*nx+i]=1}});
 var R=(wide/2-1.5)/C,m=Math.ceil(R),off=[];for(j=-m;j<=m;j++)for(i=-m;i<=m;i++)if(i*i+j*j<=R*R)off.push([i,j]);
 var no=new Uint8Array(nx*ny);function dil(src,dst){for(j=0;j<ny;j++)for(i=0;i<nx;i++)if(src[j*nx+i])for(k=0;k<off.length;k++){var x=i+off[k][0],y=j+off[k][1];if(x>=0&&y>=0&&x<nx&&y<ny)dst[y*nx+x]=1}}
 dil(blk,no);for(j=0;j<ny;j++)for(i=0;i<nx;i++)if(i<R-.5||j<R-.5||i>nx-R-.5||j>ny-R-.5)no[j*nx+i]=1;
 var seen=new Uint8Array(nx*ny),st=[],dd=room.els.filter(function(e){return e.k==='door'}),od=dd.filter(function(e){return !e.on});(od.length?od:dd).forEach(function(d){var p=loc2w(d,0,20),bi=-1,bd=40*40;for(j=0;j<ny;j++)for(i=0;i<nx;i++)if(!no[j*nx+i]){var q=Math.pow(b.x+(i+.5)*C-p[0],2)+Math.pow(b.y+(j+.5)*C-p[1],2);if(q<bd){bd=q;bi=j*nx+i}}if(bi>=0&&!seen[bi]){seen[bi]=1;st.push(bi)}});
 while(st.length){k=st.pop();i=k%nx;j=(k-i)/nx;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(v){var x=i+v[0],y=j+v[1],q=y*nx+x;if(x>=0&&y>=0&&x<nx&&y<ny&&!seen[q]&&!no[q]){seen[q]=1;st.push(q)}})}
 var way=new Uint8Array(nx*ny);dil(seen,way);
 return {way:way,seen:seen,nx:nx,ny:ny,C:C,b:b,near:function(e,dist){var q=box(e);for(var j=Math.max(0,Math.floor((q.y-dist-b.y)/C));j<Math.min(ny,(q.y1+dist-b.y)/C);j++)for(var i=Math.max(0,Math.floor((q.x-dist-b.x)/C));i<Math.min(nx,(q.x1+dist-b.x)/C);i++)if(seen[j*nx+i])return true;return false}}}
function pathSVG(p){var d='',i,j,s;for(j=0;j<p.ny;j++){s=-1;for(i=0;i<=p.nx;i++){var v=i<p.nx&&p.way[j*p.nx+i];if(v&&s<0)s=i;if(!v&&s>=0){d+='M'+(p.b.x+s*p.C)+' '+(p.b.y+j*p.C)+'h'+((i-s)*p.C)+'v'+(p.C+.2)+'h'+(-(i-s)*p.C)+'z';s=-1}}}return '<path d="'+d+'" fill="#54b98a" fill-opacity=".3" pointer-events="none"/>'}
function checkRoom(room){
 /* things in one small group may overlap (chair under desk); sharing a whole grouped space does not excuse it */
 var zoned={};room.els.forEach(function(e){if(e.k==='area')(e.gs||[]).concat(e.g||[]).forEach(function(g){zoned[g]=1})});function together(a,b){var B=(b.gs||[]).concat(b.g||[]);return (a.gs||[]).concat(a.g||[]).some(function(g){return !zoned[g]&&B.indexOf(g)>=0})}

 var out=[],HS=hostSegs(room),S=room.els.filter(solid),doors=room.els.filter(function(e){return e.k==='door'});function nm(e){return nameOf(e)||'Item'}
 function add(lvl,t,ids){var o=out.filter(function(x){return x.t===t})[0];if(o){o.c++;o.ids=o.ids.concat(ids)}else out.push({l:lvl,t:t,ids:ids,c:1})}
 S.forEach(function(a,i){for(var j=i+1;j<S.length;j++){var b=S[j];if(together(a,b)||(SEAT[a.s]&&TOP[b.s])||(SEAT[b.s]&&TOP[a.s]))continue;if(sat(a,b,1.5))add(1,nm(a)+' and '+nm(b)+' overlap',[a.id,b.id])}
  if(corners(a).some(function(c){return !inPoly(room.poly,c[0],c[1])&&nearWall(room.poly,c[0],c[1]).dist>1}))add(1,nm(a)+' goes past the wall',[a.id]);
  if(HS.some(function(g){if(a.on===g.id)return false;for(var t=0;t<=g.L;t+=3){var l=w2loc(a,g.a[0]+g.ux*t,g.a[1]+g.uy*t);if(Math.abs(l[0])<a.w/2-.5&&Math.abs(l[1])<a.d/2-.5)return true}return false}))add(1,nm(a)+' goes through a wall',[a.id])});
 doors.forEach(function(d){var dp=d.nodoor||(d.sty&&d.sty!=='dutch')?Math.min(36,d.w):d.w,c=loc2w(d,0,d.on&&d.out?-5-dp/2:dp/2),z={k:'item',x:c[0],y:c[1],w:d.w,d:dp,r:d.r};S.forEach(function(e){if(sat(z,e,2))add(1,nm(e)+' is in the way of a door',[e.id,d.id])});
  room.els.forEach(function(l){if(l.k==='line'&&(l.sub==='cord'||l.sub==='net'))for(var i=1;i<l.pts.length;i++)for(var t=0;t<=1;t+=.05){var p=w2loc(z,l.pts[i-1][0]+(l.pts[i][0]-l.pts[i-1][0])*t,l.pts[i-1][1]+(l.pts[i][1]-l.pts[i-1][1])*t);if(Math.abs(p[0])<z.w/2-1&&Math.abs(p[1])<z.d/2-1){add(1,'A cord crosses a doorway',[l.id]);return}}})});
 room.els.forEach(function(o){if(o.k!=='outlet')return;var p=loc2w(o,0,2);S.forEach(function(e){if(e.h&&e.h<20)return;var l=w2loc(e,p[0],p[1]);if(Math.abs(l[0])<e.w/2&&Math.abs(l[1])<e.d/2+1)add(3,'An outlet is behind '+nm(e),[o.id,e.id])})});
 if(doors.length&&S.length){var P=paths(room,36);S.filter(function(e){return !SEAT[e.s]}).forEach(function(e){if(!P.near(e,18+14))add(2,'No 3 ft wide path from the door to '+nm(e),[e.id])})}
 return out.sort(function(a,b){return a.l-b.l})}
