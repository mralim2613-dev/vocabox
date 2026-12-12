# Stil kartı — video07 "Filmə bugünkü səviyyənlə" (qurucu mesajı)

Üç istiqamət: (a) qurucunun "üz" kadrı + kinetik mətn, (b) **kino ekranı izlənən obyekt kimi: qaranlıq zalda başlayır, işıq yanır, altyazı sözləri bir-bir "tanış" olur**, (c) film lenti (perforasiyalı) üzərində slayd ardıcıllığı. **Seçim: (b)** — mətnin əsas fikri "bugünkü səviyyənlə filmə baxmaq" hissidir; tanış sözlərin altyazıda laym rəngə boyanması həvəsi və inamı sözsüz göstərir.

1. **Əsas fikir:** tanış söz → həvəs, başa düşülən cümlə → inam; Vocabox bunun üçün qurulub. İzlənən obyekt: kino ekranı (16:9) — hook-da tutqun, play-dən sonra işıqlanır, "Vocabox-u" sözündə kiçilib loqoya çevrilir.
2. **Material və ritm:** hook qaranlıq zal (#0a1613 → brendin tünd yaşılı), 2,0 s-də zal işığı yanır → isti krem fon (#F6F1E7) + --pl işıq. Ekranda uydurma vektor səhnə (gün batımı, təpələr, iki siluet; parallaks). Sonra real ekranlar: Məşq/dəst seçimi + A1–C2 çipləri, "Mətn → lüğət" promptu və önbaxışı, Yaddaş qutuları; CTA "Mesaj yaz" balonu.
3. **Şrift:** Inter Display 800 (başlıqlar — əvvəlki videolardan fərqli, daha sıx kino afişası hissi), Inter 700/800 (altyazı, çiplər).
4. **Rənglər:** fon: qaranlıq zal → krem; mətn --tx; vurğu --p; "tanış söz" vurğusu --y (laym); irəliləyiş xətti --yd.
5. **Yadda qalan detal:** filmin ingilis altyazısında sözlər bir-bir laym rəngə boyanır — "artıq tanışdır".
6. **Səs:** Abbas (eleven_v4, tək take); musiqi "Tumbling" (Clarence Reed) — kinematik, ümidli; effektlər: film qolu (play), whoosh (işıq, keçidlər), pop (nişanlar, ✓), chime (loqo, toxunma).
7. **İşlədilməyəcək:** real film adı/kadrı/afişası; "filmi başa düşəcəksən" kimi nəticə vədi (Q3); tətbiqdə AI olduğu iddiası (Q4) — "AI köməkçinizin yardımı ilə".

Fərq əvvəlki videolardan (3+ ox): fon (qaranlıq zaldan krem işığa pivot), izlənən obyekt (kino ekranı), şrift (Inter Display), musiqi (kinematik), struktur (qurucu hekayəsi).
Qayda qeydi: F1 (hazır dəstlər) + F3 (mətn → lüğət) + F2 (Leitner) — üçü də var. "cliffhanger" kartının 4-cü qutudan 2-ci qutuya sıçraması sxematikdir (bir neçə səhv cavabın nəticəsi kimi); "1-ci qutuya" deyilmir (Q1).

## Hook 0–3 s

```
H1 (əsas, render edilən)
Arxetip:          Paradoks + işıq dönüşü (qaranlıq zal → brend işığı) + SAY/WRITE/SHOW
SAY  (səs):       "Təsəvvür edin: xarici dildə film izləyirsiniz."
WRITE (başlıq):   "Bugünkü səviyyənlə filmə baxa bilsəydin?" (6 söz, səsi təkrarlamır)
SHOW (vizual):    tutqun kino ekranı + play düyməsi
Kadr 0:           qaranlıq fon, ağ başlıq ("filmə" laym), tutqun ekran, play düyməsi — üz qabığı
Kadr 1–14:        6-cı kadrda play sıxılır (playful) və yox olur, ekran işıqlanır, film qolu səsi
HIT  (≈0,2 s):    play → ekran yüngül "zərbə" (energetic)
HOLD (0,3–1,0 s): başlıq oxunur; idle: parallaks, nəfəs
BUILD (1,0–3,0 s): ingilis altyazısı söz-söz açılır
Pivot (2,0 s):    zal işığı yanır (işıq zolağı sürüşür), başlıq ağdan tünd yaşıla
H2 WRITE: "Film. Altyazı. Və tanış sözlər."   H3 WRITE: "Altyazıda tanış sözlər çoxalır"
(H2/H3: python3 -I work/build.py "$PWD" H2 → work/reel_H2.html; gövdə eynidir)
```
