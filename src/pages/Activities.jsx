import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, UtensilsCrossed, Bike, Trophy, Phone } from 'lucide-react';
import { activities as a } from '../data/content.js';
import { booking, contact } from '../data/site.js';
import { Reveal, SplitText, ClipReveal, Stagger, StaggerItem, Parallax } from '../components/Motion.jsx';
import { PageHero, Button, Rich, Eyebrow, River } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

const icons = [ShoppingBag, UtensilsCrossed, Bike, Trophy];
// "4 miles", "3 miles", "2 miles" in a list line -> a distance tag (decorative; the line keeps its own words).
const milesOf = (s) => s.match(/(\d+)\s+miles?/)?.[1];

export default function Activities() {
  return (
    <>
      <PageHero title={a.h1} level="h1" image={a.hero}>
        <motion.div className="hero-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9 }}>
          <p>{a.intro[0]}<br /><a href={contact.phoneHref} className="hero-intro__phone"><Phone size={16} /> {a.intro[1]}</a></p>
          <Button href={booking}>{a.cta}</Button>
        </motion.div>
      </PageHero>

      <section className="todo">
        <div className="container">
          <Reveal className="todo__head"><Eyebrow>{a.eyebrow}</Eyebrow><River /></Reveal>
          <nav className="todo__chips" aria-label="Things To Do">
            {a.sections.map((s, i) => { const Icon = icons[i]; return <a key={s.h2} href={`#todo-${i}`} className="chip"><Icon size={16} />{s.h2}</a>; })}
          </nav>
          {a.sections.map((s, i) => {
            const Icon = icons[i];
            return (
              <article key={s.h2} id={`todo-${i}`} className={`todo-row ${i % 2 ? 'todo-row--flip' : ''}`}>
                <ClipReveal className="todo-row__media" r={30} from={i % 2 ? 'right' : 'left'}>
                  <Parallax speed={0.07}><Img k={s.image.k} alt={s.image.alt} sizes="(max-width: 900px) 100vw, 50vw" /></Parallax>
                  <span className="todo-row__icon"><Icon size={26} /></span>
                </ClipReveal>
                <div className="todo-row__body">
                  <span className="todo-row__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <SplitText as="h2" text={s.h2} className="display" />
                  <Stagger as="ul" className="ticks" gap={0.09}>
                    {s.items.map((li) => {
                      const m = milesOf(li);
                      return (
                        <StaggerItem as="li" key={li}>
                          <span className="ticks__text"><Rich text={li} /></span>
                          {m && <span className="mile" aria-hidden="true">{m} mi</span>}
                        </StaggerItem>
                      );
                    })}
                  </Stagger>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
