/* Reads product pages and works out the size. FIND.parse is pure text, so it can be tested on its own. */
(function(){
var G={'½':'1/2','¼':'1/4','¾':'3/4','⅛':'1/8','⅜':'3/8','⅝':'5/8','⅞':'7/8','⅓':'1/3','⅔':'2/3'};
function norm(s){
 s=String(s||'').replace(/&quot;|&#34;|&#8221;|&rdquo;/g,'"').replace(/&nbsp;/g,' ').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
 s=s.replace(/[½¼¾⅛⅜⅝⅞⅓⅔]/g,function(c){return ' '+G[c]}).replace(/⁄/g,'/').replace(/[″”“‟]|''|’’|′′/g,'"').replace(/[′’‘]/g,"'").replace(/[×✕]/g,'x').replace(/[\u00a0\u2009\u202f]/g,' ').replace(/[–—‑]/g,'-');
 s=s.replace(/\\"/g,'"').replace(/[*_|]+/g,' ').replace(/<[^>]+>/g,' ');
 /* "57 7/8", "15-1/2" and the squashed "577/8" that some pages give */
 s=s.replace(/(\d+)[ \-]+(\d{1,2})\/(2|3|4|8|16|32)(?!\d)/g,function(m,a,n,d){return +n<+d?String(+a+n/d):m});
 s=s.replace(/(^|[^\d.\/])(\d{1,4})\/(2|4|8|16)(?!\d)/g,function(m,p,a,d){if(+a<+d)return p+String(+a/+d);var n=a.slice(-1),w=a.slice(0,-1);return w&&+n&&+n<+d&&n%2===1?p+String(+w+n/d):m});
 return s.replace(/[ \t]+/g,' ');
}
var N='(\\d{1,4}(?:\\.\\d+)?)',U='\\s*(?:-\\s*)?("|inches|inch|in\\b\\.?|\'|feet|foot|ft\\b\\.?|cm\\b|mm\\b)',UO='(?:'+U+')?';
function conv(v,u){v=+v;u=(u||'"').replace('.','').toLowerCase();if(u==="'"||u==='ft'||u==='feet'||u==='foot')v*=12;else if(u==='cm')v/=2.54;else if(u==='mm')v/=25.4;return Math.round(v*8)/8}
var BAD=/(packag|carton|shipping|\bbox(es)?\b|ships|seat|desktop|tablet|book ?box|back dim|drawer|compartment|cubb(y|ie) (dim|size)|interior|inside|opening|bin size|tray (dim|size|meas)|caster|thick|shelf (dim|size)|per shelf)/i;
function ctx(s,i){return s.slice(Math.max(0,i-46),i)}
function parse(text,title){
 var s=norm(text),t=norm(title),c=[],m,re;
 function add(o,score,raw){['w','d','h'].forEach(function(k){if(o[k]!=null&&(o[k]<1||o[k]>480))o[k]=null});if(!o.w&&!o.d)return;o.score=score;o.raw=raw.replace(/\s+/g,' ').trim().slice(0,90);c.push(o)}
 function scan(src,bonus){
  /* 48"W x 15"D x 35.5"H, 48 W x 15 D x 50.5 H in, 30 inches (H) x 29 inches (W) */
  re=new RegExp(N+UO+'\\s*\\(?\\s*(width|wide|depth|deep|height|high|tall|length|long|dia(?:meter)?|w|d|h|l)\\b\\.?\\)?(?:\\s*(?:x|by|,|-)\\s*'+N+UO+'\\s*(?:-\\s*'+N+UO+'\\s*)?\\(?\\s*(width|wide|depth|deep|height|high|tall|length|long|w|d|h|l)\\b\\.?\\)?)(?:\\s*(?:x|by|,|-)\\s*'+N+UO+'\\s*(?:-\\s*'+N+UO+'\\s*)?\\(?\\s*(width|wide|depth|deep|height|high|tall|length|long|w|d|h|l)\\b\\.?\\)?)?(?:\\s*(in\\b|inches|cm\\b|mm\\b))?','gi');
  while(m=re.exec(src)){
   var u=m[2]||m[5]||m[7]||m[10]||m[12]||m[14],p={};if(!u&&!/dimension|size|measure/i.test(ctx(src,m.index)))continue;
   function put(v,un,l){if(v==null||!l)return;p[l[0].toLowerCase().replace('t','h')]=conv(v,un||u)}
   put(m[1],m[2],/^high|^h/i.test(m[3])?'h':/^(wide|width|w)/i.test(m[3])?'w':/^(deep|depth|d)/i.test(m[3])?'d':m[3]);
   put(m[6]||m[4],m[7]||m[5],m[8]);put(m[11]||m[9],m[12]||m[10],m[13]);
   var o={};if(p.l!=null&&p.w!=null){o.w=Math.max(p.l,p.w);o.d=Math.min(p.l,p.w);o.h=p.h}else if(p.l!=null){o.w=p.l;o.d=p.d;o.h=p.h}else{o.w=p.w;o.d=p.d;o.h=p.h}
   var b=ctx(src,m.index),sc=70+bonus+(o.w&&o.d?20:-15)+(o.h?4:0);if(BAD.test(b))sc-=60;if(/overall|product dim|measures|dimensions/i.test(b))sc+=14;add(o,sc,m[0]);
  }
  /* 24" x 48" x 30", 9' x 12', 48 x 15 x 50.5 inches */
  re=new RegExp(N+UO+'\\s*x\\s*'+N+UO+'(?:\\s*x\\s*'+N+UO+')?(?!\\s*\\(?(?:width|depth|height|length|w|d|h|l)\\b)','gi');
  while(m=re.exec(src)){
   var u2=m[6]||m[4]||m[2];if(!u2||/^\s*(?:pack|count|ct)/i.test(src.slice(re.lastIndex)))continue;
   var a=conv(m[1],m[2]||u2),b2=conv(m[3],m[4]||u2),h=m[5]!=null?conv(m[5],u2):null,b3=ctx(src,m.index),sc2=48+bonus+(h?5:0);if(BAD.test(b3))sc2-=50;if(/overall|dimension|measures|size/i.test(b3))sc2+=8;
   add({w:h?a:Math.max(a,b2),d:h?b2:Math.min(a,b2),h:h},sc2,m[0]);
  }
  re=new RegExp('(?:'+N+U+'\\s*(?:-\\s*)?(?:round|dia\\b|diameter|circle)|diameter\\D{0,14}'+N+UO+')','gi');
  while(m=re.exec(src)){var q=conv(m[1]||m[3],m[2]||m[4]);var sc3=40+bonus;if(BAD.test(ctx(src,m.index)))sc3-=40;if(/base/i.test(ctx(src,m.index)))sc3+=8;add({w:q,d:q,round:1},sc3,m[0])}
 }
 scan(t,6);scan(s,0);
 /* Width: 57.875 " / Depth: ... on separate lines */
 var cut=s.search(/\n[^\n]{0,30}\b(packag|shipping (weight|info|dim)|carton)/i),lab=function(names){var best=null,r2=new RegExp('((?:overall|product|assembled|item|maximum|table)\\s+)?\\b('+names+')\\b(?:\\s*(?:maximum|in inches|\\(in\\.?\\)|\\(overall\\)|\\(inches\\)))*\\s*[:\\-]?\\s*'+N+UO,'gi'),k;
  while(k=r2.exec(s)){var b=ctx(s,k.index),line=b.split(/\n/).pop(),v=k[3],un=k[4],has=!!un||/in inches|\(in/i.test(k[0])||k[1];if(!un&&!has)continue;if(/^\s*\/\d/.test(s.slice(r2.lastIndex)))continue;var sc=30+(k[1]?14:0)+(un?6:0);if(BAD.test(line))sc-=40;if(cut>0&&k.index>cut)sc-=20;sc-=k.index/s.length*4;var val=conv(v,un);if(val<1||val>480)continue;if(!best||sc>best.sc)best={v:val,sc:sc}}return best};
 var lw=lab('width|wide'),ld=lab('depth'),ll=lab('length'),lh=lab('height');
 if(lw&&(ld||ll)){var o2={w:lw.v,d:ld?ld.v:ll.v,h:lh?lh.v:null};if(!ld&&ll){o2.w=Math.max(lw.v,ll.v);o2.d=Math.min(lw.v,ll.v)}add(o2,45+(lw.sc+(ld||ll).sc)/2*1.0,'Width '+lw.v+', '+(ld?'depth ':'length ')+(ld||ll).v+(lh?', height '+lh.v:''))}
 c.sort(function(a,b){return b.score-a.score});
 var seen={},list=c.filter(function(o){var k=[o.w,o.d].join();if(seen[k])return false;seen[k]=1;return o.score>5});
 var top=list[0];if(top&&top.h==null){for(var i=1;i<c.length;i++)if(c[i].w===top.w&&c[i].d===top.d&&c[i].h){top.h=c[i].h;break}if(!top.h&&lh&&lh.sc>25)top.h=lh.v}
 return list.slice(0,6);
}
var CAT0=CATS.slice(),GUESS=[['fountain',/(water|drinking) ?fountain|bottle fill/,'Restrooms and water',18,19],['urinal',/urinal/,'Restrooms and water',18,14],['toilet',/\btoilet\b(?!.{0,12}(paper|tissue|seat|brush))/,'Restrooms and water',18,28],['vend',/vending/,'Lunch room and kitchen',39,33],['lockers',/school lockers?|metal lockers?/,'Halls and entrances',36,15],['recep',/reception desk/,'Offices and waiting',96,72],['bencht',/picnic table|(lunch|cafeteria) table/,'Lunch room and kitchen',72,60],['kidney',/kidney/,0,72,48],['horseshoe',/horseshoe/,0,72,48],['trap',/trapezoid/,0,60,30],['half',/half[- ](round|circle|moon)/,0,60,30],['wheelchair',/wheelchair/,9,30,48],['carrel',/carrel|privacy desk/,0,36,24],['tdesk',/teacher('?s)? desk|pedestal desk|executive desk/,7,60,30],['compdesk',/computer (desk|table|station)/,4,48,24],['combo',/combo desk|chair desk|tablet arm|desk (and|with) chair/,0,24,36],['roundrug',/(round|oval|circle).{0,20}(rug|carpet)|(rug|carpet).{0,30}(round|oval)|trampoline/,3,72,72],['rug',/\brug\b|carpet/,3,108,72],['cot',/\bcots?\b|nap mat/,3,52,23],['mat',/\bmat\b|crash pad|gym/,6,72,48],['tub',/sensory (table|bin)|water table|sand table|light table/,5,42,23],['office',/office chair|rolling chair|task chair|desk chair/,1,25,25],['stool',/stool|wobble|hokki/,1,14,14],['bean',/bean ?bag|floor rocker|gaming chair/,1,35,35],['sofa',/couch|sofa|love ?seat/,1,58,33],['chair',/chair|seat(ing)?\b/,1,18.75,21.5],['cushion',/cushion|pillow|pouf/,1,20,20],['cubby',/cubb|locker|mailbox/,2,48,15],['cabinet',/cabinet|\bfile\b|fridge|refrigerator|laptop cart/,2,36,18],['shelf',/shel(f|v)|bookcase|book (display|browser|rack)|kallax|billy|storage unit/,2,36,14],['cart',/\bcart\b|trolley|charging/,2,18,15],['standboard',/(mobile|rolling|reversible).{0,24}(board|whiteboard)/,4,72,22],['screen',/interactive (flat )?panel|smart ?board|display|\btv\b|promethean/,4,67,4],['board',/white ?board|bulletin|chalk ?board|cork ?board|dry[- ]erase board/,4,72,2],['easel',/easel/,5,24,24],['kitchen',/play kitchen/,5,40,15],['tent',/tent|tee?pee|canopy/,6,48,48],['divider',/divider|partition/,6,72,3],['plant',/plant/,7,16,16],['desk',/desk/,0,24,18],['round',/round.{0,30}table|table.{0,30}round/,0,48,48],['table',/table/,0,60,30]];
function guess(n){n=norm(n).toLowerCase();for(var i=0;i<GUESS.length;i++)if(GUESS[i][1].test(n))return {s:GUESS[i][0],cat:CAT0[GUESS[i][2]]||GUESS[i][2],w:GUESS[i][3],d:GUESS[i][4]};return {s:'table',cat:CATS[0],w:24,d:24}}
function timeout(p,ms){return Promise.race([p,new Promise(function(_,no){setTimeout(function(){no(new Error('timeout'))},ms)})])}
function get(url,html){return timeout(fetch(CS_CONFIG.reader+url,{headers:html?{Accept:'application/json','X-Return-Format':'html'}:{Accept:'application/json'}}),40000).then(function(r){if(r.status===429)throw new Error('busy');if(!r.ok)throw new Error('blocked');return r.json()}).then(function(j){return j.data||{}})}
function ldFind(x,out){if(!x||typeof x!=='object')return out;if(Array.isArray(x)){x.forEach(function(y){ldFind(y,out)});return out}var t=x['@type'];if(t==='Product'||(Array.isArray(t)&&t.indexOf('Product')>=0)||t==='ProductGroup')out.push(x);Object.keys(x).forEach(function(k){if(k!=='review')ldFind(x[k],out)});return out}
function first(x){if(Array.isArray(x))x=x[0];if(x&&typeof x==='object')x=x.url||x.contentUrl||x['@id'];return typeof x==='string'?x:''}
function httpUrl(u,base){try{var x=new URL(u,base);return /^https?:$/.test(x.protocol)?x.href.replace(/^http:/,'https:'):''}catch(e){return ''}}
function cleanTitle(t){return String(t||'').replace(/<[^>]+>|[®™]/g,'').replace(/&amp;/g,'&').replace(/&quot;|&#34;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/\s*(\||–| - (?=[A-Z][\w.& ]+$)).*$/,'').replace(/\s+/g,' ').trim().slice(0,110)}
function build(o){/* o: url,title,desc,text,imgs,price,brand */
 var title=cleanTitle(o.title),sizes=parse([o.desc,o.text].filter(Boolean).join('\n'),o.title),g=guess(title+' '),top=sizes[0];
 if(g.s==='table'){var dm=/kidney|horseshoe|trapezoid|half[- ]round/i.exec(o.desc||'');if(dm)g.s=guess(dm[0]).s}
 if(top&&/^(chair|office)$/.test(g.s)){var hs=[],hr=/(seat\s+)?height\s*:?\s*(\d+(?:\.\d+)?)/gi,hm,hx=norm(o.text);while(hm=hr.exec(hx))if(!hm[1]&&+hm[2]<=48)hs.push(+hm[2]);if(hs.length)top.h=Math.max.apply(0,hs)}
 /* chairs list front-to-back as "length" */
 if(top&&/^(chair|office)$/.test(g.s)&&/length/.test(top.raw)&&top.w>top.d){var sw=top.w;top.w=top.d;top.d=sw}
 return {n:title||'New item',link:o.url||'',imgs:(o.imgs||[]).filter(Boolean),brand:norm(o.brand||'').trim().slice(0,40),price:o.price||'',sizes:sizes,found:!!(top&&top.w&&top.d),w:top&&top.w||g.w,d:top&&top.d||(top&&top.w&&g.s==='round'?top.w:g.d),h:top&&top.h||0,raw:top?top.raw:'',s:top&&top.round&&g.s==='table'?'round':g.s,cat:g.cat};
}
function readLink(url){
 return get(url).then(function(d){
  var txt=d.content||'',ti=d.title||'';
  if(/robot check|just a moment|access denied|are you a human|captcha|verify you are|page not found|pardon our interruption|robot or human/i.test(ti+' '+txt.slice(0,600))||(!ti&&txt.length<200))throw new Error('blocked');
  var ld=ldFind(d.ldJson,[]),p=ld[0]||{},meta=d.metadata||{},imgs=[],q=function(v){return v&&typeof v==='object'?(v.value||'')+' '+({INH:'in',CMT:'cm',MMT:'mm',FOT:'ft'}[v.unitCode]||v.unitText||'in'):v||''};
  (Array.isArray(p.image)?p.image:[p.image]).forEach(function(i){imgs.push(first(i))});imgs.push(first(meta['og:image']),first(meta['twitter:image']));
  (txt.match(/!\[[^\]]*\]\((https?:[^)\s]+)\)/g)||[]).forEach(function(m){var u=m.replace(/^.*\]\(|\)$/g,'');if(!/\.svg|logo|icon|sprite|badge|flag|pixel|banner|\bs5\b/i.test(u)&&imgs.length<10)imgs.push(u)});
  var seen={};imgs=imgs.map(function(u){return u?httpUrl(u,url):''}).filter(function(u){if(!u||seen[u])return false;seen[u]=1;return true}).slice(0,6);
  var off=Array.isArray(p.offers)?p.offers[0]:p.offers||{},ex='';if(p.width&&(p.depth||p.length))ex='Overall Width: '+q(p.width)+'\nOverall Depth: '+q(p.depth||p.length)+'\n'+(p.height?'Overall Height: '+q(p.height)+'\n':'');
  var out=build({url:url,title:p.name||meta['og:title']||ti,desc:(p.description||'')+'\n'+(d.description||''),text:txt.replace(/\]\([^)]*\)/g,'] ').slice(0,90000),imgs:imgs,price:off&&(off.price||off.lowPrice)||'',brand:p.brand&&(p.brand.name||p.brand)||''});
  if(!out.found&&ex){var xs=parse(ex,'')[0];if(xs){out.sizes=[xs];out.found=true;out.w=xs.w;out.d=xs.d;out.h=xs.h||0;out.raw=xs.raw}}
  if(out.found)return out;
  /* some stores tuck the size in a closed section that only the full page has */
  return get(url,true).then(function(h){var doc=new DOMParser().parseFromString(String(h.html||'').replace(/<br\s*\/?>|<\/(li|p|div|tr|dd|h\d)>/gi,'\n$&'),'text/html');Array.prototype.forEach.call(doc.querySelectorAll('script,style,nav,header,footer,noscript'),function(n){n.remove()});
   var o=build({url:url,title:out.n,text:(doc.body?doc.body.textContent:'').slice(0,160000)});if(o.found)['sizes','found','w','d','h','raw'].forEach(function(k){out[k]=o[k]});return out}).catch(function(){return out});
 });
}
function strip(h){return String(h||'').replace(/<\/(li|p|div|tr|h\d)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ')}
function searchStores(q){
 var st=CS_CONFIG.stores||[];
 return Promise.all(st.map(function(s){
  return get('https://'+s.host+'/search/suggest.json?q='+encodeURIComponent(q)+'&resources[type]=product&resources[limit]=10').then(function(d){
   var j=JSON.parse(d.content);return j.resources.results.products.map(function(p){var o=build({url:'https://'+s.host+String(p.url||'').split('?')[0],title:p.title,desc:'',text:strip(p.body),imgs:[p.image&&httpUrl(p.image,'https://'+s.host)],price:p.price,brand:p.vendor});o.store=s.name;return o});
  }).catch(function(e){return {err:e.message}})
 })).then(function(r){
  var ok=r.filter(Array.isArray),out=[],i,mx=Math.max.apply(0,ok.map(function(a){return a.length}).concat([0]));for(i=0;i<mx;i++)ok.forEach(function(a){if(a[i])out.push(a[i])});
  out.failed=r.length-ok.length;out.busy=r.some(function(x){return x.err==='busy'});return out});
}
window.FIND={norm:norm,parse:parse,guess:guess,build:build,readLink:readLink,searchStores:searchStores};
})();
