import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {documents,accountPages} from '../scripts/mobile-account-pages.mjs';
import {review} from '../scripts/store-catalog-review.mjs';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');

test('support export matches mobile policy and resolves all relative links',async()=>{
  for(const standalone of [true,false]){
    const pages=documents(standalone);
    for(const [name,html] of Object.entries(pages)){
      if(standalone)assert.equal(await read('release/support-site/'+name),html);
      assert.doesNotMatch(html,/istifadəçi nömrə|giriş açarı|30 gün/i);
      for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
        assert.ok(pages[href]||href.startsWith('mailto:musabayramov@zehniapp.com'),href);
      }
    }
    assert.match(pages['delete-account.html'],/SİL.*Birdəfəlik sil/s);
    assert.match(pages['delete-account.html'],/mailto:.*\?subject=/);
    assert.match(pages['privacy.html'],/SQLite.*WebView.*Supabase/s);
  }
});

test('mobile dialogs retain both controls and display the same policy as the standalone export',async()=>{
  const out={};
  await accountPages({read:p=>read('web-release/'+p),write:(p,s)=>out[p]=s,replaceOnce:(s,a,b)=>s.replace(a,b)});
  for(const id of ['privacy','terms']){
    const dialog=out['index.html'].split('<dialog id="'+id+'Dialog"')[1].split('</dialog>')[0];
    assert.equal(dialog.match(/data-close=/g).length,2);
    assert.ok(dialog.includes(out[id+'.html'].split('</h1>')[1].split('</main>')[0]));
  }
});

test('review includes the current remote catalog and language files',async()=>{
  assert.equal(await read('release/CATALOG_REVIEW_AZ.md'),await review());
});
