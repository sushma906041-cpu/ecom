import { useParams, Link } from 'react-router-dom';
import { getStorefronts } from '../../data/catalogue';
import { useState } from 'react';
import { NotFound } from '../info/NotFound';
import { Page } from '../../components/Page';
import { features } from '../platform/StoreManagement';

export function Detail() { const { slug } = useParams(); const s = getStorefronts().find(x => x.slug === slug); const [w, setW] = useState('100%'); if (!s)
    return <NotFound />; return <Page title={s.name} intro={s.description}><p>{s.category}. Starting price: {s.startingPrice}.</p><p>Customisation: {s.customization.join(', ')}.</p><p>Features: {s.features.join(', ') || 'ask us to confirm what this demo supports'}.</p><div className="flex gap-3 my-4">{[['Desktop', '100%'], ['Tablet', '768px'], ['Mobile', '375px']].map(([n, v]) => <button key={n} className="box !py-2" aria-pressed={w === v} onClick={() => setW(v)}>{n}</button>)}</div><iframe title={`${s.name} demo`} src={s.demo} style={{ width: w }} className="max-w-full h-[600px] mx-auto bg-white border" loading="lazy"/><p>Preview blank? <a className="underline" href={s.demo} target="_blank" rel="noreferrer">Open the demo</a>.</p><Link className="btn mt-5" to={`/start-project?template=${s.name}`}>Choose this template</Link></Page>; }
