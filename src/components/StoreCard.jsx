import { Shot } from './Shot';
import { Link } from 'react-router-dom';

export function StoreCard({s}){return <article className="box h-full"><Shot slug={s.slug} label={`${s.name} storefront`}/><p className="text-sm text-sea mt-3">{s.category}</p><h3 className="font-bold text-lg">{s.name}</h3><p className="text-sm break-all">{s.domain||'Design demo'}</p><p className="my-2">{s.description}</p><div className="flex flex-wrap gap-3 font-bold"><a href={s.demo} target="_blank" rel="noreferrer">{s.domain?'View Live Store':'Open Demo'}</a><Link to={`/templates/${s.slug}`}>Preview Template</Link></div></article>}

export const Store = ({ s }) => <article className="box"><Shot slug={s.slug} label={`${s.name} storefront`}/><p className="mt-3 text-sea">{s.category}</p><p>{s.description}</p><div className="flex flex-wrap gap-4 mt-3 font-bold"><a href={s.demo} target="_blank" rel="noreferrer">View demo</a><Link to={`/storefronts/${s.slug}`}>View details</Link><Link to={`/start-project?template=${s.name}`}>Choose template</Link></div></article>;
