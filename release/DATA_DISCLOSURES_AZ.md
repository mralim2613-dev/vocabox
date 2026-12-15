# Vocabox mobil məlumat xəritəsi

15 dekabr 2026 · Formanın ilkin cavabları. Operatorun hüquqi adı, istehsal mühitinin jurnal və ehtiyat nüsxə müddətləri, dəstək məktublarının saxlanması və provayder müqavilələri təsdiq gözləyir.

| Məlumat və istifadə | Apple App Privacy | Google Play Data safety |
|---|---|---|
| İstifadəçi adı, texniki giriş ünvanı və Supabase hesab ID-si | User ID | Personal info → User IDs |
| Mövcud e-poçt hesabı ilə giriş | Email Address | Personal info → Email address |
| Fərdi dəstlər, kartlar və idxaldan saxlanmış mətn | Other User Content | App activity → Other user-generated content |
| Məşq nəticələri, son məşq vaxtı, bələdçi vəziyyəti | Product Interaction | App activity → App interactions |
| Qutu səviyyələri və məşq seçimləri | Other Usage Data | App activity → Other actions |
| Dəstəyə istifadəçinin özü göndərdiyi məktub | Customer Support və əlaqə ünvanı üçün istisna şərtlərini yoxla | Xarici poçt müştərisi və könüllü göndərişin əhatəsini yoxla |

İlk beş sətri hesabla əlaqəli, cihazdan ötürülən məlumat kimi bəyan et. Apple üçün məqsəd App Functionality, izləmə yoxdur. Google üçün giriş sahələrində Account management, kart və məşqdə App functionality seç. Şəxsi kart əlavə etmək seçimdir. Hesab üçün identifikator tələb olunur. E-poçt yalnız mövcud e-poçt girişi üçündür. Son paketdə girişsiz istifadə dairəsini yoxlayıb tələb olunan və könüllü sahələri ayır. Serverdə qalan məlumatlar müvəqqəti emal sayılmır.

## Emal və silinmə

- Qeydiyyat sorğusu Vercel üzərindən Supabase Auth-a gedir. İstifadəçi adı üçün texniki ünvan yaradılır. Şifrəni və sessiya tokenini jurnal və dəstək fayllarına daxil etmə. Silmə zamanı Vercel sessiyanı yoxlayır. İstehsal bağlantıları HTTPS istifadə edir. Yekun yığımda sınaq ünvanlarını və açıq HTTP istisnalarını yoxla.
- Supabase-də vocabox_account_state və vocabox_guides hesabla əlaqəlidir. Hesab silindikdə aktiv məlumatların silinməsi lokal sınaqda yoxlanıb. Digər cihazların oflayn surətləri, istifadəçinin ixrac etdiyi fayllar və sistemin ehtiyat nüsxələri ayrıca qalır. Çıxış hesabı silmir.
- Google üçün məlumat toplanır. Vercel və Supabase-in yalnız operatorun tapşırığı ilə xidmət göstərdiyi təsdiqlənərsə həmin emala xidmət təminatçısı istisnasını tətbiq et. IP, sorğu metadatası, region və qəza jurnallarının saxlanmasını yoxlamadan paylaşma, diaqnostika və təxmini yer cavablarını yekunlaşdırma.
- Hesabın yaradılması üsulu istifadəçi adı və şifrədir. Tətbiqdaxili silmə və internet səhifəsindən sorğu nəzərdə tutulub. E-poçtla sorğu zamanı hesab sahibliyini şifrə istəmədən yoxlayan iş prosesini, cavab müddətini və saxlanma istisnalarını təsdiqlə. Dərcdən sonra məktubun çatmasını sına.

## SDK və icazə yoxlaması

- Capacitor App tətbiqin açılışını və naviqasiyanı idarə edir. SQLite cihazdakı kartları saxlayır. WebView sessiya və seçimlər üçün istifadə edilir. Android allowBackup aktivdir. Cihaz nüsxəsinə düşən faylları və sessiyanın bərpasını real cihazda yoxla.
- Filesystem və Share ixrac faylını hazırlayır və istifadəçinin seçdiyi tətbiqə verir. Local Notifications cihazda xatırlatma planlaşdırır. Android mənbələrində INTERNET, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED və WAKE_LOCK var. SCHEDULE_EXACT_ALARM, USE_BIOMETRIC və USE_FINGERPRINT birləşmədən çıxarılır. Kamera, mikrofon, GPS, kontakt, reklam və ödəniş SDK-sı aşkarlanmadı.
- Supabase JS giriş və sinxronizasiya, Driver.js tətbiq bələdçisi üçündür. iOS PrivacyInfo.xcprivacy faylında beş növ, izləmə üçün false və fayl vaxtı üçün C617.1 göstərilib. Son Android manifestini, Xcode Privacy Report-u və bütün SDK-ların tələb olunan API səbəblərini imzalamadan əvvəl yoxla.

[Apple App Privacy](https://developer.apple.com/app-store/app-privacy-details/) · [Google Data safety](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) · [Apple hesab silmə](https://developer.apple.com/support/offering-account-deletion-in-your-app/) · [Google hesab silmə](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en)
