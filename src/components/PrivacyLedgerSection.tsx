import { PRIVACY_LEDGER } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function PrivacyLedgerSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="privacy" className="section-block">
      <div ref={ref} className={`rail privacy-grid reveal${isVisible ? ' is-visible' : ''}`}>
        <div>
          <span className="draft-kicker">PRIVACY ARCHITECTURE</span>
          <h2 className="section-title">Zero passwords. Zero cloud plaintext.</h2>

          <div className="ledger">
            {PRIVACY_LEDGER.map((item) => (
              <div key={item.key} className="ledger-row">
                <span className="ledger-key">{item.key}</span>
                <p className="ledger-val">
                  <strong>{item.highlight}</strong>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="vault-emblem-stage">
          <div className="vault-reticle-outer">
            <div className="vault-reticle-inner">
              <img
                src="./assets/img/center-medallion-studio.webp"
                alt="Friend Grove Forged Brass Medallion"
                className="vault-medallion-img"
              />
            </div>
          </div>
          <span className="vault-caption">ON-DEVICE SELF-CUSTODY · AES-256-GCM</span>
        </div>
      </div>
    </section>
  );
}
