import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Accessibility, AArrowUp, AArrowDown, Contrast, SunMedium, Underline, Type, RotateCcw, X, Palette, Eclipse as CircleHalf } from 'lucide-react';
import { ease } from './Motion.jsx';

// Replaces the accessibility toolbar plugin of the original site with the same tools, built in.
// Settings are applied as classes on <html> and remembered in localStorage.
const KEY = 'louisvillenorth-a11y';
const toggles = [
  { id: 'grayscale', label: 'Grayscale', Icon: Palette },
  { id: 'high-contrast', label: 'High Contrast', Icon: Contrast },
  { id: 'negative-contrast', label: 'Negative Contrast', Icon: CircleHalf },
  { id: 'light-bg', label: 'Light Background', Icon: SunMedium },
  { id: 'links-underline', label: 'Links Underline', Icon: Underline },
  { id: 'readable-font', label: 'Readable Font', Icon: Type },
];
const empty = { size: 0, on: {} };

function apply(state) {
  const root = document.documentElement;
  root.style.setProperty('--a11y-scale', String(1 + state.size * 0.1));
  root.classList.toggle('a11y-resized', state.size !== 0);
  for (const t of toggles) root.classList.toggle(`a11y-${t.id}`, !!state.on[t.id]);
}

export default function AccessibilityTools() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState(empty);
  const panel = useRef(null);

  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) setState(s); } catch {}
  }, []);
  useEffect(() => {
    apply(state);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const size = (d) => setState((s) => ({ ...s, size: Math.max(-2, Math.min(4, s.size + d)) }));
  const flip = (id) => setState((s) => {
    const on = { ...s.on, [id]: !s.on[id] };
    // Contrast modes are mutually exclusive.
    if (on[id] && ['high-contrast', 'negative-contrast', 'light-bg'].includes(id)) for (const k of ['high-contrast', 'negative-contrast', 'light-bg']) if (k !== id) on[k] = false;
    return { ...s, on };
  });

  return (
    <div className="a11y">
      <button className="a11y__toggle" aria-expanded={open} aria-controls="a11y-panel" onClick={() => setOpen((o) => !o)} aria-label="Accessibility Tools">
        {open ? <X size={22} /> : <Accessibility size={24} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="a11y-panel" ref={panel} className="a11y__panel" role="dialog" aria-label="Accessibility Tools"
            initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }} transition={{ duration: 0.3, ease }}>
            <p className="a11y__title">Accessibility Tools</p>
            <ul>
              <li><button onClick={() => size(1)}><AArrowUp size={18} /> Increase Text</button></li>
              <li><button onClick={() => size(-1)}><AArrowDown size={18} /> Decrease Text</button></li>
              {toggles.map(({ id, label, Icon }) => (
                <li key={id}><button aria-pressed={!!state.on[id]} onClick={() => flip(id)}><Icon size={18} /> {label}</button></li>
              ))}
              <li><button onClick={() => setState(empty)}><RotateCcw size={18} /> Reset</button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
