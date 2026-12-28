/* PIN version (private/). Rooms are scrambled with a key made from the PIN before they are saved, shared, backed up or sent to a sheet.
   The PIN itself is never saved. AES-GCM, key from PBKDF2-SHA256. Loaded only by private/index.html. */
var LOCK=(function(){
 var ITER=600000,OLD='classroom-setup-v1',pin=null,salt=null,keys={},busy=false,dirty=false,idleT,last=Date.now(),L={open:false,mismatch:false},S=window.crypto&&crypto.subtle;
 function enc(u){return b64(u)}
 function dec(s){var b=atob(s.replace(/-/g,'+').replace(/_/g,'/')),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
 function rnd(n){return crypto.getRandomValues(new Uint8Array(n))}
 function keyFor(p,s,it){var k=p+'|'+s+'|'+it;return keys[k]||(keys[k]=S.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']).then(function(m){return S.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:dec(s),iterations:it},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}))}
 function pipe(u,T){return new Response(new Blob([u]).stream().pipeThrough(new T('gzip'))).arrayBuffer()}
 /* locked text looks like 1z.600000.salt.iv.data */
 L.seal=function(o){var u=new TextEncoder().encode(JSON.stringify(o)),z=!!window.CompressionStream,iv=rnd(12),s=salt;return Promise.all([z?pipe(u,CompressionStream):u,keyFor(pin,s,ITER)]).then(function(a){return S.encrypt({name:'AES-GCM',iv:iv},a[1],a[0])}).then(function(c){return ['1'+(z?'z':'p'),ITER,s,enc(iv),enc(new Uint8Array(c))].join('.')})};
 function unseal(t,p){var a=String(t||'').split('.');if(a.length!==5||!/^1[zp]$/.test(a[0])||!(+a[1]>=100000&&+a[1]<=5000000))return Promise.reject(new Error('damaged'));
  return keyFor(p||pin,a[2],+a[1]).then(function(k){return S.decrypt({name:'AES-GCM',iv:dec(a[3])},k,dec(a[4])).catch(function(){throw new Error('pin')})}).then(function(b){return a[0]==='1z'?pipe(b,DecompressionStream):b}).then(function(b){return JSON.parse(new TextDecoder().decode(b))})}
 /* ---- saving: one write at a time, always ending on the newest version ---- */
 L.save=function(){dirty=true;if(!busy)flush();return true};
 function flush(){if(!L.open)return;busy=true;dirty=false;var ok=false;L.seal(DB).then(function(t){ok=lsSet(KEY,t);if(ok){if(!api())flag('Locked and saved')}else{flag('Not saved');toast('This browser is out of space. Remove some uploaded photos or old rooms.')}},function(){flag('Not saved')}).then(function(){busy=false;L.ok=ok;if(dirty)flush()})}
 L.settled=function(){return new Promise(function(res){var n=0;(function w(){if(!busy&&!dirty||++n>200)res(L.ok!==false&&!busy&&!dirty);else setTimeout(w,20)})()})};
 function useDB(o){DB=Object.assign({rooms:[],custom:[],edits:{},prefs:{},gone:{}},o);if(!DB.prefs.code)DB.prefs.code=uid('cs-')+Math.random().toString(36).slice(2,10)}
 function adopt(p){pin=p;salt=enc(rnd(16));keys={}}
 /* ---- the lock screen ---- */
 function weak(p){if(p.length<6)return 'Use at least 6 numbers or letters.';if(/^(.)\1*$/.test(p)||'01234567890123456789'.indexOf(p)>=0||'98765432109876543210'.indexOf(p)>=0||/^(password|classroom|abcdef|qwerty)$/i.test(p))return 'That one is too easy to guess. Mix it up a little.';return ''}
 function tries(n){if(n==null)return lsGet(KEY+'-tries',{n:0,t:0});lsSet(KEY+'-tries',{n:n,t:Date.now()})}
 function wait(){var x=tries(),w=x.n<5?0:Math.min(300,30*Math.pow(2,Math.floor((x.n-5)/3)));return Math.max(0,Math.ceil(w-(Date.now()-x.t)/1000))}
 /* dots come from CSS, not a password box, so the browser does not save the PIN or fill it in for whoever sits down */
 function screen(o){var g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}
  g.innerHTML='<form class="sec gatebox" autocomplete="off"><svg class="padlock" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 19v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#1d2622" stroke-width="4"/><rect x="7" y="18" width="26" height="18" rx="4" fill="#ffcf3f" stroke="#1d2622" stroke-width="3"/><circle cx="20" cy="26" r="2.6"/><path d="M20 27v4" stroke="#1d2622" stroke-width="2.6"/></svg><h2>'+o.title+'</h2><p>'+o.text+'</p>'+o.fields.map(function(f){return '<label for="g-'+f[0]+'">'+f[1]+'</label><input type="text" class="pin" id="g-'+f[0]+'" autocomplete="off" data-1p-ignore data-lpignore="true" autocapitalize="off" spellcheck="false" maxlength="60">'}).join('')+'<label class="ck"><input type="checkbox" id="g-show"> Show what I type</label><p class="warn" role="alert"></p><div class="bar"><button class="pri grow" type="submit">'+o.go+'</button>'+(o.skip?'<button type="button" id="g-skip">'+o.skip+'</button>':'')+'</div>'+(o.foot||'')+'</form>';
  g.hidden=false;var f=$('form',g),warn=$('.warn',g),b=$('[type=submit]',g);
  $('#g-show').onchange=function(){var t=!this.checked;o.fields.forEach(function(x){$('#g-'+x[0]).classList.toggle('pin',t)})};
  if($('#g-skip'))$('#g-skip').onclick=function(){g.hidden=true;g.innerHTML='';o.onskip&&o.onskip()};
  f.onsubmit=function(e){e.preventDefault();var v={};o.fields.forEach(function(x){v[x[0]]=$('#g-'+x[0]).value});b.disabled=true;warn.textContent='';Promise.resolve().then(function(){return o.run(v)}).then(function(){g.hidden=true;g.innerHTML='';o.done&&o.done()}).catch(function(x){b.disabled=false;warn.textContent=x.message==='pin'?(o.bad||'That PIN does not open it. Try again.'):x.message==='damaged'?'That locked file or link is not complete. Get it again.':x.message;var i=$('#g-'+o.fields[0][0]);i.focus();i.select()})};
  if(o.wire)o.wire(g);$('#g-'+o.fields[0][0]).focus()}
 function two(v){var w=weak(v.a);if(w)throw new Error(w);if(v.a!==v.b)throw new Error('Those two do not match. Type them again.')}
 var NOTE='<p class="meta">Write the PIN down somewhere safe. It is not saved anywhere, so nobody can look it up or reset it, and locked rooms cannot be opened without it. Six or more numbers work. A longer mix of words and numbers is much harder to guess.</p>';
 function opened(then){L.open=true;document.body.classList.remove('locked');tries(0);watch();then()}
 /* open one locked thing: try this PIN first, then ask */
 L.unlockThing=function(t,title,text){return unseal(t).catch(function(e){if(e.message!=='pin')throw e;return new Promise(function(res,rej){var got;screen({title:title,text:text,fields:[['a','PIN']],go:'Open',skip:'Cancel',onskip:function(){rej(new Error('cancel'))},run:function(v){return unseal(t,v.a).then(function(o){got=o})},done:function(){res(got)}})})})};
 L.openShare=function(t){return L.unlockThing(t,'Type the PIN for this plan','It was locked with a different PIN than yours. Ask the person who sent it.').then(function(j){var r=cleanRoom(j);if(!r)throw new Error('damaged');return r})};
 L.begin=function(then){
  var m=location.hash.match(/^#locked=(.+)$/),saved=lsGet(KEY,null);
  if(!S)return screen({title:'This page needs a secure address',text:'Open it with https at the front.',fields:[['a','PIN']],go:'Open',run:function(){throw new Error('This browser cannot lock rooms here.')}});
  if(saved)return screen({title:'Type your PIN',text:'Your rooms are locked on this device.',fields:[['a','PIN']],go:'Unlock',
   run:function(v){var w=wait();if(w)throw new Error('Too many tries. Wait '+(w>60?Math.ceil(w/60)+' minutes':w+' seconds')+' and try again.');return unseal(saved,v.a).then(function(o){pin=v.a;salt=saved.split('.')[2];useDB(o)}).catch(function(e){if(e.message==='pin')tries(tries().n+1);throw e})},done:function(){opened(then)},
   foot:'<p class="meta"><button type="button" class="link" id="g-forgot">Forgot the PIN?</button></p><div id="g-reset" hidden><p class="meta">The PIN cannot be looked up. You can erase the locked rooms on this device and start over with a new PIN. This cannot be undone. A backup file or a Google Sheet still needs the old PIN too.</p><label for="g-er">Type ERASE to start over</label><div class="bar"><input id="g-er" class="grow" autocomplete="off"><button type="button" id="g-erb">Erase and start over</button></div></div>',
   wire:function(g){$('#g-forgot',g).onclick=function(){$('#g-reset',g).hidden=false;$('#g-er',g).focus()};$('#g-er',g).onkeydown=function(e){if(e.key==='Enter')e.preventDefault()};$('#g-erb',g).onclick=function(){if($('#g-er',g).value.trim()!=='ERASE')return $('.warn',g).textContent='Type ERASE in capital letters first.';localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-tries');L.begin(then)}}});
  function create(p){adopt(p);useDB({});L.open=true;L.save();return L.settled().then(function(ok){if(!ok){L.open=false;throw new Error('This browser is not letting the site save. Private browsing can cause that.')}})}
  if(m)return screen({title:'This plan is locked',text:'Type the PIN from the person who shared it. The same PIN will lock your copy on this device.',fields:[['a','PIN']],go:'Open the plan',run:function(v){return unseal(m[1],v.a).then(function(){return create(v.a)})},done:function(){opened(then)}});
  screen({title:'Choose a PIN',text:'Rooms you make here can only be seen or edited after typing it.',fields:[['a','New PIN'],['b','Type it again']],go:'Lock my rooms',run:function(v){two(v);return create(v.a)},done:function(){opened(then)},foot:NOTE})};
 L.change=function(){screen({title:'Change your PIN',text:'Links and backup files you already sent keep the old PIN.',fields:[['o','PIN now'],['a','New PIN'],['b','New PIN again']],go:'Change it',skip:'Cancel',bad:'The first box does not match your PIN now.',run:function(v){if(v.o!==pin)throw new Error('pin');two(v);return rekey(v.a)},done:function(){toast('PIN changed');pushAll()},foot:NOTE})};
 function rekey(p){var op=pin,os=salt;adopt(p);L.save();return L.settled().then(function(ok){if(!ok){pin=op;salt=os;throw new Error('That did not save, so your old PIN still works.')}})}
 function pushAll(){if(!api())return;DB.rooms.forEach(pushRoom);saveBank()}
 /* sheet: send locked, open what comes back */
 L.out=function(o,updated){return L.seal(o).then(function(t){return {id:o.id,name:'Locked plan',updated:updated||'',locked:t}})};
 L.incoming=function(r){function one(x){return x&&x.locked?unseal(x.locked).catch(function(e){if(e.message==='pin')e.locked=x.locked;throw e}):Promise.resolve(x)}return Promise.all([Promise.all((r.rooms||[]).map(one)),one(r.bank)]).then(function(a){L.mismatch=false;return {rooms:a[0],bank:a[1]}})};
 L.wrongPin=function(t,again){L.mismatch=true;flag('Sheet uses a different PIN');screen({title:'Your sheet uses a different PIN',text:'It was probably changed on another device. Type that PIN to match this one to it.',fields:[['a','PIN on the sheet']],go:'Match it',skip:'Not now',run:function(v){return unseal(t,v.a).then(function(){return rekey(v.a)})},done:function(){L.mismatch=false;again()}})};
 /* ---- locking again ---- */
 L.now=function(){if(!L.open)return;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();$('#printArea').innerHTML='';document.body.classList.add('locked');L.settled().then(function(){pin=null;keys={};L.open=false;try{history.replaceState(null,'',location.pathname)}catch(e){}location.reload()})};
 function due(){if(L.open&&Date.now()-last>(DB.prefs.idle||15)*60000)L.now()}
 function watch(){if(idleT)return;last=Date.now();['pointerdown','pointermove','keydown','wheel','touchstart'].forEach(function(n){addEventListener(n,function(){if(Date.now()-last>(DB.prefs.idle||15)*60000)return due();last=Date.now()},{passive:true,capture:true})});idleT=setInterval(due,10000);document.addEventListener('visibilitychange',due);
  /* another tab changed the PIN or erased: do not save over it */
  addEventListener('storage',function(e){if(e.key!==KEY)return;var s=lsGet(KEY,null);if(!s||s.split('.')[2]!==salt){L.open=false;dirty=false;pin=null;document.body.classList.add('locked');location.reload()}})}
 /* ---- rooms still in the regular version ---- */
 function old(){return Object.assign({rooms:[],custom:[],edits:{},prefs:{},gone:{}},lsGet(OLD,{}))}
 L.bring=function(host,again){var o=old();if(!o.rooms.length){host.innerHTML='';return}
  host.innerHTML='<section class="sec"><h2>Rooms in the regular version</h2><p>These are in this browser without a PIN. Moving one locks it here and takes it out of the regular version. Close any other Classroom Setup tabs first.</p><div class="bar">'+o.rooms.map(function(r){return '<button data-mv="'+esc(r.id)+'">Move '+esc(r.name)+'</button>'}).join('')+(o.rooms.length>1?'<button class="pri" data-mv="*">Move all '+o.rooms.length+'</button>':'')+'</div></section>';
  $$('[data-mv]',host).forEach(function(b){b.onclick=function(){$$('button',host).forEach(function(x){x.disabled=true});move(b.dataset.mv).then(function(n){toast(n===1?'Moved and locked 1 room':'Moved and locked '+n+' rooms')}).catch(function(e){toast(e.message)}).then(again)}})};
 function move(id){var o=old(),L1=o.rooms.filter(function(r){return id==='*'||r.id===id}),ids=[],now=new Date().toISOString();
  L1.forEach(function(r){var c=cleanRoom(clone(r));if(!c)return;ids.push(r.id);c.id=uid('r');c.updated=r.updated||now;DB.rooms.unshift(c)});
  (o.custom||[]).map(cleanItem).filter(Boolean).forEach(function(c){if(!DB.custom.some(function(x){return x.id===c.id}))DB.custom.push(c)});Object.keys(o.edits||{}).forEach(function(k){if(!DB.edits[k])DB.edits[k]=o.edits[k]});DB.bankUpdated=now;L.save();
  return L.settled().then(function(ok){if(!ok)throw new Error('That did not save, so nothing was taken out of the regular version.');var n=old();n.rooms=n.rooms.filter(function(r){return ids.indexOf(r.id)<0});ids.forEach(function(i){n.gone[i]=1});if(!lsSet(OLD,n))throw new Error('Copied here, but the regular version still has its copy.');
   var a=n.prefs.api||CFG.api;if(a)ids.forEach(function(i){fetch(a,{method:'POST',body:JSON.stringify({fn:'deleteRoom',args:[n.prefs.code,i]})}).catch(function(){})});pushAll();return ids.length})}
 return L})();
$('#lockb').onclick=LOCK.now;
