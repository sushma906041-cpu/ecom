import faqs from '../data/faqs.json';
export const Faq=()=><section className="max-w-6xl mx-auto px-5 pb-16"><h2 className="!mt-0">Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q} className="box mb-2"><summary className="font-bold cursor-pointer">{q}</summary><p className="mt-2">{a}</p></details>)}</section>;
