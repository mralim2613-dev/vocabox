# Mobil dəstək səhifələri

15 dekabr 2026 tarixində Vercel vasitəsilə mövcud saytın dörd ünvanı yoxlanılıb. Hamısı HTTP 200 qaytarıb. Yeni fayllar yayımlanmayıb.

- https://vocaboxmd.vercel.app/support.html
- https://vocaboxmd.vercel.app/privacy.html
- https://vocaboxmd.vercel.app/delete-account.html
- https://vocaboxmd.vercel.app/terms.html

Mövcud məxfilik və silmə səhifələrində köhnə istifadəçi nömrəsi qaydası qalıb. Mobil mağaza formalarında yeni mətnlər yayımlanana qədər bu ünvanları yekun kimi təqdim etmə.

1. Operator adı, saxlanma müddətləri, hesab sahibliyini yoxlama prosesi və ödəniş modeli təsdiqlənəndə scripts/mobile-account-pages.mjs faylını yenilə.
2. Layihənin kökündən `node scripts/stage-mobile-support.mjs` və `npm run release:prepare` icra et. Birinci əmr kataloq hesabatını da yeniləyir.
3. Yalnız ayrıca razılıqla seçilmiş ünvanda index.html, privacy.html, delete-account.html, terms.html və vercel.json fayllarını yerləşdir. Bu qovluqda dəstək səhifəsi index.html adlanır. Əsas saytın giriş səhifəsini əvəz etmə. zehniapp.com layihəsinə toxunma.
4. İctimai giriş, mobil görünüş, bütün keçidlər, e-poçt sorğusunun çatması və tətbiqsiz hesab silmə prosesini ayrıca yoxla.
