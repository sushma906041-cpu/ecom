import { useParams, Navigate, Link } from 'react-router-dom';
import { findService } from '../../data/services';
import { useState } from 'react';
import { NotFound } from '../info/NotFound';
import { sendEnquiry } from '../../services/enquiry';
import { Page } from '../../components/Page';
import { Templates } from '../../components/DesignConcepts';
import { Why } from '../../components/WhySection';

export const panel='rounded-2xl bg-white p-5 shadow-xl text-ink';

export const Flow=({items,color})=><div className="flex flex-wrap gap-2 items-center">{items.map((x,i)=><span key={x} className="rounded-lg border-2 px-3 py-2" style={{borderColor:color}}><b>{i+1}.</b> {x}</span>)}</div>;

export function Visual({s}){const c=s.color,bar={background:c},i=s.slug;
if(i==='ecommerce-development')return <div className={panel}><div className="h-32 rounded-lg grid place-items-center text-white text-2xl font-serif" style={bar}>Your brand here</div><div className="grid grid-cols-3 gap-2 mt-2">{[1,2,3].map(n=><div key={n} className="h-20 rounded bg-ink/10"/>)}</div></div>;
if(i==='ecommerce-management')return <div className={panel}><div className="grid grid-cols-2 gap-2">{['Orders 128','Revenue $4,200','Products 86','Pending 7'].map(x=><b key={x} className="bg-paper rounded p-3">{x}</b>)}</div><p className="text-xs mt-3">Recent activity: order packed · stock updated. Illustrative sample data.</p></div>;
if(i==='custom-development-integrations')return <div className={panel+' text-center'}><b className="block rounded p-3 text-white" style={bar}>Website → Backend → Database</b><div className="grid grid-cols-3 gap-2 mt-3 text-sm">{['Payments','Inventory','CRM','Shipping','Analytics','Your tools'].map(x=><span key={x} className="border rounded p-2">{x}</span>)}</div></div>;
if(i==='ai-business-automation')return <div className={panel+' grid gap-2'}><p className="justify-self-end rounded-xl p-3 text-white" style={bar}>Do you have a gift under $30?</p><p className="bg-paper rounded-xl p-3">Yes. The canvas tote and journal fit. Shall I compare them?</p><small>Example conversation</small></div>;
if(i==='mobile-scalable-commerce')return <div className="flex justify-center gap-4">{['Browse','Cart'].map(x=><div key={x} className="w-36 border-8 border-ink rounded-3xl bg-white text-ink p-2"><b>{x}</b>{[1,2,3].map(n=><div key={n} className="h-12 rounded mt-2 opacity-70" style={bar}/>)}</div>)}</div>;
return <div className={panel}>{['Updates','Backups','Performance checks','Bug fixes'].map(x=><p key={x} className="flex justify-between border-b py-2">{x}<b style={{color:c}}>Scheduled</b></p>)}</div>}

export function ServicePage(){const{slug}=useParams();const s=findService(slug);const[msg,setMsg]=useState('');
if(!s)return <NotFound/>;if(s.slug!==slug)return <Navigate replace to={`/services/${s.slug}`}/>;
async function send(e){e.preventDefault();const form=e.currentTarget;setMsg('Sending…');const r=await sendEnquiry(Object.fromEntries(new FormData(form)),`Enquiry: ${s.title}`);if(r.ok)form.reset();setMsg(r.message)}
const dark=s.slug==='custom-development-integrations';const F=(n,type='text',req)=><label>{n}<input className="field" name={n} type={type} required={req}/></label>;
return <Page title={s.title} intro={s.desc} bare><section className={`px-5 py-16 ${dark?'bg-ink text-white':''}`} style={dark?{}:{background:`linear-gradient(#fff,${s.color}22)`}}><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center"><div><p className="text-sm mb-4"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / {s.title}</p><h1 className="!text-4xl md:!text-5xl">{s.head}</h1><p className="lead">{s.desc}</p><a className="btn" href="#contact">{s.cta}</a> <a className="ml-3 underline" href="#provide">Explore what we provide</a></div><Visual s={s}/></div></section>
<div className="max-w-6xl mx-auto px-5 pb-14"><h2>Challenges we solve</h2><div className="grid sm:grid-cols-4 gap-3">{s.problems.map(x=><p key={x} className="border-l-4 pl-3" style={{borderColor:s.color}}>{x}</p>)}</div>
<h2 id="provide">What we provide</h2><div className="grid md:grid-cols-2 gap-x-10">{s.caps.map(([a,b],i)=><div key={a} className="border-t py-4"><b style={{color:s.color}}>0{i+1} {a}</b><p>{b}</p></div>)}</div>
{s.slug==='ecommerce-development'&&<><Templates limit={3}/><Link className="ml-4 underline" to="/storefronts">See live demos</Link><p className="mt-2">More designs will be added.</p></>}
<h2>How we work</h2><Flow items={s.process} color={s.color}/></div>
<Why title="Why work with us"/>
<div className="max-w-6xl mx-auto px-5 pb-14"><div className="box mt-10"><b>Packages from under $100 to $10,000+</b> <Link className="underline ml-3" to="/pricing">Compare packages</Link></div>
<h2>Frequently asked questions</h2>{s.faqs.map(([q,a])=><details key={q} className="box mb-2"><summary className="font-bold cursor-pointer">{q}</summary><p className="mt-2">{a}</p></details>)}
<section id="contact" className="grid md:grid-cols-2 gap-8 mt-14 scroll-mt-28"><div><h2 className="!mt-0">{s.endTitle}</h2><p>{s.end}</p><p className="mt-4">Tell us what you’re planning. We’ll discuss your requirements, suggest suitable solutions and provide a clear project scope before getting started.</p></div>
<form key={s.slug} onSubmit={send} className="grid gap-3">{F('Name','text',true)}{F('Business email','email',true)}{F('Company or brand')}<label>Service<input className="field" name="Service" readOnly value={s.title}/></label>{F('Current website URL','url')}<label>Project requirements<textarea className="field" name="Requirements" required/></label>{F('Budget range')}<small>Sent to us by email through FormSubmit.</small><button className="btn" disabled={msg==='Sending…'}>{s.endCta}</button><p role="status">{msg}</p></form></section></div></Page>}
