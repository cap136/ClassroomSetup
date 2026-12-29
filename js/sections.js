/* Things made of repeating sections: lockers, cubbies, shelves, sensory tubs, carpets with squares.
   Size = edge + sections x the size of one section. One section is worked out from the real item in the bank,
   so a 5 section locker that is 48 in wide makes an 8 section one 76.8 in wide. */
var SEC={shelf:['section','sections'],cubby:['section','sections'],tub:['tub','tubs'],ruggrid:['square across','squares across'],sched:['picture','pictures'],token:['token','tokens']};
var SECMAX=40;
function hasSecs(e,ax){return !!e&&(!e.k||e.k==='item')&&!!SEC[e.s]&&(ax!=='d'||e.s==='ruggrid')}
function secN(e,ax){return ax==='d'?e.rows||5:e.cols||(e.s==='tub'?1:e.s==='ruggrid'?6:Math.max(2,Math.round(e.w/14)))}
function secEdge(e,ax){return ax==='d'?0:Math.min(e.edge||0,e.w/2)}
/* size of one section as it is drawn now */
function secNow(e,ax){return ((ax==='d'?e.d:e.w)-secEdge(e,ax))/secN(e,ax)}
/* size to use for a new section: what was typed, then the real item, then what is drawn */
function secEach(e,ax){var own=ax==='d'?e.sd:e.sw;if(own)return own;var b=e.b&&bankItem(e.b);return b&&b.s===e.s&&(ax==='d'?b.rows:b.cols)?secNow(b,ax):secNow(e,ax)}
function secWord(e,n){return n+' '+SEC[e.s][n===1?0:1]}
/* "5 section coat locker" turns into "8 section coat locker" */
function secName(t,c0,r0,c1,r1_){
 var done=false;t=String(t||'').replace(/(\d+)(?=([ -]?)(sections?|cubb|cubes?|trays?|tubs?|compartments?|slots?|x \d)\b|[ -]?cubb)/i,function(m,a,b,word){var v=+m;done=true;if(v===c0)return c1;return /^(cubb|tray|cube|slot|comp)/i.test(word||'cubb')&&v%c0===0?v/c0*c1:m});
 if(!done)t=t.replace(/\bfor (\d+)\b/,function(m,v){return +v===c0*r0?'for '+c1*r1_:m});
 return t.replace(/\b1 tubs\b/,'1 tub').replace(/\b(\d\d+|[2-9]) tub\b/,'$1 tubs')}
function secRename(e,from){var c0=secN(from,'w'),r0=secN(from,'d'),b=e.b&&bankItem(e.b),n=secName(nameOf(from),c0,r0,secN(e,'w'),secN(e,'d'));if(n===(b?b.n:e.bn))delete e.n;else if(n!==nameOf(from))e.n=n;else if(from.n!=null)e.n=from.n;else delete e.n}
/* change how many there are (or how big each one is). The left end stays put unless there is only room the other way. */
function setSecs(room,e,ax,n,each){
 var o=clone(e),d=ax==='d',ea=each||secEach(e,ax),ed=secEdge(e,ax);n=Math.max(1,Math.min(SECMAX,Math.floor((1200-ed)/ea)||1,Math.round(n)));
 if(each)e[d?'sd':'sw']=r1(each);
 var v=r1(ed+n*ea);e[d?'d':'w']=v;e[d?'rows':'cols']=n;secRename(e,o);
 if(e.wi!=null){if(!d)e.wf=o.wf-o.w/2+v/2;onWall(room,e);return e.w<=seg(room.poly,e.wi).L+.5}
 var diff=(v-(d?o.d:o.w))/2;
 function at(k){var p=d?loc2w(o,0,k*diff):loc2w(o,k*diff,0);e.x=r1(p[0]);e.y=r1(p[1]);var t=clone(e);t.w=Math.max(1,t.w-3);t.d=Math.max(1,t.d-3);return corners(t).every(function(q){return inPoly(room.poly,q[0],q[1])})}
 return at(1)||at(-1)||at(0)||(at(1),false)}
/* while a side is being dragged: snap to whole sections */
function dragSecs(e,o,ax,size,max){
 var d=ax==='d',ed=secEdge(o,ax),K=d?'rows':'cols',n;
 if(o.stretch){n=secN(o,ax);e[K]=n;e[d?'sd':'sw']=r1((size-ed)/n);return size}
 var ea=secEach(o,ax);n=Math.max(1,Math.min(SECMAX,Math.round((size-ed)/ea)));if(max)while(n>1&&ed+n*ea>max+.05)n--;
 e[K]=n;secRename(e,o);return r1(ed+n*ea)}
/* true when this is no longer the exact product in the bank */
function scaled(e){var b=e.b&&bankItem(e.b);return !!(b&&hasSecs(e)&&b.s===e.s&&(secN(b,'w')!==secN(e,'w')||(e.s==='ruggrid'&&secN(b,'d')!==secN(e,'d'))))}
function brandOf(e){return e.brand&&scaled(e)?'Based on '+e.brand:e.brand||''}
function unscale(e){var b=bankItem(e.b),o=clone(e);e.w=b.w;e.d=b.d;if(!hasSecs(e)||b.s!==e.s)return;['cols','rows'].forEach(function(k){if(b[k])e[k]=b[k];else delete e[k]});delete e.sw;delete e.sd;secRename(e,o)}
