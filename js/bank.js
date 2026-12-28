/* Starter item bank. Sizes in inches: w = side to side, d = front to back, h = height.
   Items with a brand and a link use the size printed on that listing (checked December 2026).
   Items marked t:1 are common sizes, not one product. */
window.CATS=['Desks and tables','Seating','Storage','Rugs and floor','Boards and tech','Centers and play','Calm and sensory','Teacher space','Doors, windows, power','Access and safety'];
(function(){
var W='https://www.webstaurantstore.com/',S='https://www.staples.com/',L='https://www.lakeshorelearning.com/products/classroom-furniture/',D='https://www.dimensions.com/element/';
var c=window.CATS,out=[];
function a(cat,id,n,s,w,d,h,col,brand,link,x){var o={id:id,cat:c[cat],n:n,s:s,w:w,d:d,h:h||0,c:col,brand:brand||'',link:link||''};if(!link&&!brand)o.t=1;for(var k in x||{})o[k]=x[k];out.push(o)}
var wood='#e2b981',blue='#7fb4d9',grey='#c9ced6',teal='#7ecbb8',yel='#f7d56a',red='#ef8a78',pur='#b9a3dd',grn='#a4cf86',wht='#f7f7f2';
/* Desks and tables */
a(0,'vir785','Student desk, open front','desk',24,18,31,wood,'Virco 785',W+'virco-785-series-785mbb-24-x-18-x-23-31-set-of-2-char-black-adjustable-height-student-desks-with-medium-oak-desktops-and-open-front-steel-book-boxes/976785MP1MO.html');
a(0,'vir9400','Desk and chair combo','combo',24,36.5,30.75,wood,'Virco 9400BR','https://schooloutlet.com/9400BR_Student_Classroom_Chair_Desk_p/9400br.htm');
a(0,'vir9700','Tablet arm desk','combo',18.75,31,30.5,wood,'Virco 9700BR',W+'virco-9000-series-9700br-18/9769700P2BG.html');
a(0,'flakid','Kidney table','kidney',72,48,25.125,wood,'Flash Furniture',S+'flash-furniture-kidney-activity-table-oak-xua4872kidoaktp/product_130149');
a(0,'lakmod','Horseshoe group table','horseshoe',72,48,34,wood,'Lakeshore Modern Edge',L+'tables-desks/modern-edge-mobile-group-table/p/LK830/');
a(0,'lakjr','Horseshoe group table, low','horseshoe',72,48,26,wood,'Lakeshore Flex-Space Jr.',L+'tables-desks/mobile-group-table/p/LK357/');
a(0,'corkid','Kidney table, dry erase top','kidney',72,48,29,wht,'Correll',S+'correll-kidney-shaped-activity-table-72-x-48-height-adjustable-frosty-white-black-a4872de-kid-80/product_24593588');
a(0,'flatrap','Trapezoid table','trap',57,29,30.25,wood,'Flash Furniture',S+'flash-furniture-wren-trapezoid-activity-table-29-x-57-height-adjustable-oak-xua3060trpoakha/product_257978');
a(0,'t2448','Rectangle table, 2 x 4 ft','table',48,24,30,wood);
a(0,'t3060','Rectangle table, 2.5 x 5 ft','table',60,30,30,wood);
a(0,'t3072','Rectangle table, 2.5 x 6 ft','table',72,30,30,wood);
a(0,'t3672','Rectangle table, 3 x 6 ft','table',72,36,30,wood);
a(0,'tsq','Square table','table',36,36,30,wood);
a(0,'tr36','Round table, 3 ft','round',36,36,30,wood);
a(0,'tr48','Round table, 4 ft','round',48,48,30,wood);
a(0,'thalf','Half round table','half',60,30,30,wood);
a(0,'carrel','Study carrel','carrel',36,24,48,wood);
a(0,'stand','Standing desk','desk',28,20,42,wood);
/* Seating */
a(1,'vir9018','Student chair, 18 in seat','chair',18.75,21.5,30.625,blue,'Virco 9018',W+'virco-9000-series-9018-18/9769018P2BK.html');
a(1,'vir9010','Small chair, 10 in seat','chair',14.625,15,18.375,red,'Virco 9010','https://www.walmart.com/ip/27674457');
a(1,'kore14','Wobble chair, 14 in','stool',13.75,13.75,14,grn,'Kore Kids','https://www.dickblick.com/products/kore-design-kids-wobble-stools/');
a(1,'kore12','Wobble chair, 12 in','stool',14,14,12,teal,'Kore Pre-School','https://www.officedepot.com/a/products/711453/Kore-Pre-School-Wobble-Chair-12/');
a(1,'stool','Stool','stool',13,13,18,grey);
a(1,'offch','Rolling chair','office',25,25,38,grey);
a(1,'rock','Floor rocker','bean',17,22,18,blue);
a(1,'bean','Bean bag','bean',35,35,28,pur);
a(1,'cush','Floor cushion','cushion',20,20,4,yel);
a(1,'bench','Bench','table',48,15,18,wood);
a(1,'couch','Kids couch','sofa',42,22,20,teal);
a(1,'love','Loveseat','sofa',58,33,33,teal);
/* Storage */
a(2,'jc25','25 cubby storage with trays','cubby',48,15,35.5,wood,'Jonti-Craft 0426JC','https://www.globalindustrial.com/p/25-tray-mobile-cubbie-w-trays-48w-x-15d-x-35-1-2h-gray-laminate-black-edge',{cols:5});
a(2,'jc15','15 cubby with paper slots','cubby',48,15,35.5,wood,'Jonti-Craft 0415JC',W+'jonti-craft-baltic-birch-0415jc-48-x-15-x-35-1-2-mobile-15-cubbie-wood-communication-and-storage-cabinet/5310415.html',{cols:5});
a(2,'jcisl','Two-sided storage island','cubby',48,28.5,29.5,wood,'Jonti-Craft 3093JC',W+'jc-2x-side-island-20-cubb/5313093.html',{cols:5});
a(2,'jclock','5 section coat locker','cubby',48,15,50.5,wood,'Jonti-Craft','https://www.schoolspecialty.com/jonti-craft-5-section-coat-locker-wood-48-x-15-x-50-12-inches-090652',{cols:5});
a(2,'jcstep','5 section coat locker with step','cubby',48,17.5,50.5,wood,'Jonti-Craft 0468JC','https://www.todaysclassroom.com/5-section-coat-locker-with-step-jonti-craft-0468jc/',{cols:5});
a(2,'kal22','KALLAX 2 x 2 cubes','shelf',30.375,15.375,30.375,wht,'IKEA',D+'ikea-kallax-shelf-unit-2x2',{cols:2,edge:2.875});
a(2,'kal42','KALLAX 4 x 2, on its side','shelf',57.875,15.375,30.375,wht,'IKEA',D+'ikea-kallax-shelf-unit-4x2',{cols:4,edge:2.875});
a(2,'kal24','KALLAX 2 x 4, tall','shelf',30.125,15.375,57.625,wht,'IKEA','https://www.ikea.com/us/en/p/kallax-shelf-unit-white-80275887/',{cols:2,edge:2.875});
a(2,'kal44','KALLAX 4 x 4','shelf',57.875,15.375,57.625,wht,'IKEA','https://www.ikea.com/us/en/p/kallax-shelf-unit-white-10637302/',{cols:4,edge:2.875});
a(2,'book3','Bookcase, 3 ft','shelf',36,12,48,wood,'','',{cols:3});
a(2,'cab','Tall storage cabinet','cabinet',36,18,72,grey);
a(2,'lat','Lateral file','cabinet',36,18,28,grey);
a(2,'cart3','Rolling cart','cart',17,14,31,teal);
a(2,'mail','Student mailboxes','cubby',30,12,16,wood,'','',{cols:3});
/* Rugs */
a(3,'rug30','Seating carpet for 30','ruggrid',144,108,0,blue,'Lakeshore A Place for Everyone',L+'classroom-carpets-rugs/a-place-for-everyone-classroom-carpets/p/TT483/',{cols:6,rows:5});
a(3,'rug20','Seating carpet for 20','ruggrid',108,96,0,blue,'Lakeshore A Place for Everyone',L+'classroom-carpets-rugs/a-place-for-everyone-classroom-carpets/p/TT483/',{cols:5,rows:4});
a(3,'rug12','Seating carpet for 12','ruggrid',96,72,0,blue,'Lakeshore A Place for Everyone',L+'classroom-carpets-rugs/a-place-for-everyone-classroom-carpets/p/TT483/',{cols:4,rows:3});
a(3,'rug69','Plain carpet, 6 x 9 ft','rug',108,72,0,teal,'Lakeshore Comfy',L+'classroom-carpets-rugs/comfy-rectangular-classroom-carpets/p/LC142/');
a(3,'rug46','Plain carpet, 4 x 6 ft','rug',72,48,0,pur,'Lakeshore Comfy',L+'classroom-carpets-rugs/comfy-rectangular-classroom-carpets/p/LC142/');
a(3,'rugr','Round rug, 6 ft','roundrug',72,72,0,yel);
a(3,'rugo','Oval rug, 6 x 9 ft','roundrug',108,72,0,grn);
a(3,'cot','Rest cot','cot',52,23,5,blue,'ECR4Kids','https://www.target.com/p/-/A-86080555');
a(3,'cott','Rest cot, toddler','cot',40,23,4.75,blue,'ECR4Kids','https://www.target.com/p/ecr4kids-stackable-kiddie-cot-assembled-toddler-size/-/A-1003866863');
a(3,'mat','Folding mat','mat',72,48,2,red);
/* Boards and tech */
a(4,'wb8','Whiteboard, 8 ft','board',96,2,48,wht,'','',{wall:1});
a(4,'wb4','Whiteboard, 4 ft','board',48,2,36,wht,'','',{wall:1});
a(4,'bb','Bulletin board, 6 ft','board',72,2,48,'#d9a566','','',{wall:1});
a(4,'ifp75','Interactive panel, 75 in, on wall','screen',67,4,40,'#3d4550','','',{wall:1});
a(4,'ifpst','Interactive panel on rolling stand','screenstand',67,30,72,'#3d4550');
a(4,'mwb','Rolling whiteboard, 6 ft','standboard',72,22,72,wht);
a(4,'comp','Computer station','compdesk',48,24,30,wood);
a(4,'lapc','Laptop cart','cabinet',36,24,40,grey);
a(4,'print','Printer stand','printer',24,20,30,grey);
a(4,'strip','Power strip','strip',12,2.5,2,wht);
a(4,'charge','Charging station','cart',20,14,12,grey);
/* Centers */
a(5,'jcsens','Sensory table','tub',42,23,24.5,wood,'Jonti-Craft 0285JC',W+'documents/specsheets/jon200__see-thru_sensory_tables__specsheets.pdf');
a(5,'jc3tub','Sensory table, 3 tubs','tub',59,20.5,24,wood,'Jonti-Craft 0885JC','https://todaysclassroom.com/3-tub-sensory-table-jonti-craft',{cols:3});
a(5,'browse','Book browser','shelf',48,15,26.5,wood,'Jonti-Craft Young Time 7113YT',W+'documents/specsheets/yt_storage.pdf',{cols:4});
a(5,'easel','Easel','easel',24,24,48,wood);
a(5,'kitch','Play kitchen','kitchen',40,15,38,wht);
a(5,'block','Block shelf','shelf',48,15,30,wood,'','',{cols:3});
a(5,'art','Art drying rack','cart',18,18,36,grey);
a(5,'pup','Puppet theater','carrel',48,24,52,red);
a(5,'listen','Listening center table','round',36,36,24,yel);
/* Calm */
a(6,'tent','Calm tent','tent',48,48,60,pur);
a(6,'crash','Crash pad','mat',60,48,8,teal);
a(6,'div','Room divider','divider',72,3,48,grey);
a(6,'swing','Swing space, clear floor','clear',96,96,0,teal);
a(6,'tramp','Mini trampoline','roundrug',38,38,9,grey);
a(6,'wedge','Wedge or ramp','mat',48,24,14,blue);
a(6,'visual','Visual schedule board','board',24,2,36,yel,'','',{wall:1});
/* Teacher */
a(7,'hir60','Teacher desk, two drawer stacks','tdesk',60,30,29.5,wood,'Hirsh',S+'hirsh-60-w-double-pedestal-teacher-s-desk-platinum-white-22645/product_24547835');
a(7,'hir48','Teacher desk, one drawer stack','tdesk',48,30,29.5,wood,'Hirsh',W+'documents/specsheets/hirsh_teachersdesks.pdf');
a(7,'hon4','4 drawer file cabinet','cabinet',15,26.5,52,grey,'HON 310',S+'hon-310-series-4-drawer-vertical-file-cabinet-letter-size-lockable-52-h-x-15-w-x-26-5-d-black-hon314pp/product_794404');
a(7,'hon2','2 drawer file cabinet','cabinet',15,26.5,29,grey,'HON 310',S+'hon-310-series-4-drawer-vertical-file-cabinet-letter-size-lockable-52-h-x-15-w-x-26-5-d-light-gray-hon314pq/product_794412');
a(7,'fridge','Mini fridge','cabinet',19,20,33,wht);
a(7,'bin','Trash can','stool',15,15,30,grey);
a(7,'recy','Recycling bin','table',20,11,30,blue);
a(7,'plant','Plant','plant',16,16,30,grn);
/* Room features */
a(8,'door','Door','door',36,5,80,wood,'','',{k:'door',wall:1});
a(8,'door2','Double door','door',72,5,80,wood,'','',{k:'door',wall:1,dbl:1});
a(8,'frame','Door frame, no door','door',36,5,80,wood,'','',{k:'door',wall:1,nodoor:1});
a(8,'win','Window','window',48,5,48,'#bfe3f5','','',{k:'window',wall:1});
a(8,'outlet','Outlet','outlet',4,2,0,yel,'','',{k:'outlet',wall:1});
a(8,'floorout','Floor outlet','flooroutlet',5,5,0,yel,'','',{k:'flooroutlet'});
a(8,'data','Internet jack','data',4,2,0,blue,'','',{k:'data',wall:1});
a(8,'switch','Light switch','switch',4,2,0,wht,'','',{k:'switch',wall:1});
a(8,'phone','Phone or intercom','switch',6,3,0,grey,'','',{k:'phone',wall:1});
a(8,'heat','Heater or vent unit','heater',60,12,28,grey,'','',{wall:1});
a(8,'sink','Sink and counter','sink',48,24,36,wht,'','',{wall:1});
a(8,'closet','Built-in closet','cabinet',48,24,84,wood,'','',{wall:1});
a(8,'col','Column','table',14,14,96,'#8d94a0');
/* Access */
var ab='https://www.access-board.gov/ada/guides/chapter-3-clear-floor-or-ground-space-and-turning-space';
a(9,'wc','Wheelchair space','wheelchair',30,48,0,blue,'ADA minimum clear floor space',ab);
a(9,'turn','Wheelchair turning circle','clearround',60,60,0,blue,'ADA minimum turning space',ab);
a(9,'path','Walkway, 3 ft wide','clear',96,36,0,grn);
a(9,'ext','Fire extinguisher','switch',8,6,20,red,'','',{wall:1});
a(9,'first','First aid kit','switch',12,4,12,red,'','',{wall:1});
a(9,'eyew','Eye wash','switch',14,10,12,grn,'','',{wall:1});
a(9,'change','Changing table','mat',72,28,34,teal);
window.STARTER=out;
})();
