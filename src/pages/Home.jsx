import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowDown, Zap, Ruler, Tv, Signpost } from 'lucide-react';
import { home, amenities as amenityPage } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, SplitText, ScrollWords, ClipReveal, CountUp, Stagger, StaggerItem, Parallax, ease } from '../components/Motion.jsx';
import { Button, Truss, Bank, River, Eyebrow } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { scrollToId } from '../lib/lenis.js';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function Hero() {
  const h = home.hero;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '32%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 160]);
  // H1 = small "Welcome to" line + large "Louisville North Campground RV, Tent, and Cabin Camping" (the live site's
  // repeated "Welcome to" was dropped with the owner's approval).
  const words = h.h1.split(' ');
  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__media" style={{ y }}>
        <div className="hero__zoom"><Img k={h.image.k} alt={h.image.alt} sizes="100vw" eager cover /></div>
      </motion.div>
      <div className="hero__shade" />
      <motion.div className="container hero__content" style={{ opacity: fade, y: lift }}>
        <motion.h1 className="hero__title" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } }}>
          <span className="hero__lead">
            <span className="split__mask"><motion.span className="split__word" variants={{ hidden: { y: '115%' }, show: { y: '0%', transition: { duration: 1, ease } } }}>{h.h1Lead}</motion.span></span>
          </span>{' '}
          <b className="hero__main">
            {words.map((w, i) => (
              <React.Fragment key={i}>
                <span className="split__mask">
                  <motion.span className={`split__word ${/^(RV,|Tent,|and|Cabin|Camping)$/.test(w) ? 'hero__accent' : ''}`} variants={{ hidden: { y: '115%', rotate: 3 }, show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease } } }}>{w}</motion.span>
                </span>{i < words.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </b>
        </motion.h1>
        <motion.div className="hero__row" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }}>
          <p className="hero__tagline"><River /> {h.tagline}</p>
          <div className="hero__ctas">
            <Button href={booking}>Book Here</Button>
            <button className="btn btn--ghost" onClick={() => scrollToId('about', -40)}>
              <span className="btn__label">{home.about.h5}</span><span className="btn__icon"><ArrowDown size={18} /></span>
            </button>
          </div>
        </motion.div>
      </motion.div>
      {/* Rotating badge: the site's tagline set on a circle around the Big Four Bridge truss. */}
      <motion.div className="hero__badge" aria-hidden="true" style={{ rotate: spin }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, duration: 1.1, ease }}>
        <svg viewBox="0 0 200 200">
          <defs><path id="badge-circle" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
          <text><textPath href="#badge-circle">{`${h.tagline} • ${h.tagline} • `.toUpperCase()}</textPath></text>
        </svg>
        <span className="hero__badge-core"><Signpost size={30} /><small>I-65<br />Exit 1</small></span>
      </motion.div>
      <Bank className="hero__edge" />
    </section>
  );
}

function About() {
  const a = home.about;
  const stats = [
    { Icon: Ruler, value: 70, suffix: ' ft', label: 'Max pull thru' },
    { Icon: Zap, value: 50, suffix: ' amp', label: '20, 30 and 50 Amp Full Hookups' },
    { Icon: Tv, value: 30, suffix: '', label: 'up to 30 channels' },
  ];
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div className="about__copy">
          <Reveal><Eyebrow as="h5">{a.h5}</Eyebrow></Reveal>
          <ScrollWords text={a.paragraphs[0]} className="about__big" />
          <Reveal><p className="about__p">{a.paragraphs[1]}</p></Reveal>
          <Stagger className="stats" gap={0.12}>
            {stats.map(({ Icon, value, suffix, label }) => (
              <StaggerItem key={label} className="stat" aria-hidden="true">
                <Icon size={20} className="stat__icon" />
                <CountUp value={value} suffix={suffix} className="stat__num" />
                <span className="stat__label">{label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="about__media">
          <ClipReveal className="about__img about__img--a" r={28}><Parallax speed={0.08}><Img k="uploads/2024/04/DSC_1131-scaled-1.jpg" alt="RV sites under shade trees" sizes="(max-width: 900px) 100vw, 40vw" /></Parallax></ClipReveal>
          <ClipReveal className="about__img about__img--b" r={24} delay={0.2} from="left"><Img k="uploads/2024/04/Gallery-12.jpeg" alt="Campground convenience store, gasoline and propane sign" sizes="(max-width: 900px) 60vw, 22vw" /></ClipReveal>
          <motion.div className="about__truss" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}><Truss draw /></motion.div>
        </div>
      </div>
    </section>
  );
}

// Pinned horizontal run of the three ways to stay (desktop); a simple stack on small screens.
function Stays() {
  const section = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(home.stays.length - 1, Math.floor(v * home.stays.length * 0.999))));
  useIsoLayoutEffect(() => {
    const measure = () => {
      const wide = window.matchMedia('(min-width: 1000px)').matches;
      setDist(wide && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  return (
    <section ref={section} className="stays" style={dist ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="stays__sticky">
        <div className="container stays__head">
          <p className="stays__count" aria-hidden="true"><span>{String(active + 1).padStart(2, '0')}</span> / {String(home.stays.length).padStart(2, '0')}</p>
          <div className="stays__bar" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
        </div>
        <motion.div ref={track} className="stays__track" style={{ x }}>
          {home.stays.map((s, i) => (
            <article key={s.h2} className="stay-card">
              <div className="stay-card__media">
                <Img k={s.image.k} alt={s.image.alt} sizes="(max-width: 1000px) 100vw, 55vw" cover />
                <span className="stay-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="stay-card__body">
                <SplitText as="h2" text={s.h2} className="stay-card__title" />
                <p className="stay-card__text"><strong>{s.strong}</strong> {s.text}</p>
                <Button href={booking}>{home.book}</Button>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AmenitiesBand() {
  const a = home.amenities;
  const words = amenityPage.groups.flatMap((g) => g.items);
  return (
    <section className="band">
      <div className="band__bg"><Parallax speed={0.16}><Img k={a.image.k} alt="" sizes="100vw" /></Parallax></div>
      <div className="band__shade" />
      <div className="container band__inner">
        <Reveal className="band__card">
          <SplitText as="h2" text={a.h2} className="display display--light" />
          <p>{a.text}</p>
          <Button to="/amenities/" variant="light">{a.cta}</Button>
        </Reveal>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((n) => <span key={n}>{words.map((w) => <React.Fragment key={w}>{w}<i>✦</i></React.Fragment>)}</span>)}
        </div>
      </div>
    </section>
  );
}

function Slider({ slides }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const go = (d) => { setDir(d); setI((v) => (v + d + slides.length) % slides.length); };
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5200);
    return () => clearInterval(t);
  });
  return (
    <div className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div className="slider__stage">
        {/* Every slide stays in the markup (prerendered, crawlable); only the current one is shown. */}
        {slides.map((s, n) => (
          // The incoming slide wipes in on top; the outgoing one stays whole underneath and resets once covered.
          <motion.div key={s.k} className="slider__slide" aria-hidden={n !== i} style={{ zIndex: n === i ? 2 : 1 }}
            initial={false}
            animate={n === i
              ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 1.1, ease } }
              : { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', scale: 1.08, transition: { delay: 1.15, duration: 0 } }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3}
            onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}>
            <Img k={s.k} alt={s.alt} sizes="(max-width: 900px) 100vw, 55vw" cover draggable={false} />
          </motion.div>
        ))}
      </div>
      <div className="slider__ui">
        <button onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={20} /></button>
        <div className="slider__dots">
          {slides.map((s, n) => <button key={s.k} className={n === i ? 'is-on' : ''} onClick={() => { setDir(n > i ? 1 : -1); setI(n); }} aria-label={`Photo ${n + 1}`} />)}
        </div>
        <button onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}

function Attractions() {
  const a = home.attractions;
  return (
    <section className="local">
      <div className="container">
        <SplitText as="h2" text={a.h2} className="display local__title" />
        <div className="local__grid">
          <Reveal className="local__copy">
            <h2 className="local__sub">{a.h2b}</h2>
            <River />
            <p>{a.text}</p>
            <Button to="/local-attractions/" variant="dark">{a.cta}</Button>
          </Reveal>
          <Reveal className="local__media" delay={0.15}><Slider slides={a.slides} /></Reveal>
        </div>
      </div>
      <div className="local__truss"><Truss draw /></div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stays />
      <AmenitiesBand />
      <Attractions />
    </>
  );
}
