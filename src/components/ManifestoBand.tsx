import { SANCTUARY_STATS } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

/**
 * ACT IV — Light-Mode Tonal Breather (Oryzo #sustainability inspired).
 * Warm sunlit bone-ivory canvas with oversized quiet typography and three
 * distinct sculptural metric cards.
 */
export function ManifestoBand() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="sanctuary" className="ivory-band" aria-label="Sanctuary Philosophy">
      <div className="ivory-watermark" aria-hidden="true">
        sanctuary
      </div>

      <div ref={ref} className={`rail ivory-layout reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="ivory-head">
          <span className="ivory-eyebrow">QUIET BY DESIGN</span>
          <h2 className="ivory-statement">
            A thousand contacts. Endless pings.
            <br />
            Friendship should feel <span className="quiet-serif">quiet.</span>
          </h2>
        </div>

        <div className="stat-cards-grid">
          {SANCTUARY_STATS.map((card) => (
            <article key={card.id} className={`stat-card is-${card.variant}`}>
              <div className="stat-card-visual" aria-hidden="true">
                {card.variant === 'reticle' ? (
                  <div className="reticle-rings">
                    <span className="ring-outer" />
                    <span className="ring-inner" />
                    <strong>{card.figure}</strong>
                  </div>
                ) : (
                  <strong className="stat-big-num">{card.figure}</strong>
                )}
              </div>

              <div className="stat-card-body">
                <h3>{card.title}</h3>
                <p>{card.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
