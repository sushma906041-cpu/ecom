import {useState} from 'react';import {Link} from 'react-router-dom';import data from '../../data/pricing.json';import fx from '../../data/currencies.json';import {config} from '../../data/site';import {Page} from '../../components/Page';import {PlanCards} from '../../components/PlanCards';import {PlanTable} from '../../components/PlanTable';
const convert=(usd,cur)=>cur==='USD'?usd:usd.replace(/\$([\d,]+)/g,(_,n)=>new Intl.NumberFormat('en',{style:'currency',currency:cur,maximumFractionDigits:0}).format(n.replace(/,/g,'')*fx.rates[cur]));
export function Pricing(){const[cur,set]=useState('USD');
const price=plans=>plans.map(([n,usd,inr,f])=>cur==='INR'?[n,inr,usd,f]:[n,convert(usd,cur),inr,f]);
return <Page title="Pricing" intro="Website development and the store management platform are priced separately.">
<label className="block max-w-xs">Currency<select className="field" value={cur} onChange={e=>set(e.target.value)}>{Object.keys(fx.rates).map(c=><option key={c}>{c}</option>)}</select></label>
{!['USD','INR'].includes(cur)&&<p className="text-sm mt-2">{cur} is an estimate converted from USD at rates of {fx.asOf}.</p>}
<h2>E-commerce website development</h2><PlanCards plans={price(data.website)} action={n=><Link className="btn text-center" to={n==='Basic'?'/templates':'/start-project'}>{n==='Basic'?'Explore templates':n==='Enterprise'?'Discuss with us':'Discuss this plan'}</Link>}/><p className="text-sm mt-3">One-off pricing. Your quotation sets scope; hosting and third-party fees are separate.</p>
<h2>Compare website plans</h2><PlanTable plans={price(data.website)} rows={data.websiteCompare}/>
<h2>SEO and search visibility</h2><p className="lead">Depending on your plan, we set up clear page titles and descriptions, clean URLs, a sitemap, mobile-friendly pages and Google Search Console. These help search engines understand your store. No one can guarantee a Google ranking.</p>
<h2>Store management platform</h2><PlanCards plans={price(data.platform)} action={()=><a className="btn text-center" href={config.register}>Get started</a>}/>
<h2>Compare platform features</h2><PlanTable plans={price(data.platform)} rows={data.compare}/></Page>}
