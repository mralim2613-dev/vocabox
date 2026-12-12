# Stil kartı — video07 "Uğursuzluq hekayəsi" (plan günü 9)

Üç istiqamət düşünüldü: (a) təqvim vərəqləri (hər il yeni başlanğıc), (b) **dairə → düz xətt** (dövr metaforu, izlənən nöqtə), (c) yalnız kinetik tipoqrafiya. **Seçim: (b).** Mətnin özü "eyni dövr"dən danışır: dairənin düz xəttə açılması "hazırlıq yox, birbaşa çalışmaq" fikrini sözsüz göstərir.

1. **Əsas fikir:** illərdir eyni dövr (qərar → üsul → plan → bir neçə həftə → dayanma), hər yeni başlanğıc daha ağır. Səbəb dil deyil, hazırlıqdır. Vocabox dairəni düz yola çevirir. Vizual izlənən obyekt **laym nöqtədir**: dairədə fırlanır, düşür, kiçilən və qalınlaşan dairədə ilişib qalır, sonra düz xətt boyu "Aç → Çalış" yolu ilə gedir və sonda "Mesaj yaz" balonuna uçur.
2. **Material və ritm:** öz-özünə çəkilən SVG dairə və 10 zəif "xəyal dairə" (10 il). Hər stansiya sözlə sinxron açılır. 13,8 s-də ("Anladım") palitra boz daş tonundan brend açıq yaşıl tonuna keçir. Sonra real ekranlar və düz xətt gəlir.
3. **Şrift:** Inter 800/700/600. Tətbiq system-ui işlədir, Inter isə ə, ğ, ı, İ, ö, ş, ü, ç hərflərini dəstəkləyir.
4. **Rənglər:** problem hissəsi boz daş (#E2DFD7 → #F2F0EB), xətt #5f5c55; həll hissəsi --pl → ağ; nöqtə --y; "çətin" sözü və üstündən xətt --red; "hazırlıq" altında --y blok; xətt, balon və pill-lər --p.
5. **Yadda qalan detal:** dairə hər "yeni başlanğıc"da kiçilir və qalınlaşır, nöqtə yavaşlayıb titrəyir. Sonra eyni nöqtə düz xətdə sərbəst yuvarlanır.
6. **Səs:** Abbas (eleven_v4, tək take, [reflective]/[hopeful]/[warmly]). Musiqi: "Fighting for You" (Trevor Kowalski), sakit, ümidli, artan ovqat. Effektlər: whoosh (dairənin çəkilməsi, pivot, kartlar), pop (stansiyalar, pill-lər), top düşməsi (nöqtə dövrdən düşür), marker (dil / Plan üstündən xətt), çıngırtı (loqo, mesaj balonu).
7. **İşlədilməyəcək:** nəticə və sürət vədi (Q3), qiymət və "pulsuz" (Q2), açıq dil siyahısı və ispan dili (Q5).

**Fərq video01–06-dan (3+ ox):** palitra (boz daş → brend, pivot ortadadır), izlənən obyekt (nöqtə), həndəsi metafor (dairə → xətt), musiqi (kinematik build), arxetip (öz-özünə çəkilən sübut).

## Hook storyboard (0–3 s), H1
```
Arxetip:           Terminal / öz-özünə çəkilən sübut (SVG dairə stroke-dashoffset ilə)
SAY  (səs):        "On ildir dil öyrənirəm."
WRITE (başlıq):    "10 il. Eyni dairə. Hər dəfə daha çətin." (7 söz, səsi sözbəsöz təkrarlamır)
SHOW (vizual):     zəif konsentrik dairələr + laym nöqtə; tünd dairə nöqtənin arxasınca öz-özünə çəkilir
Kadr 0:            başlıq tam, zəif dairələr, nöqtə dairənin başında (üz qabığı = uz-qabigi.png)
Kadr 1–14:         6-cı kadrdan dairə çəkilir, nöqtə yola düşür (crisp); hookqa: ilk hərəkət 7-ci kadrda
HIT  (≈0,2 s):     dairənin çəkilməyə başlaması
HOLD:              başlıq oxunur, idle nəfəs
BUILD (1,0–3,0 s): 10 xəyal dairə 0,2 s fasilə ilə bir-bir tündləşir (10 il)
Pivot:             hookda yoxdur; əsas pivot 13,8 s ("Anladım"): boz → brend, işıq zolağı
```
H2/H3 bu versiyada hazırlanmayıb: `hook_H2/H3` hələlik H1-i çağırır.

## Ekranlar
Real ekranlar (lokal veb versiya, Playwright 390×844 @3x): `img/lvl.png` (bu dəfə çəkilib: İngilis dili, "Dil səviyyəsi: B1", "805 uyğun kart"), `img/top.png` (video01: dil/dəst seçimi, açıq siyahı görünmür), `img/fb_right.png` ("Düz cavab · Qutu 3 → 4"), `img/fb_wrong.png` ("Səhv cavab · Qutu 3 → 2"), hər ikisi video04-dəndir.
Sxematik elementlər: dairə, stansiyalar (Qərar / Yeni üsul / Plan), nöqtə, "+1 →" / "← −1" pill-ləri (real qaydanı göstərir: düz +1, səhv −1), "A1–C2" pill-i (real filtrin diapazonu), "Aç / Çalış" xətti.
Kadrda "qurucunun öz hekayəsi" yazısı var, çünki mətni təsisçi yazıb, səs isə ElevenLabs səsidir.
