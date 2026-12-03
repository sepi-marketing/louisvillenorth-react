import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, animate } from 'motion/react';

export const ease = [0.22, 1, 0.36, 1];

// Fade/slide an element in when it scrolls into view.
export function Reveal({ children, as = 'div', delay = 0, y = 40, x = 0, scale = 1, className, amount = 0.2, ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

// Parent + child pair that staggers children into view.
export function Stagger({ children, as = 'div', className, gap = 0.08, amount = 0.15, ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }} {...rest}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, as = 'div', className, y = 30, ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M className={className} variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }} {...rest}>
      {children}
    </M>
  );
}

// Word-by-word masked headline reveal. Keeps the real heading text for SEO / screen readers.
export function SplitText({ text, as = 'h2', className = '', delay = 0, stagger = 0.07, immediate = false }) {
  const M = motion[as] || motion.h2;
  const lines = String(text).split('\n');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.3 } };
  let n = 0;
  return (
    <M className={`split ${className}`} initial="hidden" {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {lines.map((line, li) => (
        <React.Fragment key={li}>
          {li > 0 && <br />}
          {line.split(' ').filter(Boolean).map((w, i, arr) => (
            <React.Fragment key={`${li}-${i}-${n++}`}>
              <span className="split__mask">
                <motion.span className="split__word" variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 1, ease } } }}>
                  {w}
                </motion.span>
              </span>
              {i < arr.length - 1 ? ' ' : null}
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </M>
  );
}

// Element that drifts vertically as the page scrolls past it.
export function Parallax({ children, speed = 0.12, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.div className="parallax__inner" style={{ y }}>{children}</motion.div>
    </div>
  );
}

// Image that un-clips (curtain wipe) into view. The outer box is what gets observed: Chrome's
// IntersectionObserver applies an element's own clip-path, so a fully clipped element never "enters" view.
export function ClipReveal({ children, className = '', delay = 0, from = 'bottom', r = 22 }) {
  const clip = { bottom: `inset(100% 0% 0% 0% round ${r}px)`, left: `inset(0% 100% 0% 0% round ${r}px)`, right: `inset(0% 0% 0% 100% round ${r}px)` }[from];
  return (
    <motion.div className={`clip-reveal ${className}`} style={{ borderRadius: r }} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div className="clip-reveal__inner" variants={{ hidden: { clipPath: clip }, show: { clipPath: `inset(0% 0% 0% 0% round ${r}px)`, transition: { duration: 1.25, ease, delay } } }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

// Paragraph whose words brighten one by one as it scrolls through the viewport (scroll-linked, reversible).
// Renders the full text as real words, so it reads normally for SEO / screen readers / no-JS.
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span className="sw__word" style={{ opacity }}>{children}</motion.span>;
}
export function ScrollWords({ text, as = 'p', className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = String(text).split(' ');
  const T = as;
  return (
    <T ref={ref} className={`sw ${className}`}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </T>
  );
}

// Counts up to a number when scrolled into view ("4.5", "100").
export function CountUp({ value, suffix = '', className, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const target = parseFloat(value);
  const decimals = (String(value).split('.')[1] || '').length;
  const [display, setDisplay] = useState(String(value));
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, target, { duration, ease, onUpdate: (v) => setDisplay(v.toFixed(decimals)) });
    return () => c.stop();
  }, [inView, target, decimals, duration]);
  return <span ref={ref} className={className}>{display}{suffix}</span>;
}
