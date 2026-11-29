'use client';
import { useState } from 'react';
import Image from 'next/image';

// Client carousel, but the first banner is server-rendered in the HTML
// (no JS-only loading state for the hero).
export default function BannerCarousel({ banners }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="carousel" role="region" aria-label="Banner Nopee">
      {banners.map((b, i) => (
        <div key={b.src} className={i === index ? 'slide active' : 'slide'} aria-hidden={i !== index}>
          <Image src={b.src} alt={b.alt} width={1200} height={500} priority={i === 0} sizes="100vw" />
        </div>
      ))}
      <div className="dots">
        {banners.map((b, i) => (
          <button key={b.src} type="button" aria-label={`Banner ${i + 1}`} className={i === index ? 'dot active' : 'dot'} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
