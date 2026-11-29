# Vocabox — Dəyər məzmunu seriyası: "Söz öyrənmə üsulu" (26 gün, 26 video)

> **AI agent üçün təhvil sənədi.** Vocabox üçün **növbəti istehsal ediləcək videolar** bu seriyadır. MEZMUN_PLANI.md-dəki köhnə 26 günlük planın hazır olmayan günlərini əvəz edir.
>
> **İstifadəçi qərarları (2026-11-28) — bu sənədin digər yerlərindən üstündür:**
> - **Məzmun və skript** bu sənəddən, **texniki və vizual istehsal** isə CLAUDE.md və `reklam/video-sablon/LAYIHE_VIDEO_TELIMATI.md`-dən götürülür (HTML şablonu, Remotion yox; Epidemic musiqi + effektlər; tətbiq ekranı real).
> - **CTA (bütün seriya):** "Ətraflı məlumat üçün rəyə "Vocabox" yazın." — "Link bio-dadır" və DM əvəzinə. REKLAM_QAYDALARI §5-in DM qaydasına bu seriya üçün istisnadır.
> - **§2.3 istisnası təsdiqlənib:** məhsul hissəsində bir funksiya kifayətdir.
> - **Səs:** CLAUDE.md-dəki axınla (Abbas, eleven_v4, tək take). Musiqi danışıqdan ≥10 dB aşağı. **ElevenLabs mətni bu sənəddəki skript bloklarından olduğu kimi köçürülmür** — CLAUDE.md §3 "Səs mətni formatı" qaydasına çevrilir (tək abzas, `[curious] [engaging]` … `[confident]` … `[warmly]`, `[pause]`/çox-sözlü teq/"..."/dırnaq yox).
> - **Ekranda "Gün N / 26" nişanı və "Sabah: ..." yazısı yoxdur** (Gün 02-dən).
> - **Hook 3 kanalda (Gün 03-dən, 2026-11-28 qərarı):** 0–3 s ərzində eyni fikri üç yolla ver: (1) **mətn hook-u** — ilk kadrdan ekranda böyük, qısa yazı; (2) **səs hook-u** — ilk cümlə, aydın və konkret (ziddiyyət/sual), izahsız; (3) **vizual hook** — ilk saniyədə fikri göstərən hərəkət. Üçü eyni anda başlayır və bir-birini təkrar yox, tamamlayır. Skriptdə və stil kartında üçü ayrıca yazılır.
> - **Hook dil öyrənmə kontekstini ilk saniyədə verir (Gün 04-dən):** videonu ilk dəfə görən adam 1 saniyədə bunun **xarici dil / söz öyrənmək** barədə olduğunu anlamalıdır. Mətn hook-unda "ingilis dili" (və ya hədəf dil) və ya "söz öyrən…" ifadəsi + real xarici söz (tərcüməsi ilə) olur; səs hook-unun ilk cümləsində dil və ya "söz öyrənmək" adı çəkilir; vizual hook-da ingiliscə söz/kart görünür. Ümumi "100 söz?" kimi kontekstsiz hook yazılmır. Ayrıca "İNGİLİS DİLİ" nişanı/etiketi **qoyulmur** (2026-11-28 qərarı) — kontekst mətn hook-unun özündə və kartdakı sözdə verilir. **Hook sual cümləsi deyil, nəqli cümlədir** (2026-11-28 qərarı, Gün 07-dən) — həm mətn, həm səs hook-u; hook tipi istifadəçinin seçiminə görə.
> - **Gün 15-dən (2026-11-29 qərarı):** videolar **55–65 s** (~130–140 söz); dildə **praktik, konkret ifadələr** işlənir ("gündə 15 dəqiqə ayır", "3 addım", "bu gün başla", "10 dəqiqə çəkir") — **nəticə vədi yoxdur** (Q3 qüvvədədir: "X ilə Y nəticə", "ayda N söz", "tez danışacaqsan" yazılmır).
> - **CTA balonu:** rəy balonundakı "Vocabox" yazısı balonun **ortasında** (mətn mərkəzdən böyüyür).

> **(Orijinal qeyd)** Bu sənəd başqa bir söhbətdə hazırlanıb.
> **Necə istifadə etməli:**
> 1. Bu faylı repoya köçür, məsələn kökə `DEYER_SERIYASI.md` adı ilə.
> 2. `CLAUDE.md`-yə (yoxdursa yarat) bu sətri əlavə et: "Növbəti iş: DEYER_SERIYASI.md-dəki 26 videoluq seriya. Statusu 'hazırdır' olmayan ilk gündən davam et."
> 3. Repoda reklam qaydaları sənədi (`REKLAM_QAYDALARI.md`) və video istehsal təlimatı (`reklam/AGENT_VIDEO_PROMPT.md`) varsa, onları da oxu. Qaydalar sənədi bu sənəddən üstündür, yalnız §2.3-dəki istisna seriyaya aiddir.

---

## 0. Məhsul və məcburi qaydaların xülasəsi

**Vocabox** azərbaycandilli istifadəçilər üçün xarici dil lüğəti tətbiqidir. Sözləri Leitner qutuları ilə təkrar etdirir, hazır söz bazaları var və istifadəçiyə öz mətnindən lüğət düzəltməyə imkan verir.

**3 funksiya:**
- **F1** — hazır, səviyyəli söz bazaları (ingilis, rus, alman; CEFR A1–C2 filtri; rus dili tezlik sırası ilə).
- **F2** — Leitner qutuları (6 qutu, yeni kart 3-cü qutudan başlayır, düz cavab +1, səhv cavab −1; 3 rejim: fləşkart, yazaraq xatırla, variant seç).
- **F3** — mətn → lüğət (tətbiq hazır prompt verir; istifadəçi onu öz AI köməkçisinə göndərir və cavab olaraq gələn JSON-u tətbiqə yapışdırır; tətbiqin özündə AI yoxdur).

**Qadağan iddialar:**
- **Q1** — "səhv cavab kartı 1-ci qutuya qaytarır" yazma. Kart yalnız **bir qutu geri** gedir.
- **Q2** — qiymət, lisenziya, "ömürlük", "abunəliksiz", "pulsuz" sözlərini işlətmə.
- **Q3** — mənbəsiz rəqəm vermə: faiz, "48 saatda unudursan", "ayda X söz", sürət və nəticə vədi.
- **Q4** — "tətbiq AI ilə lüğət yaradır" və ya sürət vədi yazma. AI həmişə istifadəçinin **öz** köməkçisidir.
- **Q5** — ispan dilini reklam etmə. Ümumi kart sayı ("11 000+") yazma.
- **Q6** — "rəsmi", Goethe/Oxford/Brown kimi brend adları və rəqib adları (Duolingo, Quizlet və s.) yazma.

**Əlavə qaydalar:**
- Tətbiqdə olmayan funksiyanı vəd etmə: səs tələffüzü, streak, liderbord, bildiriş.
- CTA: "Ətraflı məlumat üçün rəyə "Vocabox" yazın." (istifadəçi qərarı, 2026-11-28). Link lazım olsa `[LINK]` yer tutucusu yaz.
- Dil prioriteti: ingilis → rus → alman.

---
## 1. Seriya nədir

Hər gün bir video. Hər video **dil öyrənmə üsulu haqqında bir faydalı fikir** verir. Məhsul (Vocabox) yalnız fikrin içində, **5–10 saniyə** görünür.

- Format: 9:16, 30–40 saniyə, Reels / TikTok / Shorts.
- Səs: ElevenLabs "Abbas" (voice_id `IVMbfLv3KqUc4qDj6Yif`), `eleven_v4`, 1 variant.
- Görüntü: Remotion + SVG, kodla çəkilir (AI görüntü və ya video modeli yoxdur).
- Fayl adları: `gunNN` (iki rəqəmli). **Faktiki quruluş (CLAUDE.md şablonu ilə):** `reklam/gunNN/` → `skript.txt`, `soz-vaxtlari.json`, `stil-karti.md`, `vurgu-yoxlama.md`, `lisenziyalar.txt`, `uz-qabigi.png`, `vocabox_gunNN.mp4`, `work/reel.src.html`, `fonts/`.

---

## 2. Dəyər məzmununun prinsipləri (hər skript bunlara uyğun yazılır)

### 2.1 Əsas qayda: əvvəl dəyər, sonra məhsul
1. **Tətbiqi heç vaxt yükləməyəcək izləyici də videodan bir işə yarayan fikir götürməlidir.** Bunu yoxlamaq üçün məhsul hissəsini (5–10 san.) zehnən sil: qalan video yenə tam və faydalıdır? Deyilsə, yenidən yaz.
2. **Bir video, bir fikir.** Siyahı, "5 məsləhət" və ya ikinci mövzu olmasın.
3. **Fikir konkret olsun:** izləyici bu gün nə edəcəyini bilməlidir ("çətin sözü tez-tez, bildiyini seyrək təkrarla"), ümumi motivasiya yox ("heç vaxt təslim olma").

### 2.2 Quruluş və vaxt (30–40 san., ~60–80 söz)
| Hissə | Vaxt | Nə edir |
|---|---|---|
| **Hook** | 0–3 san. | Hamının tanıdığı konkret ziddiyyət və ya vəziyyət. İzah yox. |
| **Dəyər** | ~3–25 san. | Niyə belə olur + nə etmək lazımdır. Ortada dönüş ("Problem səndə deyil."). Videonun ən böyük hissəsi. |
| **Məhsul** | **5–10 san.** | Fikrin təbii davamı: "Bunu Vocabox-da ... edir." Yalnız bu fikrə aid **bir** real funksiya göstərilir. |
| **Bağlanış** | 2–4 san. | Son cümlə ilk cümləni bağlayır. Sonra ən çox bir cümlə çağırış ("Link bio-dadır."). |

- Məhsul hissəsi **fikirdən sonra** gəlir, ondan əvvəl yox. Video Vocabox adı ilə açılmır.
- Məhsul cümləsi fikri "avtomatlaşdıran alət" kimi təqdim edir, yeni vəd əlavə etmir.
- ~~Seriya nişanı "Gün N / 26" və sonluqda "Sabah: ..."~~ — **Gün 02-dən etibarən YOXDUR** (istifadəçi qərarı, 2026-11-28). Videoda seriya nömrəsi və növbəti mövzu göstərilmir.

### 2.3 Seriya üçün istisna (✅ istifadəçi təsdiqləyib, 2026-11-28)
REKLAM_QAYDALARI.md Bölmə 2 hər reklamda ən azı iki funksiya tələb edir. Bu seriyada məhsul hissəsi 5–10 saniyə olduğu üçün **bir funksiya kifayətdir** (qısa story istisnası kimi). Qalan bütün qaydalar (Q1–Q6, Bölmə 4, 5, 8) olduğu kimi qüvvədədir.

### 2.4 Üsul haqqında dürüstlük (bu seriyaya xas tələlər)
- **Tətbiq təkrar vaxtını planlamır.** Tətbiqdə "Təkrar üçün vaxt məhdudiyyəti yoxdur". Qutular kartın nə qədər bildiyini göstərir, istifadəçi hansı qutunu məşq edəcəyini özü seçir. Ona görə "Vocabox sənə sözü vaxtında xatırladır", "bildiriş göndərir", "nə vaxt təkrar edəcəyini özü hesablayır" **yazma**. Vaxt aralıqları (sabah, bir neçə gün sonra) yalnız **ümumi məsləhət** kimi deyilə bilər.
- Qutu qaydası: yeni kart 3-cü qutudan başlayır, düz cavab +1, səhv cavab −1 (Q1). Qutu adları: 1 Yenidən öyrən, 2 Möhkəmləndir, 3 Neytral, 4 Yadda qalır, 5 Yaxşı bilirəm, 6 Mənimsənilmiş.
- Məşq rejimləri: fləşkart, yazaraq xatırla, variant seç. Məşq seçimi: "Zəiflər (1–2)", "Yeni kartlar", "Mənimsənilmiş (6)" və qutuya görə.
- Elm və psixologiya: üsulu **izah et**, faiz, müddət və "beynin belədir" iddiası yazma (Q3, Bölmə 4). "Unutma əyrisi", "48 saat", "X% yadda qalır", tədqiqat adları və alim adları yoxdur.
- Nümunə rəqəmlər ("on söz əzbərləyirsən") statistika deyil, vəziyyət təsviridir, icazəlidir. Nəticə vədi ("bir ayda danışacaqsan") isə qadağandır.
- Sözü nümunə kimi işlədəndə real ingilis/rus/alman sözü götür, tərcüməsi düzgün olsun.

### 2.5 Görüntü (ozansihay-motion skill-i)
- Hər video **öz dünyasını** fikrin özündən götürür (təqvim, cib, qutu, yol...). Ardıcıl iki video eyni şrifti və eyni imza öğəni təkrar etməsin, hər video əvvəlkilərdən ən azı 3 oxda fərqlənsin.
- Seriya boyunca sabit qalanlar: sonluqdakı Vocabox loqosu, Abbas səsi və **rəng palitrası** (2026-11-28 düzəlişi).
- **Rənglər həmişə layihənin brend rəngləridir** (`reklam/video-sablon/brend.css`, mənbə: `src/styles/app.css`). Fərqlənmə oxu rəng ola bilməz; fərq material/metafora, kompozisiya, hərəkət, imza öğə, şrift və musiqi ilə qurulur. `build.py` brenddən kənar #hex rəngi tapsa dayanır. Gün 01–03 bu qaydadan əvvəl hazırlanıb və brend palitrasından kənardır (səbəb: bu bənd əvvəl "sabit yalnız loqo və səs" deyirdi, `LAYIHE_VIDEO_TELIMATI.md` §3 ilə ziddiyyət təşkil edirdi).
- Vocabox ekranı sadələşdirilmiş illüstrasiyadır (real tətbiqin rəngləri, qutu adları və quruluşu ilə). Hesabatda belə qeyd olunur.

### 2.6 Hər skriptdən sonra yoxlama
REKLAM_QAYDALARI.md Bölmə 8 + bunlar:
- [ ] Məhsul hissəsini silsən, video yenə faydalıdır?
- [ ] Məhsul hissəsi 5–10 saniyədir və fikirdən sonra gəlir?
- [ ] Tək fikir var, izləyici bu gün nə edəcəyini bilir?
- [ ] Tətbiqin vaxt planlaması, bildiriş, xatırlatma etdiyi deyilmir?
- [ ] Faiz, müddət vədi, elmi iddia yoxdur?
- [ ] Son cümlə ilk cümləni bağlayır?

---

## 3. 26 mövzu və status

F1 = hazır söz bazaları, F2 = Leitner qutuları, F3 = mətn → lüğət. "Məhsul" sütunu 5–10 saniyəlik hissədə nə göstəriləcəyini deyir.

| Gün | Mövzu (başlıq) | Fikir (bir cümlə) | Məhsul | Status |
|---|---|---|---|---|
| 01 | Söz əzbərləyirsən, bir həftə sonra unudursan? | Sözlə bir dəfə görüşmək azdır, ona aralarla qayıtmaq lazımdır. | F2 | ✅ **hazırdır (reklam/gun01/vocabox_gun01.mp4)** |
| 02 | Leitner qutuları nədir? Bir dəqiqəlik izah | Kartları qutulara böl: bildiyin irəli, bilmədiyin geri. | F2 | ✅ **hazırdır (reklam/gun02/vocabox_gun02.mp4, 57,9 s)** |
| 03 | Bir gündə 100 söz niyə işləmir | Az, amma aralarla təkrar, bir dəfəlik böyük yükdən yaxşıdır. | F2 | ✅ **hazırdır (reklam/gun03/vocabox_gun03.mp4, 49,5 s)** |
| 04 | Tanımaq və xatırlamaq fərqlidir | Sözü görəndə tanımaq hələ onu deyə bilmək deyil, özünü yazaraq yoxla. | F2 (yazaraq xatırla) | ✅ **hazırdır (reklam/gun04/vocabox_gun04.mp4, 46,4 s)** |
| 05 | "Bilirəm" hissi aldada bilər | Cavaba baxmadan əvvəl özün de, sonra yoxla. | F2 (fləşkart) | ✅ **hazırdır (reklam/gun05/vocabox_gun05.mp4, 42,9 s)** |
| 06 | Bildiyin sözü təkrarlamaq vaxt itkisidir | Vaxtını bildiklərinə yox, çətinlərə ver. | F2 (Mənimsənilmiş 6) | ✅ **hazırdır (reklam/gun06/vocabox_gun06.mp4, 40,1 s)** |
| 07 | Çətin sözlərə daha çox vaxt ayır | Zəif sözləri ayrıca məşq et. | F2 (Zəiflər 1–2) | ✅ **hazırdır (reklam/gun07/vocabox_gun07.mp4, 45,2 s; problem: danışanda ilişmək)** |
| 08 | Səhv etmək niyə faydalıdır | Səhv, sözü yenidən qarşına gətirən siqnaldır. | F2 (bir qutu geri) | ✅ **hazırdır (reklam/gun08/vocabox_gun08.mp4, 40,1 s; problem: "dil öyrənə bilmirəm" + səhvdən qaçmaq)** |
| 09 | Söz dəftəri niyə yarımçıq qalır | Siyahı yığmaq öyrənmək deyil, təkrar sistemi lazımdır. | F1 | ✅ **hazırdır (reklam/gun09/vocabox_gun09.mp4, 41,8 s; problem: dəftər arxivə çevrilir)** |
| 10 | Söz siyahısı yığmağa vaxt itirmə | Ən çox işlənən sözlərdən başla. | F1 (tezlik sırası) | ✅ **hazırdır (reklam/gun10/vocabox_gun10.mp4, 42,4 s; problem: siyahı yığmaq; ingilis A1 bucağı)** |
| 11 | A1–C2 nə deməkdir? | Öz səviyyəndəki sözlərlə başla. | F1 (CEFR filtri) | ✅ **hazırdır (reklam/gun11/vocabox_gun11.mp4, 42,5 s; problem: haradan başlayım)** |
| 12 | Sözü tək yox, cümlə içində öyrən | Söz cümlədə daha aydın olur, öz cümləni qur. | F1 (nümunə cümləli kart) | ✅ **hazırdır (reklam/gun12/vocabox_gun12.mp4, 39,0 s; problem: danışanda işlədə bilməmək; öz nümunə cümlən)** |
| 13 | Kartın ön tərəfinə nə, arxasına nə yazmalı | Önə söz, arxaya məna + izah. | F1 (kart) | ✅ **hazırdır (reklam/gun13/vocabox_gun13.mp4, 41,4 s; problem: yalnız tərcümə)** |
| 14 | "Gündə neçə söz?" sualı səhvdir | Ölç: neçə yeni yox, neçə təkrar. | F2 (Bu gün məşq edilən) | ✅ **hazırdır (reklam/gun14/vocabox_gun14.mp4, 39,4 s; problem: yalnız yeni sözü saymaq)** |
| 15 | Variant seçmək, yoxsa yazmaq? | Yeni sözdə variant, tanış sözdə yazmaq. | F2 (3 rejim) | ✅ **hazırdır (reklam/gun15/vocabox_gun15.mp4, 58,9 s; praktik: gündə 15 dəq = 5 variant + 10 yazaraq)** |
| 16 | Oxuduğun məqalədən lüğət düzəlt | Bilmədiyin sözlər öz mətnindən gəlsə, yadda qalmağa səbəbi olur. | F3 | ✅ **hazırdır (reklam/gun16/vocabox_gun16.mp4, 57,7 s; praktik: 10 dəq, gündə 1 məqalə)** |
| 17 | AI köməkçindən lüğəti necə istəmək lazımdır | Dəqiq istə: söz, məna, izah, format. | F3 (hazır prompt) | ✅ **hazırdır (reklam/gun17/vocabox_gun17.mp4, 64,2 s; praktik: 4 hissəli sorğu, 5 dəq)** |
| 18 | Hobbin üçün lüğət düzəlt | Sevdiyin mövzunun sözləri daha tez lazım olur. | F3 | ✅ **hazırdır (reklam/gun18/vocabox_gun18.mp4, 61,7 s; praktik: 3 addım, həftədə 1 mətn + 15 dəq; yeni dəst dialoqu)** |
| 19 | Sahənə aid lüğət: IT, tibb, hüquq | Ümumi siyahı yox, işində işlədəcəyin sözlər. | F3 | ✅ **hazırdır (reklam/gun19/vocabox_gun19.mp4, 59,9 s; praktik: gündə 5 söz, 10 dəq; "Mövcud kartların mətnini də yenilə")** |
| 20 | Tələbələr üçün: dərslikdəki mətn kartlara | Dərsin mətnini əvvəlcədən karta çevir. | F3 | ✅ **hazırdır (reklam/gun20/vocabox_gun20.mp4, 57,1 s; praktik: dərsdən 1 gün əvvəl 10 söz, axşam 10 dəq; hər dərsə ayrıca dəst)** |
| 21 | Metroda 5 dəqiqə | Qısa boşluqlar təkrar üçün kifayətdir. | F2 (oflayn) | ✅ **hazırdır (reklam/gun21/vocabox_gun21.mp4, 58,1 s; praktik: 2 dayanacaq = 5 kart, səhər 5 + axşam 5 = 10 dəq)** |
| 22 | Yatmazdan əvvəl 5 dəqiqəlik rutin | Günü bir qısa təkrarla bağla. | F2 | ✅ **hazırdır (reklam/gun22/vocabox_gun22.mp4, 59,7 s; praktik: 1′ bax + 3′ yaz + 1′ çətin söz; hər axşam eyni vaxt)** |
| 23 | Motivasiyanı itirməmək üçün 3 kiçik vərdiş | Kiçik və hər gün, böyük və bəzən olandan yaxşıdır. | F2 | ✅ **hazırdır (reklam/gun23/vocabox_gun23.mp4, 57,9 s; praktik: işə bağla, minimum 1 kart, kağız təqvimdə işarələ; 5–10 dəq)** |
| 24 | Valideynlər üçün: sözləri birlikdə təkrarlayın | Uşaqla 5 dəqiqə kart oyunu. | F1 | ✅ **hazırdır (reklam/gun24/vocabox_gun24.mp4, 56,5 s; praktik: gündə 5 kart, 5 dəq, rollar dəyişir; uşaq üçün nəticə vədi yox)** |
| 25 | Müəllimlər üçün: dərs mətnindən söz dəsti | Dərsin sözlərini bir dəfə hazırla, şagird təkrar etsin. | F3 | ✅ **hazırdır (reklam/gun25/vocabox_gun25.mp4, 58,1 s; praktik: 3 addım, 10–15 söz, CSV faylı paylaş, hazırlıq ~20 dəq)** |
| 26 | Dil öyrənməyə 5-ci dəfə başlayırsan? | Bu dəfə başqa cür et: hazır söz + qutularla təkrar. (seriyanın xülasəsi) | F1 + F2 | ✅ **hazırdır (reklam/gun26/vocabox_gun26.mp4, 57,5 s; xülasə: hazır sözlər + hər gün 15 dəq + çətinə çox vaxt; nəqli hook)** |

**Statusu yenilə:** hər addımdan sonra bu cədvəldə statusu dəyiş (`plan təsdiqə gözləyir` → `səs hazırdır` → `çizim dili təsdiqlənib` → `hazırdır (cikti/gunNN.mp4)`). Hazır videonu `reklam/AGENT_VIDEO_PROMPT.md`-dəki "Videolar" cədvəlinə də yaz (stil kartı xülasəsi ilə, ki növbəti video ondan fərqlənsin).

---

## 4. Başqa agentlə davam etmək üçün

1. `CLAUDE.md`-ni, sonra bu sənədi oxu.
2. Cədvəldə statusu "hazırdır" olmayan ilk günü tap.
3. `reklam/gunNN/sahne_plani.md` varsa oradan davam et, yoxdursa yeni skript yaz (bu sənədin 2-ci bölməsi + REKLAM_QAYDALARI.md).
4. İstehsal addımları və təsdiq nöqtələri: `reklam/AGENT_VIDEO_PROMPT.md` (A–H).

---

# Əlavə: Gün 01 — hazır mətn, stil kartı və səhnə planı


> **Seriya:** Söz öyrənmə üsulu, Gün 1 / 26 
> **Fikir:** Sözlə bir dəfə görüşmək azdır. Ona aralarla qayıtmaq lazımdır, çətin sözə isə daha tez-tez.
> **Məhsul (5–10 san.):** F2: Leitner qutuları. Bildiyin söz irəli gedir, çətin söz geri qayıdıb yenə qarşına çıxır.
> **Auditoriya:** ümumi, ingilis dili nümunəsi ilə.
> **Status:** ✅ hazırdır — `reklam/gun01/vocabox_gun01.mp4` (38,2 s). Stil kartı: `reklam/gun01/stil-karti.md`.

---

### 1. Səs mətni (~72 söz, təxminən 34–38 san.)

```text
[warm, conversational, unhurried] Bazar ertəsi on söz əzbərləyirsən.
Bazar günü... birini də xatırlamırsan.
[pause] Problem səndə deyil.
Sən o sözlərlə cəmi bir dəfə görüşmüsən.
Söz yadda qalsın deyə, ona qayıtmaq lazımdır:
sabah, bir neçə gün sonra, bir həftə sonra.
Hər dəfə xatırlayanda, növbəti görüşü bir az uzat.
Çətin sözə isə daha tez-tez qayıt.
[confident] Vocabox-da hər sözün öz qutusu var:
bildiyin söz irəli gedir, çətin söz geri qayıdıb yenə qarşına çıxır.
[warm] Bazar ertəsi on söz. Bazar günü... hələ də yadındadır.
[friendly] Ətraflı məlumat üçün rəyə "Vocabox" yazın.
```

**Vaxt bölgüsü:** hook 0–4 san. · dəyər ~4–26 san. · **məhsul ~26–33 san. (≈7 san.)** · bağlanış və çağırış ~33–37 san.

**Yoxlama (REKLAM_QAYDALARI §8 + DEYER_SERIYASI §2.6):**
- Məhsul hissəsini silsən, video yenə də işlək məsləhət verir: "aralarla qayıt, çətin sözə tez-tez". ✔
- Q1: "geri qayıdır" deyilir, "1-ci qutuya" deyilmir. ✔ · Q2: qiymət yoxdur. ✔ · Q3: faiz, müddət vədi, elmi iddia yoxdur. "On söz" vəziyyət təsviridir. ✔ · Q4: AI yoxdur. ✔ · Q5/Q6: ispan dili, brend adı yoxdur. ✔
- Tətbiqin vaxt planladığı deyilmir. "Sabah, bir neçə gün sonra" ümumi məsləhətdir, məhsul cümləsi yalnız qutuları təsvir edir. ✔
- Son cümlə ilk cümləni bağlayır (bazar ertəsi → bazar günü). Ondan sonra bir cümlə çağırış gəlir. ✔
- Bir funksiya (F2) var, seriya istisnası §2.3-ə görə. ✔

---

### 2. Stil kartı

```
STİL KARTI
Tez:          Sözlə bir dəfə görüşmək azdır; ona aralarla qayıtmaq lazımdır.
Üsul:         Mekanizmanı çiz + sözü hadisəyə çevir. Bir həftəlik divar təqvimi; sözün
              "görüşləri" təqvimin üstündə mürəkkəb qövslər kimi çəkilir.
Material:     Sırf tipografiya + çap olunmuş divar təqvimi (uydurma, brendsiz), kiçik söz
              kartları, mürəkkəb qövslər. Sonda sadələşdirilmiş Vocabox qutular paneli.
Kadraj:       Sabit iş sahəsi: kadrın ortasında 7 sütunlu həftə zolağı. Kamera yalnız iki dəfə
              hərəkət edir: ikinci həftəyə sağa sürüşür, sonra qutular panelinə dönür.
Zaman:        30 fps. Günlər damğa kimi dəyişir (easing yox, sərt). Qövslər qələm əyrisi ilə
              çəkilir (sin in-out). Kartlar düşəndə TERK (0.7,0,0.84,0), kamera DOLLY
              (0.55,0,0.1,1). "Problem səndə deyil" anında ~1.2 san. tam durğunluq. İkili çəkiliş yox.
Şrift:        Fraunces 900 (təqvimin böyük gün rəqəmləri və iki böyük yazı) + IBM Plex Mono 400
              (kartdakı ingilis sözləri, təqvim kiçik yazıları). Səs altyazısı Plex Sans 600.
              Hamısı ə/Ə, İ/ı ilə yoxlanıb .
Palitra:      Divar təqvimi kağızı (soyuq ağ, #ecebe5), çap mürəkkəbi (#1e2124), təqvimin bazar
              günü qırmızısı (#c23a2e, yalnız bazar günü və "unudulmuş" an üçün), mürəkkəb
              qövsləri qrafit (#3a4046). Vocabox yaşılı (#204e40 / laym #d8ed9b) yalnız qutular
              panelində və sonluqda.
Toxuma:       Kağız lifləri (kadr nömrəsi ilə seed-lənən incə grain), çap mürəkkəbinin kənarında
              cüzi yayılma. Vinyet yox.
İmza öğə:     "borrow" kartının həftə boyunca böyüyən qövslərlə tullanması (B.E. → Ç.A. → C. → növbəti B.E.).
Səs:          Abbas səsi + sakit Epidemic treki (≥10 dB aşağı) + yumşaq effektlər (damğa, qələm,
              kağız). "Problem səndə deyil."-də musiqi bir anlıq susur.
İşlənməyənlər: personaj və əllər (skript1/5-də var idi), gecə otağı/TV, krem kağız + əl çizgisi,
              qeyd sarısı, söz-söz pop altyazı, mərkəzə düzülmüş başlıq, crossfade, aşağıdan
              fade-slide, bounce, telefon mockup-u.
```

**Əvvəlki videolardan fərqlənən oxlar:** şrift (Fraunces + Plex Mono, əvvəl Segoe/Bahnschrift), palitra (soyuq ağ + təqvim qırmızısı), kadraj (personaj yox, sabit təqvim zolağı), üsul (mekanizm diaqramı), imza öğə (qövslər). Cəmi 5 ox.

---

### 3. Səhnə planı (hər sətir: "bu cümlə deyiləndə ekranda nə var?")

**Tək dünya:** divar təqvimindən bir həftə zolağı (B.E. · Ç.A. · Ç. · C.A. · C. · Ş. · B.). Bazar günü sütunu qırmızı çapdadır.
**Bağlayıcı obyekt:** "borrow" kartı. Video bu kartla başlayır və bitir.
**Sabit:** sol yuxarıda kiçik nişan **"Gün 1 / 26"** (Plex Mono).

| # | Sətir (səs) | Ekranda nə var |
|---|---|---|
| 0 | "Bazar ertəsi on söz əzbərləyirsən." | Həftə zolağı. B.E. sütununa 10 kiçik söz kartı bir-bir damğa ilə düşür (borrow, although, enough, require, appear, …). Böyük rəqəm "10" Fraunces ilə B.E. üzərində. |
| 1 | "Bazar günü... birini də xatırlamırsan." | Günlər sərt kəsilmə ilə bir-bir işıqlanır (Ç.A.→B.). Hər gün bir-iki kart solub zolaqdan aşağı düşür (TERK). Qırmızı B. sütununa çatanda boşdur. Böyük yazı: **"Bazar günü: 0"**. |
| 2 | "Problem səndə deyil." | Tam durğunluq ~1.2 san. Böyük yazı sökülür. Yalnız təqvim qalır. Altyazı: cümlə. |
| 3 | "Sən o sözlərlə cəmi bir dəfə görüşmüsən." | B.E. sütununda bircə qrafit nöqtə qalır: "1 görüş". Həftənin qalan hissəsi boşdur. |
| 4 | "Söz yadda qalsın deyə, ona qayıtmaq lazımdır:" | "borrow" kartı B.E.-yə qayıdır. Nöqtədən qələmlə kiçik qövs başlayır. |
| 5 | "sabah, bir neçə gün sonra, bir həftə sonra." | Hər sözdə bir qövs: B.E.→Ç.A. (qısa), Ç.A.→C. (orta), C.→növbəti B.E. (uzun). Kamera sağa sürüşür, ikinci həftə görünür. Kart hər qövsün sonunda yerə enir. |
| 6 | "Hər dəfə xatırlayanda, növbəti görüşü bir az uzat." | Qövslərin üstündə kiçik ✓ işarələri; qövslərin hündürlüyü böyüdükcə vurğulanır. Bir an heç nə tərpənmir. |
| 7 | "Çətin sözə isə daha tez-tez qayıt." | İkinci kart "although" qırmızı-qrafitlə: hər gün qısa, sıx tullanmalar (B.E.→Ç.A.→Ç.→C.A.). |
| 8 | "Vocabox-da hər sözün öz qutusu var:" | **Məhsul başlanır (~7 san.).** Kamera dönür: həftə zolağı şaquli 6 qutuya çevrilir (sütunlar qutulara "qatlanır"). Qutu adları: 1 Yenidən öyrən … 6 Mənimsənilmiş. Vocabox yaşılı və laym burada görünür. "borrow" və "although" 3-cü qutuda (Neytral). |
| 9 | "bildiyin söz irəli gedir, çətin söz geri qayıdıb yenə qarşına çıxır." | "borrow" ✓ ilə 3→4 qalxır (+1). "although" ✗ ilə 3→2 enir (−1), sonra 2-ci qutudan yenidən kart kimi önə çıxır (yenə qarşına). |
| 10 | "Bazar ertəsi on söz. Bazar günü... hələ də yadındadır." | Qutular yenidən həftə zolağına açılır (ilk kadra qayıdış). Qırmızı B. sütununda bu dəfə kartlar dayanır. Böyük yazı: **"Bazar günü: yadındadır."** |
| 11 | "Ətraflı məlumat üçün rəyə "Vocabox" yazın." | Vocabox loqosu, rəy balonu içində "Vocabox" sözü. Kiçik yazı: **"Sabah: Leitner qutuları nədir?"** |

**Qeydlər:**
- Kartdakı sözlər real ingilis sözləridir. Tərcümə ekranda yoxdur, ona görə tərcümə xətası riski də yoxdur.
- Qutular paneli real tətbiqin quruluşunu (1–6, qutu adları, yaşıl rənglər) sadələşdirilmiş illüstrasiya kimi göstərir, real ekran yazısı deyil.
- Altyazı: neytral cümlə bloku, aşağıda (y≈1478–1560), sola yaslı. Böyük yazı eyni cümləni deyəndə altyazı gizlənir.
- Səs: Abbas, `eleven_v4`, 1 variant. Təxminən 480 simvol, ~400 kredit.


---

# Əlavə: texniki qeydlər (əvvəlki sessiyadan)

- **İstehsal üsulu:** görüntü kodla (Remotion + React + SVG) hazırlanır, səs ElevenLabs ilə yaradılır: "Abbas" (voice_id `IVMbfLv3KqUc4qDj6Yif`), `eleven_v4`, generations_count = 1. Görüntü və video modeli işlədilmir.
- **Təsdiq nöqtələri:** (1) mətn + plan, (2) ilk 2–3 kadrdan ibarət pano (çizim dili). Mətn təsdiqlənməmiş səs yaratma, çünki səs kredit xərcləyir.
- **Şriftlər:** yalnız açıq lisenziyalı və Azərbaycan hərflərini dəstəkləyən şriftlər: IBM Plex Sans/Mono, Barlow Condensed, Fraunces, Newsreader, Caveat. Sistem şriftləri (Segoe, Bahnschrift) bulud mühitində (Linux) yoxdur.
- **Bulud mühiti:** Remotion öz Chrome-unu `remotion.media`-dan yükləyə bilməyəndə hazır Chromium işlət: `renderStill/selectComposition`-a `browserExecutable`, CLI-yə isə `--browser-executable=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell` ver.
- **Əvvəlki videolar** (yeni video onlardan ən azı 3 oxda fərqlənməlidir):
  - **Skript 1:** krem kağız, əl çizgisi ilə çəkilmiş xarakter, Segoe şriftləri, söz-söz altyazı.
  - **Skript 5:** gecə otağı, televizor, Bahnschrift + Ink Free, qeyd sarısı, imza öğə "inevitable" sözü.
- **Gün 01-in statusu:** hazırdır (2026-11-28), `reklam/gun01/`. Növbəti: Gün 02.
