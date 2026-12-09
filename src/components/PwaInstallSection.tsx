import { useState } from 'react';
import { Check, Copy, ExternalLink, Smartphone } from 'lucide-react';
import { INSTALL_GUIDES, SITE_CONFIG, type PlatformId } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface PwaInstallSectionProps {
  canNativeInstall: boolean;
  onTriggerNativeInstall: () => void;
  copied: boolean;
  onCopyUrl: () => void;
}

const PLATFORM_TABS: { id: PlatformId; label: string }[] = [
  { id: 'ios', label: 'iPhone' },
  { id: 'android', label: 'Android' },
  { id: 'desktop', label: 'Desktop' },
];

export function PwaInstallSection({
  canNativeInstall,
  onTriggerNativeInstall,
  copied,
  onCopyUrl,
}: PwaInstallSectionProps) {
  const [platform, setPlatform] = useState<PlatformId>('ios');
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const steps = INSTALL_GUIDES[platform];

  return (
    <section id="download" className="section-block no-border">
      <div className="rail">
        <div ref={ref} className={`install-card reveal${isVisible ? ' is-visible' : ''}`}>
          <div>
            <span className="draft-kicker">GET FRIEND GROVE</span>
            <h2 className="section-title" style={{ maxWidth: '16ch' }}>
              Add Friend Grove to your home screen.
            </h2>
            <p className="section-intro" style={{ marginTop: '0.85rem' }}>
              Installs directly from your browser in seconds — lightweight, full-screen, and ready
              offline on iPhone, Android, and desktop.
            </p>

            <div className="platform-tabs" role="tablist" aria-label="Install guide">
              {PLATFORM_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={platform === tab.id}
                  className={`platform-tab${platform === tab.id ? ' is-active' : ''}`}
                  onClick={() => setPlatform(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <ol className="install-steps">
              {steps.map((step) => (
                <li key={step.num}>
                  <span>{step.num}</span>
                  <div>
                    {step.prefix}
                    <strong>{step.emphasis}</strong>
                    {step.suffix}
                    {step.secondEmphasis && <strong>{step.secondEmphasis}</strong>}
                    {step.tail}
                  </div>
                </li>
              ))}
            </ol>

            <div className="hero-cta-row">
              <a
                href={SITE_CONFIG.pwaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brass"
              >
                <ExternalLink size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Open Friend Grove</span>
              </a>

              <button type="button" className="btn btn-ghost" onClick={onCopyUrl}>
                {copied ? (
                  <>
                    <Check size={15} strokeWidth={2.3} aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} strokeWidth={2} aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              {canNativeInstall && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={onTriggerNativeInstall}
                >
                  <Smartphone size={15} strokeWidth={2.1} aria-hidden="true" />
                  <span>Install Now</span>
                </button>
              )}
            </div>
          </div>

          <div className="qr-panel">
            <img
              src="./assets/img/center-medallion-studio.webp"
              alt="Friend Grove Medallion"
              className="qr-medallion"
            />
            <div>
              <strong className="qr-title">Friend Grove</strong>
              <p className="qr-sub">iOS · Android · Desktop</p>
            </div>
            <div className="pwa-url-pill" title={SITE_CONFIG.pwaUrl}>
              {SITE_CONFIG.pwaUrl}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
