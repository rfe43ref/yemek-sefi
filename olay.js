// Mutfak kazaları: fırlatma, düşen yemek, kırılan tabak, patlayan gaz tüpü, Ağır Çekim'de uçan malzeme
import * as THREE from 'three';
import {YEM} from './tarif.js';
import {M as MT,ODA,YER,KAP} from './mutfak.js';
import {parca,at,boyYig} from './yiyecek.js';
import * as I from './is.js';import {D,TY,sivi} from './is.js';
import * as S from './ses.js';import {MOD,K} from './modlar.js';
import * as A from './arayuz.js';
import * as M from './main.js';
const $=i=>document.getElementById(i),kis=(v,a,b)=>Math.max(a,Math.min(b,v)),Z=Math.random;
const KIRILIR=['tabak','kase','bardak'],YC=9.8;
let sahne=null,uc=[],gaz=null,atis=0,carpT=0,cit=0;
export const gazOf=()=>gaz;
// Kırık parçası: düzensiz dörtgen
let KG=null,EG=null;const kg=()=>KG??=(()=>{const s=new THREE.Shape([[-.5,-.35],[.45,-.5],[.3,.42],[-.28,.5]].map(a=>new THREE.Vector2(...a)));return new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false}).rotateX(-Math.PI/2)})(),eg=()=>EG??=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2);
export function kur(s){sahne=s;uc=[];gaz=null;atis=14;carpT=0;D.kirik=[];D.dus=[];M.O.sars=0;const t=$('tehdit');if(t)t.hidden=true;if(MOD[M.O.mod].tip==='serbest')gazKoy()}
// ---- Yerdeki izler ----
const sinir=(L,n)=>{while(L.length>n){const q=L.shift();sil_(q)}};
const sil_=q=>{q.m?.removeFromParent();if(q.f)at(q.f);q.m?.dispose?.();if(q.tip!=='kirik')q.m?.material?.dispose?.()};
function kirikKoy(t,x,y,z){const m=new THREE.InstancedMesh(kg(),t==='bardak'?MT.saydam:MT.porselen,15);m.castShadow=t!=='bardak';m.receiveShadow=true;m.frustumCulled=false;const P=[];for(let i=0;i<15;i++){const a=Z()*6.283,r=.04+Z()*.22;P.push({x:Math.cos(a)*r,z:Math.sin(a)*r,s:.018+Z()*.045,a:Z()*6.283,e:(Z()-.5)*.5})}m.position.set(x,y+.002,z);sahne.add(m);const q={c:'kirik',tip:'kirik',x,y:y+.03,z,hx:.2,hy:.05,hz:.2,m,P,k:1,t:0,ad:'Kırıklar'};D.kirik.push(q);kirikDiz(q);sinir(D.kirik,26)}
const X_=new THREE.Matrix4,Q_=new THREE.Quaternion,E_=new THREE.Euler,V_=new THREE.Vector3,W_=new THREE.Vector3;
function kirikDiz(q){const u=1-(1-Math.min(1,q.t/.3))**3,d=.25+.75*q.k;q.P.forEach((p,i)=>{const z=Math.sin(Math.min(1,q.t/.3)*Math.PI)*.1;E_.set(p.e,p.a+u*3,0);X_.compose(V_.set(p.x*u*d,z,p.z*u*d),Q_.setFromEuler(E_),W_.setScalar(p.s*(i/15<q.k?1:.001)));q.m.setMatrixAt(i,X_)});q.m.instanceMatrix.needsUpdate=true}
export function ezik(x,y,z,renk,r=.09){const m=new THREE.Mesh(eg(),new THREE.MeshStandardMaterial({color:renk,roughness:.22,transparent:true,opacity:.8,depthWrite:false}));m.scale.set(r*(.8+Z()*.5),1,r*(.7+Z()*.5));m.rotation.y=Z()*6;m.position.set(x,y+.003,z);m.receiveShadow=true;sahne.add(m);D.kirik.push({c:'kirik',tip:'ezik',x,y:y+.02,z,hx:r+.05,hy:.03,hz:r+.05,m,k:1,t:1,ad:'Döküntü'});sinir(D.kirik,26)}
// Dökülen sıvı, toz ya da baharat: aynı yere döktükçe büyür
const GT={};const golT=t=>GT[t]??=(()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),r=(()=>{let s=t==='siv'?5:t==='toz'?11:23;return()=>(s=s*16807%2147483647)/2147483647})();x.fillStyle='#fff';if(t==='siv'){x.beginPath();for(let i=0;i<=60;i++){const a=i/60*6.2832,d=n*(.37+.035*Math.sin(a*3+1)+.025*Math.sin(a*5+2)+.014*Math.sin(a*9));x.lineTo(n/2+Math.cos(a)*d,n/2+Math.sin(a)*d)}x.fill();for(let i=0;i<9;i++){const a=r()*6.28,d=n*(.43+r()*.045);x.beginPath();x.arc(n/2+Math.cos(a)*d,n/2+Math.sin(a)*d,.8+r()*2,0,7);x.fill()}}else for(let i=0;i<(t==='toz'?5200:1500);i++){const a=r()*6.28,d=n*.48*Math.pow(r(),t==='toz'?.72:.8),s=t==='toz'?1+r()*1.6:.7+r()*1.1;x.globalAlpha=t==='toz'?.75:.95;x.fillRect(n/2+Math.cos(a)*d,n/2+Math.sin(a)*d,s,s)}const T=new THREE.CanvasTexture(c);T.anisotropy=4;return T})();
let PG=null;
export function gol(n,ad,Q,mik){const tip=Q.tur==='sis'?'sis':Q.tur==='toz'?'toz':'siv';let g=D.kirik.find(q=>q.tip==='gol'&&q.anah===ad&&Math.abs(q.y0-n.y)<.03&&Math.hypot(q.x-n.x,q.z-n.z)<Math.max(.05,q.hx*.85));
  if(!g){const m=new THREE.Mesh(PG??=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:Q.r,alphaMap:null,map:golT(tip),transparent:true,depthWrite:false,roughness:tip==='siv'?.07:.95,opacity:Q.yag?.55:ad==='su'?.3:.93,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));m.rotation.y=Z()*6.28;m.receiveShadow=true;sahne.add(m);g={c:'kirik',tip:'gol',anah:ad,x:n.x,y0:n.y,y:n.y+.004,z:n.z,hy:n.y<.3?.02:.007,m,k:1,t:1,mik:0,op:m.material.opacity,ad:Q.ad?`Dökülen ${Q.ad.toLocaleLowerCase('tr')}`:'Döküntü',q:n.q};m.position.set(n.x,n.y+.0022+(D.kirik.length%9)*.00025,n.z);D.kirik.push(g);sinir(D.kirik,26);if(!K.dokBil){K.dokBil=1;M.soyle('Döktün. Elin boşken bakıp basılı tut, silinir')}}
  g.mik+=mik;g.k=Math.min(1,g.k+mik*.05);let r=tip==='siv'?Math.sqrt(g.mik*1e-6/.0011/Math.PI)*1.3+.012:tip==='toz'?Math.sqrt(g.mik*1e-6/.0022/Math.PI)*1.2+.015:.05+Math.sqrt(g.mik)*.018;r=Math.min(r,n.y<.3?.62:.34);if(g.q)r=Math.max(.03,Math.min(r,(g.x-g.q.x0)*1.15,(g.q.x1-g.x)*1.15,(g.z-g.q.z0)*1.15,(g.q.z1-g.z)*1.15));g.hx=g.hz=Math.max(.03,r*.85);g.m.scale.set(r,1,r);g.m.material.opacity=g.op*Math.max(.15,g.k);return g}
// Taneli yiyecek yerde ya da tezgâhta yığılır
export function yigDok(n,t,mik,ek){const yer=n.y<.1,L=yer?D.dus.map(q=>q.f):D.serb,o=yer?D.dus.find(q=>q.f.t===t&&q.f.g<600&&Math.hypot(q.x-n.x,q.z-n.z)<.13)?.f:L.find(f=>f.t===t&&f.g<600&&Math.hypot(f.x-n.x,f.z-n.z)<.13);if(o){o.g+=mik;boyYig(o);return}const f=parca(t,mik,null,ek);f.mesh.scale.setScalar(1);if(yer)yereYem(f,n.x,n.z);else I.serbKoy(f,n.x,n.y,n.z,n.q?.t||'tezgah')}
// Kaptan dökülen parça, nişan alınan yere düşer
export const parcaDok=(f,n)=>yemUc(f,n.x+(Z()-.5)*.1,n.y+(n.y<.3?.75:.22),n.z+(Z()-.5)*.1,(Z()-.5)*.5,-.2,(Z()-.5)*.5);
// Yere usulca bırak
export function yereBirak(f,n){f.mesh.removeFromParent();sahne.add(f.mesh);f.mesh.scale.setScalar(1);if(f.t==='yumurta'&&!f.kir&&f.a<.5){S.cal('yumurta');ezik(n.x,0,n.z,'#f0b030',.07);at(f);return}yereYem(f,n.x,n.z);S.cal('dus',n)}
export function temizle(q,dt){if(!D.kirik.includes(q))return;q.k-=dt*(q.tip==='kirik'?.85:1.3);if(Z()<dt*6)S.cal(q.tip==='kirik'?'supur':'sil');if(q.tip==='kirik')kirikDiz(q);else q.m.material.opacity=(q.op||.8)*Math.max(0,q.k);if(q.k<=0){D.kirik.splice(D.kirik.indexOf(q),1);sil_(q);S.cal('koy');if(!D.kirik.length)M.soyle('Yerler temiz')}}
export const yerKirli=()=>D.kirik.reduce((a,q)=>a+(q.tip==='gol'?Math.min(.1,.03+q.hx*.2):.1),0)+Math.min(.3,D.dus.length*.04);
// ---- Uçan gövdeler ----
const gov=(o,x,y,z,vx,vy,vz,ek)=>{o.removeFromParent();o.visible=true;sahne.add(o);o.position.set(x,y,z);const b={o,x,y,z,vx,vy,vz,sx:(Z()-.5)*9,sz:(Z()-.5)*9,t:0,sek:0,...ek};uc.push(b);return b};
const yemUc=(f,x,y,z,vx,vy,vz)=>{f.mesh.scale.setScalar(1);f.yer='ucus';return gov(f.mesh,x,y,z,vx,vy,vz,{tur:'yem',f,r:Math.min(.05,f.r)})};
function kapUc(k,x,y,z,vx,vy,vz){const i=D.kap.indexOf(k);if(i>=0)D.kap.splice(i,1);k.yer='ucus';k.yan=0;return gov(k.g,x,y,z,vx,vy,vz,{tur:'kap',k,r:k.K.R*.7,sx:(Z()-.5)*3,sz:(Z()-.5)*3})}
// Kabın içindekiler saçılır
function sac(k,x,y,z,hiz=1){const s=sivi(k),c='#'+(k.sv.material.color?.getHexString?.()||'8a6a4a');for(const f of[...k.m]){I.cikar(k,f);if(f.yig){ezik(x+(Z()-.5)*.2,y,z+(Z()-.5)*.2,f.t==='mercimek'?'#c8662c':'#e9d9a8',.1);at(f);continue}yemUc(f,x+(Z()-.5)*.08,y+.05,z+(Z()-.5)*.08,(Z()-.5)*1.6*hiz,1+Z()*1.2,(Z()-.5)*1.6*hiz)}if(s>8){ezik(x,y,z,c,Math.min(.24,.07+s*.0005));M.par('su',x,y+.05,z,10)}k.m=[];k.kat={};k.pur={};k.hamur=null;k.kir=Math.max(k.kir,.4);I.renkle(k)}
export function kir(k,x,y,z){sac(k,x,y,z);S.cal('kirik',{x,z});M.par('toz',x,y+.03,z,4);kirikKoy(k.t,x,y,z);k.g.removeFromParent();k.sv.material.dispose();const i=D.kap.indexOf(k);if(i>=0)D.kap.splice(i,1);K.kirik=(K.kirik||0)+1;if(M.O.bag?.tabakBedel)M.O.bag.tabakBedel()}
function yereYem(f,x,z,y=0){const m=f.mesh;m.rotation.set(f.ters?Math.PI:0,Z()*6.28,0);sahne.add(m);m.position.set(x,f.yig?y:y+f.hy-(f.ters?-f.ort:f.ort),z);f.yer='yerde';D.dus.push({c:'yerde',f,m,x,y:y+f.hy,z,hx:Math.max(.045,f.r),hy:f.hy+.02,hz:Math.max(.045,f.r),ad:YEM[f.t].ad});sinir(D.dus,36)}
// Yere düşen, tezgâhın altında kalmasın: dolaplardan m kadar uzağa it
function disari(x,z,m){const G=M.durum().govde;for(let n=0;n<4;n++){let d=0;for(const g of G){const a=[x-(g.x0-m),g.x1+m-x,z-(g.z0-m),g.z1+m-z];if(a.some(v=>v<=0))continue;const L=[[a[0],-a[0],0],[a[1],a[1],0],[a[2],0,-a[2]],[a[3],0,a[3]]].sort((p,q)=>p[0]-q[0]).filter(p=>Math.abs(x+p[1])<ODA.x-m*.8&&Math.abs(z+p[2])<ODA.z-m*.8)[0];if(!L)continue;x+=L[1]*1.001;z+=L[2]*1.001;d=1}if(!d)break}return[x,z]}
function indi(b,y,q){let{x,z}=b;if(!q&&y<.1)[x,z]=disari(x,z,b.tur==='kap'?.17:.07);const o={x,z};
  if(b.tur==='yem'){const f=b.f;if(f.t==='yumurta'&&!f.kir&&f.a<.5){S.cal('yumurta');ezik(x,y,z,'#f0b030',.07);at(f);return}
    if(q){const p=M.bosYer(q,x,z,f.r,null,.7)||[x,z];I.serbKoy(f,p[0],q.y,p[1],q.t);if(q.t.startsWith('tahta'))I.tahtaDeg(+q.t[5],f);S.cal('dus',o);return}
    yereYem(f,x,z);S.cal('dus',o);if(!K.yerBil){K.yerBil=1;M.soyle('Yemek yere düştü. Al, çöpe at ya da şansını dene')}return}
  if(b.tur==='kap'){const k=b.k;if(KIRILIR.includes(k.t)){kir(k,x,y,z);if(!K.kirBil){K.kirBil=1;M.soyle('Kırıklara bak, basılı tutup süpür')}return}
    S.cal('metal',o);sac(k,x,y,z);D.kap.push(k);k.ry=Z()*6;if(q){const p=M.bosYer(q,x,z,k.K.R,k);if(p){k.yer='tez';k.g.position.set(p[0],q.y,p[1]);k.g.rotation.set(0,k.ry,0);return}}k.yer='yerde';k.g.position.set(x,0,z);k.g.rotation.set(0,k.ry,0)}}
function govAdim(dt){const DU=M.durum();for(let i=uc.length-1;i>=0;i--){const b=uc[i];if(b.tur==='atis'){if(atisAdim(b,dt)){uc.splice(uc.indexOf(b),1)}continue}
  b.t+=dt;b.vy-=YC*dt;const oy=b.y;let nx=b.x+b.vx*dt,nz=b.z+b.vz*dt;b.y+=b.vy*dt;const r=b.r;
  if(Math.abs(nx)>ODA.x-r){b.vx*=-.25;nx=kis(nx,-ODA.x+r,ODA.x-r)}if(Math.abs(nz)>ODA.z-r){b.vz*=-.25;nz=kis(nz,-ODA.z+r,ODA.z-r)}
  const ic=(x,z)=>DU.govde.find(g=>x>g.x0&&x<g.x1&&z>g.z0&&z<g.z1);let g=ic(nx,nz);if(g&&b.y<g.h-.02&&!ic(b.x,b.z)){b.vx*=-.3;b.vz*=-.3;nx=b.x;nz=b.z;g=ic(nx,nz)}b.x=nx;b.z=nz;
  let bit=0;
  if(b.tur==='yem'&&b.vy<0){for(const k of D.kap){if(k.yer==='el'||k.yer==='ucus'||k.yer.startsWith('firin'))continue;const p=k.g.position,h=p.y+k.K.h;if(oy>=h-.03&&b.y<=h+.02&&Math.hypot(p.x-b.x,p.z-b.z)<k.K.ra*.95&&!(k.t==='bardak'&&b.f.r>.03)){b.f.mesh.scale.setScalar(1);I.koyKap(k,b.f);if(b.at){M.soyle('Tam isabet');S.cal('oldu')}bit=1;break}}
    if(!bit&&b.y<.64&&oy>=.6&&Math.hypot(b.x-YER.cop.x,b.z-YER.cop.z)<.18){at(b.f);S.cal('dus',YER.cop);if(b.at)M.soyle('Çöpe tam isabet');bit=1}}
  if(!bit&&b.vy<0&&g&&b.y<=g.h+(b.tur==='yem'?b.f.hy:0)&&oy>g.h-.25){const q=DU.yuzey.filter(q=>b.x>q.x0&&b.x<q.x1&&b.z>q.z0&&b.z<q.z1).sort((a,c)=>c.y-a.y)[0];
    if(q||b.tur==='kap'&&KIRILIR.includes(b.k.t)){indi(b,q?q.y:g.h,q);bit=1}else if(b.sek<4){b.sek++;b.y=g.h+.02;b.vy=1.3;const d=Math.hypot(b.x,b.z)||1;b.vx=-b.x/d*1.1;b.vz=-b.z/d*1.1;S.cal('dus',b)}else{b.x-=Math.sign(b.x)*.1;b.z-=Math.sign(b.z)*.2}}
  if(!bit&&b.y<=(b.tur==='yem'?b.f.hy:0)){if(g){b.x=kis(b.x,-1.9,2.2);b.z=b.z<0?-1.5:b.z>1.9?1.6:b.z;if(ic(b.x,b.z))b.z=1}indi(b,0,null);bit=1}
  if(bit||b.t>6){if(!bit)indi(b,0,null);const j=uc.indexOf(b);if(j>=0)uc.splice(j,1);continue}
  b.o.position.set(b.x,b.y,b.z);b.o.rotation.x+=b.sx*dt;b.o.rotation.z+=b.sz*dt}}
// Eldekini bakılan yöne fırlat
export function firlat(guc=1){const e=M.O.el;if(!e)return;const d=M.kam.getWorldDirection(new THREE.Vector3),p=M.kam.position,v=4.6*guc,x=p.x+d.x*.42,y=p.y-.12+d.y*.42,z=p.z+d.z*.42;S.cal('vin');if(e.c==='yem'){const f=M.elCikar(M.elSon());yemUc(f,x,y,z,d.x*v,d.y*v+1.1,d.z*v).at=1}else if(e.c==='kap'){M.elKoy(null);kapUc(e.k,x,y,z,d.x*v,d.y*v+.9,d.z*v)}}
// Eldeki her şey düşer
function dusur(){const e=M.O.el,p=M.kam.position,d=M.kam.getWorldDirection(new THREE.Vector3);if(!e)return 0;const x=p.x+d.x*.35,z=p.z+d.z*.35;if(e.c==='yem'){let n=0;while(M.O.el?.c==='yem'&&n++<60)yemUc(M.elCikar(M.elSon()),x,1.25,z,(Z()-.5)*1.4,.8,(Z()-.5)*1.4);return 1}if(e.c==='kap'){M.elKoy(null);kapUc(e.k,x,1.2,z,(Z()-.5),.6,(Z()-.5));return 1}if(e.c==='gaz')return 0;M.birak();return 0}
// Koşarken tezgâha çarpınca tabaktan parça düşer
export function carpti(v){if(carpT>0||v<2.5)return;carpT=1.6;S.cal('koy');const e=M.O.el;if(e?.c==='kap'&&e.k.m.some(f=>!f.yig)&&Z()<.6){const f=e.k.m.filter(f=>!f.yig).at(-1),d=M.kam.getWorldDirection(new THREE.Vector3),p=M.kam.position;I.cikar(e.k,f);yemUc(f,p.x+d.x*.4,1.25,p.z+d.z*.4,-d.x*.6,1,-d.z*.6);M.soyle('Koşarken çarptın, yemek döküldü',1);A.elYaz()}}
export function yerdenAl(H){const t=H.f.t,L=D.dus.filter(q=>q.f.t===t&&Math.hypot(q.x-H.x,q.z-H.z)<.7).sort((a,b)=>Math.hypot(a.x-H.x,a.z-H.z)-Math.hypot(b.x-H.x,b.z-H.z));if(!L.length||!M.elOlur(t))return;const q=L[0];D.dus.splice(D.dus.indexOf(q),1);q.f.yerde=1;M.elEkle(q.f);S.cal('al')}
// ---- Gaz tüpü: yalnız Serbest Mutfak ----
function gazKoy(){const g=new THREE.Group,b=new THREE.MeshStandardMaterial({color:'#2f6a94',roughness:.35,metalness:.35}),t=new THREE.LatheGeometry([[0,0],[.05,0],[.058,.012],[.058,.1],[.048,.13],[.02,.142],[0,.142]].map(a=>new THREE.Vector2(...a)),28),a=new THREE.Mesh(t,b),v=new THREE.Mesh(new THREE.CylinderGeometry(.013,.015,.03,12).translate(0,.155,0),MT.pirinc),e=new THREE.Mesh(new THREE.CylinderGeometry(.0585,.0585,.022,28,1,true).translate(0,.066,0),new THREE.MeshStandardMaterial({color:'#f2c230',roughness:.5}));a.castShadow=true;g.add(a,v,e);gaz={c:'gaz',ad:'Gaz tüpü',g,x:2.85,y:TY,z:.35,hx:.065,hy:.09,hz:.065,goz:-1,isi:0,b};g.position.set(2.85,TY,.35);sahne.add(g)}
export const gazDolu=i=>gaz&&gaz.goz===i;
export function gazAl(){gaz.goz=-1;M.elKoy({c:'gaz',g:gaz.g});S.cal('metal')}
export function gazBirak(x=2.85,y=TY,z=.35,goz=-1){M.elKoy(null);const g=gaz.g;g.removeFromParent();sahne.add(g);g.rotation.set(0,0,0);g.position.set(x,y,z);Object.assign(gaz,{x,y,z,goz});S.cal('metal');if(goz>=0)M.soyle('Gaz tüpü ocağın üstünde. Emin misin?',1)}
function gazAdim(dt){if(!gaz)return;if(gaz.yok){if((gaz.yok-=dt)<=0){gaz=null;gazKoy();M.soyle('Yeni gaz tüpü geldi')}return}const el=M.O.el?.c==='gaz';let s=0;if(!el){if(gaz.goz>=0)s=gaz.goz===9?D.isi.izgara:D.isi.ocak[gaz.goz];if(!s&&D.kap.some(k=>k.yan>0&&Math.hypot(k.g.position.x-gaz.x,k.g.position.z-gaz.z)<.35))s=2}
  gaz.isi=s?gaz.isi+dt*(.045+.03*s):Math.max(0,gaz.isi-dt*.08);const q=gaz.isi;S.dongu('su:g',!el&&q>.3?.1+q*.3:0,2.6+q,{x:gaz.x,z:gaz.z});gaz.b.emissive?.setRGB(q*q*.9,q*q*.12,0);if(!el&&q>.3){gaz.g.position.x=gaz.x+(Z()-.5)*.004*q;gaz.g.rotation.z=(Z()-.5)*.05*q;if(Z()<dt*9)M.par('buhar',gaz.x,gaz.y+.17,gaz.z,1);if(!gaz.uy){gaz.uy=1;M.soyle('Tüp tıslıyor, kaç!',1);S.cal('alarm')}}else if(q<.1)gaz.uy=0;if(q>=1)patlat()}
export function patlat(){const{x,y,z}=gaz;gaz.g.removeFromParent();if(M.O.el?.c==='gaz')M.elKoy(null);gaz.yok=18;gaz.isi=0;S.dongu('su:g',0);S.cal('patla',{x,z});M.O.sars=1;flas('#fff3d0',.8);M.par('patlama',x,y+.15,z,42,{d:.35});M.par('duman',x,y+.25,z,40,{d:.9});M.par('toz',x,y+.1,z,20,{d:.6});M.O.parla=1;
  for(const k of[...D.kap]){const p=k.g.position,dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz)||.1;if(k.yer==='el'||k.yer.startsWith('firin')||d>3.4)continue;const v=Math.max(.8,3.6-d);if(KIRILIR.includes(k.t))kir(k,p.x,p.y,p.z);else if(d<1.7)kapUc(k,p.x,p.y+.06,p.z,dx/d*v*.6+(Z()-.5),2+Z()*1.8,Math.max(.6,Math.abs(dz/d*v*.5)+1.1))}
  for(const f of[...D.serb].slice(0,40)){const dx=f.x-x,dz=f.z-z,d=Math.hypot(dx,dz)||.1;if(d>3)continue;I.serbAl(f);if(f.yig){at(f);continue}yemUc(f,f.x,f.y+.05,f.z,dx/d*1.6+(Z()-.5),1.6+Z()*1.4,dz/d*1.6+(Z()-.5)+.5)}
  dusur();D.isi.ocak=[0,0,0,0];D.isi.izgara=0;A.dugmeYenile();for(let i=0;i<3;i++)ezik(x+(Z()-.5)*1.2,0,Math.max(-1.5,z+.9+Z()*.5),'#1a1512',.13);const o=M.O.oy,dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz)||1;if(d<2.6){o.hx+=dx/d*4;o.hz+=dz/d*4}setTimeout(()=>M.soyle('Ocağa gaz tüpü konmaz! Mutfağı süpürme vakti',1),900)}
function flas(renk,a){if(matchMedia('(prefers-reduced-motion:reduce)').matches)a*=.3;const e=$('flas');e.style.transition='none';e.style.background=renk;e.style.opacity=a;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='opacity 1.1s';e.style.opacity=0}))}
// ---- Ağır Çekim: salondan malzeme atıyorlar ----
const ATIS=[['domates','#c8321e'],['yumurta','#f2b632'],['marul','#6f9a3a'],['limon','#e2c02c'],['biber','#4e8a2a'],['cilek','#c4273a']];let an=0;
function at_(){const[t,renk]=ATIS[an++%ATIS.length],f=parca(t,YEM[t].g),o=M.O.oy,x=-.9+Z()*1.5,y=1.5+Z()*.3,z=2.42,hy=1.15+Z()*.35,d=Math.hypot(o.x-x,hy-y,o.z-z),v=2.7+Math.min(1.3,(M.O.bag?.gun||1)*.14),T=d/v,g=1.4;f.mesh.scale.setScalar(t==='cilek'||t==='marul'?1.8:1.15);gov(f.mesh,x,y,z,(o.x-x)/T,(hy-y)/T+.5*g*T,(o.z-z)/T,{tur:'atis',f,renk,g,iz:0,en:9});S.cal('vin',{x,z});if(!K.atBil){K.atBil=1;M.soyle('Salondan malzeme atıyorlar! Yana çekil ya da tavayla karşıla')}}
function atisAdim(b,dt){b.t+=dt;b.vy-=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.o.position.set(b.x,b.y,b.z);b.o.rotation.x+=b.sx*dt;b.o.rotation.y+=b.sz*dt;if((b.iz-=dt)<0){b.iz=.07;M.par('tane',b.x,b.y,b.z,1,{c:[.95,.9,.8]})}
  const o=M.O.oy,dx=b.x-o.x,dz=b.z-o.z,d=Math.hypot(dx,dz),yy=b.y>.85&&b.y<1.8,ac=M.O.ekran==='oyun';
  const son=(iz=1)=>{const w=Math.abs(b.x)>ODA.x-.08||Math.abs(b.z)>ODA.z-.08;if(iz&&!w)ezik(b.x,Math.max(0,iz-1),b.z,b.renk,.08);M.par('su',b.x,b.y,b.z,8);S.cal('splat',b);at(b.f);return 1};
  if(ac&&yy&&d<.24){const e=M.O.el,c=M.kam.getWorldDirection(V_),on=(dx*c.x+dz*c.z)/(d||1);if(e?.c==='kap'&&['tava','tencere','tepsi'].includes(e.k.t)&&on>-.2){S.cal('metal');M.soyle('Savurdun!');M.O.bag.bonus?.(4);M.O.sars=Math.max(M.O.sars,.25);return son(0)}
    M.O.sars=.5;leke(b.renk);if(dusur())M.soyle('Vuruldun, elindeki düştü',1);else M.soyle('Vuruldun!',1);const s=M.O.sec;if(s?.top)s.kal-=s.top*.06;return son(0)}
  if(ac&&yy){if(d<b.en)b.en=d;else if(b.en<.55&&!b.kp&&d>b.en+.15){b.kp=1;M.soyle('Kıl payı!');M.O.bag.bonus?.(3)}}
  const g=M.durum().govde.find(g=>b.x>g.x0&&b.x<g.x1&&b.z>g.z0&&b.z<g.z1&&b.z<1.95);if(g&&b.y<g.h)return son(1+g.h);if(b.y<.02)return son(1);if(Math.abs(b.x)>ODA.x-.05||b.z<-ODA.z+.05||b.z>ODA.z+.4||b.t>9)return son(1);return 0}
function leke(renk){const e=$('leke');e.style.transition='none';e.style.background=`radial-gradient(circle at ${35+Z()*30}% ${30+Z()*30}%,${renk}ee 0 9%,${renk}99 12%,transparent 15%),radial-gradient(ellipse 9% 30% at ${35+Z()*30}% ${50+Z()*20}%,${renk}bb 0 40%,transparent 60%),radial-gradient(circle at ${20+Z()*60}% ${20+Z()*60}%,${renk}cc 0 4%,transparent 8%),radial-gradient(circle at ${20+Z()*60}% ${40+Z()*50}%,${renk}cc 0 3%,transparent 7%)`;e.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='opacity 2.6s .5s';e.style.opacity=0}))}
function tehdit(){const e=$('tehdit');let b=null;for(const q of uc)if(q.tur==='atis'&&!q.kp&&(!b||q.t>b.t))b=q;if(!b||M.O.ekran!=='oyun'){e.hidden=true;return}const o=M.O.oy,dx=b.x-o.x,dz=b.z-o.z,a=Math.atan2(dx*Math.cos(o.yaw)-dz*Math.sin(o.yaw),-(dx*Math.sin(o.yaw)+dz*Math.cos(o.yaw)));e.hidden=false;e.style.transform=`rotate(${a}rad)`;e.style.opacity=kis(1.5-Math.hypot(dx,dz)*.25,.35,1)}
// sd: oyun zamanı, dt: gerçek zaman
export function adim(sd,dt){carpT-=dt;govAdim(sd);for(const q of D.kirik)if(q.tip==='kirik'&&q.t<.35){q.t+=sd;kirikDiz(q)}gazAdim(sd);
  const o=M.O.oy;if((cit-=dt)<0&&Math.hypot(o.hx||0,o.hz||0)>.6&&D.kirik.some(q=>q.tip==='kirik'&&q.y<.3&&Math.hypot(q.x-o.x,q.z-o.z)<.28)){cit=.45;S.cal('cam')}
  if(MOD[M.O.mod].agir&&M.O.bag&&!M.O.bag.bitti){if(M.O.ekran==='oyun'&&(atis-=sd)<0){atis=6.5+Z()*5-Math.min(2.5,(M.O.bag.gun||1)*.3);at_()}tehdit()}}
export const say=()=>({uc:uc.length,kirik:D.kirik.length,dus:D.dus.length,gaz});
export const dene={at_,uc:()=>uc};
