import React from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { gallery as g } from '../data/content.js';
import { ease } from '../components/Motion.jsx';
import { PageHero } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';

export default function Gallery() {
  const [lightbox, openAt] = useLightbox(g.images);
  return (
    <>
      <PageHero title={g.h2} level="h2" lead={g.h2b} image={g.hero} />
      <section className="gallery">
        <div className="container gallery__grid">
          {g.images.map((im, i) => (
            <motion.button key={im.k} className={`gallery__item gallery__item--${(i % 6) + 1}`} onClick={() => openAt(i)} aria-label={`Open photo ${i + 1} of ${g.images.length}`}
              initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}>
              <Img k={im.k} alt={im.alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" cover />
              <span className="gallery__zoom" aria-hidden="true"><Expand size={20} /></span>
            </motion.button>
          ))}
        </div>
      </section>
      {lightbox}
    </>
  );
}
