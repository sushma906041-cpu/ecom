import {Footer} from './Footer';
import { services } from '../data/services';
import { Solutions } from './SolutionGrid';
import { solutions } from '../data/solutions';
import { Services } from './ServiceGrid';
import { Templates } from './DesignConcepts';
import { getStorefronts } from '../data/catalogue';
import { useState, useEffect } from 'react';
import { useLocation, Link, NavLink } from 'react-router-dom';
import { nav, config } from '../data/site';
import { ContactLinks } from './ContactLinks';

export const svc=services.map(s=>({to:`/services/${s.slug}`,title:s.title,text:s.short,icon:s.icon}));

export const menus={Solutions:['/solutions',solutions.map(s=>({to:`/solutions/${s.slug}`,title:s.title,text:s.text,icon:s.icon,links:s.delivers}))],Services:['/services',svc,'Complete e-commerce solutions, designed around your business.'],
Templates:['/templates',getStorefronts().filter(s=>s.featured).map(s=>({to:`/templates/${s.slug}`,title:s.name,text:s.category}))],
Resources:['/resources',[['Blog','/resources/blog'],['What we provide','/resources/what-we-provide'],['About us','/resources/about-ecomdive'],['Learn','/resources/learn'],['How to build','/resources/how-to-build']].map(([title,to])=>({title,to}))]
};

export function Layout({children}){const[open,setOpen]=useState(false);const[menu,setMenu]=useState('');const{pathname}=useLocation();
const close=()=>{setOpen(false);setMenu('')};useEffect(()=>{close();scrollTo(0,0)},[pathname]);
return <><header className="sticky top-0 z-20 px-3 pt-3" onKeyDown={e=>e.key==='Escape'&&close()}>
<div className="relative max-w-6xl mx-auto bg-white border border-ink rounded-3xl lg:rounded-full px-5 py-2 flex flex-wrap items-center gap-x-6 gap-y-3">
<Link to="/" className="font-extrabold text-lg mr-auto"><span className="inline-block w-4 h-4 rounded-full bg-tape mr-2"/><span className="text-2xl">EcomDive</span><span className="hidden xl:inline text-xs ml-2">E-commerce Studio</span></Link>
<button className="lg:hidden font-bold py-2" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
<nav className={`${open?'flex':'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row lg:items-center gap-4 text-sm max-h-[70vh] overflow-y-auto lg:max-h-none lg:overflow-visible pb-2 lg:pb-0`}>
{Object.entries(menus).map(([name,[base,items,note]])=><div key={name}><button className="font-medium" aria-expanded={menu===name} onClick={()=>setMenu(menu===name?'':name)}>{name} ▾</button>
{menu===name&&<div className={`box mt-2 lg:absolute lg:right-0 lg:top-full lg:max-h-[75vh] lg:overflow-y-auto grid gap-4 ${items[0].text?'lg:w-[640px] lg:grid-cols-2':'lg:w-64'}`}>{note&&<p className="col-span-full">{note}</p>}{items.map(x=><div key={x.to}><Link to={x.to} onClick={close} className="flex gap-3">{x.icon&&<svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 fill-none stroke-sea" strokeWidth="1.6" aria-hidden="true"><path d={x.icon}/></svg>}<span><b>{x.title} →</b>{x.text&&<span className="block">{x.text}</span>}</span></Link>{x.links&&<div className="pl-9 mt-1 grid gap-1">{x.links.map(([n,u])=><Link key={n} to={u.startsWith('/')?u:`/services/${u}`} onClick={close} className="underline">{n}</Link>)}</div>}</div>)}{name!=='Resources'&&<Link className="col-span-full font-bold underline" to={note?'/start-project':base} onClick={close}>{note?'Discuss Your Project':`All ${name.toLowerCase()}`}</Link>}</div>}</div>)}
{[['Storefronts','/storefronts'],['Pricing','/pricing'],['Contact','/contact']].map(([n,u])=><NavLink key={u} to={u}>{n}</NavLink>)}
<a href={config.admin}>Login</a><a href={config.register} className="btn !py-2 !rounded-full text-center">Get started</a></nav></div></header>{children}
<Footer/></>}
