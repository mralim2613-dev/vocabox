# Native cihaz sınağı

15 dekabr 2026 · Fiziki cihaz gözlənilir. Android və iOS interfeys simulyasiyaları, lokal SQLite, ayrıca Auth və PostgreSQL sınaqları keçdi.

## Android üçün ayrıca sınaq

Vocabox-1.0.0-test.apk · com.vocabox.app.devicetest · Android 7.0+ · API 36 · APK v2 sınaq imzası yoxlanıldı. ARM64 SQLCipher seqmentləri və paket 16 KB düzülüş yoxlamasından keçdi. Fiziki cihaz sınağı açıqdır.

SHA-256 `f6f60af2a1c80e74af10f5adce642ccf2111f33997200f1e0bac3aca24766571`

Təmiz, müvəqqəti layihə nüsxəsində JDK 21 və Android SDK 36 ilə aşağıdakı əmrləri icra et. Bu sınaq yığımı yalnız cihazda saxlayır, ayrıca paket adından istifadə edir və ictimai kataloqu oxuyur. Hesaba giriş və bulud yazıları bağlıdır. Adi buraxılış üçün yenidən sync etmək lazımdır.

```sh
npm ci
npm run sync
node scripts/android-device-test.mjs
cd android
bash gradlew -PvbDeviceTest=true :app:assembleDebug
```

1. Dəstlərim → Hazır dəstləri kəşf et keçidinə toxun. Kataloq sistem brauzerində açılmalıdır.
2. Dəstdə “Bax” və “Dəstlərimə əlavə et” seç. Vocabox açılanda başlıq və kart sayını yoxlayıb təsdiqlə. Təkrar cəhd zamanı ikinci nüsxə yaranmamalıdır.
3. Eyni keçidi tətbiq bağlı olanda yoxla. Sonra interneti söndür, tətbiqi bağlayıb aç və həmin dəstlə məşq et.
4. Bütün variantlarda kartlar və profil düymələri görünməlidir. Sınaq proqramının məlumatı silindikdə həmin kartlar da itir. Vacib şəxsi mətnlərdən istifadə etmə.

## Tam versiya üçün sınaqlar

Hər nəticəyə build ID-si, cihaz/OS, tarix və ekran sübutu əlavə edin. Android preview APK-sı və iOS simulator build-i EAS profillərində hazırlanıb. Fiziki iPhone sınağı üçün düzgün imzalanmış build/TestFlight lazımdır.

1. Təmiz quraşdırma: ikon, splash, ilk açılış və üç hazır dil dəsti.
2. Ekran kəsikləri və sistem çubuqları: portret/landşaft, Android gesture/3-button navigation, iPhone safe area.
3. Fləşkart, yazılı və variant rejimində tam 10 kartlıq sessiyalar; düzgün nəticə və qutu dəyişməsi.
4. Klaviatura açılıb-bağlanarkən giriş və redaktə düymələrinin əlçatan qalması.
5. Modal dialoqların açılması, bağlanması və ləğv edilməsi.
6. Şəxsi dəst/kart yaratma, dəyişmə, silmə və axtarış.
7. Native paylaşma ilə JSON ehtiyat nüsxəsini Files/Downloads-a saxlama; eyni faylı seçib bərpa etmə; Azərbaycan hərflərini yoxlama.
8. Proses bağlanıb yenidən açıldıqda məlumatların qorunması; tətbiq background/foreground keçidi.
9. Təyyarə rejimində bütün paketlənmiş lüğətlərin açılması və məşq.
10. Test hesabı ilə giriş və iki cihazda şəxsi dəst, kart, irəliləyiş və silinmələrin sinxronizasiyası.
11. Şəbəkə kəsilməsi zamanı yanlış uğur statusunun olmaması və sonra bərpa.
12. A hesabından B hesabına keçid: A-nın məlumatlarının B-yə keçməməsi.
13. Birdəfəlik sınaq hesabının silinməsi: təkrar girişin rədd edilməsi və lokal məlumatların ayrılması.
14. VoiceOver/TalkBack, böyüdülmüş şrift və zoom ilə əsas düymələr.
15. Android bundle-də yerli `.so` kitabxanası varsa 16 KB səhifə uyğunluğunun yoxlanması; Play pre-launch report və Xcode archive validation nəticələri.
