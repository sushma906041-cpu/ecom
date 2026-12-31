import { solutions } from '../data/solutions';
import { Link } from 'react-router-dom';

export const shapes=[
<><rect x="70" y="14" width="60" height="72" rx="8"/><circle cx="100" cy="40" r="12" className="fill-tape"/><rect x="82" y="64" width="36" height="8" rx="4" className="fill-tape"/></>,
<>{[0,1,2].map(i=><rect key={i} x={45+i*40} y={50-i*14} width="30" height={32+i*14} rx="4"/>)}<rect x="40" y="86" width="120" height="5" className="fill-tape"/></>,
<><path d="M50 50H150M100 20V80" stroke="#176b70" strokeWidth="5"/>{[[50,50],[150,50],[100,20],[100,80]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="11"/>)}<circle cx="100" cy="50" r="17" className="fill-tape"/></>,
<><polyline points="40,76 75,54 105,62 160,20" fill="none" stroke="#176b70" strokeWidth="7"/><circle cx="160" cy="20" r="10" className="fill-tape"/></>,
<><path d="M100 12C128 30 128 58 112 72H88C72 58 72 30 100 12Z"/><circle cx="100" cy="40" r="9" className="fill-tape"/><path d="M88 76L100 94L112 76Z" className="fill-tape"/></>];

export const Solutions=()=><div className="grid3">{solutions.map((s,i)=><Link className="box !p-0 overflow-hidden hover:shadow-lg" key={s.slug} to={`/solutions/${s.slug}`}><svg viewBox="0 0 200 100" aria-hidden="true" className="w-full bg-sea/10 fill-sea">{shapes[i]}</svg><div className="p-5"><b className="block mb-1">{s.title}</b>{s.text}<span className="block mt-3 font-bold text-sea">See what we deliver →</span></div></Link>)}</div>;
