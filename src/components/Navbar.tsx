import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenInstall: () => void;
  hidden?: boolean;
}

const NAV_ITEMS = [
  { href: '#film', label: 'Film' },
  { href: '#spaces', label: 'Spaces' },
  { href: '#sanctuary', label: 'Philosophy' },
  { href: '#gifting', label: 'Gifting' },
  { href: '#privacy', label: 'Privacy' },
];

export function Navbar({ onOpenInstall, hidden = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (hidden) setMenuOpen(false);
  }, [hidden]);

  return (
    <header
      className={`site-header${scrolled ? ' is-docked' : ''}${hidden ? ' is-immersive-hidden' : ''}`}
    >
      <div className="rail nav-inner">
        <a href="#top" className="brand-mark" aria-label="Friend Grove">
          <img
            src="./assets/img/loading-medallion.webp"
            alt="Friend Grove Medallion"
          />
          <span className="brand-word">
            Friend<span>Grove</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-brass btn-sm" onClick={onOpenInstall}>
            Download App
          </button>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.9} /> : <Menu size={18} strokeWidth={1.9} />}
          </button>
        </div>
      </div>

      <nav
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
