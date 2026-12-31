import { services } from '../data/services';
import { Link } from 'react-router-dom';

export const Services = () => <div className="grid3">{services.filter(s => s.published).map(s => <Link className="box" key={s.slug} to={`/services/${s.slug}`}><b>{s.title}</b><p>{s.solution}</p></Link>)}</div>;
