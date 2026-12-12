# Quiz 1 — "Təsvir hansı şəklə aiddir?" (dinlə və seç)

## Format
İki demək olar eyni şəkil (A və B). Səs ingiliscə bir təsvir oxuyur, sonra soruşur: "A, yoxsa B?".
3 saniyəlik geri sayım (səsdə sükut), cavab, açar sözün tərcüməsi, bir sətir Vocabox çağırışı.
Şəkillər kodla (SVG) çəkilib — görüntü modeli yoxdur. Yeni quiz üçün yalnız `Otaq` komponentindəki
fərqi (`alt`), təsvir cümlələrini və dairələrin koordinatlarını dəyişmək kifayətdir.

**Fərq:** A — pişik stulun ÜSTÜNDƏ (on), B — stulun ALTINDA (under). Qalan hər şey eynidir.
**Tələ:** ilk iki cümlə (iki alma, açıq pəncərə) hər iki şəkilə uyğundur; qərar yalnız son sözdə ("under").
**Funksiyalar:** F1 (hazır ingilis dəstləri) + F2 (Leitner qutuları) — yalnız sonluqda bir sətir.

## Stil kartı
```
Tez:          Bir ön söz (on/under) bütün şəkli dəyişir — diqqətlə qulaq as.
Üsul:         Karşılaştır: iki şəkil eyni kadrajda, eyni ölçüdə üst-üstə.
Material:     Sırf SVG illüstrasiya (uşaq kitabı otağı), risoqraf çap kimi.
Kadraj:       Sabit iş sahəsi (iki panel). Kamera bir dəfə B-nin stuluna girir, bir dəfə qayıdır.
Zaman:        30 fps. Dolly (kamera, çap qatlarının oturması), qələm (dairələr), sərt kəsmə
              (geri sayım rəqəmləri, cavab çərçivəsi), sürətlənərək düşmə ("under").
Şrift:        Fraunces 900 (başlıq, A/B, rəqəm, "under") + IBM Plex Mono (ingilis təsviri —
              dinləmə transkripti) + IBM Plex Sans (az. altyazı) + Caveat (on/under/altında qeydləri).
Palitra:      Risoqraf: kağız #f2ead8, Medium Blue #2c47a6, Fluorescent Pink #ff5c8a (multiply).
Toxuma:       Kağız dənəsi (feTurbulence), nöqtə rastr (səma), cızıq rastr (döşəmə),
              çəhrayı qatın 2 px qalıq qayması.
İmza öğə:     "under" sözü xəttin üstündən xəttin ALTINA düşür.
Səs:          Abbas (eleven_v4), 1 variant. Effekt yoxdur. Geri sayım = tam sükut (~3.9 san.).
İşlənməyənlər: söz-söz pop altyazı, bounce/elastic, whoosh/ding, gecə palitrası (skript5),
              əl çizgisi personaj (skript1), crossfade.
```

## Səs mətni (public/quiz1/metin.txt)
| # | Cümlə | Ekranda |
|---|---|---|
| 0 | Diqqətlə qulaq as. | Böyük başlıq; iki panel çap qatları yerinə oturaraq görünür |
| 1 | Təsvir hansı şəklə aiddir? | Başlıq sual olur və qalır |
| 2 | There are two apples on the table. | Hər iki şəkildə almalar çəhrayı dairəyə alınır |
| 3 | The window is open. | Hər iki şəkildə pəncərə dairəyə alınır |
| 4 | And the cat... is under the chair. | Hər iki şəkildə pişik+stul dairəyə alınır (cavab açılmır) |
| 5 | A, yoxsa B? | Dairələr çəkilir; sükutda 3-2-1 stikeri (halqa boşalır) |
| 6 | Cavab: B! | A solur, B çəhrayı çərçivə; etiketlər "on" / "under" |
| 7 | "Under" — altında. | Kamera B-nin stuluna girir; "under" xəttin altına düşür, "altında" |
| 8 | Pişik stulun altındadır. | Yatan pişik, quyruq tərpənir |
| 9 | Belə sözləri Vocabox-da kartlarla təkrar et. | Kamera geri; yuxarıda Vocabox + bir sətir |

## Texniki qeydlər
- Söz vaxtları ElevenLabs cavabındakı real söz vaxtlarından götürülüb (təxmini paylama deyil).
- Geri sayım üçün səsə 14.2 san.-də 2.0 san. sükut əlavə edilib (ffmpeg), sonrakı vaxtlar +2.0 sürüşdürülüb.
- Buludda Remotion öz brauzerini yükləyə bilmədi (remotion.media bağlıdır):
  `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  ilə `kadr.mjs` və `render.mjs` hazır Chromium-u işlədir.
