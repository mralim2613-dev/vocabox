# Vocabox · 14 günlük krossvord

Bu paket gələcək landing page üçündür. Hazırda başlanğıc tarixi təyin edilməyib. Yalnız ayrıca yayım təlimatından sonra birləşdirin.

## İnteqrasiya

- Node.js serverində daily.mjs faylının standart ixracını gündəlik krossvord marşrutuna bağlayın. board.html və puzzles.json fayllarını yalnız serverdə, modulun yanında saxlayın. Onların server paketinə daxil olduğunu yoxlayın. Statik qovluğa köçürməyin.
- Landing page-in yuxarı hissəsində həmin marşrutu eyni domenli iframe ilə açmaq olar. 204 cavabı zamanı krossvord bölməsini gizlədin. Alternativ olaraq serverdə dailyPage funksiyasının qaytardığı HTML-i srcdoc ilə yerləşdirin. Funksiya null qaytardıqda bölməni göstərməyin.
- Yayıma icazə veriləndə CROSSWORD_START_BAKU dəyişəninə ilk günün tarixini YYYY-MM-DD formatında yazın. Saat qurşağı Asia/Baku-dur. İlk təqvim günü növbəti gecəyarısına qədər davam edir. 15-ci gündən modul bağlanır. Başlanğıc tarixi yoxdursa, modul bağlıdır.
- URL parametrləri gün seçmir. Server yalnız həmin günün suallarını və cavablarını göndərir. Eyni gün yenidən oynamaq mümkündür. Cavabların yoxlanması brauzerdə aparılır. İrəliləyiş eyni brauzerdə gün üzrə saxlanır.
- Gündəlik marşrutu service worker və CDN keşindən kənarda saxlayın. Bütün günləri göstərən HTML önizləməsi şəxsi baxış üçündür.
- Vaxt sərhədlərini yoxlamaq üçün Node.js 20+ ilə node test.mjs əmrini icra edin.

Hər şəbəkədə 4 üfüqi və 4 şaquli söz var. Səviyyələr Vocabox-un en.json lüğətindən götürülüb. puzzles.json daxilində sıra ilə söz, səviyyə, başlanğıc sətir və sütun, qısa və geniş ipucu verilir. Koordinatlar sıfırdan başlayır.
