/* The room editor. */
var ED=null,HANDLES=[['nw',-1,-1],['n',0,-1],['ne',1,-1],['e',1,0],['se',1,1],['s',0,1],['sw',-1,1],['w',-1,0]];
function openEditor(id){
 var room=DB.rooms.filter(function(r){return r.id===id})[0];if(!room)return go('home');
 var P=DB.prefs.show=Object.assign({names:1,sizes:0,grid:1,power:1,spaces:1,dims:1,gaps:1},DB.prefs.show||{});if(DB.prefs.snap==null)DB.prefs.snap=1;
 var E=ED={room:room,sel:[],tool:'select',V:{x:0,y:0,z:2},undo:[],redo:[],last:JSON.stringify(room),focus:null,way:null,draft:null,multi:false,walls:false,cid:(DB.prefs.lastBox||{}).open};
 document.body.classList.add('editing');
 $('#main').innerHTML='<div class="ed"><div class="etop"><button data-a="back" class="alt">All rooms</button><input id="rname" aria-label="Room name" value="'+esc(room.name)+'"><div class="ur"><button data-a="undo" title="Undo the last change">Undo</button><button data-a="redo" title="Put it back">Redo</button></div><div class="tb" role="toolbar">'+
  '<button data-a="additems" class="pri only-m">Add items</button><button data-t="select">Select</button><button data-t="pan" title="Drag anywhere to move the view without moving furniture. Or hold the space bar and drag.">Move view</button><button data-a="multi" title="Tap several things, or drag a box around them. Shift and drag also draws a box.">Select several</button><button data-m="group">Group</button><button data-m="draw">Draw</button><button data-t="text">Text</button><button data-t="measure">Measure</button><button data-a="walls">Room walls</button><button data-m="show">Show</button><span class="sp"></span><button data-m="hist">History</button><span class="sp"></span><button data-a="check">Check room</button><button data-a="list">Item list</button><button data-m="print">Print</button><button data-a="share">Share</button></div></div>'+
  '<div class="ebody"><aside id="side"></aside><div class="stage"><svg id="cv" tabindex="0" aria-label="Room plan" font-family="Nunito,sans-serif"></svg><div id="mini"></div><div id="hint"></div><div id="focusbar"></div><div class="zoom"><button data-a="zin" aria-label="Zoom in">+</button><button data-a="zout" aria-label="Zoom out">−</button><button data-a="fit">Fit</button></div></div></div></div>';
 var cv=$('#cv'),stage=$('.stage');
 function el(i){return room.els.filter(function(e){return e.id===i})[0]}
 function S(){return E.sel.map(el).filter(Boolean)}
 /* ---- groups: an item can sit in a small group (desk and chair) inside a bigger one (the whole space). g is the outer one, gs the ones inside it ---- */
 function lv(e){return e?(e.gs||[]).concat(e.g||[]):[]}
 function setLv(e,a){a=a.slice(-6);if(a.length)e.g=a[a.length-1];else delete e.g;if(a.length>1)e.gs=a.slice(0,-1);else delete e.gs}
 function gof(e){var f=E.focus?lv(el(E.focus)):[];return lv(e).filter(function(g){return f.indexOf(g)<0}).pop()}
 function mates(e){var g=gof(e),m=g?room.els.filter(function(x){return x.id!==E.focus&&gof(x)===g}):[];return m.length?m:[e]}
 function idsOf(a){return a.map(function(e){return e.id})}
 function contents(a){var out=room.els.filter(function(e){return e.wi==null&&!FEAT[e.k]&&inArea(a,e)});out.slice().forEach(function(e){if(e.g&&e.g!==a.g){var m=room.els.filter(function(x){return x.g===e.g});if(!m.some(function(x){return x.k==='area'}))m.forEach(function(x){if(out.indexOf(x)<0&&x.wi==null&&!FEAT[x.k])out.push(x)})}});return out}
 function carry(s){var out=s.slice();s.forEach(function(a){if(a.k==='area')contents(a).forEach(function(e){if(out.indexOf(e)<0)out.push(e)})});return out}
 function group(s){s=carry(s);var f=E.focus?lv(el(E.focus)):[],fixed=s.filter(function(e){return FEAT[e.k]});if(fixed.length<s.length)s=s.filter(function(e){return !FEAT[e.k]&&e.id!==E.focus});else fixed=[];if(s.length<2)return null;var g=uid('g');s.forEach(function(e){var l=lv(e);setLv(e,l.filter(function(x){return f.indexOf(x)<0}).concat(g,l.filter(function(x){return f.indexOf(x)>=0})))});return {els:s,fixed:fixed.length}}
 function ungroup(s){var gone={};s.forEach(function(e){var g=gof(e);if(g)gone[g]=1});if(!Object.keys(gone).length)return false;room.els.forEach(function(e){if(e.g)setLv(e,lv(e).filter(function(g){return !gone[g]}))});return true}
 function groupSpaces(){var n=0;room.els.filter(function(e){return e.k==='area'&&mates(e).length<2}).forEach(function(a){var c=contents(a).filter(function(e){return !mates(e).some(function(x){return x.k==='area'})});if(!c.length)return;var g=uid('g');[a].concat(c).forEach(function(e){setLv(e,lv(e).concat(g))});n++});if(!n)return toast('Every space with things in it is already grouped.');E.sel=[];closeBox();commit('Group spaces');toast('Grouped '+n+(n===1?' space.':' spaces.')+' Drag any piece to move its whole space.','Undo',undo)}
 function snap(v){var g=DB.prefs.snap;return g?Math.round(v/g)*g:v}
 function W(ev){var b=cv.getBoundingClientRect();return [(ev.clientX-b.left)/E.V.z+E.V.x,(ev.clientY-b.top)/E.V.z+E.V.y]}
 function commit(lbl){var now=JSON.stringify(Object.assign({},room,{updated:''}));if(now===E.last)return;E.undo.push({l:lbl,s:E.last,at:Date.now()});if(E.undo.length>60)E.undo.shift();E.redo=[];E.last=now;saveRoom(room);if(E.way){E.way=paths(room,36)}btns();render()}
 E.last=JSON.stringify(Object.assign({},room,{updated:''}));
 function restore(s){var o=JSON.parse(s);Object.keys(room).forEach(function(k){delete room[k]});Object.assign(room,o);E.last=s;E.sel=E.sel.filter(el);$('#rname').value=room.name;if(E.focus&&!el(E.focus))focus(null);saveRoom(room);if(E.way)E.way=paths(room,36);btns();render();boxDraw()}
 function undo(){var u=E.undo.pop();if(!u)return;E.redo.push({l:u.l,s:E.last});restore(u.s);toast('Undid: '+u.l)}
 function redo(){var u=E.redo.pop();if(!u)return;E.undo.push({l:u.l,s:E.last,at:Date.now()});restore(u.s)}
 function btns(){var ub=$('[data-a=undo]'),ul=E.undo[E.undo.length-1];ub.disabled=!ul;ub.title=ul?'Undo: '+ul.l:'Nothing to undo yet';$('[data-a=redo]').disabled=!E.redo.length;$$('[data-t]').forEach(function(b){b.classList.toggle('on',b.dataset.t===E.tool)});$('[data-a=multi]').classList.toggle('on',E.multi);$('[data-a=walls]').classList.toggle('on',E.walls);$('[data-m=draw]').classList.toggle('on',/^(wall|bound|area|cord|net|shape)$/.test(E.tool));$('[data-a=check]').classList.toggle('on',!!E.way)}
 /* ---- view ---- */
 function fit(b){b=b||bnd(room.poly);var w=stage.clientWidth-(E.focus&&fb&&innerWidth>1000&&!fb.classList.contains('small')?335:0),h=stage.clientHeight,pd=E.focus?34:46;E.V.z=Math.max(.2,Math.min(40,Math.min((w-2*pd)/b.w,(h-2*pd-10)/b.h)));E.V.x=b.x+b.w/2-w/2/E.V.z;E.V.y=b.y+b.h/2-h/2/E.V.z;render()}
 function zoom(k,cx,cy){var b=cv.getBoundingClientRect();if(cx==null){cx=b.width/2;cy=b.height/2}var wx=cx/E.V.z+E.V.x,wy=cy/E.V.z+E.V.y;E.V.z=Math.max(.2,Math.min(40,E.V.z*k));E.V.x=wx-cx/E.V.z;E.V.y=wy-cy/E.V.z;render()}
 function center(){var w=stage.clientWidth,h=stage.clientHeight,c=[E.V.x+w/2/E.V.z,E.V.y+h/2/E.V.z];if(E.focus&&el(E.focus)){var b=bnd(el(E.focus).pts);c=[b.x+b.w/2,b.y+b.h/2]}if(!inPoly(room.poly,c[0],c[1])){b=bnd(room.poly);c=[b.x+b.w/2,b.y+b.h/2]}return c}
 function focus(i){E.focus=i;var f=i&&el(i);$('#focusbar').innerHTML=f?'<b>'+esc(f.n)+'</b><span>'+areaSize(f)+'</span><button data-a="printspace">Print this space</button><button data-a="unfocus" class="alt">Back to whole room</button>':'';$('#focusbar').className=f?'on':'';if(f){E.sel=[i];if(innerWidth>820){if(DB.prefs.box&&DB.prefs.box.x<stage.clientWidth-360)DB.prefs.box.x=null;closeBox();openBox()}fit(bnd(f.pts))}else fit()}
 /* ---- draw everything ---- */
 var raf;function render(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(ED===E&&cv.isConnected)paint()})}
 function paint(){
  var z=E.V.z,h='<g transform="scale('+z+') translate('+(-E.V.x)+' '+(-E.V.y)+')">'+roomBody(room,z,Object.assign({},P,{under:E.way?pathSVG(E.way):'',feat:0}));
  var f=E.focus&&el(E.focus);if(f){var a=E.V.x,b=E.V.y,w=stage.clientWidth/z,q=stage.clientHeight/z;h+='<path fill-rule="evenodd" pointer-events="none" fill="#eef3ee" fill-opacity=".72" d="M'+a+' '+b+'h'+w+'v'+q+'h'+(-w)+'z'+pstr(f.pts,1)+'"/>'+(P.names?elLabel(f,z,P):'')}
  h+=overlay(z)+'</g>';cv.innerHTML=h;mini();
 }
 function dot(x,y,z,a,cls){var s=5.5/z,t=(E.touch?17:11)/z;return '<g '+a+' class="hd '+(cls||'')+'"><circle cx="'+x+'" cy="'+y+'" r="'+t+'" fill="transparent"/><rect x="'+(x-s)+'" y="'+(y-s)+'" width="'+2*s+'" height="'+2*s+'" rx="'+s*.4+'"/></g>'}
 function fat(a,b,z,at,cls){var ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,q=((ang%180)+180)%180;return '<g '+at+' class="hd side '+(cls||'')+'" style="cursor:'+(q<22||q>158?'ns-resize':q>68&&q<112?'ew-resize':'move')+'"><path d="M'+a+'L'+b+'" stroke="transparent" stroke-width="'+(E.touch?26:12)+'" fill="none" '+NS+'/>'+(cls==='bare'?'':'<rect x="'+-13/z+'" y="'+-4/z+'" width="'+26/z+'" height="'+8/z+'" rx="'+4/z+'" transform="translate('+(a[0]+b[0])/2+' '+(a[1]+b[1])/2+') rotate('+ang+')"/>')+'</g>'}
 function tag(x,y,t,z,c){var w=(t.length*6.6+10)/z,h=17/z;return '<g pointer-events="none"><rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="'+4/z+'" fill="'+(c||'#1d2622')+'"/>'+label(x,y,[t],11/z,{c:'#fff',halo:0})+'</g>'}
 function overlay(z){
  var o='',s=S();
  if(E.walls){o+='<path d="'+pstr(room.poly,1)+'" fill="none" stroke="#d9542f" stroke-width="2.5" '+NS+' pointer-events="none"/>';room.poly.forEach(function(p,i){var g=seg(room.poly,i);o+=fat(g.a,g.b,z,'data-side="'+i+'"')});room.poly.forEach(function(p,i){o+=dot(p[0],p[1],z,'data-corner="'+i+'"')})}
  s.forEach(function(e){o+='<path d="'+pstr(corners(e),e.k!=='line')+'" fill="none" stroke="#d9542f" stroke-width="2.2" '+NS+' pointer-events="none"'+(e.k==='area'||e.k==='line'?' stroke-dasharray="5 4"':'')+'/>'});
  if(s.length===1&&!s[0].lock){var e=s[0];
   if(e.pts&&(e.k==='line'||e.k==='area')){var n=e.pts.length,closed=e.k==='area';for(var i=0;i<(closed?n:n-1);i++){var a=e.pts[i],b=e.pts[(i+1)%n],L=Math.hypot(a[0]-b[0],a[1]-b[1]);if(closed){if(L*z>22)o+=fat(a,b,z,'data-side="'+i+'"',L*z<70?'bare':'')}else if(L*z>46)o+='<g data-pmid="'+i+'" class="hd plus sm"><circle cx="'+(a[0]+b[0])/2+'" cy="'+(a[1]+b[1])/2+'" r="'+7/z+'"/></g>';if(E.drag)o+=tag((a[0]+b[0])/2,(a[1]+b[1])/2,ft(L),z)}e.pts.forEach(function(p,i){o+=dot(p[0],p[1],z,'data-pt="'+i+'"')})}
   else if(e.k==='text'){var c=corners(e);o+=dot(c[2][0],c[2][1],z,'data-h="tx"')}
   else if(!FEAT[e.k]||e.k==='door'||e.k==='window'){var wall=e.wi!=null;if(Math.min(e.w,e.d)*z>=34)HANDLES.forEach(function(h){if(h[1]*h[2]!==0||FEAT[e.k]||(wall&&h[0]==='n'))return;var X=h[1]*e.w/2,Y=h[2]*e.d/2;o+=fat(h[1]?loc2w(e,X,-e.d/2):loc2w(e,-e.w/2,Y),h[1]?loc2w(e,X,e.d/2):loc2w(e,e.w/2,Y),z,'data-h="'+h[0]+'"','bare')});HANDLES.forEach(function(h){if(wall&&!(h[2]===0||(e.k==='item'&&h[0]==='s')))return;if(Math.min(e.w,e.d)*z<34&&h[1]*h[2]===0&&!wall)return;var y=FEAT[e.k]?-2.5:h[2]*e.d/2,p=loc2w(e,h[1]*e.w/2,y);o+=dot(p[0],p[1],z,'data-h="'+h[0]+'"')});
    if(!wall){var t=loc2w(e,0,-e.d/2),q=loc2w(e,0,-e.d/2-24/z);o+='<path d="M'+t+'L'+q+'" stroke="#d9542f" stroke-width="2" '+NS+'/><g data-h="rot" class="hd rot"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(E.touch?18:12)/z+'" fill="transparent" stroke="none"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+7/z+'"/></g>'}
    var b2=box(e);o+=tag(b2.x+b2.w/2,b2.y1+14/z,E.drag==='rot'?Math.round(((e.r%360)+360)%360)+'°':FEAT[e.k]?ft(e.w):inch(e.w)+' x '+inch(e.d)+' in'+(E.drag==='size'&&hasSecs(e)?', '+(e.s==='ruggrid'?secN(e,'w')+' x '+secN(e,'d')+' squares':secWord(e,secN(e,'w'))):''),z);
    if(P.gaps&&!FEAT[e.k]&&(e.r||0)%90===0&&!E.rot)o+=gaps(e,b2,z)}}
  if(s.length>1){var B=boxOf(s);o+='<rect x="'+(B.x-5/z)+'" y="'+(B.y-5/z)+'" width="'+(B.w+10/z)+'" height="'+(B.h+10/z)+'" fill="none" stroke="#d9542f" stroke-width="1.5" stroke-dasharray="4 4" '+NS+' pointer-events="none"/>'}
  (E.guides||[]).forEach(function(g){o+='<path d="M'+g+'" stroke="#c42f8b" stroke-width="1.2" '+NS+' pointer-events="none"/>'});
  if(E.band){var q2=E.band;o+='<rect x="'+Math.min(q2[0],q2[2])+'" y="'+Math.min(q2[1],q2[3])+'" width="'+Math.abs(q2[2]-q2[0])+'" height="'+Math.abs(q2[3]-q2[1])+'" fill="#d9542f" fill-opacity=".08" stroke="#d9542f" stroke-width="1.5" '+NS+'/>'}
  if(E.draft){var d=E.draft,pp=d.pts.concat(d.cur?[d.cur]:[]),cl=(E.tool==='area'||E.tool==='shape')&&pp.length>2;if(d.rect){var r=d.rect;pp=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];cl=1}o+='<path d="'+pstr(pp,cl)+'" fill="'+(cl?'#d9542f':'none')+'" fill-opacity=".12" stroke="#d9542f" stroke-width="2.5" '+NS+' pointer-events="none"/>';for(i=1;i<pp.length+(d.rect?0:0);i++)o+=tag((pp[i][0]+pp[i-1][0])/2,(pp[i][1]+pp[i-1][1])/2,ft(Math.hypot(pp[i][0]-pp[i-1][0],pp[i][1]-pp[i-1][1])),z);d.pts.forEach(function(p){o+=dot(p[0],p[1],z,'')})}
  return o}
 function gaps(e,b,z){/* distance to the nearest wall or item on each side */
  var o='',cx=b.x+b.w/2,cy=b.y+b.h/2,obs=room.els.filter(function(q){return q!==e&&(solid(q))}).map(box);
  function ray(x,y,dx,dy){var best=1e9;room.poly.forEach(function(_,i){var g=seg(room.poly,i),den=dx*g.uy-dy*g.ux;if(Math.abs(den)<1e-6)return;var t=((g.a[0]-x)*g.uy-(g.a[1]-y)*g.ux)/den,u=((g.a[0]-x)*dy-(g.a[1]-y)*dx)/den;if(t>=-.5&&u>=-.1&&u<=g.L+.1)best=Math.min(best,t)});obs.forEach(function(q){var t;if(dx){if(y<q.y||y>q.y1)return;t=dx>0?q.x-x:x-q.x1}else{if(x<q.x||x>q.x1)return;t=dy>0?q.y-y:y-q.y1}if(t>=-.5)best=Math.min(best,t)});return best}
  [[b.x,cy,-1,0],[b.x1,cy,1,0],[cx,b.y,0,-1],[cx,b.y1,0,1]].forEach(function(r){var t=ray(r[0],r[1],r[2],r[3]);if(t<2||t>900||t*z<26)return;var x2=r[0]+r[2]*t,y2=r[1]+r[3]*t;o+='<path d="M'+r[0]+' '+r[1]+'L'+x2+' '+y2+'" stroke="#2f74b5" stroke-width="1.2" stroke-dasharray="3 3" '+NS+' pointer-events="none"/>';var mx=(r[0]+x2)/2,my=(r[1]+y2)/2;if(r[3]===1)my=Math.max(my,r[1]+32/z);if(r[3]===-1)my=Math.min(my,r[1]-46/z);o+=tag(mx,my,ft(t),z,'#2f74b5')});return o}
 /* ---- small bar beside what is picked ---- */
 function mini(){
  var m=$('#mini'),s=S();if(!s.length||E.drag||E.draft||E.tool!=='select'){m.className='';return}
  var b=boxOf(s),z=E.V.z,x=(b.x+b.w/2-E.V.x)*z,y=(b.y-E.V.y)*z-(s.length===1&&s[0].wi==null&&s[0].k==='item'?84:56);if(y<4)y=Math.min(stage.clientHeight-50,(b.y1-E.V.y)*z+30);
  var many=s.length>1,g0=gof(s[0]),g=many&&g0&&s.every(function(e){return gof(e)===g0}),one=s[0],ar=s.filter(function(e){return e.k==='area'}),inG=!many&&one.id!==E.focus&&mates(one).length>1,h='<button data-b="edit">Edit</button>';
  if(one.id!==E.focus&&(many?g&&ar.length===1:one.k==='area'))h+='<button data-b="open">Open space</button>';
  if(!many&&one.k==='area'&&one.id!==E.focus)h+=inG?'<button data-b="ungroup">Ungroup</button>':'<button data-b="group">Group space</button>';else if(inG)h+='<button data-b="leave">Take out of group</button>';
  if(many)h+='<button data-b="'+(g?'ungroup':'group')+'">'+(g?'Ungroup':'Group')+'</button>';
  if(one.k==='door'&&!many)h+='<button data-b="flip">Flip</button>';else if(s.some(function(e){return e.wi==null&&(e.k==='item'||e.k==='text')}))h+='<button data-b="turn">Turn</button>';
  if(!many&&hasSecs(one)&&!one.lock)h+='<span class="ms"><button data-b="secless" aria-label="One less">−</button><b>'+secWord(one,secN(one,'w'))+'</b><button data-b="secmore" aria-label="One more">+</button></span>';
  h+='<button data-b="copy">Copy</button><button data-b="del">Delete</button>';if(m.innerHTML!==h)m.innerHTML=h;m.className='on';if(!many&&E.hold&&E.hold.id===one.id&&Date.now()-E.hold.t<2500)return;var w=m.offsetWidth;m.style.left=Math.max(4,Math.min(stage.clientWidth-w-4,x-w/2))+'px';m.style.top=y+'px'}
 function act(a){var s=S();if(!s.length)return;
  if(a==='edit')return openBox(true);if(a==='open'){var ar=s.filter(function(e){return e.k==='area'})[0];return ar&&focus(ar.id)}
  if(a==='del'){var ids=E.sel;room.els=room.els.filter(function(e){return ids.indexOf(e.id)<0||e.lock});var left=S().length;E.sel=[];closeBox();commit('Delete '+what(s));return toast(left?'Locked things stay. Unlock them first.':'Deleted '+what(s),'Undo',undo)}
  if(a==='turn'){turn(s,90);commit('Turn '+what(s))}
  if(a==='secless'||a==='secmore'){E.hold={id:s[0].id,t:Date.now()};return secs(s[0],'w',secN(s[0],'w')+(a==='secmore'?1:-1))}
  if(a==='flip'){var d=s[0];if(!d.flip)d.flip=1;else{delete d.flip;if(d.out)delete d.out;else d.out=1}commit('Flip door')}
  if(a==='group'){var g=group(s);if(!g)return toast(s.length===1&&s[0].k==='area'?'Nothing is in this space yet. Add items first.':'Pick at least two things to group.');E.sel=idsOf(g.els);E.multi=false;hint();commit('Group');toast('Grouped. Drag any piece to move it all. Double-tap a piece to work on just that one.'+(g.fixed?' Doors, windows and outlets stay put.':''),'Undo',undo)}
  if(a==='ungroup'){if(!ungroup(s))return toast('That is not in a group.');commit('Ungroup');toast('Ungrouped','Undo',undo)}
  if(a==='leave'){var lg=gof(s[0]);setLv(s[0],lv(s[0]).filter(function(x){return x!==lg}));commit('Take out of group')}
  if(a==='copy')paste(s,12,12,'Copy '+what(s));
  boxDraw()}
 /* sections: the count changes the size, using the size of one section */
 function secs(e,ax,n,each){if(!(n>=1))return boxDraw();if(n>SECMAX)toast('The most is '+SECMAX+'.');var ok=setSecs(room,e,ax,n,each);commit('Change to '+(ax==='d'?secN(e,'d')+' squares down':secWord(e,secN(e,'w'))));boxDraw();if(!ok)toast('That is '+ft(ax==='d'?e.d:e.w)+(ax==='d'?' long':' wide')+', which does not fit there.','Undo',undo)}
 function secRow(e,ax,l){return '<div class="row2"><div><label>'+l+'</label><span class="stp secs"><button data-x="sec-'+ax+'" aria-label="One less">−</button><input data-f="sn'+ax+'" value="'+secN(e,ax)+'" inputmode="numeric" aria-label="'+l+'"><button data-x="sec+'+ax+'" aria-label="One more">+</button></span></div><div>'+row('Size of each',inp('se'+ax,inch(secNow(e,ax))))+'</div></div>'}
 function secBox(e){if(!hasSecs(e))return '';var rug=e.s==='ruggrid',b=e.b&&bankItem(e.b);return secRow(e,'w',rug?'Squares across':e.s==='tub'?'Tubs':'Sections across')+(rug?secRow(e,'d','Squares down'):'')+'<label class="ck"><input type="checkbox" data-x="secdrag" '+(e.stretch?'':'checked')+'> Dragging a side adds or removes '+(rug?'squares':SEC[e.s][1])+'</label>'+(scaled(e)?'<p class="meta">Worked out from the '+(rug?secN(b,'w')+' x '+secN(b,'d')+' square':secN(b,'w')+' '+SEC[b.s][0])+' one, which is '+inch(b.w)+' x '+inch(b.d)+' in. Check the real size before you buy.</p>':'')}
 function what(s){return s.length===1?(nameOf(s[0])||'item'):s.length+' things'}
 function turn(s,deg){if(s.length===1){var e=s[0];if(e.wi==null&&!e.pts)e.r=((e.r||0)+deg)%360;else if(e.k==='area'||e.k==='line')spin(s,deg);return}spin(s,deg)}
 function spin(s,deg){var b=boxOf(s),cx=b.x+b.w/2,cy=b.y+b.h/2,a=deg*Math.PI/180,c=Math.cos(a),n=Math.sin(a);function R(x,y){return [r1(cx+(x-cx)*c-(y-cy)*n),r1(cy+(x-cx)*n+(y-cy)*c)]}s.forEach(function(e){if(e.wi!=null)return;if(e.k==='line'||e.k==='area')e.pts=e.pts.map(function(p){return R(p[0],p[1])});else{var q=R(e.x,e.y);e.x=q[0];e.y=q[1];e.r=((e.r||0)+deg)%360}})}
 function shift(e,dx,dy){if(e.k==='line'||e.k==='area')e.pts=e.pts.map(function(p){return [p[0]+dx,p[1]+dy]});else{e.x+=dx;e.y+=dy}}
 function paste(list,dx,dy,lbl){var gm={},out=list.map(function(e){var c=clone(e);c.id=uid('e');var fl=E.focus?lv(el(E.focus)):[];setLv(c,lv(c).filter(function(g){return list.length>1||fl.indexOf(g)>=0}).map(function(g){return fl.indexOf(g)>=0?g:gm[g]||(gm[g]=uid('g'))}));delete c.lock;if(c.wi!=null){c.wf+=c.w+6;onWall(room,c)}else shift(c,dx,dy);return c});room.els=room.els.concat(out);E.sel=out.map(function(e){return e.id});commit(lbl||'Paste')}
 /* ---- adding ---- */
 E.add=function(b,at){var e=fromBank(b),c=at||center();if(e.wi!=null){var n=nearWall(room.poly,c[0],c[1]);e.wi=n.i;e.wf=n.t;onWall(room,e);if(!at){var g=0;while(g++<30&&room.els.some(function(q){return q.wi===e.wi&&Math.abs(q.wf-e.wf)<(q.w+e.w)/2})){e.wf+=12;var o=e.wf;onWall(room,e);if(e.wf<o){e.wi=(e.wi+1)%room.poly.length;e.wf=0;onWall(room,e)}}}}
  else{e.x=snap(c[0]);e.y=snap(c[1]);if(!at){var k=0;while(k++<24&&room.els.some(function(q){return q.k==='item'&&Math.abs(q.x-e.x)<5&&Math.abs(q.y-e.y)<5})){e.x+=10;e.y+=10}}}
  if(E.focus&&e.wi==null)setLv(e,lv(el(E.focus)));
  room.els.push(e);E.sel=[e.id];setTool('select');commit('Add '+b.n);boxDraw();if(innerWidth<=820)$('#side').classList.remove('open')};
 E.dropAt=function(b,ev){var r=cv.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)return false;E.add(b,W(ev));return true};
 var HINT={pan:'Drag anywhere, even on top of furniture, to move the view. Nothing in the room will move.',text:'Tap where the words should go.',measure:'Drag from one spot to another to measure.',wall:'Tap each corner of the wall or divider. Tap Done when finished.',bound:'Tap each point of the boundary, like floor tape. Tap Done when finished.',area:'Drag a box for the space, or tap each corner and then tap Done.',cord:'Tap the outlet, then each bend, then what it plugs into. Tap Done.',net:'Tap the jack, then each bend, then what it plugs into. Tap Done.',shape:'Tap each corner of your shape, or drag a box. Tap Done.'};
 function setTool(t){E.tool=t;E.draft=null;if(t!=='select'){E.sel=[];closeBox();E.walls=false}cv.dataset.tool=t;hint();btns();render()}
 function hint(){cv.classList.toggle('multi',!!E.multi);var t=E.walls?'Drag a whole wall or a corner. Double-tap a wall to add a corner, or double-tap a corner to remove it. Tap a wall’s length to type the exact size.':E.multi?'Tap each thing to add it to the selection, or drag a box around them. Then tap Group to keep them together.':HINT[E.tool]||'';$('#hint').innerHTML=t?'<span>'+t+'</span>'+(E.draft&&E.draft.pts.length?'<button data-a="draftback">Back one</button>':'')+'<button data-a="done" class="pri">Done</button>':'';$('#hint').className=t?'on':''}
 function ortho(p,q,ev,px){if(px){if(Math.abs(q[0]-p[0])*E.V.z<9)return [p[0],q[1]];if(Math.abs(q[1]-p[1])*E.V.z<9)return [q[0],p[1]];return q}var dx=q[0]-p[0],dy=q[1]-p[1],a=Math.atan2(dy,dx)*180/Math.PI,n=Math.round(a/45)*45,L=Math.hypot(dx,dy);if(Math.abs(a-n)<(ev&&ev.shiftKey?23:7)){if(n%90===0)return n%180===0?[q[0],p[1]]:[p[0],q[1]];var k=Math.max(Math.abs(dx),Math.abs(dy));return [p[0]+k*Math.sign(dx),p[1]+k*Math.sign(dy)]}return q}
 function ptSnap(p){var best=null,z=E.V.z;if(E.tool==='cord'||E.tool==='net')room.els.forEach(function(e){if(FEAT[e.k]&&e.k!=='door'&&e.k!=='window'){var q=loc2w(e,0,e.k==='flooroutlet'?0:3),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d*z<18&&(!best||d<best.d))best={d:d,p:q}}});if(best)return best.p;var n=nearWall(room.poly,p[0],p[1]);if(n.dist*z<9)return [r1(n.s.a[0]+n.s.ux*n.t),r1(n.s.a[1]+n.s.uy*n.t)];return [snap(p[0]),snap(p[1])]}
 function finish(){var d=E.draft,t=E.tool;if(!d||!(d.rect||d.pts.length)){E.walls=false;E.multi=false;return setTool('select')}
  var p=d.rect?[[d.rect[0],d.rect[1]],[d.rect[2],d.rect[1]],[d.rect[2],d.rect[3]],[d.rect[0],d.rect[3]]]:d.pts,e;E.draft=null;
  p=p.filter(function(q,i){return !i||Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])>.5});
  if(p.length<(t==='area'||t==='shape'?3:2)){setTool('select');return}
  if(t==='area'){var cs=['#4f9fd6','#4fb39a','#ef7b5c','#e0a92e','#8a6fc0','#5a9e4b'],n=room.els.filter(function(x){return x.k==='area'}).length;e={id:uid('a'),k:'area',n:'Space '+(n+1),c:cs[n%6],pts:p.map(function(q){return q.map(r1)}),note:'',mats:[]}}
  else if(t==='shape'){var b=bnd(p);if(b.w<1||b.h<1)return setTool('select');e={id:uid('e'),k:'item',s:'poly',n:'My shape',w:r1(b.w),d:r1(b.h),h:30,c:'#e2b981',r:0,x:r1(b.x+b.w/2),y:r1(b.y+b.h/2),pts:p.map(function(q){return [(q[0]-b.x)/b.w-.5,(q[1]-b.y)/b.h-.5]})}}
  else e={id:uid('l'),k:'line',sub:t,n:'',c:LINE[t][1],pts:p.map(function(q){return q.map(r1)}),note:''};
  room.els.push(e);setTool('select');E.sel=[e.id];commit('Draw '+(t==='area'?'space':t==='shape'?'shape':LINE[t][0].toLowerCase()));openBox();if(t==='area'||t==='shape')rename(e)}
 /* ---- pointer ---- */
 var ptr={},pinch=null,drag=null,lastTap=null;
 cv.addEventListener('pointerdown',function(ev){
  if(ev.button===2)return;E.touch=ev.pointerType==='touch';ptr[ev.pointerId]=[ev.clientX,ev.clientY];closeMenu();if(document.activeElement&&document.activeElement!==cv&&document.activeElement.blur)document.activeElement.blur();cv.focus({preventScroll:true});
  var ids=Object.keys(ptr);if(ids.length===2){cancelDrag();var a=ptr[ids[0]],b=ptr[ids[1]];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2};return}
  try{cv.setPointerCapture(ev.pointerId)}catch(x){}
  var w=W(ev),t=ev.target,q=function(a){var n=t.closest&&t.closest('['+a+']');return n&&cv.contains(n)?n:null},n;
  function start(o){drag=Object.assign({sx:ev.clientX,sy:ev.clientY,w:w,snap0:JSON.stringify(room),moved:false},o)}
  if(E.tool==='pan'||E.space||ev.button===1)return start({t:'pan',v:clone(E.V)});
  if(E.tool==='measure'){var p=ptSnap(w);E.draft={pts:[p],cur:p};return start({t:'measure'})}
  if(E.tool==='text')return start({t:'text'});
  if(E.tool!=='select'){return start({t:'draw'})}
  if(E.walls){if(n=q('data-corner'))return start({t:'corner',i:+n.dataset.corner});if(n=q('data-side'))return start({t:'side',i:+n.dataset.side,wall:1});if(n=q('data-wall'))return start({t:'wlen',i:+n.dataset.wall});return start({t:'pan',v:clone(E.V)})}
  if(n=q('data-wall'))return start({t:'wlen',i:+n.dataset.wall});
  if(n=q('data-h'))return start({t:n.dataset.h==='rot'?'rot':n.dataset.h==='tx'?'tx':'size',h:n.dataset.h,e0:clone(S()[0])});
  if(n=q('data-pt'))return start({t:'pt',i:+n.dataset.pt});
  if(n=q('data-side'))return start({t:'side',i:+n.dataset.side});
  if(n=q('data-pmid'))return start({t:'pmid',i:+n.dataset.pmid});
  var g=q('data-id')||q('data-lb');if(g){var i=g.dataset.id||g.dataset.lb,e=el(i);if(e){var was=E.sel.indexOf(i)>=0,mate=idsOf(mates(e));
    if(E.focus===i&&!g.dataset.lb){return start(boxing(ev)?{t:'band'}:{t:'pan',v:clone(E.V),tap:i})}
    return start({t:'move',i:i,was:was,mate:mate,add:ev.shiftKey||ev.metaKey||ev.ctrlKey||E.multi,lb:!!g.dataset.lb})}}
  start(boxing(ev)?{t:'band'}:{t:'pan',v:clone(E.V),clear:1})});
 function boxing(ev){return E.multi||(ev.shiftKey&&!E.touch)}
 function cancelDrag(){if(drag&&drag.moved&&drag.t!=='pan'&&drag.t!=='band'&&drag.t!=='measure'&&drag.t!=='draw'){var o=JSON.parse(drag.snap0);room.els=o.els;room.poly=o.poly}drag=null;cv.classList.remove('panning');E.drag=null;E.band=null;E.guides=null;render()}
 cv.addEventListener('pointermove',function(ev){
  if(ptr[ev.pointerId])ptr[ev.pointerId]=[ev.clientX,ev.clientY];
  if(pinch){var ids=Object.keys(ptr);if(ids.length<2)return;var a=ptr[ids[0]],b=ptr[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,r=cv.getBoundingClientRect();E.V.x-=(x-pinch.x)/E.V.z;E.V.y-=(y-pinch.y)/E.V.z;zoom(d/pinch.d,x-r.left,y-r.top);pinch={d:d,x:x,y:y};return}
  var w=W(ev);
  if(!drag){if(E.draft&&E.draft.pts.length&&E.tool!=='measure'){E.draft.cur=ortho(E.draft.pts[E.draft.pts.length-1],ptSnap(w),ev);render()}return}
  var dx=ev.clientX-drag.sx,dy=ev.clientY-drag.sy;if(!drag.moved&&Math.hypot(dx,dy)<(E.touch?8:4))return;
  if(!drag.moved){drag.moved=true;if(drag.t==='move'){if(E.touch&&!drag.was&&!drag.add){drag.t='pan';drag.v=clone(E.V)}else{if(!drag.was)E.sel=drag.add?E.sel.concat(drag.mate):drag.mate;begin()}}
   if(drag.t==='wlen'){drag.t='pan';drag.v=clone(E.V)}
   if(drag.t==='side')sideStart();
   if(drag.t==='pmid'){var e=S()[0],p=e.pts[drag.i],q=e.pts[(drag.i+1)%e.pts.length];e.pts.splice(drag.i+1,0,[(p[0]+q[0])/2,(p[1]+q[1])/2]);drag.i++;drag.t='pt'}
   if(drag.t==='corner')drag.fr=room.els.filter(function(e){return e.wi!=null}).map(function(e){return [e,e.wf/seg(room.poly,e.wi).L]})}
  E.drag=drag.t;E.guides=null;
  if(drag.t==='pan'){cv.classList.add('panning');E.V.x=drag.v.x-dx/E.V.z;E.V.y=drag.v.y-dy/E.V.z}
  else if(drag.t==='band')E.band=[drag.w[0],drag.w[1],w[0],w[1]];
  else if(drag.t==='measure')E.draft.cur=ortho(E.draft.pts[0],ptSnap(w),ev);
  else if(drag.t==='draw'){var s0=ptSnap(drag.w),s1=ptSnap(w);if(!E.draft||!E.draft.pts.length||E.draft.free){if(E.tool==='area'||E.tool==='shape')E.draft={pts:[],rect:[Math.min(s0[0],s1[0]),Math.min(s0[1],s1[1]),Math.max(s0[0],s1[0]),Math.max(s0[1],s1[1])],free:1};else E.draft={pts:[s0],cur:ortho(s0,s1,ev),free:1}}else E.draft.cur=ortho(E.draft.pts[E.draft.pts.length-1],s1,ev)}
  else if(drag.t==='move')moveTo(w[0]-drag.w[0],w[1]-drag.w[1],ev);
  else if(drag.t==='size')sizeTo(w,ev);
  else if(drag.t==='tx'){var tx=S()[0];tx.fs=Math.max(2,Math.min(80,drag.e0.fs*Math.hypot(w[0]-tx.x,w[1]-tx.y)/Math.hypot(drag.w[0]-tx.x,drag.w[1]-tx.y)))}
  else if(drag.t==='rot'){var o=S()[0],an=Math.atan2(w[1]-o.y,w[0]-o.x)*180/Math.PI+90;o.r=((ev.altKey?Math.round(an):Math.round(an/15)*15)%360+360)%360}
  else if(drag.t==='pt'){var l=S()[0],i=drag.i,pv=l.pts[i?i-1:(l.k==='area'?l.pts.length-1:1)],nx=l.pts[(i+1)%l.pts.length],np=ptSnap(w);if(pv)np=ortho(pv,np,ev,1);if(l.k==='area'||i<l.pts.length-1)np=ortho(nx,np,ev,1);l.pts[i]=np}
  else if(drag.t==='side')sideTo(w,ev);
  else if(drag.t==='corner'){var c=[snap(w[0]),snap(w[1])],N=room.poly.length;c=ortho(room.poly[(drag.i+N-1)%N],c,ev,1);c=ortho(room.poly[(drag.i+1)%N],c,ev,1);room.poly[drag.i]=c;drag.fr.forEach(function(f){f[0].wf=f[1]*seg(room.poly,f[0].wi).L;onWall(room,f[0])})}
  render()});
 function begin(){var s=S().filter(function(e){return !e.lock}),set={};s.forEach(function(e){set[e.id]=1});if(DB.prefs.carry!==0)carry(s).forEach(function(e){if(!set[e.id]&&!e.lock){set[e.id]=1;s.push(e)}});drag.items=s.map(function(e){return {e:e,o:clone(e)}});var f=drag.items.filter(function(i){return i.e.wi==null});drag.box=f.length?boxOf(f.map(function(i){return i.o})):null;
  drag.edges={x:[],y:[]};room.poly.forEach(function(_,i){var g=seg(room.poly,i);if(Math.abs(g.ux)<.01)drag.edges.x.push(g.a[0]);if(Math.abs(g.uy)<.01)drag.edges.y.push(g.a[1])});room.els.forEach(function(e){if(!set[e.id]&&e.k==='item'&&(e.r||0)%90===0){var b=box(e);drag.edges.x.push(b.x,b.x1,b.x+b.w/2);drag.edges.y.push(b.y,b.y1,b.y+b.h/2)}})}
 function moveTo(dx,dy,ev){
  var z=E.V.z,b=drag.box;E.guides=[];
  if(b&&!ev.altKey){var bx=null,by=null,gx=DB.prefs.snap;function near(list,pts,d){var r=null;pts.forEach(function(p){list.forEach(function(v){var q=v-(p+d);if(Math.abs(q)*z<7&&(!r||Math.abs(q)<Math.abs(r.q)))r={q:q,v:v}})});return r}
   bx=near(drag.edges.x,[b.x,b.x1,b.x+b.w/2],dx);by=near(drag.edges.y,[b.y,b.y1,b.y+b.h/2],dy);
   if(bx){dx+=bx.q;E.guides.push(bx.v+' '+(E.V.y)+'V'+(E.V.y+stage.clientHeight/z))}else if(gx)dx=snap(b.x+dx)-b.x;
   if(by){dy+=by.q;E.guides.push(E.V.x+' '+by.v+'H'+(E.V.x+stage.clientWidth/z))}else if(gx)dy=snap(b.y+dy)-b.y}
  drag.items.forEach(function(i){var e=i.e,o=i.o;if(e.wi!=null){var n=nearWall(room.poly,o.x+dx,o.y+dy);e.wi=n.i;e.wf=snap(n.t);onWall(room,e)}else if(o.pts&&(e.k==='line'||e.k==='area'))e.pts=o.pts.map(function(p){return [r1(p[0]+dx),r1(p[1]+dy)]});else{e.x=r1(o.x+dx);e.y=r1(o.y+dy)}})}
 /* drag a whole side of a space or the room. The sides next to it stretch, and their angles stay the same. */
 function sideStart(){var pl=drag.wall?room.poly:S()[0].pts,i=drag.i;
  function flat(a,b){var g=seg(pl,a),h=seg(pl,b);return Math.abs(g.ux*h.uy-g.uy*h.ux)<.02}
  /* a side that runs straight into the next one steps in or out, like an alcove */
  var N=pl.length,pre=flat(i,(i+N-1)%N),post=flat(i,(i+1)%N),add=0;
  if(post)pl.splice(i+1,0,pl[(i+1)%N].slice());if(pre){pl.splice(i,0,pl[i].slice());i++;add=1}
  if(drag.wall&&(pre||post))room.els.forEach(function(e){if(e.wi==null)return;if(e.wi>drag.i)e.wi+=(pre?1:0)+(post?1:0);else if(e.wi===drag.i)e.wi+=add});
  drag.i=i;N=pl.length;drag.o=clone(pl);var g=seg(pl,i);drag.n=[-g.uy,g.ux];
  function dir(k,sg){var a=pl[k%N],b=pl[(k+1)%N],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.01)return drag.n;var u=[(b[0]-a[0])/L,(b[1]-a[1])/L],d=u[0]*drag.n[0]+u[1]*drag.n[1];return Math.abs(d)<.2?drag.n:[u[0]/d,u[1]/d]}
  drag.da=dir(i+N-1);drag.db=dir(i+1);drag.near=[];
  if(!drag.wall){if(Math.abs(g.ux)<.01||Math.abs(g.uy)<.01){var ax=Math.abs(g.ux)<.01?0:1;room.poly.concat.apply(room.poly,room.els.filter(function(e){return e.k==='area'&&e!==S()[0]}).map(function(e){return e.pts})).forEach(function(p){drag.near.push(p[ax]*drag.n[ax])})}}
  else drag.fr=room.els.filter(function(e){return e.wi!=null}).map(function(e){return [e,e.wf,seg(pl,e.wi).L]})}
 function sideTo(w,ev){var n=drag.n,o=drag.o,N=o.length,i=drag.i,j=(i+1)%N,base=o[i][0]*n[0]+o[i][1]*n[1],off=(w[0]-drag.w[0])*n[0]+(w[1]-drag.w[1])*n[1],hit=null;
  if(!ev.altKey){drag.near.forEach(function(v){var q=v-base-off;if(Math.abs(q)*E.V.z<8&&(hit==null||Math.abs(q)<Math.abs(hit)))hit=q});off=hit!=null?off+hit:snap(base+off)-base}
  var p=clone(o);p[i]=[r1(o[i][0]+drag.da[0]*off),r1(o[i][1]+drag.da[1]*off)];p[j]=[r1(o[j][0]+drag.db[0]*off),r1(o[j][1]+drag.db[1]*off)];
  /* stop before the shape folds over itself */
  var min=drag.wall?12:3;for(var k=0;k<3;k++){var a=(i+N-1+k)%N,b=(a+1)%N,ox=o[b][0]-o[a][0],oy=o[b][1]-o[a][1],L=Math.hypot(ox,oy);if(L<.01)continue;if(((p[b][0]-p[a][0])*ox+(p[b][1]-p[a][1])*oy)/L<Math.min(min,L))return}
  if(crosses(p))return;
  if(drag.wall){room.poly=p;drag.fr.forEach(function(f){var e=f[0];e.wf=e.wi===(i+1)%N?seg(p,e.wi).L-(f[2]-f[1]):f[1];onWall(room,e)})}else S()[0].pts=p}
 function crosses(p){function t(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}for(var a=0;a<p.length;a++)for(var b=a+2;b<p.length;b++){if(!a&&b===p.length-1)continue;var A=p[a],B=p[a+1],C=p[b],D=p[(b+1)%p.length];if(t(A,B,C)*t(A,B,D)<0&&t(C,D,A)*t(C,D,B)<0)return true}return false}
 function tidy(p){return p.filter(function(q,i){var a=p[(i+p.length-1)%p.length];return Math.hypot(q[0]-a[0],q[1]-a[1])>.1})}
 function sizeTo(w,ev){
  var e=S()[0],o=drag.e0,h=HANDLES.filter(function(x){return x[0]===drag.h})[0];
  if(e.wi!=null){if(h[2]===1){var l0=w2loc(o,w[0],w[1]);e.d=Math.max(1,snap(l0[1]+o.d/2));onWall(room,e);return}var g=seg(room.poly,e.wi),t=(w[0]-g.a[0])*g.ux+(w[1]-g.a[1])*g.uy,fix=o.wf-h[1]*o.w/2,nw=Math.max(6,snap(Math.abs(t-fix)));if((t-fix)*h[1]<6)nw=6;var mx=h[1]>0?g.L-fix:fix;nw=Math.min(nw,mx);if(hasSecs(o))nw=dragSecs(e,o,'w',nw,mx);e.w=nw;e.wf=fix+h[1]*nw/2;onWall(room,e);return}
  var l=w2loc(o,w[0],w[1]),nw2=o.w,nd=o.d;if(h[1])nw2=Math.max(1,snap(h[1]*l[0]+o.w/2));if(h[2])nd=Math.max(1,snap(h[2]*l[1]+o.d/2));if(ev.shiftKey&&h[1]&&h[2]){var k=Math.max(nw2/o.w,nd/o.d);nw2=o.w*k;nd=o.d*k}
  if(h[1]&&hasSecs(o))nw2=dragSecs(e,o,'w',nw2);if(h[2]&&hasSecs(o,'d'))nd=dragSecs(e,o,'d',nd);
  e.w=nw2;e.d=nd;var c=loc2w(o,h[1]*(nw2-o.w)/2,h[2]*(nd-o.d)/2);e.x=r1(c[0]);e.y=r1(c[1])}
 function up(ev){
  delete ptr[ev.pointerId];if(pinch){if(Object.keys(ptr).length<2)pinch=null;return}if(!drag)return;var d=drag,w=W(ev);drag=null;cv.classList.remove('panning');E.drag=null;E.guides=null;
  if(!d.moved){tap(d,w,ev);return}
  if(d.t==='band'){var q=E.band;E.band=null;var x0=Math.min(q[0],q[2]),x1=Math.max(q[0],q[2]),y0=Math.min(q[1],q[3]),y1=Math.max(q[1],q[3]),hit=room.els.filter(function(e){if(e.id===E.focus)return false;var b=box(e);if(e.k==='area')return b.x>=x0&&b.x1<=x1&&b.y>=y0&&b.y1<=y1;var m=mid(e);return m[0]>x0&&m[0]<x1&&m[1]>y0&&m[1]<y1}),all=[];hit.forEach(function(e){mates(e).forEach(function(x){if(all.indexOf(x.id)<0)all.push(x.id)})});hit=all;E.sel=(ev.shiftKey||E.multi)?E.sel.concat(hit.filter(function(i){return E.sel.indexOf(i)<0})):hit;boxDraw();render();return}
  if(d.t==='draw'){if(E.draft&&E.draft.free){finish()}else if(E.draft&&E.draft.cur){E.draft.pts.push(E.draft.cur);hint()}render();return}
  if(d.t==='corner'){if(area2(room.poly)<0){room.poly.reverse();rehome(room)}commit('Move room corner')}
  else if(d.t==='side'){if(d.wall){var tp=tidy(room.poly);if(tp.length!==room.poly.length){room.poly=tp;rehome(room)}commit('Move wall')}else{S()[0].pts=tidy(S()[0].pts);commit('Resize '+what(S()))}}
  else if(d.t==='move')commit('Move '+what(S()));else if(d.t==='size'||d.t==='tx')commit('Resize '+what(S()));else if(d.t==='rot')commit('Turn '+what(S()));else if(d.t==='pt')commit('Reshape '+what(S()));
  boxDraw();render()}
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(ev){delete ptr[ev.pointerId];pinch=null;cancelDrag()});
 function tap(d,w,ev){
  var now=Date.now(),was=lastTap&&lastTap.side,dbl=lastTap&&now-lastTap.t<380&&Math.hypot(ev.clientX-lastTap.x,ev.clientY-lastTap.y)<16;lastTap=dbl?null:{side:d.t==='side',t:now,x:ev.clientX,y:ev.clientY};
  if(d.t==='text'){var e={id:uid('t'),k:'text',n:'Text',x:snap(w[0]),y:snap(w[1]),r:0,fs:Math.max(5,Math.min(14,20/E.V.z)),c:'#1d2622',s:'table',w:10,d:10,h:0};room.els.push(e);setTool('select');E.sel=[e.id];commit('Add text');return rename(e)}
  if(d.t==='draw'){var p=ptSnap(w),D=E.draft;if(!D||!D.pts.length){E.draft={pts:[p],cur:p}}else{p=ortho(D.pts[D.pts.length-1],p,ev);if(dbl||(D.pts.length>2&&Math.hypot(p[0]-D.pts[0][0],p[1]-D.pts[0][1])*E.V.z<14&&(E.tool==='area'||E.tool==='shape')))return finish();D.pts.push(p)}hint();render();return}
  if(d.t==='wlen')return wallLen(d.i);
  if(d.t==='corner'&&dbl){if(room.poly.length>3){room.poly.splice(d.i,1);rehome(room);commit('Remove room corner')}else toast('A room needs at least 3 corners.');return}
  if(d.t==='side'){if(!dbl||!was)return;var sp=d.wall?room.poly:S()[0].pts,g=seg(sp,d.i),at=Math.max(1,Math.min(g.L-1,snap((d.w[0]-g.a[0])*g.ux+(d.w[1]-g.a[1])*g.uy)));sp.splice(d.i+1,0,[r1(g.a[0]+g.ux*at),r1(g.a[1]+g.uy*at)]);if(d.wall)rehome(room);commit('Add corner');return boxDraw()}
  if(d.t==='pt'&&dbl){var l=S()[0];if(l.pts.length>(l.k==='area'?3:2)){l.pts.splice(d.i,1);commit('Remove point')}return}
  if(d.t==='pmid'){var L=S()[0],a=L.pts[d.i],b=L.pts[(d.i+1)%L.pts.length];L.pts.splice(d.i+1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);return commit('Add point')}
  if(d.t==='move'){var e2=el(d.i);if(d.add){E.sel=d.was?E.sel.filter(function(i){return d.mate.indexOf(i)<0}):E.sel.concat(d.mate)}
   else if(dbl&&d.lb&&e2.k==='area'){E.sel=[d.i];boxDraw();render();return rename(e2)}
   else if(dbl&&e2.g&&E.sel.length>1){E.sel=[d.i]}else if((d.was&&d.lb&&E.sel.length===1)||(dbl&&d.was)){render();return rename(e2)}else if(!(d.was&&E.sel.length===d.mate.length))E.sel=d.mate;
   if(!d.was&&!d.add&&E.sel.length===1&&d.lb&&e2.k==='area'){}boxDraw();return render()}
  if(d.t==='band'||d.clear||d.t==='pan'){if(E.tool==='select'&&!E.multi){E.sel=E.focus?[E.focus]:[];if(!E.focus)closeBox();else boxDraw()}render()}}
 cv.addEventListener('wheel',function(ev){ev.preventDefault();var b=cv.getBoundingClientRect();if(ev.ctrlKey||ev.metaKey)zoom(Math.exp(-ev.deltaY*(ev.ctrlKey&&Math.abs(ev.deltaY)<40?.012:.002)),ev.clientX-b.left,ev.clientY-b.top);else{E.V.x+=ev.deltaX/E.V.z;E.V.y+=ev.deltaY/E.V.z;render()}},{passive:false});
 /* ---- type right on the plan ---- */
 function inline(x,y,val,multi,done){var t=document.createElement('textarea');t.className='inl';t.value=val;t.rows=multi?Math.max(1,val.split('\n').length):1;stage.appendChild(t);var w=Math.max(120,Math.min(280,val.length*9+40));t.style.width=w+'px';t.style.left=Math.max(4,Math.min(stage.clientWidth-w-4,(x-E.V.x)*E.V.z-w/2))+'px';t.style.top=Math.max(4,(y-E.V.y)*E.V.z-18)+'px';t.focus();t.select();var ok=false;function end(keep){if(ok)return;ok=true;var v=t.value;t.remove();done(keep?v:null)}t.oninput=function(){t.rows=t.value.split('\n').length};t.onblur=function(){end(true)};t.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Escape'||(ev.key==='Enter'&&!multi)){ev.preventDefault();end(true)}}}
 function rename(e){var m=mid(e);if(e.k==='area'){var b=bnd(e.pts);m=[b.x+60/E.V.z,b.y]}inline(m[0],m[1],nameOf(e),true,function(v){if(v==null)return;v=v.replace(/\s+$/,'');if(v!==nameOf(e)){e.n=v;commit('Rename to '+v.split('\n')[0])}if(E.focus===e.id)focus(e.id);boxDraw();render()})}
 function wallLen(i){var g=seg(room.poly,i);inline((g.a[0]+g.b[0])/2+g.uy*(10+13/E.V.z),(g.a[1]+g.b[1])/2-g.ux*(10+13/E.V.z),ft(g.L).replace('½','.5').replace('¼','.25').replace('¾','.75'),false,function(v){var L=v&&parseLen(v,true);if(!L)return v&&toast('Type a length like 24\' 6" or 24.5 ft.');if(L<12||L>3000)return toast('That length is too small or too big for a room.');if(Math.abs(L-g.L)<.2)return;
   var N=room.poly.length,dx=g.ux*(L-g.L),dy=g.uy*(L-g.L),a=(i+1)%N,b=(i+2)%N,n=seg(room.poly,a),sq=Math.abs(n.ux*g.ux+n.uy*g.uy)<.02;var old=clone(room.poly);room.poly[a]=[r1(room.poly[a][0]+dx),r1(room.poly[a][1]+dy)];if(sq&&N>3)room.poly[b]=[r1(room.poly[b][0]+dx),r1(room.poly[b][1]+dy)];
   if(area2(room.poly)<=0){room.poly=old;return toast('That length would fold the room over itself.')}
   var fr=room.els.filter(function(e){return e.wi!=null});fr.forEach(function(e){var s0=seg(old,e.wi);e.wf=e.wf/s0.L*seg(room.poly,e.wi).L;onWall(room,e)});commit('Set wall to '+ft(L));fit()})}
 /* ---- edit box: one at a time ---- */
 var fb=null;
 function closeBox(){if(fb){fb.remove();fb=null}}
 function openBox(force){if(!S().length)return;if(!fb){fb=document.createElement('div');fb.className='float';stage.appendChild(fb);var p=DB.prefs.box||{};if(innerWidth>820){fb.style.left=Math.max(6,Math.min(stage.clientWidth-326,p.x!=null?p.x:stage.clientWidth-336))+'px';fb.style.top=Math.max(6,Math.min(stage.clientHeight-120,p.y!=null?p.y:12))+'px'}else fb.classList.add('dock')}fb.classList.toggle('small',!!(DB.prefs.box||{}).small&&!force);if(force&&DB.prefs.box)DB.prefs.box.small=0;boxDraw()}
 function row(l,h){return '<label>'+l+'</label>'+h}
 function inp(k,v,a){return '<input data-f="'+k+'" value="'+esc(v)+'" '+(a||'')+'>'}
 var COL=['#e2b981','#c98f56','#f7f7f2','#c9ced6','#7fb4d9','#4f9fd6','#7ecbb8','#4fb39a','#a4cf86','#f7d56a','#ef8a78','#b9a3dd'];
 function areaSize(a){var b=bnd(a.pts);return ft(b.w)+' x '+ft(b.h)+', '+Math.round(Math.abs(area2(a.pts))/144)+' sq ft'}
 function boxDraw(){
  if(!fb)return;var s=S();if(!s.length)return closeBox();var e=s[0],many=s.length>1,h='',keep=$('.fb',fb),sc=keep?keep.scrollTop:0;
  if(many){h='<p class="meta">'+s.length+' things picked. Drag any one to move them all.</p><label>Line up</label><div class="bar">'+[['l','Left'],['cx','Centers'],['r','Right'],['t','Tops'],['cy','Middles'],['b','Bottoms'],['dx','Space across'],['dy','Space down']].map(function(a){return '<button data-al="'+a[0]+'">'+a[1]+'</button>'}).join('')+'</div>'+row('Color',sw(null))+'<div class="bar"><button data-b="group">Group</button><button data-b="ungroup">Ungroup</button><button data-x="lock">'+(e.lock?'Unlock':'Lock')+'</button><button data-x="zone">Make a space around these</button></div>'}
  else if(e.k==='area'){var inside=room.els.filter(function(x){return inArea(e,x)&&x.k!=='text'}),b=bnd(e.pts),rect=e.pts.length===4&&e.pts.every(function(p){return (p[0]===b.x||p[0]===b.x1)&&(p[1]===b.y||p[1]===b.y1)});
   h=row('Name',ta('n',e.n,1))+'<p class="meta">'+areaSize(e)+'. Drag a whole side or a corner to resize. Double-tap a side to add a corner.</p>'+(rect?'<div class="row2"><div>'+row('Side to side',inp('aw',ft(b.w)))+'</div><div>'+row('Front to back',inp('ah',ft(b.h)))+'</div></div>':'')+(E.focus===e.id?'':'<div class="bar"><button data-b="open" class="pri">Open this space</button>'+(mates(e).length>1?'<button data-b="ungroup">Ungroup</button>':'<button data-b="group">Group with everything in it</button>')+'</div>')+
   '<label>In this space</label>'+(inside.length?'<ul class="ins">'+tally(inside).map(function(t){return '<li><button class="link" data-pick="'+t.ids[0]+'">'+esc(t.n)+'</button>'+(t.c>1?' x '+t.c:'')+'</li>'}).join('')+'</ul>':'<p class="meta">Nothing yet. Open the space and add items.</p>')+
   '<label>Materials to put here</label><div id="mats">'+(e.mats||[]).map(function(m,i){return '<div class="mat"><input type="checkbox" data-mc="'+i+'" '+(m.ok?'checked':'')+' aria-label="Have it"><input data-mt="'+i+'" value="'+esc(m.t)+'" aria-label="Material"><button data-mx="'+i+'" aria-label="Remove">×</button></div>'}).join('')+'</div><input id="matnew" placeholder="Add a material, then Enter">'+row('How this space works',ta('note',e.note||'',3))+row('Color',sw(e.c))+'<label class="ck"><input type="checkbox" data-x="carry" '+(DB.prefs.carry!==0?'checked':'')+'> Moving a space moves what is in it</label><div class="bar"><button data-x="dupspace">Copy with everything in it</button><button data-x="lock">'+(e.lock?'Unlock':'Lock')+'</button></div>'}
  else if(e.k==='line'){h=row('Name',ta('n',e.n||'',1))+'<label>Type</label><select data-f="sub">'+Object.keys(LINE).map(function(k){return '<option value="'+k+'" '+(k===e.sub?'selected':'')+'>'+LINE[k][0]+'</option>'}).join('')+'</select><p class="meta">Length: <b>'+ft(lineLen(e.pts))+'</b>'+(e.sub==='cord'?'. Shortest common cord that reaches: '+cordFor(lineLen(e.pts)):'')+'</p>'+(e.sub==='cord'||e.sub==='net'?'<p class="meta">Keep cords out of walkways, and check your building’s rules on extension cords.</p>':'')+row('Color',sw(e.c,['#1f1f1f','#59615c','#d9542f','#e0a92e','#5a9e4b','#2f74b5','#8a6fc0','#c42f8b']))+row('Notes',ta('note',e.note||'',2))+'<div class="bar"><button data-x="lock">'+(e.lock?'Unlock':'Lock')+'</button></div>'}
  else if(e.k==='text')h=row('Words',ta('n',e.n,2))+'<div class="row2"><div>'+row('Text size',inp('fs',Math.round(e.fs*10)/10,'type="number" min="2" max="80"'))+'</div><div>'+row('Turn',inp('r',e.r||0,'type="number"'))+'</div></div>'+row('Color',sw(e.c,['#1d2622','#245c4a','#d9542f','#2f74b5','#8a6fc0','#ffffff']));
  else{var f=FEAT[e.k],b0=e.b&&bankItem(e.b),real=b0&&!f&&(scaled(e)||Math.abs(b0.w-e.w)>.05||Math.abs(b0.d-e.d)>.05);
   h=(e.img?'<div class="crop" title="Drag the picture to move it"><img src="'+esc(e.img)+'" style="'+cropCSS(e.crop)+'" referrerpolicy="no-referrer" alt=""></div><label class="ck"><input type="checkbox" data-x="pic" '+(e.pic?'checked':'')+'> Show the picture on the plan</label>'+row('Picture zoom','<input type="range" data-x="cz" min="1" max="4" step=".05" value="'+((e.crop||{}).z||1)+'">'):'')+
   row('Name',ta('n',nameOf(e),1))+(e.brand?'<p class="meta">'+esc(brandOf(e))+(e.price&&!scaled(e)?', $'+esc(e.price):'')+(e.link?'. <a href="'+esc(e.link)+'" target="_blank" rel="noopener">Page</a>':'')+'</p>':e.link?'<p class="meta"><a href="'+esc(e.link)+'" target="_blank" rel="noopener">Page</a></p>':'')+
   '<div class="row3"><div>'+row('Width',inp('w',f&&e.w>=12?ft(e.w):inch(e.w)))+'</div>'+(f?'':'<div>'+row('Depth',inp('d',inch(e.d)))+'</div><div>'+row('Height',inp('h',e.h?inch(e.h):'','placeholder="?"'))+'</div>')+'</div><p class="meta">Inches, or type 6\' 2". '+(real?'<button class="link" data-x="real">Back to '+inch(b0.w)+' x '+inch(b0.d)+'</button>':'')+'</p>'+secBox(e)+
   (e.k==='door'?'<label class="ck"><input type="checkbox" data-x="nodoor" '+(e.nodoor?'checked':'')+'> Frame only, no door</label><label class="ck"><input type="checkbox" data-x="dbl" '+(e.dbl?'checked':'')+'> Double door</label><label class="ck"><input type="checkbox" data-x="flip" '+(e.flip?'checked':'')+'> Hinge on the other side</label><label class="ck"><input type="checkbox" data-x="out" '+(e.out?'checked':'')+'> Opens out of the room</label>':'')+
   (f?'':'<label>Shape</label><select data-f="s">'+(e.s==='poly'?'<option value="poly" selected>My drawn shape</option>':'')+(!SHAPES[e.s]&&e.s!=='poly'?'<option selected value="'+e.s+'">As is</option>':'')+Object.keys(SHAPES).map(function(k){return '<option value="'+k+'" '+(k===e.s?'selected':'')+'>'+SHAPES[k]+'</option>'}).join('')+'</select>')+
   (e.wi==null&&!f?row('Turn (degrees)','<div class="bar">'+inp('r',Math.round(e.r||0),'type="number" style="width:84px"')+'<button data-x="t45">45</button><button data-x="t90">90</button></div>'):'')+(f?'':'<label class="ck"><input type="checkbox" data-x="wall" '+(e.wi!=null?'checked':'')+'> Stick to the wall</label>')+
   row('Color',sw(e.c))+(f?'':row('What goes in or on it',ta('note',e.note||'',2))+'<label>Status</label><select data-f="st"><option value="">Have it</option><option value="need" '+(e.st==='need'?'selected':'')+'>Need it</option><option value="ordered" '+(e.st==='ordered'?'selected':'')+'>Ordered</option></select>')+
   '<div class="bar" style="margin-top:10px">'+(f?'':'<button data-x="front">To front</button><button data-x="backz">To back</button><button data-x="cord">Run a cord to the nearest outlet</button><button data-x="pics">'+(e.img?'Change picture':'Add a picture')+'</button><button data-x="tobank">Save to item bank</button>')+'<button data-x="lock">'+(e.lock?'Unlock':'Lock')+'</button></div>'}
  fb.innerHTML='<div class="fh"><b>'+esc(many?(function(){var a=s.filter(function(q){return q.k==='area'}),g=gof(e);return a.length===1&&g&&s.every(function(q){return gof(q)===g})?a[0].n+' (grouped)':s.length+' things'})():(nameOf(e)||LINE[e.sub]&&LINE[e.sub][0]||'Edit').split('\n')[0])+'</b><button data-x="shrink">'+(fb.classList.contains('small')?'Open':'Shrink')+'</button><button data-x="close" aria-label="Close">×</button></div><div class="fb">'+h+'</div>';$('.fb',fb).scrollTop=sc;wire(s,e)}
 function ta(k,v,r){return '<textarea data-f="'+k+'" rows="'+r+'">'+esc(v)+'</textarea>'}
 function sw(c,list){return '<div class="sw">'+(list||COL).map(function(x){return '<button data-c="'+x+'" style="background:'+x+'" class="'+(x===c?'on':'')+'" aria-label="Color '+x+'"></button>'}).join('')+'<input type="color" data-cc value="'+(c||'#e2b981')+'" aria-label="Pick any color"></div>'}
 function cordFor(L){var o=[36,72,120,180,300,600].filter(function(x){return x>=L})[0];return o?o/12+' ft':'longer than 50 ft'}
 function wire(s,e){
  $$('[data-f]',fb).forEach(function(i){var k=i.dataset.f;i.oninput=function(){if(k==='n'){e.n=i.value;$('.fh b',fb).textContent=i.value.split('\n')[0]||'Edit';render()}else if(k==='note'){e.note=i.value}};i.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Escape'||(ev.key==='Enter'&&i.tagName==='INPUT')){ev.preventDefault();i.blur()}};
   i.onchange=function(){var v=i.value,L;if(k==='n'||k==='note'){if(E.focus===e.id&&k==='n')$('#focusbar b').textContent=v;commit(k==='n'?'Rename':'Edit notes');return}
    if(/^s[ne][wd]$/.test(k)){var ax=k[2];if(k[1]==='n')return secs(e,ax,Math.round(parseFloat(v)));L=parseLen(v);if(!(L>=1&&L<=400)){toast('Type a size like 9.5 or 12.');return boxDraw()}return secs(e,ax,secN(e,ax),L)}
    if(k==='w'||k==='d'||k==='h'||k==='aw'||k==='ah'){L=v.trim()===''&&k==='h'?0:parseLen(v,k==='aw'||k==='ah');if(L==null||(k!=='h'&&L<.5)||L>2400){toast('Type a size like 48 or 4\' 2".');return boxDraw()}if(k==='aw'||k==='ah'){var b=bnd(e.pts);e.pts=e.pts.map(function(p){return k==='aw'?[p[0]===b.x1?b.x+L:p[0],p[1]]:[p[0],p[1]===b.y1?b.y+L:p[1]]})}else{var o=clone(e);e[k]=r1(L);if((k==='w'||k==='d')&&hasSecs(o,k)){dragSecs(e,o,k,e[k]);e[k]=r1(L)}if(e.wi!=null)onWall(room,e)}commit('Resize '+what(s))}
    else if(k==='r'||k==='fs'){e[k]=num(v,k==='fs'?2:-720,k==='fs'?80:720,e[k]||0);commit('Edit '+what(s))}
    else if(k==='st'){if(v)e.st=v;else delete e.st;commit('Set status')}
    else if(k==='sub'){e.c=e.c===LINE[e.sub][1]?LINE[v][1]:e.c;e.sub=v;commit('Change line type')}else{e[k]=v;commit('Change shape')}boxDraw()}});
  $$('[data-c]',fb).forEach(function(b){b.onclick=function(){s.forEach(function(x){x.c=b.dataset.c});commit('Color');boxDraw()}});var cc=$('[data-cc]',fb);if(cc){cc.oninput=function(){s.forEach(function(x){x.c=cc.value});render()};cc.onchange=function(){commit('Color');boxDraw()}}
  $$('[data-b]',fb).forEach(function(b){b.onclick=function(){act(b.dataset.b)}});$$('[data-al]',fb).forEach(function(b){b.onclick=function(){align(s,b.dataset.al)}});$$('[data-pick]',fb).forEach(function(b){b.onclick=function(){E.sel=[b.dataset.pick];boxDraw();render()}});
  $$('[data-mc]',fb).forEach(function(b){b.onchange=function(){e.mats[b.dataset.mc].ok=b.checked?1:0;commit('Check material')}});$$('[data-mt]',fb).forEach(function(b){b.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Enter')b.blur()};b.onchange=function(){e.mats[b.dataset.mt].t=b.value;commit('Edit material')}});$$('[data-mx]',fb).forEach(function(b){b.onclick=function(){e.mats.splice(b.dataset.mx,1);commit('Remove material');boxDraw()}});
  var mn=$('#matnew',fb);if(mn){var addm=function(){var v=mn.value.trim();if(!v)return;mn.value='';e.mats=(e.mats||[]).concat({t:v,ok:0});commit('Add material');boxDraw();var q=$('#matnew',fb);if(q)q.focus()};mn.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Enter')addm()};mn.onchange=addm}
  $$('[data-x]',fb).forEach(function(b){var x=b.dataset.x,h=function(){
   if(x==='close')return closeBox();if(x==='shrink'){var sm=fb.classList.toggle('small');DB.prefs.box=Object.assign(DB.prefs.box||{},{small:sm?1:0});persist();b.textContent=sm?'Open':'Shrink';return}
   if(/^sec[+-][wd]$/.test(x))return secs(e,x[4],secN(e,x[4])+(x[3]==='+'?1:-1));
   if(x==='secdrag'){if(b.checked)delete e.stretch;else e.stretch=1;commit('Change '+what(s))}
   if(x==='lock'){var l=!e.lock;s.forEach(function(q){if(l)q.lock=1;else delete q.lock});commit(l?'Lock':'Unlock')}
   if(x==='t45'||x==='t90'){e.r=((e.r||0)+(x==='t45'?45:90))%360;commit('Turn')}
   if(x==='real'){unscale(e);onWall(room,e);commit('Reset size')}
   if(/^(pic|nodoor|dbl|flip|out)$/.test(x)){if(b.checked)e[x]=1;else delete e[x];if(x==='dbl'&&b.checked&&e.w<60){e.w=72;onWall(room,e)}commit('Change '+what(s))}
   if(x==='wall'){if(b.checked){var n=nearWall(room.poly,e.x,e.y);e.wi=n.i;e.wf=n.t;onWall(room,e)}else{delete e.wi;delete e.wf}commit('Wall')}
   if(x==='front'||x==='backz'){room.els=room.els.filter(function(q){return q!==e});if(x==='front')room.els.push(e);else room.els.unshift(e);commit('Layer')}
   if(x==='cz'){e.crop=Object.assign({z:1,x:0,y:0},e.crop,{z:+b.value});commit('Crop picture')}
   if(x==='carry'){DB.prefs.carry=b.checked?1:0;persist();return}
   if(x==='tobank'){var it=cleanItem(Object.assign({},e,{id:uid('c'),n:nameOf(e),brand:brandOf(e),price:scaled(e)?'':e.price,cat:FIND.guess(nameOf(e)).cat}));DB.custom.unshift(it);e.b=it.id;e.brand=it.brand;e.price=it.price;saveBank();commit('Save to bank');toast('Saved to your item bank');drawSide()}
   if(x==='cord')cordTo(e);if(x==='zone')zone(s);if(x==='dupspace'){paste([e].concat(contents(e)),24,24,'Copy space')}
   if(x==='pics')pickPhoto(function(u){e.img=u;e.pic=1;delete e.crop;commit('Add picture');boxDraw()});
   boxDraw()};if(b.type==='checkbox'||b.type==='range')b.onchange=h;else b.onclick=h});
  var cr=$('.crop',fb);if(cr)cr.onpointerdown=function(ev){ev.preventDefault();var o=Object.assign({z:1,x:0,y:0},e.crop),x=ev.clientX,y=ev.clientY,im=$('img',cr);if(o.z<=1.01)o.z=1.3;cr.setPointerCapture(ev.pointerId);cr.onpointermove=function(m){var k=cr.clientWidth*(o.z-1)/2,q=cr.clientHeight*(o.z-1)/2;e.crop={z:o.z,x:num(o.x-(m.clientX-x)/k,-1,1,0),y:num(o.y-(m.clientY-y)/q,-1,1,0)};im.style.cssText=cropCSS(e.crop);render()};cr.onpointerup=function(){cr.onpointermove=null;commit('Crop picture')}};
  $('.fh',fb).onpointerdown=function(ev){if(ev.target.tagName==='BUTTON'||fb.classList.contains('dock'))return;var x=ev.clientX-fb.offsetLeft,y=ev.clientY-fb.offsetTop,h=this;h.setPointerCapture(ev.pointerId);h.onpointermove=function(m){fb.style.left=Math.max(0,Math.min(stage.clientWidth-90,m.clientX-x))+'px';fb.style.top=Math.max(0,Math.min(stage.clientHeight-44,m.clientY-y))+'px'};h.onpointerup=function(){h.onpointermove=null;DB.prefs.box=Object.assign(DB.prefs.box||{},{x:fb.offsetLeft,y:fb.offsetTop});persist()}}}
 function align(s,a){var B=boxOf(s),m=s.filter(function(e){return e.wi==null&&!e.lock});
  /* grouped things move as one unit */
  var u=[],gi={};m.forEach(function(e){var g=gof(e);if(g){if(gi[g])return gi[g].push(e);gi[g]=[e];u.push(gi[g])}else u.push([e])});if(u.length<2)u=m.map(function(e){return [e]});
  if(a==='dx'||a==='dy'){var k=a==='dx',q=u.map(function(g){return {g:g,b:boxOf(g)}}).sort(function(p,r){return k?p.b.x-r.b.x:p.b.y-r.b.y}),tot=q.reduce(function(t,o){return t+(k?o.b.w:o.b.h)},0),gap=((k?B.w:B.h)-tot)/Math.max(1,q.length-1),p=k?B.x:B.y;q.forEach(function(o){o.g.forEach(function(e){shift(e,k?p-o.b.x:0,k?0:p-o.b.y)});p+=(k?o.b.w:o.b.h)+gap})}
  else u.forEach(function(g){var b=boxOf(g),dx=0,dy=0;if(a==='l')dx=B.x-b.x;if(a==='r')dx=B.x1-b.x1;if(a==='cx')dx=B.x+B.w/2-b.x-b.w/2;if(a==='t')dy=B.y-b.y;if(a==='b')dy=B.y1-b.y1;if(a==='cy')dy=B.y+B.h/2-b.y-b.h/2;g.forEach(function(e){shift(e,dx,dy)})});commit('Line up')}
 function zone(s){var b=boxOf(s),e={id:uid('a'),k:'area',n:'New space',c:'#4fb39a',note:'',mats:[],pts:[[b.x-6,b.y-6],[b.x1+6,b.y-6],[b.x1+6,b.y1+6],[b.x-6,b.y1+6]]};room.els.unshift(e);E.sel=[e.id];commit('Make space');rename(e)}
 function cordTo(e){var best=null;room.els.forEach(function(o){if(o.k!=='outlet'&&o.k!=='flooroutlet')return;var p=loc2w(o,0,o.k==='outlet'?3:0),d=Math.abs(p[0]-e.x)+Math.abs(p[1]-e.y);if(!best||d<best.d)best={d:d,p:p,o:o}});if(!best)return toast('Add an outlet to the room first.');
  var b=box(e),p=best.p,q=[num(p[0],b.x,b.x1,e.x),num(p[1],b.y,b.y1,e.y)],n=best.o.k==='outlet'?seg(room.poly,best.o.wi):null,pt=[p];if(n&&Math.abs(n.ux)>.7){if(Math.abs(q[0]-p[0])>1)pt.push([q[0],p[1]])}else if(Math.abs(q[1]-p[1])>1)pt.push([p[0],q[1]]);pt.push(q);var l={id:uid('l'),k:'line',sub:'cord',n:'',c:LINE.cord[1],pts:pt.map(function(v){return v.map(r1)}),note:''};room.els.push(l);P.power=1;E.sel=[l.id];commit('Run a cord');toast('Cord added: '+ft(lineLen(l.pts))+'. Drag its points to route it along the wall.')}
 /* ---- menus ---- */
 var menu=null;function closeMenu(){if(menu){menu.remove();menu=null}}
 function openMenu(btn,items,html){var same=menu&&menu.dataset.k===btn.dataset.m;closeMenu();if(same)return;menu=document.createElement('div');menu.className='menu';menu.dataset.k=btn.dataset.m;menu.innerHTML=html||items.map(function(i,n){return '<button data-i="'+n+'" class="'+(i[2]?'on':'')+'">'+esc(i[0])+(i[3]?'<small>'+esc(i[3])+'</small>':'')+'</button>'}).join('');document.body.appendChild(menu);var r=btn.getBoundingClientRect();menu.style.top=r.bottom+4+'px';menu.style.left=Math.max(6,Math.min(innerWidth-menu.offsetWidth-6,r.left))+'px';$$('[data-i]',menu).forEach(function(b){b.onclick=function(){items[b.dataset.i][1](b)}})}
 function menus(b){var k=b.dataset.m;
  if(k==='draw')openMenu(b,[['Space','area','Reading corner, small group, calm area'],['Boundary line','bound','Floor tape or a line kids stay behind'],['Wall or divider','wall','Half walls, partitions'],['Power cord','cord','Shows how long it needs to be'],['Internet cable','net',''],['My own shape','shape','Any furniture shape you need']].map(function(x){return [x[0],function(){closeMenu();setTool(x[1])},E.tool===x[1],x[2]]}));
  if(k==='group')openMenu(b,[['Group what I picked',function(){closeMenu();if(!E.sel.length)return toast('Pick things first. Tap Select several, then tap each one.');act('group')},0,'They move, turn and copy as one'],['Group every space',function(){closeMenu();groupSpaces()},0,'Each space and everything in it moves as one'],['Ungroup what I picked',function(){closeMenu();if(!E.sel.length)return toast('Pick a group first.');act('ungroup')},0,'']]);
  if(k==='show'){var o=[['names','Names'],['sizes','Item sizes'],['dims','Wall lengths'],['gaps','Distances around what I pick'],['grid','Grid'],['power','Outlets and cords'],['spaces','Spaces']];openMenu(b,null,o.map(function(x){return '<label class="ck"><input type="checkbox" data-s="'+x[0]+'" '+(P[x[0]]?'checked':'')+'> '+x[1]+'</label>'}).join('')+'<label>Snap to</label><select id="sn">'+[[0,'Off'],[.5,'Half inch'],[1,'1 inch'],[3,'3 inches'],[6,'6 inches'],[12,'1 foot']].map(function(x){return '<option value="'+x[0]+'" '+(x[0]===DB.prefs.snap?'selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><label>Floor color</label><input type="color" id="flc" value="'+room.floor+'">');if(menu){$$('[data-s]',menu).forEach(function(c){c.onchange=function(){P[c.dataset.s]=c.checked?1:0;persist();render()}});$('#sn').onchange=function(){DB.prefs.snap=+this.value;persist()};$('#flc').oninput=function(){room.floor=this.value;render()};$('#flc').onchange=function(){commit('Floor color')}}}
  if(k==='hist')openMenu(b,E.undo.length?E.undo.slice().reverse().map(function(u,n){return [u.l,function(){closeMenu();var c=n+1;while(c--){var q=E.undo.pop();E.redo.push({l:q.l,s:E.last});E.last=q.s}restore(E.last)},0,n?'Undo back to before this':'Undo this']}):[['Nothing changed yet',closeMenu]]);
  if(k==='print')openMenu(b,[['Plan only',function(){closeMenu();printRoom(room,{})},0,'Fits one page'],['Plan with item sizes',function(){closeMenu();printRoom(room,{sizes:1})},0,''],['Plan and item list',function(){closeMenu();printRoom(room,{list:1})},0,''],['Plan, list and a page for each space',function(){closeMenu();printRoom(room,{list:1,each:1})},0,'']])}
 /* ---- panels: check, list, share ---- */
 function panel(title,h){closeBox();var s=$('#side');s.classList.add('open');s.dataset.p=title;s.innerHTML='<div class="ph"><h2>'+title+'</h2><button data-a="bankback">Back to items</button></div><div class="pb">'+h+'</div>'}
 function check(){var r=checkRoom(room);E.way=paths(room,36);var hasDoor=room.els.some(function(e){return e.k==='door'});btns();render();
  panel('Check room',(hasDoor?'<p class="meta"><span class="key"></span> Green floor is where a 3 ft wide path reaches from a door.</p>':'<p class="meta">Add a door to see walking paths.</p>')+(r.length?'<div class="chk">'+r.map(function(c,i){return '<button data-ck="'+i+'" class="l'+c.l+'">'+esc(c.t)+(c.c>1?' ('+c.c+')':'')+'</button>'}).join('')+'</div>':'<p class="ok">Nothing overlaps, doors open, and a 3 ft path reaches everything.</p>')+'<p class="meta">3 ft is the usual accessible path width. This is a planning help, not an official ADA or fire inspection.</p><button data-a="check">Check again</button> <button data-a="nopath">Hide paths</button>');
  $$('[data-ck]').forEach(function(b){b.onclick=function(){E.sel=r[b.dataset.ck].ids.filter(function(v,i,a){return a.indexOf(v)===i});render()}})}
 function list(){var inv=room.els.filter(function(e){return e.k==='item'&&!/^clear/.test(e.s)&&e.s!=='wheelchair'}),t=tally(inv),need=0;panel('Item list',(t.length?'<table class="tbl"><tr><th>Item</th><th>Count</th><th>Status</th></tr>'+t.map(function(q,i){if(q.e.st==='need'&&q.e.price&&!scaled(q.e))need+=q.e.price*q.c;return '<tr><td><button class="link" data-li="'+i+'">'+esc(q.n)+'</button><small>'+inch(q.e.w)+' x '+inch(q.e.d)+(q.e.h?' x '+inch(q.e.h):'')+' in'+(q.e.brand?', '+esc(brandOf(q.e)):'')+(q.e.link?'. <a target="_blank" rel="noopener" href="'+esc(q.e.link)+'">Page</a>':'')+'</small></td><td>'+q.c+'</td><td><select data-ls="'+i+'" aria-label="Status"><option value="">Have</option><option value="need" '+(q.e.st==='need'?'selected':'')+'>Need</option><option value="ordered" '+(q.e.st==='ordered'?'selected':'')+'>Ordered</option></select></td></tr>'}).join('')+'</table>'+(need?'<p><b>Known prices for what you need: $'+need.toFixed(2)+'</b></p>':''):'<p class="meta">Nothing in the room yet.</p>'));
  $$('[data-li]').forEach(function(b){b.onclick=function(){E.sel=t[b.dataset.li].ids;render()}});$$('[data-ls]').forEach(function(b){b.onchange=function(){t[b.dataset.ls].ids.forEach(function(i){var e=el(i);if(b.value)e.st=b.value;else delete e.st});commit('Set status');list()}})}
 function share(){shareLink(room).then(function(u){panel('Share','<p class="meta">'+(LOCKED?'This link opens only with your PIN. Tell them the PIN another way, not in the same message. They get their own copy. It also':'Anyone with this link gets their own copy of this room. It also')+' moves the room to your phone or another computer. Photos you uploaded stay behind.</p><textarea readonly rows="5" id="shl">'+esc(u)+'</textarea><button class="pri" id="shc">Copy link</button>');$('#shc').onclick=function(){copy(u)}})}
 function drawSide(){var s=$('#side');delete s.dataset.p;s.innerHTML='';finder(s,{editor:true,add:E.add,drop:E.dropAt,draw:function(){s.classList.remove('open');setTool('shape')}})}
 E.drawSide=drawSide;
 /* ---- buttons ---- */
 var A={back:function(){go('home')},undo:undo,redo:redo,zin:function(){zoom(1.3)},zout:function(){zoom(1/1.3)},fit:function(){if(E.focus)fit(bnd(el(E.focus).pts));else fit()},multi:function(){if(E.tool!=='select')setTool('select');E.multi=!E.multi;hint();btns()},walls:function(){var on=!E.walls;setTool('select');E.walls=on;E.sel=[];closeBox();if(E.focus)focus(null);hint();btns();render()},check:check,list:list,share:share,bankback:function(){drawSide()},nopath:function(){E.way=null;btns();render()},done:finish,draftback:function(){E.draft.pts.pop();if(!E.draft.pts.length)E.draft=null;else E.draft.cur=null;hint();render()},unfocus:function(){focus(null);E.sel=[];closeBox()},printspace:function(){printRoom(room,{space:E.focus})},additems:function(){$('#side').classList.toggle('open')}};
 $('.ed').addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;if(b.dataset.m)return menus(b);if(!menu||!menu.contains(b))closeMenu();if(b.dataset.a&&A[b.dataset.a])A[b.dataset.a]();else if(b.dataset.t)setTool(b.dataset.t);else if(b.dataset.b&&b.closest('#mini'))act(b.dataset.b)});
 $('#rname').onchange=function(){room.name=this.value.trim()||'My classroom';this.value=room.name;commit('Rename room')};$('#rname').onkeydown=function(ev){if(ev.key==='Enter'||ev.key==='Escape')this.blur()};
 function key(ev){if(ED!==E)return document.removeEventListener('keydown',key);if(/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName))return;var k=ev.key,m=ev.metaKey||ev.ctrlKey,s=S();
  if(m&&k.toLowerCase()==='z'){ev.preventDefault();return ev.shiftKey?redo():undo()}if(m&&k.toLowerCase()==='y'){ev.preventDefault();return redo()}
  if(m&&k.toLowerCase()==='d'&&s.length){ev.preventDefault();return act('copy')}if(m&&k.toLowerCase()==='c'&&s.length&&!String(getSelection())){E.clip=clone(s);return}if(m&&k.toLowerCase()==='v'&&E.clip){ev.preventDefault();return paste(E.clip,18,18)}
  if(m&&k.toLowerCase()==='g'&&s.length){ev.preventDefault();return act(ev.shiftKey?'ungroup':'group')}
  if(m&&k.toLowerCase()==='a'){ev.preventDefault();E.sel=room.els.filter(function(e){return !FEAT[e.k]}).map(function(e){return e.id});boxDraw();return render()}if(m)return;
  if(k===' '){if(ev.target.tagName==='BUTTON')return;ev.preventDefault();E.space=true;cv.classList.add('space');return}
  if(k==='Escape'){closeMenu();if(E.draft&&E.draft.pts.length&&E.tool!=='measure')return finish();if(E.tool!=='select'||E.walls||E.multi){E.walls=false;E.multi=false;E.draft=null;return setTool('select')}E.sel=[];closeBox();return render()}
  if(k==='Enter'&&E.draft)return finish();if((k==='Delete'||k==='Backspace')&&s.length){ev.preventDefault();return act('del')}
  if(k==='r'&&s.length){turn(s,ev.shiftKey?45:90);return commit('Turn')}if(k==='+'||k==='=')return zoom(1.2);if(k==='-')return zoom(1/1.2);
  var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(d&&!s.length){ev.preventDefault();E.V.x+=d[0]*60/E.V.z;E.V.y+=d[1]*60/E.V.z;return render()}if(d){ev.preventDefault();var q=ev.shiftKey?12:1;(DB.prefs.carry!==0?carry(s):s).forEach(function(e){if(e.lock)return;if(e.wi!=null){e.wf+=(d[0]*seg(room.poly,e.wi).ux+d[1]*seg(room.poly,e.wi).uy)*q;onWall(room,e)}else shift(e,d[0]*q,d[1]*q)});commit('Nudge')}}
 document.addEventListener('keydown',key);
 function unspace(ev){if(ED!==E){document.removeEventListener('keyup',unspace);return window.removeEventListener('blur',unspace)}if(ev.type==='blur'||ev.key===' '){E.space=false;cv.classList.remove('space')}}
 document.addEventListener('keyup',unspace);window.addEventListener('blur',unspace);
 var ro=new ResizeObserver(function(){if(ED!==E)return ro.disconnect();if(!E.fitted&&stage.clientWidth>50){E.fitted=1;fit()}else render()});ro.observe(stage);
 E.close=function(){closeMenu();closeBox();document.body.classList.remove('editing');ED=null};
 drawSide();btns();hint();
}
function tally(els){var m={},o=[];els.forEach(function(e){var n=(nameOf(e)||'Item').replace(/\n/g,' '),k=[n,e.w,e.d,e.st||''].join('|');if(m[k]){m[k].c++;m[k].ids.push(e.id)}else o.push(m[k]={n:n,e:e,c:1,ids:[e.id]})});return o.sort(function(a,b){return a.n.localeCompare(b.n)})}
