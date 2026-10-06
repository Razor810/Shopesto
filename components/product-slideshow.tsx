'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {ProductVisual} from './product-visual';

export function ProductSlideshow({id, name}: {id: string; name: string}) {
  const [overview, setOverview] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden && !paused) {
        setOverview(current => !current);
      }
    }, 10000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <span className={`product-slideshow ${overview ? 'shows-overview' : ''}`} role="img" aria-label={`Illustraties van ${name}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span className="slideshow-closeup" aria-hidden="true"><ProductVisual id={id} name={name} /></span>
      <Image className="slideshow-overview" src={`/products/detail/${id}.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 40vw" aria-hidden="true" />
    </span>
  );
}
