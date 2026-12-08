import {mkdir,writeFile,cp,rm} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as page from '../src/render.ts';
import {services} from '../content/services.ts';
import {projects,articles} from '../content/site.ts';

export const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.join(root,'dist');
const configured=process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'');
const origin=configured?new URL(configured).origin:'';
export const routes:[string,string,string,string][]=[
  ['','Digital marketing, creative & Shopify','Aureon plans campaigns, creates product content and builds conversion-focused websites and Shopify stores.',page.home()],
  ...services.map(s=>[s.slug,s.name,s.intro,page.servicePage(s)] as [string,string,string,string]),
  ['about-us','About Us','Meet the disciplines behind Aureon and learn how we work together.',page.about()],
  ['faqs',"FAQ's",'Answers about project planning, pricing, approvals and delivery.',page.faqPage()],
  ['case-studies','Case Studies','Explore Aureon project inquiries and approved case studies.',page.listing('projects')],
  ['marketing-insights','Marketing Insights','Aureon’s editorial collection on campaigns, creative and ecommerce.',page.listing('articles')],
  ['contact-us','Start a Project','Contact Aureon with your project brief and preferred service.',page.contactPage()],
  ['privacy','Privacy & site terms','How Aureon handles information supplied in a project inquiry.',page.privacy()],
];
for (const [base,collection] of [['case-studies',projects],['marketing-insights',articles]] as const) {
  const used=new Set();
  for (const story of collection.filter(s=>s.approved)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(story.slug)||used.has(story.slug)) throw Error('Invalid or duplicate story slug: '+story.slug);
    used.add(story.slug);routes.push([base+'/'+story.slug,story.title,story.summary,page.storyPage(base,story)]);
  }
}
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await cp(path.join(root,'public'),output,{recursive:true});
for (const [slug,title,desc,body] of routes) {
  const folder=path.join(output,slug);
  await mkdir(folder,{recursive:true});
  await writeFile(path.join(folder,'index.html'),page.layout(slug,title,desc,body,origin));
}
await writeFile(path.join(output,'404.html'),page.layout('404','Page not found','Return to Aureon.',page.notFound(),origin));
if(origin) await writeFile(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([slug])=>'<url><loc>'+page.esc(origin+'/'+(slug?slug+'/':''))+'</loc></url>').join('')+'</urlset>');
await writeFile(path.join(output,'robots.txt'),'User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''));
console.log('Built '+routes.length+' public pages and a custom 404.');
