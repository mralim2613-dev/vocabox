"""Run after npm run build. Uses isolated guest storage and local catalogs."""
import os
import http.server,threading,functools
for port,folder in [(8143,"web-release"),(8144,"dist")]:
 server=http.server.ThreadingHTTPServer(("127.0.0.1",port),functools.partial(http.server.SimpleHTTPRequestHandler,directory=folder))
 threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 for port in [8143,8144]:
  a=b.new_page(service_workers='block')
  a.set_default_timeout(2400)
  errors=[]
  a.on('pageerror',lambda e:errors.append(str(e)))
  a.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None)
  a.route('**/assets/vocabox-account.js',lambda r:r.fulfill(body='',content_type='text/javascript'))
  a.goto('http://127.0.0.1:'+str(port))
  a.wait_for_timeout(600)
  a.on('dialog',lambda d:d.accept())
  def tab(name):a.locator('header [data-tab="'+name+'"]').first.evaluate('e=>e.click()')
  def state():
   return a.evaluate("""()=>Object.values(localStorage).map(v=>{try{return JSON.parse(v)}catch{}}).find(v=>v?.practice&&v?.storageSchema)""")
  tab('settings')
  a.select_option('#boxCount','12')
  a.fill('#rules > div:nth-child(4) input:last-child:not(.practice-period input)','100')
  a.click('.practice-settings .primary')
  assert len(state()['practice']['rules'])==12
  tab('study')
  a.select_option('#cefr','A2')
  a.select_option('#size','10')
  a.click('#start');a.click('#reveal');a.click('#right');a.click('#endSession')
  card=next(iter(state()['progress']))
  print(port,'review',state()['progress'][card])
  a.click('#again');a.select_option('#box','4')
  assert a.is_disabled('#start')
  a.check('#includeFrozen');a.click('#start')
  print('forced',a.inner_text('#card')[:110])
  assert 'izah' in a.inner_text('#card')
  a.click('#endSession')
  tab('decks');a.click('#newDeck');a.fill('#deckName','Example');a.click('#deckForm [type=submit]')
  target=state()['selectedDeck']
  a.reload();a.wait_for_timeout(400)
  assert a.input_value('#cefr')=='A2' and a.input_value('#box')=='4' and a.is_checked('#includeFrozen') and a.input_value('#deck')=='en-core'
  tab('library')
  if port==8143:a.select_option('#listLevel','4')
  else:a.fill('#search',next(i['term'] for i in __import__('json').load(open('web-release/catalog/en.json')) if i['id']==card))
  a.locator('[data-pick="'+card+'"]').check()
  a.click('.practice-tools .primary')
  a.click('.move-dialog .primary')
  assert any(i['id']==card and i['deckId']==target for i in state()['items'])
  assert state()['progress'][card]['level']==4
  tab('decks')
  def menu(deck,action):
   parent=a.locator('article').filter(has=a.locator('[data-open-deck="'+deck+'"]')).first
   parent.locator('summary').click()
   parent.get_by_role('button',name=action,exact=True).click()
  menu(target,'Dəsti sil')
  a.click('.move-dialog .primary')
  assert not any(d['id']==target for d in state()['decks'])
  assert state()['progress'][card]['level']==4
  menu('en-core','Gizlət')
  assert a.locator('#deck option[value=en-core]').count()==0
  a.locator('#deckGrid').get_by_text('Bərpa et',exact=True).click()
  tab('settings');a.select_option('#boxCount','3');a.click('.practice-settings .primary')
  assert state()['progress'][card]['level']==3
  a.reload();a.wait_for_timeout(500)
  assert a.locator('#boxes .box').count()==3
  assert not a.is_visible('#storageWarning')
  print('flow OK',port)
  a.set_viewport_size({'width':360,'height':780})
  tab('settings')
  print('width',a.evaluate('document.documentElement.scrollWidth'))
  assert a.evaluate('document.documentElement.scrollWidth') <= 360
  assert not errors,errors
  a.close()
