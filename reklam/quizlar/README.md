# "Təsvir hansı şəklə aiddir?" — quiz seriyası (quiz2–quiz11)

Format və stil `reklam/quiz1/sahne_plani.md`-dəki kimidir (risoqraf: kağız + mavi + flüoresan çəhrayı,
Fraunces + IBM Plex Mono + Caveat, sükutda 3-2-1, imza: açar söz xəttin altına düşür).
Hər videoda 10 sətir: hook · sual · 3 ingilis cümləsi (ilk ikisi hər iki şəklə uyğun, qərar sonuncuda) ·
"A, yoxsa B?" · geri sayım · cavab · söz — tərcümə · az. cümlə · Vocabox çağırışı.

| Quiz | Səhnə | Fərq (A / B) | Cavab | Söz |
|---|---|---|---|---|
| quiz2 | park | it ağacın arxasında / qabağında | A | behind — arxasında |
| quiz3 | mətbəx | stəkan dolu / boş | B | empty — boş |
| quiz4 | rəf | 3 kitab / 4 kitab | A | three — üç |
| quiz5 | oyuncaq otağı | top qutunun üstündə / qutuların arasında | B | between — arasında |
| quiz6 | yataq otağı | oğlan yatır / oturub oxuyur | A | sleeping — yatır |
| quiz7 | yağışlı küçə | çətir mavi / çəhrayı | B | pink — çəhrayı |
| quiz8 | bağ | ağac alçaq / hündür | A | short — alçaq |
| quiz9 | qonaq otağı | quş qəfəsin üstündə / içində | B | inside — içində |
| quiz10 | dəhliz | qapı bağlı / açıq | A | closed — bağlı |
| quiz11 | qonaq otağı | şəkil divanın yanında / yuxarısında | B | above — yuxarısında |

## Fayllar
- Mətnlər: `reklam/remotion/quizlar.json` (s1, s2, s3, cavab, söz, tərcümə, az. cümlə).
- Mühərrik: `src/quizlar/motor.tsx` (`quizYarat(cfg)`), ortaq SVG parçaları: `src/quizlar/ortaq.tsx`.
- Hər quiz: `src/quizN/Video.tsx` — yalnız səhnə (iki çap qatı), dairələr, etiketlər, zoom nöqtəsi.
- Səs: `public/quizN/` (ses.mp3, metin.txt, setirler.json, kelimeler.json). Video: `cikti/quizN.mp4`.

## Yeni quiz əlavə etmək
1. `quizlar.json`-a sətir əlavə et.
2. ElevenLabs: Abbas (IVMbfLv3KqUc4qDj6Yif), eleven_v4, 1 variant. Prompt şablonu:
   `[calm, playful quiz host, unhurried] Diqqətlə qulaq as. [pause] Təsvir hansı şəklə aiddir? [pause] S1 [pause] S2 [pause] S3 [pause] A, yoxsa B? [long pause] Cavab: X! [pause] "Söz" — tərcümə. [pause] AZ cümlə. [pause] Belə sözləri Vocabox-da kartlarla təkrar et.`
3. `node quizses.mjs quizN "<url>"` — 9 ən uzun fasiləni sətir sərhədi götürür, geri sayım üçün sükut əlavə edir.
   Çıxışdakı "hərf/s" sütununda qəribə dəyər varsa (məs. 20+ və ya 8-dən az), sərhədi ElevenLabs söz
   vaxtlarına görə `setirler.json`-da əl ilə düzəlt və `node zamanlar.mjs public/quizN` işlət (quiz7-də belə oldu).
4. `src/quizN/` yarat (index.ts + Video.tsx), `node kadr.mjs quizN --say 12 --sutun 12`, `node render.mjs quizN`.

## Qeydlər
- Söz vaxtları sükut analizi + cümlə daxilində hərf sayına görə paylamadır (quiz1-də isə ElevenLabs söz vaxtları).
- Səs xərci: 1 751 kredit (10 × 1 variant).
