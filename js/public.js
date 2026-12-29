/* Public places: restrooms, water fountains, halls, front offices, lunch rooms, gyms, parking.
   Same rules as build.js. Every size is a common one unless the item links to an ADA guide. */
(function(){
var wood='#d9ab74',dark='#a9743f',grey='#c9ced6',blue='#7fb4d9',wht='#f7f7f2',teal='#7ecbb8',yel='#f7d56a',red='#ef8a78',grn='#a4cf86',wtr='#bfe3f5';
var C=['Restrooms and water','Halls and entrances','Offices and waiting','Lunch room and kitchen','Gym and stage','Cleaning and storage','Outside and parking'];
C.forEach(function(c){CATS.splice(CATS.indexOf('Access and safety'),0,c)});
var KW=['bathroom washroom lavatory toilet','hallway corridor entry lobby','business front desk reception','cafeteria dining restaurant food','gymnasium auditorium','janitor custodian closet','outdoor yard playground'];
var ADA='https://www.access-board.gov/ada/guides/';
function a(cat,id,n,s,w,d,h,c,x){var o={id:'p'+id,cat:C[cat]||'Access and safety',n:n,s:s,w:w,d:d,h:h||0,c:c,brand:'',link:'',t:1,kw:KW[cat]||''};for(var k in x||{})o[k]=k==='kw'?o.kw+' '+x[k]:x[k];if(o.link)delete o.t;STARTER.push(o)}
var W={wall:1};
/* Restrooms and water */
a(0,'font','Water fountain','fountain',18,19,38,grey,{wall:1,cols:1,kw:'waterfountain drinking bubbler'});
a(0,'font2','Water fountain, high and low','fountain',37,19,38,grey,{wall:1,cols:2,kw:'waterfountain drinking bubbler accessible'});
a(0,'bott','Water fountain with bottle filler','fountain',18,19,60,blue,{wall:1,cols:1,kw:'waterfountain drinking station'});
a(0,'cool','Water cooler','cooler',13,13,40,wht,{kw:'drinking'});
a(0,'stall','Restroom stall','stall',36,60,70,grey);
a(0,'stalla','Accessible restroom stall','stalla',60,60,70,blue,{brand:'ADA wheelchair stall, 60 in wide',link:ADA+'chapter-6-toilet-rooms/',kw:'wheelchair handicap'});
a(0,'uri','Urinal','urinal',18,14,26,wht,W);
a(0,'scr','Urinal screen','divider',18,1.5,48,grey);
a(0,'sinks','Counter with sinks','basins',90,22,34,wht,{wall:1,cols:3});
a(0,'wsink','Wall sink','basins',20,18,34,wht,{wall:1,cols:1});
a(0,'mirr','Mirror','bar',36,1.5,36,wtr,W);
a(0,'grab','Grab bar, 42 in','bar',42,3,2,grey,W);
a(0,'grab3','Grab bar, 36 in','bar',36,3,2,grey,W);
a(0,'dry','Hand dryer','switch',11,7,13,wht,W);
a(0,'towel','Paper towel holder','switch',12,5,16,grey,W);
a(0,'soap','Soap dispenser','switch',5,4,9,wht,W);
a(0,'babyc','Baby changing station, folded down','mat',35,22,20,wht,W);
a(0,'rsign','Restroom sign','sign',8,1,8,blue,W);
/* Halls and entrances */
a(1,'lock','Row of lockers','lockers',72,15,72,blue,{wall:1,cols:6});
a(1,'elev','Elevator','elev',80,65,96,grey,{kw:'lift'});
a(1,'mat','Entry mat','mat',72,48,0,'#8d94a0',{kw:'rug door'});
a(1,'sec','Security or sign-in desk','recep',72,48,42,wood,{kw:'check in guard visitor'});
a(1,'metal','Walk-through metal detector','gate',35,23,87,grey,{kw:'security'});
a(1,'line','Rope or belt line posts','stanch',84,14,40,'#5f7fb0',{kw:'queue stanchion'});
a(1,'trophy','Display or trophy case','showcase',72,18,78,wood,W);
a(1,'buln','Hall bulletin board','board',72,2,48,yel,W);
a(1,'dir','Directory or map sign','sign',36,2,48,teal,W);
a(1,'rsgn','Room sign','sign',8,1,8,teal,W);
a(1,'stro','Stroller or wheelchair parking','clear',60,48,0,blue);
a(1,'coatr','Coat rack','plantless',20,20,70,dark);
/* Offices and waiting */
a(2,'recep','Reception desk','recep',96,72,42,wood,{kw:'front desk'});
a(2,'chk','Checkout counter','register',72,30,36,wood,{kw:'store shop cash register'});
a(2,'seats','Row of waiting chairs','seats',69,24,32,blue,{cols:3,kw:'waiting room'});
a(2,'wch','Waiting chair with arms','seats',24,24,32,blue,{cols:1,kw:'waiting room'});
a(2,'coff','Coffee table','table',42,22,17,wood);
a(2,'conf','Conference table, seats 8','round',96,44,30,wood,{kw:'meeting'});
a(2,'conf2','Conference table, seats 12','round',144,48,30,wood,{kw:'meeting'});
a(2,'cub','Office cubicle','cubicle',72,72,54,grey);
a(2,'copy','Copy machine','printer',45,28,46,grey,{kw:'copier printer'});
a(2,'broch','Brochure rack','shelf',24,14,60,grey,{cols:2,kw:'flyer pamphlet'});
a(2,'kiosk','Kiosk or sign-in tablet','screen',18,18,48,grey,{kw:'touch screen'});
a(2,'atm','ATM','vend',20,26,58,grey,{kw:'cash bank'});
a(2,'exam','Exam table or cot','cot',72,27,31,teal,{kw:'nurse clinic first aid'});
a(2,'curt','Privacy curtain','curtain',84,4,84,teal,{kw:'nurse clinic'});
a(2,'pod','Podium','carrel',25,20,46,dark,{kw:'lectern'});
/* Lunch room and kitchen */
a(3,'lunch','Lunch table with benches','bencht',145,59,29,wood);
a(3,'lunchs','Lunch table with 12 stools','stoolt',145,59,29,wood);
a(3,'booth','Booth, seats 4','bencht',48,66,42,red);
a(3,'cafe','Cafe table, 30 in','round',30,30,30,wood);
a(3,'high','High chair','chair',23,23,40,wood);
a(3,'vend','Vending machine','vend',39,33,72,red,{kw:'snack drink soda'});
a(3,'serve','Serving line, hot food','wells',72,30,35,grey,{cols:4});
a(3,'salad','Salad bar','wells',60,28,54,grn,{cols:4});
a(3,'tray','Tray and trash station','cabinet',48,24,48,grey);
a(3,'fr2','Commercial refrigerator, 2 door','cabinet',54,32,83,grey);
a(3,'rang','Commercial range, 6 burner','range6',36,32,60,grey,{kw:'stove oven'});
a(3,'prep','Steel prep table','table',72,30,36,grey);
a(3,'sink3','Three part sink','basins',90,27,44,grey,{wall:1,cols:3});
a(3,'hands','Hand washing sink','basins',17,15,13,grey,{wall:1,cols:1});
a(3,'ice','Ice machine','cabinet',30,34,78,grey);
a(3,'micro','Microwave','switch',20,16,12,grey);
a(3,'coffee','Coffee station','table',48,24,36,dark);
/* Gym and stage */
a(4,'blea','Bleachers','bleach',180,72,48,wood,{rows:4,kw:'seats stands'});
a(4,'hoop','Basketball hoop','hoop',72,48,120,red,W);
a(4,'stage','Stage','platform',240,144,32,wood);
a(4,'stgp','Portable stage piece, 4 x 8 ft','platform',96,48,16,'#8d94a0');
a(4,'aud','Row of auditorium seats','seats',132,28,34,red,{cols:6,kw:'theater'});
a(4,'fold','Row of folding chairs','seats',108,18,30,grey,{cols:6});
a(4,'proj','Projector screen','screen',100,5,60,wht,W);
/* Cleaning and storage */
a(5,'mops','Mop sink','tub',24,24,10,wht);
a(5,'jcart','Cleaning cart','cart',46,21,38,yel);
a(5,'wire','Wire shelving','shelf',48,18,72,grey,{cols:2});
a(5,'pall','Warehouse shelving','shelf',96,42,120,'#e79a4b',{cols:2,kw:'pallet rack'});
a(5,'roll','Rolling trash can','stool',28,28,38,grey);
a(5,'tri','Trash and recycling station','basins',54,20,36,grn,{cols:3});
/* Outside and parking */
a(6,'park','Parking space','park',108,216,0,grey,{kw:'car'});
a(6,'parka','Accessible parking with aisle','parka',156,216,0,blue,{brand:'ADA minimum, 8 ft space and 5 ft aisle',link:ADA+'chapter-5-parking/',kw:'handicap wheelchair car'});
a(6,'bus','Bus parking space','park',144,480,0,yel);
a(6,'bike','Bike rack','bikes',72,72,34,grey,{cols:4});
a(6,'pic','Picnic table','bencht',72,60,30,wood);
a(6,'pbe','Park bench','sofa',60,24,33,dark);
a(6,'dump','Dumpster','cabinet',72,66,55,grn,{kw:'trash garbage'});
a(6,'boll','Bollard','stool',7,7,40,yel,{kw:'post'});
a(6,'flag','Flagpole','stool',8,8,240,grey);
a(6,'mailb','Mailbox','cabinet',21,20,50,blue);
/* Access and safety */
a(9,'exit','Exit sign','sign',12,2,8,red,W);
a(9,'aed','AED cabinet','switch',17,7,17,red,{wall:1,kw:'defibrillator'});
a(9,'pull','Fire alarm pull','switch',4,3,5,red,W);
a(9,'fcab','Fire extinguisher cabinet','switch',13,6,27,red,W);
a(9,'sani','Hand sanitizer stand','stool',12,12,48,wht);
a(9,'cam','Security camera','switch',5,5,5,grey,W);
a(9,'opener','Automatic door button','switch',5,2,5,blue,{wall:1,kw:'accessible push'});
a(9,'refuge','Area of refuge, one wheelchair','wheelchair',30,48,0,grn);
Object.assign(SEC,{basins:['sink','sinks'],seats:['seat','seats'],lockers:['locker','lockers'],fountain:['fountain','fountains']});
Object.assign(FLOOR,{bar:1,sign:1,curtain:1,park:1,parka:1});
/* ---- drawings ---- */
function n2(v){return Math.round(v*100)/100}
function R(x,y,w,h,f,e,r){return '<rect x="'+n2(x)+'" y="'+n2(y)+'" width="'+n2(Math.max(0,w))+'" height="'+n2(Math.max(0,h))+'" rx="'+n2(r||0)+'" fill="'+f+'" '+(e||'')+'/>'}
function E(x,y,a,b,f,e){return '<ellipse cx="'+n2(x)+'" cy="'+n2(y)+'" rx="'+n2(a)+'" ry="'+n2(b)+'" fill="'+f+'" '+(e||'')+'/>'}
function L(p,e){return '<path d="'+p+'" fill="none" '+(e||'')+'/>'}
var NSS='vector-effect="non-scaling-stroke"';
function each(n,f){for(var i=0,o='';i<n;i++)o+=f(i);return o}
function pot(q,x,y,w,d){return R(x-w/2,y,w,d*.28,'#fff',q.st,1.5)+E(x,y+d*.63,w*.42,d*.35,'#fff',q.st)+E(x,y+d*.64,w*.27,d*.23,'#dff0f8',q.thin)}
function wallsOf(q,g0,g1){/* side and back walls, with the doorway from g0 to g1 along the front */return L('M'+n2(g0)+' '+-q.y+'H'+q.x+'V'+q.y+'H'+-q.x+'V'+-q.y+'H'+n2(g1),'stroke="'+shade(q.c,-.5)+'" stroke-width="2.4" '+NSS)}
function tables(q,seat){var t=q.d*.5;return seat+R(q.x,-t/2,q.w,t,q.c,q.st,1.5)}
function wheel(x,y,s,c){return '<g transform="translate('+n2(x)+' '+n2(y)+') scale('+n2(s/24)+')" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="-1" cy="-10" r="1.6" fill="'+c+'"/><path d="M-1 -6V2H6L9 9M-1 -3H5M-4 -1A6.5 6.5 0 1 0 5 7"/></g>'}
function lot(q,x,w){return R(x,q.y,w,q.d,q.c,'fill-opacity=".14"')+L('M'+n2(x)+' '+-q.y+'V'+q.y+'M'+n2(x+w)+' '+-q.y+'V'+q.y,'stroke="'+q.ink+'" stroke-width="2.4" '+NSS)}
var D={
 fountain:['Water fountain',function(q){var n=q.e.cols||1,s=q.w/n;return each(n,function(i){var x=q.x+s*i;return R(x+s*.03,q.y,s*.94,q.d,q.c,q.st,Math.min(s,q.d)*.14)+E(x+s/2,q.d*.08,s*.34,q.d*.27,wtr,q.thin)+E(x+s/2,q.d*.08,s*.05,s*.05,q.ink)+R(x+s*.42,q.y+q.d*.09,s*.16,q.d*.16,q.k,q.thin,1)})}],
 cooler:['Water cooler',function(q){return q.B(1.5)+E(0,-q.d*.08,q.w*.36,q.d*.36,wtr,q.thin)+R(-q.w*.2,q.d*.34,q.w*.4,q.d*.1,q.ink)}],
 stall:['Restroom stall',function(q){var g=Math.min(24,q.w*.68),r=g/2;return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".3"')+pot(q,0,q.y+1,Math.min(18,q.w*.5),Math.min(28,q.d*.47))+wallsOf(q,-r,r)+L('M'+n2(-r)+' '+-q.y+'V'+n2(-q.y-g),'stroke="'+q.ink+'" stroke-width="2.6" '+NSS)+L('M'+n2(-r)+' '+n2(-q.y-g)+'A'+n2(g)+' '+n2(g)+' 0 0 1 '+n2(r)+' '+-q.y,'stroke="'+q.ink+'" stroke-width="1" stroke-dasharray="4 4" '+NSS)}],
 stalla:['Accessible stall',function(q){var x=q.x+Math.min(17,q.w*.3),g=Math.min(32,q.w*.55),e=-q.x-4;return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".24"')+R(q.x+1,q.y+12,1.8,Math.min(42,q.d*.7),q.ink)+R(q.x+6,q.y+1,Math.min(36,q.w*.6),1.8,q.ink)+pot(q,x,q.y+2,Math.min(18,q.w*.3),Math.min(28,q.d*.47))+wheel(q.w*.2,q.d*.14,q.m*.36,shade(q.c,-.5))+wallsOf(q,e-g,e)+L('M'+n2(e-g)+' '+-q.y+'H'+n2(e),'stroke="'+q.ink+'" stroke-width="1.4" stroke-dasharray="4 4" '+NSS)}],
 urinal:['Urinal',function(q){return '<path d="M'+q.x+' '+q.y+'H'+-q.x+'V'+n2(q.d*.05)+'Q'+-q.x+' '+-q.y+' 0 '+-q.y+'Q'+q.x+' '+-q.y+' '+q.x+' '+n2(q.d*.05)+'Z" fill="'+q.c+'" '+q.st+'/>'+E(0,q.d*.04,q.w*.28,q.d*.27,'#dff0f8',q.thin)}],
 basins:['Counter with sinks or bins',function(q){var n=q.e.cols||1,s=q.w/n,k=Math.min(s*.36,q.d*.42),wet=q.e.b!=='ptri'&&q.e.id!=='ptri';return q.B(1.2)+each(n,function(i){var x=q.x+s*(i+.5);return wet?E(x,q.d*.09,k,q.d*.3,wtr,q.thin)+R(x-.9,q.y+q.d*.06,1.8,q.d*.26,'#8d94a0'):E(x,0,q.d*.28,q.d*.28,'#3d4550',q.thin)})}],
 bar:['Bar or mirror',function(q){return q.B(q.d*.4)}],
 sign:['Sign',function(q){return q.B(.3)+R(q.x+q.w*.08,-q.y-q.d*.35,q.w*.84,q.d*.35,q.k)}],
 lockers:['Lockers',function(q){var n=q.e.cols||6,s=q.w/n;return q.B(.5)+each(n,function(i){var x=q.x+s*i;return (i?L('M'+n2(x)+' '+q.y+'V'+-q.y,q.thin):'')+R(x+s*.74,-q.y-q.d*.17,s*.1,q.d*.17,q.ink)})+L('M'+q.x+' '+n2(-q.y-q.d*.17)+'H'+-q.x,q.thin)}],
 elev:['Elevator',function(q){var g=Math.min(42,q.w*.6)/2;return q.B(.5)+R(q.x+q.w*.07,q.y+q.d*.08,q.w*.86,q.d*.8,q.l,q.thin)+L('M'+n2(q.x+q.w*.07)+' '+n2(q.y+q.d*.08)+'L'+n2(-q.x-q.w*.07)+' '+n2(-q.y-q.d*.12)+'M'+n2(-q.x-q.w*.07)+' '+n2(q.y+q.d*.08)+'L'+n2(q.x+q.w*.07)+' '+n2(-q.y-q.d*.12),q.thin)+R(-g,-q.y-q.d*.07,g-.4,q.d*.07,q.k,q.st)+R(.4,-q.y-q.d*.07,g-.4,q.d*.07,q.k,q.st)}],
 recep:['Reception desk',function(q){var t=Math.min(28,q.m*.4),x=-q.x,y=-q.y;return '<path d="M'+q.x+' '+y+'H'+x+'V'+q.y+'H'+n2(x-t)+'V'+n2(y-t)+'H'+q.x+'Z" fill="'+q.c+'" '+q.st+' stroke-linejoin="round"/>'+R(q.x,y-t*.3,q.w,t*.3,q.k,q.st)+R(q.x+q.w*.2,y-t*.8,q.w*.16,t*.3,'#3d4550')}],
 register:['Checkout counter',function(q){return q.B(1)+R(q.x+q.w*.62,q.y+q.d*.2,q.w*.24,q.d*.5,'#3d4550',q.thin,1)+R(q.x+q.w*.66,q.y+q.d*.27,q.w*.16,q.d*.18,'#7fc7e8')+R(q.x+q.w*.06,q.y+q.d*.16,q.w*.46,q.d*.68,q.l,q.thin,1)}],
 gate:['Walk-through gate',function(q){return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".22"')+R(q.x,q.y,q.w*.1,q.d,q.k,q.st,.6)+R(-q.x-q.w*.1,q.y,q.w*.1,q.d,q.k,q.st,.6)}],
 stanch:['Rope line posts',function(q){var r=Math.min(q.d/2,q.w/6),e=-q.x-r;return L('M'+n2(-e)+' 0H'+n2(e),'stroke="'+q.c+'" stroke-width="'+n2(r*.4)+'"')+[-e,0,e].map(function(x){return E(x,0,r,r,'#59615c',q.st)+E(x,0,r*.35,r*.35,'#dfe5e1')}).join('')}],
 showcase:['Display case',function(q){return q.B(.6)+R(q.x+q.w*.03,q.y+q.d*.16,q.w*.94,q.d*.68,'#dff0f8',q.thin)+each(4,function(i){return E(q.x+q.w*(i+.5)/4,0,q.d*.15,q.d*.15,'#f7d56a',q.thin)})}],
 plantless:['Coat rack',function(q){return E(0,0,q.w*.2,q.d*.2,q.k,q.st)+each(6,function(i){var a=i*Math.PI/3;return L('M0 0L'+n2(Math.cos(a)*q.w*.42)+' '+n2(Math.sin(a)*q.d*.42),'stroke="'+q.ink+'" stroke-width="1.4"')+E(Math.cos(a)*q.w*.42,Math.sin(a)*q.d*.42,q.m*.07,q.m*.07,q.c,q.st)})}],
 seats:['Row of seats',function(q){var n=q.e.cols||3,s=q.w/n;return each(n,function(i){var x=q.x+s*i;return R(x+s*.1,q.y+q.d*.12,s*.8,q.d*.86,q.c,q.st,q.d*.1)+R(x+s*.04,q.y,s*.92,q.d*.2,q.k,q.st,q.d*.06)})}],
 cubicle:['Office cubicle',function(q){var t=Math.min(26,q.m*.36);return R(q.x,q.y,q.w,q.d,q.c,'fill-opacity=".22"')+'<path d="M'+q.x+' '+q.y+'H'+-q.x+'V'+n2(q.y+t)+'H'+n2(q.x+t)+'V'+-q.y+'H'+q.x+'Z" fill="'+wood+'" '+q.thin+'/>'+E(q.w*.12,q.d*.1,q.m*.14,q.m*.14,'#8fa3b8',q.st)+L('M'+q.x+' '+-q.y+'V'+q.y+'H'+-q.x+'V'+-q.y,'stroke="'+q.ink+'" stroke-width="3.4" '+NSS)}],
 curtain:['Curtain',function(q){var n=Math.max(3,Math.round(q.w/8)),s=q.w/n;return L('M'+q.x+' 0'+each(n,function(i){return 'q'+n2(s/2)+' '+n2((i%2?1:-1)*q.d)+' '+n2(s)+' 0'}),'stroke="'+shade(q.c,-.3)+'" stroke-width="2.6" '+NSS)}],
 bencht:['Table with benches',function(q){var b=q.d*.17;return tables(q,R(q.x+q.w*.02,q.y,q.w*.96,b,q.k,q.st,1.5)+R(q.x+q.w*.02,-q.y-b,q.w*.96,b,q.k,q.st,1.5))+L('M0 '+n2(-q.d*.25)+'V'+n2(q.d*.25),q.thin)}],
 stoolt:['Table with stools',function(q){var n=Math.max(1,Math.round(q.w/24)),s=q.w/n,r=Math.min(6.5,s*.3,q.d*.11);return tables(q,each(n,function(i){var x=q.x+s*(i+.5);return E(x,q.y+r,r,r,blue,q.st)+E(x,-q.y-r,r,r,blue,q.st)}))+L('M0 '+n2(-q.d*.25)+'V'+n2(q.d*.25),q.thin)}],
 vend:['Vending machine',function(q){return q.B(1)+R(q.x+q.w*.07,-q.y-q.d*.2,q.w*.58,q.d*.2,'#dff0f8',q.thin)+R(q.x+q.w*.74,-q.y-q.d*.2,q.w*.18,q.d*.2,'#3d4550',q.thin)}],
 wells:['Food line',function(q){var n=q.e.cols||4,s=q.w*.96/n;return q.B(1)+R(q.x,-q.y-q.d*.18,q.w,q.d*.18,q.k,q.thin)+each(n,function(i){return R(q.x+q.w*.02+s*(i+.08),q.y+q.d*.12,s*.84,q.d*.58,['#ef9a6a','#a4cf86','#f7d56a','#d98a6a'][i%4],q.thin,1.5)})}],
 range6:['Range with 6 burners',function(q){return q.B(1)+each(6,function(i){return E(q.x+q.w*(.2+.3*(i%3)),q.y+q.d*(i<3?.25:.62),q.m*.12,q.m*.12,'#3d4550',q.thin)})+R(q.x,-q.y-q.d*.12,q.w,q.d*.12,q.k)}],
 bleach:['Bleachers',function(q){var n=q.e.rows||4,s=q.d/n;return q.B(.6)+each(n,function(i){return R(q.x,q.y+s*i,q.w,s*.42,q.k,q.thin)})+L('M'+n2(-q.w*.03)+' '+q.y+'V'+-q.y+'M'+n2(q.w*.03)+' '+q.y+'V'+-q.y,q.thin)}],
 hoop:['Basketball hoop',function(q){var r=Math.min(9,q.w*.14,q.d*.22);return R(-2,q.y,4,q.d*.5,'#8d94a0',q.thin)+R(q.x,q.y+q.d*.5,q.w,2.4,'#fff',q.st)+E(0,q.y+q.d*.5+r+6,r,r,'none','stroke="'+shade(q.c,-.2)+'" stroke-width="3" '+NSS)+L('M0 '+n2(q.y+q.d*.5+2.4)+'v4','stroke="'+shade(q.c,-.2)+'" stroke-width="3" '+NSS)}],
 park:['Parking space',function(q){return lot(q,q.x,q.w)}],
 parka:['Accessible parking',function(q){var a=q.w*60/156,b=q.w-a,p='',y;for(y=q.y+a;y<-q.y;y+=18)p+='M'+n2(-q.x-a)+' '+n2(y)+'L'+-q.x+' '+n2(y-a);return lot(q,q.x,b)+lot(q,-q.x-a,a)+L(p,'stroke="'+shade(q.c,-.35)+'" stroke-width="2" '+NSS)+wheel(q.x+b/2,q.d*.1,Math.min(b*.6,60),shade(q.c,-.5))}],
 bikes:['Bike rack',function(q){var n=q.e.cols||4,s=q.w/n;return each(n,function(i){var x=q.x+s*(i+.5),r=q.d*.16;return L('M'+n2(x)+' '+n2(q.y+r)+'V'+n2(-q.y-r),'stroke="'+q.ink+'" stroke-width="1.6"')+R(x-1.1,q.y,2.2,r*2,'#3d4550',q.thin,1)+R(x-1.1,-q.y-r*2,2.2,r*2,'#3d4550',q.thin,1)+R(x-s*.28,q.y+r*2,s*.56,1.6,q.ink)})+R(q.x,q.y+q.d*.14,q.w,3,q.c,q.st,1)}]
};
Object.keys(D).forEach(function(k){SHAPES[k]=D[k][0]});
var base=window.drawShape;
window.drawShape=function(e){var f=Object.prototype.hasOwnProperty.call(D,e.s)&&D[e.s];if(!f)return base(e);var c=e.c||wood,w=e.w,d=e.d,st='stroke="'+shade(c,-.55)+'" '+NSS+' stroke-width="1.6"';return f[1]({e:e,w:w,d:d,x:-w/2,y:-d/2,m:Math.min(w,d),c:c,k:shade(c,-.16),l:shade(c,.4),ink:shade(c,-.68),st:st,thin:'stroke="'+shade(c,-.42)+'" '+NSS+' stroke-width="1"',B:function(r){return R(-w/2,-d/2,w,d,c,st,r||.6)}})};
/* keep each group together in the bank */
STARTER=STARTER.map(function(b,i){return [CATS.indexOf(b.cat),i,b]}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1]}).map(function(x){return x[2]});
/* ---- ready-made rooms, same format as QUICK in build.js ---- */
function row(id,n,x,y,dx,r,o){return Array.apply(0,Array(n)).map(function(_,i){return [id,x+dx*i,y,r||0,o]})}
var out=[[2,.5,'door',{out:1}]];
window.PUBCATS=C;
QUICK.splice(2,0,['Public places',[
 {id:'rrs',n:'Restroom with stalls',w:180,d:174,fp:'tile',c:'#4f9fd6',it:[['pstalla',34,34]].concat(row('pstall',3,82,34,36),[['psinks',52,159,180],['pmirr',52,170,180,{w:80}],['bin',112,162],['turn',62,106]]),dr:[[2,.18,'door',{out:1}]]},
 {id:'rru',n:'Restroom with stalls and urinals',w:216,d:174,fp:'tile',c:'#4f9fd6',it:[['pstalla',34,34]].concat(row('pstall',2,82,34,36),row('puri',2,157,11,34),[['pscr',174,13,90],['psinks',52,159,180],['pmirr',52,170,180,{w:80}],['bin',112,162],['turn',62,106]]),dr:[[2,.15,'door',{out:1}]]},
 {id:'fam',n:'Family restroom, accessible',w:108,d:96,fp:'tile',c:'#4f9fd6',it:[['btoil',21,18],['pgrab',5,36,-90],['pgrab3',28,5],['pwsink',88,12],['pbabyc',93,74,90],['turn',46,63]],dr:[[2,.6,'door',{out:1}]]},
 {id:'hal2',n:'Hallway with lockers and water',w:360,d:96,fp:'tile',c:'#9a7b57',it:[['plock',40,11],['plock',112,11],['pfont2',178,13],['plock',244,11],['plock',316,11]],dr:[[1,.5,'frame',{w:60}],[3,.5,'frame',{w:60}]]},
 {id:'lob',n:'Lobby with front desk',w:264,d:192,fp:'tile',c:'#e0a92e',it:[['precep',68,56],['offch',52,40,180],['pseats',210,16],['pseats',248,72,90],['pcoff',202,66],['plant',152,14],['pfont',20,150,-90],['pmat',132,164]],dr:[[2,.5,'door2',{out:1}]]},
 {id:'wait',n:'Waiting room',w:168,d:144,fp:'carpet',c:'#4fb39a',it:[['pseats',56,16],['pseats',152,50,90],['pcoff',62,62],['plant',118,14],['pcool',12,126,-90],['pbroch',11,96,-90]],dr:[[2,.5,'door',{out:1}]]},
 {id:'meet',n:'Meeting room',w:216,d:156,fp:'carpet',c:'#8a6fc0',it:[['pconf2',108,78]].concat(row('offch',4,54,38,36,180),row('offch',4,54,118,36),[['pproj',7,78,-90]]),dr:[[2,.88,'door',{out:1,w:36}]]},
 {id:'cafe',n:'Lunch room',w:432,d:336,fp:'check',c:'#e0a92e',it:[['pserve',150,21],['psalad',224,20],['pfr2',34,22],['pvend',322,22],['pvend',364,22],['plunch',114,122],['plunch',310,122],['plunch',114,218],['plunch',310,218],['ptray',36,318,180],['pfont2',340,322,180]],dr:[[2,.5,'door2',{out:1}]]},
 {id:'nurse',n:'Nurse or first aid room',w:168,d:132,fp:'tile',c:'#ef7b5c',it:[['pexam',42,18],['pcurt',42,42],['pwsink',98,13],['cab',142,14],['hir48',132,82,90],['offch',100,82,90]],dr:[[2,.25,'door',{out:1}]]},
 {id:'brk',n:'Staff break room',w:204,d:180,fp:'tile',c:'#4fb39a',it:[['bfri',21,20],['sink',66,16],['pcoffee',118,16],['pvend',178,20],['tr48',112,120],['vir9018',112,87,180],['vir9018',112,153],['vir9018',79,120,90],['vir9018',145,120,-90]],dr:[[2,.18,'door',{out:1}]]},
 {id:'jan',n:'Janitor closet',w:96,d:84,fp:'concrete',c:'#7d8a84',it:[['pmops',17,17],['pwire',64,13],['pjcart',16,56,90]],dr:[[2,.35,'door',{out:1}]]}]]);
})();
