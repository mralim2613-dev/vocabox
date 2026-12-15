# Vocabox — hazır dəstlərin yaradılması üzrə AI agent təlimatı

Bu təlimat **“Dəstləri kəşf et”** bölməsindəki hazır film, cizgi filmi, serial və mahnı dəstlərini hazırlayan AI agentlər üçündür.

> **Tətbiq sahəsi.** Qaydalar yalnız Vocabox komandasının dərc etdiyi kataloq dəstlərinə aiddir (`public/catalog/films/`).
> İstifadəçinin özünün yaratdığı və ya “Mətn → lüğət” ilə idxal etdiyi dəstlərə **qarışmırıq**. Tətbiq onları filtrləmir.

---

## 1. Giriş materialı

- Agentə filmin ssenarisi, subtitri (PDF, TXT, SRT) və ya mahnının sözləri verilir.
- Ssenari, subtitr və mahnı sözlərinin mənbə fayllarını **repoya yükləmə**. Repoda yalnız hazır kartlar saxlanılır.
- Serialda hər bölüm ayrıca işlənir və kartlara bölüm etiketi verilir (bax: 4-cü bölmə).

## 2. Hansı sözlər seçilir

**Seç:**
- Personajların dialoqda **dediyi** və mahnının ifasında **eşidilən** hər fərqli söz və ifadə üçün kart aç.
- İfadələr: phrasal verb-lər (`give up`, `figure out`), idiomlar (`break the ice`), sabit söz birləşmələri (`make a decision`) və danışıq formulaları (`no way`, `you bet`).
- Kart sayı və ya tezlik həddi qoyma. Aşağıdakı istisnalar xaric, A1 sözləri, artikllər, əvəzliklər, bağlayıcılar, sözönüləri, köməkçi fellər və danışıq dilindəki qısaltmalar da daxil olmaqla bütün sözləri əhatə et. İfadənin ayrıca kartı onun tərkibindəki sözlərin kartını əvəz etmir.

**Seçmə:**
- Səhnə təsvirləri, remarkalar, kamera və səs göstərişləri. Bunlar ssenaridə yazılıb, amma filmdə eşidilmir. Məsələn: `INT. CASTLE – NIGHT`, `(laughs)`, `CONTINUOUS`, `V.O.`
- Personaj, yer və brend adları. Söz eyni zamanda ümumi isimdirsə (`dragon`, `panda`), istisnadır.
- Səs təqlidləri və ifadə bildirməyən hecalar. İfadə funksiyası olan nidalar (`oh`, `ooh`) eşidildikdə kartlaşdırılır.
- **Təkrarlar.** Eyni söz eyni mənada yalnız bir dəfə kart olur. Eyni söz fərqli mənada işlənibsə, fərqli tərcümə ilə ayrıca kart ola bilər.

**Söz forması:** hal, zaman və cəm formalarını lüğət formasında birləşdir (`running` → `run`, `mice` → `mouse`). Öyrəniləsi danışıq formalarını və çoxişlənən qısaltmaları (`wanna`, `I'll`) ayrıca kartlaşdır. İfadəni mənbədəki mənaya uyğun saxla və lazım gəlsə, əvəzliyi ümumiləşdir (`shake his hand` → `shake someone's hand`). Sabit birləşmələri, idiomları, frazeoloji felləri, danışıq formullarını və işlək qrammatik konstruksiyaları ayrıca yoxla.

## 3. Kartın sahələri

```json
{
  "type": "word",
  "en": "brave",
  "az": "cəsur, qorxmaz",
  "definition": "Ready to face danger or pain without fear.",
  "example": "It was brave of you to speak first.",
  "exampleSource": "Shrek (2001) · orijinal məşq cümləsi",
  "source": "Shrek (2001)"
}
```

| Sahə | Qayda |
|---|---|
| `type` | `word` (tək söz) və ya `phrase` (iki və daha çox sözdən ibarət ifadə). |
| `en` | İngiliscə söz və ya ifadə, lüğət formasında. |
| `az` | Filmdəki mənaya uyğun azərbaycanca tərcümə. Ən çox 2–3 variant, `,` və ya `;` ilə ayrılır. Gündəlik, təbii dil işlət. |
| `definition` | **Sözlər üçün məcburidir.** Sadə öyrənən ingiliscəsində, ən çox ~15 söz. Sözün özünü izahda təkrarlama. İfadələrdə izah istəyə bağlıdır. |
| `example` | **Orijinal cümlə**, ən çox ~15 söz, sadə və gündəlik. Filmin mövzusuna yaxın ola bilər, amma **dialoqdan sitat olmamalıdır** (bax: 6-cı bölmə). Cümlədə həmin söz və ya ifadə mütləq işlənməlidir. |
| `exampleSource` | `<source> · orijinal məşq cümləsi` |
| `source` | Film və serial üçün əsərin adı, mahnı üçün `<Mahnı adı> · <İfaçı>`. |
| `episodeTag` | Yalnız seriallarda: dörd rəqəm, `BBSS` (bölüm + sezon). Məsələn, 1-ci sezonun 3-cü bölümü `0301`-dir. |

## 4. Seriallar

- Hər bölümün kartlarını ayrıca topla, sonra bölümləri birləşdir. Söz ilk dəfə harada işlənibsə, o bölümün etiketində qalır.
- Birləşdirmə üçün: `node scripts/compile-episode-cards.mjs nəticə.json bölüm1.json bölüm2.json ...`

## 5. Təhlükəsizlik qaydaları

Kataloq dəstlərindən uşaqlar və ailələr də istifadə edir. Aşağıdakı kateqoriyalara aid söz və ifadələr üçün **kart yaradılmır**. Belə sözlər həm də başqa kartın tərcüməsində, izahında və nümunə cümləsində işlənmir.

| Kateqoriya | Nələr daxildir | Nümunələr |
|---|---|---|
| **Söyüş və kobud ifadələr** | Söyüşlər, onların yumşaldılmış formaları, kobud nidalar | `what the hell`, `crap`, `damn`, `bitch`, `bust your ass` |
| **Cinsi məzmun** | Cinsi əlaqə, cinsi orqanlar, cinsi jarqon və eyham, çılpaqlıq, erotika | `sexy`, `sleep with`, `horny`, `naked`, `quickie` |
| **Narkotik və sərxoşluq jarqonu** | Narkotik adları və jarqonu, istifadəsi, alveri; sərxoşluğu tərifləyən jarqon | `doobie`, `smoke a joint`, `stoned`, `get high`, `hammered`, `hungover` |
| **Təhqir və ayrı-seçkilik** | İrqi, etnik, dini, cinsi, əlilliklə bağlı təhqirlər; aşağılayıcı ləqəblər | `retard`, `midget`, `slut` və irqi təhqirlər |
| **İntihar və özünə zərər** | İntihar, özünə zərər vermə, onların üsulları | `suicide`, `kill yourself` |
| **Ağır zorakılıq** | İşgəncə, qan-qadanın təsviri, cinsi zorakılıq, kütləvi qətl | `torture`, `behead`, `massacre`, `rape` |

**İcazə verilir (neytral söz ehtiyatı):**
- Cizgi filmi səviyyəsində ümumi hərəkət və münaqişə sözləri: `fight`, `attack`, `defeat`, `predator`, `sword`, `villain`.
- Ümumi cinayət və hüquq lüğəti: `steal`, `arrest`, `crime`, `guilty`.
- İçkilərin neytral adları (`beer`, `wine`). Sərxoşluq jarqonuna icazə yoxdur.
- Kimliyi bildirən neytral sözlər (`gay`, `lesbian`) və bioloji cins mənasında `sex` (`the sex of the baby`).

**Çoxmənalı sözlər.** `weed`, `joint`, `high`, `pot`, `crack`, `coke`, `make out`, `screw` kimi sözlərə yalnız filmdə neytral mənada işlənibsə kart yaz. Kartın tərcüməsi, izahı və nümunəsi də neytral mənada olmalıdır. Məsələn: `weed` → “alaq otu”, `joint` → “oynaq”. Şübhə olanda kartı yaratma.

**Avtomatik filtr.** `content-safety/blocklist.json` birmənalı ifadələrin siyahısıdır. `scripts/build-discover-decks.mjs` hər kartın `en`, `az`, `definition` və `example` sahələrini bu siyahı ilə yoxlayır. Uyğun gələn kartı dəstə daxil etmir və hesabatda kateqoriyası ilə göstərir. Filtr təhlükəsizlik torudur, əsas süzgəc deyil: agent bu kartları **əvvəlcədən özü çıxarmalıdır**.
- Filtrin qaçırdığı birmənalı söz tapsan, onu siyahıya əlavə et.
- Filtr neytral bir sözü səhvən çıxarırsa (məsələn, izahında `sex` “cins” mənasında keçir), sözü `allow.terms` siyahısına əlavə et. Bunu yalnız sözün özü təhlükəsizdirsə et.

## 6. Müəllif hüququ

- Nümunə cümlələri **özün yaz**. Dialoq sətirlərini kartlara köçürmə. Yüzlərlə sitat birlikdə ssenarinin böyük hissəsini təkrarlamış olur.
- Söz və ifadələrin özünü filmdən götürmək olar: bunlar ümumi dil vahidləridir.
- Afişa üçün sahibin təqdim etdiyi fayldan və ya onun istədiyi orijinal generasiyadan istifadə et. Afişanı `public/catalog/films/covers/` qovluğunda 168×252 WebP kimi saxla.

## 7. Addım-addım iş prosesi

1. Ssenaridən yalnız dialoq sətirlərini, mahnıdan isə ifada eşidilən sətirləri ayır. Personaj adlarını, səhnə təsvirlərini, səhifə başlıqlarını və axtarış interfeysinin mətnini at.
2. Mətni sətir-sətir yoxla. Əvvəl bütün ayrı sözlərin siyahısını çıxarıb formalarını lüğət formasına gətir, sonra hər sətirdəki ifadələri ayrıca qeyd et. 2-ci və 5-ci bölmələrdəki istisnaları tətbiq et. Dərc etməzdən əvvəl mənbədəki siyahını kartlarla tutuşdur və istisnaya düşməyən vahidlərdən heç birinin boş qalmadığını yoxla.
3. Hər namizəd üçün kartı 3-cü bölmədəki sahələrlə doldur.
4. Kartları JSON massivi kimi saxla, məsələn `shrek.json`.
5. `src/episode-discovery.mjs` faylında `discoverEntries` siyahısına yazı əlavə et: `id`, `deckId: film-<id>`, `file`, `category` (`film`, `cartoon`, `series` və ya `song`), `label`, `level` (**tövsiyə olunan səviyyə**, CEFR), `description` (1–2 cümlə tövsiyə), `cover`, `color`, `emoji`.
6. `node scripts/build-discover-decks.mjs <id> shrek.json` işə sal. Skript təkrarları və qadağan kateqoriyalı kartları çıxarır, sabit ID verir, faylı `public/` və `web-release/` qovluqlarına yazır.
7. Skriptin göstərdiyi kart, söz və ifadə saylarını `discoverEntries`-ə yaz.
8. `node web-release-source/build-episode-decks.cjs` və `npm test` işə sal.

## 8. Yoxlama siyahısı

- [ ] Kartlar eşidilən dialoqdan və ya mahnı sözlərindəndir. Mənbə ilə kartların sətir-sətir tutuşdurulması tamamlanıb.
- [ ] A1 və funksional sözlər ayrıca kartlaşdırılıb. Fərqli ifadələr ayrıca yoxlanıb, eyni mənadakı təkrarlar birləşdirilib.
- [ ] Hər sözün izahı var, tərcümələr filmdəki mənaya uyğundur.
- [ ] Nümunə cümlələr orijinaldır və həmin sözü işlədir.
- [ ] 5-ci bölmədəki kateqoriyalardan söz yoxdur, skript hesabatı yoxlanılıb.
- [ ] `discoverEntries`-dəki saylar skriptin çıxışı ilə eynidir, `npm test` keçir.
