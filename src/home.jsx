import {Why} from './why';
import {useEffect} from 'react';import {Link} from 'react-router-dom';
import {Prices} from './views';import {Templates} from './templates';import {solutions} from './data/solutions';import {pages} from './data/pages';import {config} from './data/site';
const shapes=[
<><rect x="70" y="14" width="60" height="72" rx="8"/><circle cx="100" cy="40" r="12" className="fill-tape"/><rect x="82" y="64" width="36" height="8" rx="4" className="fill-tape"/></>,
<>{[0,1,2].map(i=><rect key={i} x={45+i*40} y={50-i*14} width="30" height={32+i*14} rx="4"/>)}<rect x="40" y="86" width="120" height="5" className="fill-tape"/></>,
<><path d="M50 50H150M100 20V80" stroke="#176b70" strokeWidth="5"/>{[[50,50],[150,50],[100,20],[100,80]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="11"/>)}<circle cx="100" cy="50" r="17" className="fill-tape"/></>,
<><polyline points="40,76 75,54 105,62 160,20" fill="none" stroke="#176b70" strokeWidth="7"/><circle cx="160" cy="20" r="10" className="fill-tape"/></>,
<><path d="M100 12C128 30 128 58 112 72H88C72 58 72 30 100 12Z"/><circle cx="100" cy="40" r="9" className="fill-tape"/><path d="M88 76L100 94L112 76Z" className="fill-tape"/></>];
export const Solutions=()=><div className="grid3">{solutions.map((s,i)=><Link className="box !p-0 overflow-hidden hover:shadow-lg" key={s.slug} to={`/solutions/${s.slug}`}><svg viewBox="0 0 200 100" aria-hidden="true" className="w-full bg-sea/10 fill-sea">{shapes[i]}</svg><div className="p-5"><b className="block mb-1">{s.title}</b>{s.text}<span className="block mt-3 font-bold text-sea">See what we deliver →</span></div></Link>)}</div>;
const Part=({label,text,children})=><div className="p-6 text-left flex flex-col"><b className="text-lg">{label}</b><p className="my-2 grow">{text}</p>{children}</div>;
const link='font-bold text-sea underline';
export function Home(){useEffect(()=>{document.title='E-commerce Studio | Online stores built around how you sell'},[]);
return <main>
<section className="-mt-20 pt-36 pb-16 px-5 text-center bg-gradient-to-b from-white to-sea/15">
<h1 className="mx-auto">Your online store, built around <span className="bg-[linear-gradient(transparent_65%,var(--color-tape)_65%)]">how you actually sell.</span></h1>
<p className="lead mx-auto">We build, move, look after and grow e-commerce stores. Tell us what is not working, and we will agree the scope and price before we start.</p>
<div className="max-w-5xl mx-auto mt-10 bg-white rounded-3xl shadow-xl grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/15">
<Part label="Manage your store" text="Manage your website, inventory and product catalogue from the admin section."><a className={link} href={config.admin}>Manage website →</a></Part>
<Part label="Build with AI" text="Start your e-commerce store with AI, with inventory management from early on."><span className="self-start bg-tape rounded-full px-3 py-1 text-sm font-bold">Coming soon</span></Part>
<Part label="Explore storefronts" text="Visit storefronts for different businesses before building. Then we shape the design around yours."><Link className={link} to="/storefronts">Explore storefronts →</Link></Part></div></section>
<div className="max-w-6xl mx-auto px-5 pb-16">
<div className="mt-14"><Templates limit={3}/><Link className="ml-4 underline" to="/templates">More templates</Link></div>
<h2>What we deliver</h2><Solutions/>
</div><Why title="Why bring our technology to your e-commerce business"/>
<section className="bg-ink text-white px-5 py-16"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"><h2 className="!mt-0 !text-4xl">About E-commerce Studio</h2><div><p className="text-lg">We build, improve, migrate, maintain and scale the technology behind online businesses. If a standard platform is enough for you, we will say so.</p><Link className="btn mt-5" to="/about">Read about us</Link></div></div></section>
<section className="bg-sea/10 px-5 py-16"><div className="max-w-6xl mx-auto"><h2 className="!mt-0 text-center">Packages</h2><Prices/></div></section></main>}
