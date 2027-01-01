// Misafir yorumları: sonuca göre seçilir, aynı cümle arka arkaya gelmez
const Y={
 yerde:['Bunda yerin tadı var. Karoların markasını bile söylerim.','Üç saniye kuralı restoranda geçmiyor, biliyorsun değil mi?','Köftede saç değil, paspas ipi buldum.','Yerden aldığını gördüm. Göz göze geldik.','Menüde "zeminden taze" yazmıyordu.'],
 cig:['Veteriner çağırın, bunu kurtarabiliriz.','Tabakta kıpırdadı sanki.','Bunu evde ben de pişirmeden yiyebilirdim.','Ateşe gösterdin mi, yoksa sadece anlattın mı?','Bu kadar çiğ olunca adını sormak istiyor insan.'],
 yanik:['Kömür istememiştim ama teşekkürler.','Tabağı ışığa tutunca bile bir şey görünmüyor.','İtfaiye de masa ayırtmış mıydı?','Dışı kömür, içi de kömür. En azından tutarlı.','Bunu kalem gibi kullanıp şikâyet yazacağım.'],
 tuzlu:['Denizi özlemiştim, sağ ol.','Bir bardak su. Hayır, bir kova.','Tuzluğun kapağı mı düştü, sen mi düştün?'],
 eksik:['Gerisi yolda mı geliyor?','Porsiyon mu bu, numune mi?','Tarifin yarısı sende mi kaldı?','Aradığım malzemeye şu an ulaşılamıyor.'],
 soguk:['Dondurma söylememiştim.','Bu yemek benden önce soğumuş.','Üfleyecektim, gerek kalmadı.'],
 gec:['Ben oturduğumda bu masa fidandı.','Beklerken iki dizi bitirdim.','Aç geldim, tok döndüm, yine acıktım.'],
 pis:['Mutfağı gördüm. Keşke görmeseydim.','Bu mutfağın temizlik günü hangi yıldı?','Tezgâhtaki leke bana el salladı.'],
 kirik:['Yerdeki kırıklar dekor mu?','Ayakkabımla geldim, iyi ki.','Tabak dediğin elde durur sanıyordum.'],
 kap:['Tabağa alerjin mi var?','Bunu neyin içinde getirdin öyle?'],
 kotu:['Bunu yapana değil, izin verene kızıyorum.','Annem görse seni evlat edinip yemek öğretirdi.','Bir şeyler denemişsin. Keşke denemeseydin.','Aşçıya selam söyleyin, bir daha görüşmeyelim.'],
 orta:['Yenir. Acıkınca her şey yenir.','Fena değil. Bunu iltifat say.','Kayınvalidem daha iyisini yapar, ama ona söyleme.','On üzerinden altı, o da açlığın hatırına.'],
 iyi:['Ellerine sağlık. Tabağı yalamadım ama düşündüm.','Bunu evde yapsam kimse inanmaz.','Arkadaşlara yerini söylemem, kalabalık olmasın.','Bir tabak daha, hesabı sonra konuşuruz.'],
 tam:['Kaşığı bırakamıyorum, yardım edin.','Ağladım. Soğandan değil.','Seni işe alan kişiyi işe almak istiyorum.','Sustum, çünkü ağzım dolu.','Bunu çerçeveletebilir miyiz?'],
 kacan:['Ben kalkıyorum, çorbayı torunlarım içer.','Karşıdaki tostçu bana göz kırptı.','Aşçı uyandığında haber verin.','Siparişim emekli olmuş.'],
 bekle:['Tabağın fotoğrafını göndersen de olur.','Garson, menüyü yemeye başladım.','Mutfakta biri var mı?','Karnım bir şey söylüyor, sansürledim.'],
 kazan:['Patlama da menüye dahil mi?'],
 bosVitrin:['Vitrinde cam var, başka bir şey yok.','Boşluk çok taze görünüyor.','Koku güzel, pasta nerede?'],
 uymadi:['Canım başka bir şey istiyordu.','Bakmaya geldim, bakıp gidiyorum.','Diyetteyim. En azından bu vitrinde.'],
 aldi:['Bunu eve götüreceğim. Yolda biterse suçum yok.','Bir dilim bana, bir dilim yine bana.','Kutuya koymayın, yetişmez.']};
const AD=['Nermin Hanım','Kemal Bey','Selin','Üst kattaki komşu','Muhtar','Taksici Rıza','Emekli Öğretmen','Gurme Blogcu','Halıcı Şükrü','Diş hekimi','Kuaför Aysel','Postacı'];
let son='',sa='';const sec=L=>{let s;do s=L[Math.random()*L.length|0];while(s===son&&L.length>1);return son=s};
export const kim=()=>{let a;do a=AD[Math.random()*AD.length|0];while(a===sa);return sa=a};
export const soz=k=>`${kim()}: "${sec(Y[k]||Y.orta)}"`;
// r: puanlama sonucu. En göze batan kusur konuşulur
export function yorum(r,ek={}){const n=r.not.join('|'),v=x=>n.includes(x);let k;if(ek.yerde)k='yerde';else if(r.p>=92)k='tam';else if(v('Yerde kırık'))k='kirik';else if(r.p>=86)k='iyi';else if(/çiğ(?! kal)/.test(n)&&r.pis<.6)k='cig';else if(v('yanık')||v('fazla pişmiş')&&r.pis<.6)k='yanik';else if(/Tuz fazla/.test(n))k='tuzlu';else if(r.tarif<.72)k=Math.random()<.7?'eksik':'kotu';else if(v('soğumuş'))k='soguk';else if(r.hij<.6)k='pis';else if(v('ile verilmeliydi'))k='kap';else if(r.sure<.5)k='gec';else k=r.p>=78?'iyi':r.p>=55?'orta':'kotu';
  return`${ek.ad||kim()}: "${sec(Y[k])}"`}
