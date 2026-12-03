import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, CircleCheck, LoaderCircle, Navigation } from 'lucide-react';
import { contactPage as c } from '../data/content.js';
import { contact } from '../data/site.js';
import { submitForm, CONTACT_ENDPOINT } from '../lib/forms.js';
import { Reveal, Stagger, StaggerItem, ease } from '../components/Motion.jsx';
import { PageHero, SmartLink } from '../components/Bits.jsx';

// The live form (WPForms): First / Last name, Email (required), Comment or Message, Submit.
function ContactForm() {
  const f = c.form;
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('company')) return; // honeypot
    setState('sending'); setError('');
    try {
      const name = `${fd.get('first') || ''} ${fd.get('last') || ''}`.trim();
      const result = await submitForm({ subject: 'Website message – Louisville North Campground', data: { Name: name, Email: fd.get('email'), Message: fd.get('message') } });
      setState(result.via === 'mailto' ? 'idle' : 'sent');
      if (result.via !== 'mailto') form.reset();
    } catch (err) { setError(err.message); setState('idle'); }
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <div className="field">
          <input maxLength={100} id="cf-first" name="first" type="text" placeholder=" " autoComplete="given-name" />
          <label htmlFor="cf-first">{f.first}</label>
        </div>
        <div className="field">
          <input maxLength={100} id="cf-last" name="last" type="text" placeholder=" " autoComplete="family-name" />
          <label htmlFor="cf-last">{f.last}</label>
        </div>
      </div>
      <div className="field">
        <input maxLength={254} id="cf-email" name="email" type="email" placeholder=" " required autoComplete="email" />
        <label htmlFor="cf-email">{f.email} <span aria-hidden="true">*</span></label>
      </div>
      <div className="field">
        <textarea maxLength={10000} id="cf-message" name="message" rows={5} placeholder=" " />
        <label htmlFor="cf-message">{f.message}</label>
      </div>
      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        <span className="btn__label">{f.submit}</span>
        <span className="btn__icon">{state === 'sending' ? <LoaderCircle size={18} className="spin" /> : <Send size={18} />}</span>
      </button>
      {!CONTACT_ENDPOINT && <p className="form__note">Sending opens your email app with the message ready to go to {contact.email}.</p>}
      {error && <p className="form__error" role="alert">{error}</p>}
      <AnimatePresence>
        {state === 'sent' && (
          <motion.p className="form__ok" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease }}>
            <CircleCheck size={18} /> Thank you — we’ll respond as soon as possible.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  const [mapOn, setMapOn] = useState(false);
  const boxes = [
    { Icon: Phone, label: 'Call', value: contact.phone, href: contact.phoneHref },
    { Icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { Icon: MapPin, label: 'Visit', value: contact.address, href: contact.directions },
  ];
  return (
    <>
      <PageHero title={c.h2} level="h2" image={c.hero} />

      <section className="contact">
        <div className="container contact__grid">
          <Reveal className="contact__card">
            <p className="contact__intro">{c.intro.replace(contact.phone, '')}<a href={contact.phoneHref} className="inline-link">{contact.phone}</a></p>
            <ContactForm />
          </Reveal>
          <Stagger className="contact__boxes" gap={0.1}>
            {boxes.map(({ Icon, label, value, href }) => (
              <StaggerItem key={label}>
                <SmartLink to={href} className="cbox">
                  <span className="cbox__icon"><Icon size={20} /></span>
                  <span className="cbox__text"><small>{label}</small><span>{value.includes('@') ? <>{value.split('@')[0]}<wbr />@{value.split('@')[1]}</> : value}</span></span>
                </SmartLink>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="map">
        <div className="container">
          <Reveal className="map__frame">
            {mapOn ? (
              <iframe src={contact.mapEmbed} title="900 Marriott Dr, Clarksville, IN 47129" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button className="map__placeholder" onClick={() => setMapOn(true)}>
                <span className="map__pin"><Navigation size={26} /></span>
                <span>Show interactive map</span>
                <small>Loads Google Maps</small>
              </button>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
