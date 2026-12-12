# Stil kartı — video07 "Film → öz lüğətin"

Üç istiqamət: (a) kino zalı → işıq dönüşü (qaranlıq problem tonu, Vocabox-da açıq brend tonu), (b) dəftər/kağız üzərində siyahı, (c) yalnız real ekranlarla izah. **Seçim: (a)**. Mətn "film izləmək yetmir" ilə başlayır. Problemi kinonun öz dünyasında (ekran, altyazı, lent) göstərmək, həlli isə işığı yandırıb real tətbiqə keçməklə göstərmək ən aydın yoldur.

1. **Əsas fikir:** filmə baxmaq məsləhətin yarısıdır. Söz axtarmaq vaxt aparır. Vocabox-da filmin sözləri bir dəst olur. **İzlənən obyekt:** altyazıdakı "reluctant" sözü. Ekranda altından xətt çəkilir → sual işarəsi ilə ekrandan qopur → film lentinin ilk kadrına düşür → real önbaxışda kart olur → 3-cü qutuya düşür.
2. **Material və ritm:** sxematik kino ekranı (kodla çəkilmiş qürub və iki siluet, uydurma altyazı), film lenti, saniyəölçən, vaxt zolağı. Sonra real ekranlar: prompt, önbaxış ("Film sözləri", 4 yeni kart), Yaddaş qutuları. Səhnə hər 1–3 s-dən bir dəyişir.
3. **Şrift:** Inter Display Black (hook və böyük başlıqlar, əvvəlki videolardan fərqli). İkinci şrift Inter 800/600-dür.
4. **Rənglər:** I hissənin fonu qaranlıq brend yaşılıdır (#0C1512 → #22423A), mətn krem rəngdədir (#F4EEDC). Vurğu laymdır (--y), problem rəngi isti qırmızıdır (#E58B76). II hissə Vocabox-un açıq fonudur (--pl → ağ), mətn --tx, düymə --p rəngindədir.
5. **Yadda qalan detal:** 0-cı kadrda ekranın yarısı qaranlıqdır ("Məsləhətin yarısı."). 2-ci saniyədə işıq dönüşü ilə ekran tam açılır.
6. **Səs:** Abbas (eleven_v4, tək take). Musiqi "sångtrast" (bomull): ümidli lo-fi, əvvəlki 6 videoda işlənməyib. Effektlər: film lingi (hook zərbəsi), pop (ikonlar və lent kadrları), whoosh (pivot, altyazının göndərilməsi), "sent" (CTA).
7. **İşlədilməyəcək:** real film adı, afişa və ya kadr (yalnız sxematik ekran); "tətbiq AI ilə lüğət yaradır" (Q4: AI istifadəçinin öz köməkçisidir); "aludə olacaqsan" kimi nəticə vədi (Q3).

**Əvvəlki videolardan fərqlənən oxlar:** qaranlıq fon və işıq dönüşü (palitra), Inter Display Black (şrift), film lenti ilə üfüqi pan (kadraj/kamera), "reluctant" izlənən obyekti, yeni trek.

## Hook 0–3 s (H1)
```
Arxetip:          Paradoks + işıq dönüşü
SAY  (səs):       "Dil öyrənmək üçün hamı eyni şeyi deyir: kinoya bax…"
WRITE (başlıq):   “Kinoya bax.” Məsləhətin yarısı.   (5 söz, səsi sözbəsöz təkrarlamır)
SHOW (vizual):    yarısı qaranlıq kino ekranı, altyazı, sonra üç məsləhətin ikonları (film, cizgi film, kitab)
Kadr 0:           qaranlıq zal; başlıq hazırdır; ekranın sağ yarısı qaranlıqdır (üz qabığı)
Kadr 1–14:        4-cü kadrda film lingi səsi, ekran titrəyir, işıq parlayır, altyazı energetic spring ilə girir
HIT  (≈0,1 s):    projektor zərbəsi
HOLD (0,5–1,0 s): idle nəfəs, işıq titrəyişi
BUILD (1,0–3,0 s): "reluctant" sözünün altından laym xətt çəkilir, 3-cü saniyədə ilk ikon
Pivot (1,85–2,35 s): qaranlıq yarı sürüşüb gedir, işıq süpürgəsi keçir, ekran tam açılır
```
H2/H3 bu versiyada hazırlanmayıb (kod `HOOKS`-da H1-ə yönləndirilir). Test lazım olsa, ayrıca yazılmalıdır.

## Qeydlər
- Söz vaxtları ElevenLabs TTS-in öz söz düzülüşündən götürülüb (ayrıca transkripsiya krediti xərclənməyib). Skriptlə söz-söz uyğunluq yoxlanıb (63/63).
- Önbaxış ekranı bu video üçün yenidən çəkilib: lokal veb versiya, 390×844 @3x, "Film sözləri" dəsti, 4 uydurma film ifadəsi. Prompt və Yaddaş qutuları ekranları video02 çəkilişindən götürülüb (real).
