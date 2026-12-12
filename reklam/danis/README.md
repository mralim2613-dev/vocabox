# "Hansı şəkildən danışıram?" — 5 video

İstinad: istifadəçinin göndərdiyi video (ofisiant, ~22 s). Səsi bu mühitdə mətnə çevirmək mümkün olmadı, ona görə ssenari faylın adından (transkriptin əvvəli) və kadrlardan çıxarıldı:
diktor ingiliscə "In the picture, I can see…" ilə başlayıb bir şəkli 5 cümlə ilə təsvir edir, ekranda iki oxşar şəkil var, cavab videoda açılmır.

## Format (hər video ~26–29 s, 1080×1920)
1. Başlıq: **Hansı şəkildən danışıram?**, A və B şəkilləri, 5 hissəli irəliləmə xətti.
2. Daniel (ingilis diktor) 5 cümlə deyir, altda ingiliscə altyazı gedir.
3. Abbas (az): "A, yoxsa B?" → 3-2-1 → "Cavabını şərhlərdə yaz." → "Belə sözləri Vocabox-da kartlarla təkrar et."
4. Cavab açılmır (istinaddakı kimi) — şərhlərdə cavablandırmaq üçün.

## Cavab açarı (yalnız daxili istifadə üçün)
| Video | Mövzu | Cavab | Fərq |
|---|---|---|---|
| danis1 | Aşpaz | **A** | A: sağ əlində tava, sol əli belində, arxada rəflərdə bankalar · B: iki əllə qazan, arxada pəncərə |
| danis2 | Həkim | **B** | B: eynək, sol əldə qovluq + sağ əldə qələm, pəncərə və bitki · A: eynəksiz, qovluq sinədə, kitab rəfi |
| danis3 | Kuryer | **A** | A: iki qutu, qapı açıq · B: bir qutu, qapı bağlı |
| danis4 | Müəllim | **B** | B: sağ əli ilə lövhəni göstərir, sol əldə kitab, saat lövhənin üstündə · A: kitab sinədə, saat yan divarda |
| danis5 | Bağban | **A** | A: suçiləyən, ağacda almalar · B: bel (kürək), alma yoxdur |

## Fayllar
- Mətnlər: `reklam/remotion/danislar.json`; səs yığımı: `node danisses.mjs danisN <en.mp3 url> <sonluq.mp3>`
- Səhnələr: `reklam/remotion/src/danis1..5/Video.tsx`; mühərrik `src/quizlar/danis.tsx`, insan fiquru `src/quizlar/insan.tsx`
- Render: `REMOTION_BROWSER=… node render.mjs danisN` → `cikti/danisN.mp4`

## Səs
ElevenLabs eleven_v4 · ingiliscə: Daniel `9fHP3GqJWwJmIbYQwQ1V` · azərbaycanca sonluq: Abbas `IVMbfLv3KqUc4qDj6Yif` (bir dəfə yaradılıb, 5 videoda təkrar istifadə). Cəmi 801 kredit.
Cümlə sərhədləri ElevenLabs söz vaxtları ilə yoxlanıb; cümlə daxilində söz vaxtları təxminidir.
