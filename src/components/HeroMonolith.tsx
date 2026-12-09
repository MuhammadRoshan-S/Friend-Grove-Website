import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, Download } from 'lucide-react';

interface HeroMonolithProps {
  onOpenInstall: () => void;
  onScrollToFilm: () => void;
}

/**
 * ACT I — Mobile-First 3D Medallion Opening (echoing the Friend Grove PWA launch).
 * Features the crisp 3D Forged Brass Launch Medallion at center stage over quiet
 * obsidian studio lighting, gracefully parting as you scroll down into the zoom-in phone.
 */
export function HeroMonolith({ onOpenInstall, onScrollToFilm }: HeroMonolithProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const h = el.offsetHeight || window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      setScrollRatio(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setTilt({ x: nx * 12, y: ny * 10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const contentOpacity = Math.max(0, 1 - scrollRatio * 1.45);
  const medallionScale = 1 - scrollRatio * 0.16;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="monolith-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Pure quiet obsidian-emerald atmospheric ground */}
      <div className="monolith-atmosphere" aria-hidden="true" />
      <div className="monolith-reticle" aria-hidden="true" />

      <div
        className="rail monolith-stage"
        style={{
          opacity: contentOpacity,
          transform: `translateY(${(-scrollRatio * 28).toFixed(1)}px)`,
        }}
      >
        {/* Top Editorial Lockup */}
        <div className="monolith-header">
          <span className="draft-kicker">PRIVATE 3D SANCTUARY</span>
          <h1 className="monolith-title">
            Keep the ones who <span className="serif-accent">kept</span> you.
          </h1>
        </div>

        {/* Centerpiece: High-Resolution 3D Forged Brass Launch Medallion */}
        <div className="medallion-hero-wrap">
          <div className="medallion-halo" aria-hidden="true" />
          <div className="medallion-ring medallion-ring-outer" aria-hidden="true" />
          <div className="medallion-ring medallion-ring-inner" aria-hidden="true" />
          <div
            className="medallion-jewel"
            style={{
              transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) scale(${medallionScale.toFixed(3)})`,
            }}
          >
            <img
              src="./assets/img/loading-medallion.webp"
              alt="Friend Grove 3D Brass Medallion"
              className="medallion-jewel-img"
            />
          </div>
        </div>

        {/* Bottom Copy, Primary Action & Scroll-to-Zoom Cue */}
        <div className="monolith-footer">
          <p className="monolith-lead">
            A quiet home for your closest friends. Glowing circles, midnight wishes, curated gifts
            across India, and end-to-end privacy.
          </p>

          <div className="monolith-cta-row">
            <button type="button" className="btn btn-brass" onClick={onOpenInstall}>
              <Download size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>Install Friend Grove</span>
            </button>

            <button type="button" className="scroll-pill" onClick={onScrollToFilm}>
              <span>Scroll to explore</span>
              <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
