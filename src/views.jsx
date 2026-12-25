import { ContactLinks } from './contact';
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Page } from './ui';
import { services } from './data/services';
import { categories, getStorefronts, packages } from './data/catalogue';
import { pages } from './data/pages';
import { config } from './data/site';
const Cards = ({ items }) => <div className="grid3">{items.map(([a, b]) => <div className="box" key={a}><h3 className="font-bold mb-2">{a}</h3><p>{b}</p></div>)}</div>;
const Services = () => <div className="grid3">{services.filter(s => s.published).map(s => <Link className="box" key={s.slug} to={`/services/${s.slug}`}><b>{s.title}</b><p>{s.solution}</p></Link>)}</div>;
export const Prices = () => <><div className="grid3">{packages.map(([n, p, d]) => <div className="box" key={n}><h3 className="font-bold">{n}</h3><p className="text-2xl font-bold text-sea my-2">{p}</p><p>{d}</p><Link className="btn mt-4" to="/start-project">Discuss {n}</Link></div>)}</div><p className="lead">Starting ranges in USD. Projects above $300 get premium tools at no charge for at least 3 months, as listed in the quotation. Features are not all included at every price point. Hosting, third-party services, payment fees, extra integrations, bulk product entry and maintenance are confirmed separately.</p></>;
const Store = ({ s }) => <article className="box"><div className="h-32 bg-sea text-white rounded-md grid place-items-center text-2xl font-bold">{s.name}</div><p className="mt-3 text-sea">{s.category}</p><p>{s.description}</p><div className="flex flex-wrap gap-4 mt-3 font-bold"><a href={s.demo} target="_blank" rel="noreferrer">View demo</a><Link to={`/storefronts/${s.slug}`}>View details</Link><Link to={`/start-project?template=${s.name}`}>Choose template</Link></div></article>;
export const ServiceList = () => <Page title="Services" intro="Build, run and grow your commerce technology."><Services /></Page>;
export function ServicePage() { const { slug } = useParams(); const s = services.find(x => x.slug === slug && x.published); if (!s)
    return <NotFound />; return <Page title={s.title} intro={s.problem}><h2>What we deliver</h2><p className="lead">{s.solution}</p><Cards items={s.features.map(f => [f, 'Included when agreed in your project scope.'])}/><h2>Next step</h2><Link className="btn" to="/start-project">Discuss {s.title.toLowerCase()}</Link></Page>; }
export const Pricing = () => <Page title="Pricing" intro="Five starting points. Your quotation sets the exact scope."><Prices /></Page>;
export function Catalogue() {
    const all = getStorefronts();
    const [q, setQ] = useState('');
    const [c, setC] = useState('');
    const [sort, setSort] = useState('order');
    const list = all.filter(s => (!c || s.category === c) && s.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => sort === 'new' ? b.added.localeCompare(a.added) : sort === 'featured' ? +b.featured - +a.featured : a.order - b.order);
    const cats = [...new Set([...categories, ...all.map(s => s.category)])];
    return <Page title="Storefronts" intro="Pick a starting design, then make it yours."><input aria-label="Search templates" placeholder="Search by name" className="field" value={q} onChange={e => setQ(e.target.value)}/><select aria-label="Sort" className="field" value={sort} onChange={e => setSort(e.target.value)}><option value="order">Recommended order</option><option value="new">Newest</option><option value="featured">Featured</option></select><div className="flex flex-wrap gap-2 my-4">{['', ...cats].map(x => <button key={x} aria-pressed={c === x} onClick={() => setC(x)} className={`box !py-2 ${c === x ? '!bg-tape' : ''}`}>{x || 'All'} ({x ? all.filter(s => s.category === x).length : all.length})</button>)}</div>{list.length ? <div className="grid3">{list.map(s => <Store key={s.id} s={s}/>)}</div> : <p>No templates match. Clear the search, or <Link className="underline" to="/start-project">ask for a custom design</Link>.</p>}</Page>;
}
export function Detail() { const { slug } = useParams(); const s = getStorefronts().find(x => x.slug === slug); const [w, setW] = useState('100%'); if (!s)
    return <NotFound />; return <Page title={s.name} intro={s.description}><p>{s.category}. Starting price: {s.startingPrice}.</p><p>Customisation: {s.customization.join(', ')}.</p><p>Features: {s.features.join(', ') || 'ask us to confirm what this demo supports'}.</p><div className="flex gap-3 my-4">{[['Desktop', '100%'], ['Tablet', '768px'], ['Mobile', '375px']].map(([n, v]) => <button key={n} className="box !py-2" aria-pressed={w === v} onClick={() => setW(v)}>{n}</button>)}</div><iframe title={`${s.name} demo`} src={s.demo} style={{ width: w }} className="max-w-full h-[600px] mx-auto bg-white border" loading="lazy"/><p>Preview blank? <a className="underline" href={s.demo} target="_blank" rel="noreferrer">Open the demo</a>.</p><Link className="btn mt-5" to={`/start-project?template=${s.name}`}>Choose this template</Link></Page>; }
export const Compare = () => <Page title="Understand your options" intro="No option is best for every business."><div className="overflow-x-auto"><table className="box w-full min-w-[640px] text-left [&_td]:p-3 [&_th]:p-3"><tbody>{[['Area', 'Shopify', 'WooCommerce', 'E-commerce Studio'], ['Approach', 'Hosted platform', 'Open-source on WordPress', 'Development partnership'], ['Customization', 'Themes, apps, extensions', 'Themes, plugins, code', 'Business-specific development'], ['Infrastructure', 'Managed by Shopify', 'You or a provider', 'Depends on architecture'], ['Maintenance', 'Platform core managed', 'Owner or provider', 'As agreed'], ['Integrations', 'Apps and APIs', 'Plugins and APIs', 'Existing and custom'], ['Workflows', 'Depends on plan and extensions', 'Highly customizable', 'Built to your requirements'], ['Catalogue growth', 'Subject to plan and apps', 'Depends on hosting', 'No per-product development fee in scope'], ['Support', 'Platform and ecosystem', 'Community and providers', 'Direct, per agreement'], ['Pricing', 'Subscription plus extras', 'Hosting and extensions', 'Project plus running costs']].map(r => <tr key={r[0]} className="border-b">{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i}>{c}</th>)}</tr>)}</tbody></table></div><h2>Which fits?</h2><Cards items={[['Shopify', 'You want managed infrastructure and standard selling flows.'], ['WooCommerce', 'You want WordPress content and control of hosting.'], ['Custom or hybrid', 'Your workflows or integrations exceed what extensions do well.']]}/><Link className="btn mt-6" to="/start-project">Get a platform recommendation</Link></Page>;
export function Enquiry() {
    const [p] = useSearchParams();
    const [j, setJ] = useState('Launch a new store');
    const [msg, setMsg] = useState('');
    async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setMsg('Sending…');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${config.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'New project enquiry' })
      });
      const out = await res.json();
      if (!res.ok || String(out.success) !== 'true') throw new Error(out.message);
      form.reset();
      setMsg('Enquiry sent. We will reply by email.');
    } catch {
      setMsg(`Your enquiry was not sent. Please email ${config.email} instead.`);
    }
  }
  const F = (n, type = 'text', req = false) => <label key={n}>{n}<input className="field" name={n} type={type} required={req}/></label>;
    return <Page title="Start a project" intro="Tell us what your business needs."><ContactLinks /><form onSubmit={send} className="max-w-xl grid gap-4"><label>What do you need?<select name="Need" className="field" value={j} onChange={e => setJ(e.target.value)}>{['Launch a new store', 'Customize my store', 'Migrate platforms', 'Management or maintenance', 'Automate operations', 'API or payment integration', 'Custom software', 'Performance or scale', 'I need guidance'].map(o => <option key={o}>{o}</option>)}</select></label>{F('Name', 'text', true)}{F('Email', 'email', true)}{F('Business name')}{F('Phone or WhatsApp', 'tel')}{j !== 'Launch a new store' && <>{F('Current website', 'url')}{F('Current platform')}</>}{F('Number of products', 'number')}{F('Budget')}{F('Timeline')}<label>Requirements<textarea className="field" name="Requirements" required defaultValue={p.get('template') ? `Template: ${p.get('template')}` : ''}/></label><p className="text-sm">Your details are delivered to us by email through FormSubmit.</p><button disabled={msg === 'Sending…'} className="btn">{msg === 'Sending…' ? 'Sending…' : 'Send enquiry'}</button><p role="status">{msg}</p></form></Page>;
}
export function Info({ id }) { const p = pages[id]; return <Page title={p.title} intro={p.intro}><Cards items={p.items}/></Page>; }
export const NotFound = () => <Page title="Page not found"><Link className="btn mt-5" to="/">Go to home</Link></Page>;
