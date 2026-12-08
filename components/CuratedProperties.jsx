'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { buildPropertySlug } from '@/lib/slug';
import { carouselTarget } from '@/lib/luxuryCarousel.mjs';

function featureLine(property) {
  const parts = [];
  if (property.rooms > 0) parts.push(`${property.rooms} recámaras`);
  if (property.baths > 0) parts.push(`${property.baths} baños`);
  if (property.parking > 0) parts.push(`${property.parking} estacionamientos`);
  return parts.join(' · ');
}

export default function CuratedProperties({ properties }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const count = properties?.length ?? 0;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    observer.observe(track);
    return () => {
      preference.removeEventListener('change', sync);
      observer.disconnect();
    };
  }, [count]);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const max = track.scrollWidth - track.clientWidth;
    const { left, wrap } = carouselTarget(track.scrollLeft, max, step, direction);
    track.scrollTo({ left, behavior: reduceMotion || wrap ? 'instant' : 'smooth' });
  }

  useEffect(() => {
    if (count < 3 || paused || reducedMotion || !inView || hovering) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [count, paused, reducedMotion, inView, hovering]);

  if (count < 3) return null;

  return (
    <div className="curated-carousel" role="region" aria-roledescription="carrusel" aria-label="Selección Rednorte"
      onPointerEnter={e => setHovering(e.pointerType === 'mouse')} onPointerLeave={() => setHovering(false)}
      onFocusCapture={e => { if (e.target.matches(':focus-visible')) setPaused(true); }}>
      <div className="curated-carousel-controls">
        <p>Selección del día <span>·</span> {properties.length} propiedades</p>
        <div>
          {!reducedMotion && <button type="button" onClick={() => setPaused(p => !p)}
            aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}>{paused ? '▶' : 'Ⅱ'}</button>}
          <button type="button" onClick={() => move(-1)} aria-label="Ver propiedad anterior">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Ver propiedad siguiente">→</button>
        </div>
      </div>
      <div className="curated-property-track" ref={trackRef} tabIndex={0}
        onPointerDown={e => { if (e.pointerType === 'touch') setPaused(true); }}>
        {properties.map((property, index) => {
          const href = `/propiedades/${buildPropertySlug(property)}`;
          return (
            <article className="curated-property-card" key={property.id}>
              <Link className="curated-property-image" href={href} aria-label={`Ver ${property.title}`}>
                <Image
                  src={property.imgs[0]}
                  alt={property.title}
                  fill
                  sizes="(max-width: 1300px) 46vw, 620px"
                />
                <span className="curated-property-operation">{property.op}</span>
                <span className="curated-property-index">
                  {String(index + 1).padStart(2, '0')} / {String(properties.length).padStart(2, '0')}
                </span>
              </Link>
              <div className="curated-property-copy">
                <div>
                  <p>{property.zone}</p>
                  <h3><Link href={href}>{property.title}</Link></h3>
                  {featureLine(property) && <span>{featureLine(property)}</span>}
                </div>
                <div className="curated-property-price">
                  <strong>{property.price}</strong>
                  <Link href={href} aria-label={`Ver detalles de ${property.title}`}>Ver propiedad ↗</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
