/* Storage, sync, geometry, and drawing a whole room. */
var CFG=window.CS_CONFIG||{};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function uid(p){return (p||'')+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function clone(o){return JSON.parse(JSON.stringify(o))}
function num(v,lo,hi,d){v=parseFloat(v);if(!isFinite(v))return d;return Math.max(lo,Math.min(hi,v))}
function r1(v){return Math.round(v*100)/100}
/* lengths: 75 -> 6' 3" */
function frac(i){i=Math.round(i*4)/4;var w=Math.floor(i),f=i-w;return (w||!f?w:'')+(f===.5?'½':f===.25?'¼':f===.75?'¾':'')}
function ft(i){i=Math.round(i*4)/4;var f=Math.floor(i/12),r=i-f*12;return f?(f+"'"+(r?' '+frac(r)+'"':'')):frac(r)+'"'}
function inch(i){return String(Math.round(i*8)/8)}
function parseLen(s,bareFeet){s=FIND.norm(String(s)).trim();var m;
 if(m=s.match(/^(\d+(?:\.\d+)?)\s*(?:'|ft\.?|feet|foot)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in\.?|inches)?)?$/i))return +m[1]*12+(+m[2]||0);
 if(m=s.match(/^(\d+(?:\.\d+)?)\s*(?:"|in\.?|inch|inches)$/i))return +m[1];
 if(m=s.match(/^(\d+(?:\.\d+)?)\s*cm$/i))return +m[1]/2.54;
 if(m=s.match(/^(\d+)\s+(\d+(?:\.\d+)?)$/)&&bareFeet)return +m[1]*12+ +m[2];
 if(m=s.match(/^(\d+(?:\.\d+)?)$/))return +m[1]*(bareFeet?12:1);return null}
/* ---------- storage ---------- */
/* LOCKED: the PIN version (private/). js/lock.js does its saving and opening. */
var LOCKED=!!window.CS_PRIVATE,KEY=LOCKED?'classroom-setup-private-v1':'classroom-setup-v1',DB;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
DB=Object.assign({rooms:[],custom:[],edits:{},prefs:{},gone:{}},LOCKED?{}:lsGet(KEY,{}));
if(!DB.prefs.code)DB.prefs.code=uid('cs-')+Math.random().toString(36).slice(2,10);
function flag(t){var s=$('#saved');if(s)s.textContent=t}
function store(){return LOCKED?LOCK.save():lsSet(KEY,DB)}
/* the PIN version keeps its own place on the sheet, so the two never mix */
function code(){return LOCKED?DB.prefs.code.slice(0,53)+'-locked':DB.prefs.code}
function paused(){return !api()||(LOCKED&&LOCK.mismatch)}
function persist(){if(LOCKED){flag('Saving');return LOCK.save()}if(store()){flag(api()?'Saving':'Saved in this browser');return true}flag('Not saved');toast('This browser is out of space. Remove some uploaded photos or old rooms.');return false}
function api(){return DB.prefs.api||CFG.api||''}
function call(fn,args){return fetch(api(),{method:'POST',body:JSON.stringify({fn:fn,args:args})}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw new Error(j.error);return j.result})}
var syncT={},prefT;
function saveRoom(room){room.updated=new Date().toISOString();var i=DB.rooms.findIndex(function(r){return r.id===room.id});if(i<0)DB.rooms.unshift(room);else DB.rooms[i]=room;persist();pushRoom(room)}
function pushRoom(room){if(paused())return;clearTimeout(syncT[room.id]);syncT[room.id]=setTimeout(function(){(LOCKED?LOCK.out(room,room.updated):Promise.resolve(room)).then(function(x){return call('saveRoom',[code(),x])}).then(function(){flag('Saved to your sheet')}).catch(function(e){flag('Saved here, sheet not reached')})},1500)}
function saveBank(){DB.bankUpdated=new Date().toISOString();persist();if(paused())return;clearTimeout(prefT);prefT=setTimeout(function(){var b={custom:DB.custom,edits:DB.edits,updated:DB.bankUpdated};(LOCKED?LOCK.out(b,b.updated):Promise.resolve(b)).then(function(x){return call('saveBank',[code(),x])}).then(function(){flag('Saved to your sheet')}).catch(function(){flag('Saved here, sheet not reached')})},1500)}
function delRoom(id){DB.rooms=DB.rooms.filter(function(r){return r.id!==id});DB.gone[id]=1;persist();if(api())call('deleteRoom',[code(),id]).catch(function(){})}
function pull(done){if(!api())return;flag('Checking your sheet');call('pull',[code()]).then(function(r){return LOCKED?LOCK.incoming(r):r}).then(function(r){
 (r.rooms||[]).map(cleanRoom).filter(Boolean).forEach(function(x){if(DB.gone[x.id])return;var i=DB.rooms.findIndex(function(y){return y.id===x.id});if(i<0)DB.rooms.push(x);else if((x.updated||'')>(DB.rooms[i].updated||''))DB.rooms[i]=x});
 DB.rooms.forEach(function(x){var y=(r.rooms||[]).filter(function(z){return z.id===x.id})[0];if(!y||(y.updated||'')<(x.updated||''))pushRoom(x)});
 if(r.bank&&(r.bank.updated||'')>(DB.bankUpdated||'')){DB.custom=(r.bank.custom||[]).map(cleanItem).filter(Boolean);DB.edits={};Object.keys(r.bank.edits||{}).forEach(function(k){var e=r.bank.edits[k],o={};if(!e)return;if(e.n)o.n=txt(e.n);['w','d','h'].forEach(function(q){if(e[q]!=null)o[q]=num(e[q],0,1200,24)});if(e.img)o.img=pic(e.img);if(e.hide)o.hide=1;DB.edits[id_(k)]=o});DB.bankUpdated=r.bank.updated}else if(DB.bankUpdated)saveBank();
 store();flag('Saved to your sheet');if(done)done()}).catch(function(e){if(LOCKED&&e.locked)return LOCK.wrongPin(e.locked,function(){pull(done)});flag('Saved here, sheet not reached')})}
/* anything that came from a link or a sheet is checked before it is drawn */
function hex(c,d){return /^#[0-9a-f]{6}$/i.test(c)?c:d}
function link(u){return /^https?:\/\//i.test(u||'')?String(u).slice(0,900):''}
function pic(u){u=String(u||'');return /^https:\/\/[^\s"'<>]+$/i.test(u)||/^data:image\/(jpeg|png|webp);base64,[a-z0-9+\/=]+$/i.test(u)?u:''}
function txt(s,n){return s==null?'':String(s).slice(0,n||200)}
function id_(s){s=String(s||'').replace(/[^\w-]/g,'').slice(0,40);return s||uid('e')}
function pts_(p){return Array.isArray(p)?p.slice(0,200).map(function(q){return [num(q&&q[0],-6000,6000,0),num(q&&q[1],-6000,6000,0)]}):[]}
function cleanItem(e){if(!e)return null;var o={id:id_(e.id),n:txt(e.n),cat:CATS.indexOf(e.cat)>=0?e.cat:CATS[0],s:e.s==='poly'||SHAPES[e.s]||/^[a-z]{2,14}$/.test(e.s||'')?e.s:'table',w:num(e.w,1,1200,24),d:num(e.d,1,1200,24),h:num(e.h,0,400,0),c:hex(e.c,'#e2b981'),brand:txt(e.brand,80),link:link(e.link),img:pic(e.img),price:txt(e.price,20)};
 if(e.pts)o.pts=pts_(e.pts);['cols','rows'].forEach(function(k){if(e[k])o[k]=Math.round(num(e[k],1,40,2))});['edge','sw','sd'].forEach(function(k){if(e[k])o[k]=num(e[k],.1,1200,1)});if(!o.cols&&SEC[o.s]&&(o.cs=o.n.match(/\b(\d{1,2})[ -]sections?\b/i)))o.cols=num(o.cs[1],1,40,2);delete o.cs;if(e.wall)o.wall=1;if(e.crop)o.crop={z:num(e.crop.z,1,6,1),x:num(e.crop.x,-1,1,0),y:num(e.crop.y,-1,1,0)};if(e.t)o.t=1;return o}
var KINDS={item:1,door:1,window:1,outlet:1,flooroutlet:1,data:1,'switch':1,phone:1,line:1,area:1,text:1};
function cleanEl(e){if(!e||!KINDS[e.k])return null;var o={id:id_(e.id),k:e.k};
 if(e.k==='line'||e.k==='area'){o.pts=pts_(e.pts);if(o.pts.length<2)return null;o.n=txt(e.n);o.c=hex(e.c,'#4f8f7a');o.note=txt(e.note,4000);if(e.k==='area'){if(e.wl)o.wl=1;if(FLOORS[e.fp])o.fp=e.fp}if(e.k==='line'){o.sub=/^(wall|half|fence|bound|cord|net)$/.test(e.sub)?e.sub:'bound'}else o.mats=(Array.isArray(e.mats)?e.mats:[]).slice(0,200).map(function(m){return {t:txt(m&&m.t),ok:m&&m.ok?1:0}})}
 else{o=Object.assign(cleanItem(e),{k:e.k,x:num(e.x,-6000,6000,0),y:num(e.y,-6000,6000,0),r:num(e.r,-720,720,0),note:txt(e.note,4000),bn:txt(e.bn)});delete o.cat;if(e.n==null)delete o.n;if(e.b)o.b=id_(e.b);if(e.wi!=null&&e.wi>=0){o.wi=Math.round(num(e.wi,0,200,0));o.wf=num(e.wf,-6000,6000,0);if(e.on)o.on=id_(e.on)}if(e.k==='door'&&e.sty&&DOORSTY[e.sty])o.sty=e.sty;['flip','out','dbl','nodoor','pic','stretch'].forEach(function(k){if(e[k])o[k]=1});if(e.st==='need'||e.st==='ordered')o.st=e.st;if(e.k==='text')o.fs=num(e.fs,2,80,9)}
 if(e.g)o.g=id_(e.g);if(e.g&&Array.isArray(e.gs)&&e.gs.length)o.gs=e.gs.slice(-5).map(id_);if(e.lock)o.lock=1;if(e.dt&&e.k!=='area')o.dt=id_(e.dt);return o}
function cleanRoom(r){if(!r||!Array.isArray(r.poly)||r.poly.length<3)return null;var o={id:id_(r.id),name:txt(r.name,120)||'My classroom',updated:txt(r.updated,40),floor:hex(r.floor,'#fdfbf4'),ceil:num(r.ceil,0,400,0),note:txt(r.note,4000),poly:orient(pts_(r.poly)),els:(Array.isArray(r.els)?r.els:[]).slice(0,1500).map(cleanEl).filter(Boolean)},ar={};o.els.forEach(function(e){if(e.k==='area')ar[e.id]=1});/* a small thing whose space is gone comes back onto the plan */o.els.forEach(function(e){if(e.dt&&!ar[e.dt])delete e.dt});if(FLOORS[r.fp])o.fp=r.fp;/* doors whose inside wall is gone go too */o.els=o.els.filter(function(e){if(!e.on||hostOf(o,e.on))return true;if(FEAT[e.k])return false;delete e.on;delete e.wi;delete e.wf;return true});return o}
/* ---------- bank ---------- */
function bank(){return DB.custom.concat(STARTER).map(function(b){var e=DB.edits[b.id];return e?Object.assign({},b,e):b}).filter(function(b){return !b.hide})}
function bankItem(id){var b=DB.custom.concat(STARTER).filter(function(x){return x.id===id})[0];return b?Object.assign({},b,DB.edits[id]||{}):null}
function editBank(id,ch){var c=DB.custom.filter(function(x){return x.id===id})[0];if(c)Object.assign(c,ch);else DB.edits[id]=Object.assign(DB.edits[id]||{},ch);saveBank()}
function nameOf(e){if(e.n!=null&&(e.n!==''||e.k==='line'||e.k==='area'||e.k==='text'))return e.n;var b=e.b&&bankItem(e.b);return b?b.n:e.bn||''}
function fromBank(b){var e={id:uid('e'),k:b.k||'item',b:b.id,bn:b.n,s:b.s,w:b.w,d:b.d,h:b.h||0,c:b.c,x:0,y:0,r:0};['cols','rows','edge','sw','sd','pts','img','link','brand','price','dbl','nodoor','crop','sty'].forEach(function(k){if(b[k])e[k]=clone(b[k])});if(b.wall)e.wi=0,e.wf=0;return e}
/* ---------- geometry ---------- */
function area2(p){var a=0;for(var i=0;i<p.length;i++){var q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a/2}
function orient(p){return area2(p)<0?p.slice().reverse():p}
function inPoly(p,x,y){var c=false;for(var i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c}return c}
function bnd(p){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;p.forEach(function(q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});return {x:x0,y:y0,w:x1-x0,h:y1-y0,x1:x1,y1:y1}}
function seg(p,i){var a=p[i%p.length],b=p[(i+1)%p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return {a:a,b:b,L:L,ux:(b[0]-a[0])/L,uy:(b[1]-a[1])/L,ang:Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}}
function nearWall(p,x,y,open){var best=null;for(var i=0;i<p.length-(open?1:0);i++){var s=seg(p,i),t=Math.max(0,Math.min(s.L,(x-s.a[0])*s.ux+(y-s.a[1])*s.uy)),d=Math.hypot(x-s.a[0]-t*s.ux,y-s.a[1]-t*s.uy);if(!best||d<best.dist-.01)best={i:i,t:t,dist:d,s:s}}return best}
/* inside walls: a space with walls (wl) or a drawn wall can hold doors and windows. e.on says which one; without it the wall is the outside of the room. */
var WALLISH={wall:1,half:1,fence:1},WT=2.5;
function isHost(a){return (a.k==='area'&&!!a.wl)||(a.k==='line'&&!!WALLISH[a.sub])}
function hostOf(room,id){for(var i=0;i<room.els.length;i++)if(room.els[i].id===id)return isHost(room.els[i])?room.els[i]:null;return null}
function wallPts(room,e){var a=e.on&&hostOf(room,e.on);return a?a.pts:room.poly}
function segOf(room,e){return seg(wallPts(room,e),e.wi)}
function nearHost(room,x,y,skip){var n=nearWall(room.poly,x,y),best={on:null,i:n.i,t:n.t,d:n.dist-3,dist:n.dist};room.els.forEach(function(a){if(!isHost(a)||(skip&&skip[a.id]))return;var q=nearWall(a.pts,x,y,a.k==='line');if(q&&q.dist<best.d)best={on:a.id,i:q.i,t:q.t,d:q.dist,dist:q.dist}});return best}
function setWall(room,e,n){e.wi=n.i;e.wf=n.t;if(n.on)e.on=n.on;else delete e.on;onWall(room,e)}
function shellAt(room,s,t){var x=s.a[0]+s.ux*t,y=s.a[1]+s.uy*t,n=nearWall(room.poly,x,y);return n.dist<3&&Math.abs(n.s.ux*s.uy-n.s.uy*s.ux)<.05}
function onWall(room,e){if(e.wi==null)return;var p=room.poly,N=p.length,a=e.on&&hostOf(room,e.on);if(e.on&&!a){delete e.on;e.wi=nearWall(p,e.x,e.y).i}if(a){p=a.pts;N=p.length-(a.k==='line'?1:0)}
 if(e.wi>=N)e.wi=nearWall(p,e.x,e.y,a&&a.k==='line').i;var s=seg(p,e.wi),h=Math.min(e.w,s.L)/2;e.wf=Math.max(h,Math.min(s.L-h,e.wf));var off=(e.k==='item'?e.d/2:0)+(a&&!shellAt(room,s,e.wf)?WT:0);e.r=r1(s.ang);e.x=r1(s.a[0]+s.ux*e.wf-s.uy*off);e.y=r1(s.a[1]+s.uy*e.wf+s.ux*off)}
function rewall(room){room.els.forEach(function(e){onWall(room,e)})}
function settleWalls(room){room.els.forEach(function(e){if(e.on)onWall(room,e)})}
function rehome(room){room.els.forEach(function(e){if(e.wi!=null&&!e.on){var n=nearWall(room.poly,e.x,e.y);e.wi=n.i;e.wf=n.t;onWall(room,e)}})}
function rehost(room,a){if(isHost(a))room.els.forEach(function(e){if(e.on!==a.id)return;var n=nearWall(a.pts,e.x,e.y,a.k==='line');e.wi=n.i;e.wf=n.t;onWall(room,e)})}
/* taking walls away takes their doors and windows; furniture stays where it is */
function dropWalls(room,a){room.els=room.els.filter(function(e){if(e.on!==a.id)return true;if(FEAT[e.k])return false;delete e.on;delete e.wi;delete e.wf;return true});delete a.wl}
function hostSegs(room){var o=[];room.els.forEach(function(a){if(isHost(a))for(var i=0;i<a.pts.length-(a.k==='line'?1:0);i++)o.push(Object.assign(seg(a.pts,i),{id:a.id,i:i}))});return o}
function inDoor(room,s,t,pad){return room.els.some(function(d){return d.k==='door'&&d.on===s.id&&d.wi===s.i&&Math.abs(d.wf-t)<d.w/2+pad})}
/* the parts of a walled space that are not already the outside wall */
function wallPath(room,a){var d='';a.pts.forEach(function(_,i){var g=seg(a.pts,i),cut=[];if(g.L<.5)return;room.poly.forEach(function(_,j){var s=seg(room.poly,j);if(Math.abs(s.ux*g.uy-s.uy*g.ux)>.02||Math.abs((s.a[0]-g.a[0])*g.uy-(s.a[1]-g.a[1])*g.ux)>3)return;var p=(s.a[0]-g.a[0])*g.ux+(s.a[1]-g.a[1])*g.uy,q=(s.b[0]-g.a[0])*g.ux+(s.b[1]-g.a[1])*g.uy;cut.push([Math.min(p,q),Math.max(p,q)])});
 cut.sort(function(p,q){return p[0]-q[0]});var t=0;cut.concat([[g.L,g.L]]).forEach(function(c){var e=Math.min(c[0],g.L);if(e-t>.5)d+='M'+r1(g.a[0]+g.ux*t)+' '+r1(g.a[1]+g.uy*t)+'L'+r1(g.a[0]+g.ux*e)+' '+r1(g.a[1]+g.uy*e);t=Math.max(t,c[1])})});return d}
function loc2w(e,x,y){var a=(e.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [e.x+x*c-y*s,e.y+x*s+y*c]}
function w2loc(e,x,y){var a=-(e.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);x-=e.x;y-=e.y;return [x*c-y*s,x*s+y*c]}
var FEAT={door:1,window:1,outlet:1,flooroutlet:1,data:1,'switch':1,phone:1};
function corners(e){if(e.pts&&(e.k==='line'||e.k==='area'))return e.pts;var w=e.w/2,h=e.d/2;if(e.k==='text'){var n=String(e.n||'').split('\n'),m=Math.max.apply(0,n.map(function(s){return s.length}));w=Math.max(4,m*e.fs*.29);h=n.length*e.fs*.6}if(FEAT[e.k]&&e.k!=='flooroutlet')return [loc2w(e,-w,-5),loc2w(e,w,-5),loc2w(e,w,4),loc2w(e,-w,4)];return [loc2w(e,-w,-h),loc2w(e,w,-h),loc2w(e,w,h),loc2w(e,-w,h)]}
function box(e){return bnd(corners(e))}
function boxOf(els){return bnd([].concat.apply([],els.map(corners)))}
function lineLen(p){var L=0;for(var i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function mid(e){if(e.k==='area'){var b=bnd(e.pts),x=b.x+b.w/2,y=b.y+b.h/2;return [x,y]}if(e.k==='line'){var i=Math.floor((e.pts.length-1)/2),a=e.pts[i],c=e.pts[i+1];return [(a[0]+c[0])/2,(a[1]+c[1])/2]}return [e.x,e.y]}
var FLOOR={loft:1,beam:1,rug:1,roundrug:1,ruggrid:1,clear:1,clearround:1,mat:1,wheelchair:1};
function inArea(a,e){var m=mid(e);return e!==a&&!e.dt&&e.k!=='area'&&inPoly(a.pts,m[0],m[1])}
/* ---------- drawing ---------- */
var NS='vector-effect="non-scaling-stroke"',LINE={wall:['Wall or divider','#3b4641'],half:['Half wall','#dfe5e1'],fence:['Fence or railing','#8a5a32'],bound:['Boundary line','#d9542f'],cord:['Power cord','#1f1f1f'],net:['Internet cable','#2f74b5']};
function pstr(p,close){return 'M'+p.map(function(q){return r1(q[0])+' '+r1(q[1])}).join('L')+(close?'Z':'')}
function wrap(t,chars){var out=[];String(t).split('\n').forEach(function(l){var c='';l.split(' ').forEach(function(w){if(c&&(c+' '+w).length>chars){out.push(c);c=w}else c=c?c+' '+w:w});out.push(c)});return out}
function label(x,y,lines,fs,o){o=o||{};var h=fs*1.12,y0=y-(lines.length-1)*h/2+fs*.35;return '<text x="'+r1(x)+'" y="'+r1(y0)+'" text-anchor="middle" font-size="'+r1(fs)+'" font-weight="'+(o.fw||800)+'" fill="'+(o.c||'#1d2622')+'" '+(o.halo===0?'':'paint-order="stroke" stroke="#fff" stroke-opacity=".85" stroke-width="'+r1(fs*.26)+'" stroke-linejoin="round"')+' '+(o.a||'')+'>'+lines.map(function(l,i){return '<tspan x="'+r1(x)+'" y="'+r1(y0+i*h)+'">'+esc(l)+'</tspan>'}).join('')+'</text>'}
function elSVG(e,z,floor){
 if(e.k==='line'){var c=e.c,p=pstr(e.pts),fat='<path d="'+p+'" fill="none" stroke="transparent" stroke-width="16" '+NS+'/>';
  if(e.sub==='wall')return fat+'<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linejoin="miter" stroke-linecap="square"/>';
  if(e.sub==='half')return fat+'<path d="'+p+'" fill="none" stroke="#59615c" stroke-width="5.4" stroke-linecap="square"/><path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="3.4" stroke-linecap="square"/>';
  if(e.sub==='fence'){for(var F='',fi=0;fi<e.pts.length-1;fi++){var fs=seg(e.pts,fi),fn=Math.max(1,Math.round(fs.L/60));for(var fj=fi?1:0;fj<=fn;fj++)F+='<circle cx="'+r1(fs.a[0]+fs.ux*fs.L*fj/fn)+'" cy="'+r1(fs.a[1]+fs.uy*fs.L*fj/fn)+'" r="2.6" fill="'+shade(c,-.2)+'"/>'}return fat+'<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="2" stroke-linejoin="round"/>'+F}
  if(e.sub==='bound')return fat+'<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="3" '+NS+' stroke-dasharray="11 6" stroke-linejoin="round"/>';
  var a=e.pts[0],b=e.pts[e.pts.length-1],s=5/z;return fat+'<path d="'+p+'" fill="none" stroke="#fff" stroke-width="5" '+NS+' stroke-linejoin="round" stroke-linecap="round"/><path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="2.6" '+NS+' stroke-linejoin="round" stroke-linecap="round"/><circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+s+'" fill="'+c+'"/><rect x="'+(b[0]-s)+'" y="'+(b[1]-s)+'" width="'+2*s+'" height="'+2*s+'" fill="'+c+'"/>'}
 if(e.k==='area')return (e.fp?'<path d="'+pstr(e.pts,1)+'" fill="url(#'+FID+'-'+e.fp+')"/>':'')+'<path d="'+pstr(e.pts,1)+'" fill="'+e.c+'" fill-opacity="'+(e.fp?.06:e.wl?.13:.2)+'"'+(e.wl?'/>':' stroke="'+shade(e.c,-.25)+'" stroke-width="2" '+NS+' stroke-dasharray="2 0" stroke-linejoin="round"/>');
 if(e.k==='text')return '<g transform="translate('+e.x+' '+e.y+') rotate('+(e.r||0)+')"><rect x="'+(-Math.max(4,e.n.length*e.fs*.29))+'" y="'+(-e.fs*.7)+'" width="'+2*Math.max(4,e.n.length*e.fs*.29)+'" height="'+e.fs*1.4+'" fill="transparent"/>'+label(0,0,String(e.n).split('\n'),e.fs,{c:e.c,fw:700})+'</g>';
 var inner=FEAT[e.k]?drawFeature(e,z,floor):drawShape(e);
 if(e.pic&&e.img){var cr=e.crop||{z:1,x:0,y:0},W=e.w*cr.z,D=e.d*cr.z;inner+='<svg x="'+(-e.w/2)+'" y="'+(-e.d/2)+'" width="'+e.w+'" height="'+e.d+'" viewBox="0 0 '+e.w+' '+e.d+'"><image href="'+esc(e.img)+'" x="'+(-(W-e.w)/2*(1+cr.x))+'" y="'+(-(D-e.d)/2*(1+cr.y))+'" width="'+W+'" height="'+D+'" preserveAspectRatio="xMidYMid slice"/></svg>'}
 var hit=FEAT[e.k]?'<rect x="'+(-Math.max(e.w/2,8/z))+'" y="'+(e.k==='flooroutlet'?-9/z:-6)+'" width="'+2*Math.max(e.w/2,8/z)+'" height="'+(e.k==='flooroutlet'?18/z:6+Math.max(5,18/z))+'" fill="transparent"/>':'';
 return '<g transform="translate('+r1(e.x)+' '+r1(e.y)+') rotate('+(e.r||0)+')">'+inner+hit+'</g>'}
function layer(e){return e.dt&&e.k==='item'?(FLOOR[e.s]||e.s==='spot'?1.5:3.5):e.k==='area'?0:e.k==='item'&&FLOOR[e.s]?1:e.k==='line'&&e.sub==='bound'?2:e.k==='item'?3:e.k==='line'&&WALLISH[e.sub]?4:FEAT[e.k]?5:e.k==='line'?6:7}
function sorted(room){return room.els.map(function(e,i){return [layer(e),i,e]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]})}
var SEAT_={chair:1,stool:1,office:1,cushion:1};
function elLabel(e,z,o){
 if(e.k==='text')return '';var n=nameOf(e),m=mid(e),fs;
 if(e.k==='area'){if(!o.names)return '';var b=bnd(e.pts);fs=Math.min(15/z,Math.max(b.w/Math.max(6,n.length)*1.5,9/z));fs=Math.min(12.5/z,Math.max(9/z,b.w/Math.max(8,n.length)*1.6));var tw=n.length*fs*.6+fs;return '<g class="lb" data-lb="'+e.id+'"><rect x="'+r1(b.x)+'" y="'+r1(b.y-fs*1.5)+'" width="'+r1(tw)+'" height="'+r1(fs*1.5)+'" rx="'+r1(fs*.35)+'" fill="'+shade(e.c,-.35)+'"/>'+label(b.x+tw/2,b.y-fs*.75,[n],fs,{c:'#fff',halo:0})+'</g>'}
 if(e.k==='line'){var L=e.sub==='cord'||e.sub==='net'?ft(lineLen(e.pts)):'';if(!(o.names&&n)&&!(o.sizes&&L))return '';return label(m[0],m[1]-9/z,[[o.names?n:'',L].filter(Boolean).join(', ')],11/z,{c:shade(e.c,-.3),a:'class="lb" data-lb="'+e.id+'"'})}
 if(FEAT[e.k]){if(!o.names||(!e.n&&!o.feat)||!n)return '';var q=loc2w(e,0,e.k==='flooroutlet'?18/z:26/z);return label(q[0],q[1],[n],10/z,{a:'class="lb" data-lb="'+e.id+'"'})}
 if(SEAT_[e.s]&&!e.n&&!o.sizes)return '';if(!e.n)n=n.split(',')[0];
 if(e.dt)return detLabel(e,z,o,n);
 var side=Math.abs(Math.round((e.r||0)/90))%2===1,w=(side?e.d:e.w)*z,h=(side?e.w:e.d)*z;if(w<40||h<13)return '';
 var px=o.print?o.print:Math.max(9.5,Math.min(13,w/9)),lines=o.names?wrap(n,Math.max(5,Math.floor(w/(px*.56)))):[],max=Math.max(1,Math.floor(h/(px*1.15)));if(o.sizes)lines.push(inch(e.w)+' x '+inch(e.d));
 if(lines.length>max){if(o.sizes&&max<2)lines=lines.slice(0,1);else lines=lines.slice(0,max)}lines=lines.filter(function(l){return l.length*px*.5<w+16});
 if(o.open&&lines.length)(o.used||(o.used=[])).push([m[0],m[1],Math.max.apply(0,lines.map(function(l){return l.length}))*px*.56/z,lines.length*px*1.15/z]);
 return lines.length?label(m[0],m[1],lines,px/z,{a:'class="lb" data-lb="'+e.id+'"'}):''}
/* names of small things go under them, or above when that spot is taken */
function detLabel(e,z,o,n){if(o.mute===e.id)return '';var b=box(e),px=o.print?o.print*.8:10.5,L=o.names?wrap(n,Math.max(12,Math.floor(b.w*z/(px*.56)))).slice(0,2):[];if(o.sizes)L.push(inch(e.w)+' x '+inch(e.d));if(!L.length||(!o.print&&Math.max(b.w,b.h)*z<14))return '';
 var used=o.used||(o.used=[]),w=Math.max.apply(0,L.map(function(l){return l.length}))*px*.56/z,h=L.length*px*1.15/z,x=b.x+b.w/2,at=[b.y1+3/z+h/2,b.y-3/z-h/2].filter(function(y){return !used.some(function(u){return Math.abs(u[0]-x)<(u[2]+w)/2&&Math.abs(u[1]-y)<(u[3]+h)/2})})[0];if(at==null)return '';used.push([x,at,w,h]);return label(x,at,L,px/z,{a:'class="lb" data-lb="'+e.id+'"'})}
/* everything on the plan, with the walls of walled spaces drawn over the furniture and under the doors */
var FID='';
function layered(room,els,z,flr){var W=els.filter(function(e){return e.k==='area'&&e.wl}).map(function(a){var d=wallPath(room,a);return d?'<g data-id="'+a.id+'"'+(a.lock?' class="lk"':'')+'><path d="'+d+'" fill="none" stroke="transparent" stroke-width="14" '+NS+'/><path d="'+d+'" fill="none" stroke="#3b4641" stroke-width="5" stroke-linecap="square"/></g>':''}).join(''),o='';els.forEach(function(e){if(W&&layer(e)>=4){o+=W;W=''}o+='<g data-id="'+e.id+'"'+(e.lock?' class="lk"':'')+'>'+elSVG(e,z,flr)+'</g>'});return o+W}
function gridSVG(room,z){var b=bnd(room.poly),o='',st=z>13?[1,12]:z>4.2?[6,12]:z<.9?[60,60]:[12,60],x,y,a='',c='';for(x=Math.ceil(b.x/st[0])*st[0];x<=b.x1;x+=st[0]){if(x%st[1]===0)c+='M'+x+' '+b.y+'V'+b.y1;else a+='M'+x+' '+b.y+'V'+b.y1}for(y=Math.ceil(b.y/st[0])*st[0];y<=b.y1;y+=st[0]){if(y%st[1]===0)c+='M'+b.x+' '+y+'H'+b.x1;else a+='M'+b.x+' '+y+'H'+b.x1}
 return '<path d="'+a+'" stroke="#26352f" stroke-opacity=".09" stroke-width="1" '+NS+' fill="none"/><path d="'+c+'" stroke="#26352f" stroke-opacity=".17" stroke-width="1" '+NS+' fill="none"/>'}
function roomBody(room,z,o){
 var p=pstr(room.poly,1),cid='clip'+room.id+(o.key||''),s='<defs><clipPath id="'+cid+'"><path d="'+p+'"/></clipPath>'+floorDefs(cid,[room.fp].concat(room.els.map(function(e){return e.fp})).filter(Boolean))+'</defs><path d="'+p+'" fill="'+room.floor+'" stroke="#3b4641" stroke-width="10" stroke-linejoin="miter"/><path d="'+p+'" fill="'+(room.fp?'url(#'+cid+'-'+room.fp+')':room.floor)+'"/>',flr=room.fp?FLOORS[room.fp][1]:room.floor;FID=cid;
 if(o.grid)s+='<g clip-path="url(#'+cid+')" pointer-events="none">'+gridSVG(room,z)+'</g>';
 if(o.under)s+=o.under;
 var els=sorted(room).filter(function(e){if(!o.power&&(e.k==='outlet'||e.k==='flooroutlet'||e.k==='data'||(e.k==='line'&&(e.sub==='cord'||e.sub==='net'))))return false;if(!o.spaces&&e.k==='area'&&!e.wl)return false;if(!shows(e,o.open))return false;return true});
 s+=layered(room,els,z,flr);
 s+='<g>'+els.map(function(e){return elLabel(e,z,o)}).join('')+'</g>';
 if(o.dims)s+=room.poly.map(function(_,i){var g=seg(room.poly,i),mx=(g.a[0]+g.b[0])/2+g.uy*(10+13/z),my=(g.a[1]+g.b[1])/2-g.ux*(10+13/z),a=g.ang;if(a>91||a<-89)a+=180;return '<g transform="translate('+r1(mx)+' '+r1(my)+') rotate('+r1(a)+')" class="dim" data-wall="'+i+'">'+label(0,0,[ft(g.L)],12/z,{c:'#245c4a'})+'</g>'}).join('');
 return s}
var FULL={names:1,sizes:0,grid:1,power:1,spaces:1,dims:1};
function roomSVG(room,wpx,hpx,o){o=Object.assign({},FULL,o||{});var b=o.view||bnd(room.poly),pad=o.view?8:(o.dims?30:20),z=Math.min(wpx/(b.w+2*pad),hpx/(b.h+2*pad));if(o.dims&&!o.view){pad=12+20/z;z=Math.min(wpx/(b.w+2*pad),hpx/(b.h+2*pad))}return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[b.x-pad,b.y-pad,b.w+2*pad,b.h+2*pad].map(r1).join(' ')+'" width="100%" style="max-height:'+hpx+'px;display:block" font-family="Nunito,sans-serif">'+roomBody(room,z,o)+'</svg>'}
function itemThumb(b){if(b.img)return '<img src="'+esc(b.img)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="thumbFail(this,\''+id_(b.id)+'\')" style="'+cropCSS(b.crop)+'">';return shapeThumb(b)}
function cropCSS(c){return c?'transform:scale('+c.z+') translate('+(-c.x*50*(1-1/c.z))+'%,'+(-c.y*50*(1-1/c.z))+'%)':''}
function shapeThumb(b){var f=FEAT[b.k],w=b.w,d=f?(b.k==='door'?b.w*(b.dbl?.5:1)+8:b.k==='window'?14:18):b.d,W=f&&b.w<20?24:w,p=Math.max(W,d)*.08+1,z=60/Math.max(W,d);return '<svg viewBox="'+[-W/2-p,(f?-7:-d/2-p-d*.1),W+2*p,f?d+8:d*1.2+2*p].join(' ')+'">'+(f?drawFeature(b,z,'#fff'):drawShape(b))+'</svg>'}
function thumbFail(img,id){var b=bankItem(id),s=document.createElement('span');s.innerHTML=b?shapeThumb(b):'';img.replaceWith(s)}
var toastT;function toast(t,act,fn){var b=$('#toast');b.innerHTML='<span>'+esc(t)+'</span>'+(act?'<button>'+esc(act)+'</button>':'');b.className='show';clearTimeout(toastT);toastT=setTimeout(function(){b.className=''},act?7000:3600);if(act)$('button',b).onclick=function(){b.className='';fn()}}
