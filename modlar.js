// Oyun modları ve kayıt
import {TARIF,TAR} from './tarif.js';
const kar=s=>TARIF.filter(t=>t.un>0&&t.un<=s).map(t=>t.id);
// Güne göre açılan liste: ilk n tarif, her gün bir tane daha
const acil=(L,n)=>g=>L.slice(0,Math.min(L.length,n+g-1));
const MANGAL=['mmisir','msucuk','mpatates','mkofte','mbiftek','kozsalata','mtavuk','kofteekmek','mlevrek','mkarides','msomon','karisik','mpatlican','msosis','mkusbasi'];
export const MOD={
 kariyer:{ad:'Kariyer',alt:'Sipariş yetiştir, para ve ün kazan, yeni tarif aç',tema:'normal',tip:'vardiya',L:g=>kar(K.sev),dk:7,ara:46,max:3,res:'R01'},
 serbest:{ad:'Serbest Mutfak',alt:'Süre yok, para yok. Her tarif açık, istediğini pişir',tema:'normal',tip:'serbest',res:'menemen'},
 okul:{ad:'Aşçılık Okulu',alt:'Altı ders: kesme, tava, haşlama, çorba, hamur, fırın',tema:'normal',tip:'okul',res:'sahanda'},
 pizza:{ad:'Pizzacı',alt:'Hamuru yoğur, fırına odun at, pizzaları yetiştir',tema:'pizza',tip:'vardiya',L:acil(['R02','pmantar','psucuk','pkasar','psebze','lahmacun','pzeytin','pkarides'],2),dk:6,ara:50,max:4,odun:'firin',res:'R02'},
 pastane:{ad:'Pastane',alt:'Vitrini doldur, günün etiketlerine uydur, özel siparişi kaçırma',tema:'pastane',tip:'vitrin',L:acil(['kurab','R08','sadekek','kakaokurab','cilekpankek','R09','pasta','ikikat'],3),dk:9,res:'pasta'},
 siginak:{ad:'Sığınak',alt:'Yeraltında sınırlı erzak. Üç ekibin görevini yap, herkesi doyur',tema:'siginak',tip:'siginak',L:acil(['sahanda','haslamapat','sadepilav','menemen','mercimek','domatesmak','patates','pilav','sote'],4),res:'mercimek'},
 skor:{ad:'Skor Yarışı',alt:'Bir tarif seç, en iyi ve en hızlı sen yap, rekorunu kır',tema:'skor',tip:'skor',res:'R03'},
 kis:{ad:'Kış Tatili',alt:'Dağ evinde sekiz misafir, her birinin canı başka şey çekiyor',tema:'kis',tip:'kis',res:'tarcinkurab'},
 agir:{ad:'Ağır Çekim',alt:'Zaman sen kıpırdayınca akar. Salondan atılanlardan kaç',tema:'agir',tip:'vardiya',L:g=>['sahanda','R01','R05','tost','R06','patates','mbiftek'].slice(0,3+g),dk:3.5,ara:20,max:4,agir:1,res:'R05'},
 sushi:{ad:'Sushi Bar',alt:'Pirinci haşla, noriye sar, ince dilimle',tema:'sushi',tip:'vardiya',L:acil(['sashimi','makih','makis','poke','tempura'],2),dk:7,ara:58,max:3,res:'makis'},
 mangal:{ad:'Mangal',alt:'Kömürü canlı tut, eti tam kıvamında çevir',tema:'mangal',tip:'vardiya',L:acil(MANGAL,4),hep:MANGAL,dk:6,ara:42,max:4,odun:'izgara',res:'mkofte'},
 yaris:{ad:'Yemek Yarışması',alt:'Üç tur, süre kısa, jüri acımasız',tema:'yaris',tip:'yaris',res:'levrek'}};
export const DERS=[['sahanda','Tava ve servis'],['coban','Bıçak ve doğrama'],['R01','Et pişirme ve çevirme'],['domatesmak','Haşlama ve süzme'],['R07','Blender ile çorba'],['sadekek','Hamur ve fırın']];
// Yetenekler: seviye başına etki, bedel 1-2-3 puan
export const YET={gelir:{ad:'Dolu kasa',n:'Yemek geliri',e:[10,30,50]},un:{ad:'Ünlü şef',n:'Kazanılan ün',e:[20,40,80]},bahsis:{ad:'Cömert masa',n:'Bahşiş',e:[20,45,80]},sabir:{ad:'Sabırlı misafir',n:'Bekleme süresi',e:[15,30,50]},ucuz:{ad:'Pazarlık',n:'Malzeme indirimi',e:[15,30,45]},ocak:{ad:'Güçlü ateş',n:'Isınma hızı',e:[30,60,100]},sicak:{ad:'Sıcak tabak',n:'Yemek geç soğur',e:[40,90,160]},hiz:{ad:'Çevik ayak',n:'Yürüme hızı',e:[12,24,36]}};
export const PAZ={tava3:{ad:'Üçüncü tava',n:'Aynı anda bir yemek daha',f:260},tencere3:{ad:'İkinci tencere',n:'Çorba ve makarna birlikte',f:320},tepsi2:{ad:'İkinci fırın tepsisi',n:'Fırında iki tepsi',f:220},isik:{ad:'Servis lambası',n:'Geçitteki yemek soğumaz',f:380},cicek:{ad:'Salon çiçekleri',n:'Bahşişe %10 ek',f:300}};
const AD='yemek-kayit',YENI=()=>({v:1,gun:1,para:250,xp:0,sev:1,sp:0,yet:{},paz:{},rek:{},mod:{},ders:{},skor:{},ayar:{ses:.9,hassas:1,yardim:1,kalite:0},top:0,ilk:1});
const oku=()=>{for(const a of[AD,AD+'-yedek'])try{const k=JSON.parse(localStorage.getItem(a));if(k&&k.v===1)return{...YENI(),...k,ayar:{...YENI().ayar,...k.ayar}}}catch{}return YENI()};
export const K=oku();let son='';
export function yaz(){try{const s=JSON.stringify(K);if(s===son)return;const e=localStorage.getItem(AD);if(e)localStorage.setItem(AD+'-yedek',e);localStorage.setItem(AD,s);son=s}catch{}}
export function silKayit(){const a=K.ayar;for(const k in K)delete K[k];Object.assign(K,YENI(),{ayar:a});yaz()}
export const yet=k=>{const s=K.yet[k]||0;return s?YET[k].e[s-1]/100:0};
export const esik=s=>Math.round(120*Math.pow(s,1.45));
export const unYil=()=>Math.min(5,Math.floor((K.sev-1)*.75+1));
