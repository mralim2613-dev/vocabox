# Vocabox dəstək səhifələri

15 dekabr 2026 tarixində əsas saytda məxfilik siyasəti və hesab silmə təlimatı yeniləndi. Vercel yoxlamasında hər iki səhifə HTTP 200 qaytardı. Giriş səhifəsindəki məxfilik pəncərəsi də yeniləndi.

- https://vocaboxmd.vercel.app/privacy.html
- https://vocaboxmd.vercel.app/delete-account.html
- https://vocaboxmd.vercel.app/discover.html

Mövcud dəstək və şərtlər səhifələri saxlanıldı. Bu qovluq ayrıca mobil dəstək saytı üçün nüsxədir. Buradakı index.html əsas tətbiqin giriş faylını əvəz etməməlidir. Mobil mətnləri yeniləmək üçün scripts/mobile-account-pages.mjs faylını dəyişib layihənin kökündən `node scripts/stage-mobile-support.mjs` və `npm run release:prepare` icra et. İstehsal səhifələri ayrıca web-release qovluğundadır. Yenilənən mətnləri həmin qovluqda və index.html daxilində də tutuşdur.

Operatorun hüquqi adı, provayderlər üzrə dəqiq saxlanma müddətləri, dəstək məktubunun çatması və hesaba sahibliyin yoxlanması mağaza formaları təqdim olunmazdan əvvəl ayrıca təsdiqlənməlidir.
