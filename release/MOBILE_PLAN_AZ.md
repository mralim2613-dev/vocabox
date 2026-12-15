# Vocabox mobil buraxılış planı

Bu plan hesab idarəetməsi daxil olmaqla son səkkiz mərhələnin koduna aiddir. Oktyabrda hazırlanmış 1.0.0 (2) paketləri həmin dəyişiklikləri əhatə etmir. Bu budaqdan avtomatik canlı yayım söndürülüb.

## 1. İkon, açılış ekranı və mağaza görüntüləri

- [x] Mobil paketdə istifadə olunan veb loqodan ikonları və banneri yarat.
- [x] Android üçün beş sıxlıqda adi, dairəvi və adaptiv ikonlar, iOS üçün şəffaflığı olmayan 1024 piksel ikon hazırla.
- [x] Açılış ekranlarında yaşıl fonu və mərkəzdəki işarəni uyğunlaşdır.
- [x] Android, iPhone və iPad üçün hərəsinə dörd ilkin görüntü hazırla.
- [x] Ölçüləri, fayl formatlarını və mobil paketlərə köçürülən resursları yoxla.

[Google Play banneri](assets/google-play-feature-1024x500.png) · [Google Play ikonu](assets/google-play-icon-512.png) · [iOS ikonu](assets/icon-1024.png)

| İlkin görüntü | Android | iPhone | iPad |
|---|---|---|---|
| Ana səhifə | [Bax](previews/android/01-study.jpg) | [Bax](previews/iphone/01-study.jpg) | [Bax](previews/ipad/01-study.jpg) |
| Dəstləri kəşf et | [Bax](previews/android/02-discover.jpg) | [Bax](previews/iphone/02-discover.jpg) | [Bax](previews/ipad/02-discover.jpg) |
| Flaşkart | [Bax](previews/android/03-flashcard.jpg) | [Bax](previews/iphone/03-flashcard.jpg) | [Bax](previews/ipad/03-flashcard.jpg) |
| Seçimli məşq | [Bax](previews/android/04-choice.jpg) | [Bax](previews/iphone/04-choice.jpg) | [Bax](previews/ipad/04-choice.jpg) |

Görüntülər Chromium-da mobil ölçülərdə, qonaq rejimində və lokal kataloqla çəkilib. Təkrar yaratmaq üçün əvvəlcə npm run assets və npm run sync əmrlərini işə salın. Python Playwright mühitində CHROMIUM_PATH dəyişənini Chromium proqramına yönləndirin və python qa/store-previews.py əmrini icra edin. Kart seçimi dəyişə bilər. npm test və npm run verify:native -- --assets yoxlamalarını təkrarlayın.

## 2. Yığım konfiqurasiyası və versiya

- [x] Mobil budaq yoxlanıldı. main budağının ab89b41 versiyası mobil tarixçəyə daxildir.
- [x] Android üçün APK və AAB, iOS üçün simulator və IPA yığım faylları yaradıldı. Git və EAS arxivində dörd faylın da olduğu yoxlanıldı.
- [x] Android üçün Java 21 hazırlığı, iOS üçün App sxemi və CocoaPods iş sahəsi seçildi. İmzalama məlumatları yalnız buraxılış profillərində istifadə olunur.
- [x] Köhnə hesab yoxlaması Supabase Auth parametrləri, mobil giriş icazələri və kataloq yoxlamaları ilə əvəz olundu. Sorğular sınaq cavabları ilə yoxlanıldı.
- [x] Versiya 1.0.0 saxlanıldı. Android versionCode və iOS buildNumber ilkin olaraq 3 seçildi. Tətbiq identifikatorları dəyişmədi.
- [ ] İmzalamadan əvvəl 3 nömrəsinin hər iki mağazada istifadəyə açıq olduğunu təsdiqlə. Lazım gəlsə, versiya fayllarını birlikdə yenilə.
- [ ] Sınaq serverinin ünvanlarını qoşduqdan sonra EAS-da sınaq profillərini işə sal. Yerli yoxlama yığım fayllarını və paketə daxil ediləcək resursları əhatə edir.

## 3. Server və məlumat bütövlüyü

- [x] Canlı Vercel buraxılışının vəziyyəti, Supabase layihəsinin açıq tətbiq açarı və iki cədvəlin hesabla əlaqələri oxuma rejimində yoxlanıldı.
- [x] Sınaq yığımlarına ayrıca server ünvanları əlavə olundu. Lokal PostgreSQL, Supabase Auth və PostgREST mühitində qeydiyyat, giriş, kataloq, dəst yükləmə və silinmə yoxlanıldı.
- [x] Android və iOS simulyasiyalarında oflayn məşq, paralel dəyişikliklərin birləşdirilməsi, ikinci hesabın təcridi və silinmədən sonrakı qeydlər yoxlanıldı. [Təkrar sınaq](../qa/services/README.md)
- [ ] Fiziki cihaz sınağından əvvəl ayrıca bulud mühitini qoş və orada real mobil şəbəkə ilə yoxla. Canlı istifadəçi bazasını sınaq üçün istifadə etmə.
- [ ] İstehsal serverinə keçidi ayrıca razılaşdır. Landing page və krossvordu bu buraxılışa daxil etmə.

## 4. Mağaza məlumatları və məxfilik

- [x] [Məlumat xəritəsi və ilkin mağaza cavabları](DATA_DISCLOSURES_AZ.md), iOS məxfilik manifesti, [mağaza mətni](STORE_LISTING_AZ.md) və [yoxlayıcı qeydləri](REVIEW_NOTES.md) yeniləndi.
- [x] Dörd [dəstək səhifəsi](support-site/DEPLOYMENT.md) hazırlandı. Mövcud keçidlər yoxlanıldı. Mobil giriş və ayarlarda məxfilik pəncərəsi sınaqdan keçirildi.
- [x] [Kataloq hesabatı](CATALOG_REVIEW_AZ.md) və [qərar siyahısı](STORE_DECISIONS_AZ.md) hazırlandı.
- [x] İlk versiya pulsuzdur. İspan dili paketi çıxarıldı. Afişaların süni intellektlə yaradıldığı sahib tərəfindən bildirildi. [Məxfilik siyasəti](https://vocaboxmd.vercel.app/privacy.html) və hesab silmə təlimatı yayımlandı.
- [ ] Hüquqi adı, saxlanma müddətlərini və yoxlayıcı girişini təsdiqlə. Yaş anketini təqdim et və ehtiyac olduqda istifadə hüquqlarını sənədləşdir.

## 5. Cihaz sınaqları
- [x] Android sınaq APK-sı yığıldı. İmza, zipalign, paket adı, icazələr və daxilindəki fayllar yoxlanıldı. [Cihaz sınaqları](DEVICE_TESTS_AZ.md)

- [x] Veb kataloqdan mobil tətbiqə keçid, URL yoxlaması, təkrar əlavə, zədələnmiş fayl və oflayn yenidən açılış simulyasiyadan keçdi.
- [x] 79 avtomatik test, beş ekran ölçüsü, qeydiyyat, sinxronizasiya, silmə və bildiriş simulyasiyası yoxlandı. Üç cihaz ölçüsü üçün 12 ilkin ekran görüntüsü yeniləndi.
- [ ] Android sınaq APK-sını və iOS development versiyasını fiziki cihazlarda yoxla. Yeniləmə zamanı mövcud kartları, təhlükəsiz ekran sahələrini, klaviaturanı, paylaşmanı və oflayn açılışı sına.
- [ ] Bildirişin kilid ekranına çatmasını, toxunma ilə açılmasını və söndürülməsini yoxla. İkon və açılış ekranına müxtəlif ekranlarda bax.
- [ ] Son interfeysdən mağaza görüntülərini yenidən çək, bloklayıcı xətaları düzəlt və yoxlamaları təkrarla.

## 6. İmzalama və son yoxlama

- [ ] Android yükləmə açarının əvvəlki versiyaya uyğunluğunu, Apple komandasını, sertifikatı və profili təsdiqlə. Məxfi açarları repozitoriyadan kənarda saxla.
- [ ] Son kod versiyasını, canlı server ünvanlarını, yığım mühitini və test nəticələrini təsdiqlə. Buraxılış üçün konkret commit seç.

Bu yoxlamalardan sonra imzalı AAB və IPA ayrıca yaradılır. Paketlərin imzaları, daxili test kanalları və mağazalara göndəriş sonrakı addımlardır.
