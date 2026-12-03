import React from 'react';
import { Zap, Ruler, Wifi, Router, Store, Fuel, Gauge, Tv } from 'lucide-react';
import { amenities as a } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, ClipReveal, Stagger, StaggerItem, CountUp, Parallax } from '../components/Motion.jsx';
import { PageHero, Button, Truss } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

// One icon per amenity line, in the original order.
const icons = { 'Max Amp 50': Zap, 'Max Length 69′': Ruler, WiFi: Wifi, 'Free Wireless Internet': Router, 'Snack Bar and Convenience Store': Store,
  'Propane, Gas and Diesel for Sale on Site': Fuel, 'High Speed Internet Broadband': Gauge, '30 channels on antenna TV': Tv };

export default function Amenities() {
  return (
    <>
      <PageHero title={a.h2} level="h2" image={a.bg} />

      <section className="amen">
        <div className="container">
          <Stagger className="amen__stats" gap={0.12} aria-hidden="true">
            <StaggerItem className="bigstat"><CountUp value={50} className="bigstat__num" /><span className="bigstat__unit">amp</span><span className="bigstat__label">Max Amp</span></StaggerItem>
            <StaggerItem className="bigstat"><CountUp value={69} className="bigstat__num" /><span className="bigstat__unit">′</span><span className="bigstat__label">Max Length</span></StaggerItem>
            <StaggerItem className="bigstat"><CountUp value={30} className="bigstat__num" /><span className="bigstat__unit">ch</span><span className="bigstat__label">Antenna TV</span></StaggerItem>
          </Stagger>

          {a.groups.map((g, gi) => (
            <div key={gi} className={`amen-row ${gi % 2 ? 'amen-row--flip' : ''}`}>
              <ClipReveal className="amen-row__media" r={30} from={gi % 2 ? 'right' : 'left'}>
                <Parallax speed={0.07}><Img k={g.image.k} alt={g.image.alt} sizes="(max-width: 900px) 100vw, 55vw" /></Parallax>
              </ClipReveal>
              <Stagger as="ul" className="amen-list" gap={0.1}>
                {g.items.map((it) => {
                  const Icon = icons[it] || Zap;
                  return (
                    <StaggerItem as="li" key={it} className="amen-item">
                      <span className="amen-item__icon"><Icon size={24} /></span>
                      <span className="amen-item__text">{it}</span>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          ))}

          <Reveal className="amen__cta">
            <Truss draw />
            <Button href={booking}>Book Here!</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
