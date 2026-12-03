import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { site, nav, contact, booking } from '../data/site.js';
import { footer } from '../data/content.js';
import { lockScroll } from '../lib/lenis.js';
import { ease } from './Motion.jsx';
import { Button, Truss } from './Bits.jsx';
import Img from './Img.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 480 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => { lockScroll(open); }, [open]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''} ${hidden ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container navbar">
        <NavLink to="/" className="brand" aria-label={`${site.name} – home`}>
          <span className="brand__logo"><Img k={site.logo} alt="Louisville North Campground logo" eager sizes="160px" /></span>
        </NavLink>

        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <a className="navbar__phone hide-md" href={contact.phoneHref}><Phone size={15} /> {contact.phone}</a>
          <Button href={booking} className="btn--sm hide-sm">{footer.headerCta}</Button>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            <span className="burger__lines" aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="drawer" data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease }}>
            <motion.nav className="drawer__nav" aria-label="Mobile" initial="hidden" animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.2 } } }}>
              {nav.map((n, i) => (
                <motion.div key={n.to} variants={{ hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
                  <NavLink to={n.to} end className={({ isActive }) => `drawer__link ${isActive ? 'is-active' : ''}`}>
                    <span className="drawer__num">{String(i + 1).padStart(2, '0')}</span>{n.label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
            <motion.div className="drawer__contact" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }}>
              <a href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a>
              <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
              <a href={contact.directions} target="_blank" rel="noopener"><MapPin size={16} /> {contact.address}</a>
              <Button href={booking}>{footer.headerCta}</Button>
            </motion.div>
            <div className="drawer__truss"><Truss /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
