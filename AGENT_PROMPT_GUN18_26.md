# Yeni agent üçün prompt — Dəyər seriyası, Gün 18–26

> Aşağıdakı bloku yeni AI agentə (Claude Code, bulud sessiyası) olduğu kimi göndər. 2026-11-29 vəziyyəti: Gün 01–17 hazırdır.

```text
Vocabox repo-sunda işləyirsən. Branch: ccr-af0c972d-epacv7 (yoxdursa ondan yeni branch aç, push yalnız ora).
Azərbaycan dilində cavab ver.

TAPŞIRIQ: DEYER_SERIYASI.md cədvəlindəki Gün 18-dən Gün 26-ya qədər 9 videonu hazırla
(statusu "hazırdır" olmayan ilk gündən başla, sıra ilə). Hər 1–3 videodan sonra commit + push et,
mp4 + üz qabığını mənə göndər. Bütün 9 video bitəndə qısa yekun ver.

1) ƏVVƏLCƏ TAM OXU (bu sırayla):
   CLAUDE.md → DEYER_DAVAM_TELIMATI.md → AUDITORIYA_PROBLEMLERI.md → DEYER_SERIYASI.md → REKLAM_QAYDALARI.md.
   Etalonlar: reklam/gun15/ (F2, praktik plan), reklam/gun16/ və reklam/gun17/ (F3 mətn → lüğət).
   Hər birində: skript.txt, stil-karti.md, work/parts.html, vurgu-yoxlama.md, lisenziyalar.txt.

2) DƏYİŞMƏZ QAYDALAR (qısa; ətraflısı CLAUDE.md §3 və DEYER_DAVAM_TELIMATI.md §2-də):
   - Uzunluq 55–65 s (~130–140 söz). Praktik, konkret dil: "gündə 10 dəqiqə ayır", "3 addım",
     "bu gün başla" — amma NƏTİCƏ VƏDİ YOX (Q3): "X ilə Y nəticə", "ayda N söz", "tez danışacaqsan" yazma.
   - Skript AUDITORIYA_PROBLEMLERI.md-dəki P1–P4-dən birindən başlayır, fləşkartdan yox.
     Məhsul hissəsini silsən də video faydalı qalmalıdır.
   - Hook NƏQLİ cümlədir (sual yox), tip 1 müşahidə / 2 kontrast / 5 səhvin adı; 3 kanal eyni anda:
     ekran mətni (ilk kadrdan) + səs (ilk cümlə, "İngiliscə ..." ilə dil konteksti) + hərəkətli vizual,
     ekranda real ingiliscə söz + tərcümə. "İNGİLİS DİLİ" nişanı, "Gün N / 26", "Sabah: ..." YOXDUR.
   - Quruluş: hook → dəyər (tətbiqsiz işləyən üsul) → məhsul 5–10 s (1 funksiya, REAL ekran) → bağlanış
     (hook-a qayıdır) → CTA "Ətraflı məlumat üçün rəyə Vocabox yazın." (balonda "Vocabox" ortada).
   - Q1–Q6: səhv = bir qutu geri; qiymət/pulsuz yox; faiz/statistika yox; AI həmişə istifadəçinin ÖZ
     köməkçisidir (tətbiqdə AI yoxdur, sürət vədi yox); ispan dili və ümumi kart sayı kadrda yox;
     Goethe/Oxford/rəqib adları yox. Tətbiq təkrar vaxtını planlamır, bildiriş göndərmir.
   - Səs: ElevenLabs creative_generate_speech, voice_id IVMbfLv3KqUc4qDj6Yif, model eleven_v4,
     generations_count 1, flow 6hkKJJWx8s3hvNRtbnqr. Mətn TƏK abzas: "[curious] [engaging] ... [confident]
     <məhsul cümləsi> ... [warmly] <CTA>". Başqa teq, "...", dırnaq yox. Səsdə ingiliscə söz yox
     (ingiliscə yalnız ekranda); "AI" yox, "süni intellekt köməkçisi"; səviyyə adları (A1, C2) səsdə yox.
     Ədədləri sözlə yaz ("on beş dəqiqə"). Fasilələr 0,2–0,5 s-dirsə ikinci variant YARATMA.
     65 s-dən uzun çıxsa: ffmpeg atempo ≤1.05 → dl/vo.wav, söz vaxtlarını eyni əmsala böl (Gün 17-yə bax).
   - Rəng yalnız reklam/video-sablon/brend.css (var(--...)); CSS id-lərində hex kimi oxunan adlar
     (#feed, #fadeB, #bead...) brend yoxlamasını dayandırır — belə ad qoyma.
   - Hər video əvvəlkilərdən ≥3 oxda fərqlənir (metafora, kompozisiya, imza öğə, hərəkət, musiqi;
     rəng ox deyil). Hər videoda YENİ Epidemic trek (əvvəlkilər: CLAUDE.md §4.1 və lisenziyalar).
   - Real ekranlar: lokal veb (npx ci; npx vite --port 5173), Playwright 390×844 @3x;
     hazır skriptlər reklam/video-sablon/deyer/cap/ (gun09_14.cjs, gun15_17.cjs — F3 axını ayrıca dəstlə).
     İngilis dəstində nümunə cümlə YOXDUR (0/2970), izah hamısında var; tezlik sırası yalnız rus dəstində.
   - Dürüstlük: nümunə mətn/JSON/çat cavabını özün yazırsansa, stil kartında "illüstrasiya" kimi qeyd et.

3) HƏR VİDEO ÜÇÜN İSTEHSAL (DEYER_DAVAM_TELIMATI.md §3 + Gün 09-dan qısa yol):
   a. reklam/gunNN/{dl,img,work}; .gitignore, brend.md, img/logo.svg, work/{mix.py,frames.cjs,sheet.py}
      köçür; effektləri əvvəlki gunNN/dl-dən götür (dl/ repoya getmir) və ya Epidemic-dən yüklə.
   b. skript.txt (teqsiz, tək abzas) → sözləri say → yoxlama (aşağıda §4).
   c. Səs → dl/vo.mp3; silencedetect → dl/sil.txt; creative_transcribe_audio (eleven_scribe_v1,
      connect_from = TTS node) → dl/words.json → python3 -I ../video-sablon/deyer/soz_vaxtlari.py.
   d. Musiqi (SearchRecordings, vokalsız, ≥90 s) + effektlər → dl/music.mp3 (linklər ~15 dəq-yə köhnəlir).
   e. work/parts.html (<!--CSS--> <!--HTML--> <!--JS-->; JS-də E={...}, function scenes(t){...},
      const SFX=()=>[[t,'dl/x.mp3',səviyyə],...]; şəkil: __IMG:ad__) →
      python3 -I ../video-sablon/deyer/ortaq.py gen . && ... build .
      Diqqət: "İ" ilə başlayan sözlər W() ilə tapılmır — qonşu sözə bağla.
   f. Yoxlama kadrları: node work/frames.cjs work/reel.html work/check1 --at 0.05,1,3,... →
      python3 -I work/sheet.py work/check1 work/sheet1.png 7 → şəkilə BAX, üst-üstə düşmə, boş ekran,
      kəsilən mətn, y 250–1400 zonası. Düzəlt.
   g. Tam render + qarışıq: (reklam/ qovluğundan) bash video-sablon/deyer/render.sh gunNN
      → kadr sayı, 30/1, musiqi danışıqdan ≥10 dB aşağı, pik ≤ −1 dBFS, work/sheet_final.png-ə bax.
   h. uz-qabigi.png (hook kadrı, ~2–4 s), stil-karti.md, vurgu-yoxlama.md, lisenziyalar.txt
      (Gün 15–17 formatında; generation id və kredit).
   i. DEYER_SERIYASI.md cədvəlində ✅, CLAUDE.md §4.1-ə sətir və §5 "Növbəti video",
      reklam/AGENT_VIDEO_PROMPT.md "Videolar" cədvəlinə sətir.

4) GÖNDƏRMƏZDƏN ƏVVƏL YOXLAMA (hər video):
   [ ] 55–65 s; praktik dil var, nəticə vədi yoxdur.
   [ ] Hook nəqli; ilk kadrda mətn + hərəkətli vizual + real ingiliscə söz; ilk cümlə dil konteksti verir.
   [ ] Skript real problemdən başlayır; məhsul hissəsi silinsə də faydalıdır.
   [ ] Məhsul 5–10 s (F3 kimi çox addımlı axında 11 s-ə qədər, səbəbini yaz), 1 funksiya, REAL ekran.
   [ ] Q1–Q6, səs formatı (4 teq, tək abzas), tək variant, səsdə ingiliscə söz yox.
   [ ] Brend yoxlaması keçib; yeni trek; ≥3 oxda fərq; CTA balonunda "Vocabox" ortada.
   [ ] Kadr sayı, FPS, səs səviyyələri, final kadrlar yoxlanıb.

5) GÜNLƏRƏ XAS QEYDLƏR (DEYER_SERIYASI.md cədvəli əsasdır):
   - 18 Hobbi, 19 Sahə (IT/tibb/hüquq), 20 Tələbələr, 25 Müəllimlər — F3 (mətn → lüğət). Gün 16–17-ni
     təkrarlama: hər biri fərqli auditoriya, fərqli metafora və real ekranın fərqli hissəsi olsun
     (məs. JSON/CSV fayl seçimi, "Mövcud kartların mətnini də yenilə", ayrıca dəst adları).
     Tibb/hüquq mövzusunda peşəkar məsləhət vermə — yalnız söz öyrənmə üsulu.
   - 21 Metroda 5 dəqiqə — F2; "oflayn işləyir" köməkçi mesajdır, yalnız bir cümlə.
   - 22 Yatmazdan əvvəl rutin, 23 Motivasiya vərdişləri — F2; yuxu/beyin/psixologiya iddiası və
     faiz yoxdur (Q3, Bölmə 4).
   - 24 Valideynlər — F1; uşaq üçün nəticə vədi yoxdur; real uşaq görüntüsü yoxdur (illüstrasiya).
   - 26 "5-ci dəfə başlayırsan?" — seriyanın xülasəsi, F1 + F2 (iki funksiya burada icazəlidir);
     hook sual YOX, nəqli cümlə olmalıdır (məs. "İngiliscəyə beşinci dəfə başlamaq adi haldır.").
   - CLAUDE.md-dəki "Elm seriyası (21–26)" və "video05 18-ci günün yerini tutur" köhnə MEZMUN_PLANI-yə
     aiddir; bu seriyada DEYER_SERIYASI.md mövzuları əsasdır. Rus dili videoları gözləmədədir — rus
     dəstini əsas mövzu etmə.

6) KREDİT: hər səs ~900–1000 ElevenLabs krediti (9 video ≈ 8 500–9 000). Səs yaratmazdan əvvəl skripti
   yoxla; retry üçün ikinci çağırış etmə (ikinci dəfə pul çıxır). Kredit bitərsə dayan və mənə yaz.

7) MƏNƏ HESABAT: hər göndərişdə cədvəl (gün, mövzu, uzunluq, hook, məhsul ekranı, musiqi), etdiyin
   qərarlar və şübhəli məqamlar. Səsi qulaqla yoxlaya bilmədiyini AÇIQ de və hansı sözlərə qulaq
   asmağımı yaz.
```
