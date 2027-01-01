// Seçili tarifin sıradaki adımı: {m yazı, p yer, H hedef, a eylem, bit durma koşulu}
import {YEM,KAT} from './tarif.js';import {YER,KAP} from './mutfak.js';import {D,TY,sivi,dolu,sarilir} from './is.js';import {O,durum,isiSev} from './main.js';
const ON=f=>Math.min(f.a,f.b),YN=new Set(['altekmek','ekmek','lavas']);
const pisti=f=>YN.has(f.t)?Math.max(f.a,f.b)>=.84:f.t==='yumurta'&&f.kir?f.a>=.84:ON(f)>=.84;
const kp=k=>({c:'kap',k}),yr=k=>{const p=k.g.position;return{x:p.x,y:p.y+k.K.h+.03,z:p.z}};
export function kilavuz(t){const S=durum(),e=O.el,sb=c=>S.sabit.find(s=>s.c===c),ek=e?.c==='kap'?e.k:null,ey=e?.c==='yem'?e.L:null,es=e?.c==='sise'?e.s:null;
  const R=(m,H,a,bit,p)=>({m,H,a,bit,p:p||(H?.c==='kap'?yr(H.k):H?.c==='parca'?{x:H.f.x,y:H.f.y+H.f.hy*2,z:H.f.z}:H?.c==='tahta'?{x:H.x,y:TY+.05,z:H.z}:H?{x:H.x,y:H.y+(H.hy??H.h??0),z:H.z}:null)});
  const bos=()=>e?R(e.c==='yem'?'Elindekini yerine koy':'Elindekini bırak',null,'BIRAK'):null;
  const say=ad=>t.m.find(m=>m[0]===ad)?.[1]||0;
  const hep=[];for(const k of D.kap)if(k.yer!=='gidiyor')for(const f of k.m)hep.push({f,k});for(const f of D.serb)hep.push({f,s:f.yer});if(ey)for(const f of ey)hep.push({f,el:1});
  const topl=(L,ad)=>{let g=0;for(const f of L)if(f.t===ad)g+=f.g;return g},tg=ad=>{let g=topl(D.serb,ad);for(const k of D.kap)if(k.yer!=='gidiyor')g+=topl(k.m,ad);return O.el?.c==='yem'?g+topl(O.el.L,ad):g},pur=ad=>D.kap.reduce((a,k)=>a+(k.pur[ad]?.g||0),0);
  const kt=ad=>{let g=0;const F=f=>g+=f.kat[ad]||0;for(const k of D.kap){if(k.yer==='gidiyor')continue;g+=k.kat[ad]||0;if(k.hamur)g+=k.hamur.kat[ad]||0;k.m.forEach(F)}D.serb.forEach(F);if(O.el?.c==='yem')O.el.L.forEach(F);return g};
  const gec=D.kap.find(k=>k.yer==='gecit'&&k.t===t.kap&&dolu(k)),tb=ek?.t===t.kap?ek:D.kap.find(k=>k.t===t.kap&&k.yer!=='gidiyor');
  const pizza=t.m.some(m=>m[0]==='pizza'),tavaM=t.m.filter(m=>m[2]==='tava'),hasM=t.m.filter(m=>m[2]==='hasla'),purM=t.m.filter(m=>m[2]==='pure'),soguk=!t.m.some(m=>m[2]);
  const kapBul=(T,dol)=>{const L=D.kap.filter(k=>k.t===T&&k.yer!=='gidiyor'&&!(k.yan>0)),uy=k=>k.m.some(f=>t.m.some(m=>m[0]===f.t))||Object.keys(k.kat).some(a=>a in t.k||a==='su')||Object.keys(k.pur).length>0;return L.find(uy)||L.find(k=>!dolu(k)&&k.kir<.5)||L.find(k=>!dolu(k))||L[0]};
  const tava=tavaM.length||t.hamur==='pankek'?kapBul('tava'):null,ten=hasM.length||purM.length||t.sicak?kapBul('tencere'):null,tep=t.hamur==='kek'?kapBul('kalip'):kapBul('tepsi'),sep=D.kap.find(k=>k.t==='sepet');
  const kat=(ad,H,he=t.k[ad],nere)=>{const v=kt(ad);if(v>=he*.93)return null;const mk=`${KAT[ad]?.ad||ad} ${Math.max(.1,he-v)<10?(he-v).toFixed(1).replace('.',',').replace(',0',''):Math.round(he-v)} ${KAT[ad]?.b||'g'}`;if(ad==='yumurta')return null;if(ad==='su'){if(ek!==H.k){if(e)return bos();return R(`${H.k.K.ad}: eline al, lavaboda su doldur`,H,'al')}return R(`Su doldur: ${Math.round(v)} / ${he} ml`,sb('lavabo'),'su',()=>kt('su')>=he*.97)}
    if(es?.k!==ad){if(e&&!es)return bos();if(es)return R('Şişeyi rafa bırak',null,'BIRAK');return R(`Raftan al: ${mk}`,S.siseler[ad],'al')}return R(`${nere||H.k?.K.ad||'Yemek'} üstüne: ${mk}`,H,'dok',()=>kt(ad)>=he*.97)};
  const isi=(tur,i,sv,H,ad)=>{const q=[tur,i];if(isiSev(q)===sv)return null;const d=S.dugme.find(d=>d.tur===tur&&d.i===i);if(O.bag?.odun===tur&&!(D.yakit[tur]>0)){if(e)return bos();return R(tur==='firin'?'Fırına odun at':'Mangala kömür at',sb('odun'),'odun')}return R(`${ad} ısısını ${['','kısık','orta','yüksek'][sv]} yap`,d,'ISI',{tur,i,sv})};
  const bekle=(m,H)=>({m,p:H?R('',H).p:null,a:'BEKLE'});
  // Kabı ocağa oturt
  const ocakta=k=>{if(k.yer.startsWith('ocak'))return null;if(ek!==k){if(e)return bos();return R(`${k.K.ad}: eline al`,kp(k),'al')}const g=S.sabit.find(s=>s.c==='goz'&&!D.kap.some(q=>q.yer==='ocak'+s.i)&&!S.gazDolu?.(s.i));return g?R(`${k.K.ad}: ocağa koy`,g,'koy'):null};
  // Dolaptan al, gerekiyorsa kes, yere koy
  const getir=(m0,hedef)=>{const m=bol(m0),[ad,g,,k0,k1]=m,Y=YEM[ad],v=tg(ad)+pur(ad),yig=Y.yig;if(yig){if(v>=g*.95)return null;if(es?.k!==ad){if(e)return bos();return R(`Raftan al: ${Y.ad}`,S.siseler[ad],'al')}return R(`${Y.ad}: ${Math.round(v)} / ${g} g dök`,hedef.H,'dok',()=>tg(ad)>=g*.98)}
    const lim=Y.g<30?g-Y.g*.45:g*.9;
    if(k1){const ol=hep.filter(h=>h.f.t===ad&&h.f.g<=k1*1.2),og=ol.reduce((a,h)=>a+h.f.g,0)+pur(ad),tah=hep.filter(h=>h.f.t===ad&&h.s?.startsWith('tahta')),iri=tah.filter(h=>h.f.g>k1*1.2);
      if(og<g*.9){if(iri.length){if(e)return bos();return R(`${Y.ad}: tahtada kes, ${k0}-${k1} g parçalar`,{c:'parca',f:iri[0].f},'kes',{k0,k1})}if(ey?.some(f=>f.t===ad)){const i=D.tahta.findIndex(q=>(Y.et||!q.et)&&!D.serb.some(f=>f.yer==='tahta'+q.i&&!Y.et&&f.t!==ad));const T=i>=0?D.tahta[i]:!Y.et&&D.tahta.find(q=>!q.et)||D.tahta[0];return R(`${Y.ad}: kesme tahtasına koy`,T,'koy')}if(e)return bos();if(!Y.et&&D.tahta.every(q=>q.et)){const q=D.tahta.find(q=>!D.serb.some(f=>f.yer==='tahta'+q.i))||D.tahta[0];return R('Çiğ et değen tahtayı sil',{...q,c:'tahta'},'sil',()=>!q.et)}return R(`Dolaptan al: ${Y.ad}`,sb('dolap'),'DOLAP',{t:ad,n:Math.max(1,Math.ceil((g*.96-og)/Y.g))})}return null}
    if(v<lim){const n=Math.ceil((g-v)/Y.g-.45);if(e&&!(ey&&ey[0].t===ad&&ey[0].yeni))return bos();return R(`Dolaptan al: ${Y.ad}${n>1?` (${n} adet)`:''}`,sb('dolap'),'DOLAP',{t:ad,n:Math.max(1,n)})}return null};
  const bol=m=>{const Y=YEM[m[0]];return m[4]||Y.yig||Y.hamur||Y.sar||m[1]>=Y.g*.8||Y.g<30?m:[m[0],m[1],m[2],Math.round(m[1]*.2),m[1]]};
  const ic=(ad,k)=>k.m.filter(f=>f.t===ad).reduce((a,f)=>a+f.g,0);
  const koyy=(m0,H,ok)=>{const m=bol(m0),[ad,g]=m,Y=YEM[ad],v=ok();const lim=Y.g<30?g-Y.g*.5:g*.9;if(v>=lim||Y.yig)return null;if(ey?.some(f=>f.t===ad)){const H2=H.c==='firin'?H:H;return R(`${Y.ad}: ${H.ad2||H.k?.K.ad||'yerine'} koy, ${Math.round(v)} / ${g} g`,H2,'KOY',()=>ok()>=g*.96||!(O.el?.c==='yem'))}if(e)return bos();const s=hep.find(h=>h.f.t===ad&&!h.el&&(!m[4]||h.f.g<=m[4]*1.25)&&(!H.k||h.k!==H.k)&&(H.c!=='yuz'||h.s!=='izgara')&&(!H.k||H.k!==tb||!m0[2]||m0[2]==='pure'||pisti(h.f)));if(!s)return getir(m,{H});return R(`${Y.ad}: ${Math.round(g-v)} g al`,s.k?kp(s.k):{c:'parca',f:s.f},s.k?'parca':'AL',Object.assign(()=>(O.el?.L||[]).reduce((a,f)=>a+f.g,0)>=(g-v)*.96||!(s.k?s.k.m:D.serb).some(f=>f.t===ad&&(s.k||f.yer===s.s)),{t:ad}))};
  // 1) Pişmiş, tabağa hazır mı?
  const hzr=ad=>{const m=t.m.find(m=>m[0]===ad);if(!m[2])return 1;if(m[2]==='pure')return pur(ad)>0;const Y=YEM[ad],L=hep.filter(h=>h.f.t===ad&&(h.el?h.f.a+h.f.b>.9:h.k&&h.k.t!=='karis'||h.s==='izgara')),pg=L.filter(h=>pisti(h.f)).reduce((a,h)=>a+h.f.g,0);return pg>=(Y.g<30?m[1]-Y.g*.5:m[1]*.85)&&L.every(h=>pisti(h.f))};
  const tabT=ad=>tb?(ic(ad,tb)+(tb.pur[ad]?.g||0)):0;
  let r;
  if(t.rulo&&!hep.some(h=>h.f.t===t.m[0][0])){const[,pr,pg,ic_,ig]=t.rulo,T=D.tahta[1],Ht={...T,c:'tahta'},k=kapBul('tencere'),pn=hep.filter(h=>h.f.t===pr),pi=pn.length&&pn.every(h=>h.f.a>=.84);if(!pi){if(!(k.kat.su>250)&&!pn.length){if((r=kat('su',kp(k),400)))return r}if((r=ocakta(k)))return r;if((r=getir([pr,pg,'hasla'],{H:kp(k)})))return r;if(es)return bos();if((r=isi('ocak',+k.yer[4],2,0,'Ocağın')))return r;return bekle('Pirinç haşlanıyor',kp(k))}
    if(sivi(k)>20&&k.m.length){if(ek!==k){if(e)return bos();return R('Tencereyi al, suyunu süz',kp(k),'al')}return R('Suyunu lavaboda süz',sb('lavabo'),'suz',()=>sivi(k)<8)}
    if(!hep.some(h=>h.f.t==='nori')){if(e)return bos();return R('Dolaptan al: Nori yaprağı',sb('dolap'),'DOLAP',{t:'nori',n:1})}if(ey?.[0].t==='nori')return R('Nori yaprağını tahtaya koy',Ht,'koy');
    const nr=D.serb.find(f=>f.t==='nori'),Hn={c:'parca',f:nr},pt=D.serb.filter(f=>f.yer===nr.yer&&f.t===pr).reduce((a,f)=>a+f.g,0);if(pt<pg*.9){if(ey?.[0].t===pr)return R('Pirinci noriye yay',Hn,'KOY',()=>!O.el);if(e)return bos();return R(`Tencereden ${pg} g pirinç al`,kp(k),'parca',()=>(O.el?.L||[]).reduce((a,f)=>a+f.g,0)>=pg*.97)}
    const it=D.serb.filter(f=>f.yer===nr.yer&&f.t===ic_).reduce((a,f)=>a+f.g,0);if(it<ig*.8){if(!hep.some(h=>h.f.t===ic_&&h.s!==nr.yer&&h.f.g<=ig*1.2)||ey?.[0].t===ic_&&ey[0].g>ig*1.2){const T0=D.tahta[0];if(ey?.[0].t===ic_)return R(`${YEM[ic_].ad}: öbür tahtaya koy`,{...T0,c:'tahta'},'koy');const b=hep.find(h=>h.f.t===ic_&&h.s==='tahta0');if(b){if(e)return bos();return R(`${YEM[ic_].ad}: şeritlere kes`,{c:'parca',f:b.f},'kes',{k0:10,k1:32})}if(e)return bos();return R(`Dolaptan al: ${YEM[ic_].ad}`,sb('dolap'),'DOLAP',{t:ic_,n:1})}if(ey?.[0].t===ic_)return R('Pirincin üstüne diz',Hn,'KOY',()=>!O.el);if(e)return bos();const b=hep.find(h=>h.f.t===ic_&&h.s==='tahta0');return R(`${YEM[ic_].ad}: ${ig} g al`,{c:'parca',f:b.f},'AL',()=>(O.el?.L||[]).reduce((a,f)=>a+f.g,0)>=ig*.9)}
    if(e)return bos();return R('Noriyi sar',Hn,'sar')}
  const ust_=t.hamur?['krema','cikolatasos','parmesan','bal'].filter(k=>t.k[k]):[];
  if(t.hamur){const ad=t.hamur,KB=D.kap.find(k=>k.t==='karis'),he=say(ad),Y=YEM[ad],kat2=ad==='kek'&&he>900?2:1;let v=tg(ad);const ma=[];if(ad==='pankek'&&v<1&&!KB.hamur)for(const m of t.m)if(!m[2]&&m[4]&&!hep.some(h=>h.f.t===m[0]&&h.f.g<=m[4]*1.2&&!h.el)&&(r=getir(m,{H:null})))return r;for(const k in t.k)if(!ust_.includes(k))ma.push(k);
    if(KB.hamur||v<he*.75){if(!KB.hamur){const pay=k=>t.k[k]/kat2;for(const k of ma)if(k!=='yumurta'){if((KB.kat[k]||0)<pay(k)*.93){const o=KB.kat[k]||0,mk=Math.round((pay(k)-o)*10)/10;if(es?.k!==k){if(e)return bos();return R(`Raftan al: ${KAT[k].ad} ${String(mk).replace('.',',')} ${KAT[k].b}`,S.siseler[k],'al')}return R(`${KAT[k].ad}: karıştırma kabına ${Math.round(o)} / ${pay(k)} ${KAT[k].b}`,kp(KB),'dok',()=>(KB.kat[k]||0)>=pay(k)*.97)}}
        if(t.k.yumurta&&(KB.kat.yumurta||0)<pay('yumurta')*.9){if(ey?.[0].t==='yumurta')return R('Yumurtayı kaba kır',kp(KB),'KOY',()=>!O.el);if(e)return bos();return R(`Dolaptan al: Yumurta (${pay('yumurta')/50} adet)`,sb('dolap'),'DOLAP',{t:'yumurta',n:pay('yumurta')/50})}
        if(e&&ek!==KB)return bos();return R('Çırp: düğmeyi basılı tut',kp(KB),'cirp',()=>KB.hamur)}
      // Dök
      const L=ad==='pankek'?D.kap.filter(k=>k.t==='tava').slice(0,1):ad==='kurabiye'?[tep]:D.kap.filter(k=>k.t==='kalip'),hd=L.find(k=>k.m.length<(ad==='kurabiye'?9:ad==='pankek'?4:1));
      if(hd){if(ad==='pankek'){if((r=ocakta(hd)))return r}else if(hd.yer.startsWith('firin')&&ek!==KB){if(e)return bos();return R(`${hd.K.ad}: fırından al`,sb('firin'),'al')}else if(ek===hd)return bos();if(ek!==KB){if(e)return bos();return R('Karıştırma kabını al',kp(KB),'al')}return R(`${Y.ad} hamurunu dök`,kp(hd),'dok',()=>!KB.hamur)}}
    if(ek===KB)return bos()}
  const yedi=t.m.every(m=>m[2]!=='pure'||pur(m[0])>m[1]*.5);
  // 2) Çorba
  if(purM.length){const jr=D.kap.find(k=>k.t==='blender');if(!yedi){if(!purM.every(m=>jr.m.some(f=>f.t===m[0]))){const son=ad=>ad==='krema';for(const k in t.k)if(KAT[k]?.yag)if((r=kat(k,kp(ten))))return r;if((r=ocakta(ten)))if(ek!==ten||!sb)return r;for(const m of purM){if((r=getir(m,{H:kp(ten)})))return r;if((r=koyy(m,kp(ten),()=>ic(m[0],ten))))return r}for(const k in t.k)if(!son(k)&&(r=kat(k,kp(ten))))return r;if(!purM.every(m=>ten.m.filter(f=>f.t===m[0]).every(pisti))){if(e)return bos();if((r=isi('ocak',+ten.yer[4],2,0,'Ocağın')))return r;return bekle('Kaynıyor, yumuşamasını bekle',kp(ten))}}
      if(jr.yer!=='blender')return bos();if(dolu(ten)&&!jr.m.length||ek===ten&&dolu(ten)){if(ek!==ten){if(e)return bos();return R('Tencereyi al',kp(ten),'al')}return R('Blender haznesine aktar',kp(jr),'dok',()=>!dolu(ten))}if(e)return bos();return R('Blenderı çalıştır: basılı tut',kp(jr),'calis',()=>!jr.m.length)}
    const kay=D.kap.find(k=>k!==tb&&Object.keys(k.pur).length);if(kay){for(const k in t.k)if((r=kat(k,kp(kay))))return r;if(!tb){if(e)return bos();return R(`${t.kap==='kase'?'Kase':'Tabak'} al`,S.sabit.find(s=>s.c==='yigin'&&s.t===t.kap),'al')}if(ek===tb)return R('Geçide koy',gecH(),'koy');if(ek!==kay){if(e)return bos();return R(`${kay.K.ad}: eline al`,kp(kay),'al')}return R('Kaseye aktar',kp(tb),'dok',()=>!dolu(kay))}}
  // 3) Sıcak içecek
  if(t.sicak&&!gec&&!(tb&&dolu(tb))){for(const k in t.k)if((r=kat(k,kp(ten))))return r;if(es)return bos();if(ten.sT<70&&ek!==ten){if((r=ocakta(ten)))return r;if((r=isi('ocak',+ten.yer[4],2,0,'Ocağın')))return r;return bekle('Isınıyor',kp(ten))}}
  // 4) Pişecekler
  const yerH=m=>m[2]==='izgara'?{c:'yuz',q:S.yuzey.find(q=>q.t==='izgara'),x:YER.izgara.x,y:YER.izgara.y,z:YER.izgara.z,px:YER.izgara.x,pz:YER.izgara.z,ad2:'ızgaraya'}:kp(m[2]==='tava'?tava:m[2]==='hasla'?ten:m[2]==='friteuz'?sep:tep);
  const pv=(m,H)=>m[2]==='izgara'?D.serb.filter(f=>f.yer==='izgara'&&f.t===m[0]).reduce((a,f)=>a+f.g,0):ic(m[0],H.k);
  const pi=t.m.filter(m=>m[2]&&m[2]!=='pure'&&!YEM[m[0]].hamur&&!hzr(m[0]));const piH=t.hamur?t.m.filter(m=>m[0]===t.hamur&&!hzr(m[0])):[];
  const H1=t.m.filter(m=>!m[2]||m[2]==='pure'?false:!hzr(m[0]));
  // Hazırlık: haşlama suyu, doğrama
  for(const m of hasM)if(!hzr(m[0])&&!(ten.kat.su>250)&&!ic(m[0],ten)){if((r=kat('su',kp(ten),500)))return r}
  for(const m of hasM)if(!hzr(m[0])&&ek===ten)if((r=ocakta(ten)))return r;
  const sira=[...hasM,...t.m.filter(m=>m[2]&&m[2]!=='hasla'&&m[2]!=='pure'&&!YEM[m[0]].hamur)];
  // Çabuk pişen, uzun pişene sonradan katılır
  const sur=m=>YEM[m[0]].sn[m[2]]*(YEM[m[0]].ek?.75:YEM[m[0]].eri?.82:m[0]==='yumurta'?1.15:YEM[m[0]].et&&!m[4]?2:1.55),erken=m=>{if(m[2]!=='tava'&&m[2]!=='izgara'||pv(m,yerH(m))>0)return 0;const L=t.m.filter(q=>q[2]===m[2]&&q!==m&&!YEM[q[0]].eri&&!hzr(q[0])&&sur(q)>sur(m)*1.35);if(!L.length)return 0;const u=L.sort((a,b)=>sur(b)-sur(a))[0],F=hep.filter(h=>h.f.t===u[0]&&!h.el&&(h.k===tava||h.s==='izgara'));if(!F.length)return 1;const p=F.reduce((a,h)=>a+(h.f.a+h.f.b)/2,0)/F.length;return p<.92-(u[0]==='yumurta'?YEM[m[0]].sn.tava/YEM.yumurta.sn.tava:sur(m)/sur(u))};
  // Tarifte yağ varsa tavaya önce o
  if(tava&&tavaM.some(m=>!hzr(m[0])))for(const k in t.k)if(KAT[k]?.yag&&(r=kat(k,kp(tava),Math.min(t.k[k],hasM.length?t.k[k]:t.k[k]))))return r;
  if(tava&&tavaM.some(m=>!hzr(m[0])))for(const k in t.k)if(KAT[k]?.pis&&(r=kat(k,kp(tava))))return r;
  for(const m of sira){if(hzr(m[0])&&tg(m[0])>=m[1]*.85)continue;const H=yerH(m);if(!bol(m)[4]&&erken(m))continue;if(!bol(m)[4]&&!YEM[m[0]].yig&&!(H.k&&H.k.yer.startsWith('firin'))&&!(t.hamur==='pizza')&&(r=koyy(m,H,()=>pv(m,H))))return r;if((r=getir(m,{H})))return r}
  if(t.hamur!=='pankek')for(const m of t.m)if(!m[2]&&m[4]&&!hep.some(h=>h.f.t===m[0]&&h.k===tb))if((r=getir(m,{H:null})))return r;
  for(const m of sira){if(hzr(m[0])||erken(m))continue;const H=yerH(m);if(H.k&&H.k.yer.startsWith('firin'))continue;if(tava&&m[2]==='tava'&&(r=ocakta(tava)))return r;if((r=koyy(m,H,()=>pv(m,H))))return r;if(m[0]==='pizza')for(const s of['domatessosu','bibersalca'])if(t.k[s]&&(r=kat(s,H,undefined,'Hamurun')))return r}
  if(pi.length||piH.length){const W=[...pi,...piH];if(e&&!(ek?.K.fir&&ek.m.length&&W.some(m=>m[2]==='firin')))return bos();
    for(const m of W){if(m[2]==='izgara'&&(r=isi('izgara',0,2,0,'Izgaranın')))return r;if(m[2]==='friteuz'){if((r=isi('frit',0,2,0,'Fritözün')))return r}if(m[2]==='tava'&&(r=isi('ocak',+tava.yer[4],2,0,'Ocağın')))return r;if(m[2]==='hasla'&&ten.yer.startsWith('ocak')&&(r=isi('ocak',+ten.yer[4],3,0,'Ocağın')))return r;
      if(m[2]==='firin'){if((r=isi('firin',0,2,0,'Fırının')))return r;const ks=D.kap.filter(k=>k.m.some(f=>f.t===m[0]&&!pisti(f))&&k.K.fir&&!k.yer.startsWith('firin'));if(ks.length){if(ek)return R('Fırına koy',sb('firin'),'koy');return R(`${ks[0].K.ad}: fırına ver`,kp(ks[0]),'al')}}}
    for(const m of W){const L=hep.filter(h=>h.f.t===m[0]&&!h.el&&!pisti(h.f));for(const h of L){const f=h.f,alt=f.ters?f.b:f.a,us=f.ters?f.a:f.b;if((h.s==='izgara'||h.k?.yer.startsWith('ocak')&&m[2]==='tava')&&alt>=.9&&us<.84&&!f.don)return R(`${YEM[f.t].ad}: çevir`,h.k?kp(h.k):{c:'parca',f},'cevir')}}
    const m=W[0];return bekle(`${YEM[m[0]].ad} pişiyor`,m[2]==='firin'?sb('firin'):yerH(m))}
  // 5) Süz
  if(hasM.length&&ten.m.some(f=>hasM.some(m=>m[0]===f.t))&&(ten.kat.su||0)>10){if(ek!==ten){if(e)return bos();return R('Tencereyi al, suyunu süz',kp(ten),'al')}return R('Suyunu lavaboda süz',sb('lavabo'),'suz',()=>sivi(ten)<6)}
  // 6) Tabaklama
  if(!tb){if(e)return bos();const Y=S.sabit.find(s=>s.c==='yigin'&&s.t===t.kap);return R(`${{tabak:'Tabak',kase:'Kase',bardak:'Bardak'}[t.kap]} al`,Y,'al')}
  if(ek===tb){if(t.k.su&&!t.sicak&&!purM.length&&kt('su')<t.k.su*.93)return kat('su',kp(tb));return R('Geçide koy',gecH(),'koy')}
  const srl=t.sira?t.m:t.rulo?t.m:[...t.m].sort((a,b)=>(a[2]?0:1)-(b[2]?0:1));
  for(const m of srl){if(m[2]==='pure')continue;const[ad,g]=m,Y=YEM[ad];if(tabT(ad)>=(Y.g<30?g-Y.g*.5:g*.85)){if(ad==='altekmek'&&t.k.burgersosu&&(r=kat('burgersosu',kp(tb))))return r;continue}
    const s=hep.find(h=>h.f.t===ad&&!h.el&&h.k!==tb);if(s?.k&&s.k.t!=='tabak'&&!t.sira&&!ey){if(s.k.yer.startsWith('firin')){if(e)return bos();return R('Fırından al',sb('firin'),'al')}if(ek!==s.k){if(e)return bos();return R(`${s.k.K.ad}: eline al`,kp(s.k),'al')}return R('Tabağa aktar: basılı tut',kp(tb),'dok',()=>!dolu(s.k))}
    if(ek)return bos();if((r=koyy(m,{...kp(tb)},()=>tabT(ad))))return r}
  for(const k in t.k){if(k==='yumurta')continue;const sbM=tb.m.length||!t.m.length?kp(tb):kp(tb);if((r=kat(k,sbM)))return r}
  if(t.id==='R10'&&ek)return bos();
  if(t.sicak&&!dolu(tb)){if(ek!==ten){if(e)return bos();return R('Tencereyi al',kp(ten),'al')}return R('Bardağa aktar',kp(tb),'dok',()=>!dolu(ten))}
  if(!gec){if(e)return bos();return R('Tabağı al, geçide koy',kp(tb),'al')}
  if(e)return bos();return R('Zile bas',S.sabit.find(s=>s.c==='zil'),'zil');
  function gecH(){const q=S.yuzey.find(q=>q.t==='gecit');return{c:'yuz',q,x:-.1,y:TY,z:2.25,px:-.1,pz:2.25}}}
