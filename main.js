import * as THREE from 'three';
import {YEM,KAT,TAR,TARIF,puanla,eslestir,YON,KAPAD} from './tarif.js';
import {malzemeler,vitrinYap,kur as mutfakKur,KAP,YER,M,ODA,siseYap,zilYap,tupYap,bicakYap,tahtaYap,teraziYap,kutuG} from './mutfak.js';
import {parca,kes,at,boyYig,MAT,kirilan} from './yiyecek.js';
import * as I from './is.js';import {D,TY,sivi,yemekG,dolu} from './is.js';
import {G,kur as girdiKur,sifir,yuru,bakis} from './girdi.js';
import * as Y from './olay.js';import * as S from './ses.js';import {nokta} from './doku.js';
import {MOD,K,yaz,yet} from './modlar.js';import * as A from './arayuz.js';import {kilavuz} from './kilavuz.js';
const $=i=>document.getElementById(i),kis=(v,a,b)=>Math.max(a,Math.min(b,v));
export const O={hazir:0,ekran:'yuk',mod:'kariyer',el:null,sip:[],sec:null,saat:0,zaman:0,bag:null};
// ---- Çizici ----
// Renk ayarı ton eşlemenin içinde: ek geçiş yok
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure*.84;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c=mix(c,c*vec3(1.025,1.,.965),sqrt(l));c+=(1.-l)*(1.-l)*vec3(-.003,.002,.006);return clamp(c,0.,1.);}`);
const tuval=$('tuval'),R=new THREE.WebGLRenderer({canvas:tuval,antialias:true,powerPreference:'high-performance'});R.toneMapping=THREE.CustomToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;
export const kam=new THREE.PerspectiveCamera(60,1,.03,30);kam.rotation.order='YXZ';let sahne=null;
const KL=[2,1.6,1.3,1.05,.85];let kl=0,kd=0;const DENE=location.hash==='#dene';
const boy=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,KL[kl]));R.setSize(w,h,false);kam.aspect=w/h;kam.fov=w>h?58:72;kam.updateProjectionMatrix()};addEventListener('resize',boy);
const oy=O.oy={x:0,z:1.1,yaw:0,pit:-.28,ad:0};
let gun,siseler={},sabit=[],yuzey=[],govde=[],zil,tup,bicak,terazi,dugme=[],alev=[],odunT={},saksi=[],oklar;
// ---- Parçacıklar ----
const PN=260;let pp,pv=[],pi=0;
function parKur(){const g=new THREE.BufferGeometry,a=(n,k)=>{const q=new THREE.BufferAttribute(new Float32Array(n*k),k);q.setUsage(THREE.DynamicDrawUsage);return q};g.setAttribute('position',a(PN,3));g.setAttribute('rk',a(PN,4));g.setAttribute('by',a(PN,1));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{t:{value:nokta()},h:{value:800}},vertexShader:'attribute vec4 rk;attribute float by;varying vec4 c;uniform float h;void main(){c=rk;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=by*h/max(.1,-p.z);}',fragmentShader:'varying vec4 c;uniform sampler2D t;void main(){float a=texture2D(t,gl_PointCoord).a;float e=step(c.a,0.);a*=abs(c.a);gl_FragColor=vec4(pow(c.rgb,vec3(.4545))*a,a*(1.-e));}'});pp=new THREE.Points(g,m);pp.frustumCulled=false;pp.renderOrder=5;pv=Array.from({length:PN},()=>({o:0}));sahne.add(pp)}
const PT={buhar:{o:1.5,b:.07,bu:.13,vy:.3,ya:.05,c:[.95,.95,.95],a:.15},duman:{o:2,b:.08,bu:.2,vy:.45,ya:.08,c:[.07,.065,.06],a:.34},ates:{o:.55,b:.11,bu:-.1,vy:.85,ya:.1,c:[1,.42,.08],a:-.85},patlama:{o:1,b:.16,bu:.5,vy:.7,ya:.9,c:[1,.5,.12],a:-.8},kabar:{o:.28,b:.009,bu:.012,vy:0,ya:0,c:[1,1,1],a:.4},su:{o:.4,b:.008,bu:0,vy:.7,ya:.5,c:[.85,.92,.95],a:.7,g:-4},tane:{o:.5,b:.006,bu:0,vy:-.2,ya:.05,c:[1,1,1],a:.95,g:-5},kopuk:{o:.9,b:.1,bu:.3,vy:.1,ya:.3,c:[.96,.97,.98],a:.6},toz:{o:.5,b:.03,bu:.1,vy:.1,ya:.2,c:[.9,.85,.75],a:.3}};
export function par(ad,x,y,z,n=1,ek){const T=PT[ad];for(let i=0;i<n;i++){const p=pv[pi=(pi+1)%PN];p.o=p.t=T.o*(.7+Math.random()*.6);p.T=T;p.c=ek?.c||T.c;p.x=x+(Math.random()-.5)*(ek?.d||.01);p.y=y;p.z=z+(Math.random()-.5)*(ek?.d||.01);p.vx=(Math.random()-.5)*T.ya*2+(ek?.vx||0);p.vz=(Math.random()-.5)*T.ya*2+(ek?.vz||0);p.vy=T.vy*(.7+Math.random()*.6)+(ek?.vy||0);p.alt=ek?.alt??-1}}
function parAdim(dt){const g=pp.geometry.attributes,a=g.position.array,c=g.rk.array,b=g.by.array;for(let i=0;i<PN;i++){const p=pv[i];if(p.o<=0){b[i]=0;continue}p.o-=dt;const k=1-p.o/p.t;if(p.T.g)p.vy+=p.T.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<p.alt)p.o=0;a[i*3]=p.x;a[i*3+1]=p.y;a[i*3+2]=p.z;c[i*4]=p.c[0];c[i*4+1]=p.c[1];c[i*4+2]=p.c[2];c[i*4+3]=p.T.a*Math.sin(Math.PI*Math.min(1,k*.9+.1))**.8;b[i]=p.T.b+p.T.bu*k}for(const q in g)g[q].needsUpdate=true;pp.material.uniforms.h.value=R.domElement.height/(2*Math.tan(kam.fov*Math.PI/360))}
// ---- Sahne ----
export function kurSahne(mod){const m=MOD[mod];O.mod=mod;if(sahne)sahne.traverse(o=>{if(o.geometry&&o.material!==MAT&&!o.isInstancedMesh)o.geometry.dispose?.()});sahne=new THREE.Scene;sahne.background=new THREE.Color('#15100b');I.sifirla(sahne);O.el=null;O.bag=null;
  const r=mutfakKur(sahne,m.tema);govde=r.govde;yuzey=r.yuzey;sahne.add(kam);
  const kis_=m.tema==='kis',sg=m.tema==='siginak';
  sahne.add(new THREE.HemisphereLight(sg?'#a8b89a':'#f2f4f6',sg?'#3a352a':'#8f8276',sg?.62:.72));
  gun=new THREE.DirectionalLight(kis_?'#dfeaff':sg?'#ffe0a8':'#fff0d6',sg?0:3.1);gun.position.set(5.6,4.3,.9);gun.target.position.set(-.4,.5,-.5);gun.castShadow=!sg;gun.shadow.mapSize.set(1024,1024);Object.assign(gun.shadow.camera,{left:-3.4,right:3.4,top:2.6,bottom:-2.6,near:1,far:11});gun.shadow.bias=-.0006;gun.shadow.normalBias=.018;gun.shadow.radius=4;sahne.add(gun,gun.target);
  // Doğu duvarı güneşi keser: yalnız pencereden gelsin
  const L=new THREE.SpotLight('#ffeed6',sg?34:20,5,1.12,.7,1.6);L.position.set(0,2.62,.25);L.target.position.set(0,0,-.3);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.0008;L.shadow.normalBias=.012;L.shadow.radius=5;L.shadow.camera.near=.3;sahne.add(L,L.target);
  const d=new THREE.PointLight('#fff0dc',2.6,2.6,1.7);d.position.set(-.38,1.8,-2.05);sahne.add(d);O.davlum=d;
  // Pencereden ışık huzmesi
  if(!sg){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,'rgba(255,232,190,.5)');g.addColorStop(1,'rgba(255,232,190,0)');x.fillStyle=g;x.fillRect(0,0,128,64);x.globalCompositeOperation='destination-in';const q=x.createLinearGradient(0,0,0,64);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.3,'#000');q.addColorStop(.7,'#000');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,128,64);const t=new THREE.CanvasTexture(c),mt=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:2,opacity:kis_?.1:.15});for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.72),mt);const a=Math.atan2(-3.8,-6);h.position.set(1.65,1.02,-1.2+i*.4+.0);h.rotation.set(0,Math.PI,Math.atan2(1.15,1.75)*1);h.renderOrder=4;sahne.add(h)}}
  parKur();
  // Şişeler
  siseler={};const diz=(L,y,x,z0,ar)=>L.forEach((k,i)=>{const g=siseYap(k),z=z0+i*ar;g.position.set(x,y,z);g.rotation.y=0;g.traverse(o=>{if(o.isMesh)o.receiveShadow=true});sahne.add(g);siseler[k]={c:'sise',k,g,x,y,z,r:g.userData.r,h:g.userData.h,Q:g.userData.Q,ad:g.userData.Q.ad}});
  diz(['tuz','karabiber','pulbiber','kekik','feslegen','dereotu','nane','tarcin'],TY,-3.03,-1.2,.145);diz(['zeytinyagi','limonsuyu','sebzesuyu','krema','sut','surup','soya','domatessosu','burgersosu','cikolatasos'],1.314,-3.09,-1.17,.272);diz(['tereyagi','un','seker','kakao','kabartma','parmesan','makarna','pirinc','mercimek'],1.634,-3.09,-1.12,.29);
  // Tahtalar, terazi, yığınlar, zil, tüp, bıçak
  D.tahta=[-.79,-.33].map((x,i)=>{const g=tahtaYap();g.position.set(x,TY,.02);sahne.add(g);yuzey.push({x0:x-.19,x1:x+.19,z0:-.11,z1:.15,y:TY+.024,t:'tahta'+i});return{c:'tahta',i,x,z:.02,kir:0,et:0,g}});
  bicak=bicakYap();bicak.position.set(-.56,TY+.004,.27);bicak.rotation.set(-Math.PI/2,0,0);sahne.add(bicak);
  terazi=teraziYap();terazi.position.set(.07,TY,.06);sahne.add(terazi);yuzey.push({x0:-.01,x1:.15,z0:-.03,z1:.12,y:TY+.037,t:'terazi'});
  sabit=[];const sb=(c,x,y,z,hx,hy,hz,o)=>{const q={c,x,y,z,hx,hy,hz,...o};sabit.push(q);return q};
  const yg=(t,x,z,n,dy)=>{for(let i=0;i<n;i++){const k=I.yeniKap(t,x,TY+i*dy,z,'yigin');D.kap.pop();if(i<n-1&&t!=='bardak')k.sv.visible=false}sb('yigin',x,TY+n*dy/2+.02,z,KAP[t].R,n*dy/2+.03,KAP[t].R,{t,ad:KAPAD[t]})};
  yg('tabak',.9,.16,7,.011);yg('kase',.62,-.24,5,.02);{const q=[[.84,-.25],[.94,-.25],[.89,-.16]];for(const[x,z]of q){I.yeniKap('bardak',x,TY,z,'yigin');D.kap.pop()}sb('yigin',.89,TY+.09,-.22,.1,.09,.085,{t:'bardak',ad:'Bardak'})}
  zil=zilYap();zil.position.set(YER.zil.x,TY,YER.zil.z);sahne.add(zil);sb('zil',YER.zil.x,TY+.04,YER.zil.z,.07,.06,.07,{ad:'Servis zili'});
  tup=tupYap();tup.position.set(-2.1,0,2.44);tup.rotation.y=Math.PI;sahne.add(tup);O.tup={c:'tup',g:tup,ad:'Yangın tüpü',x:-2.1,y:.22,z:2.44,hx:.1,hy:.24,hz:.1};
  sb('dolap',-2.76,1.0,-2.2,.42,1.0,.36,{ad:'Buzdolabı'});sb('firin',YER.firin.x,.45,-2.2,.47,.24,.28,{ad:'Fırın'});sb('lavabo',YER.lavabo.x,TY+.08,YER.lavabo.z,.28,.24,.34,{ad:'Lavabo'});sb('cop',YER.cop.x,.34,YER.cop.z,.19,.34,.19,{ad:'Çöp'});sb('blenderT',1.15,TY+.07,-2.3,.09,.07,.09,{ad:'Blender'});sb('fritT',.57,TY-.02,-2.28,.17,.05,.24,{ad:'Fritöz'});
  YER.ocak.forEach((o,i)=>sb('goz',o.x,o.y-.02,o.z,.13,.03,.15,{i,ad:'Ocak gözü'}));
  // Düğmeler
  dugme=[];const db=(x,tur,i,ad)=>{const g=new THREE.Group,a=new THREE.Mesh(new THREE.CylinderGeometry(.026,.03,.03,20).rotateX(Math.PI/2),M.kara),b=new THREE.Mesh(kutuG(.006,.022,.004).translate(0,.012,.017),new THREE.MeshBasicMaterial({color:'#f2eee2'})),c=new THREE.Mesh(new THREE.CircleGeometry(.006,10),new THREE.MeshBasicMaterial({color:'#222'}));c.position.set(0,.045,-.012);const t=new THREE.Group;t.add(a,b);g.add(t,c);g.position.set(x,.82,-1.913);sahne.add(g);dugme.push({c:'dugme',tur,i,ad,g:t,led:c,x,y:.82,z:-1.91,hx:.04,hy:.05,hz:.03})};
  [2,0,1,3].forEach((n,q)=>db(-.95+[-.4,-.24,.24,.4][q],'ocak',n,['Sol arka göz','Sol ön göz','Sağ ön göz','Sağ arka göz'][q]));
  db(-.95,'firin',0,'Fırın');db(-.02,'izgara',0,'Izgara');db(.57,'frit',0,'Fritöz');
  // Alevler
  {const g=new THREE.ConeGeometry(.0085,.032,6).translate(0,.016,0),m=new THREE.MeshBasicMaterial({color:new THREE.Color(.25,.55,1.9),transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false});alev=YER.ocak.map(o=>{const q=new THREE.InstancedMesh(g,m,18),X=new THREE.Matrix4;for(let i=0;i<18;i++){const a=i/18*6.283;X.makeRotationY(-a).setPosition(Math.cos(a)*.06,0,Math.sin(a)*.06);q.setMatrixAt(i,X)}q.position.set(o.x,TY+.02,o.z);q.visible=false;sahne.add(q);return q});const ko=new THREE.Mesh(new THREE.PlaneGeometry(.6,.48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#000'}));ko.position.set(-.02,TY+.017,-2.28);sahne.add(ko);O.kor=ko;const ya=new THREE.Mesh(new THREE.PlaneGeometry(.31,.44).rotateX(-Math.PI/2),M.yag);ya.position.set(.57,TY-.03,-2.28);sahne.add(ya);O.yag=ya}
  // Kaplar
  const o=YER.ocak,kp=(t,y,x,yy,z,ry)=>I.yeniKap(t,x,yy,z,y,ry);kp('tava','ocak0',o[0].x,o[0].y,o[0].z,-.35);kp('tava','ocak1',o[1].x,o[1].y,o[1].z,.35);kp('tencere','ocak2',o[2].x,o[2].y,o[2].z);kp('sepet','frit',YER.frit.x,YER.frit.y,YER.frit.z);kp('blender','blender',YER.blender.x,YER.blender.y,YER.blender.z);kp('tepsi','tez',1.56,TY,-2.26);kp('kalip','tez',1.9,TY,-2.3);kp('karis','tez',2.2,TY,-2.26);
  if(O.mod==='kariyer'||m.tip!=='vardiya'){if(K.paz.tencere3||O.mod!=='kariyer')kp('tencere','ocak3',o[3].x,o[3].y,o[3].z);if(K.paz.tava3)kp('tava','tez',-2.1,TY,-2.2,.5);if(K.paz.tepsi2)kp('tepsi','tez',2.86,TY,-1.5)}else{kp('tencere','ocak3',o[3].x,o[3].y,o[3].z);kp('tepsi','tez',2.86,TY,-1.5);}if(O.mod!=='kariyer')kp('kalip','tez',2.86,TY,-1.16);
  // Odun, saksı, kar, ışık dizisi
  odunT={};if(m.odun){const g=new THREE.Group,mt=m.odun==='firin'?M.ahsap:M.kara;for(let i=0;i<9;i++){const q=new THREE.Mesh(m.odun==='firin'?new THREE.CylinderGeometry(.035,.04,.34,9).rotateZ(Math.PI/2):new THREE.DodecahedronGeometry(.06),mt);q.position.set((i%3-1)*.085*(m.odun==='firin'?0:1),.05+Math.floor(i/3)*.07,(i%3-1)*.08+(m.odun==='firin'?0:(i%2)*.05));q.castShadow=true;g.add(q)}const X=m.odun==='firin'?-1.9:.1;g.position.set(m.odun==='firin'?-1.92:1.0,0,-1.74);sahne.add(g);sb('odun',g.position.x,.14,-1.74,.2,.16,.14,{ad:m.odun==='firin'?'Odun':'Kömür'});D.yakit[m.odun]=0}
  saksi=[];if(sg){for(let i=0;i<3;i++){const g=new THREE.Group,p=new THREE.Mesh(new THREE.CylinderGeometry(.075,.055,.11,18).translate(0,.055,0),new THREE.MeshStandardMaterial({color:'#8a4a2c',roughness:.9})),t=new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.01,18).translate(0,.105,0),new THREE.MeshStandardMaterial({color:'#2a1c12',roughness:1})),b=new THREE.Group;for(let j=0;j<7;j++){const y=new THREE.Mesh(new THREE.SphereGeometry(.03,7,5).scale(1,.35,.55).translate(.03,0,0),new THREE.MeshStandardMaterial({color:'#4f8a3a',roughness:.7,side:2}));y.position.y=.02+j*.018;y.rotation.set(0,j*2.4,.5);b.add(y)}b.position.y=.11;g.add(p,t,b);g.position.set(2.85,TY,.05+i*.33);sahne.add(g);const q=sb('saksi',2.85,TY+.12,.05+i*.33,.08,.13,.08,{ad:'Saksı',bit:b,z_:0,t:['domates','biber','patates'][i],s0:26+i*18});saksi.push(q)}const uv=new THREE.PointLight('#c46aff',2.4,1.6);uv.position.set(2.85,1.7,.4);sahne.add(uv);const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.03,.9),new THREE.MeshBasicMaterial({color:'#d9a6ff'}));l.position.set(2.85,1.78,.4);sahne.add(l)}
  O.kar=null;if(kis_){const n=420,g=new THREE.BufferGeometry,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=3.35+Math.random()*.6;a[i*3+1]=1+Math.random()*1.6;a[i*3+2]=-1.9+Math.random()*2.4}g.setAttribute('position',new THREE.BufferAttribute(a,3));O.kar=new THREE.Points(g,new THREE.PointsMaterial({color:'#fff',size:.02,map:nokta(),transparent:true,depthWrite:false}));O.kar.frustumCulled=false;sahne.add(O.kar);const c=['#ff6a4a','#ffd24a','#6ad07a','#6ab0ff'],b=new THREE.SphereGeometry(.018,8,6);for(let i=0;i<30;i++){const u=i/29,q=new THREE.Mesh(b,new THREE.MeshBasicMaterial({color:new THREE.Color(c[i%4]).multiplyScalar(1.5)}));q.position.set(-3+u*6,2.45-Math.abs(Math.sin(u*Math.PI*4))*.14,-2.55);sahne.add(q)}}
  // Yardım oku
  oklar=new THREE.Group;{const m=new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.2,.2),depthTest:false,transparent:true}),a=new THREE.Mesh(new THREE.ConeGeometry(.035,.07,4),m);a.rotation.x=Math.PI;const b=new THREE.Mesh(new THREE.BoxGeometry(.022,.06,.022),m);b.position.y=.06;a.renderOrder=b.renderOrder=9;oklar.add(a,b)}oklar.visible=false;sahne.add(oklar);
  kesIz=new THREE.Mesh(new THREE.PlaneGeometry(1,.0022).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#fff',depthTest:false,transparent:true,opacity:.9}));kesIz.visible=false;kesIz.renderOrder=8;sahne.add(kesIz);
  akis=new THREE.Mesh(new THREE.CylinderGeometry(1,.7,1,8,1,true).translate(0,-.5,0),new THREE.MeshStandardMaterial({roughness:.1,transparent:true,opacity:.9}));akis.visible=false;sahne.add(akis);elG=new THREE.Group;kam.add(elG);
  D.ses=S.cal;D.par=(a,x,y,z,n)=>par(a,x,y,z,n);D.soyle=soyle;D.hizOcak=1+(O.mod==='kariyer'?yet('ocak'):0);D.soguma=1+(O.mod==='kariyer'?yet('sicak'):0);D.zaman=0;
  D.sondu=()=>{soyle('Yangın kendi söndü ama mutfak zarar gördü',1);I.leke({x:-.95,z:-1.99})};
  Object.assign(oy,{x:-.2,z:1.15,yaw:0,pit:-.3});boy();
  Y.kur(sahne);vitrin=null;if(m.tip==='vitrin'){vitrin=vitrinYap();sahne.add(vitrin.g);govde.push({x0:1.5,x1:2.5,z0:2.12,z1:2.6,h:1.42})}
  // Yansıma: mutfağın kendi görüntüsünden
  sahne.environment=null;R.shadowMap.needsUpdate=true;kam.removeFromParent();const pm=new THREE.PMREMGenerator(R);O.cevre?.dispose();O.cevre=pm.fromScene(sahne,.02,.1,20,{position:new THREE.Vector3(.1,1.55,.2)});sahne.environment=O.cevre.texture;sahne.environmentIntensity=sg?.55:.8;pm.dispose();sahne.add(kam)}
let kesIz,akis,elG,vitrin=null;
// ---- Bakılan şeyi bul ----
const isn=(o,d,c,hx,hy,hz)=>{let a=-1e9,b=1e9;for(const[p,q,m,h]of[[o.x,d.x,c.x,hx],[o.y,d.y,c.y,hy],[o.z,d.z,c.z,hz]]){if(Math.abs(q)<1e-7){if(Math.abs(p-m)>h)return-1;continue}let t0=(m-h-p)/q,t1=(m+h-p)/q;if(t0>t1)[t0,t1]=[t1,t0];a=Math.max(a,t0);b=Math.min(b,t1)}return b<Math.max(a,0)?-1:Math.max(a,0)};
const Y_=new THREE.Vector3,Z_=new THREE.Vector3;
export function bul(o,d,menzil=2.25){let en=null,et=menzil;const de=(t,h)=>{if(t>=0&&t<et){et=t;en=h}};
  for(const f of D.serb){Z_.set(f.x,f.y+f.hy,f.z);const e=.008;de(isn(o,d,Z_,Math.max(.016,f.r)+e,f.hy+e,Math.max(.016,f.r)+e)-.004,{c:'parca',f})}
  for(const k of D.kap){if(k.yer==='el')continue;const h=(k.K.h+.03)/2;Y_.set(k.g.position.x,k.g.position.y+h,k.g.position.z);if(k.yer.startsWith('firin')){continue}const e=k.t==='bardak'?.02:0;de(isn(o,d,Y_,k.K.R*.94+e,h+.006,k.K.R*.94+e),{c:'kap',k});if(k.t==='tava'||k.t==='sepet'){Z_.set(Math.sin(k.ry)*.22,.06,Math.cos(k.ry)*.22).add(k.g.position);de(isn(o,d,Z_,.05,.035,.05),{c:'kap',k})}}
  for(const a in siseler){const s=siseler[a];if(s.el)continue;Y_.set(s.x,s.y+s.h/2,s.z);de(isn(o,d,Y_,Math.max(.04,s.r+.012),s.h/2+.012,Math.max(.05,s.r+.014)),s)}
  for(const q of[...sabit,...dugme])de(isn(o,d,q,q.hx,q.hy,q.hz)+(q.c==='goz'||q.c==='fritT'?.012:0),q);if(O.el?.c!=='tup')de(isn(o,d,O.tup,O.tup.hx,O.tup.hy,O.tup.hz),O.tup);
  for(const q of D.leke){Z_.set(q.x,TY+.01,q.z);de(isn(o,d,Z_,.06,.02,.06),q)}
  for(const q of D.dus)de(isn(o,d,q,q.hx,q.hy,q.hz)-.01,q);for(const q of D.kirik)de(isn(o,d,q,q.hx,q.hy,q.hz),q);{const q=Y.gazOf();if(q&&!q.yok&&O.el?.c!=='gaz')de(isn(o,d,q,q.hx,q.hy+.02,q.hz),q)}if(vitrin)de(isn(o,d,vitrin,vitrin.hx,vitrin.hy,vitrin.hz),vitrin);
  for(const g of govde){Y_.set((g.x0+g.x1)/2,g.h/2-.004,(g.z0+g.z1)/2);de(isn(o,d,Y_,(g.x1-g.x0)/2,g.h/2-.004,(g.z1-g.z0)/2)+.03,{c:'govde'})}
  for(const q of yuzey){if(d.y>=-.01)continue;const t=(q.y-o.y)/d.y,x=o.x+d.x*t,z=o.z+d.z*t;if(x<q.x0||x>q.x1||z<q.z0||z>q.z1)continue;de(t-.001,q.t.startsWith('tahta')?{...D.tahta[+q.t[5]],c:'tahta',px:x,pz:z,q}:{c:'yuz',q,px:x,pz:z})}
  if(en&&en.c==='govde')return null;if(en){en=en.c==='sise'||en.hx?en:{...en};en.uz=et}return en}
// ---- Yer bulma ----
const engel=(q,R,yok)=>{const L=[];for(const k of D.kap)if(k!==yok&&k.yer!=='el'&&Math.abs(k.g.position.y-TY)<.2)L.push([k.g.position.x,k.g.position.z,k.K.R]);for(const f of D.serb)L.push([f.x,f.z,f.r]);if(q.t==='tezgah'){for(const t of D.tahta)for(const i of[-.13,0,.13])L.push([t.x+i,t.z,.155]);L.push([.07,.06,.13],[1.15,-2.3,.1]);for(const a in siseler)if(siseler[a].y<1)L.push([siseler[a].x,siseler[a].z,.03]);for(const s of sabit)if(s.c==='yigin'||s.c==='saksi')L.push([s.x,s.z,s.hx]);const gz=Y.gazOf();if(gz&&!gz.yok&&gz.goz<0&&O.el?.c!=='gaz')L.push([gz.x,gz.z,.07])}if(q.t==='gecit')L.push([YER.zil.x,YER.zil.z,.06]);return L};
export function bosYer(q,x,z,R,yok,sik=1){const L=engel(q,R,yok);for(let i=0;i<150;i++){const r=.016*Math.sqrt(i)*2,a=i*2.4,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;const p=Math.min(R,(q.x1-q.x0)/2),p2=Math.min(R,(q.z1-q.z0)/2);if(X<q.x0+p*.8||X>q.x1-p*.8||Z<q.z0+p2*.8||Z>q.z1-p2*.8)continue;if(L.every(([a,b,c])=>Math.hypot(a-X,b-Z)>(c+R)*sik))return[X,Z]}return null}
// ---- Eldeki ----
export const soyle=(m,k)=>A.bildir(m,k);
export function elKoy(e){O.el=e;elG.clear();if(!e){A.elYaz();return}const g=e.c==='kap'?e.k.g:e.c==='sise'?e.s.g:e.c==='tup'?tup:e.c==='gaz'?e.g:null;if(g){g.removeFromParent();elG.add(g);g.position.set(0,0,0);g.rotation.set(0,0,0)}
  const dik=innerWidth<innerHeight;if(e.c==='kap'){const k=e.k.K,b=k.R>.15;elG.position.set(dik?.05:.2,-.27-k.h*.5,dik?-.56:-.5);if(b)elG.position.z-=.08;elG.rotation.set(.12,-.25,0);if(e.k.t==='tava'||e.k.t==='sepet')e.k.g.rotation.y=.5}
  else if(e.c==='sise'){elG.position.set(dik?.1:.2,-.2-e.s.h*.4,dik?-.44:-.42);elG.rotation.set(0,0,0);g.rotation.y=-Math.PI/2}
  else if(e.c==='gaz'){elG.position.set(dik?.09:.2,-.31,-.46);elG.rotation.set(.1,0,0)}
  else if(e.c==='tup'){elG.position.set(.16,-.5,-.45);elG.rotation.set(.1,Math.PI-.2,0)}
  else{elG.position.set(dik?.08:.18,dik?-.19:-.15,-.42);elG.rotation.set(.35,0,0);elDiz()}A.elYaz()}
function elDiz(){const e=O.el;if(e?.c!=='yem')return;let y=-.02;e.L.forEach((f,i)=>{elG.add(f.mesh);const n=Math.min(e.L.length-1,6),r=i&&f.r<.04?f.r*1.15:0,a=i*2.4;const ka=Math.floor(i/7);f.mesh.rotation.order='YXZ';f.mesh.rotation.set(f.ters?Math.PI:0,f.ry||0,0);f.mesh.position.set(Math.cos(a)*r*(i%7?1:0),y+ka*f.hy*1.6+(f.r>=.04?i*f.hy*1.9:0),Math.sin(a)*r*(i%7?1:0));f.mesh.visible=i<28})}
export const elG_=()=>O.el?.c==='yem'?O.el.L.reduce((a,f)=>a+f.g,0):0;
export function siseAl(s){if(O.el)birak();if(O.el)return;s.el=1;elKoy({c:'sise',s});S.cal('al')}
function siseBirak(){const s=O.el.s;s.el=0;elKoy(null);s.g.removeFromParent();sahne.add(s.g);s.g.position.set(s.x,s.y,s.z);s.g.rotation.set(0,0,0);S.cal('koy',s)}
export function tupAl(){elKoy({c:'tup'});S.cal('metal')}
function tupBirak(){elKoy(null);tup.removeFromParent();sahne.add(tup);tup.position.set(-2.1,0,2.44);tup.rotation.set(0,Math.PI,0);S.cal('metal')}
export function kapAl(k){if(k.yan>0){soyle('Yanıyor! Yangın tüpünü al',1);return}k.eskiYer=k.yer;k.yer='el';elKoy({c:'kap',k});O.odak=k;S.cal(k.t==='tabak'||k.t==='kase'?'tabak':k.t==='bardak'?'cam':'metal')}
function kapKoy(k,yer,x,y,z,ry=0){elKoy(null);k.g.removeFromParent();sahne.add(k.g);k.yer=yer;k.ry=ry;k.g.position.set(x,y,z);k.g.rotation.set(0,ry,0);k.sicakTut=yer==='gecit'&&O.mod==='kariyer'&&K.paz.isik;k.oyn=.3;S.cal(k.t==='tabak'||k.t==='kase'?'tabak':k.t==='bardak'?'cam':'metal',{x,z})}
// Eldekini en uygun yere bırak
export function birak(){const e=O.el;if(!e)return true;if(e.c==='sise'){siseBirak();return true}if(e.c==='tup'){tupBirak();return true}if(e.c==='gaz'){Y.gazBirak();return true}if(e.c==='yem'){let n=0;while(O.el?.c==='yem'&&n++<80){const f=elSon();let ok=0;for(const q of yuzey.filter(q=>q.t==='tezgah').sort((a,b)=>uz(a)-uz(b))){const p=bosYer(q,kis(oy.x,q.x0,q.x1),kis(oy.z,q.z0,q.z1),f.r,null,.7);if(p){elCikar(f);I.serbKoy(f,p[0],q.y,p[1],q.t);ok=1;break}}if(!ok){soyle('Boş yer yok',1);return false}}S.cal('dus');return true}if(e.c==='kap'){const k=e.k;let n=-1;if(k.t==='sepet'){kapKoy(k,'frit',YER.frit.x,YER.frit.y,YER.frit.z);return true}if(k.t==='blender'){kapKoy(k,'blender',YER.blender.x,YER.blender.y,YER.blender.z);return true}if(k.K.isi)n=[0,1,2,3].find(i=>!D.kap.some(q=>q.yer==='ocak'+i)&&!Y.gazDolu(i))??-1;if(n>=0){const o=YER.ocak[n];kapKoy(k,'ocak'+n,o.x,o.y,o.z,n%2?.35:-.35);return true}for(const q of yuzey.filter(q=>q.t==='tezgah').sort((a,b)=>uz(a)-uz(b))){const p=bosYer(q,kis(oy.x,q.x0,q.x1),kis(oy.z,q.z0,q.z1),k.K.R,k);if(p){kapKoy(k,'tez',p[0],q.y,p[1]);return true}}soyle('Boş yer yok',1);return false}
  return false}
const uz=q=>Math.hypot(kis(oy.x,q.x0,q.x1)-oy.x,kis(oy.z,q.z0,q.z1)-oy.z);
export function elEkle(f){const e=O.el;f.yer='el';f.mesh.removeFromParent();f.mesh.scale.setScalar(1);if(e?.c==='yem'){const es=f.yig&&e.L.find(q=>q.t===f.t);if(es){es.g+=f.g;boyYig(es);at(f)}else e.L.push(f);elG.clear();elDiz();A.elYaz()}else elKoy({c:'yem',L:[f]})}
export function elCikar(f){const e=O.el,i=e.L.indexOf(f);e.L.splice(i,1);f.mesh.removeFromParent();f.mesh.visible=true;if(!e.L.length)elKoy(null);else{elG.clear();elDiz();A.elYaz()}return f}
export const elSon=()=>O.el.L.at(-1);
export const elOlur=t=>!O.el||O.el.c==='yem'&&O.el.L[0].t===t&&elG_()<700;
// Dolaptan malzeme
export function dolapAl(t){if(!elOlur(t)){if(O.el?.c==='yem'&&O.el.L.every(f=>f.yeni))while(O.el)dolapGeri();else if(O.el?.c==='yem'){soyle('Önce elindekini bırak',1);return false}else if(!birak())return false}const q=O.bag?.stok;if(q){if(!(q[t]>0)){soyle('Erzak bitti',1);return false}q[t]--}const f=parca(t,YEM[t].g);f.yeni=1;elEkle(f);O.bag?.harca?.(YEM[t].f);S.cal('al');return true}
export function dolapGeri(){const f=elCikar(elSon());if(O.bag?.stok)O.bag.stok[f.t]=(O.bag.stok[f.t]||0)+1;if(f.yeni)O.bag?.harca?.(-YEM[f.t].f);at(f)}
// Kaptan ya da tahtadan parça al. n gram sınırı yok; basılı tutunca sürer
const tekrar=(s,f)=>{let t=0;return dt=>{t-=dt;if(t<=0){t=s;f()}}};
function kapParca(k){const ip=O.kl?.bit?.t,t=O.el?.c==='yem'?O.el.L[0].t:k.m.some(f=>f.t===ip)?ip:k.m.at(-1)?.t,f=k.m.filter(q=>q.t===t).at(-1);if(!f||!elOlur(f.t))return;if(f.yig&&f.g>40){f.g-=25;boyYig(f);const n=parca(f.t,25,null,{a:f.a,b:f.b,y:f.y,T:f.T});elEkle(n)}else{f.mesh.scale.setScalar(1);I.cikar(k,f);elEkle(f)}S.cal('al')}
function serbParca(f0){const t=f0.t,Y0=D.serb.includes(f0)?f0.yer:f0.sy,L=D.serb.filter(f=>f.yer===Y0&&f.t===t);if(!L.length||!elOlur(t))return;const f=L.includes(f0)?f0:L.sort((a,b)=>Math.hypot(a.x-f0.x,a.z-f0.z)-Math.hypot(b.x-f0.x,b.z-f0.z))[0];f.sy=f.yer;I.serbAl(f);elEkle(f);S.cal('al')}
function yemKoyKap(k){const f=elSon();if(!f)return;if(k.K.cap-sivi(k)-yemekG(k)<f.g*.4){soyle('Kap dolu',1);return}if(k.t==='blender'||k.t==='bardak'){if(f.r>.05){soyle('Önce doğra',1);return}}elCikar(f);I.koyKap(k,f);O.odak=k}
function yemKoyYuz(q,x,z){const f=elSon();if(!f)return;if(f.t==='nori'||q.t.startsWith('tahta')&&f.yig)f.mesh.scale.setScalar(1);const maki=q.t.startsWith('tahta')&&D.serb.some(s=>s.yer===q.t&&s.t==='nori'),n=maki&&D.serb.find(s=>s.yer===q.t&&s.t==='nori');let p=n?[n.x,n.z]:bosYer(q,x,z,f.r,null,f.g<30?.7:.82);if(!p){soyle('Burada yer yok',1);return}elCikar(f);if(f.yig&&n){const es=D.serb.find(s=>s.yer===q.t&&s.t===f.t);if(es){es.g+=f.g;boyYig(es);at(f);S.cal('dus');return}}I.serbKoy(f,p[0],q.y+(n?.003+(f.yig?0:.022):0),p[1],q.t);if(q.t.startsWith('tahta'))I.tahtaDeg(+q.t[5],f);if(q.t==='izgara'&&D.T.izgara>95)S.cal('cos',f);else S.cal('dus',f)}
// ---- Dökme ----
let dokT=null;
function dokBasla(s,dt,hz){if(dokT?.s!==s)dokT={s,t:0,m:0};dokT.t+=dt;dokT.son=.18;const q=hz*Math.min(1,.25+dokT.t*1.1)*dt;dokT.m+=q;return q}
function siseDok(H,dt){const s=O.el.s,Q=s.Q,hz=Q.hz||({makarna:60,pirinc:42,mercimek:36}[s.k]),q=dokBasla(s,dt,hz);if(H.c==='kap'){I.dok(H.k,s.k,q);O.odak=H.k}else{const f0=H.f,L=D.serb.filter(f=>f.yer===f0.yer&&Math.hypot(f.x-f0.x,f.z-f0.z)<.1&&!f.yig),g=L.reduce((a,f)=>a+f.g,0);for(const f of L)I.katla(f,s.k,q*f.g/g);O.odak=f0}dokT.H=H}
function dokGor(dt){if(!dokT){akis.visible=false;elG.userData.eg=(elG.userData.eg||0)*Math.max(0,1-dt*12);return}dokT.son-=dt;if(dokT.son<=0){if(O.el?.c==='sise'&&dokT.H?.c==='kap')I.renkle(dokT.H.k);dokT=null;akis.visible=false;S.dongu('su',0);return}
  const e=O.el,H=dokT.H;elG.userData.eg=Math.min(1,(elG.userData.eg||0)+dt*7);if(!H||!e)return;const p=H.c==='kap'?H.k.g.position:H.c==='lavabo'?YER.lavabo:{x:H.f.x,y:H.f.y,z:H.f.z},x=p.x,z=p.z,y0=p.y+(H.k?H.k.K.y0+(H.k.sh||0):.01);const Q=e.c==='sise'?e.s.Q:null;
  if(Q&&(Q.tur==='sis'||Q.tur==='toz'||Q.tur==='yig')){if(Math.random()<dt*70){C1.set(Q.r);par('tane',x,y0+.22,z,2,{c:[C1.r,C1.g,C1.b],d:.05,alt:y0})}if(Math.random()<dt*9)S.cal(Q.tur==='sis'?'tuz':'dus');akis.visible=false}
  else if(dokT.akan!==0){const r=dokT.r||.004;akis.visible=true;akis.position.set(x,y0+.24,z);akis.scale.set(r,.24,r);akis.material.color.set(dokT.renk||Q?.r||'#cfe0e4');akis.material.opacity=Q?.yag?.7:.9;S.dongu('su',.16,1)}}
const C1=new THREE.Color;
// ---- Eylemler ----
const ISI=['Kapalı','Kısık','Orta','Yüksek'];
export function isiDeg(tur,i,sv){const n=sv??((tur==='ocak'?D.isi.ocak[i]:D.isi[tur])+1)%4;if(MOD[O.mod].odun===tur&&n>0&&!(D.yakit[tur]>0)){soyle(tur==='firin'?'Önce odun at':'Önce kömür at',1);S.cal('kotu');return}const e=tur==='ocak'?D.isi.ocak[i]:D.isi[tur];if(tur==='ocak')D.isi.ocak[i]=n;else D.isi[tur]=n;S.cal(e===0&&n>0&&tur!=='frit'?'cakmak':'dugme',{x:-.5,z:-2.2});A.dugmeYenile()}
const isiOf=H=>H.c==='kap'&&H.k.yer.startsWith('ocak')?['ocak',+H.k.yer[4]]:H.c==='kap'&&H.k.yer==='frit'||H.c==='fritT'?['frit',0]:H.c==='firin'?['firin',0]:H.c==='goz'?['ocak',H.i]:H.c==='parca'&&H.f.yer==='izgara'||H.c==='yuz'&&H.q.t==='izgara'?['izgara',0]:null;
export const isiSev=q=>q[0]==='ocak'?D.isi.ocak[q[1]]:D.isi[q[0]];
const firinde=()=>D.kap.filter(k=>k.yer.startsWith('firin'));
const servisKap=k=>['tabak','kase','bardak'].includes(k.t);
export function eylemler(H){const L=[],e=O.el,ek=(id,i,ad,t,h,o)=>L.push({id,i,ad,t,h,...o});const isi=()=>{const q=H&&isiOf(H);if(q)ek('isi','isi',ISI[isiSev(q)],()=>isiDeg(...q),null,{l:isiSev(q)})};
  if(e?.c==='tup'){ek('sik','tup','Sık',null,sik);ek('birak','birak','Yerine koy',birak);return L}
  if(e?.c==='gaz'){const oc=H?.c==='goz'||H?.c==='dugme'&&H.tur==='ocak';if(oc&&!D.kap.some(q=>q.yer==='ocak'+H.i))ek('koy','koy','Ocağa koy (!)',()=>{const o=YER.ocak[H.i];Y.gazBirak(o.x,o.y,o.z,H.i)});else if(H?.c==='yuz'&&H.q.t==='izgara')ek('koy','koy','Izgaraya koy (!)',()=>Y.gazBirak(H.px,H.q.y,H.pz,9));else if(H?.c==='yuz'&&H.q.t!=='terazi')ek('koy','koy','Koy',()=>{const p=bosYer(H.q,H.px,H.pz,.07);p?Y.gazBirak(p[0],H.q.y,p[1]):soyle('Burada yer yok',1)});ek('birak','birak','Yerine koy',birak);return L}
  if(e?.c==='sise'){if(H?.c==='kap'||H?.c==='parca'&&KAT[e.s.k])ek('dok',e.s.Q.tur==='sis'?'serp':'dok',e.s.Q.tur==='sis'?'Serp':'Dök',null,dt=>siseDok(H,dt));ek('birak','birak','Rafa koy',birak);if(H?.c==='kap')isi();return L}
  if(e?.c==='yem'){const t=elSon().t;
    if(H?.c==='kap')ek('koy','koy','Koy',()=>yemKoyKap(H.k),tekrar(.1,()=>O.el?.c==='yem'&&yemKoyKap(H.k)));
    else if(H?.c==='tahta'||H?.c==='yuz')ek('koy','koy','Koy',()=>yemKoyYuz(H.q,H.px,H.pz),tekrar(.1,()=>O.el?.c==='yem'&&yemKoyYuz(H.q,H.px,H.pz)));
    else if(H?.c==='parca'){const q=yuzey.find(y=>y.t===H.f.yer);ek('koy','koy','Koy',()=>yemKoyYuz(q,H.f.x,H.f.z),tekrar(.1,()=>O.el?.c==='yem'&&yemKoyYuz(q,H.f.x,H.f.z)));if(elOlur(H.f.t))ek('al','el','Al',()=>serbParca(H.f),tekrar(.07,()=>serbParca(H.f)))}
    else if(H?.c==='dolap'&&elSon().yeni)ek('geri','dolap','Geri koy',dolapGeri,tekrar(.12,()=>O.el&&dolapGeri()));
    else if(H?.c==='cop')ek('at','cop','At',()=>{at(elCikar(elSon()));S.cal('dus')},tekrar(.05,()=>O.el&&(at(elCikar(elSon())),S.cal('dus'))));
    else if(H?.c==='yerde'&&H.f.t===t)ek('al','el','Yerden al',()=>Y.yerdenAl(H),tekrar(.07,()=>Y.yerdenAl(H)));
    if(!H||H.c==='kirik'||H.c==='yerde'){if(!L.length)ek('birak','birak','Tezgâha koy',birak);ek('firlat','firlat','Fırlat',()=>Y.firlat())}
    if(H?.c==='kap'&&H.k.m.some(f=>f.t===t))ek('parca','el','Parça al',()=>kapParca(H.k),tekrar(.07,()=>kapParca(H.k)));isi();return L}
  if(e?.c==='kap'){const k=e.k;
    if(H?.c==='kap'&&dolu(k))ek('dok','dok','Aktar',null,dt=>{dokT={s:k,t:1,m:0,son:.15,H,renk:'#'+k.sv.material.color.getHexString(),akan:sivi(k)>1?1:0,r:.006};if(I.aktar(k,H.k,dt))k.bitti=1;O.odak=H.k;A.elYaz()});
    else if(H?.c==='tahta'||H?.c==='yuz'&&H.q.t!=='izgara'||H?.c==='parca'&&H.f.yer==='tezgah'){if(H.c==='tahta'&&k.m.length)ek('dok','dok','Tahtaya aktar',null,tekrar(.1,()=>tahtayaDok(k,H)));else if(H.c!=='tahta')ek('koy','koy','Koy',()=>{const q=H.q||yuzey.find(y=>y.t==='tezgah'&&H.f.x>=y.x0&&H.f.x<=y.x1&&H.f.z>=y.z0&&H.f.z<=y.z1),x=H.px??H.f.x,z=H.pz??H.f.z;if(q.t==='terazi'){if(D.kap.some(a=>a!==k&&Math.hypot(a.g.position.x-.07,a.g.position.z-.045)<.1)){soyle('Terazi dolu',1);return}kapKoy(k,'tez',.07,q.y,.045);return}const p=bosYer(q,x,z,k.K.R,k);if(!p){soyle('Burada yer yok',1);return}kapKoy(k,q.t==='gecit'?'gecit':'tez',p[0],q.y,p[1],k.t==='tava'?-.5:0)})}
    else if(H?.c==='yuz'&&k.m.length)ek('dok','dok','Izgaraya aktar',null,tekrar(.12,()=>tahtayaDok(k,H)));
    else if(H?.c==='goz'||H?.c==='dugme'&&H.tur==='ocak'){const i=H.i;if(k.K.isi&&!D.kap.some(q=>q.yer==='ocak'+i))ek('koy','koy','Ocağa koy',()=>{const o=YER.ocak[i];kapKoy(k,'ocak'+i,o.x,o.y,o.z,i%2?.35:-.35)});else if(!k.K.isi)ek('bos','koy','Bu ocağa konmaz',()=>soyle('Bu kap ocağa konmaz',1))}
    else if(H?.c==='fritT'&&k.t==='sepet'||H?.c==='blenderT'&&k.t==='blender')ek('koy','koy','Yerine koy',birak);
    else if(H?.c==='firin'){if(k.K.fir)ek('koy','koy','Fırına koy',()=>{const n=[0,1].find(i=>!D.kap.some(q=>q.yer==='firin'+i));if(n===undefined){soyle('Fırın dolu',1);return}kapKoy(k,'firin'+n,YER.firin.x+(n?.2:-.2),YER.firin.y,YER.firin.z);S.cal('dolap',YER.firin)});else ek('bos','koy','Fırına tepsi ya da kalıp girer',()=>soyle('Fırına tepsi ya da kek kalıbı girer',1))}
    else if(H?.c==='cop'&&dolu(k))ek('at','cop','Boşalt',()=>{k.m.forEach(at);k.m=[];k.kat={};k.pur={};k.hamur=null;I.renkle(k);S.cal('dus');A.elYaz()});
    else if(H?.c==='lavabo'){const s=sivi(k);if(s>6||k.kat.su)ek('suz','suz',k.m.length?'Suyunu süz':'Boşalt',null,dt=>suz(k,dt));if(!k.m.length&&k.kir>.05&&s<6)ek('yika','yika','Yıka',null,dt=>{k.kir=Math.max(0,k.kir-dt*.9);dokT={s:'y',t:1,son:.15,H:{c:'lavabo'},renk:'#cfe0e4',r:.009};if(Math.random()<dt*14)par('kabar',YER.lavabo.x,TY+.08,YER.lavabo.z,2,{d:.16});if(!k.kir){k.bozuk=0;k.kat={};soyle('Tertemiz')}});if(!k.hamur&&k.t!=='tepsi'&&k.t!=='sepet'&&k.t!=='tabak')ek('su','su','Su doldur',null,dt=>{const q=dokBasla('su',dt,120);dokT.H={c:'lavabo'};dokT.renk='#cfe0e4';dokT.r=.009;I.dok(k,'su',q);O.odak=k;A.elYaz()})}
    if(k.t==='karis'&&!k.hamur&&k.kat.un>10&&sivi(k)>60)ek('cirp','cirp','Çırp',null,dt=>cirp(k,dt));
    if(H?.c==='vitrin'&&servisKap(k)&&dolu(k))ek('servis','zil','Vitrine koy',()=>{elKoy(null);servis(k);if(k.yer==='el'&&D.kap.includes(k))elKoy({c:'kap',k})});
    if(!L.length||H?.c==='kap')ek('birak','birak','Bırak',birak);if(!H||H.c==='kirik'||H.c==='yerde')ek('firlat','firlat','Fırlat',()=>Y.firlat());isi();return L}
  // El boş
  if(!H)return L;
  if(H.c==='kap'){const k=H.k,oc=k.yer.startsWith('ocak');ek('al','el',k.K.ad,()=>kapAl(k));if(k.yer==='gecit'&&servisKap(k)&&dolu(k))ek('servis','zil','Servis et',()=>servis(k));if(oc&&k.m.some(f=>!f.yig))ek('cevir','cevir','Çevir',()=>I.cevir(k));if(k.t==='karis'&&!k.hamur&&k.kat.un>10&&sivi(k)>60)ek('cirp','cirp','Çırp',null,dt=>cirp(k,dt));if(k.t==='blender'&&k.yer==='blender'&&k.m.length)ek('calis','karis','Çalıştır',null,dt=>{D.motor=.15;const p=I.parcala(k,dt);O.odak=k;if(p===1)S.cal('oldu');k.g.position.x=YER.blender.x+Math.sin(performance.now()*.2)*.0012});isi();if(k.m.length)ek('parca','parca','Parça al',()=>kapParca(k),tekrar(.07,()=>kapParca(k)));return L}
  if(H.c==='parca'){const f=H.f;if(f.yer.startsWith('tahta')){const i=+f.yer[5];if(I.sarilir(i))ek('sar','sar','Sar',()=>I.sar(i));if(!f.yig&&f.t!=='nori')ek('kes','bicak','Kes',()=>kesAc(i))}ek('al','el',YEM[f.t].ad,()=>serbParca(f),tekrar(.07,()=>serbParca(f)));if(f.yer==='izgara')ek('cevir','cevir','Çevir',()=>{for(const q of D.serb)if(q.yer==='izgara'&&q.t===f.t&&(q===f||f.g<30))I.cevir(null,q)});isi();return L}
  if(H.c==='tahta'){const t=D.tahta[H.i];if(t.kir>.12||t.et)ek('sil','sil','Tahtayı sil',null,dt=>{t.kir=Math.max(0,t.kir-dt*1.1);if(Math.random()<dt*5)S.cal('sil');if(t.kir<=0&&t.et){t.et=0;soyle('Tahta temiz')}});if(D.serb.some(f=>f.yer==='tahta'+H.i&&!f.yig&&f.t!=='nori'))ek('kes','bicak','Kes',()=>kesAc(H.i));return L}
  if(H.c==='kirik')ek('supur',H.tip==='kirik'?'supur':'sil',H.tip==='kirik'?'Kırıkları süpür':'Döküntüyü sil',null,dt=>Y.temizle(H,dt));
  if(H.c==='yerde')ek('al','el',`Yerdeki ${H.ad.toLocaleLowerCase('tr')}`,()=>Y.yerdenAl(H),tekrar(.07,()=>Y.yerdenAl(H)));
  if(H.c==='gaz')ek('al','el',H.ad,Y.gazAl);if(H.c==='vitrin')ek('vitrin','dolap',H.ad,()=>A.vitrinBak());
  if(H.c==='leke')ek('sil','sil','Sil',null,dt=>{const l=D.leke.find(q=>q.x===H.x&&q.z===H.z);if(!l)return;l.k-=dt*1.4;l.m.material.opacity=.6*Math.max(0,l.k);if(Math.random()<dt*5)S.cal('sil');if(l.k<=0){l.m.removeFromParent();D.leke.splice(D.leke.indexOf(l),1)}});
  if(H.c==='sise')ek('al','el',H.ad,()=>siseAl(siseler[H.k]));
  if(H.c==='dolap')ek('ac','dolap','Dolabı aç',()=>{S.cal('dolap',H);A.dolap()});
  if(H.c==='yigin')ek('al','tabak',H.ad,()=>{const k=I.yeniKap(H.t,0,0,0,'el');kapAl(k)});
  if(H.c==='tup')ek('al','tup',H.ad,tupAl);if(H.c==='zil')ek('zil','zil','Zile bas',()=>{const L=D.kap.filter(k=>k.yer==='gecit'&&servisKap(k)&&dolu(k));if(!L.length){S.cal('zil');soyle('Önce tabağı geçide koy');return}servis(L[0])});
  if(H.c==='dugme')ek('isi','isi',`${H.ad}: ${ISI[isiSev([H.tur,H.i])]}`,()=>isiDeg(H.tur,H.i),null,{l:isiSev([H.tur,H.i])});
  if(H.c==='firin'){const F=firinde();if(F.length)ek('al','el',`${F[0].K.ad} al`,()=>{S.cal('dolap',H);kapAl(F.sort((a,b)=>b.en-a.en)[0])})}
  if(H.c==='odun')ek('odun','odun',H.ad+' at',()=>{const o=MOD[O.mod].odun;D.yakit[o]=Math.min(150,(D.yakit[o]||0)+50);S.cal('koy',H);S.cal('ates_');soyle(`${H.ad} eklendi`);if(!D.isi[o])isiDeg(o,0,2)});
  if(H.c==='saksi')ek('topla','el',H.z_>=1?'Topla':'Büyüyor',()=>{if(H.z_<1){soyle('Daha olmamış');return}H.z_=0;const s=O.bag.stok;s[H.t]=(s[H.t]||0)+2;soyle(`2 ${YEM[H.t].ad.toLocaleLowerCase('tr')} erzaka eklendi`);S.cal('al');const S_=['domates','biber','patates','sogan','mantar','salatalik'];H.t=S_[(S_.indexOf(H.t)+1)%6]});
  isi();return L}
function tahtayaDok(k,H){const f=k.m[0];if(!f)return;const q=H.q,p=bosYer(q,H.px,H.pz,f.r,null,.75);if(!p){soyle('Yer yok',1);return}I.cikar(k,f);f.mesh.scale.setScalar(1);I.serbKoy(f,p[0],q.y,p[1],q.t);if(q.t.startsWith('tahta'))I.tahtaDeg(+q.t[5],f);S.cal('dus');A.elYaz()}
function cirp(k,dt){O.odak=k;const p=I.cirp(k,dt);if(Math.random()<dt*7)S.cal('sil');k.sv.rotation.y+=dt*9;if(p===1){S.cal('oldu');soyle({pankek:'Pankek hamuru hazır',kek:'Kek hamuru hazır',kurabiye:'Kurabiye hamuru hazır',pizza:'Pizza hamuru hazır'}[k.hamur.tip])}}
function suz(k,dt){const s=sivi(k);dokT={s:k,t:1,son:.15,H:{c:'lavabo'},renk:'#'+k.sv.material.color.getHexString(),r:.008};if(!k.m.length){k.kat={};k.pur={};k.hamur=null;I.renkle(k);A.elYaz();return}const q=Math.max(s*dt*1.6,dt*70);for(const a in k.kat)if(!I.sis(a)){k.kat[a]-=q*k.kat[a]/s;if(k.kat[a]<4)delete k.kat[a]}I.renkle(k);A.elYaz()}
function sik(dt){const d=kam.getWorldDirection(Y_),o=kam.position;D.sik=.15;for(let i=0;i<2;i++)par('kopuk',o.x+d.x*.5,o.y-.22,o.z+d.z*.5,1,{vx:d.x*2.6,vy:d.y*2.6+.3,vz:d.z*2.6});for(const k of D.kap)if(k.yan>0){Z_.copy(k.g.position).sub(o);if(Z_.normalize().dot(d)>.86){k.yan-=dt*.9;if(k.yan<=0){k.yan=0;k.yg=0;soyle('Yangın söndü');S.cal('iyi');D.isi.ocak[+k.yer[4]]=0;A.dugmeYenile()}}}}
// ---- Servis ----
export function servis(k){S.cal('zil');const y=I.ozet(k);const b=O.bag;if(!b?.servis)return;const r=b.servis(k,y);if(!r)return;if(r==='vitrin')return;k.yer='gidiyor';k.git=0;O.gid=k}
export const hijyen=()=>{let h=1;for(const t of D.tahta)if(t.kir>.5)h-=.2;h-=D.leke.length*.12;if(D.kap.some(k=>k.bozuk))h-=.25;if(D.yangin)h-=.4;h-=Y.yerKirli();return kis(h,0,1)};
// ---- Kesme ekranı ----
let kc=null;
export function kesAc(i){if(O.el)birak();if(O.el)return;G.kilit=1;sifir();O.ekran='kes';kc={i,t:0,d:0,oto:null,ot:0,p:null,bp:kam.position.clone(),bq:kam.quaternion.clone()};A.kesUI(1)}
export function kesKapat(){O.ekran='oyun';kc=null;kesIz.visible=false;bicak.position.set(-.56,TY+.004,.27);bicak.rotation.set(-Math.PI/2,0,0);G.kilit=0;A.kesUI(0)}
export const kesDon=()=>{kc.d+=Math.PI/2};
const tahtaL=()=>D.serb.filter(f=>f.yer==='tahta'+kc.i&&!f.yig&&f.t!=='nori');
export const kesHedef={iri:32,orta:14,ince:6};
export function kesOto(m){kc.oto=kc.oto===m?null:m;kc.ot=0;if(kc.oto)for(const f of tahtaL())f.bek=0}
// Çizgi boyunca kes: a,b dünya noktaları
function kesHat(ax,az,bx,bz,yalniz){const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<.012)return 0;const nx=-dz/l,nz=dx/l;let n=0;for(const f of yalniz||tahtaL()){if(f.g<2.2||f.t==='buz'||tahtaL().length>110)continue;const u=((f.x-ax)*dx+(f.z-az)*dz)/l,v=(f.x-ax)*nx+(f.z-az)*nz;const R=Math.hypot(f.hx,f.hz);if(Math.abs(v)>R||u<-R*.6||u>l+R*.6)continue;
    f.mesh.updateMatrixWorld();const q=f.mesh.quaternion.clone().invert(),N=new THREE.Vector3(nx,0,nz).applyQuaternion(q),P=f.mesh.worldToLocal(new THREE.Vector3(ax,f.mesh.position.y,az)),r=kes(f,N.x,N.z,N.x*P.x+N.z*P.z);if(!r)continue;n++;const m=f.mesh.matrixWorld.clone(),sa=r[0].g;I.serbAl(f);at(f);r.forEach((s,i)=>{const w=new THREE.Vector3(s.ox,0,s.oz).applyMatrix4(m),k=(i?-1:1)*Math.min(.006,.0016+s.r*.07);s.ry=f.ry;s.ters=f.ters;s.yeni=0;if(f.yerde)s.yerde=1;I.serbKoy(s,kis(w.x+nx*k,D.tahta[kc.i].x-.2,D.tahta[kc.i].x+.2),f.y,kis(w.z+nz*k,-.125,.165),f.yer)})}
  if(n){S.cal('kes');D.tahta[kc.i].kir=Math.min(1,D.tahta[kc.i].kir+.012*n);O.kesN=(O.kesN||0)+1}return n}
function otoAdim(dt){kc.ot-=dt;if(kc.ot>0)return;kc.ot=.085;const h=kesHedef[kc.oto],L=tahtaL().filter(f=>f.g>h*1.38&&!f.bek&&f.g>4);if(!L.length){kc.oto=null;A.kesUI(1);S.cal('oldu');return}const f=L.sort((a,b)=>b.g-a.g)[0];
  // En uzun yatay eksene dik, ortadan
  const c=Math.cos(f.ry),s=Math.sin(f.ry),uzX=f.hx>=f.hz;let ux=uzX?c:s,uz_=uzX?-s:c;const bol=f.g/h>2.6&&f.g/h<3.4?(f.hx>f.hz?f.hx:f.hz)*.34:0,j=(Math.random()-.5)*.03*Math.max(f.hx,f.hz)+bol,cx=f.x+ux*j,cz=f.z+uz_*j,px=-uz_,pz=ux,R=Math.hypot(f.hx,f.hz)+.01;if(!kesHat(cx-px*R,cz-pz*R,cx+px*R,cz+pz*R,[f]))f.bek=1;bicakKoy(cx-px*R,cz-pz*R,cx+px*R,cz+pz*R,.25)}
function bicakKoy(ax,az,bx,bz,t){const a=Math.atan2(-(bz-az),bx-ax);bicak.rotation.set(0,a,0);bicak.position.set((ax+bx)/2-Math.cos(a)*.1,TY+.026+t*.05,(az+bz)/2+Math.sin(a)*.1);kc.bt=.1}
const NDC=new THREE.Vector2,RC=new THREE.Raycaster;const tahtaNok=(x,y)=>{NDC.set(x/innerWidth*2-1,1-y/innerHeight*2);RC.setFromCamera(NDC,kam);const o=RC.ray.origin,d=RC.ray.direction,t=(TY+.04-o.y)/d.y;return t>0?[o.x+d.x*t,o.z+d.z*t]:null};
tuval.addEventListener('pointerdown',e=>{if(O.ekran!=='kes'||!kc||kc.p)return;const p=tahtaNok(e.clientX,e.clientY);if(p)kc.p={id:e.pointerId,a:p,b:p}});
tuval.addEventListener('pointermove',e=>{if(kc?.p?.id!==e.pointerId)return;const p=tahtaNok(e.clientX,e.clientY);if(!p)return;kc.p.b=p;const[a,b]=[kc.p.a,p],l=Math.hypot(b[0]-a[0],b[1]-a[1]);kesIz.visible=l>.01;kesIz.position.set((a[0]+b[0])/2,TY+.085,(a[1]+b[1])/2);kesIz.scale.x=l;kesIz.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);if(l>.02)bicakKoy(a[0],a[1],b[0],b[1],1)});
const kesBit=e=>{if(kc?.p?.id!==e.pointerId)return;const{a,b}=kc.p;kc.p=null;kesIz.visible=false;if(e.type==='pointerup'&&kesHat(a[0],a[1],b[0],b[1]))bicakKoy(a[0],a[1],b[0],b[1],0)};tuval.addEventListener('pointerup',kesBit);tuval.addEventListener('pointercancel',kesBit);
// ---- Dokunma ----
const isik=(x,y)=>{NDC.set(x/innerWidth*2-1,1-y/innerHeight*2);RC.setFromCamera(NDC,kam);return bul(RC.ray.origin,RC.ray.direction,2.5)};
G.dokun=(x,y)=>{if(O.ekran!=='oyun')return;S.uyan();const H=isik(x,y);if(!H){return}O.H=H;O.Hk=.9;const L=eylemler(H),q=L[0];if(!q){return}if(q.t)q.t();else if(q.h){O.sur={h:q.h,t:.32}}};
// ---- Döngü ----
let on=0,ay=0,gt=0;const HY=new THREE.Vector3;
function hareket(dt){const y=yuru(),b=bakis(),hs=.0052*K.ayar.hassas*(innerWidth<innerHeight?1.12:1);oy.yaw-=b[0]*hs;oy.pit=kis(oy.pit-b[1]*hs,-1.35,1.1);O.har=Math.hypot(y.x,y.y)+Math.min(1,Math.hypot(b[0],b[1])*.12);const h=(y.k?2.9:2.05)*(1+(O.mod==='kariyer'?yet('hiz'):0)),s=Math.sin(oy.yaw),c=Math.cos(oy.yaw);oy.hx=(oy.hx||0)+((y.x*c+y.y*s)*h-(oy.hx||0))*Math.min(1,dt*12);oy.hz=(oy.hz||0)+((-y.x*s+y.y*c)*h-(oy.hz||0))*Math.min(1,dt*12);
  const r=.24,carp=(x,z)=>Math.abs(x)>ODA.x-r||Math.abs(z)>ODA.z-r||govde.some(g=>x>g.x0-r&&x<g.x1+r&&z>g.z0-r&&z<g.z1+r);const nx=oy.x+oy.hx*dt,nz=oy.z+oy.hz*dt,cx=carp(nx,oy.z),cz=carp(oy.x,nz);if(y.k&&(cx&&Math.abs(oy.hx)>2.4||cz&&Math.abs(oy.hz)>2.4))Y.carpti(Math.hypot(oy.hx,oy.hz));if(!carp(nx,oy.z))oy.x=nx;else oy.hx=0;if(!carp(oy.x,nz))oy.z=nz;else oy.hz=0;const v=Math.hypot(oy.hx,oy.hz);oy.ad+=v*dt;if(oy.ad>.72){oy.ad=0;S.cal('adim')}oy.sal=(oy.sal||0)+v*dt*7.5}
function kamera(dt){kam.position.set(oy.x,1.62+Math.sin(oy.sal||0)*.006*Math.min(1,Math.hypot(oy.hx||0,oy.hz||0)),oy.z);kam.rotation.set(oy.pit,oy.yaw,0);if(O.sars>0){O.sars=Math.max(0,O.sars-dt*1.3);const q=O.sars*O.sars*(K.ayar.sars??1),t=performance.now()*.03;kam.rotation.x+=Math.sin(t*1.7)*.035*q;kam.rotation.y+=Math.sin(t*2.3)*.03*q;kam.rotation.z=Math.sin(t*1.1)*.045*q}if(O.parla>0){O.parla=Math.max(0,O.parla-dt*1.6);O.davlum.intensity=2.6+26*O.parla*O.parla}if(kc){kc.t=Math.min(1,kc.t+dt*3.2);const k=kc.t*kc.t*(3-2*kc.t),t=D.tahta[kc.i],dik=innerWidth<innerHeight;const h=dik?.98:.62;kc.a=(kc.a||0)+(kc.d-(kc.a||0))*Math.min(1,dt*9);HY.set(t.x,TY+h,t.z+.02);const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2+.001,kc.a,0,'YXZ'));kam.position.lerpVectors(kc.bp,HY,k);kam.quaternion.copy(kc.bq).slerp(q,k)}}
function kare(t){requestAnimationFrame(kare);const gdt=Math.min(.1,(t-on)/1000||.016);on=t;let dt=Math.min(.05,gdt);if(O.ekran==='yuk'||!sahne)return;if(O.ekran==='panel'||O.ekran==='menu'){if(O.ekran==='menu'){oy.yaw=.35+Math.sin(t*.00013)*.45;kam.position.set(.9,1.6,1.3);kam.rotation.set(-.2,oy.yaw,0);R.render(sahne,kam)}return}
  tik(dt);R.render(sahne,kam);
  if(!DENE&&!K.ayar.kalite){ay+=gdt;gt++;if(ay>1.6){const f=gt/ay;ay=gt=0;if(f<43&&kl<KL.length-1&&++kd>1){kl++;kd=0;boy()}else if(f>=50)kd=0}}}
export function tik(dt){if(O.ekran==='oyun')hareket(dt);kamera(dt);
  // Ağır çekim: zaman hareketle akar
  const b=O.basili||O.sur?1:0;let hiz=1;if(MOD[O.mod].agir){const h=Math.min(1,(O.har||0)*1.1+b+(kc?.oto||kc?.p?.id?.6:0));O.hiz=(O.hiz??1)+(Math.max(.05,h)-(O.hiz??1))*Math.min(1,dt*7);hiz=O.hiz;document.body.style.setProperty('--hz',hiz)}
  const sd=dt*hiz;D.zaman+=sd;O.zaman+=sd;D.motor=Math.max(0,(D.motor||0)-dt);D.sik=Math.max(0,(D.sik||0)-dt);
  // Yakıt
  const od=MOD[O.mod].odun;if(od&&D.isi[od]){D.yakit[od]-=sd*(.6+.2*D.isi[od]);if(D.yakit[od]<=0){D.yakit[od]=0;D.isi[od]=0;soyle(od==='firin'?'Odun bitti':'Kömür söndü',1);A.dugmeYenile()}}
  I.adim(sd);for(const s of saksi){s.z_=Math.min(1,s.z_+sd*((K.mod.siginak?.dost?.bahce||0)>=3?1.4:1)/(s.s0*1.6));s.bit.scale.setScalar(.25+.75*s.z_)}
  if(O.gid){const k=O.gid;k.git+=dt*1.5;k.g.position.z+=dt*(.5+k.git*1.6);if(k.git>1){I.kapSil(k);O.gid=null}}
  // Hedef
  if(O.ekran==='oyun'){O.Hk=(O.Hk||0)-dt;if(O.Hk<=0||O.har>.4){NDC.set(0,0);RC.setFromCamera(NDC,kam);O.H=bul(RC.ray.origin,RC.ray.direction)}}
  if(O.basili){O.basili.t+=dt;if(O.basili.t>(O.basili.bek||0))O.basili.h(dt)}if(O.sur){O.sur.t-=dt;O.sur.h(dt);if(O.sur.t<=0)O.sur=null}
  dokGor(dt);elSalla(dt);if(kc){if(kc.oto)otoAdim(dt);if(kc.bt>0){kc.bt-=dt}else if(bicak.position.y<TY+.06&&!kc.p)bicak.position.y+=dt*.4}
  {let g=0;for(const k of D.kap)if(k.yer==='tez'&&Math.hypot(k.g.position.x-.07,k.g.position.z-.045)<.1)g+=yemekG(k)+sivi(k);for(const f of D.serb)if(f.yer==='terazi')g+=f.g;terazi.userData.yaz(Math.round(g)+' g')}
  Y.adim(sd,dt);parAdim(dt);gorsel(dt);O.bag?.adim?.(sd,dt);sesler();if((O.kt=(O.kt||0)-dt)<=0){O.kt=.2;O.kl=(K.ayar.yardim||O.bag?.kilavuz)&&O.sec?kilavuz(O.sec.t):null;A.ipucu(O.kl)}
  {const p=O.isaret?.p||O.kl?.p;oklar.visible=!!p&&!kc;if(p)oklar.position.set(p.x,p.y+.09+Math.sin(performance.now()*.005)*.02,p.z);oklar.rotation.y+=dt*2;if(O.isaret&&(O.isaret.t-=dt)<=0)O.isaret=null}
  A.hud(dt);if(++O.gk%2===0)R.shadowMap.needsUpdate=true}
O.gk=0;
function elSalla(dt){const e=O.el;if(!e)return;const s=Math.sin(oy.sal||0)*.004;elG.userData.y0??=0;const g=elG.userData.eg||0;if(e.c==='sise'){e.s.g.rotation.z=g*1.95;e.s.g.position.set(-g*.05,g*.16+s,-g*.05)}else if(e.c==='kap'){e.k.g.rotation.x=g*-.75;e.k.g.position.y=g*.12+s;e.k.g.position.z=-g*.06}}
function gorsel(dt){for(const d of dugme){const n=isiSev([d.tur,d.i]),h=-n*.85;d.g.rotation.z+=(h-d.g.rotation.z)*Math.min(1,dt*12);d.led.material.color.set(['#2a2a2a','#ffd24a','#ff8a2a','#ff3a1a'][n])}alev.forEach((a,i)=>{const n=D.isi.ocak[i];a.visible=n>0;if(n)a.scale.set(1,(.5+n*.4)*(.9+Math.random()*.2),1)});const q=(D.T.izgara-22)/230;O.kor.material.color.setRGB(q*2.2,q*q*.62,q*q*.05);const f=(D.T.firin-22)/220;YER.firinIc.material.color.setRGB(.01+f*1.25,.008+f*.5,.006+f*.13);O.yag.position.y=TY-.03+(D.isi.frit&&D.cizir?Math.sin(D.zaman*30)*.0009:0);if(O.kar){const a=O.kar.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*.22;if(y<1)y=2.6;a.setY(i,y)}a.needsUpdate=true}
  D.tahta.forEach(t=>t.g.material.color?.setRGB(1,1,1))}
function sesler(){S.dinle(oy.x,oy.z,oy.yaw);const a=S.dongu;a('cizir',(D.cizir||0)*.5,1,{x:-.5,z:-2.2});a('kayna',(D.kayna||0)*.5,1,{x:-.95,z:-2.3});a('ates',D.yangin?.9:D.isi.ocak.some(v=>v)?.07:0,1,{x:-.95,z:-2.2});a('ugultu',.05,1,{x:-.4,z:-2.2});a('motor',D.motor>0?.3:0,1,{x:1.15,z:-2.3});if(D.sik>0)a('su:k',.35,2.2);else a('su:k',0);if(D.yangin&&(O.al=(O.al||0)-1)<=0){O.al=50;S.cal('alarm')}}
// ---- Küçük resimler ----
export function resim(obj,uzak=1,y=.02,egim=.62){const s=new THREE.Scene;s.environment=O.cevre?.texture||null;s.environmentIntensity=1.1;const d=new THREE.DirectionalLight('#fff2dc',3);d.position.set(1,2,1.4);s.add(d,obj);const k=new THREE.PerspectiveCamera(28,1,.01,5);k.position.set(0,Math.sin(egim)*uzak,Math.cos(egim)*uzak);k.lookAt(0,y,0);const pr=R.getPixelRatio(),sz=R.getSize(new THREE.Vector2);R.setPixelRatio(1);R.setSize(150,150,false);R.setClearColor(0,0);R.render(s,k);const c=document.createElement('canvas');c.width=c.height=150;c.getContext('2d').drawImage(tuval,0,0);R.setPixelRatio(pr);R.setSize(sz.x,sz.y,false);R.setClearColor(0,1);return c.toDataURL('image/webp',.86)}
export const durum=()=>({govde,vitrin,gazDolu:Y.gazDolu,sahne,siseler,sabit,dugme,yuzey,tup,R,M,kc});
self.oyunda=()=>O.ekran!=='menu'&&O.ekran!=='yuk';
document.addEventListener('visibilitychange',()=>{S.duraklat(document.hidden);if(document.hidden){yaz();if(O.ekran==='oyun')A.dur()}});
girdiKur(tuval);G.bas=q=>{if(O.ekran!=='oyun')return;const L=eylemler(O.H),i={e:0,f:1,q:2,r:3}[q];if(q==='escape')A.dur();else if(L[i]){const x=L[i];x.t?x.t():O.sur={h:x.h,t:.4}}};
addEventListener('pointerdown',S.uyan,{capture:true});
// Kaydı telefonun kendiliğinden silmemesi için kalıcı depolama iste
addEventListener('pointerup',()=>{navigator.storage?.persist?.().catch?.(()=>{})},{once:true});
setTimeout(()=>{S.ayar.ses=K.ayar.ses;malzemeler(DENE?256:512);kl=DENE?3:K.ayar.kalite||0;kurSahne('kariyer');A.menu();O.hazir=1;$('yuk').style.opacity=0;setTimeout(()=>$('yuk').remove(),600);requestAnimationFrame(kare);if(DENE)window.T={O,o:O,D,I,G,S,K,A,kam,oy,THREE,bul,eylemler,tik,kesOto,kesKapat,kesAc,durum,kurSahne,Y,MOD,TAR,YER,dolapAl,siseAl,birak,isiDeg,kilavuz,servis}},60);
