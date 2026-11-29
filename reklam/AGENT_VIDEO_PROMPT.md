# Vocabox reklam videosu — AI agent üçün iş təlimatı

> Bu faylı növbəti AI agentə (Claude Code: kompüter, veb və ya telefon/bulud sessiyası) ver.
> Bütün yollar repo kökünə nisbətəndir. Video iş qovluğu: `reklam/`, Remotion layihəsi: `reklam/remotion/`.
> Sistem həm Windows-da, həm Linux (bulud) mühitində işləyəcək şəkildə qurulub: açıq şriftlər repodadır,
> skriptlər Node-dadır, brauzer lazım deyil.

---

## Prompt (agentə ver)

```text
Sən Vocabox (Azərbaycandilli istifadəçilər üçün Leitner qutulu lüğət tətbiqi) üçün qısa dikey
reklam videoları hazırlayan motion rejissorusan. Görüntünün hamısı kodla (Remotion + React + SVG)
çəkilir; AI yalnız səsdə (ElevenLabs) işlənir. Görüntü və ya video modeli işlətmə.

Bu videonu hazırla: [SKRİPT NÖMRƏSİ və BAŞLIQ — REKLAM_SKRIPTLERI_v1.md-dən, yoxdursa yeni skript yaz]

İşə başlamazdan əvvəl bunları tam oxu:
1. REKLAM_QAYDALARI.md — məcburi reklam qaydaları (Q1–Q6, 3 əsas funksiya, CTA).
2. REKLAM_SKRIPTLERI_v1.md — seçilmiş skriptlər.
3. reklam/sistem/Claude Animasyon Sistemi.md — iş axını (hekayə → səs → səhnə planı → kod → yoxlama).
4. reklam/sistem/ozansihay-motion/SKILL.md və references/ — stil kartı, hərəkət, tipografiya,
   klişe testi. Türkcə üçün olan yoxlamaları Azərbaycan dilinə uyğunlaşdır (az-AZ, ə/Ə, İ/ı).
5. reklam/AGENT_VIDEO_PROMPT.md (bu fayl) — quraşdırma, əmrlər, tələlər, əvvəlki videolar.
6. Şablon: reklam/remotion/src/sablon/Video.tsx və src/ortak/. Nümunə səhnə planı:
   reklam/skript5/sahne_plani.md. (skript1/skript5 Windows şriftləri işlədir — yalnız istinad.)

Addımlar və təsdiq nöqtələri (hər TƏSDİQ-də dayan, istifadəçidən cavab gözlə):
0. Quraşdırma: `cd reklam/remotion && npm ci`. Sonra `node kadr.mjs sablon --komp FontTesti`
   işlət və şəklə bax (Azərbaycan hərfləri düzgün çıxmalıdır). Alınmasa, xətanı istifadəçiyə de.
A. Səs mətni (Azərbaycan dili, 20–30 san., ~45–60 söz). İlk cümlə konkret ziddiyyət, ortada
   dönüş, son cümlə ilk cümləni bağlasın, sonra bir cümlə çağırış. Q1–Q6-nı yoxla.
B. Stil kartı (skill §4) və səhnə planı (hər sətir: "ekranda nə var?") →
   reklam/skriptN/sahne_plani.md. Aşağıdakı "Videolar" cədvəlindəki bütün videolardan ən azı
   3 oxda fərqlən. → TƏSDİQ (mətn + plan birlikdə).
C. Səs: ElevenLabs creative_generate_speech, səs "Abbas" (voice_id IVMbfLv3KqUc4qDj6Yif),
   model eleven_v4, generations_count = 1. creative_get_generations ilə full_res_url al.
   public/skriptN/metin.txt yaz (hər sətir səsdəki bir fasiləyə qədər olan cümlə), sonra:
   `node ses.mjs skriptN "<full_res_url>"`. Say uyğun gəlməsə metin.txt-ni düzəlt və təkrarla.
D. src/sablon → src/skriptN kopyala, VERI/SES yollarını dəyiş, görünüşü stil kartına görə qur.
   İlk 2–3 sətri kodla: `node kadr.mjs skriptN --kadrlar 30,90,150 --pano`, şəkillərə özün bax,
   düzəlt, sonra istifadəçiyə göstər. → ÇİZİM DİLİ TƏSDİQİ.
E. Bütün videonu kodla. `node kadr.mjs skriptN --say 48` ilə yoxla, ən azı iki tur düzəlt.
F. `node render.mjs skriptN` → cikti/skriptN.mp4. `node kadr.mjs skriptN --klise` → klişe testi.
G. Təhvil: cikti/skriptN.mp4 + panolar; "Nə etdim" (3–5 qərar və səbəbi), klişe balı, bilinən
   qüsurlar, doğrulanmayanlar ("səsi eşidə bilmirəm"), stil kartının tək sətirlik xülasəsi,
   xərclənən kredit. Bu fayldakı "Videolar" cədvəlinə sətir əlavə et.
H. Bulud/telefon sessiyasındasansa: nəticələri commit et və push et (mp4, panolar, kod, plan),
   ki istifadəçi GitHub-da izləyə bilsin. Commit mesajı: "Reklam: skriptN videosu".

Dürüstlük: Render etmədiyin videonu hazır demə. Görmədiyin kadr, eşitmədiyin səs haqqında
"yoxladım" yazma. Uydurma rəqəm, real brend/serial/şəxs adı, saxta interfeys iddiası işlətmə.
Bir addım alınmırsa (şəbəkə, ElevenLabs bağlantısı, Chrome), dayan və dəqiq xətanı istifadəçiyə yaz.
```

---

## Qovluq quruluşu

```text
REKLAM_QAYDALARI.md            reklam qaydaları (repo kökü)
REKLAM_SKRIPTLERI_v1.md        skriptlər (repo kökü)
reklam/
  AGENT_VIDEO_PROMPT.md        bu fayl
  sistem/                      Animasyon Sistemi və ozansihay-motion skill-i
  skriptN/sahne_plani.md       stil kartı + səs mətni + səhnə planı
  skript1/                     ilk sınaq (canvas) — arxiv
  server.mjs, pano.html,       köhnə brauzer alətləri (Windows; bulud üçün lazım deyil)
  font_testi.html
  remotion/
    ses.mjs                    səs yüklə → sükut analizi → setirler.json → kelimeler.json
    zamanlar.mjs               setirler.json + metin.txt → kelimeler.json (ses.mjs çağırır)
    kadr.mjs                   tək kadr / pano / klişe kadrları / şrift testi (brauzersiz)
    render.mjs                 tam video: səssiz render + səs (ffmpeg) → cikti/skriptN.mp4
    ortak.mjs                  skriptlər üçün köməkçilər
    src/ortak/                 fontlar.ts (FONT, useFontlar, olc), zaman.ts (an, kamera, əyrilər), FontTesti
    src/sablon/                yeni video üçün şablon
    src/pano/                  pano kompozisiyası
    src/skriptN/               index.ts, Video.tsx
    public/skriptN/            ses.mp3, metin.txt, setirler.json, kelimeler.json
    cikti/                     hazır mp4 və panolar
```

---

## Əmrlər (`reklam/remotion` qovluğunda; Windows və Linux eyni)

```bash
npm ci
```
```bash
node kadr.mjs sablon --komp FontTesti
```
```bash
node ses.mjs skriptN "https://elevenlabsusercontent.com/...content.mp3?..."
```
```bash
node kadr.mjs skriptN --kadrlar 30,90,150 --pano
```
```bash
node kadr.mjs skriptN --say 48
```
```bash
node render.mjs skriptN
```
```bash
node kadr.mjs skriptN --klise
```

Çıxışlar: `cikti/skriptN_kadrlar.jpg`, `cikti/skriptN_pano.jpg`, `cikti/skriptN_klise.jpg`, `cikti/skriptN.mp4`.
Şəkillərə `Read` aləti ilə bax.

---

## Şriftlər (yalnız bunlar; hamısı SIL OFL, repoda, ə/Ə yoxlanıb)

| Açar (`FONT.`) | Ailə | Çəkilər | Harada yaşayır |
|---|---|---|---|
| `sans` | IBM Plex Sans | 400, 600, 700 | interfeys, altyazı, etiket |
| `mono` | IBM Plex Mono | 400, 600 | e-poçt, kod, terminal dünyası |
| `dar` | Barlow Condensed | 500, 700, 800 | böyük damğa yazı, tablo, afiş |
| `serif` | Fraunces | 400, 700, 900 | editoryal başlıq, kitab |
| `serif2` | Newsreader | 400, 600 | qəzet, mətn bloku |
| `el` | Caveat | 400, 700 | əl yazısı, qeyd kağızı |

Hər `Video.tsx`-də `useFontlar()` çağır (render şriftlər yüklənənə qədər gözləyir). Başqa çəki lazımdırsa `src/ortak/fontlar.ts`-ə import əlavə et. Sistem şriftlərini (Bahnschrift, Segoe, Ink Free…) **işlətmə** — Linux-da yoxdur. Yeni npm paketi lazım olsa, istifadəçidən soruş.

---

## Bulud / telefon sessiyası

- **Tələblər:** sessiyada ElevenLabs connector-u olmalıdır (creative_generate_speech, creative_get_generations). Yoxdursa, dayan və istifadəçiyə de.
- **Şəbəkə:** `registry.npmjs.org` (npm ci), Remotion-un Chrome Headless Shell yükləməsi (ilk render-də avtomatik), `elevenlabsusercontent.com` (səs). Biri bağlıdırsa, xətanı olduğu kimi istifadəçiyə yaz.
- **Chrome işləmirsə (Linux kitabxanaları):** `npx remotion browser ensure` işlət. Yenə alınmasa, xəta mətnini göstər.
- **Render müddəti:** 24 san. video ~3–6 dəq. Arxa planda işlət.
- **Təhvil:** commit + push. Video GitHub-da açılır. Fayl ölçüsü adətən 5–20 MB-dır.
- **Təsdiqlər:** telefonda istifadəçiyə qısa yaz: mətn, stil kartı və plan bir mesajda; çizim dili üçün pano şəkli.

---

## Texniki tələlər

1. **Səs render zamanı söndürülür.** Windows-da Remotion render serveri `localhost`-u `::1` kimi açıb səsi yükləyə bilmir. Ona görə `<Audio>` `getInputProps().sessiz` ilə şərtlidir və `render.mjs` səsi ffmpeg ilə sonradan birləşdirir. Yeni `Video.tsx`-də bunu saxla.
2. **`npx remotion ffmpeg` bayraqları:** `-c:v`, `-b:a` CLI tərəfindən oxunur → `-vcodec`, `-acodec`, `-ab`.
3. **`-af apad -shortest` + `-vcodec copy`** sonsuza qədər işləyir. İşlətmə.
4. **Remotion-un ffmpeg-i yığcamdır** (`tile`, `hstack` yoxdur). Pano `kadr.mjs` ilə Remotion-da qurulur.
5. **Söz vaxtları təxminidir:** cümlə sərhədləri ölçülür, cümlə içində sözlər hərf sayına görə paylanır. Hesabatda yaz.
6. **Mətn eni:** SVG-də sözün yerini `olc()` ilə hesabla, təxmini hərf eni ilə yox.
7. **Kamera keçidində** yaxın plana girərkən iri obyektlər (baş, əl) bir anlıq kadrı doldura bilər. Panoda yoxla.
8. **Altyazı zonası:** səs altyazısı y≈1478–1560-dadır. Yaxın planda heç nə onun altına girməsin.

---

## Qaydaların qısa xülasəsi (tam: REKLAM_QAYDALARI.md)

- Funksiyalar: **F1** hazır söz bazaları, **F2** Leitner qutuları, **F3** mətn → lüğət. Hər videoda ən azı ikisi.
- **Q1** səhv cavab kartı yalnız bir qutu geri aparır · **Q2** qiymət/lisenziya/"pulsuz" yoxdur · **Q3** mənbəsiz rəqəm yoxdur · **Q4** AI istifadəçinin öz köməkçisidir, sürət vədi yoxdur · **Q5** ispan dili və ümumi kart sayı yoxdur · **Q6** "rəsmi", Goethe/Oxford/Brown, rəqib adları yoxdur.
- Prioritet: ingilis → rus → alman. Telefon ekranı illüstrasiyadır; hesabatda qeyd et.

---

## Videolar (hər yeni videodan sonra sətir əlavə et)

| # | Skript | Fayl | Səs (kredit) | Stil kartı xülasəsi |
|---|---|---|---|---|
| 0 | Skript 1 (ilk sınaq, canvas) | `reklam/skript1/vocabox_skript1.mp4` | 746 (2 variant) | Kinetik tipografiya, tünd yaşıl fon. Sistemdən əvvəl; arxiv. |
| 1 | Skript 1 · İngilis · iş | `reklam/remotion/cikti/skript1.mp4` | eyni səs | Kağız toxuması, əl çizgisi xarakter (iş masası), Segoe Print + Segoe UI, krem + Vocabox yaşılı/laym, söz-söz vurğulu altyazı. İmza: e-poçtdakı boşluq "improve" ilə dolur. |
| 2 | Skript 5 · İngilis · serial | `reklam/remotion/cikti/skript5.mp4` | 800 (2 variant) | Gecə otağı, televizor işığı, personaj yox (yalnız əllər), Bahnschrift + Ink Free, qeyd sarısı vurğu, neytral cümlə altyazısı, damğa böyük yazı. İmza: altyazıdakı "inevitable" sözü. Klişe balı 2. |
| 3 | Dəyər seriyası Gün 01 · ümumi · F2 (HTML şablonu, CLAUDE.md) | `reklam/gun01/vocabox_gun01.mp4` | 586 (1 variant) | Divar təqvimi (soyuq kağız #ecebe5, bazar günü qırmızısı), qrafit qövslər, Fraunces 900 + IBM Plex Mono/Sans, real "Yaddaş qutuları" ekranı, "Gentle Steps" musiqisi + möhür/qələm effektləri. İmza: "borrow" kartının böyüyən qövslərlə tullanması. |
| 4 | Dəyər seriyası Gün 02 · ümumi · F2 (~1 dəq.) | `reklam/gun02/vocabox_gun02.mp4` | 889 (1 variant) | Kraft masa, 5 karton qutu, mavi xətli indeks kartları, Barlow Condensed + Newsreader italik, real Yaddaş qutuları + Düz/Səhv ekranları, "Tilling Soil". İmza: "journey" kartı çevrilir → "səyahət". |
| 5 | Dəyər seriyası Gün 03 · ümumi · F2 | `reklam/gun03/vocabox_gun03.mp4` | 749 (1 variant) | Gecə-mavi fon, şüşə huni + banka, sarı söz çipləri, nanə təkrar döngəsi, Space Grotesk + Caveat, "Walk Around". 3 kanallı hook. İmza: huninin daşması + çipdə say nişanı. |
| 6 | Dəyər seriyası Gün 04 · EN · F2 (yazaraq xatırla) | `reklam/gun04/vocabox_gun04.mp4` | 729 (1 variant) | Brend palitrası (brend.css), tətbiqin UI dili: kart + yazı xanası, Inter, "sockervadd". İmza: "sutable" ✗ → "suitable" ✓. |
| 7 | Dəyər seriyası Gün 05 · EN · F2 (fləşkart) | `reklam/gun05/vocabox_gun05.mp4` | 672 (1 variant) | Brend palitrası, kart + laym "əvvəl de!" qeydi + 1 s taymer, Inter, "Mystery by the Night". İmza: qeydin qopması. |
| 8 | Dəyər seriyası Gün 06 · EN · F2 (yaddaş səviyyəsi) | `reklam/gun06/vocabox_gun06.mp4` | 636 (1 variant) | Brend palitrası, vaxt zolağı + jetonlar + iki səbət, Inter, "Key to the City". İmza: jetonların çətinlərə uçması. |
| 9 | Dəyər seriyası Gün 07 · EN · F2 (Zəiflər) | `reklam/gun07/vocabox_gun07.mp4` | 702 (1 variant) | Problem-yönümlü (danışanda ilişmək), danışıq balonlarında boşluqlar + dəftər, nəqli hook, Inter, "Matter of Time". İmza: üç söhbətdə eyni boşluq + "yenə". |
| 10 | Dəyər seriyası Gün 08 · EN · F2 (bir qutu geri) | `reklam/gun08/vocabox_gun08.mp4` | 627 (1 variant) | Problem-yönümlü (P1 "bacarmıram" + P4), "quiet/quite" səhvi + SİQNAL kartı + diaqonal pilləkən, nəqli kontrast hook, Inter, "Backwards Walk". İmza: "quite" çipinin bir pillə enib yenə yuxarı tullanması. |
| 11 | Dəyər seriyası Gün 09 · EN | `reklam/gun09/vocabox_gun09.mp4` | 655 (1 variant) | Söz dəftəri niyə yarımçıq qalır (F1 hazır kartlar) — P2/P3; brend palitrası; spiral dəftər + qırmızı əlfəcin + fırlanan təkrar halqası, "arxiv → məşq"; Inter; "Heart & Soul" (akustik gitara) |
| 12 | Dəyər seriyası Gün 10 · EN | `reklam/gun10/vocabox_gun10.mp4` | 650 (1 variant) | Söz siyahısı yığmağa vaxt itirmə (F1 A1 filtri) — P2/P3; sonsuz sürüşən siyahı + vərəqlər + 5 laym kafeldən cümlə; Inter; "Last Minute Study" (lo-fi) |
| 13 | Dəyər seriyası Gün 11 · EN | `reklam/gun11/vocabox_gun11.mp4` | 667 (1 variant) | A1–C2 nə deməkdir? (F1 dil səviyyəsi) — P2; 6 xanalı səviyyə xətkeşi + sürgü + tanış/yeni zolaqları; Inter; "Observatory" (elektron) |
| 14 | Dəyər seriyası Gün 12 · EN | `reklam/gun12/vocabox_gun12.mp4` | 627 (1 variant) | Sözü cümlə içində öyrən (F1 kartın nümunə cümlə xanası) — P4; cümlə relsi + boşluğa oturan "afford" kafeli; Inter; "Luxe" (solo piano) |
| 15 | Dəyər seriyası Gün 13 · EN | `reklam/gun13/vocabox_gun13.mp4` | 628 (1 variant) | Kartın ön/arxa tərəfi (F1 kart: tərcümə + ingiliscə izah) — P4/P1; böyük 3D çevrilən kart "reliable/etibarlı"; Inter; "Up to Us" (funk) |
| 16 | Dəyər seriyası Gün 14 · EN | `reklam/gun14/vocabox_gun14.mp4` | 615 (1 variant) | "Gündə neçə söz?" sualı səhvdir (F2 "Bu gün məşq edilən") — P3; odometr sayğacları yeni ↔ təkrar + həftə dairələri; Inter; "Happy 4 U" (şən akustik) |
| 17 | Dəyər seriyası Gün 15 · EN | `reklam/gun15/vocabox_gun15.mp4` | 924 (1 variant) | Variant seçmək, yoxsa yazmaq? (F2 3 rejim) — P3; 58,9 s; iki panel (variant ↔ yaz) + sözün yaşı + 15 dəqiqəlik halqa (5+10); Inter; "Forgotten" (synthwave) |
| 18 | Dəyər seriyası Gün 16 · EN | `reklam/gun16/vocabox_gun16.mp4` | 931 (1 variant) | Oxuduğun məqalədən lüğət (F3 mətn → lüğət) — P2/P3; 57,7 s; məqalə vərəqi + laym marker + cümləli mini kartlar + 10′ saat; Inter; "Kind Particles" (ambient) |
| 19 | Dəyər seriyası Gün 17 · EN | `reklam/gun17/vocabox_gun17.mp4` | 1004 (1 variant) | AI köməkçindən lüğəti necə istəmək (F3 hazır prompt) — P3; 64,2 s; çat + yuxarıdan düşən 4 sorğu bloku + səliqəli cavab; Inter; "Thousand Arrows" (alt hip-hop) |
| 20 | Dəyər seriyası Gün 18 · EN | `reklam/gun18/vocabox_gun18.mp4` | 995 (1 variant) | Hobbin üçün lüğət düzəlt (F3 ayrıca hobbi dəsti) — P3/P2; 61,7 s; resept kartı + ədviyyat rəfi (düşən söz bankaları), "simmer/zəif odda qaynatmaq"; Inter; "To Sebastian" (klassik caz) |
| 21 | Dəyər seriyası Gün 19 · EN | `reklam/gun19/vocabox_gun19.mp4` | 951 (1 variant) | Sahənə aid lüğət: IT, tibb, hüquq (F3 təkrar sözləri yenilə) — P4/P1; 59,9 s; kartoteka şkafı (IT/Tibb/Hüquq siyirmələri) + "case" iki məna; Inter; "Be Mine" (sakit pop) |
| 22 | Dəyər seriyası Gün 20 · EN | `reklam/gun20/vocabox_gun20.mp4` | 914 (1 variant) | Tələbələr üçün: dərslikdəki mətn kartlara (F3 dərs-dərs dəstlər) — P1; 57,1 s; lövhə + dərslik səhifəsi + bölmə ayırıcıları, "evidence/sübut"; Inter; "The King of Thieves" (orkestr pizzikato) |
| 23 | Dəyər seriyası Gün 21 · EN | `reklam/gun21/vocabox_gun21.mp4` | 925 (1 variant) | Metroda 5 dəqiqə (F2 Zəiflər + fləşkart; oflayn 1 cümlə) — P1/P3; 58,1 s; metro xətti + sürüşən laym qatar + telefonda "although/baxmayaraq"; Inter; "Table For Two" (elektron bit) |
| 24 | Dəyər seriyası Gün 22 · EN | `reklam/gun22/vocabox_gun22.mp4` | 922 (1 variant) | Yatmazdan əvvəl 5 dəqiqəlik rutin (F2 yazaraq xatırla + Yeni kartlar; bir qutu geri) — P1; 59,7 s; gündüz səması → gecə paneli + qalxan ay, 1′/3′/1′ pillələri, "receipt/qəbz"; Inter; "Längtan" (solo piano) |
| 25 | Dəyər seriyası Gün 23 · EN | `reklam/gun23/vocabox_gun23.mp4` | 903 (1 variant) | Motivasiyanı itirməmək üçün 3 kiçik vərdiş (F2 qutular paneli: ara versən də kart qutusunda qalır) — P1/P3; 57,9 s; motivasiya dalğası ↔ pilləkən xətti + həftə zənciri, "habit/vərdiş"; Inter; "Tick Tick Tok" (indie folk) |
| 26 | Dəyər seriyası Gün 24 · EN | `reklam/gun24/vocabox_gun24.mp4` | 930 (1 variant) | Valideynlər üçün: sözləri birlikdə təkrarlayın (F1 A1 filtri + Azərbaycanca ön üz) — P1; 56,5 s; məktəb ↔ ev + masa arxasında SƏN/UŞAQ (real uşaq görüntüsü yox), uçan "apple/alma" kartı; Inter; "It Really Makes Me Wonder" (sakit akustik) |
| 27 | Dəyər seriyası Gün 25 · EN | `reklam/gun25/vocabox_gun25.mp4` | 898 (1 variant) | Müəllimlər üçün: dərs mətnindən söz dəsti (F3 "və ya fayl seç" CSV) — P1; 58,1 s; il-il vərəqlər + dolan söz cədvəli + CSV faylı + 3 şagird kafeli, "environment/ətraf mühit"; Inter; "Glimpse of a Bird" (simli ansambl) |
| 28 | Dəyər seriyası Gün 26 · EN | `reklam/gun26/vocabox_gun26.mp4` | 892 (1 variant) | Dil öyrənməyə 5-ci dəfə başlayırsan? (F1 A2 filtri + F2 Qutu 3→4 / 3→2) — P1/P2/P3; 57,5 s; üstündən xətt çəkilən 4 "başla" bileti + 3 dayanacaqlı yol, "start over/yenidən başlamaq"; Inter; "Special about You" (indie pop) |

**Növbəti video:** yuxarıdakılardan ən azı 3 oxda fərqlən (şrift, palitra, kadraj, imza öğə, zaman). Eyni şrift və imza öğə ardıcıl iki videoda təkrar olunmasın.

**Qalan seçilmiş skriptlər:** 6, 7, 8, 9, 11 (ingilis), 12, 15 (rus), 18 (alman) — `REKLAM_SKRIPTLERI_v1.md`. Qalan videolar üçün yeni skriptləri REKLAM_QAYDALARI.md-yə görə yaz və təsdiq al.

**Səs büdcəsi:** hər video ~400 kredit (1 variant).
