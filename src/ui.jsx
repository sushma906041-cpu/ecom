import {useEffect,useState} from 'react';import {Link,NavLink,useLocation} from 'react-router-dom';
import {ContactLinks} from './contact';import {config,nav} from './data/site';import {services} from './data/services';import {solutions} from './data/solutions';
export function Page({title,intro,children,bare}){
useEffect(()=>{document.title=`${title} | E-commerce Studio`;document.querySelector('meta[name=description]')?.setAttribute('content',intro||title)},[title,intro]);
if(bare)return <main>{children}</main>;
return <main className="max-w-6xl mx-auto px-5 py-14"><h1>{title}</h1>{intro&&<p className="lead">{intro}</p>}{children}</main>}
const svc=services.map(s=>({to:`/services/${s.slug}`,title:s.title,text:s.short,icon:s.icon}));
const menus={Solutions:['/solutions',solutions.map(s=>({to:`/solutions/${s.slug}`,title:s.title,text:s.text}))],Services:['/services',svc,'Complete e-commerce solutions, designed around your business.'],
Resources:['/resources',[['Blog','/resources/blog'],['What we provide','/services'],['About us','/about'],['Learn','/resources/learn'],['How to build','/resources/how-to-build']].map(([title,to])=>({title,to}))]};
export function Layout({children}){const[open,setOpen]=useState(false);const[menu,setMenu]=useState('');const{pathname}=useLocation();
const close=()=>{setOpen(false);setMenu('')};useEffect(()=>{close();scrollTo(0,0)},[pathname]);
return <><header className="sticky top-0 z-20 px-3 pt-3" onKeyDown={e=>e.key==='Escape'&&close()}>
<div className="relative max-w-6xl mx-auto bg-white border border-ink rounded-3xl lg:rounded-full px-5 py-2 flex flex-wrap items-center gap-x-6 gap-y-3">
<Link to="/" className="font-extrabold text-lg mr-auto"><span className="inline-block w-4 h-4 rounded-full bg-tape mr-2"/>E-commerce Studio</Link>
<button className="lg:hidden font-bold py-2" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
<nav className={`${open?'flex':'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row lg:items-center gap-4 text-sm max-h-[70vh] overflow-y-auto lg:max-h-none lg:overflow-visible pb-2 lg:pb-0`}>
{Object.entries(menus).map(([name,[base,items,note]])=><div key={name}><button className="font-medium" aria-expanded={menu===name} onClick={()=>setMenu(menu===name?'':name)}>{name} ▾</button>
{menu===name&&<div className={`box mt-2 lg:absolute lg:right-0 lg:top-full grid gap-4 ${items[0].text?'lg:w-[640px] lg:grid-cols-2':'lg:w-64'}`}>{note&&<p className="col-span-full">{note}</p>}{items.map(x=><Link key={x.to} to={x.to} onClick={close} className="flex gap-3">{x.icon&&<svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 fill-none stroke-sea" strokeWidth="1.6" aria-hidden="true"><path d={x.icon}/></svg>}<span><b>{x.title} →</b><span className="block">{x.text}</span></span></Link>)}<Link className="col-span-full font-bold underline" to={note?'/start-project':base} onClick={close}>{note?'Discuss Your Project':`All ${name.toLowerCase()}`}</Link></div>}</div>)}
{[['Storefronts','/storefronts'],['Templates','/templates'],['Contact','/contact']].map(([n,u])=><NavLink key={u} to={u}>{n}</NavLink>)}
<Link to="/start-project" className="btn !py-2 !rounded-full text-center">Start a Project</Link></nav></div></header>{children}
<footer className="bg-ink text-white px-5 py-10"><div className="max-w-6xl mx-auto flex flex-wrap gap-5">{[...nav,['Templates','/templates'],['Process','/process'],['Portfolio','/portfolio'],['FAQs','/faq'],['Compare','/compare'],['Privacy','/privacy-policy'],['Terms','/terms']].map(([n,u])=><Link key={u} to={u}>{n}</Link>)}<a href={config.admin}>Manage Website</a>{config.aiBuilder&&<a href={config.aiBuilder}>Build with AI</a>}<ContactLinks/><p className="w-full">© 2026 E-commerce Studio</p></div></footer></>}
