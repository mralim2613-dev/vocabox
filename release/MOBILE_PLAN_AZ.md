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

- [ ] Mobil budağın dəyişikliklərini son main ilə müqayisə et. Yeni məzmun və düzəlişlərin itmədiyini yoxla.
- [ ] eas.json dörd xüsusi yığım faylına istinad edir. Bu budaqda .eas/build qovluğu yoxdur. Faylları bərpa et və ümumi build/ istisnasının onları yenidən gizlətməsinin qarşısını al.
- [ ] Köhnə nömrəli hesab yoxlamasını yeni Supabase Auth sınağı ilə əvəz et. Android və iOS sınaq profillərini yoxla.
- [ ] Tətbiq identifikatorlarını saxla. Son istifadə edilmiş nömrələri market hesabları ilə tutuşdurub Android versionCode və iOS buildNumber dəyərlərini yenilə. Hazırda hər ikisi 2-dir.

## 3. Server və məlumat bütövlüyü

- [ ] Ayrı sınaq mühitində kataloq, qeydiyyat və hesab silmə ünvanlarını, mobil giriş icazələrini və bazadakı əlaqələri yoxla. Sınaq paketinin sorğularını həmin mühitə yönləndir.
- [ ] Birdəfəlik hesabla iki cihaz arasında giriş, oflayn məşq, yenidən qoşulma, məlumatların bərpası və silinməni sına. Kataloqu yenilə və yeni dəst yüklə.
- [ ] İstehsal serverinə keçidi ayrıca razılaşdır. Landing page və krossvordu bu buraxılışa daxil etmə.

## 4. Mağaza məlumatları və məxfilik

- [ ] Faktiki məlumat axınını, icazələri və SDK-ları yoxla. App Privacy və Data safety cavablarını yenilə.
- [ ] Dəstək, məxfilik, hesab silmə və istifadə şərtləri səhifələrini yeni hesaba uyğunlaşdır. İctimai keçidləri ayrıca yoxla.
- [ ] Ödəniş modelini, dəstlər və afişalar üçün istifadə hüquqlarını, yaş reytinqini və yoxlayıcı üçün giriş təlimatını dəqiqləşdir. Giriş məlumatlarını repozitoriyaya yazma.

## 5. Cihaz sınaqları

- [ ] Android sınaq APK-sını və iOS development versiyasını fiziki cihazlarda yoxla. Yeniləmə zamanı mövcud kartları, təhlükəsiz ekran sahələrini, klaviaturanı, paylaşmanı və oflayn açılışı sına.
- [ ] Bildirişin kilid ekranına çatmasını, toxunma ilə açılmasını və söndürülməsini yoxla. İkon və açılış ekranına müxtəlif ekranlarda bax.
- [ ] Son interfeysdən mağaza görüntülərini yenidən çək, bloklayıcı xətaları düzəlt və yoxlamaları təkrarla.

## 6. İmzalama və son yoxlama

- [ ] Android yükləmə açarının əvvəlki versiyaya uyğunluğunu, Apple komandasını, sertifikatı və profili təsdiqlə. Məxfi açarları repozitoriyadan kənarda saxla.
- [ ] Son kod versiyasını, canlı server ünvanlarını, yığım mühitini və test nəticələrini təsdiqlə. Buraxılış üçün konkret commit seç.

Bu yoxlamalardan sonra imzalı AAB və IPA ayrıca yaradılır. Paketlərin imzaları, daxili test kanalları və mağazalara göndəriş sonrakı addımlardır.
