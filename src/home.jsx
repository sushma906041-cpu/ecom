import {ContactLinks} from './contact';
import {Link} from 'react-router-dom';import {Page} from './ui';import {Prices} from './views';import {Templates} from './templates';import {getStorefronts} from './data/catalogue';import {solutions} from './data/solutions';import {pages} from './data/pages';import {config} from './data/site';
const Box=({to,title,text})=><Link className="box" to={to}><b className="block mb-1">{title}</b>{text}</Link>;
export const Solutions=()=><div className="grid3">{solutions.map(s=><Box key={s.slug} to={`/solutions/${s.slug}`} title={s.title} text={s.text}/>)}</div>;
export const Home=()=><Page title="Your online store, built around how you actually sell." intro="We build, move, look after and grow e-commerce stores. Tell us what is not working, and we will agree the scope and price before we start.">
<Link className="btn" to="/start-project">Start your project</Link> <a className="ml-4 underline" href="#templates">See template designs</a>
<p className="box mt-8 !border-tape !border-2"><b>Projects above $300:</b> premium tools at no charge for at least 3 months. Your quotation lists the tools included and what they cost afterwards.</p>
<h2>What we deliver</h2><Solutions/><Link className="inline-block mt-3 underline" to="/services">View all services</Link>
<h2>Live storefront demos</h2><div className="grid3">{getStorefronts().map(s=><Box key={s.id} to={`/storefronts/${s.slug}`} title={s.name} text={s.description}/>)}</div>
<Templates/>
<h2>Why work with us</h2><div className="grid3">{pages['why-choose-us'].items.map(([a,b])=><div className="box" key={a}><b className="block">{a}</b>{b}</div>)}</div><Link className="inline-block mt-3 underline" to="/why-choose-us">More about why us</Link>
<h2>About E-commerce Studio</h2><p className="lead">{pages.about.intro} We would rather tell you a standard platform is enough than sell you a custom build you do not need.</p><Link className="underline" to="/about">Read about us</Link>
<h2>Packages</h2><Prices/>
<h2>Build your website yourself</h2><div className="box"><b>AI website builder: coming soon</b><p>Until it opens, we can build it with you.</p><Link className="underline" to="/start-project">Ask us to build it</Link></div>
<h2>Already a client?</h2><a className="btn" href={config.admin}>Manage your website</a>
<h2>Contact us</h2><p className="mb-4">Share your store, your problem and your budget.</p><Link className="btn" to="/contact">Contact us</Link><ContactLinks/></Page>;
