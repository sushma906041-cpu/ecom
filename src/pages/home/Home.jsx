import { useEffect } from 'react';
import { config } from '../../data/site';
import { Link } from 'react-router-dom';
import { TemplateShowcase } from '../../components/TemplateShowcase';
import { Solutions } from '../../components/SolutionGrid';
import { Delivers } from '../../components/Delivers';
import { Why } from '../../components/WhySection';
import { Reviews } from '../../components/Reviews';
import { Faq } from '../../components/Faq';

export const Part=({label,text,children})=><div className="p-6 text-left flex flex-col"><b className="text-lg">{label}</b><p className="my-2 grow">{text}</p>{children}</div>;

export const link='font-bold text-sea underline';

export function Home(){useEffect(()=>{document.title='EcomDive E-commerce Studio | Online stores built around how you sell'},[]);
return <main>
<section className="-mt-20 pt-36 pb-16 px-5 text-center bg-gradient-to-b from-white to-sea/15">
<h1 className="mx-auto">Your online store, built around <span className="bg-[linear-gradient(transparent_65%,var(--color-tape)_65%)]">how you actually sell.</span></h1>
<p className="lead mx-auto">EcomDive is experienced in building e-commerce websites and business product portfolios, with software tooling and management systems. Tell us what is not working, and we will agree the scope and price before we start.</p>
<div className="max-w-5xl mx-auto mt-10 bg-white rounded-3xl shadow-xl grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/15">
<Part label="Manage your store" text="Manage your website, inventory and product catalogue from the admin section."><a className={link} href={config.admin}>Manage website →</a></Part>
<Part label="Build with AI" text="Start your e-commerce store with AI, with inventory management from early on."><span className="self-start bg-tape rounded-full px-3 py-1 text-sm font-bold">Coming soon</span></Part>
<Part label="Explore storefronts" text="Visit storefronts for different businesses before building. Then we shape the design around yours."><Link className={link} to="/storefronts">Explore storefronts →</Link></Part></div></section>
<div className="max-w-6xl mx-auto px-5 pb-16">
<TemplateShowcase/>
<h2>What we deliver</h2><Solutions/>
<Delivers/></div><Why title="Why bring our technology to your e-commerce business"/>
<section className="bg-ink text-white px-5 py-16"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"><h2 className="!mt-0 !text-4xl">About EcomDive E-commerce Studio</h2><div><p className="text-lg">We build, improve, migrate, maintain and scale the technology behind online businesses. If a standard platform is enough for you, we will say so.</p><Link className="btn mt-5" to="/about">Read about us</Link></div></div></section>
<Reviews/><Faq/></main>}
