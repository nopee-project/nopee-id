'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

// Full-screen hero (like the live site): banner images fill the hero with
// a dark gradient overlay and the page's hero copy sits on top. The first
// banner is server-rendered in the HTML. Auto-advances every 4s, like the
// original.
export default function BannerCarousel({ banners, children }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, [banners.length]);
  return (
    <section className="hero">
      <div className="hero-bg" role="region" aria-label="Banner Nopee">
        {banners.map((b, i) => (
          <div key={b.src} className={i === index ? 'slide active' : 'slide'} aria-hidden={i !== index}>
            <Image src={b.src} alt={b.alt} fill priority={i === 0} sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
        ))}
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        {children}
        <div className="hero-dots">
          {banners.map((b, i) => (
            <button key={b.src} type="button" aria-label={`Banner ${i + 1}`} className={i === index ? 'dot active' : 'dot'} onClick={() => setIndex(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
