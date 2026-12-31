import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStorefronts } from '../../data/catalogue';
import { NotFound } from '../info/NotFound';
import { Page } from '../../components/Page';
import { Shot } from '../../components/Shot';

export const parts=[['Full desktop view','homepage'],['Mobile preview','mobile'],['Product listing','products'],['Product detail','product-detail'],['Admin management','dashboard']];

export function DesignPreview({src,name}){const[w,set]=useState('100%');
return <section className="mb-8"><h2>Try the design</h2><div className="flex flex-wrap gap-2 mb-3">{[['Desktop','100%'],['Tablet','768px'],['Mobile','375px']].map(([n,v])=><button key={n} aria-pressed={w===v} className={`box !py-2 ${w===v?'!bg-tape':''}`} onClick={()=>set(v)}>{n}</button>)}<a className="underline self-center" href={src} target="_blank" rel="noreferrer">Open full screen</a></div><iframe title={`${name} design demo`} src={src} loading="lazy" style={{width:w}} className="max-w-full h-[640px] mx-auto block bg-white border rounded-lg"/></section>}

export function TemplatePage(){const{slug}=useParams();const s=getStorefronts().find(x=>x.slug===slug);if(!s)return <NotFound/>;
return <Page title={`${s.name} template`} intro={`${s.category}. ${s.description}`}><p className="box mb-5">These are design previews. The live store is the deployed version and may differ.</p><Shot key={slug} slug={slug} label={`${s.name} preview`}/><div className="flex flex-wrap gap-3 my-5"><a className="btn" href={s.demo} target="_blank" rel="noreferrer">{s.domain?'View Live Store':'Open Demo'}</a><Link className="btn" to={`/start-project?template=${encodeURIComponent(s.name)}`}>Request This Template</Link></div>
{s.design&&<DesignPreview key={slug} src={s.design} name={s.name}/>}<div className="grid gap-5 md:grid-cols-2">{parts.map(([n,f])=><figure key={slug+f}><figcaption className="font-bold mb-2">{n}</figcaption><Shot slug={slug} file={f} label={`${s.name}: ${n}`}/></figure>)}</div>
<h2>What we can build with this design</h2><div className="grid3">{[['Pages and navigation','Home, categories, products, cart and policy pages, with menus shaped around your catalogue.'],['Cart and checkout','Configured with a payment provider available to you.'],['Management and integrations','Products, inventory, orders and APIs as agreed in scope.'],['Responsive design','Adjusted for phone, tablet and desktop.']].map(([a,b])=><div className="box" key={a}><b className="block">{a}</b>{b}</div>)}</div></Page>}
