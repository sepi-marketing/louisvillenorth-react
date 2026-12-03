import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navigation, Copy, Check, Expand, MapPinned, FileText, ChevronDown } from 'lucide-react';
import { campgroundMap as m } from '../data/content.js';
import { contact } from '../data/site.js';
import { Reveal, SplitText, ClipReveal, Stagger, StaggerItem, ease } from '../components/Motion.jsx';
import { PageHero, Button, River } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';

function Zoomable({ item, onOpen, className = '', sizes }) {
  return (
    <button className={`zoomable ${className}`} onClick={onOpen} aria-label={`Enlarge: ${item.alt}`}>
      <Img k={item.k} alt={item.alt} sizes={sizes} />
      <span className="zoomable__hint"><Expand size={16} /> Enlarge</span>
    </button>
  );
}

function InfoText() {
  const t = m.infoText;
  const [open, setOpen] = useState(false);
  return (
    <div className="infotext">
      <button className="infotext__toggle" aria-expanded={open} aria-controls="infotext" onClick={() => setOpen((o) => !o)}>
        <FileText size={18} /> Read the General Information as text <ChevronDown size={18} className={open ? 'is-up' : ''} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id="infotext" className="infotext__body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }}>
            <div className="infotext__inner">
              <ol className="infotext__rules">{t.rules.map((r) => <li key={r}>{r}</li>)}</ol>
              <p className="infotext__evict"><strong>{t.evict}</strong></p>
              <div className="infotext__cols">
                <div><p className="infotext__h">Area Attractions:</p><dl>{t.attractions.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
                <div>
                  <p className="infotext__h">Miles From Louisville North:</p><dl>{t.miles.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                  <p className="infotext__h">Antenna TV Channels: (Up to 30 Channels)</p><dl className="infotext__tv">{t.channels.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </div>
              </div>
              <p className="infotext__h">Campground Facilities:</p>
              <ol className="infotext__fac">{t.facilities.map((f) => <li key={f}>{f}</li>)}</ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CampgroundMap() {
  const zoomItems = [m.siteMap, m.areaMap, m.infoSheet];
  const [lightbox, openAt] = useLightbox(zoomItems);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${contact.geo.lat}, ${contact.geo.lng}`); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <>
      <PageHero title={m.title} level="p" image={m.hero} />

      <section className="sitemap">
        <div className="container">
          <ClipReveal className="sitemap__frame" r={30}>
            <Zoomable item={m.siteMap} onOpen={() => openAt(0)} sizes="(max-width: 1300px) 100vw, 1280px" />
          </ClipReveal>
        </div>
      </section>

      <section className="directions">
        <div className="container">
          <div className="directions__head">
            <SplitText as="h2" text={m.h2} className="display" />
            <River />
          </div>
          <Stagger className="routes" gap={0.1}>
            {m.routes.map((r, i) => (
              <StaggerItem key={r.from} className="route">
                <span className="route__shield" aria-hidden="true"><small>From</small>{r.from}</span>
                <p>{r.text}</p>
                <span className="route__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="gps">
            <MapPinned size={28} className="gps__icon" />
            <p className="gps__text">{m.gps}</p>
            <div className="gps__actions">
              <button className="btn btn--dark btn--sm" onClick={copy}><span className="btn__label">{copied ? 'Copied' : 'Copy coordinates'}</span><span className="btn__icon">{copied ? <Check size={16} /> : <Copy size={16} />}</span></button>
              <Button href={contact.directions} className="btn--sm">Get directions</Button>
            </div>
          </Reveal>
          <ClipReveal className="areamap" r={30}>
            <Zoomable item={m.areaMap} onOpen={() => openAt(1)} sizes="(max-width: 1300px) 100vw, 1280px" />
          </ClipReveal>
        </div>
      </section>

      <section className="info">
        <div className="container info__grid">
          <div className="info__copy">
            <SplitText as="h2" text={m.h2Info} className="display" />
            <InfoText />
          </div>
          <ClipReveal className="info__sheet" r={26} from="right">
            <Zoomable item={m.infoSheet} onOpen={() => openAt(2)} sizes="(max-width: 900px) 100vw, 50vw" />
          </ClipReveal>
        </div>
      </section>
      {lightbox}
    </>
  );
}
