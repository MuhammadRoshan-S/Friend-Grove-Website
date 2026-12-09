import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="rail footer-inner">
        <div className="footer-left">
          <img
            src="./assets/img/center-medallion-studio.webp"
            alt="Friend Grove"
            className="footer-medallion"
          />
          <div className="footer-meta">
            <strong>{SITE_CONFIG.appName}</strong>
            <span>{SITE_CONFIG.tagline}</span>
          </div>
        </div>

        <div className="footer-right">Private Sanctuary for Close Friendship</div>
      </div>
    </footer>
  );
}
