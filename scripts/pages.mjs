// After build: one index.html per route, plus sitemap.xml and robots.txt for ecomdive.com.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import list from '../src/data/storefronts.json' with {type:'json'};
import {services} from '../src/data/services.js';
import {solutions} from '../src/data/solutions.js';
import {sections,published} from '../src/data/resources/index.js';
const site='https://ecomdive.com',html=readFileSync('dist/index.html','utf8');
const routes=['social','pricing','templates','storefronts','store-management','customer-stories','services','solutions','resources','resources/about-ecomdive',...sections.map(s=>`resources/${s[0]}`),...Object.keys(published).map(k=>`resources/${k}`),'about','contact','start-project',...services.map(s=>`services/${s.slug}`),...solutions.map(s=>`solutions/${s.slug}`),...list.map(s=>`templates/${s.slug}`)];
for(const r of routes){const t=r.split('/').pop().replace(/-/g,' ').replace(/^./,c=>c.toUpperCase());mkdirSync(`dist/${r}`,{recursive:true});writeFileSync(`dist/${r}/index.html`,html.replace(/<title>.*<\/title>/,(()=>{const p=published[r.replace('resources/','')],s=p?{seoTitle:p.seo,meta:p.meta}:solutions.find(x=>r===`solutions/${x.slug}`),title=s?s.seoTitle:`${t} | EcomDive`;return `<title>${title}</title><link rel="canonical" href="${site}/${r}"><meta property="og:title" content="${title}"><meta property="og:url" content="${site}/${r}">${s?`<meta property="og:description" content="${s.meta}">`:''}`})()))}
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...routes].map(r=>`  <url><loc>${site}/${r}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
