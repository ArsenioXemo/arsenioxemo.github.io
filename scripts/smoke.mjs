import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
for (const path of ['index.html','blog/index.html','projects/index.html','about/index.html','privacy/index.html','learning/index.html']) {
 const html=readFileSync('dist/'+path,'utf8');
 assert.match(html, /lang="es"/);
 assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/arsenioxemo\.github\.io\//);
 assert.match(html, /property="og:title"/);
 assert.match(html, /property="og:description"/);
 assert.match(html, /id="main-content"/);
 assert.match(html, /analytics-reject/);
 assert.doesNotMatch(html, /<script[^>]+src=["']https:\/\/tracker\.metricool\.com/);
}
assert.match(readFileSync('dist/rss.xml','utf8'), /<rss version="2.0"/);
console.log('Static smoke checks passed');

const about = readFileSync('dist/about/index.html','utf8');
assert.match(about, /itemtype="https:\/\/schema\.org\/Person"/);
assert.match(about, /itemprop="name"/);
for (const url of ['https://github.com/ArsenioXemo','https://www.linkedin.com/in/arsenio-p%C3%A9rez-l%C3%B3pez/','https://www.salesforce.com/trailblazer/arsenioper']) {
 assert.ok(about.includes('itemprop="sameAs" href="'+url+'"'), 'Missing profile: '+url);
}
for (const match of about.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) {
 assert.ok(existsSync('dist'+match[1]), 'Missing image: '+match[1]);
}
console.log('Professional profile and SEO checks passed');

const home = readFileSync('dist/index.html','utf8');
assert.match(home, /id="xemo-host"/);
assert.match(home, /prefers-reduced-motion/);
for (const asset of ['xemo-welcome.webp','xemo-static.webp']) {
 assert.ok(existsSync('dist/images/'+asset), 'Missing host asset: '+asset);
}
const learning = readFileSync('dist/learning/index.html','utf8');
assert.match(learning, /Inteligencia artificial/);
assert.match(learning, /Ingeniería y seguridad/);
assert.match(learning, /Data &amp; Analytics/);
console.log('Learning and welcome host checks passed');

const editorialAsset = JSON.parse(readFileSync('src/editorial-assets/senior-wizard-of-oz.json','utf8'));
const emittedCover = readFileSync('dist/images/blog/senior-wizard-of-oz.webp');
assert.deepEqual(emittedCover, Buffer.from(editorialAsset.base64,'base64'));
assert.equal(emittedCover.length,123478);
assert.equal((await import('node:crypto')).createHash('sha1').update('blob '+emittedCover.length+'\0').update(emittedCover).digest('hex'),'dfbd76058700e6c0e022ad482601a2c07598742b');
console.log('Editorial asset byte-for-byte verification passed');

const pilotArticle = readFileSync('dist/blog/senior-wizard-of-oz/index.html','utf8');
assert.match(pilotArticle,/Ser Senior no significa ser el mago de Oz/);
assert.ok(pilotArticle.includes('/images/blog/senior-wizard-of-oz.webp'));
const pilotFeed = readFileSync('dist/rss.xml','utf8');
const allBlogSlugs = ['kiss-architecture','responsible-automation','understand-your-code','senior-wizard-of-oz','el-pedido-que-nadie-recibio','numero-51','numero-51-con-ia','quitate-lo-hago-yo','quien-recibe-la-alerta'];
assert.equal((pilotFeed.match(/<item>/g)||[]).length,allBlogSlugs.length);
for (const slug of allBlogSlugs) {
 const link = '<link>https://arsenioxemo.github.io/blog/'+slug+'/</link>';
 assert.equal(pilotFeed.split(link).length-1,1,'Unique RSS entry: '+slug);
 assert.ok(existsSync('dist/blog/'+slug+'/index.html'));
}
assert.equal((pilotFeed.match(/<link>https:\/\/arsenioxemo\.github\.io\/blog\/senior-wizard-of-oz\/<\/link>/g)||[]).length,1);
console.log('ART-004 RSS pilot checks passed');

const erpArticle = readFileSync('dist/blog/el-pedido-que-nadie-recibio/index.html','utf8');
const erpLog = readFileSync('dist/recursos/el-pedido-que-nadie-recibio.log','utf8').trimEnd().split('\n');
assert.equal(erpLog.length,45);
assert.ok(erpLog.every((line,i)=>line.startsWith(String(i+1).padStart(2,'0')+' ')));
assert.match(erpArticle, /El pedido que nadie recibió/);
assert.match(erpArticle, /<details>\s*<summary>Ver la solución/);
assert.ok(erpArticle.includes('/recursos/el-pedido-que-nadie-recibio.log'));
assert.ok(erpArticle.includes('/images/blog/el-pedido-que-nadie-recibio.webp'));
assert.ok(existsSync('dist/images/blog/el-pedido-que-nadie-recibio.webp'));
assert.equal((pilotFeed.match(/<link>https:\/\/arsenioxemo\.github\.io\/blog\/el-pedido-que-nadie-recibio\/<\/link>/g)||[]).length,1);
console.log('ERP challenge checks passed');

const recovered = {'numero-51':'7537306178536497152','numero-51-con-ia':'7538258033941032961','quitate-lo-hago-yo':'7539028653662171136','quien-recibe-la-alerta':'7543331826384306176'};
const listing=readFileSync('dist/blog/index.html','utf8');
for (const [slug, share] of Object.entries(recovered)) {
 const article = readFileSync('dist/blog/'+slug+'/index.html','utf8');
 assert.ok(listing.includes('/blog/'+slug));
 assert.ok(article.includes('https://www.linkedin.com/feed/update/urn:li:share:'+share));
 assert.ok(article.includes('/images/blog/'+slug+'.webp'));
 const cover = readFileSync('dist/images/blog/'+slug+'.webp');
 assert.ok(cover.length <= 150000);
 assert.equal(cover.toString('ascii',8,12),'WEBP');
}
console.log('Editorial recovery checks passed');
assert.ok(erpArticle.includes('id="erp-challenge-log"'));
assert.ok(erpArticle.includes('id="erp-study"'));
assert.ok(erpArticle.includes('src="/erp-challenge.js"'));
assert.ok(existsSync('dist/erp-challenge.js'));
for (const slug of allBlogSlugs.filter(s=>s!=='el-pedido-que-nadie-recibio')) {
 assert.ok(!readFileSync('dist/blog/'+slug+'/index.html','utf8').includes('src="/erp-challenge.js"'));
}
