import { config } from '../data/site';
// Request: plain object of form fields. Response: { ok, message }.
// Point VITE_ENQUIRY_URL at the backend when it exists.
const url = import.meta.env.VITE_ENQUIRY_URL || `https://formsubmit.co/ajax/${config.email}`;
export async function sendEnquiry(fields, subject) {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...fields, _subject: subject }) });
    const out = await res.json();
    if (!res.ok || String(out.success) !== 'true') throw new Error(out.message);
    return { ok: true, message: 'Enquiry sent. We will reply by email.' };
  } catch {
    return { ok: false, message: `Not sent. Please email ${config.email}.` };
  }
}
