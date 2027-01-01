// Yiyecek gövdeleri, kesme ve pişme boyası
import * as THREE from 'three';
import {YEM} from './tarif.js';
const TIP={};Object.keys(YEM).forEach((k,i)=>TIP[k]=i);
// Tek malzeme: renk, doku ve pişme gölgelendiricide hesaplanır. Parçaya özel değerler çizimden hemen önce yazılır
const U={uT:{value:0},uA:{value:0},uB:{value:0},uK:{value:0},uS:{value:new THREE.Vector4(0,0,0,0)},uL:{value:new THREE.Vector4(0,0,0,0)},uI:{value:0}};
const GL=`
float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f3(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}
vec3 c8(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
vec3 renk(vec3 p,float ic,out float pr){float n=f3(p*90.),m=f3(p*34.+7.),r=length(p.xz),an=atan(p.z,p.x);pr=.5;vec3 c=vec3(.5);
${(()=>{const R={
biftek:`c=mix(c8(150.,34.,32.),c8(178.,58.,50.),n);float d=sst(.56,.66,f3(p*vec3(70.,70.,42.)+3.));c=mix(c,c8(236.,205.,186.),d*.85);c=mix(c,c8(240.,222.,200.),sst(.083,.088,length(p.xz*vec2(1.,1.45)))*step(p.z,.0));pr=.36+n*.2;`,
kofte:`c=mix(c8(140.,48.,40.),c8(188.,86.,70.),sst(.3,.7,n3(p*240.)));c=mix(c,c8(226.,190.,170.),sst(.72,.8,n3(p*170.+9.)));pr=.5;`,
tavuk:`c=mix(c8(232.,178.,160.),c8(243.,204.,186.),m);c=mix(c,c8(247.,226.,212.),sst(.4,.6,sin(p.z*420.+m*9.)*.5+.5)*.3);pr=.32;`,
kiyma:`c=mix(c8(150.,44.,38.),c8(204.,104.,88.),sst(.25,.7,n3(p*300.)));c=mix(c,c8(232.,198.,180.),sst(.74,.82,n3(p*210.+5.)));pr=.5;`,
kusbasi:`c=mix(c8(140.,34.,32.),c8(176.,60.,50.),n);c=mix(c,c8(236.,208.,190.),sst(.64,.72,f3(p*vec3(120.,60.,120.)+2.))*.8);pr=.36;`,
sosis:`c=mix(c8(190.,92.,66.),c8(214.,118.,86.),m);pr=.26;if(ic>.5)c=mix(c8(226.,160.,136.),c8(238.,182.,158.),n);`,
somon:`float s=abs(sin((p.x*.9+abs(p.z)*1.6)*190.+m*2.));c=mix(c8(250.,206.,176.),c8(238.,112.,66.),sst(.05,.34,s));if(ic<.5&&p.y<-.0085)c=mix(c8(96.,104.,112.),c8(180.,186.,188.),n);pr=.3;`,
levrek:`float s=abs(sin((p.x+abs(p.z)*1.4)*170.+m*2.));c=mix(c8(232.,214.,202.),c8(246.,236.,226.),sst(.0,.3,s));if(ic<.5&&p.y<-.0065)c=mix(c8(84.,92.,100.),c8(190.,196.,200.),n3(p*300.));pr=.3;`,
yumurta:`if(uK>.5){float y=sst(.0172,.0160,length(p.xz-vec2(.004,-.003)));vec3 ak=mix(c8(232.,226.,200.),c8(252.,250.,244.),sst(.0,.35,max(uA,uB)));c=mix(ak,c8(248.,160.,18.),y);pr=mix(.34,.16,y);}else{c=mix(c8(214.,168.,128.),c8(228.,186.,148.),n);if(ic>.5)c=mix(c8(250.,246.,238.),c8(244.,184.,48.),sst(.014,.012,length(p)));pr=.5;}`,
domates:`c=mix(c8(190.,20.,10.),c8(222.,44.,18.),m);c=mix(c,c8(96.,140.,40.),sst(.011,.006,r)*step(.0,p.y));pr=.16;if(ic>.5){float e=length(p*vec3(1.,1.15,1.))/.031;c=mix(c8(226.,74.,44.),c8(204.,38.,22.),sst(.7,.95,e));float w=sst(.16,.34,abs(sin(an*2.5)))*sst(.28,.4,e)*(1.-sst(.74,.82,e));c=mix(c,c8(214.,92.,34.),w);c=mix(c,c8(238.,206.,126.),w*sst(.7,.78,n3(p*330.)));pr=.18;}`,
sogan:`c=mix(c8(186.,112.,46.),c8(224.,160.,84.),sst(.3,.7,sin(an*26.+m*4.)*.5+.5));pr=.32;if(ic>.5){float q=length(p*vec3(1.,1.1,1.))*900.;c=mix(c8(248.,246.,234.),c8(214.,220.,186.),sst(.72,.96,sin(q)*.5+.5)*.8);pr=.3;}`,
sarimsak:`c=mix(c8(240.,230.,208.),c8(250.,244.,228.),n);pr=.4;`,
patates:`c=mix(c8(160.,116.,66.),c8(200.,158.,102.),n);c=mix(c,c8(110.,74.,40.),sst(.72,.78,n3(p*110.)));pr=.8;if(ic>.5){c=mix(c8(240.,216.,140.),c8(248.,230.,166.),n);pr=.5;}`,
havuc:`c=mix(c8(226.,96.,18.),c8(240.,124.,36.),n);c*=1.-.16*sst(.8,1.,sin(p.x*520.+m*5.)*.5+.5);pr=.45;if(ic>.5){c=mix(c8(246.,160.,56.),c8(240.,118.,26.),sst(.006,.008,length(p.yz)));pr=.4;}`,
biber:`c=mix(c8(58.,122.,24.),c8(98.,160.,40.),m);pr=.18;if(ic>.5){c=c8(150.,190.,84.);float e=length(p.yz);c=mix(c8(226.,228.,184.),c,sst(.006,.011,e));pr=.35;}`,
kapya:`c=mix(c8(176.,16.,12.),c8(214.,40.,22.),m);c=mix(c,c8(70.,120.,40.),sst(.049,.053,-p.x));pr=.16;if(ic>.5){float e=length(p.yz);c=mix(c8(240.,214.,170.),c8(216.,62.,34.),sst(.006,.014,e));pr=.3;}`,
patlican:`c=mix(c8(34.,14.,40.),c8(62.,26.,66.),m);c=mix(c,c8(84.,120.,50.),sst(.066,.072,-p.x));pr=.14;if(ic>.5){float e=length(p.yz)/.027;c=mix(c8(226.,218.,172.),c8(240.,236.,206.),n);c=mix(c,c8(176.,150.,96.),sst(.68,.8,n3(p*240.))*step(e,.75));c=mix(c,c8(60.,26.,62.),sst(.94,.98,e));pr=.6;}`,
kabak:`c=mix(c8(74.,120.,42.),c8(128.,168.,80.),sst(.3,.7,sin(atan(p.y,p.z)*7.+m*3.)*.5+.5));c=mix(c,c8(206.,220.,160.),sst(.7,.78,n3(p*190.))*.6);pr=.3;if(ic>.5){float e=length(p.yz)/.022;c=mix(c8(240.,238.,200.),c8(222.,230.,168.),sst(.5,.95,e));c=mix(c,c8(206.,206.,150.),sst(.7,.8,n3(p*260.))*step(e,.55));pr=.3;}`,
ispanak:`float v=abs(sin(an*7.+n*1.6));c=mix(c8(110.,150.,60.),c8(38.,92.,26.),sst(.0,.26,v));c=mix(c,c8(24.,66.,20.),m*.5);pr=.4;`,
mantar:`c=mix(c8(222.,204.,178.),c8(242.,232.,212.),n);if(ic>.5)c=mix(c,c8(128.,94.,70.),sst(.0005,.002,-abs(p.y-.001)+.0024)*step(.006,r));pr=.7;`,
salatalik:`c=mix(c8(32.,80.,24.),c8(70.,124.,44.),sst(.3,.7,sin(atan(p.y,p.z)*9.+m*3.)*.5+.5));pr=.3;if(ic>.5){float e=length(p.yz)/.019;c=mix(c8(214.,230.,170.),c8(184.,212.,128.),sst(.5,.9,e));c=mix(c,c8(238.,238.,204.),sst(.66,.8,n3(p*300.))*step(e,.55));pr=.2;}`,
marul:`float v=abs(sin(an*9.+n*1.4));c=mix(c8(206.,222.,150.),c8(96.,158.,44.),sst(.0,.32,v)*sst(.0,.06,r));c=mix(c,c8(64.,126.,30.),sst(.045,.07,r));pr=.42;`,
limon:`c=mix(c8(240.,200.,24.),c8(250.,220.,60.),n);pr=.36;if(ic>.5){float e=length(p.yz)/.024,a2=atan(p.y,p.z);c=c8(250.,232.,140.);float w=sst(.1,.24,abs(sin(a2*4.5)))*sst(.08,.2,e)*(1.-sst(.78,.84,e));c=mix(c8(252.,246.,216.),c8(244.,214.,74.),w);c=mix(c,c8(244.,206.,40.),sst(.93,.97,e));pr=.16;}`,
tursu:`float e=r/.019;c=mix(c8(150.,164.,62.),c8(92.,114.,34.),sst(.75,.96,e));c=mix(c,c8(198.,200.,120.),sst(.66,.78,n3(p*330.))*step(e,.6));pr=.2;`,
mozzarella:`c=mix(c8(246.,242.,228.),c8(253.,250.,242.),m);pr=.28;`,
cheddar:`c=mix(c8(244.,160.,28.),c8(250.,178.,48.),m);pr=.34;`,
kasar:`c=mix(c8(246.,214.,116.),c8(252.,226.,142.),m);c=mix(c,c8(226.,178.,72.),sst(.92,.98,max(abs(p.x),abs(p.z))/.046));pr=.36;`,
beyazpeynir:`c=mix(c8(240.,238.,228.),c8(252.,251.,246.),n);c*=1.-.12*sst(.7,.78,n3(p*150.));pr=.42;`,
zeytin:`c=mix(c8(22.,14.,22.),c8(54.,34.,44.),m);c=mix(c,c8(120.,90.,80.),sst(.0095,.0105,p.x));pr=.1;if(ic>.5)c=mix(c8(104.,76.,70.),c8(60.,38.,44.),n);`,
altekmek:`c=mix(c8(206.,138.,70.),c8(226.,168.,98.),m);float k=max(ic,step(.0085,p.y));c=mix(c,mix(c8(240.,220.,180.),c8(252.,238.,206.),sst(.35,.6,n3(p*420.))),k);pr=.75;`,
ustekmek:`c=mix(c8(176.,98.,38.),c8(216.,146.,72.),sst(.022,.0,p.y)+m*.25);float s=sst(.79,.82,n3(vec3(p.x*190.,1.,p.z*190.)))*sst(.008,.014,p.y);c=mix(c,c8(250.,236.,200.),s);c=mix(c,c8(250.,236.,204.),max(ic,step(p.y,-.0115)));pr=mix(.34,.8,max(ic,step(p.y,-.0115)));`,
ekmek:`float e=max(abs(p.x),abs(p.z))/.055;c=mix(c8(246.,228.,190.),c8(255.,242.,214.),sst(.35,.65,n3(p*380.)));c=mix(c,c8(184.,114.,54.),sst(.9,.95,e));pr=.85;`,
lavas:`c=mix(c8(238.,218.,178.),c8(250.,236.,204.),m);c=mix(c,c8(188.,128.,72.),sst(.66,.78,n3(p*70.+3.))*.75);pr=.8;`,
pizza:`c=mix(c8(238.,220.,184.),c8(248.,234.,204.),m);pr=.7;`,
buz:`c=mix(c8(206.,226.,236.),c8(244.,250.,252.),m);pr=.06;`,
pankek:`c=mix(c8(244.,216.,150.),c8(250.,228.,172.),n);pr=.6;`,kek:`c=mix(c8(70.,36.,20.),c8(96.,54.,30.),n);if(ic>.5)c*=.75+.5*sst(.3,.6,n3(p*300.));pr=.8;`,
kurabiye:`c=mix(c8(226.,190.,130.),c8(240.,210.,156.),n);if(uS.w<0.)c=mix(c8(84.,46.,26.),c8(110.,64.,38.),n);c=mix(c,c*.72,sst(.7,.8,n3(p*260.)));pr=.75;`,
sucuk:`c=mix(c8(112.,28.,18.),c8(146.,42.,26.),m);pr=.32;if(ic>.5){c=mix(c8(150.,38.,24.),c8(184.,62.,40.),n);c=mix(c,c8(236.,200.,176.),sst(.66,.74,n3(p*330.)));pr=.3;}`,
karides:`c=mix(c8(178.,186.,190.),c8(214.,206.,200.),sst(.3,.7,sin(p.x*520.)*.5+.5));pr=.2;`,
misir:`float q=sin(p.x*700.)*sin(atan(p.y,p.z)*9.);c=mix(c8(214.,150.,24.),c8(250.,208.,70.),sst(-.5,.5,q));c=mix(c,c8(236.,226.,170.),sst(.082,.09,abs(p.x)));pr=.3;`,
cilek:`c=mix(c8(190.,16.,18.),c8(222.,34.,30.),m);c=mix(c,c8(240.,206.,110.),sst(.76,.82,n3(p*480.)));c=mix(c,c8(70.,130.,40.),sst(.009,.0115,p.y));pr=.2;if(ic>.5)c=mix(c8(250.,206.,196.),c8(224.,54.,46.),sst(.003,.009,length(p.xz)));`,
muz:`c=mix(c8(232.,188.,36.),c8(250.,216.,72.),m);c=mix(c,c8(96.,70.,30.),max(sst(.066,.072,abs(p.x)),sst(.8,.84,n3(p*130.))*.7));pr=.42;if(uK>.5||ic>.5){c=mix(c8(246.,230.,180.),c8(253.,242.,206.),n);if(ic>.5)c=mix(c,c8(196.,166.,108.),sst(.0038,.002,length(p.yz))*.6);pr=.4;}`,
elma:`c=mix(c8(170.,20.,22.),c8(212.,50.,34.),m);c=mix(c,c8(226.,178.,80.),sst(.45,1.,f3(vec3(an*3.,p.y*26.,1.)))*.3);c=mix(c,c8(120.,96.,40.),sst(.009,.004,r)*step(.0,p.y));pr=.15;if(ic>.5){c=mix(c8(250.,242.,206.),c8(254.,249.,226.),n);c=mix(c,c8(150.,104.,50.),sst(.006,.004,length(p*vec3(1.,.6,1.)))*.7);pr=.3;}`,
nori:`c=mix(c8(14.,30.,20.),c8(30.,52.,34.),f3(p*300.));pr=.4;`,
makisomon:`float e=length(p.yz);c=mix(c8(14.,28.,20.),c8(28.,48.,32.),n);pr=.45;if(ic>.5){c=mix(c8(232.,228.,216.),c8(252.,250.,244.),sst(.35,.6,n3(p*420.)));c=mix(c,c8(240.,118.,70.),sst(.0095,.0085,e+(n-.5)*.003));c=mix(c,c8(18.,34.,24.),sst(.0215,.0225,e));pr=.35;}`,
makihiyar:`float e=length(p.yz);c=mix(c8(14.,28.,20.),c8(28.,48.,32.),n);pr=.45;if(ic>.5){c=mix(c8(232.,228.,216.),c8(252.,250.,244.),sst(.35,.6,n3(p*420.)));c=mix(c,mix(c8(206.,226.,160.),c8(70.,124.,44.),sst(.006,.0085,e)),sst(.0095,.0085,e));c=mix(c,c8(18.,34.,24.),sst(.0215,.0225,e));pr=.35;}`,
makarna:`c=mix(c8(236.,190.,92.),c8(246.,210.,128.),n);pr=.4;`,pirinc:`c=c8(246.,242.,228.);pr=.4;`,mercimek:`c=c8(224.,112.,46.);pr=.55;`,bulgur:`c=c8(206.,158.,84.);pr=.55;`,nohut:`c=c8(232.,200.,138.);pr=.5;`};
return Object.keys(R).map(k=>`if(uT==${TIP[k]}){${R[k]}}`).join('\nelse ')})()}
return c;}`;
const ETLER=Object.keys(YEM).filter(k=>YEM[k].et&&k!=='karides').map(k=>`uT==${TIP[k]}`).join('||'),HAM=['pizza','pankek','kurabiye','ekmek','altekmek','ustekmek','lavas'].map(k=>`uT==${TIP[k]}`).join('||'),BYZ=['tavuk','levrek'].map(k=>`uT==${TIP[k]}`).join('||');
export const MAT=new THREE.MeshStandardMaterial({roughness:.5});MAT.parcaU=new Set(Object.keys(U));
MAT.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 ham;attribute float ic;varying vec3 vH;varying float vI;varying vec3 vN0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=ham;vI=ic;vN0=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform int uT;uniform float uA,uB,uK,uI;uniform vec4 uS,uL;varying vec3 vH;varying float vI;varying vec3 vN0;float gPr;float gBmp;${GL}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{float ic=step(.5,vI);vec3 c=renk(vH,ic,gPr);float yu=sst(-.35,.35,vN0.y),n=f3(vH*120.),b=n3(vH*52.+3.);float d=mix(uA,uB,yu);if(ic>.5)d=mix((uA+uB)*.5,max(uA,uB),.35)*.82;if(abs(vN0.y)<.35)d*=.88;
float q=d+(n-.5)*.34*sst(.2,.8,d);vec3 ck,kv,yn=c8(20.,14.,11.);
if(${ETLER}){ck=c*.5+c8(176.,140.,118.)*.62;if(${BYZ})ck=c8(242.,228.,208.)*(.9+n*.15);if(uT==${TIP.somon})ck=mix(c8(240.,162.,120.),c8(250.,196.,160.),n);kv=mix(c8(112.,56.,26.),c8(160.,90.,42.),b);if(${BYZ})kv=mix(c8(186.,116.,46.),c8(222.,160.,78.),b);c=mix(c,ck,sst(.08,.55,q));c=mix(c,kv,sst(.55,1.05,q)*(ic>.5?.25:1.));gPr=mix(gPr,.42,sst(.3,1.,q));}
else if(${HAM}){kv=mix(c8(206.,138.,62.),c8(236.,180.,102.),b);if(uT==${TIP.kurabiye}&&uS.w<0.)kv*=vec3(.4,.3,.26);c=mix(c,kv,sst(.4,1.05,q)*(ic>.5?.2:.92));}
else if(uT==${TIP.karides}){c=mix(c,mix(c8(246.,150.,110.),c8(252.,206.,180.),n3(vec3(vH.x*260.,1.,1.))),sst(.1,.7,q));c=mix(c,c8(200.,110.,50.),sst(.9,1.2,q)*.5);}
else if(uT==${TIP.yumurta}){c=mix(c,c8(190.,130.,60.),sst(1.05,1.4,q));}
else if(uT==${TIP.kek}){if(uK>.5)c=ic>.5?mix(c8(240.,206.,130.),c8(250.,222.,150.),n):mix(c8(196.,124.,56.),c8(222.,154.,80.),n);c=mix(uK>.5?c8(244.,218.,156.):c8(120.,72.,44.),c,sst(.2,1.,d));gPr=mix(.2,.85,sst(.1,.5,d));}
else{kv=mix(c8(190.,118.,44.),c8(226.,164.,74.),b);float yv=uT==${TIP.patates}?.95:uT==${TIP.ispanak}?.06:.5;if(uT==${TIP.ispanak})c*=mix(1.,.62,sst(.1,.9,d));c=mix(c,c*vec3(.93,.9,.82),sst(.2,.8,d));c=mix(c,kv,sst(.6,1.1,q)*yv);}
if(uI>.5){float s=sst(.35,.75,sin(vH.x*330.+.6)*.5+.5)*sst(.3,.9,d)*step(.5,abs(vN0.y));c=mix(c,c8(40.,22.,14.),s*.85);}
c=mix(c,yn,sst(1.32,2.05,q));gPr=mix(gPr,.95,sst(1.4,2.,q));
float ust=sst(.2,.6,vN0.y);if(uS.w>0.){float t=n3(vH*680.);float s=step(1.-min(.3,.14+uS.w*.045),t*.9+.1*b);c=mix(c,uS.rgb,s*.9*(.35+.65*ust));}
if(uL.w>0.){float e=uT==${TIP.pizza}?sst(.128,.112,length(vH.xz)+b*.014):1.;float s=sst(1.-uL.w*1.2,1.2-uL.w*1.2,b*.7+n*.3)*ust*e;c=mix(c,uL.rgb*(.8+.4*n),s);gPr=mix(gPr,.22,s);}
gBmp=n;diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gPr,.05,1.);')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float g=f3(vH*260.)*.0011;vec2 e=vec2(dFdx(g),dFdy(g));vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(e.x*r1+e.y*r2));}`)
  .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(.05+.16*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5));')};
const SV=new THREE.Vector4,BOS=[0,0,0,0];
function once(){const f=this.userData.f;if(!f)return;U.uT.value=TIP[f.t];U.uA.value=f.a;U.uB.value=f.b;U.uK.value=f.kir||f.vk||f.ks&&f.t==='muz'?1:0;U.uI.value=f.y==='izgara'?1:0;U.uS.value.fromArray(f.vs||BOS);U.uL.value.fromArray(f.vl||BOS);MAT.uniformsNeedUpdate=true}
// ---- Gövdeler: kapalı üstküre, isteğe göre eğilir ----
const sg=(v,e)=>Math.sign(v)*Math.abs(v)**e;
function govde(rx,ry,rz,e1=1,e2=1,eg,nu=26,nv=14){const P=[],I=[];for(let j=0;j<=nv;j++){const v=-Math.PI/2+Math.PI*j/nv;for(let i=0;i<nu;i++){const u=i/nu*Math.PI*2,c=sg(Math.cos(v),e1),p=[rx*c*sg(Math.cos(u),e2),ry*sg(Math.sin(v),e1),rz*c*sg(Math.sin(u),e2)];eg&&eg(p);P.push(...p)}}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*nu+i,b=j*nu+(i+1)%nu,c=a+nu,d=b+nu;if(j)I.push(a,c,b);if(j<nv-1)I.push(b,c,d)}return bitir(P,I)}
function bitir(P,I){const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  // Kutuplar tek nokta gibi davransın
  const n=g.attributes.normal,k={};for(let i=0;i<n.count;i++){const q=[P[i*3],P[i*3+1],P[i*3+2]].map(v=>Math.round(v*2e5)).join();(k[q]??=[]).push(i)}for(const q in k)if(k[q].length>1){const s=[0,0,0];for(const i of k[q]){s[0]+=n.getX(i);s[1]+=n.getY(i);s[2]+=n.getZ(i)}const l=Math.hypot(...s)||1;for(const i of k[q])n.setXYZ(i,s[0]/l,s[1]/l,s[2]/l)}
  const o=g.toNonIndexed(),p=o.attributes.position;o.setAttribute('ham',p.clone());o.setAttribute('ic',new THREE.Float32BufferAttribute(new Float32Array(p.count),1));return o}
const dal=(p,k,f)=>{const q=Math.sin(p[0]*f+1)*Math.sin(p[2]*f*1.3+2)*Math.sin(p[1]*f+.5);p[0]*=1+q*k;p[1]*=1+q*k;p[2]*=1+q*k};
const KUR={
 biftek:()=>govde(.09,.0135,.062,.34,.8,p=>{dal(p,.12,60);p[2]*=1+.25*Math.sin(p[0]*22);p[1]+=Math.sin(p[0]*50)*.0012}),
 kofte:()=>govde(.052,.0125,.052,.4,1,p=>dal(p,.07,120)),
 tavuk:()=>govde(.082,.017,.048,.62,.9,p=>{const k=.62+.5*(1-(p[0]/.082+1)/2);p[2]*=k+.15;p[1]*=k+.1;dal(p,.06,50)}),
 kiyma:()=>govde(.021,.0115,.019,.7,1,p=>{dal(p,.34,170);dal(p,.2,330)}),kusbasi:()=>govde(.0185,.0135,.016,.3,.4,p=>dal(p,.16,110)),sosis:()=>govde(.062,.0125,.0125,.35,1,p=>{p[2]+=p[0]*p[0]*3}),
 somon:()=>govde(.085,.0155,.038,.36,.42,p=>{p[1]*=1-.28*Math.abs(p[2]/.038)**2;dal(p,.04,60)}),
 levrek:()=>govde(.098,.0115,.036,.42,.7,p=>{p[2]*=1-.34*(p[0]/.098+1)/2;dal(p,.04,60)}),
 yumurta:()=>govde(.0215,.0215,.028,1,1,p=>{const k=1-.16*p[2]/.028;p[0]*=k;p[1]*=k}),
 yumurtaK:()=>{return govde(.056,.0045,.05,.8,1,p=>{const r=Math.hypot(p[0],p[2]),a=Math.atan2(p[2],p[0]);const k=1+.13*Math.sin(a*3+1)+.06*Math.sin(a*7);p[0]*=k;p[2]*=k;const d=Math.hypot(p[0]-.004,p[2]+.003);if(p[1]>0)p[1]=.0032*Math.max(0,1-(r/.058)**4)+.011*Math.max(0,1-(d/.0185)**2)**.6},40,26)},
 domates:()=>govde(.0335,.0285,.0335,1,1,p=>{const r=Math.hypot(p[0],p[2]),a=Math.atan2(p[2],p[0]);const k=1+.035*Math.cos(a*5);p[0]*=k;p[2]*=k;if(p[1]>0)p[1]-=.0075*Math.exp(-((r/.009)**2))}),
 sogan:()=>govde(.031,.029,.031,1,1,p=>{const r=Math.hypot(p[0],p[2]);p[1]+=Math.sign(p[1])*.009*Math.exp(-((r/.007)**2))}),
 sarimsak:()=>govde(.013,.006,.007,1,1,p=>{p[2]*=1-.35*p[0]/.013;p[1]*=1-.3*p[0]/.013}),
 patates:()=>govde(.046,.03,.034,.9,1,p=>dal(p,.14,42)),
 havuc:()=>govde(.088,.0155,.0155,.45,1,p=>{const k=1.05-.62*(p[0]/.088+1)/2;p[1]*=k;p[2]*=k}),
 biber:()=>govde(.07,.0195,.0195,.6,1,p=>{const k=1.12-.8*((p[0]/.07+1)/2)**1.5,a=Math.atan2(p[1],p[2]);p[1]*=k*(1+.07*Math.cos(a*3));p[2]*=k*(1+.07*Math.cos(a*3));p[2]+=p[0]*p[0]*1.8}),
 kapya:()=>govde(.054,.027,.027,.6,1,p=>{const k=1.1-.5*((p[0]/.054+1)/2)**1.5,a=Math.atan2(p[1],p[2]);p[1]*=k*(1+.1*Math.cos(a*3));p[2]*=k*(1+.1*Math.cos(a*3))}),patlican:()=>govde(.078,.027,.027,.6,1,p=>{const k=.72+.36*((p[0]/.078+1)/2);p[1]*=k;p[2]*=k;p[2]+=p[0]*p[0]*1.6}),kabak:()=>govde(.08,.022,.022,.4,1,p=>{const k=.86+.2*((p[0]/.08+1)/2);p[1]*=k;p[2]*=k}),ispanak:()=>govde(.05,.004,.036,.7,1,p=>{const r=Math.hypot(p[0],p[2]),a=Math.atan2(p[2],p[0]);p[2]*=1+.3*Math.sin(p[0]*60);p[1]+=.006*Math.sin(a*5)*(r/.05)+.004*Math.sin(p[0]*150)}),
 mantar:()=>govde(.0205,.0185,.0205,.9,1,p=>{if(p[1]<0){const t=-p[1]/.0185;if(t>.2){const r=Math.hypot(p[0],p[2])||1,h=Math.min(r,.0078);p[0]*=h/r;p[2]*=h/r}}},26,20),
 salatalik:()=>govde(.082,.0195,.0195,.35,1,p=>{p[2]+=p[0]*p[0]*.9}),
 marul:()=>govde(.064,.0016,.058,.6,1,p=>{const r=Math.hypot(p[0],p[2]),a=Math.atan2(p[2],p[0]);p[1]+=r*r*3.2*(.5+.5*Math.sin(a*6))+.004*Math.sin(a*11)*(r/.06)**2},44,12),
 limon:()=>govde(.034,.0245,.0245,1,1,p=>{const r=Math.hypot(p[1],p[2]);p[0]+=Math.sign(p[0])*.006*Math.exp(-((r/.008)**2))}),
 tursu:()=>govde(.0195,.0022,.0195,.3,1),mozzarella:()=>govde(.036,.022,.036,.9,1),cheddar:()=>govde(.047,.0014,.047,.15,.12),kasar:()=>govde(.046,.0028,.04,.15,.12),beyazpeynir:()=>govde(.03,.014,.026,.14,.14,p=>dal(p,.03,160)),zeytin:()=>govde(.0118,.0092,.0092,1,1),
 altekmek:()=>govde(.053,.0105,.053,.4,1),ustekmek:()=>govde(.054,.026,.054,1,1,p=>{p[1]=p[1]<0?Math.max(p[1],-.012):p[1]*.98}),
 ekmek:()=>govde(.056,.0068,.054,.16,.24),lavas:()=>govde(.1,.0024,.1,.5,1,p=>{p[1]+=.0022*Math.sin(p[0]*60)*Math.sin(p[2]*70)},40,10),pizza:()=>govde(.14,.0055,.14,.5,1,p=>{const r=Math.hypot(p[0],p[2]);if(p[1]>0)p[1]+=.006*Math.exp(-(((r-.128)/.01)**2))-.001},44,22),
 kurabiye:()=>govde(.031,.006,.031,.6,1,p=>dal(p,.08,160)),sucuk:()=>govde(.085,.0165,.0165,.3,1,p=>{p[2]+=p[0]*p[0]*2}),karides:()=>govde(.03,.0075,.0085,.8,1,p=>{const t=p[0]/.03,k=1-.45*Math.max(0,t);p[1]*=k;p[2]*=k;const a=t*1.5,R=.019,z=p[2];p[0]=Math.sin(a)*(R+z);p[2]=Math.cos(a)*(R+z)-R*.6},30,12),misir:()=>govde(.095,.0225,.0225,.5,1,p=>{const k=1.05-.4*((p[0]/.095+1)/2)**2;p[1]*=k;p[2]*=k},30,24),cilek:()=>govde(.0135,.017,.0135,1,1,p=>{const k=.72+.34*(p[1]/.017+1)/2;p[0]*=k;p[2]*=k}),nori:()=>govde(.088,.0006,.098,.15,.15),makisomon:()=>govde(.09,.0235,.0235,.14,1),makihiyar:()=>govde(.09,.0235,.0235,.14,1),
 muz:()=>govde(.075,.0155,.0155,.5,1,p=>{const k=1-.5*Math.abs(p[0]/.075)**4;p[1]*=k;p[2]*=k;p[2]+=p[0]*p[0]*4.5}),elma:()=>govde(.036,.032,.036,1,1,p=>{const r=Math.hypot(p[0],p[2]);if(p[1]>0)p[1]-=.01*Math.exp(-((r/.01)**2));else p[1]+=.006*Math.exp(-((r/.01)**2))}),
 buz:()=>govde(.0155,.0145,.0155,.22,.22,0,20,10),pankek:()=>govde(.058,.0052,.058,.5,1,p=>dal(p,.03,70)),kek:()=>govde(.088,.031,.088,.22,1,p=>{if(p[1]>0)p[1]+=.01*(1-(Math.hypot(p[0],p[2])/.088)**2)},34,14)};
const TAM={};const tam=k=>TAM[k]??=(()=>{const g=KUR[k]();g.userData.v=hacim(g);return g})();
export function hacim(g){const p=g.attributes.position.array;let v=0;for(let i=0;i<p.length;i+=9)v+=p[i]*(p[i+4]*p[i+8]-p[i+5]*p[i+7])+p[i+1]*(p[i+5]*p[i+6]-p[i+3]*p[i+8])+p[i+2]*(p[i+3]*p[i+7]-p[i+4]*p[i+6]);return Math.abs(v/6)}
// Ölçüler: merkez ortalanır, yarıçap ve yarı yükseklik f üstünde durur
function olc(f){const g=f.mesh.geometry;g.computeBoundingBox();g.computeBoundingSphere();const b=g.boundingBox;f.hx=(b.max.x-b.min.x)/2;f.hz=(b.max.z-b.min.z)/2;f.hy=(b.max.y-b.min.y)/2;f.r=Math.max(.005,(f.hx+f.hz)/2);f.ort=(b.max.y+b.min.y)/2}
export function parca(t,g,geo,ek){const f={t,g,a:0,b:0,y:'',kat:{},T:t==='buz'?-4:12,...ek};const Y=YEM[t];
  if(Y.yig){f.mesh=yigin(t);f.yig=1;boyYig(f);return f}
  f.mesh=new THREE.Mesh(geo||tam(t),MAT);f.mesh.userData.f=f;f.mesh.onBeforeRender=once;f.mesh.castShadow=g>18;f.mesh.receiveShadow=true;
  if(!geo&&Y.hamur){const k=t==='kek'?1:Math.sqrt(g/Y.g);f.mesh.scale.set(t==='kek'?1:k,t==='kek'?Math.max(.25,g/560):1,t==='kek'?1:k)}olc(f);if(!geo&&Y.hamur){f.r*=f.mesh.scale.x;f.hy*=f.mesh.scale.y}return f}
export function kirilan(f){f.kir=1;f.mesh.geometry=tam('yumurtaK');f.mesh.castShadow=false;f.mesh.rotation.set(0,Math.random()*6,0);olc(f)}
// Taneliler: örneklenmiş yığın
const TG={makarna:()=>{const g=new THREE.CylinderGeometry(.0046,.0046,.034,8,1,true);g.rotateZ(Math.PI/2);return g},pirinc:()=>new THREE.SphereGeometry(.0033,6,4).scale(1.9,.9,.9),mercimek:()=>new THREE.SphereGeometry(.0031,7,5).scale(1,.5,1),bulgur:()=>new THREE.SphereGeometry(.0032,5,4).scale(1.3,.9,1),nohut:()=>new THREE.SphereGeometry(.0052,8,6)},TM={makarna:'#e9bd62',pirinc:'#f3eedd',mercimek:'#dc7030',bulgur:'#c8964c',nohut:'#e6c88c'},TN={makarna:110,pirinc:420,mercimek:420,bulgur:420,nohut:90};
function yigin(t){const g=TG[t](),m=new THREE.MeshStandardMaterial({color:TM[t],roughness:.5,side:t==='makarna'?2:0}),q=new THREE.InstancedMesh(g,m,TN[t]),M=new THREE.Matrix4,Q=new THREE.Quaternion,E=new THREE.Euler,V=new THREE.Vector3,S=new THREE.Vector3(1,1,1);const n=TN[t];for(let i=0;i<n;i++){const k=i/n,u=i*2.39996,r=.062*Math.sqrt(((Math.sin(i*12.9898+3)*43758.5453)%1+1)%1*.96),h=(.004+.03*k*(1-(r/.072)**2))*(t==='makarna'?1:.75);E.set((Math.sin(i*7)*.5)*(t==='makarna'?.5:2),u*3,(Math.cos(i*5))*.3);V.set(Math.cos(u)*r,h,Math.sin(u)*r);q.setMatrixAt(i,M.compose(V,Q.setFromEuler(E),S))}q.receiveShadow=true;q.castShadow=false;q.frustumCulled=false;return q}
const SC=new THREE.Color;export function boyYig(f){const t=f.t,tamG=YEM[t].g;f.mesh.count=Math.max(4,Math.min(TN[t],TN[t]*f.g/tamG*.8|0));f.r=.062;f.hy=.005+.014*Math.min(1,f.g/tamG);f.ort=f.hy;const d=Math.max(f.a,f.b),c=f.mesh.material.color;c.set(TM[t]);if(t!=='mercimek')c.lerp(new THREE.Color('#f4e2b4'),Math.min(1,d)*.5);if(f.sos)c.lerp(SC.setRGB(f.sos[0],f.sos[1],f.sos[2]),f.sos[3]);if(d>1.3)c.lerp(new THREE.Color('#1c120c'),Math.min(1,(d-1.3)/.6))}
// ---- Kesme: dik düzlem n·p=d (gövde uzayı, n yatay). İki parça ya da null döner ----
export function kes(f,nx,nz,d){const g=f.mesh.geometry,p=g.attributes.position.array,n=g.attributes.normal.array,h=g.attributes.ham.array,c=g.attributes.ic.array;
  const A=[[],[],[],[]],B=[[],[],[],[]],sn=[];let va=0,vb=0;const N=p.length/3,ds=new Float32Array(N);for(let i=0;i<N;i++){let q=p[i*3]*nx+p[i*3+2]*nz-d;if(Math.abs(q)<1e-7)q=1e-7;ds[i]=q;q>0?va++:vb++}if(!va||!vb)return null;
  const ek=(D,v)=>{D[0].push(v[0],v[1],v[2]);D[1].push(v[3],v[4],v[5]);D[2].push(v[6],v[7],v[8]);D[3].push(v[9])},al=i=>[p[i*3],p[i*3+1],p[i*3+2],n[i*3],n[i*3+1],n[i*3+2],h[i*3],h[i*3+1],h[i*3+2],c[i]];
  for(let i=0;i<N;i+=3){const s=[ds[i]>0,ds[i+1]>0,ds[i+2]>0];if(s[0]===s[1]&&s[1]===s[2]){const D=s[0]?A:B;for(let k=0;k<3;k++)ek(D,al(i+k));continue}
    const t=s[0]===s[1]?2:s[1]===s[2]?0:1,a=i+t,b=i+(t+1)%3,e=i+(t+2)%3,va_=al(a),vb_=al(b),ve=al(e),ar=(x,y,q)=>x.map((w,k)=>w+(y[k]-w)*q),q1=ar(va_,vb_,ds[a]/(ds[a]-ds[b])),q2=ar(va_,ve,ds[a]/(ds[a]-ds[e]));q1[9]=q2[9]=va_[9];const D=s[t]?A:B,E=s[t]?B:A;for(const v of[va_,q1,q2])ek(D,v);for(const v of[q1,vb_,ve,q1,ve,q2])ek(E,v);sn.push(q1,q2)}
  if(!sn.length)return null;
  // Kapak: kesit ortasından yelpaze
  const o=Array(10).fill(0);for(const v of sn)for(let k=0;k<10;k++)o[k]+=v[k]/sn.length;
  for(let i=0;i<sn.length;i+=2){const a=sn[i],b=sn[i+1],ux=a[0]-o[0],uy=a[1]-o[1],uz=a[2]-o[2],wx=b[0]-o[0],wy=b[1]-o[1],wz=b[2]-o[2],kx=uy*wz-uz*wy,kz=ux*wy-uy*wx,yon=kx*nx+kz*nz;const u=yon>0?[o,a,b]:[o,b,a];
    for(const v of u){const w=v.slice();w[3]=nx;w[4]=0;w[5]=nz;w[9]=1;ek(B,w)}for(const v of[u[0],u[2],u[1]]){const w=v.slice();w[3]=-nx;w[4]=0;w[5]=-nz;w[9]=1;ek(A,w)}}
  const yap=D=>{const q=new THREE.BufferGeometry;q.setAttribute('position',new THREE.Float32BufferAttribute(D[0],3));q.setAttribute('normal',new THREE.Float32BufferAttribute(D[1],3));q.setAttribute('ham',new THREE.Float32BufferAttribute(D[2],3));q.setAttribute('ic',new THREE.Float32BufferAttribute(D[3],1));return q};
  const ga=yap(A),gb=yap(B),ha=hacim(ga),hb=hacim(gb),oran=ha/(ha+hb);if(!(oran>.012&&oran<.988)){ga.dispose();gb.dispose();return null}
  const par=(q,k)=>{q.computeBoundingBox();const b=q.boundingBox,x=(b.min.x+b.max.x)/2,z=(b.min.z+b.max.z)/2;q.translate(-x,0,-z);const kt={};for(const u in f.kat)kt[u]=f.kat[u]*k;const s=parca(f.t,f.g*k,q,{a:f.a,b:f.b,y:f.y,T:f.T,kir:f.kir,ters:f.ters,bulas:f.bulas,kat:kt,vs:f.vs,vl:f.vl,ks:1});s.ox=x;s.oz=z;return s};
  return[par(ga,oran),par(gb,1-oran)]}
export const at=f=>{f.mesh.removeFromParent();if(f.ks)f.mesh.geometry.dispose();if(f.yig){f.mesh.dispose();f.mesh.material.dispose()}};

// Bütünü hedef grama kadar böl (resimler için)
export function dogra(t,h){const L=[parca(t,YEM[t].g)];for(let i=0;i<60;i++){L.sort((a,b)=>b.g-a.g);const f=L[0];if(f.g<=h*1.3)break;const x=f.hx>=f.hz,o=f.mesh.geometry.boundingBox,m=x?(o.max.x+o.min.x)/2:(o.max.z+o.min.z)/2,r=kes(f,x?1:0,x?0:1,m);if(!r)break;L.shift();L.push(...r)}return L}
