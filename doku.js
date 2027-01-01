// Dokular: hepsi burada çizilir. Yükseklikten normal ve pürüz haritası çıkar
import * as THREE from 'three';
const H=(x,y,s)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,69069)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
// Kenarları birleşen değer gürültüsü
export const gur=(x,y,p,s=1)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),m=(a,q)=>((a%q)+q)%q,A=H(m(i,p),m(j,p),s),B=H(m(i+1,p),m(j,p),s),C=H(m(i,p),m(j+1,p),s),D=H(m(i+1,p),m(j+1,p),s);return A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v};
export const fbm=(u,v,p,o=4,s=1)=>{let a=.5,t=0,n=0;for(let i=0;i<o;i++){t+=a*gur(u*p,v*p,p,s+i);n+=a;a*=.5;p*=2}return t/n};
const tv=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
const dk=(c,sr,t)=>{const x=new THREE.CanvasTexture(c);if(sr)x.colorSpace=THREE.SRGBColorSpace;x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;if(t)x.repeat.set(t,t);return x};
// f(u,v) -> [r,g,b (0-255), yükseklik, pürüz]
export function yap(n,f,guc=2,t=1){const C=tv(n),N=tv(n),R=tv(n),q=[C,N,R].map(c=>c.getContext('2d')),d=q.map(x=>x.createImageData(n,n)),h=new Float32Array(n*n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,o=f(x/n,y/n);h[i]=o[3];d[0].data.set([o[0],o[1],o[2],255],i*4);d[2].data.set([255,o[4]*255,0,255],i*4)}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,a=(h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n])*guc*n/256,b=(h[((y+1)%n)*n+x]-h[((y+n-1)%n)*n+x])*guc*n/256,l=Math.hypot(a,b,1);d[1].data.set([(-a/l*.5+.5)*255,(b/l*.5+.5)*255,(1/l*.5+.5)*255,255],i*4)}
  q.forEach((x,i)=>x.putImageData(d[i],0,0));return{map:dk(C,1,t),normalMap:dk(N,0,t),roughnessMap:dk(R,0,t)}}
const ks=(v,a,b)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
// Karo: k adet, derz d
export const karo=(k,d,r0,r1,dz,pr)=>(u,v)=>{const a=u*k,b=v*k,i=Math.floor(a),j=Math.floor(b),x=a-i,y=b-j,e=Math.min(x,1-x,y,1-y),h=ks(e,d*.35,d*1.5),t=H(i,j,7),n=fbm(u,v,8,4,3),m=.93+t*.1+(n-.5)*.1,g=ks(e,d*.5,d);const c=r0.map((q,w)=>(q+(r1[w]-q)*n)*m);return[...c.map((q,w)=>dz[w]*(1-g)*(.8+n*.4)+q*g),h*.9+n*.05,(1-g)*.95+g*(pr+n*.22)]};
// Metro karo duvar
export const metro=(u,v)=>{const s=10,b=v*s,j=Math.floor(b),a=u*5+(j&1)*.5,i=Math.floor(a),x=a-i,y=b-j,e=Math.min(Math.min(x,1-x)*2,Math.min(y,1-y)),g=ks(e,.03,.06),h=ks(e,.02,.17),t=H(((i%5)+5)%5,j,5),n=fbm(u,v,6,4,9),m=.94+t*.07;return[(226+n*14)*m*g+150*(1-g),(222+n*14)*m*g+143*(1-g),(208+n*14)*m*g+130*(1-g),h+n*.06+t*.03,g*(.13+n*.12)+(1-g)*.9]};
export const ahsap=(r,k=1)=>(u,v)=>{const b=Math.floor(v*4*k),o=H(b,1,3),n=gur(u*3+o*3,v*26*k+gur(u*4,v*4,4,2)*3,64,5+b),f=gur(u*8,v*180,256,8),e=(v*4*k)%1,d=ks(Math.min(e,1-e),0,.03),m=(.72+n*.34+f*.1+o*.12)*(.55+.45*d);return[r[0]*m,r[1]*m,r[2]*m,d*.6+n*.2+f*.12,.5+n*.25]};
export const celik=(u,v)=>{const f=gur(u*4,v*128,128,4)*.6+gur(u*4,v*64,64,5)*.4,l=fbm(u,v,6,4,6),m=196+f*7+l*6;return[m,m+1,m+3,f*.03,.3+f*.08+ks(l,.5,.8)*.1]};
export const siva=(r)=>(u,v)=>{const n=fbm(u,v,8,5,2),m=.93+n*.12;return[r[0]*m,r[1]*m,r[2]*m,n,.9]};
export const mermer=(u,v)=>{const n=fbm(u,v,4,5,2),w=Math.abs(Math.sin((u*3+v*2)*6.283+n*9)),d=1-ks(w,0,.16)*.9,g=fbm(u,v,64,2,4),m=1-(1-ks(w,0,.2))*.16;return[(58+g*26)*m+d*16,(60+g*26)*m+d*16,(62+g*26)*m+d*15,g*.04,.16+g*.16]};
export function etiket(ad,r,w=128,h=96){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#f3ead6';x.fillRect(0,0,w,h);x.fillStyle=r;x.fillRect(0,0,w,15);x.fillRect(0,h-10,w,10);x.fillStyle='#2a211a';x.textAlign='center';x.textBaseline='middle';const s=ad.split(' ');let p=34;const F=()=>x.font=`700 ${p}px "Avenir Next","Trebuchet MS",sans-serif`;F();while(Math.max(...s.map(q=>x.measureText(q).width))>w-10&&p>10){p--;F()}p=Math.min(p,s.length>1?28:34);F();s.forEach((q,i)=>x.fillText(q,w/2,h/2+3+(i-(s.length-1)/2)*p*1.05));return dk(c,1)}
// Servis penceresinin ardındaki salon: odak dışı sıcak ışıklar
export function salon(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');let g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#1c100a');g.addColorStop(.45,'#4a2a17');g.addColorStop(.7,'#3a2013');g.addColorStop(1,'#1a0e08');x.fillStyle=g;x.fillRect(0,0,1024,512);const l=(a,b,r,k,o)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,k);q.addColorStop(.82,k);q.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=o;x.fillStyle=q;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
  x.filter='blur(9px)';for(let i=0;i<7;i++){x.globalAlpha=.75;x.fillStyle=['#7a4a2a','#5b3520','#8a5a34'][i%3];x.fillRect(40+i*145,350+(i%2)*26,110,14);x.fillStyle='#2b1810';x.fillRect(88+i*145,360+(i%2)*26,14,110)}
  for(let i=0;i<9;i++){const a=70+i*112,b=305+(i%2)*24;x.globalAlpha=.85;x.fillStyle=['#20344a','#5a2230','#3b3a2a','#6a4a30','#2b2b35'][i%5];x.beginPath();x.ellipse(a,b+42,31,46,0,0,7);x.fill();x.fillStyle=['#c99673','#e0b08c','#a06b48'][i%3];x.beginPath();x.arc(a,b-16,18,0,7);x.fill();x.fillStyle=['#2a1a12','#120d0b','#6b4526'][i%3];x.beginPath();x.arc(a,b-23,18,3.1,6.4);x.fill()}
  x.filter='none';for(let i=0;i<8;i++)l(64+i*128,120+(i%3)*16,40,'rgba(255,196,110,.9)',.5),l(64+i*128,120+(i%3)*16,17,'rgba(255,236,190,1)',.9);for(let i=0;i<46;i++)l(H(i,2,1)*1024,H(i,3,1)*300,6+H(i,4,1)*16,H(i,5,1)>.3?'rgba(255,170,80,.8)':'rgba(255,110,70,.8)',.22);x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
export function nokta(){const c=tv(64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.4,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
