import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { sendEnquiry } from '../../services/enquiry';
import { Page } from '../../components/Page';
import { ContactLinks } from '../../components/ContactLinks';

export function Enquiry() {
    const [p] = useSearchParams();
    const [j, setJ] = useState('Launch a new store');
    const [msg, setMsg] = useState('');
    async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setMsg('Sending…');
    const r = await sendEnquiry(Object.fromEntries(new FormData(form)), 'New project enquiry');
    if (r.ok) form.reset();
    setMsg(r.message);
  }
  const F = (n, type = 'text', req = false) => <label key={n}>{n}<input className="field" name={n} type={type} required={req}/></label>;
    return <Page title="Start a project" intro="Tell us what your business needs."><ContactLinks /><form onSubmit={send} className="max-w-xl grid gap-4"><label>What do you need?<select name="Need" className="field" value={j} onChange={e => setJ(e.target.value)}>{['Launch a new store', 'Customize my store', 'Migrate platforms', 'Management or maintenance', 'Automate operations', 'API or payment integration', 'Custom software', 'Performance or scale', 'I need guidance'].map(o => <option key={o}>{o}</option>)}</select></label>{F('Name', 'text', true)}{F('Email', 'email', true)}{F('Business name')}{F('Phone or WhatsApp', 'tel')}{j !== 'Launch a new store' && <>{F('Current website', 'url')}{F('Current platform')}</>}{F('Number of products', 'number')}{F('Budget')}{F('Timeline')}<label>Requirements<textarea className="field" name="Requirements" required defaultValue={p.get('template') ? `Template: ${p.get('template')}` : ''}/></label><p className="text-sm">Your details are delivered to us by email through FormSubmit.</p><button disabled={msg === 'Sending…'} className="btn">{msg === 'Sending…' ? 'Sending…' : 'Send enquiry'}</button><p role="status">{msg}</p></form></Page>;
}
