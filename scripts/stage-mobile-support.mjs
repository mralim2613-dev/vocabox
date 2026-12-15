import {writeFile} from 'node:fs/promises';
import {documents} from './mobile-account-pages.mjs';
for(const [name,html] of Object.entries(documents(true))){
  await writeFile(new URL('../release/support-site/'+name,import.meta.url),html);
}
import {review} from './store-catalog-review.mjs';
await writeFile(new URL('../release/CATALOG_REVIEW_AZ.md',import.meta.url),await review());
