// Yeni sürüm varsa dosyaları tazeleyip oyunu kendi yeniler. Kayda dokunmaz, oyun sürerken yenilemez
(()=>{const AD='yemek-surum';let son=0,is=false,hazir=false;
  const yenile=()=>{if(hazir&&!self.oyunda?.()){hazir=false;location.reload()}};
  self.guncelle=async()=>{yenile();if(is||Date.now()-son<15000)return;son=Date.now();is=true;
    try{const r=await fetch('surum.json?'+son,{cache:'no-store'});if(!r.ok)return;const{v,d}=await r.json();if(localStorage.getItem(AD)===v)return;
      const L=await Promise.all(d.map(f=>fetch(f,{cache:'reload'})));if(L.some(r=>!r.ok))return;await Promise.all(L.map(r=>r.arrayBuffer()));
      localStorage.setItem(AD,v);if(localStorage.getItem(AD)===v){hazir=true;yenile()}}catch{}finally{is=false}};
  self.guncelle();document.addEventListener('visibilitychange',()=>{if(!document.hidden)self.guncelle()})})();
