// Mutfağın işleyişi: kaplar, parçalar, ısı, pişme, dökme, aktarma
import * as THREE from 'three';
import {YEM,KAT} from './tarif.js';
import {KAP,kapYap,YER,M} from './mutfak.js';
import {parca,kirilan,boyYig,at} from './yiyecek.js';
export const D={};let sahne=null;export const TY=.92,OT=22;
export const ses=(a,o)=>D.ses?.(a,o),par=(...a)=>D.par?.(...a);
export const sifirla=s=>{sahne=s;Object.assign(D,{kap:[],serb:[],isi:{ocak:[0,0,0,0],firin:0,izgara:0,frit:0},T:{ocak:[OT,OT,OT,OT],firin:OT,izgara:OT,frit:OT},tahta:[],leke:[],yakit:{firin:0,izgara:0},hizOcak:1,soguma:1,yanginlar:0,harcanan:0})};
const C=new THREE.Color,RK=k=>KAT[k]?.r||{yumurta:'#eeb43c',domates:'#c03a1c',sogan:'#e0d2a8',mercimek:'#d9822f',havuc:'#e08a34',mantar:'#a58a6c',patates:'#e6d490',sarimsak:'#ece0c0',kabak:'#b8c47a',bulgur:'#c8964c',nohut:'#dcc08a',patlican:'#a08a68',kapya:'#c4361c',muz:'#f0e0a8',elma:'#f0e2b0',cilek:'#d8404a',salatalik:'#a8c47a',ispanak:'#4a7a30',biber:'#7a9a40'}[k]||'#b08a5a';
const HR={pankek:'#f0d796',kek:'#5e3620',sade:'#f0d490',kurabiye:'#e6c68c',pizza:'#f0e2c4'};
export const sis=k=>KAT[k]?.tur==='sis';
export function sivi(k){let v=0;for(const a in k.kat)if(!sis(a))v+=k.kat[a];for(const a in k.pur)v+=k.pur[a].g;if(k.hamur)v+=k.hamur.g;return v}
export const yemekG=k=>k.m.reduce((a,f)=>a+f.g,0);export const dolu=k=>k.m.length>0||sivi(k)>.5||Object.keys(k.kat).length>0;
export function yeniKap(t,x,y,z,yer='tez',ry=0){const K=KAP[t],k={c:'kap',t,K,m:[],kat:{},pur:{},hamur:null,T:OT,sT:OT,kir:0,yer,x,y,z,ry,yan:0,g:kapYap(t),can:0};k.g.position.set(x,y,z);k.g.rotation.y=ry;sahne.add(k.g);k.sv=new THREE.Mesh(DISK,new THREE.MeshStandardMaterial({transparent:true,roughness:.1}));k.sv.visible=false;k.sv.receiveShadow=true;k.g.add(k.sv);D.kap.push(k);return k}
const DISK=(()=>{const g=new THREE.CircleGeometry(1,40);g.rotateX(-Math.PI/2);return g})();
export function kapSil(k){k.g.removeFromParent();k.m.forEach(at);k.sv.material.dispose();const i=D.kap.indexOf(k);if(i>=0)D.kap.splice(i,1)}
// İçerik yüksekliği: dar kapta derin, geniş kapta az sıvı küçük göl olur
export function svYuk(k){const v=sivi(k);if(v<.8)return{h:0,r:0};const K=k.K,A=Math.PI*((K.r+K.ra)/2)**2,h=v*1e-6/A,en=k.t==='bardak'||k.t==='blender'?0:.0022;if(h<en){const r=Math.min(K.r*.97,Math.sqrt(v*1e-6/en/Math.PI));return{h:en,r}}const hh=Math.min(h,K.h*.95);return{h:hh,r:(K.r+(K.ra-K.r)*hh/K.h)*.985}}
export function renkle(k){const s=svYuk(k);k.sh=s.h;if(!s.h){k.sv.visible=false;k.sx=k.sz=0;return}if(k.t==='tabak'){const l=Math.max(0,k.K.r-s.r),d=Math.hypot(k.sx||0,k.sz||0),q=d>l?l/d:1;k.sv.position.x=(k.sx||0)*q;k.sv.position.z=(k.sz||0)*q}k.sv.visible=true;k.sv.scale.set(s.r,1,s.r);const yg=(k.t==='tabak'||k.t==='kase')&&k.m.find(f=>f.yig);if(k.t==='bardak'||k.t==='blender'){let c=k.sv.userData.g;if(!c){c=k.sv.userData.g=new THREE.Mesh(new THREE.CylinderGeometry(.99,Math.min(1,k.K.r/s.r*.97),1,24,1,true).translate(0,-.5,0),k.sv.material);k.sv.add(c)}c.scale.y=Math.max(.001,s.h-.002)}let w=0,r=0,g=0,b=0,o=0;const ek=(c,q,op)=>{C.set(c);w+=q;r+=C.r*q;g+=C.g*q;b+=C.b*q;o+=op*q};for(const a in k.kat)if(!sis(a)){const Y=KAT[a];ek(RK(a),k.kat[a]*(a==='su'?.25:a==='kakao'?4:a==='domatessosu'?1.6:KAT[a]?.pis?3.2:KAT[a]?.yag?.6:1),a==='su'?.34:Y?.yag?.66:a==='limonsuyu'||a==='surup'||a==='sebzesuyu'?.6:.98)}for(const a in k.pur)ek(RK(a),k.pur[a].g*1.5,1);if(k.hamur)ek(HR[k.hamur.renk||k.hamur.tip],k.hamur.g*4,1);const m=k.sv.material;m.color.setRGB(r/w,g/w,b/w);if(k.kat.kakao&&!k.hamur)m.color.lerp(C.set('#6d3c20'),Math.min(.92,k.kat.kakao/Math.max(1,sivi(k))*14));m.opacity=Math.min(1,o/w);if(yg){const q=Math.min(.82,Math.max(0,m.opacity-.3)*1.5*sivi(k)/yg.g*2.2);yg.sos=[m.color.r,m.color.g,m.color.b,q];boyYig(yg);if(sivi(k)<yg.g*.7)k.sv.visible=false}m.transparent=m.opacity<.97;m.roughness=k.hamur?.38:.09}
// Parçaların kaptaki yeri
const TAB=new Set(['altekmek','ekmek','pizza','kek','pankek','lavas']);
export const ust=(k,x,z,r,son)=>{let y=k.K.y0;for(const m of k.m){if(m===son)break;const d=Math.hypot(m.px-x,m.pz-z);if(d<(m.r+r)*(k.t==='kase'?.5:.72))y=Math.max(y,m.py+m.hy*(d<m.r*.5?1:.9))}return y};
export function yerles(k){for(const f of k.m){const y=f.yig?k.K.y0+(k.m[0]===f?0:.008):ust(k,f.px,f.pz,f.r,f);f.py=(k.t==='kase'?Math.min(y,k.K.y0+.022+.0035*Math.min(8,k.m.indexOf(f))):y)+f.hy}k.oyn=.6}
const sinirla=(x,z,R)=>{const d=Math.hypot(x,z);return d>R?[x/d*R,z/d*R]:[x,z]};
// Dilim, tabakta geniş yüzüne yatar: kule gibi dikilmez
function yatir(k,f){f.ry??=Math.random()*6.283;if(f.yat||f.yig||!['tabak','kase'].includes(k.t))return;const sar=YEM[f.t].sar,e=Math.min(f.hx,f.hz);if(sar?f.hx>.03:!f.ks||e>f.hy*.82)return;f.yh=f.hy;f.yo=f.ort;const x=sar||f.hx<=f.hz;f.yat=x?1:2;f.hy=x?f.hx:f.hz;f.r=Math.max(.005,(f.yh+(x?f.hz:f.hx))/2);f.ort=0}
export function koyul(k,f,hizli){if(!f.yig)yatir(k,f);const K=k.K,R=K.r+(k.t==='tabak'?.0:0);if(k.g!==f.mesh.parent){f.mesh.removeFromParent();k.g.add(f.mesh)}f.yer=null;const tb=k.m[0];
  if(f.yig){const es=k.m.find(q=>q.t===f.t);if(es){const a=es.g+f.g;es.a=(es.a*es.g+f.a*f.g)/a;es.b=es.a;es.T=(es.T*es.g+f.T*f.g)/a;es.g=a;boyYig(es);at(f);yerles(k);return es}f.px=f.pz=0;f.mesh.scale.setScalar(Math.min(1,R/.072));f.r=Math.min(.062,R*.86);if(D.hd)[f.px,f.pz]=sinirla(D.hd.x,D.hd.z,Math.max(0,K.r-f.r*.85))}
  else if(D.hd){const h=D.hd,RR=Math.max(0,k.t==='tabak'?.132-f.r*.75:(K.r+K.ra)/2-f.r*.7);if(h.tek){const b=k.m.filter(q=>TAB.has(q.t)&&f.r>.03).sort((a,c)=>Math.hypot(a.px-h.x,a.pz-h.z)-Math.hypot(c.px-h.x,c.pz-h.z))[0];[f.px,f.pz]=b&&Math.hypot(b.px-h.x,b.pz-h.z)<.022?[b.px,b.pz]:sinirla(h.x,h.z,RR)}else{let ep=1e9;const o=Math.random()*6;for(let i=0;i<26;i++){const r=.075*Math.sqrt(i/26),a=i*2.4+o,[x,z]=sinirla(h.x+Math.cos(a)*r,h.z+Math.sin(a)*r,RR),q=ust(k,x,z,f.r,null)*9+Math.hypot(x-h.x,z-h.z)*.5;if(q<ep){ep=q;f.px=x;f.pz=z}}}}
  else if(!tb&&f.kir){f.px=-.034;f.pz=.012}else if(!tb||(f.r>R*.62)){f.px=f.pz=0}
  else if(TAB.has(tb.t)&&tb.t!=='pizza'&&(f.r>.03||TAB.has(f.t)||['tursu','marul','cheddar','kasar','domates'].includes(f.t)&&tb.t!=='kek')){const n=k.m.filter(q=>q.t===f.t&&q.t==='tursu').length;f.px=tb.px+(n?Math.cos(n*3)*.02:0);f.pz=tb.pz+(n?Math.sin(n*3)*.02:0)}
  else{let en=null,ep=1e9;const RR=Math.max(0,(tb.t==='pizza'?.108:tb.t==='kek'?.07:R)-f.r*.75),n=34,o=Math.random()*6;for(let i=0;i<n;i++){const r=RR*Math.sqrt(i/n),a=i*2.4+o,x=Math.cos(a)*r,z=Math.sin(a)*r,y=ust(k,x,z,f.r,null);const p=y*9+r*.12+Math.random()*.002;if(p<ep){ep=p;en=[x,z]}}f.px=en[0];f.pz=en[1]}
  yatir(k,f);k.m.push(f);yerles(k);const m=f.mesh;m.rotation.order='YXZ';m.rotation.set(f.yat===2?Math.PI/2:f.ters?Math.PI:0,f.ry,f.yat===1?Math.PI/2:0);m.position.set(f.px,hizli?f.py:f.py+.1,f.pz);return f}
export function cikar(k,f){if(f.yat){f.hy=f.yh;f.ort=f.yo;f.r=(f.hx+f.hz)/2;f.yat=0}const i=k.m.indexOf(f);if(i>=0)k.m.splice(i,1);yerles(k)}
const bosMu=k=>!dolu(k);
// Kaba parça koyma. Yumurta kırılır
export function koyKap(k,f){if(k.kir>=1&&bosMu(k))k.bozuk=1;const o=k.g.getWorldPosition(V).clone(),po={x:o.x,z:o.z};
  if(f.t==='yumurta'&&!f.kir&&f.a<.3){ses('yumurta',po);if(k.t==='karis'){k.kat.yumurta=(k.kat.yumurta||0)+f.g;at(f);renkle(k);return}if(!(k.kat.su>60))kirilan(f)}else ses(f.g>60?'koy':'dus',po);
  if(['tava','tencere'].includes(k.t)&&k.T>95)ses('cos',po);const q=koyul(k,f);if(k.sh>k.K.h*.5)par('su',o.x,o.y+k.sh,o.z,5)}
const V=new THREE.Vector3;
export function dok(k,ad,mik){const Q=KAT[ad];if(!Q){// Taneli
    const es=k.m.find(q=>q.t===ad);if(es&&es.a<.2){es.g+=mik;boyYig(es);yerles(k)}else koyul(k,parca(ad,mik),1);return mik}
  const bos=k.K.cap-sivi(k)-yemekG(k);if(Q.tur!=='sis'&&bos<=0){tas(k);return 0}if(k.kir>=1&&bosMu(k))k.bozuk=1;
  const tb=k.m[0];if(tb&&(tb.t==='pizza'||tb.t==='kek'||tb.t==='pankek'||k.t==='tabak'&&Q.tur==='sis'||Q.tur==='sis'&&k.m.length&&sivi(k)<30)){const L=tb.t==='pizza'||tb.t==='kek'||tb.t==='pankek'?[k.m.filter(q=>q.t===tb.t).at(-1)]:k.m;const G=L.reduce((a,f)=>a+f.g,0);for(const f of L)katla(f,ad,mik*f.g/G);return mik}
  // Tabakta sos, nişan alınan yere akar: yemeğin üstüne ya da boş porselene
  if(D.hd&&k.t==='tabak'&&Q.tur==='siv'){const h=D.hd,f=k.m.filter(f=>!f.yig&&Math.hypot(f.px-h.x,f.pz-h.z)<Math.max(.016,f.r)).sort((a,b)=>b.py-a.py)[0];if(f){katla(f,ad,mik);return mik}if(sivi(k)<.5){k.sx=h.x;k.sz=h.z}}
  const s=sivi(k);k.sT=(k.sT*s+(Q.tur==='sis'?k.sT:OT-4)*mik)/(s+mik||1);k.kat[ad]=(k.kat[ad]||0)+mik;renkle(k);return mik}
export function katla(f,ad,mik){f.kat[ad]=(f.kat[ad]||0)+mik;const Q=KAT[ad];C.set(Q.r);if(Q.tur==='sis'){let t=0;for(const a in f.kat)if(sis(a))t+=f.kat[a];f.vs=[C.r,C.g,C.b,Math.min(6,t/f.g*220)]}else if(Q.tur==='siv'&&!Q.yag&&ad!=='su'){let t=0;for(const a in f.kat)if(KAT[a]?.tur==='siv'&&!KAT[a].yag)t+=f.kat[a]*(KAT[a].pis?2.2:1);f.vl=[C.r,C.g,C.b,Math.min(1,t/(f.t==='pizza'?62:f.t==='kek'?70:Math.max(8,f.g*.14)))]}}
function tas(k){k.tasT=(k.tasT||0)+1;if(k.tasT%30===1){leke(k.g.getWorldPosition(V));ses('kotu')}}
export function leke(p){if(D.leke.length>5)return;const m=new THREE.Mesh(DISK,new THREE.MeshStandardMaterial({color:'#6a4a2a',roughness:.15,transparent:true,opacity:.6}));const x=p.x+(Math.random()-.5)*.16,z=p.z+(Math.random()-.5)*.1;m.scale.set(.05+Math.random()*.03,1,.04+Math.random()*.03);m.position.set(x,TY+.0025,z);sahne.add(m);D.leke.push({c:'leke',x,y:TY,z,m,k:1})}
// Kaptan kaba boşalt: parçalar tek tek, sıvılar akarak. Bitince true
export function aktar(A,B,dt){
  if(A.hamur)return hamurDok(A,B,dt);let is=0;A.akt=(A.akt??0)-dt;
  if(A.m.length){is=1;if(A.akt<=0){A.akt=A.m.length>24?.035:.09;const f=A.m[0];if(B.K.cap-yemekG(B)-sivi(B)<f.g*.3&&!f.yig){tas(B);return false}
      if(f.yig){const q=Math.min(f.g,14);if(q>=f.g-1){cikar(A,f);f.mesh.scale.setScalar(1);koyKap(B,f)}else{f.g-=q;boyYig(f);const n=parca(f.t,q,null,{a:f.a,b:f.b,y:f.y,T:f.T});n.vs=f.vs;koyul(B,n);ses('dus')}}else{const t=A.T;cikar(A,f);f.T=Math.max(f.T,Math.min(t,60));koyKap(B,f)}}}
  const s=sivi(A),bos=B.K.cap-yemekG(B)-sivi(B),fr=Math.min(1,Math.max(dt*1.5,dt*90/(s||1)));if(Object.keys(A.kat).length||s>0){if(bos<=0&&s>1){tas(B);return false}const sb=sivi(B),t=s*fr;B.sT=(B.sT*sb+A.sT*t)/(sb+t||1);const son=s<1.2&&!A.m.length;
      for(const a in A.kat){const q=son?A.kat[a]:A.kat[a]*fr;if(!sis(a))is=1;dokHam(B,a,q);A.kat[a]-=q;if(A.kat[a]<.02)delete A.kat[a]}for(const a in A.pur){const P=A.pur[a],q=son?P.g:P.g*fr,X=B.pur[a]??={g:0,p:P.p};X.p=(X.p*X.g+P.p*q)/(X.g+q||1);X.g+=q;P.g-=q;is=1;if(P.g<.05)delete A.pur[a]}renkle(A);renkle(B);if(son)is=0}
  if(!is&&bosMu(A)){A.sT=OT;return true}return false}
const dokHam=(B,a,q)=>{if(q<=0)return;const tb=B.m[0];if(tb&&tb.t==='pizza'&&KAT[a])katla(tb,a,q);else B.kat[a]=(B.kat[a]||0)+q};
// Hamur: bir basışta bir porsiyon
export const PORS={pankek:82,kurabiye:30,kek:1e9,pizza:1e9};
function hamurDok(A,B,dt){A.akt=(A.akt??0)-dt;if(A.akt>0)return false;const h=A.hamur;if(!['tava','tepsi','kalip'].includes(B.t)){D.soyle?.('Hamuru tavaya, tepsiye ya da kalıba dök',1);A.akt=1.5;return false}if(h.tip==='kek'&&B.t!=='kalip'){D.soyle?.('Kek hamuru kalıba dökülür',1);A.akt=1.5;return false}if(h.tip==='kek'&&B.m.length){D.soyle?.('Kalıp dolu',1);A.akt=1.5;return false}
  const g=Math.min(h.g,Math.max(PORS[h.tip],0)),q=h.g-g<PORS[h.tip]*.3?h.g:g,o=q/h.g,kt={};for(const a in h.kat){kt[a]=h.kat[a]*o;h.kat[a]-=kt[a]}const f=parca(h.tip,q,null,{kat:kt});if(h.renk==='kek')f.vs=[0,0,0,-1];if(h.tip==='kek'&&h.renk==='sade')f.vk=1;koyKap(B,f);h.g-=q;if(h.g<2){A.hamur=null}A.akt=.55;renkle(A);ses('su_');return bosMu(A)}
// Çırpma: içindekilere göre hamur türü
export function cirp(k,dt){const a=k.kat,t=sivi(k);if(k.hamur||!(a.un>10)||t<60)return 0;if(!(a.sut>5||a.su>5||a.yumurta>5||a.tereyagi>20))return 0;k.cp=(k.cp||0)+dt/3.2;if(k.cp<1)return k.cp;k.cp=0;const sut=a.sut||0,yu=a.yumurta||0,su=a.su||0,ty=a.tereyagi||0,ka=a.kakao||0;let tip;if(sut<5&&su<5&&yu<60&&ty>=a.un*.3)tip='kurabiye';else if(sut<5&&yu<5&&su>5)tip='pizza';else tip=(a.seker||0)>=a.un*.35?'kek':'pankek';
  k.hamur={tip,g:t,kat:tip==='pizza'?{}:{...a},renk:tip==='kek'&&ka<5?'sade':ka>=5?'kek':tip};if(tip==='pizza'){const o=su/a.un;k.hamur.g=t;if(o<.45||o>.85)D.soyle?.(o<.45?'Hamur çok kuru oldu, suyu artır':'Hamur çok cıvık oldu, unu artır',1)}k.kat={};renkle(k);return 1}
// Blender
export function parcala(k,dt){if(!k.m.length)return 0;k.bp=(k.bp||0)+dt/2.4;if(k.bp<1)return k.bp;k.bp=0;for(const f of k.m){const P=k.pur[f.t]??={g:0,p:0},p=(f.a+f.b)/2;P.p=(P.p*P.g+p*f.g)/(P.g+f.g);P.g+=f.g;for(const a in f.kat)k.kat[a]=(k.kat[a]||0)+f.kat[a];k.sT=Math.max(k.sT,f.T);at(f)}k.m=[];renkle(k);return 1}
export function cevir(k,f0){const o=k?k.g.position:f0.mesh.position;ses('cevir',{x:o.x,z:o.z});const L=f0?[f0]:[...k.m];if(k&&!f0)k.m.reverse();for(const f of L){if(f.yig)continue;if(f.g<30&&!f0&&L.length>3&&!f.kir){const a=(f.a+f.b)/2;f.a=f.a*.35+a*.65;f.b=f.b*.35+a*.65}f.ters=!f.ters;f.don=1}if(k){if(!f0&&L.length>3)for(const f of k.m){if(f.r<.03){const a=Math.random()*6.28,r=Math.random()*Math.max(0,k.K.r-f.r);f.px=Math.cos(a)*r;f.pz=Math.sin(a)*r}}yerles(k)}}
// Sayaç: parçanın bu adımda aldığı pişme
const ZIL=(f,k)=>{const o=Math.min(f.a,f.b)*.5+(f.a+f.b)*.25;if(!f.cal&&o>=.9){f.cal=1;return 1}return 0};
function pis(f,alt,ustt,yon,T,dt){const Y=YEM[f.t],s=Y.sn[yon];let a=alt*dt/s,b=ustt*dt/s;if(f.t==='yumurta'&&f.kir)b=Math.max(b,a*.85);if(Y.eri)b=a=Math.max(a,b);if(f.ters)[a,b]=[b,a];f.a=Math.min(3,f.a+a);f.b=Math.min(3,f.b+b);f.ym??={};f.ym[yon]=(f.ym[yon]||0)+a+b;let en=0;for(const y in f.ym)if(f.ym[y]>en){en=f.ym[y];f.y=y}f.T+=(Math.min(92,T)-f.T)*Math.min(1,dt*.12);if(Y.eri&&f.a<1.6){const e=Math.min(1,f.a);f.mesh.scale.set(1+e*.5,1-e*.62,1+e*.5)}if(Y.sol){const e=Math.min(1,f.a);f.mesh.scale.set(1-e*.3,1-e*.2,1-e*.3)}if(f.yig&&(f.by=(f.by||0)+dt)>.4){f.by=0;boyYig(f)}}
const SV=[OT,112,178,248];
export function adim(dt){const D_=D;D.cizir=0;D.kayna=0;D.duman=0;let yangin=0;
  for(let i=0;i<4;i++){const h=SV[D.isi.ocak[i]];D.T.ocak[i]+=(h-D.T.ocak[i])*Math.min(1,dt/(5/D.hizOcak))}
  const FT=[OT,160,205,245];D.T.firin+=(FT[D.isi.firin]-D.T.firin)*Math.min(1,dt/(7/D.hizOcak));D.T.izgara+=([OT,130,190,255][D.isi.izgara]-D.T.izgara)*Math.min(1,dt/5);D.T.frit+=([OT,130,178,205][D.isi.frit]-D.T.frit)*Math.min(1,dt/6);
  for(const k of D.kap){const p=k.g.position,oc=k.yer.startsWith('ocak')?+k.yer[4]:-1,bosk=bosMu(k);let sicak=0;
    if(oc>=0){const Th=D.T.ocak[oc],ys=(k.kat.zeytinyagi||0)+(k.kat.tereyagi||0)+(k.kat.aycicek||0),sw=sivi(k)-ys,bw=sw>25&&sw>yemekG(k)*.22;const hed=bw?Math.min(101,Th):Th;k.T+=(hed-k.T)*Math.min(1,dt/(bw?5+sw*.006:5)*D.hizOcak);
      if(k.T>50){sicak=1;if(sw>0||ys>0)k.sT+=(Math.min(k.T,bw?100:k.T)-k.sT)*Math.min(1,dt*.3);
        if(bw){const r=(k.T>93?1:Math.max(0,(k.T-55)/40)*.55);for(const f of k.m){pis(f,r,r,'hasla',k.T,dt);if(ZIL(f))ses('oldu',p)}if(k.T>92){D.kayna=Math.max(D.kayna,1);k.kay=1;const e=dt*.7;if(k.kat.su)k.kat.su=Math.max(0,k.kat.su-e*1.5);else if(k.kat.sebzesuyu>40)k.kat.sebzesuyu-=e*.5;k.rn=(k.rn||0)+dt;if(k.rn>.5){k.rn=0;renkle(k)}}for(const a in k.pur)k.pur[a].p=Math.min(2,k.pur[a].p+r*dt/60)}
        else{const r=Math.min(1.75,Math.max(0,(k.T-68)/108)),ku=ys<2?1.15:1;for(const f of k.m){const alt=f.py-f.hy<k.K.y0+.006||f.yig,d=alt?1:.42;pis(f,r*ku*d,r*(alt?.1:.34),'tava',k.T,dt);if(ZIL(f))ses('oldu',p);if(r>.3)D.cizir=Math.max(D.cizir,Math.min(1,r*.8))}if(!k.m.length&&ys>2&&k.T>215){k.yg=(k.yg||0)+dt;if(k.yg>26)k.yan||=1}else k.yg=0}
        if(!bosk&&k.kir<1)k.kir=Math.min(1,k.kir+dt/6)}}
    else if(k.yer.startsWith('firin')){const T=D.T.firin;k.T+=(T-k.T)*Math.min(1,dt/6);const r=Math.max(0,(k.T-90)/115);if(r>0){sicak=1;for(const f of k.m){pis(f,r,r*.96,'firin',k.T,dt);if(ZIL(f))ses('oldu',p)}if(!bosk)k.kir=Math.min(1,k.kir+dt/8)}}
    else if(k.yer==='frit'){const T=D.T.frit,r=Math.max(0,(T-90)/88);k.T=T;if(r>0&&k.m.length){sicak=1;for(const f of k.m){pis(f,r,r,'friteuz',T,dt);if(ZIL(f))ses('oldu',p)}D.cizir=Math.max(D.cizir,Math.min(1,r))}}
    else{k.T+=(OT-k.T)*Math.min(1,dt/25);const c=dt/(150*D.soguma)*(k.sicakTut?0:1);k.sT+=(OT-k.sT)*Math.min(1,c);for(const f of k.m)if(f.t!=='buz')f.T+=(OT-f.T)*Math.min(1,c)}
    if(!k.K.isi&&sicak===0)k.kay=0;if(oc<0||k.T<92)k.kay=0;
    let en=0;for(const f of k.m)en=Math.max(en,(f.g<9?.75:1)*f.a,(f.g<9?.75:1)*f.b);k.en=en;if(sicak&&en>1.45){D.duman=1;if(Math.random()<dt*9)par('duman',p.x,p.y+.06,p.z,1)}if(sicak&&en>2.5&&!k.yan&&k.yer.startsWith('ocak'))k.yan=1;
    k.buhar=sicak&&!bosk&&k.T>75||k.yer!=='el'&&!bosk&&(k.sT>62&&sivi(k)>20||k.m.some(f=>f.T>62));if(k.buhar&&Math.random()<dt*(k.kay?11:3.4))par('buhar',p.x+(Math.random()-.5)*k.K.r,p.y+k.K.y0+(k.sh||0)+.03,p.z+(Math.random()-.5)*k.K.r,1);
    if(k.yan>0){yangin=1;k.yanT=(k.yanT||0)+dt;for(const f of k.m){f.a=Math.min(3,f.a+dt*.3);f.b=Math.min(3,f.b+dt*.3)}for(let i=0;i<2;i++)if(Math.random()<dt*26)par('ates',p.x+(Math.random()-.5)*.16,p.y+.05,p.z+(Math.random()-.5)*.16,1);if(Math.random()<dt*8)par('duman',p.x,p.y+.35,p.z,1);if(k.yanT>28){k.yan=0;D.sondu?.(k)}}else k.yanT=0;
    if(k.oyn>0||k.sh>0){k.oyn-=dt;for(const f of k.m){const m=f.mesh;let y=f.py-(f.yig?f.hy:(f.ters?-f.ort:f.ort)*m.scale.y);if(k.sh&&!f.yig&&f.py+f.hy<k.K.y0+k.sh)y=k.K.y0+k.sh-f.hy*.55-(f.ters?-f.ort:f.ort);if(f.don>0){continue}const q=Math.min(1,dt*14);m.position.x+=(f.px-m.position.x)*q;m.position.z+=(f.pz-m.position.z)*q;m.position.y+=(y-m.position.y)*q}}
    for(const f of k.m)if(f.don>0)don(f,dt,f.px,f.py,f.pz,k);
    if(k.sh){k.sv.position.y=k.K.y0+k.sh+(k.kay?Math.sin(D.zaman*21+k.x)*.0008:0);if(k.kay&&Math.random()<dt*16)par('kabar',p.x+(Math.random()-.5)*k.K.r*1.4,p.y+k.K.y0+k.sh,p.z+(Math.random()-.5)*k.K.r*1.4,1)}}
  for(const f of D.serb){if(f.yer==='izgara'){const T=D.T.izgara,r=Math.max(0,(T-78)/112);if(r>0){pis(f,r,r*.1,'izgara',T,dt);if(ZIL(f))ses('oldu',f.mesh.position);if(r>.3)D.cizir=Math.max(D.cizir,.7);if(Math.random()<dt*1.6)par(Math.max(f.a,f.b)>1.45?'duman':'buhar',f.x,f.y+.03,f.z,1);if(Math.max(f.a,f.b)>1.45)D.duman=1}}else if(f.t!=='buz')f.T+=(OT-f.T)*Math.min(1,dt/150);if(f.don>0)don(f,dt,f.x,f.y+f.hy,f.z)}
  D.yangin=yangin}
function don(f,dt,x,y,z){f.don=Math.max(0,f.don-dt*2.6);const e=1-f.don,m=f.mesh;m.position.set(x,y-(f.ters?-f.ort:f.ort)*m.scale.y*e+Math.sin(Math.PI*e)*Math.min(.2,.09+f.r),z);m.rotation.x=(f.ters?0:-Math.PI)+Math.PI*(e*e*(3-2*e));if(!f.don)m.rotation.x=f.ters?Math.PI:0}
// Serbest parça
export function serbKoy(f,x,y,z,yer){f.mesh.removeFromParent();sahne.add(f.mesh);f.x=x;f.y=y;f.z=z;f.yer=yer;f.ry??=Math.random()*6.283;const m=f.mesh;m.rotation.order='YXZ';m.rotation.set(f.ters?Math.PI:0,f.ry,0);m.scale.setScalar(1);m.position.set(x,f.yig?y:y+f.hy-(f.ters?-f.ort:f.ort),z);if(!D.serb.includes(f))D.serb.push(f)}
export function serbAl(f){const i=D.serb.indexOf(f);if(i>=0)D.serb.splice(i,1)}
// Tahta: çiğ et izi sonraki çiğ malzemeye bulaşır
export function tahtaDeg(i,f){const t=D.tahta[i],Y=YEM[f.t];if(Y.et&&f.a<.6){t.et=1;t.kir=Math.min(1,t.kir+.5)}else if(t.et&&!Y.et)f.bulas=1;t.kir=Math.min(1,t.kir+.04)}
// Maki sarma
export function sarilir(i){const L=D.serb.filter(f=>f.yer==='tahta'+i),n=L.find(f=>f.t==='nori'),p=L.filter(f=>f.t==='pirinc'),d=L.filter(f=>f.t==='somon'||f.t==='salatalik');if(!n||!p.length||!d.length)return null;return{L,n,p,d}}
export function sar(i){const S=sarilir(i);if(!S)return null;const som=S.d.some(f=>f.t==='somon'),pg=S.p.reduce((a,f)=>a+f.g,0),dg=S.d.reduce((a,f)=>a+f.g,0),pis_=S.p.reduce((a,f)=>a+f.a*f.g,0)/pg;if(pis_<.7){D.soyle?.('Pirinç pişmemiş, önce haşla',1);return null}const x=S.n.x,y=S.n.y,z=S.n.z;const ex=[...S.p,...S.d,S.n];for(const f of ex){serbAl(f);at(f)}const g=Math.min(200,pg+dg);const f=parca(som?'makisomon':'makihiyar',g);f.ry=0;f.T=20;serbKoy(f,x,y,z,'tahta'+i);ses('sil');return f}
// Servis için içerik özeti
export const ozet=k=>{let w=0,t=0;for(const f of k.m){w+=f.g;t+=f.T*f.g}const s=sivi(k);w+=s;t+=k.sT*s;return{kap:k.t,m:k.m,kat:k.kat,pur:k.pur,T:w?t/w:OT}};
export const bulasik=k=>k.m.some(f=>f.bulas&&Math.min(f.a,f.b)<.6);
