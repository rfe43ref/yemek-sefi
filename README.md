# Yemek Şefi

Telefonda oynanan, birinci şahıs 3D yemek oyunu. 12 mod, 87 tarif. Bütün modeller, dokular ve sesler kodla üretilir; derleme adımı yoktur.

- Çalıştırma: klasörü bir web sunucusundan açın (`python3 -m http.server`).
- Kod değişince `surum.json` yenilenmeli: `v` dosyaların özeti, `d` dosya listesi. Açık oyun yeni sürümü görünce kendini yeniler, kayıt kalır.
- Kayıt tarayıcıda durur (`yemek-kayit`). Skor tablosu yalnız o telefondadır.
- R01-R10 gramları kullanıcının rehberinden; diğer tarifler genel ölçülerden uyarlandı. Pişme süreleri oyun için kısaltıldı.
- three.js: `vendor/` (MIT lisansı).
