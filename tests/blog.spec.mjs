import {test,expect} from '@playwright/test';
const slugs=['kiss-architecture','responsible-automation','understand-your-code'];
for(const slug of slugs){
 test('article '+slug,async({page})=>{
  const violations=[];
  await page.addInitScript(()=>{window.__blogCsp=[];document.addEventListener('securitypolicyviolation',e=>window.__blogCsp.push(e.violatedDirective));});
  await page.goto('/blog/'+slug+'/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content','article');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',new RegExp(slug+'\\.webp$'));
  const image=page.locator('article figure img');
  await expect(image).toBeVisible();
  await expect.poll(()=>image.evaluate(i=>i.naturalWidth)).toBeGreaterThan(0);
  await expect(image).toHaveAttribute('alt',/\S/);
  await expect(page.locator('article nav a').first()).toBeVisible();
  for(const link of await page.locator('article nav a').all()){
   const href=await link.getAttribute('href');
   expect(await page.evaluate(id=>!!document.getElementById(id),decodeURIComponent(href.slice(1)))).toBeTruthy();
  }
  await expect(page.getByText(/min de lectura/)).toBeVisible();
  await expect(page.getByRole('link',{name:'Compartir en LinkedIn'})).toHaveAttribute('href',/^https:\/\/www\.linkedin\.com\//);
  await expect(page.getByRole('heading',{name:'Continuemos la conversación'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Conecta conmigo en LinkedIn'})).toHaveAttribute('href',/^https:\/\/www\.linkedin\.com\/in\//);
  await expect(page.getByRole('link',{name:'Ver publicación en LinkedIn'})).toHaveCount(0);
  await page.setViewportSize({width:320,height:720});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  expect(await page.evaluate(()=>window.__blogCsp)).toEqual(violations);
 });
}
test('blog listing and RSS',async({page,request})=>{
 await page.goto('/blog/');
 for(const slug of slugs) await expect(page.locator('a[href*="'+slug+'"]').first()).toBeVisible();
 const response=await request.get('/rss.xml');
 expect(response.ok()).toBeTruthy();
 const xml=await response.text();
 for(const slug of slugs) expect(xml).toContain('/blog/'+slug);
});

const recoveredArticles = [
 ['numero-51','7537306178536497152'],
 ['numero-51-con-ia','7538258033941032961'],
 ['quitate-lo-hago-yo','7539028653662171136'],
 ['quien-recibe-la-alerta','7543331826384306176'],
];
for (const [slug, share] of recoveredArticles) {
 test('recovered article '+slug, async({page,request})=>{
  const result=await page.goto('/blog/'+slug+'/');
  expect(result.status()).toBe(200);
  await expect(page.locator('article h1')).toBeVisible();
  await expect(page.locator('article figure img')).toHaveAttribute('alt',/\S/);
  await expect.poll(()=>page.locator('article figure img').evaluate(i=>i.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('link',{name:'Ver publicación en LinkedIn'})).toHaveAttribute('href','https://www.linkedin.com/feed/update/urn:li:share:'+share);
  await expect(page.getByRole('navigation',{name:'Índice del artículo'})).toBeVisible();
  await page.setViewportSize({width:320,height:720});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  const rss=await request.get('/rss.xml');
  expect((await rss.text()).split('<link>https://arsenioxemo.github.io/blog/'+slug+'/</link>').length-1).toBe(1);
 });
}
