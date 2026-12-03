import React, { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, LoaderCircle, CircleCheck, ShieldCheck } from 'lucide-react';
import { footer } from '../data/content.js';
import { site, nav, contact, booking } from '../data/site.js';
import { submitForm, NEWSLETTER_ENDPOINT } from '../lib/forms.js';
import { SplitText, Reveal, Stagger, StaggerItem, ease } from './Motion.jsx';
import { Button, Truss, Bank } from './Bits.jsx';
import Img from './Img.jsx';

// Newsletter sign-up (an Elementor form on the live site). Posts to VITE_NEWSLETTER_ENDPOINT (or the contact
// endpoint); with neither set, it opens the visitor's email app addressed to the campground.
function Newsletter() {
  const n = footer.newsletter;
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('company')) return;
    setState('sending'); setError('');
    try {
      const r = await submitForm({ endpoint: NEWSLETTER_ENDPOINT, subject: 'Newsletter sign-up – Louisville North Campground', data: { Email: fd.get('email') } });
      setState(r.via === 'mailto' ? 'idle' : 'sent');
      if (r.via !== 'mailto') form.reset();
    } catch (err) { setError(err.message); setState('idle'); }
  };
  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <h3 className="newsletter__title">{n.h3}</h3>
      <p className="newsletter__text">{n.text[0]} <em>{n.text[1]}</em></p>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="newsletter__row">
        <label htmlFor="nl-email" className="sr-only">{n.label}</label>
        <input id="nl-email" name="email" type="email" required maxLength={254} placeholder={n.label} autoComplete="email" />
        <button type="submit" className="newsletter__send" disabled={state === 'sending'}>
          <span>{n.submit}</span>{state === 'sending' ? <LoaderCircle size={16} className="spin" /> : <Send size={16} />}
        </button>
      </div>
      <p className="newsletter__privacy"><ShieldCheck size={14} /> {n.privacy}</p>
      {error && <p className="form__error" role="alert">{error}</p>}
      <AnimatePresence>
        {state === 'sent' && (
          <motion.p className="form__ok" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease }}>
            <CircleCheck size={16} /> Thank you — you’re on the list.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <Bank className="site-footer__edge" flip />
      <div className="container footer-cta">
        <SplitText as="h2" text={footer.h2} className="footer-cta__title" />
        <Reveal delay={0.2}><Button href={booking}>{footer.cta}</Button></Reveal>
      </div>
      <div className="footer-truss"><Truss draw /></div>

      <div className="container footer-main">
        <Reveal className="footer-main__news"><Newsletter /></Reveal>
        <Stagger className="footer-main__contact" gap={0.1}>
          <StaggerItem><a href={contact.directions} target="_blank" rel="noopener" className="fline"><MapPin size={18} /><span><p>{contact.address}</p></span></a></StaggerItem>
          <StaggerItem><a href={contact.phoneHref} className="fline"><Phone size={18} /><span><p>{contact.phone}</p></span></a></StaggerItem>
          <StaggerItem><a href={`mailto:${contact.email}`} className="fline"><Mail size={18} /><span><p>{contact.email}</p></span></a></StaggerItem>
        </Stagger>
      </div>

      <div className="container footer-grid">
        <Link to="/" className="footer-brand" aria-label={`${site.name} – home`}>
          <span className="footer-brand__logo"><Img k={site.logo} alt="" sizes="180px" /></span>
        </Link>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        </nav>
      </div>
      <div className="container footer-bottom">
        <h2 className="footer-bottom__copy">{footer.copyright}</h2>
      </div>
    </footer>
  );
}
