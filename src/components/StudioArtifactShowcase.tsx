import { useState } from 'react';
import { STUDIO_ARTIFACTS } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

/**
 * ACT III — Frosted Sidebar + Studio 3D Artifact Pedestal (Oryzo #features inspired).
 * Uses ONLY razor-sharp 1080p studio 3D renders and live 3D bloom video — zero low-res screenshots.
 */
export function StudioArtifactShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const artifact = STUDIO_ARTIFACTS[activeIdx] ?? STUDIO_ARTIFACTS[0];

  return (
    <section id="spaces" className="section-block">
      <div ref={ref} className={`rail reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="spaces-head">
          <div>
            <span className="draft-kicker">FIVE SPACES · CRAFTED IN 3D</span>
            <h2 className="section-title">Designed like an heirloom, built for daily warmth.</h2>
          </div>

          <div className="artifact-tabs" role="tablist" aria-label="Friend Grove Spaces">
            {STUDIO_ARTIFACTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`artifact-tab${idx === activeIdx ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="mono">{item.num}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="artifact-stage-grid">
          {/* Left: Single Frosted Editorial Card (Oryzo #features sidebar) */}
          <div className="frosted-sidebar">
            <div className="frosted-top">
              <span className="draft-kicker">
                {artifact.num} · {artifact.label}
              </span>
              <h3 className="frosted-title">{artifact.title}</h3>
              <p className="frosted-desc">{artifact.description}</p>
            </div>

            <div className="frosted-bottom">
              <div className="dotted-rule" />
              <ul className="frosted-specs">
                {artifact.specs.map((spec) => (
                  <li key={spec}>
                    <span className="dashed-circle" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Full Studio 3D Render / Live Bloom Pedestal */}
          <div className="studio-pedestal">
            <div className="pedestal-reticle">
              {artifact.mediaType === 'video' ? (
                <video
                  key={artifact.src}
                  className="pedestal-media is-cover"
                  src={artifact.src}
                  poster={artifact.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  key={artifact.src}
                  src={artifact.src}
                  alt={artifact.title}
                  className={`pedestal-media is-${artifact.framedStyle ?? 'cover'}`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
