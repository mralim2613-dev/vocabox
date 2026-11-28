# Stil kartı — Gün 04 "Tanımaq və xatırlamaq fərqlidir"

Üç istiqamət: (a) iki qapı metaforası, (b) tətbiqin öz dilində "kart + yazı xanası": görəndə tanımaq asandır, xanaya özün yazmaq çətindir, (c) danışıq səhnəsi (personaj). **Seçim: (b)** — fikrin özü (özünü yazaraq yoxla) elə bu iki elementdir; izləyici hook-da öz təcrübəsini dərhal tanıyır.

**Hook (3 kanal, 0–3 s, dil konteksti ilk kadrdan):**
- **Mətn:** yuxarıda "İNGİLİS DİLİ" nişanı + "İngiliscə sözü tanıyırsan," → "amma"da qırmızı "amma deyə bilmirsən?".
- **Səs:** "İngiliscə sözü görəndə tanıyırsan, amma danışanda yadına düşmür?"
- **Vizual:** kartda ingiliscə "suitable" → 0,6 s-də "uyğun ✓" dərhal çıxır (tanımaq asandır); "amma"da altda boş yazı xanası açılır, "su…" yazılıb qırmızı olur və silinir (xatırlamaq çətindir).

1. **Əsas fikir:** tanımaq ≠ xatırlamaq; yoxlamanı tərsinə çevir: azərbaycanca qarşılığa bax, ingiliscəsini özün yaz. Yaza bilmədin → tez-tez, yaza bildin → seyrək. İzlənən obyekt: **"suitable / uyğun; münasib" kartı** (tətbiqin real B1 kartı).
2. **Material və ritm:** tətbiqin öz UI dili — ağ yuvarlaq kartlar, xətt çərçivə, input xanası, pill nişanlar. Ritm: tanıma (dərhal ✓) → iki sütun (TANIMAQ / XATIRLAMAQ) → danışıq balonu ("This time is not ___ for me.") → kart çevrilir → yazı: səhv "sutable" ✗ / düz "suitable" ✓ → real ekranlar → "tanımaq yox, xatırlamaq".
3. **Şrift:** Inter 600/800 (brend şrifti: tətbiq system-ui, brend.md → Inter).
4. **Rənglər: yalnız brend palitrası** (`reklam/video-sablon/brend.css`, mənbə `src/styles/app.css`): fon --bg #f5f4ef + --pl işıq, kart --paper, mətn --ink, əsas --p #204e40, vurğu --y laym, səhv --red/--bad/--badb, düz --ok/--okb, altyazı --gr. Build brend yoxlamasından keçib.
5. **Yadda qalan detal:** yazı xanasında "sutable" → qırmızı ✗, sonra "suitable" → yaşıl ✓.
6. **Səs:** Abbas (eleven_v4, tək take, standart format); "sockervadd" (bomull, lo-fi), danışıqdan 14,7 dB aşağı; effektlər: klaviatura, pop, kart çevrilməsi, kağız sürüşməsi.
7. **İşlənməyənlər:** brenddən kənar rəng, "Gün N / 26", "Sabah", personaj, neon.

**Əvvəlki videolardan fərqlənən oxlar (rəng ox deyil):** material (tətbiqin UI dili, kağız/huni yox), kompozisiya (mərkəzi kart + input), imza öğə (yazı xanası ✗/✓), şrift (Inter), musiqi (lo-fi). 5 ox.
**Real ekranlar** (lokal veb versiya, Playwright 390×844 @3x, 2026-11-28): "Məşq rejimi: Yazaraq xatırla" (kart sayı olan hissə kəsilib — ümumi kart rəqəmi qaydası), kartın ön üzü, "suitable" yazılmış xana, açılmış cavab + "Yazdığın cavab uyğun gəlir. Özünü qiymətləndir." Kartın seçilməsi üçün Math.random sabitləndi (seed 9); kart və mətnlər dəyişdirilməyib.
**Uzunluq:** 46,4 s. Məhsul hissəsi ~7,5 s.
