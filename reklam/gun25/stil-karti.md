# Stil kartı — Gün 25 "Müəllimlər üçün: dərs mətnindən söz dəsti"

**Problem bucağı (AUDITORIYA_PROBLEMLERI.md):** P1 — dərsin sözləri hər il lövhəyə yenidən yazılır, şagird dəftərə köçürüb unudur; dərsdən sonra sözlər heç yerdə təkrar olunmur.

Üç istiqamət: (a) il-il üst-üstə düşən vərəqlər + cədvəl (CSV) + şagird kafelləri, (b) lövhə (Gün 20-də işlənib — rədd), (c) müəllim jurnalı. **Seçim: (a)** — "bir dəfə hazırla, hər il işlət" cədvəl faylı ilə göstərilir.

**Hook (3 kanal, 0–3 s, nəqli cümlə — tip 5 "səhvin adı"):**
- **Mətn:** ilk kadrdan "İngiliscə dərsin sözlərini / **hər il lövhəyə yenidən yazırıq.**"
- **Səs:** "İngiliscə dərsin sözlərini müəllim hər il lövhəyə yenidən yazır, şagird isə onları dəftərə köçürüb unudur."
- **Vizual:** ilk kadrdan 2024, 2025, 2026 vərəqləri üst-üstə düşür; 2026-da "environment — ətraf mühit" yenidən yazılır.

1. **Əsas fikir:** 3 addım — (1) dərsin mətnindən 10–15 vacib söz seç; (2) tərcümə, ingiliscə qısa izah və mətndəki cümlə yaz, ya da bunu öz süni intellekt köməkçindən istə və tərcümələri özün yoxla; (3) cədvəl faylı kimi saxla, dərsdən sonra şagirdlərlə paylaş. Şagird evdə təkrar edir, növbəti dərsdə 5 sözü şifahi soruşursan. Hazırlıq bir dərs üçün ~20 dəqiqə, gələn il də işə yarayır. İzlənən obyekt: **söz cədvəli (unit3.csv)**.
2. **Material və ritm:** il vərəqləri, solğun dəftər, sütun-sütun dolan cədvəl (SÖZ / TƏRCÜMƏ / İZAH / CÜMLƏ), "öz süni intellekt köməkçin → sən yoxla" çipi, laym CSV faylı, 3 şagird kafeli ("fayl ✓" → "evdə təkrar"), "növbəti dərs: 5 söz şifahi", "2026 hazırdır / 2027 yenə işə yarayır", real ekranlar, bağlanışda dolu cədvəl.
3. **Şrift:** Inter 700/800 (brend).
4. **Rənglər:** yalnız brend palitrası (brend.css): cədvəl başlığı --p, fayl --y/--yd, şagird kafelləri --pl, xəbərdarlıq --red. Build brend yoxlamasından keçib.
5. **Yadda qalan detal:** hüceyrə-hüceyrə dolan cədvəl və ondan "çoxalan" CSV faylı.
6. **Səs:** Abbas (eleven_v4, tək take, standart format); "Glimpse of a Bird" (Guto Lucena, simli ansambl), danışıqdan ≥10 dB aşağı; effektlər: whoosh, taxta, karandaş, klaviatura, pop, tik, UI klik.
7. **İşlənməyənlər:** sual hook, "İngilis dili" nişanı, nəticə vədi (qiymət/imtahan), tətbiqdə AI iddiası (AI = müəllimin öz köməkçisi, Q4), sürət vədi, brenddən kənar rəng, səsdə ingiliscə söz. "20 dəqiqə" hazırlıq vaxtı üçün praktik təxmindir, nəticə vədi deyil.

**Əvvəlki videolardan fərqlənən oxlar (rəng ox deyil):** metafora (il-il vərəqlər + cədvəl faylı), kompozisiya (geniş cədvəl + aşağıda 3 kafel), imza öğə (CSV faylı), hərəkət (hüceyrələrin dolması, faylın paylanması), musiqi (simli ansambl). 5 ox.
**Məhsul hissəsi:** F3 (mətn → lüğət), Gün 16–20-dən fərqli hissə: **"və ya fayl seç"** — CSV faylının seçilməsi və avtomatik önbaxış.
**Real ekranlar:** lokal veb, 2026-11-29: "8-ci sinif: Unit 3" dəsti yaradılıb, `unit3.csv` (type, term, translation, definition, example) "və ya fayl seç" ilə yüklənib → "5 yeni kart · 0 təkrar · 8-ci sinif: Unit 3" və önbaxış siyahısı. **Qeyd:** CSV-dəki sözlər, tərcümələr və cümlələr bizim tərəfimizdən yazılıb — **illüstrasiya** (fayl: `work/unit3.csv`). Faylın yükləndikdən sonra seçici sahədə adı görünmür (tətbiq sahəni sıfırlayır) — bu real davranışdır.
**Uzunluq:** 58.1 s. Məhsul hissəsi ~6.8 s.
