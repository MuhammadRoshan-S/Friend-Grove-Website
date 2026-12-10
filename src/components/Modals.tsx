import { useEffect, useRef } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface CinemaModalProps {
  open: boolean;
  startTime: number;
  onClose: () => void;
}

export function CinemaModal({ open, startTime, onClose }: CinemaModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    const video = videoRef.current;
    if (video) {
      video.currentTime = startTime;
      video.play().catch(() => {});
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      if (video) {
        video.pause();
        try {
          if (video.readyState >= 1) video.currentTime = 0;
        } catch {
          // ignore
        }
      }
    };
  }, [open, startTime, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Friend Grove Film"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card is-cinema">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={17} strokeWidth={2.2} />
        </button>

        <video
          ref={videoRef}
          className="lightbox-video"
          src={SITE_CONFIG.videoFile}
          poster={SITE_CONFIG.videoPoster}
          controls
          playsInline
        />
      </div>
    </div>
  );
}

interface InstallModalProps {
  open: boolean;
  copied: boolean;
  onCopyUrl: () => void;
  onClose: () => void;
}

export function InstallModal({ open, copied, onCopyUrl, onClose }: InstallModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Download Friend Grove"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={17} strokeWidth={2.2} />
        </button>

        <span className="draft-kicker">DOWNLOAD</span>

        <h3 className="modal-title">Add Friend Grove to your phone.</h3>

        <p className="modal-copy">
          Open Friend Grove in your mobile browser, then choose <strong>Add to Home Screen</strong>{' '}
          on Safari or <strong>Install App</strong> on Chrome.
        </p>

        <div className="pwa-url-pill" title={SITE_CONFIG.pwaUrl}>
          {SITE_CONFIG.pwaUrl}
        </div>

        <div className="modal-btn-row">
          <a
            href={SITE_CONFIG.pwaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-brass"
            style={{ flex: 1 }}
          >
            <ExternalLink size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Open Friend Grove</span>
          </a>

          <button type="button" className="btn btn-ghost" onClick={onCopyUrl}>
            {copied ? (
              <>
                <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={15} strokeWidth={2} aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
