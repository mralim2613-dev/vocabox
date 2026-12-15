// Single source for staged mobile dialogs, offline pages and the standalone support site.
const email='musabayramov@zehniapp.com';
const contact='<a href="mailto:'+email+'">'+email+'</a>';
const removal=`<h2>Tətbiqdən silmək</h2>
<p>Hesab silmə funksiyası olan mobil versiyada internetə qoşulub hesaba daxil olun. Bu seçim görünmürsə, aşağıdakı e-poçt üsulundan istifadə edin. Profil → Ayarlar və sinxronizasiya → Hesabı və məlumatları sil bölməsində <strong>SİL</strong> yazın və “Birdəfəlik sil” düyməsinə toxunun. Əməliyyat geri qaytarılmır.</p>
<h2>Tətbiqə giriş olmadan</h2>
<p><a href="mailto:${email}?subject=${encodeURIComponent('Vocabox hesabının silinməsi')}">Hesabın silinməsi üçün məktub yazın</a> və ya ${contact} ünvanına istifadəçi adınızı və silmə istəyinizi göndərin. Hesabın sizə aid olması yoxlanılacaq. Şifrə və giriş kodu göndərməyin.</p>
<h2>Nə silinir?</h2>
<p>Giriş hesabı, buluddakı fərdi dəstlər, kartlar, məşq nəticələri, seçimlər və tətbiq bələdçisinin qeydləri silinir. Tətbiqdən silmə zamanı bu cihazdakı hesab məlumatları da təmizlənir. Təmizləmə xətası olarsa, təkrar cəhd edin.</p>
<p>Başqa cihazlarda qalan oflayn surətləri, məktubla silmə zamanı cihazda qalan məlumatları və ixrac etdiyiniz faylları ayrıca silin. Texniki jurnallar və provayderlərin ehtiyat nüsxələri onların saxlanma müddəti bitənədək qala bilər.</p>`;
const privacy=`<p class="note">Vocabox · 15 dekabr 2026. Veb saytda və mobil tətbiqdə lüğət və məşq məlumatları cihazda saxlanır. Hesaba daxil olduqda məlumatlarınız cihazlar arasında sinxronlaşdırılır.</p>
<h2>Cihazda saxlanan məlumatlar</h2>
<p>Veb versiyada məlumatlar brauzerin yerli yaddaşında saxlanır. Mobil tətbiqdə kartlar, məşq nəticələri və seçimlər SQLite bazasında, giriş sessiyası və bəzi seçimlər WebView yaddaşında qalır. Hesabdan çıxmaq cihazdakı bütün məlumatları silmir. Ehtiyat nüsxəni yalnız etibar etdiyiniz yerdə saxlayın. Faylı paylaşarkən onu seçdiyiniz xidmət də əldə edir.</p>
<h2>Hesab və internet bağlantısı</h2>
<p>Qeydiyyat zamanı istifadəçi adı və şifrə Vercel vasitəsilə Supabase-ə ötürülür. İstifadəçi adından texniki giriş ünvanı yaradılır. Mövcud hesabınıza e-poçtla daxil olursunuzsa, həmin ünvanı Supabase emal edir. Silinmə funksiyasını dəstəkləyən mobil versiyada hesab silinərkən Vercel giriş sessiyasını yoxlayır.</p>
<p>Supabase hesab identifikatoru ilə birlikdə dəstləri, kart mətnlərini, məşq tarixçəsini, irəliləyişi, seçimləri və bələdçidə tamamladığınız addımlara dair qeydləri hesab silinənədək və ya müvafiq məlumat dəyişdirilənədək saxlayır. Kartlara məxfi məlumat yazmayın.</p>
<p>Kataloq sorğuları və dəst yükləmələri də internetdən istifadə edir. Vercel və Supabase xidmətin işləməsi və təhlükəsizliyi üçün IP ünvanı, sorğu vaxtı və xəta məlumatlarını emal edə bilər.</p>
<h2>Hazır dəstlər və ödəniş</h2>
<p>“Dəstlərim” bölməsindən hazır dəstlərə keçəndə Vocabox saytı brauzerdə açılır. Saytdan tətbiqə yalnız seçilmiş dəstin kodu göndərilir. Keçidə şifrə və hesab məlumatı əlavə edilmir. Dəsti endirdikdən sonra kartlar cihazda saxlanır və hesaba daxil olmusunuzsa, sinxronlaşdırılır.</p>
<p>Vocabox hazırda pulsuzdur. Ödəniş və bank kartı məlumatları toplamırıq.</p>
<h2>İcazələr və əlaqə</h2>
<p>Gündəlik xatırlatma istəyə bağlıdır və cihazda planlaşdırılır. Onu tətbiqin ayarlarından söndürə bilərsiniz. Tətbiq reklam məqsədilə sizi izləmir. Kamera, mikrofon, kontakt və GPS icazəsi istəmir.</p>
<p>Məlumatınıza baxmaq, düzəliş istəmək və ya sual vermək üçün ${contact} ünvanına yazın. Məktubunuz və e-poçt ünvanınız sorğunuza cavab vermək üçün istifadə olunur.</p>
<h2>Hesabın silinməsi</h2>${removal}`;
const terms=`<p>Vocabox söz və ifadələri kartlarla məşq etmək üçün mobil tətbiqdir. Hazırda giriş və məşqlər pulsuzdur. Tətbiqdən istifadə etməklə bu şərtləri qəbul edirsiniz.</p>
<h2>Hesab və məlumatlar</h2>
<p>Şifrənizi paylaşmayın. Qeydiyyat, sinxronizasiya, yeni dəstlərin yüklənməsi və hesabın silinməsi üçün internet lazımdır. Cihaz dəyişməzdən əvvəl sinxronizasiyanı yoxlayın və vacib kartların ehtiyat nüsxəsini saxlayın.</p>
<h2>Məzmundan istifadə</h2>
<p>Yalnız istifadə hüququnuz olan mətnləri əlavə edin. Dəst və təsvirləri paylaşmazdan əvvəl müvafiq lisenziya şərtlərini yoxlayın. Ticarət nişanları sahiblərinə məxsusdur. Vocabox müstəqil təhsil alətidir. Tərcümə və izahlarda səhvlər ola bilər.</p>
<p>Məzmunla bağlı irad və hüquq sorğuları üçün dəstin adını və müvafiq nümunəni ${contact} ünvanına göndərin.</p>`;
const support=`<p>Vocabox mobil tətbiqi ilə bağlı kömək üçün ${contact} ünvanına yazın. Telefonun modelini, sistemin versiyasını və problem baş verən addımı qeyd edin. Şifrə və şəxsi kartlarınızı göndərməyin.</p>
<h2>Hesaba giriş</h2><p>Qeydiyyat zamanı seçdiyiniz istifadəçi adı və şifrə ilə daxil olun. Əvvəl e-poçtla hesab açmısınızsa, həmin ünvanı istifadə edin.</p>
<h2>Məşqlər görünmürsə</h2><p>Düzgün hesab və dəsti seçdiyinizi yoxlayın. İnternetə qoşulub sinxronizasiyanın tamamlanmasını gözləyin. Oflayn dəyişiklikləriniz varsa, tətbiqi silmədən əvvəl ehtiyat nüsxə yaradın.</p>`;
const pages={
  support:['Dəstək',support], privacy:['Məxfilik siyasəti',privacy],
  'delete-account':['Hesabın və məlumatların silinməsi',removal], terms:['İstifadə şərtləri',terms]
};
export function documents(standalone=false){
  const path=id=>standalone&&id==='support'?'index.html':id+'.html';
  const nav=Object.entries(pages).map(([id,[title]])=>`<a href="${path(id)}">${title}</a>`).join(' ');
  return Object.fromEntries(Object.entries(pages).map(([id,[title,body]])=>[path(id),
    `<!doctype html><html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vocabox — ${title}</title>
<style>body{margin:auto;max-width:44rem;padding:1.4rem;color:#172c24;background:#f5f7f6;font:17px/1.6 system-ui;overflow-wrap:anywhere}nav{display:flex;gap:1rem;flex-wrap:wrap}a{color:#116642}h1,h2{line-height:1.2}h1{font-size:1.8rem}h2{margin-top:2rem;font-size:1.3rem}.note{padding:1rem;background:#e5f2eb;border-radius:12px}</style>
<nav>${nav}</nav><main><h1>Vocabox — ${title}</h1>${body}</main></html>\n`]));
}
export async function accountPages({read,write,replaceOnce}){
  let html=await read('index.html');
  for(const [id,body] of [['privacyDialog',privacy],['termsDialog',terms]]){
    const start=html.indexOf('<dialog id="'+id+'"');
    const a=html.indexOf('</div>',start), b=html.indexOf('<div class="row section-space"',a);
    if(start<0||a<0||b<0||b>=html.indexOf('</dialog>',start))throw Error('Review '+id);
    html=html.slice(0,a+6)+body+html.slice(b);
  }
  html=replaceOnce(html,'istifadəçi nömrəniz, fərdi kartlarınız','istifadəçi adınız, fərdi kartlarınız');
  await write('index.html',html);
  for(const [path,copy] of Object.entries(documents()))await write(path,copy);
}
