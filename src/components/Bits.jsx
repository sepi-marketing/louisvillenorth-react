import React, { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Img from './Img.jsx';
import { ease, SplitText } from './Motion.jsx';

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

// Internal routes use the router; everything else is a normal anchor (web links open in a new tab).
export function SmartLink({ to, href, children, ...rest }) {
  const target = to || href;
  if (!isExternal(target)) return <Link to={target} {...rest}>{children}</Link>;
  const blank = /^https?:/.test(target);
  return <a href={target} {...(blank ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>{children}</a>;
}

// Renders verbatim copy with [text](href) links.
export function Rich({ text }) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m, i = 0;
  const s = String(text);
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<SmartLink key={i++} to={m[2]} className="inline-link">{m[1]}</SmartLink>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}

export function Button({ to, href, children, variant = 'primary', icon = true, className = '', ...rest }) {
  const target = to || href;
  const Icon = isExternal(target) ? ArrowUpRight : ArrowRight;
  return (
    <SmartLink to={target} className={`btn btn--${variant} ${className}`} {...rest}>
      <span className="btn__label">{children}</span>
      {icon && <span className="btn__icon"><Icon size={18} strokeWidth={2.2} /></span>}
    </SmartLink>
  );
}

// The Big Four Bridge — the old railroad bridge 2 miles from camp, now a walking/biking bridge to downtown
// Louisville — drawn as a run of camelback truss spans. Used as the site's signature line motif.
const SPAN = 240, H = 70, PANELS = 6, N = 6;
function trussPath() {
  let d = '';
  for (let s = 0; s < N; s++) {
    const x0 = s * SPAN, x1 = x0 + SPAN;
    const top = (x) => { const t = (x - x0) / SPAN; return 100 - (22 + H * 4 * t * (1 - t)) * 0.72; };
    d += `M${x0} 100H${x1}`;
    d += `M${x0} 100` + Array.from({ length: PANELS + 1 }, (_, i) => { const x = x0 + (SPAN / PANELS) * i; return `L${x} ${top(x).toFixed(1)}`; }).join('') + `L${x1} 100`;
    for (let i = 1; i < PANELS; i++) {
      const x = x0 + (SPAN / PANELS) * i;
      d += `M${x} 100V${top(x).toFixed(1)}`;
      const xd = i <= PANELS / 2 ? x - SPAN / PANELS : x + SPAN / PANELS;
      d += `M${x} 100L${xd} ${top(xd).toFixed(1)}`;
    }
  }
  return d;
}
const TRUSS = trussPath();
export function Truss({ className = '', draw = false }) {
  const P = draw ? motion.path : 'path';
  const anim = draw ? { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.4 }, transition: { duration: 2.4, ease } } : {};
  return (
    <svg className={`truss ${className}`} viewBox={`0 0 ${SPAN * N} 104`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <P d={TRUSS} {...anim} />
      <path className="truss__piers" d={Array.from({ length: N + 1 }, (_, i) => `M${i * SPAN - 6} 100h12v4h-12z`).join('')} />
    </svg>
  );
}

// Ohio River current: a soft wave line.
export function River({ className = '' }) {
  return (
    <svg className={`river ${className}`} viewBox="0 0 240 16" aria-hidden="true">
      <path d="M0 8c20 0 20-6 40-6s20 12 40 12 20-12 40-12 20 12 40 12 20-12 40-12 20 6 40 6" />
    </svg>
  );
}

// Wave edge between sections (the riverbank).
export function Bank({ className = '', flip = false }) {
  return (
    <svg className={`bank ${flip ? 'bank--flip' : ''} ${className}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 90V38c120 26 240 34 360 20S600 6 720 10s240 44 360 46 240-30 360-30V90z" />
    </svg>
  );
}

export function Eyebrow({ children, light, className = '', as: T = 'p' }) {
  return <T className={`eyebrow ${light ? 'eyebrow--light' : ''} ${className}`}>{children}</T>;
}

// Inner-page hero: parallax photo, the page's own top heading at its original level (the live pages use an H1 only
// on Activities; the others open with an H2, and Campground Map has no heading — it gets a plain title line).
export function PageHero({ title, level = 'h2', lead, leadLevel = 'h2', image, eyebrow = 'Clarksville, Indiana', children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const trussX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const Lead = leadLevel;
  return (
    <section ref={ref} className="page-hero">
      <motion.div className="page-hero__media" style={{ y, scale }}>
        <Img k={image.k} alt={image.alt} sizes="100vw" eager cover />
      </motion.div>
      <div className="page-hero__shade" />
      <motion.div className="page-hero__truss" style={{ x: trussX }}><Truss draw /></motion.div>
      <motion.div className="page-hero__content container" style={{ opacity: fade }}>
        <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }}>{eyebrow}</motion.p>
        <SplitText as={level} text={title} className="page-hero__title" immediate delay={0.45} />
        {lead && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 1, ease }}>
            <Lead className="page-hero__lead">{lead}</Lead>
          </motion.div>
        )}
        {children}
      </motion.div>
      <Bank className="page-hero__edge" />
    </section>
  );
}

// Brand icon (lucide-react 1.x ships none).
export function Facebook({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.5H7.8v3h2.6V21h3.1z" />
    </svg>
  );
}

export { ArrowRight, ArrowUpRight };
