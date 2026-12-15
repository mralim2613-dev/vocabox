// Keep the hosted site's text intact while the mobile flow is staged.
export async function accountPages({read,write,replaceOnce}){
  const help='musabayramov@zehniapp.com';
  const removal=`<h2>Hesabın silinməsi</h2><p>Profil → Ayarlar və sinxronizasiya → Hesabı və məlumatları sil bölməsində SİL yazıb seçiminizi təsdiqləyin. İnternet bağlantısı lazımdır. Bu əməliyyat geri qaytarılmır.</p>
    <p>Hesab, buluddakı fərdi məzmun, məşq nəticələri, təlim qeydləri və bu cihazda həmin hesaba aid tətbiq məlumatları silinir. Digər cihazlardakı oflayn surətlər və endirdiyiniz fayllar ayrıca silinməlidir. Provayderin ehtiyat nüsxələri və jurnalları onun saxlanma qaydalarına tabedir.</p>
    <p>Hesaba daxil ola bilmirsinizsə, istifadəçi adınızı və hesabı silmək istəyinizi <a href="mailto:${help}">${help}</a> ünvanına göndərin. Şifrənizi göndərməyin. Hesabın sizə aid olması yoxlanılacaq.</p>`;
  const privacy=`<p class="note">Kartlar, məşq nəticələri və seçimlər cihazda SQLite bazasında saxlanır. Giriş sessiyası və bəzi seçimlər WebView yaddaşında qalır.</p>
    <h2>Hesab və sinxronizasiya</h2><p>İstifadəçi adı və şifrə ilə qeydiyyat Vercel və Supabase vasitəsilə aparılır. Hesaba daxil olduqda dəstlər, kartlar, məşq nəticələri, təlim qeydləri və məşq seçimləri Supabase-də hesabınıza bağlı saxlanır. Xidmət təminatçıları sorğulara aid texniki məlumatları, o cümlədən IP ünvanını emal edə bilər.</p>
    <h2>Bildirişlər və dəstlər</h2><p>Gündəlik xatırlatma istəyə bağlıdır və telefonda planlaşdırılır. Kataloq və seçdiyiniz dəstlər internetdən yüklənir. Tətbiqdə reklam izləyiciləri yoxdur.</p>`+removal;
  function section(html,start,end,body){
    const a=html.indexOf(start),b=html.indexOf(end,a);
    if(a<0||b<0)throw Error('Review mobile account copy');
    return html.slice(0,a)+body+html.slice(b);
  }
  let html=section(await read('index.html'),'<p class="note">Lüğət və məşq','<div class="row section-space"><button type="button" data-close="privacyDialog"',privacy);
  html=replaceOnce(html,'istifadəçi nömrəniz, fərdi kartlarınız','istifadəçi adınız, fərdi kartlarınız');
  await write('index.html',html);
  for(const [path,copy] of [['privacy.html',privacy],['delete-account.html',removal]]){
    await write(path,section(await read(path),'</h1>','</main>','</h1>'+copy));
  }
}
