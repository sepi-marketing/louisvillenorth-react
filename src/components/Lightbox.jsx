import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { img } from '../lib/media.js';
import { lockScroll } from '../lib/lenis.js';
import { ease } from './Motion.jsx';

// Full-screen photo viewer: keyboard arrows, swipe/drag, thumbnails. `items` = [{ k, alt }].
export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index !== undefined;
  const [dir, setDir] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const go = useCallback((d) => { setDir(d); onIndex((i) => (i + d + items.length) % items.length); }, [items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); lockScroll(false); };
  }, [open, go, onClose]);

  if (!mounted) return null;
  const item = open ? items[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-lenis-prevent>
          <div className="lightbox__top">
            <span>{index + 1} / {items.length}</span>
            <button onClick={onClose} aria-label="Close viewer" autoFocus><X size={24} /></button>
          </div>
          <div className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img key={item.k} src={img(item.k).src} alt={item.alt} className="lightbox__img"
                initial={{ opacity: 0, x: dir * 140, scale: 0.94 }} animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -140, scale: 0.94 }} transition={{ duration: 0.5, ease }}
                drag={items.length > 1 ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
                onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1); }} />
            </AnimatePresence>
            {items.length > 1 && (
              <>
                <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={28} /></button>
                <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={28} /></button>
              </>
            )}
          </div>
          {items.length > 1 && (
            <div className="lightbox__rail">
              {items.map((it, i) => (
                <button key={it.k} className={i === index ? 'is-current' : ''} onClick={() => { setDir(i > index ? 1 : -1); onIndex(i); }} aria-label={`Photo ${i + 1}`}>
                  <img src={img(it.k).sm || img(it.k).src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

// Hook: const [lb, openAt] = useLightbox(items) -> render {lb}
export function useLightbox(items) {
  const [index, setIndex] = useState(null);
  const node = <Lightbox items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />;
  return [node, setIndex];
}
