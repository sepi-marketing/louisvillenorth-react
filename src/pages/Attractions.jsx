import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { attractions as a } from '../data/content.js';
import { ArrowUpRight } from 'lucide-react';
import { ease } from '../components/Motion.jsx';
import { PageHero, Truss } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

function Card({ item, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <motion.article ref={ref} className={`attr ${i % 3 === 1 ? 'attr--low' : ''}`}
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}>
      <div className="attr__media">
        <motion.div className="attr__img" style={{ y }}><Img k={item.k} alt={item.h3} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" cover /></motion.div>
      </div>
      <div className="attr__body">
        <span className="attr__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="attr__title">
          {item.href
            ? <a href={item.href} target="_blank" rel="noopener" className="attr__link">{item.h3}</a>
            : item.h3}
        </h3>
        {item.href && <ArrowUpRight size={20} className="attr__arrow" aria-hidden="true" />}
      </div>
    </motion.article>
  );
}

export default function Attractions() {
  return (
    <>
      <PageHero title={a.h2} level="h2" lead={a.h2b} image={a.hero} />
      <section className="attrs">
        <div className="container attrs__grid">
          {a.items.map((it, i) => <Card key={it.h3} item={it} i={i} />)}
        </div>
        <div className="attrs__truss"><Truss draw /></div>
      </section>
    </>
  );
}
