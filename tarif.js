// Malzeme, katkı ve tarif verisi; puanlama. Ekranla ilgisi yok, tek başına denenebilir
// sn: bir yüzün (tava, ızgara) ya da tümünün (haşla, fırın, fritöz) pişme süresi
export const YEM={
 biftek:{ad:'Dana biftek',g:250,f:42,et:1,sn:{tava:38,izgara:36,firin:110,hasla:120,friteuz:60}},
 kofte:{ad:'Dana köfte',g:150,f:22,et:1,sn:{tava:30,izgara:28,firin:90,hasla:90,friteuz:50}},
 tavuk:{ad:'Tavuk göğsü',g:140,f:18,et:1,sn:{tava:32,izgara:30,firin:95,hasla:90,friteuz:55}},
 kiyma:{ad:'Dana kıyma',g:25,f:5,et:1,sn:{tava:24,izgara:24,firin:70,hasla:60,friteuz:30}},
 kusbasi:{ad:'Kuşbaşı et',g:25,f:6,et:1,sn:{tava:30,izgara:28,firin:90,hasla:100,friteuz:40}},
 sosis:{ad:'Sosis',g:50,f:6,et:1,sn:{tava:20,izgara:18,firin:55,hasla:40,friteuz:22}},
 somon:{ad:'Somon fileto',g:200,f:48,et:1,sn:{tava:28,izgara:26,firin:80,hasla:70,friteuz:45}},
 levrek:{ad:'Levrek fileto',g:180,f:38,et:1,sn:{tava:24,izgara:22,firin:75,hasla:60,friteuz:40}},
 yumurta:{ad:'Yumurta',g:50,f:4,sn:{tava:22,izgara:22,firin:50,hasla:60,friteuz:25}},
 domates:{ad:'Domates',g:125,f:4,sn:{tava:26,izgara:24,firin:80,hasla:45,friteuz:30}},
 sogan:{ad:'Soğan',g:90,f:2,sn:{tava:24,izgara:24,firin:80,hasla:50,friteuz:28}},
 sarimsak:{ad:'Sarımsak',g:5,f:1,sn:{tava:14,izgara:14,firin:50,hasla:40,friteuz:14}},
 patates:{ad:'Patates',g:170,f:3,sn:{tava:45,izgara:45,firin:110,hasla:80,friteuz:45}},
 havuc:{ad:'Havuç',g:80,f:2,sn:{tava:36,izgara:36,firin:95,hasla:60,friteuz:40}},
 biber:{ad:'Biber',g:60,f:3,sn:{tava:22,izgara:22,firin:75,hasla:45,friteuz:26}},
 kapya:{ad:'Kırmızı biber',g:80,f:4,sn:{tava:24,izgara:24,firin:75,hasla:45,friteuz:28}},
 patlican:{ad:'Patlıcan',g:200,f:6,sn:{tava:36,izgara:32,firin:95,hasla:60,friteuz:36}},
 kabak:{ad:'Kabak',g:180,f:5,sn:{tava:28,izgara:28,firin:80,hasla:45,friteuz:32}},
 ispanak:{ad:'Ispanak',g:30,f:2,sol:1,sn:{tava:13,izgara:16,firin:45,hasla:25,friteuz:14}},
 mantar:{ad:'Mantar',g:20,f:2,sn:{tava:20,izgara:20,firin:65,hasla:40,friteuz:24}},
 salatalik:{ad:'Salatalık',g:120,f:3,sn:{tava:25,izgara:25,firin:80,hasla:40,friteuz:30}},
 marul:{ad:'Marul',g:15,f:1,sn:{tava:12,izgara:12,firin:40,hasla:20,friteuz:12}},
 limon:{ad:'Limon',g:75,f:3,sn:{tava:25,izgara:20,firin:80,hasla:50,friteuz:30}},
 tursu:{ad:'Turşu dilimi',g:10,f:1,sn:{tava:22,izgara:22,firin:60,hasla:40,friteuz:20}},
 mozzarella:{ad:'Mozzarella',g:100,f:16,eri:1,sn:{tava:14,izgara:14,firin:60,hasla:20,friteuz:12}},
 cheddar:{ad:'Cheddar dilimi',g:25,f:5,eri:1,sn:{tava:14,izgara:14,firin:45,hasla:20,friteuz:12}},
 kasar:{ad:'Kaşar peyniri',g:25,f:5,eri:1,sn:{tava:14,izgara:14,firin:50,hasla:20,friteuz:12}},
 beyazpeynir:{ad:'Beyaz peynir',g:50,f:8,sn:{tava:22,izgara:20,firin:60,hasla:40,friteuz:20}},
 zeytin:{ad:'Zeytin',g:5,f:1,sn:{tava:24,izgara:24,firin:70,hasla:50,friteuz:30}},
 altekmek:{ad:'Burger ekmeği (alt)',g:35,f:3,sn:{tava:16,izgara:16,firin:45,hasla:30,friteuz:16}},
 ustekmek:{ad:'Burger ekmeği (üst)',g:35,f:3,sn:{tava:16,izgara:16,firin:45,hasla:30,friteuz:16}},
 ekmek:{ad:'Tost ekmeği',ek:1,g:35,f:2,sn:{tava:18,izgara:16,firin:45,hasla:30,friteuz:16}},
 lavas:{ad:'Lavaş',ek:1,g:60,f:3,sn:{tava:14,izgara:12,firin:35,hasla:30,friteuz:14}},
 pizza:{ad:'Pizza hamuru',g:250,f:12,sn:{tava:60,izgara:60,firin:75,hasla:90,friteuz:50}},
 sucuk:{ad:'Sucuk',g:120,f:20,et:1,sn:{tava:18,izgara:16,firin:55,hasla:50,friteuz:20}},
 karides:{ad:'Karides',g:20,f:9,et:1,sn:{tava:20,izgara:18,firin:50,hasla:35,friteuz:24}},
 misir:{ad:'Mısır',g:220,f:6,sn:{tava:40,izgara:36,firin:95,hasla:70,friteuz:45}},
 cilek:{ad:'Çilek',g:16,f:2,sn:{tava:14,izgara:14,firin:40,hasla:20,friteuz:12}},
 muz:{ad:'Muz',g:110,f:5,sn:{tava:16,izgara:16,firin:45,hasla:25,friteuz:14}},
 elma:{ad:'Elma',g:150,f:4,sn:{tava:26,izgara:26,firin:70,hasla:45,friteuz:30}},
 nori:{ad:'Nori yaprağı',g:3,f:3,sn:{tava:8,izgara:8,firin:20,hasla:10,friteuz:6}},
 makisomon:{ad:'Somonlu maki',g:135,f:0,sar:1,sn:{tava:30,izgara:30,firin:60,hasla:40,friteuz:25}},
 makihiyar:{ad:'Salatalıklı maki',g:135,f:0,sar:1,sn:{tava:30,izgara:30,firin:60,hasla:40,friteuz:25}},
 kurabiye:{ad:'Kurabiye',g:30,f:0,hamur:1,sn:{tava:40,izgara:40,firin:42,hasla:60,friteuz:30}},
 buz:{ad:'Buz',g:20,f:0,sn:{tava:5,izgara:5,firin:5,hasla:5,friteuz:5}},
 // Kutudan dökülen taneliler
 makarna:{ad:'Makarna',g:180,f:8,yig:1,sn:{tava:120,izgara:120,firin:160,hasla:70,friteuz:60}},
 pirinc:{ad:'Pirinç',g:80,f:5,yig:1,sn:{tava:120,izgara:120,firin:160,hasla:65,friteuz:60}},
 mercimek:{ad:'Mercimek',g:70,f:4,yig:1,sn:{tava:120,izgara:120,firin:160,hasla:60,friteuz:60}},
 bulgur:{ad:'Bulgur',g:80,f:4,yig:1,sn:{tava:120,izgara:120,firin:160,hasla:55,friteuz:60}},
 nohut:{ad:'Haşlanmış nohut',g:80,f:5,yig:1,sn:{tava:60,izgara:60,firin:120,hasla:50,friteuz:50}},
 // Hamurdan dökülenler
 pankek:{ad:'Pankek',g:80,f:0,hamur:1,sn:{tava:20,izgara:20,firin:50,hasla:60,friteuz:25}},
 kek:{ad:'Kek',g:400,f:0,hamur:1,sn:{tava:90,izgara:90,firin:90,hasla:120,friteuz:60}}};
// tur: sis baharat (elle serpilir), siv sıvı, toz. hz: saniyede dökülen miktar. r: renk
export const KAT={
 tuz:{ad:'Tuz',b:'g',tur:'sis',hz:1.5,r:'#f4f2ec',s:150,f:3},karabiber:{ad:'Karabiber',b:'g',tur:'sis',hz:1,r:'#2c241e',s:80,f:5},pulbiber:{ad:'Pul biber',b:'g',tur:'sis',hz:1,r:'#a82c14',s:80,f:5},kekik:{ad:'Kekik',b:'g',tur:'sis',hz:1,r:'#6d7440',s:60,f:5},feslegen:{ad:'Fesleğen',b:'g',tur:'sis',hz:1.6,r:'#3f7a2e',s:60,f:6},dereotu:{ad:'Dereotu',b:'g',tur:'sis',hz:1.2,r:'#5d8f3a',s:60,f:6},tarcin:{ad:'Tarçın',b:'g',tur:'sis',hz:1,r:'#9a5a2a',s:60,f:5},nane:{ad:'Nane',b:'g',tur:'sis',hz:1,r:'#3d8a4a',s:60,f:5},
 kimyon:{ad:'Kimyon',b:'g',tur:'sis',hz:1,r:'#8a6a34',s:60,f:5},maydanoz:{ad:'Maydanoz',b:'g',tur:'sis',hz:1.6,r:'#2f7a26',s:60,f:5},sumak:{ad:'Sumak',b:'g',tur:'sis',hz:1,r:'#6e1626',s:60,f:6},
 // kav: kavanozda duran koyu katkı. pis: tavada yağla kavrulur
 domatessalca:{ad:'Domates salçası',b:'g',tur:'siv',kav:1,pis:1,hz:8,r:'#a81c0a',s:700,f:14},bibersalca:{ad:'Biber salçası',b:'g',tur:'siv',kav:1,pis:1,hz:8,r:'#c2260a',s:700,f:16},yogurt:{ad:'Yoğurt',b:'g',tur:'siv',kav:1,hz:42,r:'#f8f6ef',s:1500,f:16},
 aycicek:{ad:'Ayçiçek yağı',b:'ml',tur:'siv',hz:9,r:'#e2c23a',s:1000,f:14,yag:1},sirke:{ad:'Sirke',b:'ml',tur:'siv',hz:9,r:'#c98a4a',s:400,f:8},bal:{ad:'Bal',b:'g',tur:'siv',hz:9,r:'#d98a14',s:400,f:22},ketcap:{ad:'Ketçap',b:'g',tur:'siv',hz:9,r:'#c01a0c',s:400,f:10},mayonez:{ad:'Mayonez',b:'g',tur:'siv',hz:9,r:'#f6ecc4',s:400,f:10},
 zeytinyagi:{ad:'Zeytinyağı',b:'ml',tur:'siv',hz:9,r:'#b59a1e',s:500,f:24,yag:1},limonsuyu:{ad:'Limon suyu',b:'ml',tur:'siv',hz:12,r:'#e6dc8a',s:300,f:12},su:{ad:'Su',b:'ml',tur:'siv',hz:110,r:'#9cc4cc',s:1e9,f:0},sebzesuyu:{ad:'Sebze suyu',b:'ml',tur:'siv',hz:70,r:'#c79a4c',s:1500,f:14},krema:{ad:'Krema',b:'ml',tur:'siv',hz:22,r:'#f6eedc',s:500,f:16},sut:{ad:'Süt',b:'ml',tur:'siv',hz:40,r:'#f7f5ee',s:1000,f:12},surup:{ad:'Şeker şurubu',b:'ml',tur:'siv',hz:12,r:'#e8c66a',s:400,f:10},
 domatessosu:{ad:'Domates sosu',b:'g',tur:'siv',hz:20,r:'#b3260f',s:600,f:14},soya:{ad:'Soya sosu',b:'ml',tur:'siv',hz:9,r:'#2a1208',s:400,f:12},cikolatasos:{ad:'Çikolata sosu',b:'g',tur:'siv',hz:14,r:'#3a1a0c',s:500,f:18},burgersosu:{ad:'Burger sosu',b:'g',tur:'siv',hz:9,r:'#dd8f55',s:400,f:12},
 tereyagi:{ad:'Tereyağı',b:'g',tur:'siv',hz:9,r:'#e9c85a',s:500,f:20,yag:1},
 un:{ad:'Un',b:'g',tur:'toz',hz:32,r:'#f1e9d8',s:2000,f:10},seker:{ad:'Şeker',b:'g',tur:'toz',hz:22,r:'#fbfaf6',s:1000,f:8},kakao:{ad:'Kakao',b:'g',tur:'toz',hz:12,r:'#4a2817',s:250,f:12},kabartma:{ad:'Kabartma tozu',b:'g',tur:'toz',hz:2.5,r:'#f6f4ee',s:80,f:4},parmesan:{ad:'Rende parmesan',b:'g',tur:'toz',hz:11,r:'#ecd48a',s:300,f:22}};
// m: [malzeme, gram, yöntem ('' çiğ), parça gramı en az-en çok]. k: katkılar. kap: servis kabı. un: gereken restoran seviyesi
// siv: 1 ise sıvı yemek, oran üzerinden puanlanır. not: püf noktası
const T=(id,ad,tur,un,f,sn,kap,m,k,ek={})=>({id,ad,tur,un,f,sn,kap,m,k,...ek});
export const TARIF=[
 T('sahanda','Sahanda yumurta','Başlangıç',1,34,150,'tabak',[['yumurta',100,'tava']],{zeytinyagi:10,tuz:1,karabiber:1},{not:'Önce yağı koy, yumurtaları tavaya kır. Çevirmeden pişir.'}),
 T('R01','Tavada biftek','Ana yemek',1,120,260,'tabak',[['biftek',250,'tava'],['sarimsak',5,'tava']],{tereyagi:15,zeytinyagi:10,tuz:3,karabiber:1},{not:'İki yüzünü pişir. Tereyağı ve sarımsağı sona bırak.'}),
 T('R06','Tavuklu salata','Başlangıç',1,88,330,'kase',[['tavuk',140,'tava',10,50],['marul',60,''],['domates',50,'',4,20],['salatalik',40,'',4,20]],{zeytinyagi:15,limonsuyu:10},{not:'Tavuğu pişirdikten sonra dilimle, en üste koy.'}),
 T('R10','Limonata','İçecek',1,30,120,'bardak',[['buz',80,'']],{limonsuyu:40,su:250,surup:25,nane:2},{not:'Ocak istemez. Buzu sona bırak.'}),
 T('patates','Patates kızartması','Başlangıç',1,46,200,'tabak',[['patates',170,'friteuz',4,24]],{tuz:3},{not:'İnce kes, fritöze at, renk alınca çıkar.'}),
 T('R03','Cheeseburger','Ana yemek',2,105,330,'tabak',[['altekmek',35,''],['marul',15,''],['domates',30,'',5,32],['kofte',150,'izgara'],['cheddar',25,''],['tursu',20,''],['ustekmek',35,'']],{burgersosu:20},{sira:1,not:'Alttan üste: ekmek, sos, marul, domates, köfte, peynir, turşu, ekmek.'}),
 T('coban','Çoban salata','Başlangıç',2,58,260,'kase',[['domates',125,'',4,18],['salatalik',120,'',4,18],['sogan',45,'',2,14],['biber',30,'',2,12]],{zeytinyagi:20,limonsuyu:10,tuz:3},{not:'Hepsini küçük küp kes.'}),
 T('R05','Izgara somon','Ana yemek',2,140,230,'tabak',[['somon',200,'izgara'],['limon',25,'',5,40]],{zeytinyagi:10,tuz:3,karabiber:1,dereotu:3},{not:'Dereotunu pişirdikten sonra serp.'}),
 T('tost','Kaşarlı tost','Başlangıç',2,40,170,'tabak',[['ekmek',70,'tava'],['kasar',50,'tava']],{tereyagi:8},{not:'Ekmek, iki dilim kaşar, ekmek. İki yüzünü de kızart.'}),
 T('R08','Pankek','Tatlı',3,76,320,'tabak',[['pankek',330,'tava']],{un:120,sut:150,yumurta:50,seker:15,kabartma:5,tereyagi:10},{hamur:'pankek',not:'Hepsini kapta çırp, tavaya kepçe kepçe dök, bir kez çevir.'}),
 T('R07','Domates çorbası','Başlangıç',3,82,420,'kase',[['domates',250,'pure'],['sogan',40,'pure']],{tereyagi:15,un:10,sebzesuyu:250,krema:30},{siv:1,not:'Tencerede kaynat, blenderdan geçir, kremayı sona ekle.'}),
 T('koftepat','Köfte ve patates','Ana yemek',3,118,360,'tabak',[['kofte',150,'izgara'],['patates',170,'friteuz',4,24],['domates',60,'izgara',10,70]],{tuz:4,kekik:1},{}),
 T('R04','Kremalı mantarlı makarna','Ana yemek',4,112,400,'kase',[['makarna',180,'hasla'],['mantar',80,'tava',2,12]],{krema:80,parmesan:25,tereyagi:10,tuz:3},{not:'Makarnayı haşlayıp suyunu lavaboda süz. Mantarı sotele, kremayı ekle.'}),
 T('menemen','Menemen','Başlangıç',4,72,280,'tabak',[['domates',125,'tava',4,24],['biber',50,'tava',2,14],['yumurta',100,'tava']],{zeytinyagi:15,tuz:2,pulbiber:1},{}),
 T('R02','Margherita pizza','Ana yemek',4,128,300,'tabak',[['pizza',250,'firin'],['mozzarella',100,'firin',5,30]],{domatessosu:70,feslegen:5,zeytinyagi:5},{not:'Hamuru tepsiye koy, sosu dök, peyniri diz. Fesleğeni fırından sonra ekle.'}),
 T('mercimek','Mercimek çorbası','Başlangıç',5,78,420,'kase',[['mercimek',60,'pure'],['havuc',40,'pure'],['sogan',40,'pure']],{su:300,tereyagi:10,tuz:3,pulbiber:1},{siv:1,not:'Hepsi yumuşayınca blenderdan geçir.'}),
 T('pilav','Tavuklu pilav','Ana yemek',5,116,420,'tabak',[['pirinc',100,'hasla'],['tavuk',140,'tava',8,50]],{tereyagi:20,tuz:3,karabiber:1},{not:'Pirinci bol suda haşla, lavaboda süz.'}),
 T('sote','Tavuk sote','Ana yemek',6,132,400,'tabak',[['tavuk',150,'tava',5,30],['biber',60,'tava',3,20],['sogan',45,'tava',3,20],['domates',60,'tava',4,24]],{zeytinyagi:11,tuz:3,kekik:2},{}),
 T('levrek','Fırında levrek','Ana yemek',6,156,400,'tabak',[['levrek',180,'firin'],['patates',170,'firin',6,40],['limon',25,'',5,40]],{zeytinyagi:15,tuz:3,kekik:2},{}),
 T('R09','Çikolatalı kek','Tatlı',7,148,480,'tabak',[['kek',560,'firin']],{un:150,seker:120,kakao:30,yumurta:100,sut:100,tereyagi:80},{hamur:'kek',not:'Kapta çırp, kek kalıbına dök, fırında pişir.'}),
 // Kariyerde de açılan ek tarifler
 T('domatesmak','Domates soslu makarna','Ana yemek',3,70,340,'kase',[['makarna',180,'hasla']],{domatessosu:90,zeytinyagi:10,tuz:3},{not:'Makarnayı haşlayıp suyunu lavaboda süz, sosu ekle.'}),
 T('sadepilav','Tereyağlı pilav','Başlangıç',3,48,300,'tabak',[['pirinc',100,'hasla']],{tereyagi:20,tuz:2},{}),
 T('mantarcorba','Mantar çorbası','Başlangıç',5,86,420,'kase',[['mantar',100,'pure'],['sogan',30,'pure']],{sut:250,un:10,tereyagi:15,tuz:2},{siv:1}),
 T('karidestava','Tereyağlı karides','Ana yemek',6,158,240,'tabak',[['karides',120,'tava'],['sarimsak',5,'tava']],{tereyagi:20,tuz:2,pulbiber:1},{}),
 T('firintavuk','Fırında tavuk ve patates','Ana yemek',7,164,420,'tabak',[['tavuk',140,'firin'],['patates',170,'firin',6,40]],{zeytinyagi:15,tuz:3,kekik:2},{}),
 T('sicakcik','Sıcak çikolata','İçecek',4,52,260,'bardak',[],{sut:220,kakao:15,seker:20},{sicak:1,not:'Tencerede kakaoyu ve şekeri sütle ısıt.'}),
 // Günlük sofralar
 T('kasarliom','Kaşarlı yumurta','Başlangıç',1,46,170,'tabak',[['yumurta',100,'tava'],['kasar',50,'tava']],{tereyagi:10,tuz:1},{not:'Yumurtayı kır, kaşarı üstüne koy, erisin.'}),
 T('meyve','Ballı meyve salatası','Tatlı',1,54,240,'kase',[['elma',100,'',4,24],['muz',80,'',4,24],['cilek',48,'']],{bal:15},{not:'Ocak istemez. Elmayı ve muzu küçük doğra.'}),
 T('cacik','Cacık','Başlangıç',1,40,240,'kase',[['salatalik',120,'',2,16],['sarimsak',5,'']],{yogurt:250,su:80,zeytinyagi:10,nane:1,tuz:2},{not:'Salatalığı ince doğra, yoğurdu suyla aç.'}),
 T('peynirsalata','Peynirli zeytinli salata','Başlangıç',2,66,270,'kase',[['domates',100,'',4,20],['salatalik',60,'',4,20],['beyazpeynir',50,'',4,20],['zeytin',20,'']],{zeytinyagi:15,kekik:1},{not:'Peyniri en son koy, dağılmasın.'}),
 T('sucukyum','Sucuklu yumurta','Başlangıç',2,62,200,'tabak',[['sucuk',60,'tava',3,16],['yumurta',100,'tava']],{tereyagi:5,pulbiber:1},{not:'Önce sucuk, yağını salınca yumurta.'}),
 T('patsalata','Patates salatası','Başlangıç',2,56,300,'kase',[['patates',170,'hasla',6,30],['sogan',25,'',2,14]],{zeytinyagi:15,limonsuyu:10,tuz:2,maydanoz:3,sumak:1},{}),
 T('sosisli','Sosisli sandviç','Ana yemek',2,64,200,'tabak',[['ekmek',70,'tava'],['sosis',50,'tava']],{ketcap:12,mayonez:10},{not:'Ekmek, sosis, soslar, ekmek.'}),
 T('salcalimak','Salçalı makarna','Ana yemek',3,68,340,'kase',[['makarna',180,'hasla'],['sarimsak',5,'tava']],{zeytinyagi:10,domatessalca:15,bibersalca:10,tuz:3,nane:1},{not:'Salçayı yağda sarımsakla kavur, süzdüğün makarnaya kat.'}),
 T('yogurtmak','Yoğurtlu makarna','Ana yemek',3,66,330,'kase',[['makarna',180,'hasla'],['sarimsak',5,'']],{yogurt:120,tereyagi:10,tuz:2,pulbiber:1},{}),
 T('sucuktost','Sucuklu kaşarlı tost','Başlangıç',3,62,200,'tabak',[['ekmek',70,'tava'],['sucuk',40,'tava',3,16],['kasar',50,'tava']],{tereyagi:8},{}),
 T('kabakkiz','Yoğurtlu kabak kızartması','Başlangıç',3,62,260,'tabak',[['kabak',180,'friteuz',5,30]],{yogurt:80,tuz:2,nane:1},{not:'Kızarınca yoğurdu üstüne dök.'}),
 T('kasarlikofte','Kaşarlı köfte','Ana yemek',3,110,240,'tabak',[['kofte',150,'tava'],['kasar',25,'tava'],['domates',40,'',5,32]],{aycicek:8,tuz:2,kimyon:1},{}),
 T('bulgurpil','Salçalı bulgur pilavı','Ana yemek',4,64,360,'tabak',[['bulgur',100,'hasla'],['sogan',30,'tava',2,14],['biber',30,'tava',2,14]],{tereyagi:15,domatessalca:12,tuz:2},{}),
 T('kisir','Kısır','Başlangıç',4,70,380,'kase',[['bulgur',100,'hasla'],['domates',50,'',3,16],['salatalik',40,'',3,16]],{bibersalca:15,zeytinyagi:15,limonsuyu:15,maydanoz:4,tuz:2},{not:'Bulguru süz, salçayı ve limonu yedir.'}),
 T('ispanakyum','Yumurtalı ıspanak','Ana yemek',4,74,260,'tabak',[['sogan',30,'tava',2,14],['ispanak',120,'tava'],['yumurta',100,'tava']],{zeytinyagi:12,tuz:2,pulbiber:1},{}),
 T('kiymamak','Kıymalı makarna','Ana yemek',4,98,380,'kase',[['makarna',180,'hasla'],['kiyma',100,'tava'],['sogan',30,'tava',2,14]],{zeytinyagi:10,domatessalca:15,tuz:3,karabiber:1},{}),
 T('lavastavuk','Lavaşta tavuk','Ana yemek',4,94,300,'tabak',[['lavas',60,'tava'],['marul',15,''],['tavuk',140,'tava',6,40],['domates',30,'',4,24]],{aycicek:8,mayonez:15,tuz:2,kimyon:1},{}),
 T('ezogelin','Ezogelin çorbası','Başlangıç',5,80,420,'kase',[['mercimek',50,'pure'],['bulgur',15,'pure'],['sogan',40,'pure']],{su:300,bibersalca:12,tereyagi:10,tuz:3,nane:2},{siv:1,not:'Lokanta usulü: hepsi yumuşayınca blenderdan geçir.'}),
 T('saksuka','Şakşuka','Başlangıç',5,86,360,'tabak',[['patlican',150,'friteuz',5,30],['kabak',90,'friteuz',5,30],['kapya',60,'friteuz',3,20]],{domatessosu:70,tuz:2},{not:'Sebzeleri kızart, sosu üstüne dök.'}),
 T('lahmacun','Lahmacun','Ana yemek',5,104,330,'tabak',[['pizza',250,'firin'],['kiyma',100,'firin'],['sogan',20,'firin',2,14],['biber',20,'firin',2,14]],{bibersalca:25,pulbiber:1,maydanoz:3},{not:'Hamura biber salçasını sür, kıymayı yay. Maydanozu fırından sonra serp.'}),
 T('nohutpil','Nohutlu pilav','Ana yemek',5,70,380,'tabak',[['pirinc',100,'hasla'],['nohut',60,'hasla']],{tereyagi:20,tuz:2,karabiber:1},{not:'İkisini aynı tencerede haşla.'}),
 T('kavurma','Et sote','Ana yemek',5,148,380,'tabak',[['kusbasi',150,'tava'],['biber',60,'tava',3,20],['sogan',45,'tava',3,20],['domates',60,'tava',4,24]],{aycicek:12,bibersalca:10,tuz:3,kekik:1},{}),
 T('sebzecorba','Sebze çorbası','Başlangıç',6,84,420,'kase',[['patates',80,'pure'],['havuc',40,'pure'],['kabak',60,'pure']],{su:250,tereyagi:10,krema:30,tuz:3},{siv:1}),
 T('alinazik','Ali Nazik','Ana yemek',6,138,400,'tabak',[['patlican',200,'izgara',10,70],['kiyma',100,'tava'],['sarimsak',5,'']],{tereyagi:12,yogurt:100,tuz:3,pulbiber:1},{not:'Patlıcanı közle, yoğurtla buluştur, kıymayı en üste koy.'}),
 T('firinkofte','Fırında köfte ve patates','Ana yemek',6,146,420,'tabak',[['kofte',150,'firin'],['patates',150,'firin',6,40],['kapya',60,'firin',5,40]],{domatessalca:20,zeytinyagi:10,tuz:3,kimyon:1},{}),
 T('kremalitavuk','Kremalı mantarlı tavuk','Ana yemek',7,152,380,'tabak',[['tavuk',150,'tava',5,30],['mantar',80,'tava',2,14]],{tereyagi:15,krema:80,tuz:3,karabiber:1},{}),
 T('ballipankek','Ballı muzlu pankek','Tatlı',7,96,340,'tabak',[['pankek',330,'tava'],['muz',60,'',5,24]],{un:120,sut:150,yumurta:50,seker:15,kabartma:5,tereyagi:10,bal:20},{hamur:'pankek',not:'Pankekleri üst üste koy, muzu diz, balı gezdir.'}),
 // Modlara özel tarifler
 T('pkasar','Kaşarlı sucuklu pizza','Ana yemek',0,136,300,'tabak',[['pizza',250,'firin'],['kasar',100,'firin'],['sucuk',60,'firin',3,16]],{domatessosu:60,kekik:1},{}),
 T('pzeytin','Zeytinli peynirli pizza','Ana yemek',0,140,310,'tabak',[['pizza',250,'firin'],['mozzarella',80,'firin',5,30],['beyazpeynir',50,'firin',5,25],['zeytin',20,'firin']],{domatessosu:60,kekik:1},{}),
 T('mkusbasi','Mangalda kuşbaşı','Ana yemek',0,156,280,'tabak',[['lavas',60,'izgara'],['kusbasi',150,'izgara'],['kapya',80,'izgara',10,45]],{tuz:3,kimyon:1,pulbiber:1},{}),
 T('mpatlican','Közde patlıcan, yoğurtlu','Başlangıç',0,72,260,'tabak',[['patlican',200,'izgara',10,70]],{yogurt:80,zeytinyagi:10,tuz:2},{}),
 T('msosis','Izgara sosis','Başlangıç',0,60,200,'tabak',[['ekmek',70,'izgara'],['sosis',100,'izgara']],{ketcap:15},{}),
 T('pmantar','Mantarlı pizza','Ana yemek',0,134,300,'tabak',[['pizza',250,'firin'],['mozzarella',100,'firin',5,30],['mantar',60,'firin',2,14]],{domatessosu:70,kekik:1},{}),
 T('psucuk','Sucuklu pizza','Ana yemek',0,142,300,'tabak',[['pizza',250,'firin'],['mozzarella',100,'firin',5,30],['sucuk',60,'firin',3,16]],{domatessosu:70},{}),
 T('psebze','Sebzeli pizza','Ana yemek',0,138,330,'tabak',[['pizza',250,'firin'],['mozzarella',80,'firin',5,30],['biber',30,'firin',2,14],['domates',50,'firin',4,24],['sogan',25,'firin',2,14]],{domatessosu:60,kekik:1},{}),
 T('pkarides','Karidesli pizza','Ana yemek',0,168,320,'tabak',[['pizza',250,'firin'],['mozzarella',80,'firin',5,30],['karides',80,'firin']],{domatessosu:60,feslegen:4},{}),
 T('kurab','Tereyağlı kurabiye','Tatlı',0,64,300,'tabak',[['kurabiye',200,'firin']],{un:100,seker:45,tereyagi:60},{hamur:'kurabiye',not:'Süt ve su katma. Fırın tepsisine tek tek dök.'}),
 T('kakaokurab','Kakaolu kurabiye','Tatlı',0,72,300,'tabak',[['kurabiye',210,'firin']],{un:95,seker:45,tereyagi:60,kakao:14},{hamur:'kurabiye'}),
 T('tarcinkurab','Tarçınlı kış kurabiyesi','Tatlı',0,74,300,'tabak',[['kurabiye',200,'firin']],{un:100,seker:45,tereyagi:58,tarcin:3},{hamur:'kurabiye'}),
 T('sadekek','Sade kek','Tatlı',0,120,460,'tabak',[['kek',560,'firin']],{un:170,seker:110,yumurta:100,sut:100,tereyagi:70,kabartma:6},{hamur:'kek'}),
 T('pasta','Çilekli pasta','Tatlı',0,210,560,'tabak',[['kek',560,'firin'],['cilek',48,'']],{un:150,seker:120,kakao:30,yumurta:100,sut:100,tereyagi:80,krema:80},{hamur:'kek',not:'Keki tabağa al, üstüne kremayı dök, çilekleri diz.'}),
 T('ikikat','İki katlı çikolatalı pasta','Tatlı',0,320,720,'tabak',[['kek',1120,'firin']],{un:300,seker:240,kakao:60,yumurta:200,sut:200,tereyagi:160,cikolatasos:80},{hamur:'kek',not:'İki kek pişir, üst üste koy, üstüne çikolata sosu dök.'}),
 T('cilekpankek','Çilekli pankek','Tatlı',0,92,340,'tabak',[['pankek',330,'tava'],['cilek',48,'']],{un:120,sut:150,yumurta:50,seker:15,kabartma:5,tereyagi:10,cikolatasos:20},{hamur:'pankek'}),
 T('makis','Somonlu maki','Başlangıç',0,150,420,'tabak',[['makisomon',135,'',11,30]],{soya:10},{rulo:['nori','pirinc',100,'somon',35],not:'Nori yaprağını tahtaya koy, haşlanmış pirinç ve somon ekle, sar, dilimle.'}),
 T('makih','Salatalıklı maki','Başlangıç',0,110,420,'tabak',[['makihiyar',135,'',11,30]],{soya:10},{rulo:['nori','pirinc',100,'salatalik',35],not:'Nori yaprağını tahtaya koy, haşlanmış pirinç ve salatalık ekle, sar, dilimle.'}),
 T('sashimi','Somon sashimi','Başlangıç',0,140,180,'tabak',[['somon',120,'',8,30]],{soya:12},{not:'Somonu pişirmeden ince dilimle.'}),
 T('poke','Somonlu pirinç kasesi','Ana yemek',0,162,420,'kase',[['pirinc',100,'hasla'],['somon',80,'',5,28],['salatalik',50,'',3,18]],{soya:15},{}),
 T('tempura','Kızarmış karides','Ana yemek',0,150,220,'tabak',[['karides',120,'friteuz'],['limon',25,'',5,40]],{tuz:2},{}),
 T('mbiftek','Mangalda biftek','Ana yemek',0,140,260,'tabak',[['biftek',250,'izgara'],['sogan',45,'izgara',10,60]],{tuz:3,karabiber:1},{}),
 T('mkofte','Mangal köfte','Ana yemek',0,150,280,'tabak',[['kofte',300,'izgara'],['domates',60,'izgara',10,70],['biber',60,'izgara']],{tuz:4,kekik:1},{}),
 T('msucuk','Izgara sucuk','Başlangıç',0,88,200,'tabak',[['sucuk',120,'izgara',5,30],['ekmek',70,'izgara']],{},{}),
 T('mmisir','Köz mısır','Başlangıç',0,52,200,'tabak',[['misir',220,'izgara']],{tereyagi:10,tuz:2},{}),
 T('mtavuk','Mangalda tavuk ve sebze','Ana yemek',0,136,300,'tabak',[['tavuk',140,'izgara'],['biber',60,'izgara'],['mantar',40,'izgara']],{zeytinyagi:10,tuz:3,kekik:1,pulbiber:1},{}),
 T('mpatates','Közde patates','Başlangıç',0,46,240,'tabak',[['patates',170,'izgara',10,60]],{tereyagi:10,tuz:2},{not:'Dilimle, iki yüzünü közle, tereyağını sonra koy.'}),
 T('kozsalata','Közlenmiş sebze salatası','Başlangıç',0,62,280,'kase',[['domates',125,'izgara',10,75],['biber',60,'izgara'],['sogan',45,'izgara',10,60]],{zeytinyagi:15,limonsuyu:10,tuz:3},{not:'Hepsini közle, kaseye al, yağı ve limonu dök.'}),
 T('kofteekmek','Köfte ekmek','Ana yemek',0,98,260,'tabak',[['ekmek',70,'izgara'],['kofte',150,'izgara'],['domates',30,'',5,32]],{tuz:2,pulbiber:1},{}),
 T('mlevrek','Izgara levrek','Ana yemek',0,148,260,'tabak',[['levrek',180,'izgara'],['sogan',45,'izgara',10,60],['limon',25,'',5,40]],{zeytinyagi:10,tuz:3},{}),
 T('mkarides','Mangalda karides','Ana yemek',0,154,220,'tabak',[['karides',120,'izgara'],['limon',25,'',5,40]],{zeytinyagi:10,tuz:2,pulbiber:1},{}),
 T('msomon','Mangalda somon ve biber','Ana yemek',0,162,260,'tabak',[['somon',200,'izgara'],['biber',60,'izgara'],['limon',25,'',5,40]],{zeytinyagi:10,tuz:3},{}),
 T('karisik','Karışık ızgara','Ana yemek',0,190,340,'tabak',[['kofte',150,'izgara'],['tavuk',140,'izgara'],['sucuk',60,'izgara',5,30],['biber',60,'izgara']],{tuz:4,kekik:1},{}),
 T('haslamapat','Haşlanmış patates','Başlangıç',0,40,280,'tabak',[['patates',170,'hasla',10,60]],{tereyagi:10,tuz:2},{})];
export const TAR=Object.fromEntries(TARIF.map(t=>[t.id,t]));
export const YON={tava:'tavada',izgara:'ızgarada',hasla:'haşla',firin:'fırında',friteuz:'fritözde',pure:'kaynat ve blenderdan geçir','':'çiğ'};
export const KAPAD={tabak:'Tabak',kase:'Kase',bardak:'Bardak'};
const kis=(v,a,b)=>Math.max(a,Math.min(b,v));
// Miktar: %12 içinde tam, %60 sapmada sıfır. kucuk: küçük miktarlarda hoş görülen pay
export const mikPuan=(v,h,kucuk)=>{const s=Math.max(0,Math.abs(v-h)-kucuk)/h;return kis(1-(s-.12)/.48,0,1)};
// Pişme: 1 tam kıvam. 0,82-1,25 arası kusursuz
export const pisPuan=p=>p<.82?kis((p-.15)/.67,0,1):p>1.25?kis(1-(p-1.25)/.45,0,1):1;
export const pisAd=p=>p<.12?'çiğ':p<.55?'az pişmiş':p<.82?'biraz az':p<=1.25?'kıvamında':p<1.6?'fazla pişmiş':'yanık';
// y: {kap, m:[{t,g,a,b,y,kat}], kat:{}, pur:{t:{g,p}}, T}. Parçalar dizilişe göre alttan üste sıralı gelir
export function puanla(t,y,ek={}){const not=[],iyi=[];const top={...y.kat};for(const f of y.m)for(const k in f.kat||{})top[k]=(top[k]||0)+f.kat[k];
  const pur=y.pur||{};let or=1;
  if(t.siv){const ger=t.m.reduce((a,m)=>a+m[1],0)+Object.values(t.k).reduce((a,b)=>a+b,0),var_=Object.values(top).reduce((a,b)=>a+b,0)+Object.values(pur).reduce((a,b)=>a+b.g,0)+y.m.reduce((a,f)=>a+f.g,0);or=var_>1?kis(ger/var_,.5,4):1;if(var_<ger*.55){not.push('Porsiyon küçük')}}
  // 1) Tarif ve malzeme
  let ceza=0,w=0,mp=0,pw=0,pp=0,sw=0,sp=0;const mb=[];
  for(const[ad,g,yon,k0,k1]of t.m){const L=y.m.filter(f=>f.t===ad),Y=YEM[ad],pu=yon==='pure';const v=(L.reduce((a,f)=>a+f.g,0)+(pur[ad]?.g||0))*or,q=mikPuan(v,g,Y.g<30?Y.g*.5:6),ag=Math.max(12,Math.min(120,g));w+=ag;mp+=ag*q;ceza+=(1-q)*12;mb.push([ad,v,g,q]);
    if(v<.5){not.push(`${Y.ad} yok`);if(yon){pw+=ag}continue}if(q<.75)not.push(`${Y.ad} ${v<g?'az':'fazla'}: ${Math.round(v)} g, tarif ${g} g`);
    if(yon){let p,top2=0,n=0;if(pu&&pur[ad]){p=pisPuan(Math.max(.9,pur[ad].p)===.9?pur[ad].p:Math.min(1.1,pur[ad].p));if(L.length){p*=.6;not.push(`${Y.ad} blenderdan geçmemiş`)}n=pur[ad].p}else{for(const f of L){if(Y.ek){const e=pisPuan(Math.max(f.a,f.b));top2+=e*f.g;n+=Math.max(f.a,f.b)*f.g;continue}const e=Math.min(pisPuan(f.a),pisPuan(f.b))*.6+.4*(pisPuan(f.a)+pisPuan(f.b))/2;top2+=e*f.g;n+=(f.a+f.b)/2*f.g}const G=L.reduce((a,f)=>a+f.g,0);p=top2/G;n/=G;if(pu){p*=.5;not.push(`${Y.ad} blenderdan geçmemiş`)}else{const ys=L.reduce((a,f)=>a+(f.y===yon||!f.y?f.g:0),0)/G;if(ys<.5&&n>.2){p*=.75;not.push(`${Y.ad} ${YON[yon]} pişmeliydi`)}}}
      pw+=ag;pp+=ag*p;if(p<.8){const tek=L.length&&L.reduce((a,f)=>a+Math.abs(f.a-f.b),0)/L.length>.45&&n>.35;not.push(`${Y.ad} ${tek&&n<1.2?'bir yüzü az pişmiş':pisAd(n)}`)}}
    else{const n=Math.max(...L.map(f=>Math.max(f.a,f.b)));if(n>.45&&!Y.eri){pw+=ag;pp+=ag*.4;not.push(`${Y.ad} çiğ kalmalıydı`)}}
    if(k1&&!pu){const G=L.reduce((a,f)=>a+f.g,0),i=L.reduce((a,f)=>a+f.g*(f.g>=k0*.8&&f.g<=k1*1.2?1:f.g>k1*1.2?kis(1-(f.g-k1*1.2)/(k1*2),0,1):.6),0)/G;sw+=1;sp+=i;if(i<.7)not.push(`${Y.ad} ${L.some(f=>f.g>k1*1.2)?'daha küçük kesilmeliydi':'çok ince kesilmiş'}`)}}
  for(const k in t.k){const v=(top[k]||0)*or,h=t.k[k],y2=KAT[k]||{ad:YEM[k]?.ad||k,b:'g'},q=mikPuan(v,h,y2.tur==='sis'?.7:h<30?3:5),ag=y2.tur==='sis'?18:22;w+=ag;mp+=ag*q;ceza+=(1-q)*(y2.tur==='sis'?4:5);if(v<h*.15)not.push(`${y2.ad} yok`);else if(q<.7)not.push(`${y2.ad} ${v<h?'az':'fazla'}: ${v<10?v.toFixed(1).replace('.',','):Math.round(v)} ${y2.b}, tarif ${h} ${y2.b}`)}
  // Tarifte olmayanlar
  let yab=0;const yabL=new Set;for(const f of y.m)if(!t.m.some(m=>m[0]===f.t)&&f.g>2){yab+=f.g/40;yabL.add(YEM[f.t].ad)}for(const k in top)if(!(k in t.k)&&top[k]*or>(KAT[k]?.tur==='sis'?.8:k==='su'?90:5)){yab+=KAT[k]?.tur==='sis'?.5:.7;yabL.add(KAT[k]?.ad||YEM[k]?.ad||k)}for(const k in pur)if(!t.m.some(m=>m[0]===k)&&pur[k].g>3){yab+=.7;yabL.add(YEM[k].ad)}if(yabL.size)not.push(`Tarifte yok: ${[...yabL].join(', ')}`);
  let tarif=w?mp/w:0;tarif*=kis(1-yab*.18,.2,1);const pis=pw?pp/pw:1;
  // 3) Sunum: doğru kap, kesim, sıralama, sıcaklık, düzen
  let sun=1;if(y.kap!==t.kap){sun-=.35;not.push(`${KAPAD[t.kap]} ile verilmeliydi`)}if(sw){const k=sp/sw;sun-=(1-k)*.4}
  if(t.sira){const s=y.m.map(f=>t.m.findIndex(m=>m[0]===f.t)).filter(i=>i>=0);let b=0;for(let i=1;i<s.length;i++)if(s[i]<s[i-1])b++;if(b){sun-=Math.min(.35,b*.12);not.push('Diziliş sırası yanlış')}}
  const sicak=(t.sicak||t.m.some(m=>m[2]))&&t.tur!=='Tatlı';if(sicak&&y.T<42){sun-=.25;not.push('Yemek soğumuş')}if(t.id==='R10'&&!y.m.some(f=>f.t==='buz'))sun-=.1;if(y.tas>0){sun-=.15;not.push('Tabağın kenarına taşmış')}
  sun=kis(sun,0,1);const sure=kis(ek.sure??1,0,1),hij=kis(ek.hij??1,0,1);if(ek.bulas)not.push('Çiğ et değen tahta yıkanmamış');
  const h=hij*(ek.bulas?.4:1);let p=100*(.3*tarif+.25*pis*Math.min(1,tarif*1.6)+.2*sun*Math.min(1,tarif*1.5)+.15*sure*Math.min(1,tarif*1.5)+.1*h);
  p=Math.max(0,p-Math.min(30,ceza));if(pw&&pis<.3)p=Math.min(p,50);if(tarif<.3)p=Math.min(p,40);p=Math.round(p);
  return{p,y:p>=90?5:p>=75?4:p>=65?3:p>=55?2:p>=35?1:0,tarif,pis,sun,sure,hij:h,not:[...new Set(not)],mb}}
// Tabaktaki yemeğe en çok uyan sipariş
export function eslestir(L,y){let en=null,ep=-1;for(const s of L){const r=puanla(s.t,y);const p=r.tarif*100+r.p*.1+(y.kap===s.t.kap?3:0);if(p>ep){ep=p;en=s}}return{s:en,p:ep}}
// Tarif adımları: kartta gösterilir
export function adimlar(t){const A=[];const sis=Object.keys(t.k).filter(k=>KAT[k]?.tur==='sis'),mk=m=>{const Y=YEM[m[0]];return`${Y.ad} ${m[1]} ${'g'}`};
  for(const m of t.m){const Y=YEM[m[0]],n=m[1]/Y.g,ade=!Y.yig&&!Y.hamur&&Math.abs(n-Math.round(n))<.01&&n>=1?` (${Math.round(n)} adet)`:'';let s='';if(m[3]!==undefined)s+=`, ${m[3]}-${m[4]} g parçalar`;if(m[2]&&m[2]!=='pure'){const q=Y.sn[m[2]];s+=`, ${YON[m[2]]} ${m[2]==='tava'||m[2]==='izgara'?(m[0]==='yumurta'?`${q} sn`:`her yüzü ${q} sn`):`${q} sn`}`}else if(m[2]==='pure')s+=', kaynat ve blenderdan geçir';A.push({tur:'m',k:m[0],ad:Y.ad,mik:Y.hamur?'':m[1]+' g'+ade,ek:s.replace(/^, /,''),h:m[1]})}
  for(const k in t.k){const K=KAT[k]||{ad:YEM[k].ad,b:'g'};A.push({tur:'k',k,ad:K.ad,mik:k==='yumurta'?`${t.k[k]/50} adet`:`${t.k[k]} ${K.b}`,ek:'',h:t.k[k]})}
  return A}
