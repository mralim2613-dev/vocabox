# video07 — Abituriyent: "Problem qaydalarda deyil, sözlərdədir" (ingilis dili)

**Funksiyalar:** 1 (hazır dəstlər, səviyyə filtri) + 2 (Leitner qutuları). CTA = mesaj (DM).
**Müddət:** 27,47 s · 824 kadr · 1080×1920 · 30 FPS.

## Hook 0–3 s (H1)
```
Arxetip:          Maraq boşluğu → transform (imtahan mətnində tanış olmayan söz)
SAY  (səs):       "Qaydaları bilirsən."
WRITE (başlıq):   "Qrammatika ✓ / Bəs sözlər?" (4 söz, səsi təkrarlamır)
SHOW (vizual):    imtahan tipli mətn kartı: "Good teamwork is crucial for success." — qrammatika ✓, "crucial" qırmızı kəsik xətlə
Kadr 0:           başlıq + kart tam görünür (üz qabığı = uz-qabigi.png)
Kadr 1–14:        6-cı kadrda "is" üstündə ✓ (playful), 15-ci kadrda "for" üstündə ✓; qələm səsi
HIT  (0,2–0,5 s): iki ✓ işarəsi
HOLD (15–20 kadr): kartın və başlığın yüngül nəfəsi
BUILD (1,0–3,0 s): "sualı başa düşürsən"-də cavab variantları açılır
Sonra:            "söz"-də qırmızı marker + "?" möhürü + vinil cızıltısı; "dayandırır"-da kart solur və titrəyir
Pivot (6,9 s):    qırmızı ton → brend tonu, laym işıq zolağı ("Çox vaxt…")
```
H2/H3 bu videoda yığılmayıb (kod `hook_H2/H3` H1-i çağırır); test lazım olsa ayrıca yazılacaq.

## Səhnələr
| Vaxt | Səhnə | Nə görünür |
|---|---|---|
| 0–6,9 | HOOK | imtahan kartı, ✓, "crucial" + "?" |
| 6,9–10,3 | S2 | "Qrammatika ✓" sönür → "Söz bazası" laym marker; izlənən obyekt "crucial" çipi |
| 10,3–15,3 | S3 | "Bütün siniflər. Hazır dəst." — en-core dəstindən 12 real söz çipi yanlardan gəlir, **real ekrana** (İngilis dili · Əsas sözlər) yığılır |
| 15,3–18,0 | S4 | "Söz siyahım" kartı xətlənir → **real** "Məşqə başla" paneli, Dil səviyyəsi Hamısı → B2 (726 uyğun kart), "Məşqə başla" toxunuşu |
| 18,0–22,9 | S5 | 6 qutu; "✓ bildiyin" 3→4, "crucial" 3→2; **real kart** crucial (B2, "həlledici; çox vacib") → "Səhv bildim" → real "Səhv cavab · Qutu 3 → 2" (böyüdülmüş kəsik) |
| 22,9–27,5 | CTA | loqo, "Səviyyən hansıdır?" A2/B1/B2/C1, "Mesaj yaz" balonu (kağız təyyarə) |

## Seçimlər
1. Əsas fikir: qrammatika hazırdır, bir naməlum söz cavabı bağlayır → həll söz bazasıdır. Vizual üsul: imtahan mətni + fosforlu marker.
2. Material: real tətbiq ekranları (lokal veb, Playwright 390×844 @3x, Math.random toxumu ilə "crucial" kartı), tipoqrafiya, çiplər.
3. Şrift: Inter (brend şrifti yoxdur, Azərbaycan hərfləri tam).
4. Rənglər: brend.md (--p #204E40, --y laym marker, problem tonu --red #A33C3C).
5. Yadda qalan detal: eyni "crucial" sözü hook-dan CTA-ya qədər yol gedir: imtahanda ilişir, dəstə düşür, qutuda bir pillə geri qayıdır.
6. Səs: Abbas (eleven_v4, tək take), "No Ice" lo-fi hip hop (94 BPM), qələm ✓, vinil cızıltısı, yumşaq whoosh, UI klik.
7. İşlədilməyənlər: neon/şok dalğası, ilk 3 saniyədə loqo, sinif seçimi ekranı (tətbiqdə yoxdur — uydurulmayıb).

Əvvəlki videolardan fərq: imtahan-mətni metaforu, laym "marker" vurğusu, yanlardan gələn söz çipləri, lo-fi hip hop trek (əvvəlkilər pop/indie/chill).
Üç istiqamət: (a) imtahan vərəqi + marker, (b) "boş xanalar" test cədvəli, (c) yalnız real ekran gəzintisi. Seçim (a): abituriyentin real anını (mətn oxuyur, bir söz ilişir) 0-cı kadrda göstərir.

## Qeydlər
- Sxematik: imtahan kartı və cümlə, "Söz siyahım" kartı, qutu cərgəsi və tokenlər, A2–C1 çipləri. Real: dəst seçimi, Məşqə başla paneli (B2), crucial kartı, "Səhv cavab · Qutu 3 → 2".
- Ekranda 2969/726 kimi real rəqəmlər tətbiqin öz ekranıdır; reklam mətnində rəqəm yoxdur.
- "Bütün siniflər" iddiası sahibin təsdiqinə əsaslanır (2026-12-12); tətbiqdə ayrıca sinif seçimi ekranı yoxdur, ona görə göstərilmir.
