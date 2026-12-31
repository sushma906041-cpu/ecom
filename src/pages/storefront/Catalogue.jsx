import { getStorefronts, categories } from '../../data/catalogue';
import { useState } from 'react';
import { Page } from '../../components/Page';
import { Store } from '../../components/StoreCard';
import { Link } from 'react-router-dom';

export function Catalogue() {
    const all = getStorefronts();
    const [q, setQ] = useState('');
    const [c, setC] = useState('');
    const [sort, setSort] = useState('order');
    const list = all.filter(s => (!c || s.category === c) && s.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => sort === 'new' ? b.added.localeCompare(a.added) : sort === 'featured' ? +b.featured - +a.featured : a.order - b.order);
    const cats = [...new Set([...categories, ...all.map(s => s.category)])];
    return <Page title="Storefronts" intro="Pick a starting design, then make it yours."><input aria-label="Search templates" placeholder="Search by name" className="field" value={q} onChange={e => setQ(e.target.value)}/><select aria-label="Sort" className="field" value={sort} onChange={e => setSort(e.target.value)}><option value="order">Recommended order</option><option value="new">Newest</option><option value="featured">Featured</option></select><div className="flex flex-wrap gap-2 my-4">{['', ...cats].map(x => <button key={x} aria-pressed={c === x} onClick={() => setC(x)} className={`box !py-2 ${c === x ? '!bg-tape' : ''}`}>{x || 'All'} ({x ? all.filter(s => s.category === x).length : all.length})</button>)}</div>{list.length ? <div className="grid3">{list.map(s => <Store key={s.id} s={s}/>)}</div> : <p>No templates match. Clear the search, or <Link className="underline" to="/start-project">ask for a custom design</Link>.</p>}</Page>;
}
