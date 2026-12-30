import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
const { chromium } = await import(process.env.ATLAS_PLAYWRIGHT_MODULE || 'playwright');
const screenshots = process.env.ATLAS_SCENE_SCREENSHOTS;
if (screenshots) await mkdir(screenshots, { recursive: true });
const browser=await chromium.launch({executablePath:process.env.ATLAS_CHROMIUM || undefined,headless:true});
const base=(process.env.ATLAS_BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/,'');
const issues=[];
const check=async(width,name,fn)=>{try{await fn();console.log(width,name,'PASS')}catch(e){issues.push(width+' '+name+': '+e.message);console.log(width,name,'FAIL',e.message)}};
try {
for(const width of [1440,390,320]){
 const context=await browser.newContext({viewport:{width,height:900},permissions:['clipboard-read','clipboard-write'],reducedMotion:'reduce'});
 const p=await context.newPage();p.setDefaultTimeout(7000);p.on('pageerror',e=>issues.push(width+' pageerror: '+e.message));
 const scene=async(id)=>{await p.locator('[data-scene-tab="'+id+'"]').click();const view=p.locator('[data-scene-preview="'+id+'"]');await view.waitFor();return view};
 const noOverflow=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
 const snapshot=async name=>{await p.evaluate(()=>window.scrollTo(0,0));if(screenshots)await p.screenshot({path:path.join(screenshots,'scene-'+name+'-'+width+'.png'),fullPage:true});await noOverflow()};
 const choose=async(root,name,value)=>{await root.getByRole('combobox',{name,exact:true}).click();await root.getByRole('option',{name:value,exact:true}).click()};
 await p.goto(base+'/?module=scenes');await p.locator('[data-scene-library]').waitFor();
 await check(width,'catalog filters, sorting, no match, reset',async()=>{
  const v=await scene('shop-catalog');await snapshot('shop');
  if(width<800)await v.getByRole('button',{name:'Filters',exact:true}).click();
  await v.getByRole('button',{name:/Lighting/}).click();assert.equal(await v.locator('article').count(),2);
  await choose(v,'Sort products','Price: high to low');assert.match(await v.locator('article').first().innerText(),/Half-moon pendant/);
  await v.getByRole('slider',{name:/Max price/}).fill('40');assert.equal(await v.locator('article').count(),0);
  await v.getByRole('button',{name:'Reset filters',exact:true}).click();
  await v.getByRole('textbox',{name:'Search products'}).fill('zzz');assert.equal(await v.locator('article').count(),0);await v.getByRole('button',{name:'Reset filters',exact:true}).click();assert.equal(await v.locator('article').count(),6);await noOverflow();
 });
 await check(width,'dashboard shared filters, metric, chart and table',async()=>{
  const v=await scene('sales-overview');await snapshot('sales');
  const initial=await v.locator('[data-metric="0"]').innerText();
  await v.getByRole('button',{name:/06\/08/}).focus();assert.equal(await v.getByRole('button',{name:/06\/08/}).getAttribute('aria-pressed'),'true');
  await choose(v,'Region filter','North');
  const north=await v.locator('[data-metric="0"]').innerText();assert.notEqual(initial,north);assert.equal(await v.locator('tbody tr').count(),1);
  assert.ok((await v.locator('tfoot').innerText()).includes(north));
  await v.getByRole('button',{name:'14 days',exact:true}).click();assert.notEqual(await v.locator('[data-metric="0"]').innerText(),north);
  await choose(v,'Region filter','New region');assert.equal(await v.locator('[data-metric="0"]').innerText(),'—');assert.match(await v.innerText(),/No records for this region/);assert.equal(await v.locator('tfoot').count(),0);
  await v.getByRole('button',{name:'Reset filters'}).click();assert.equal(await v.locator('[data-metric="0"]').innerText(),initial);await noOverflow();
 });
 await check(width,'document edit, switching, preview, reset',async()=>{
  const v=await scene('document-workspace');await snapshot('document');
  await v.getByRole('textbox',{name:'Document source'}).fill('# Test title\n\n**Draft body**');
  await v.getByRole('button',{name:'Preview',exact:true}).click();assert.match(await v.getByRole('article',{name:'Document preview'}).innerText(),/Test title/);
  await v.getByRole('button',{name:'Supplies',exact:true}).click();assert.match(await v.getByRole('article',{name:'Document preview'}).innerText(),/Common area/);
  await v.getByRole('button',{name:/Event outline/}).click();assert.match(await v.getByRole('article',{name:'Document preview'}).innerText(),/Test title/);
  await v.getByRole('button',{name:'Reset current draft'}).click();assert.match(await v.getByRole('article',{name:'Document preview'}).innerText(),/Weekend community market/);await noOverflow();
 });
 await check(width,'project move, count, owner filter, create',async()=>{
  const v=await scene('project-board');await snapshot('board');
  await choose(v,'Move item Design signs','Done');assert.equal(await v.locator('[data-board-column=done] [data-board-card]').count(),2);assert.equal(await p.evaluate(()=>document.activeElement?.closest('[data-board-card]')?.getAttribute('data-board-card')),'1');
  assert.equal(await v.getByRole('progressbar').getAttribute('aria-valuenow'),'40');
  await choose(v,'Assignee filter','Mila');assert.equal(await v.locator('[data-board-card]').count(),2);
  await v.getByRole('button',{name:'New item'}).click();await v.getByRole('textbox',{name:'Item title'}).fill('Confirm public map');await v.getByRole('button',{name:'Add',exact:true}).click();
  assert.equal(await v.locator('[data-board-card]').count(),6);assert.equal(await v.getByText('Confirm public map',{exact:true}).count(),1);await noOverflow();
 });
 await check(width,'copy standalone prompt, glossary detail, deep link',async()=>{
  if(width<1024){assert.equal(await p.locator('button.fixed.bottom-5').isVisible(),false);await p.getByRole('button',{name:'Mixer',exact:true}).click();await p.getByRole('dialog',{name:'Prompt Mixer'}).waitFor();await p.keyboard.press('Escape');await p.getByRole('dialog',{name:'Prompt Mixer'}).waitFor({state:'hidden'});}
  await p.getByRole('button',{name:'Copy scene prompt'}).click();const prompt=await p.evaluate(()=>navigator.clipboard.readText());assert.match(prompt,/project board/i);assert.match(prompt,/Card Anatomy/i);
  await p.getByRole('button',{name:/Card Anatomy/}).click();await p.getByRole('dialog').waitFor();assert.match(p.url(),/#card-anatomy$/);await p.keyboard.press('Escape');
  await p.reload();await p.locator('[data-scene-preview=project-board]').waitFor();await noOverflow();
  for(const [id,keyword] of [['shop-catalog','storefront catalog'],['sales-overview','sales dashboard'],['document-workspace','document workspace']]){await scene(id);await p.getByRole('button',{name:'Copy scene prompt'}).click();assert.ok((await p.evaluate(()=>navigator.clipboard.readText())).includes(keyword));}
  await noOverflow();
 });
 await check(width,'navigation from catalog',async()=>{
  await p.goto(base+'/?module=basics');await p.getByRole('navigation',{name:'Module navigation'}).last().waitFor({state:'attached'});
  if(width<1024)await p.getByRole('button',{name:/Browse/}).click();
  await p.getByRole('button',{name:'Scene library',exact:true}).filter({visible:true}).click();
  await p.locator('[data-scene-library]').waitFor();await noOverflow();
 });
 await context.close();
}
const context=await browser.newContext({viewport:{width:1440,height:900},permissions:['clipboard-read','clipboard-write'],reducedMotion:'reduce'});
const p=await context.newPage();await p.addInitScript(()=>localStorage.setItem('vibeatlas.locale','zh'));await p.goto(base+'/?module=scenes&scene=sales-overview');
await p.getByRole('heading',{name:'场景设计库'}).waitFor();
await p.getByRole('button',{name:'复制场景 Prompt'}).click();const content=await p.evaluate(()=>navigator.clipboard.readText());assert.match(content,/销售分析看板/);
if(screenshots)await p.screenshot({path:path.join(screenshots,'scene-zh-1440.png'),fullPage:true});
console.log('Chinese scene deep link and prompt PASS');await context.close();
}finally{await browser.close();}
console.log('ISSUES',JSON.stringify(issues));if(issues.length)process.exitCode=1;
