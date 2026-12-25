import { ContactLinks } from './contact';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { config, nav } from './data/site';
export function Page({ title, intro, children }) {
    useEffect(() => { document.title = `${title} | E-commerce Studio`; document.querySelector('meta[name=description]')?.setAttribute('content', intro || title); }, [title, intro]);
    return <main className="max-w-6xl mx-auto px-5 py-14"><h1>{title}</h1>{intro && <p className="lead">{intro}</p>}{children}</main>;
}
export function Layout({ children }) {
    const [open, set] = useState(false);
    const { pathname } = useLocation();
    useEffect(() => { set(false); scrollTo(0, 0); }, [pathname]);
    const apps = <>{config.aiBuilder && <a href={config.aiBuilder}>Build with AI</a>}<a href={config.admin}>Manage Website</a></>;
    return <><header className="sticky top-0 z-10 bg-ink text-white"><div className="max-w-6xl mx-auto px-5 py-3 flex flex-wrap items-center gap-4"><Link to="/" className="font-extrabold mr-auto">E-commerce Studio</Link><button className="lg:hidden" aria-expanded={open} onClick={() => set(!open)}>Menu</button><nav className={`${open ? 'flex' : 'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row gap-3 text-sm`}>{nav.map(([n, u]) => <NavLink key={u} to={u}>{n}</NavLink>)}{apps}<Link to="/start-project" className="text-tape font-bold">Start a Project</Link></nav></div></header>{children}
    <footer className="bg-ink text-white px-5 py-10"><div className="max-w-6xl mx-auto flex flex-wrap gap-5">{[...nav, ['Process', '/process'], ['Portfolio', '/portfolio'], ['FAQs', '/faq'], ['Compare', '/compare'], ['Privacy', '/privacy-policy'], ['Terms', '/terms']].map(([n, u]) => <Link key={u} to={u}>{n}</Link>)}{apps}<ContactLinks /><p className="w-full">© 2026 E-commerce Studio</p></div></footer></>;
}
