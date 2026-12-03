import { contact } from '../data/site.js';

// The live site's forms (WPForms contact form, Elementor newsletter form) posted to WordPress. The static site
// posts to a form endpoint (Formspree, Web3Forms, Basin, the /api/contact serverless function, ...) set in .env —
// see .env.example. With no endpoint configured, the visitor's email app opens pre-filled to the campground.
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';
export const NEWSLETTER_ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT || CONTACT_ENDPOINT;

export async function submitForm({ endpoint = CONTACT_ENDPOINT, subject, data }) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ _subject: subject, ...data }),
    });
    const accepted = endpoint !== '/api/contact' || (await res.json().catch(() => null))?.ok === true;
    if (!res.ok || !accepted) throw new Error(`Something went wrong sending the form. Please call us at ${contact.phone}.`);
    return { via: 'endpoint' };
  }
  const text = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { via: 'mailto' };
}
