// Girdi: solda çubuk, sağda bakış; klavye ve fare de çalışır
export const G={x:0,y:0,kos:0,bx:0,by:0,tus:new Set(),kilit:1};
let c=null,b=null;const $=i=>document.getElementById(i);
const birakC=()=>{c=null;G.x=G.y=G.kos=0;$('cubuk').className='';$('topuz').style.transform=''};
export function kur(t){const k=$('cubuk'),z=$('topuz');
  let d0=null;t.addEventListener('pointerdown',e=>{if(G.kilit)return;d0={i:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};if(e.clientX<innerWidth*.45&&!c&&e.pointerType!=='mouse'&&!G.sabit){const R=58;c={id:e.pointerId,x:Math.max(R+8,e.clientX),y:Math.min(innerHeight-R-8,e.clientY)};k.style.left=c.x-R+'px';k.style.top=c.y-R+'px';k.className='var'}else if(!b)b={id:e.pointerId,x:e.clientX,y:e.clientY};try{t.setPointerCapture(e.pointerId)}catch{}});
  t.addEventListener('pointermove',e=>{if(c?.id===e.pointerId){let x=(e.clientX-c.x)/52,y=(e.clientY-c.y)/52;const l=Math.hypot(x,y);G.kos=l>1.25?1:0;if(l>1){x/=l;y/=l}G.x=l<.15?0:x;G.y=l<.15?0:y;z.style.transform=`translate(${x*36}px,${y*36}px)`;k.classList.toggle('kos',!!G.kos)}else if(b?.id===e.pointerId){G.bx+=e.clientX-b.x;G.by+=e.clientY-b.y;b.x=e.clientX;b.y=e.clientY}});
  const bi=e=>{if(d0&&d0.i===e.pointerId&&e.type==='pointerup'&&e.timeStamp-d0.t<280&&Math.hypot(e.clientX-d0.x,e.clientY-d0.y)<12)G.dokun?.(e.clientX,e.clientY);d0=null;if(c?.id===e.pointerId)birakC();if(b?.id===e.pointerId)b=null};t.addEventListener('pointerup',bi);t.addEventListener('pointercancel',bi);
  addEventListener('keydown',e=>{const q=e.key.toLowerCase();if(!e.repeat)G.bas?.(q);G.tus.add(q)});addEventListener('keyup',e=>G.tus.delete(e.key.toLowerCase()));addEventListener('blur',sifir);
  for(const o of['gesturestart','dblclick','contextmenu'])document.addEventListener(o,e=>e.preventDefault(),{passive:false})}
export function sifir(){G.tus.clear();G.bx=G.by=0;b=null;if(c)birakC()}
const T=(...a)=>a.some(k=>G.tus.has(k))?1:0;
export const yuru=()=>{const x=T('d','arrowright')-T('a','arrowleft'),y=T('s','arrowdown')-T('w','arrowup'),l=Math.hypot(x,y);return l?{x:x/l,y:y/l,k:T('shift')}:{x:G.x,y:G.y,k:G.kos}};
export const bakis=()=>{const r=[G.bx,G.by];G.bx=G.by=0;return r};
