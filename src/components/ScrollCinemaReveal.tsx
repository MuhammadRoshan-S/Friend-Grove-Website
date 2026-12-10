import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { FILM_CHAPTERS, SITE_CONFIG, type FilmChapter } from '../config/siteConfig';

interface ScrollCinemaRevealProps {
  onOpenCinema: (currentTime: number) => void;
  onImmersiveChange: (immersive: boolean) => void;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * ACT II — Rigid 3D iPhone 16 Pro Fly-In Cinema (Mobile-First + Desktop-Polished).
 *
 * - Audio defaults ON: unlocks unmuted playback on the visitor's first touch/click gesture.
 * - Controls start HIDDEN when engulfed for 100% pure unobstructed full-screen video.
 * - Tap once anywhere on the video -> reveals Play/Pause, Speaker, Scrubber & Continue.
 * - Tap again anywhere on the video -> hides all controls cleanly.
 * - Swipe/scroll at any moment -> smoothly returns to the backlit floating iPhone 16 Pro.
 */
export function ScrollCinemaReveal({
  onOpenCinema,
  onImmersiveChange,
}: ScrollCinemaRevealProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ambilightRef = useRef<HTMLCanvasElement | null>(null);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const audioUnlockedRef = useRef(false);
  const inActiveZoneRef = useRef(false);
  const lastImmersiveRef = useRef(false);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  const [progress, setProgress] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 390,
    h: typeof window !== 'undefined' ? window.innerHeight : 844,
  }));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(SITE_CONFIG.videoDurationSeconds);

  const isMobile = viewport.w <= 768;

  const getChapterForTime = useCallback((t: number): FilmChapter => {
    for (let i = FILM_CHAPTERS.length - 1; i >= 0; i--) {
      if (t >= FILM_CHAPTERS[i].time - 0.15) return FILM_CHAPTERS[i];
    }
    return FILM_CHAPTERS[0];
  }, []);

  const activeChapter = getChapterForTime(currentTime);

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const resetVideoToStart = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    try {
      if (video.readyState >= 1 && video.currentTime !== 0) {
        video.currentTime = 0;
      }
    } catch {
      // Ignore seek attempts before metadata is ready on iOS Safari
    }
    setCurrentTime(0);
    setHasEnded(false);
  }, []);

  // Configure inline playback attributes & unlock unmuted audio on first user gesture anywhere
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const unlockAudioOnFirstGesture = () => {
      if (audioUnlockedRef.current || !video) return;
      if (userMutedRef.current) return;

      if (!video.paused) {
        video.muted = false;
        setIsMuted(false);
        audioUnlockedRef.current = true;
        return;
      }

      video.muted = false;
      const attempt = video.play();
      if (attempt) {
        attempt
          .then(() => {
            audioUnlockedRef.current = true;
            setIsMuted(false);
            if (!inActiveZoneRef.current) {
              video.pause();
              resetVideoToStart(video);
            }
          })
          .catch(() => {
            // Keep listening for a tap gesture if this event didn't satisfy autoplay unlock
          });
      }
    };

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchstart',
      'touchend',
      'click',
      'keydown',
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, unlockAudioOnFirstGesture, { passive: true }),
    );

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockAudioOnFirstGesture));
    };
  }, [resetVideoToStart]);

  // Smooth frame-rate-independent damped scroll loop + auto-play (audio ON by default)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const readTarget = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetProgressRef.current = clamp(-rect.top / scrollable, 0, 1);
    };

    readTarget();
    smoothProgressRef.current = targetProgressRef.current;
    setProgress(smoothProgressRef.current);

    let rafId = 0;
    let lastTime = performance.now();
    const loop = (now: number) => {
      const dt = clamp((now - lastTime) / 1000, 0.004, 0.12);
      lastTime = now;
      const target = targetProgressRef.current;
      const cur = smoothProgressRef.current;
      const alpha = 1 - Math.exp(-16 * dt);
      const next = prefersReduced
        ? target
        : Math.abs(target - cur) < 0.0008
          ? target
          : cur + (target - cur) * alpha;

      if (Math.abs(next - cur) > 0.0004) {
        smoothProgressRef.current = next;
        setProgress(next);
      }

      const video = videoRef.current;
      const shouldPlay = next >= 0.25 && next <= 0.75;
      if (shouldPlay && !inActiveZoneRef.current) {
        inActiveZoneRef.current = true;
        userPausedRef.current = false;
        if (video) {
          resetVideoToStart(video);
          video.muted = userMutedRef.current;
          setIsMuted(userMutedRef.current);
          const p = video.play();
          if (p) {
            p.then(() => {
              if (!userMutedRef.current) audioUnlockedRef.current = true;
            }).catch(() => {
              video.muted = true;
              setIsMuted(true);
              video.play().catch(() => {});
            });
          }
        }
      } else if (!shouldPlay && inActiveZoneRef.current) {
        inActiveZoneRef.current = false;
        userPausedRef.current = false;
        setControlsVisible(false);
        if (video) {
          if (!video.paused) {
            video.pause();
          }
          resetVideoToStart(video);
        }
      }

      const immersive = shouldPlay;
      if (immersive !== lastImmersiveRef.current) {
        lastImmersiveRef.current = immersive;
        onImmersiveChange(immersive);
        setControlsVisible(false);
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', readTarget, { passive: true });
    window.addEventListener('resize', readTarget, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readTarget);
      window.removeEventListener('resize', readTarget);
      onImmersiveChange(false);
    };
  }, [onImmersiveChange, resetVideoToStart]);

  // Sync video state events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setIsPlaying(true);
      setHasEnded(false);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      setHasEnded(true);
      setControlsVisible(false);
    };
    const onLoadedMeta = () => {
      if (video.duration && Number.isFinite(video.duration)) setDuration(video.duration);
    };
    const onTimeUpdate = () => setCurrentTime(video.currentTime || 0);
    const onVolumeChange = () => setIsMuted(video.muted);

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);
    video.addEventListener('loadedmetadata', onLoadedMeta);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('volumechange', onVolumeChange);
    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('loadedmetadata', onLoadedMeta);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('volumechange', onVolumeChange);
    };
  }, []);

  // Live Ambilight color canvas behind the iPhone
  useEffect(() => {
    const video = videoRef.current;
    const canvas = ambilightRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const timer = window.setInterval(() => {
      if (video.readyState >= 2) {
        try {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } catch {
          // ignore
        }
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, []);

  // Distinguish clean tap from vertical swipe so swiping NEVER accidentally flashes controls
  const handleDisplayPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleDisplayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const down = pointerDownPosRef.current;
    pointerDownPosRef.current = null;
    if (down) {
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (moved > 12) return; // was a swipe/scroll, ignore tap
    }

    // If browser forced mute fallback earlier, tapping immediately restores sound too
    const video = videoRef.current;
    if (video && video.muted && !userMutedRef.current && !video.paused) {
      video.muted = false;
      setIsMuted(false);
      audioUnlockedRef.current = true;
    }

    // Only toggle overlay controls once the iPhone has zoomed in
    if (!lastImmersiveRef.current) return;

    setControlsVisible((prev) => !prev);
  };

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      userPausedRef.current = false;
      if (video.ended) video.currentTime = 0;
      setHasEnded(false);
      video.muted = userMutedRef.current;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    userMutedRef.current = nextMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) audioUnlockedRef.current = true;
    if (video.paused && !userPausedRef.current) {
      video.play().catch(() => {});
    }
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    setHasEnded(false);
    video.currentTime = 0;
    video.muted = userMutedRef.current;
    video.play().catch(() => {});
  };

  const handleContinueDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setControlsVisible(false);
    userPausedRef.current = false;
    const video = videoRef.current;
    if (video) {
      if (!video.paused) video.pause();
      resetVideoToStart(video);
    }
    const spaces = document.getElementById('spaces');
    spaces?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToChapter = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    userMutedRef.current = false;
    setHasEnded(false);
    video.currentTime = time;
    setCurrentTime(time);
    video.muted = false;
    setIsMuted(false);
    video.play().catch(() => {
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  };

  // =========================================================================
  // RIGID 3D IPHONE CAMERA FLY-IN (Zero Shape Deformation!)
  // =========================================================================
  let approach = 1;
  let tiltX = 0;
  let shiftY = 0;

  if (progress < 0.3) {
    const t = easeInOutCubic(clamp((progress - 0.04) / 0.26, 0, 1));
    approach = t;
    tiltX = (1 - t) * 10;
    shiftY = (1 - t) * 28;
  } else if (progress > 0.68) {
    const t = easeInOutCubic(clamp((progress - 0.68) / 0.27, 0, 1));
    approach = 1 - t;
    tiltX = -t * 8;
    shiftY = -t * 24;
  } else {
    approach = 1;
    tiltX = 0;
    shiftY = 0;
  }

  const baseChassisW = 364;
  const innerScreenW = 340;
  const innerScreenH = 744;

  const mobileStartScale = Math.min(0.68, (viewport.w * 0.64) / baseChassisW);
  const mobileEngulfScale = Math.max(
    (viewport.w + 4) / innerScreenW,
    (viewport.h + 4) / innerScreenH,
  );

  const desktopStartScale = Math.min(0.66, (viewport.h * 0.56) / 768);
  const desktopCinemaScale = Math.min(1.06, (viewport.h * 0.88) / 768);

  const rigidScale = isMobile
    ? mobileStartScale + approach * (mobileEngulfScale - mobileStartScale)
    : desktopStartScale + approach * (desktopCinemaScale - desktopStartScale);

  const chromeOpacity = isMobile ? clamp(1 - (approach - 0.55) / 0.35, 0, 1) : 1;
  const sideHudOpacity = clamp((approach - 0.35) / 0.45, 0, 1);
  const showHud = controlsVisible && approach > 0.65 && !hasEnded;
  const pct = clamp((currentTime / (duration || 110.65)) * 100, 0, 100);

  return (
    <section id="film" ref={trackRef} className="zoom-cinema-track" aria-label="Friend Grove Film">
      <div className="zoom-cinema-sticky">
        {/* Rich Golden-Emerald Studio Backlighting behind the floating iPhone */}
        <div
          className="iphone-studio-backlight"
          style={{
            transform: `translate(-50%, -50%) scale(${(0.88 + approach * 0.32).toFixed(3)})`,
            opacity: 0.92 - approach * 0.25,
          }}
          aria-hidden="true"
        />

        {/* Delicate studio orbital light rings framing the approaching iPhone */}
        <div
          className="iphone-light-rings"
          style={{
            transform: `translate(-50%, -50%) scale(${(0.82 + approach * 0.45).toFixed(3)})`,
            opacity: clamp(1 - approach * 1.15, 0, 1),
          }}
          aria-hidden="true"
        />

        {/* Live Ambilight Aura synced to the playing film */}
        <canvas
          ref={ambilightRef}
          width={28}
          height={50}
          className="zoom-ambilight"
          style={{ opacity: 0.34 + approach * 0.34 }}
          aria-hidden="true"
        />

        {/* Desktop Left Chapter Beat */}
        {!isMobile && (
          <div className="zoom-side zoom-side-left" style={{ opacity: sideHudOpacity }}>
            <span className="draft-kicker">{activeChapter.num} / 06</span>
            <h2 className="zoom-chapter-title">{activeChapter.title}</h2>
            <div className="dotted-rule" />
            <p className="zoom-chapter-copy">{activeChapter.caption}</p>
          </div>
        )}

        {/* RIGID SCULPTED IPHONE 16 PRO CHASSIS */}
        <div className="iphone-perspective-stage">
          <div
            className="iphone-pro-chassis"
            style={{
              transform: `translate3d(0, ${shiftY.toFixed(1)}px, 0) rotateX(${tiltX.toFixed(2)}deg) scale(${rigidScale.toFixed(4)})`,
            }}
          >
            <span className="iphone-btn iphone-btn-action" aria-hidden="true" />
            <span className="iphone-btn iphone-btn-vol-up" aria-hidden="true" />
            <span className="iphone-btn iphone-btn-vol-down" aria-hidden="true" />
            <span className="iphone-btn iphone-btn-power" aria-hidden="true" />

            <div className="iphone-bezel-inner">
              <div
                className="iphone-display"
                onPointerDown={handleDisplayPointerDown}
                onClick={handleDisplayClick}
              >
                {/* Authentic iPhone Dynamic Island + Sapphire Front Camera Glint */}
                <div
                  className="iphone-status-layer"
                  style={{ opacity: chromeOpacity }}
                  aria-hidden="true"
                >
                  <span className="ios-time">9:41</span>
                  <div className="iphone-dynamic-island">
                    <span className="island-camera-lens" />
                  </div>
                  <div className="ios-indicators">
                    <span className="ios-signal">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ios-battery">
                      <i />
                    </span>
                  </div>
                </div>

                {/* Crisp Edge-to-Edge Friend Grove Launch Film */}
                <video
                  ref={videoRef}
                  className="iphone-video-el"
                  src={SITE_CONFIG.videoFile}
                  poster={SITE_CONFIG.videoPoster}
                  playsInline
                  preload="auto"
                />

                {/* Subtle Glass Specular Reflection across top-left when floating */}
                <div
                  className="iphone-glass-sheen"
                  style={{ opacity: Math.max(0, 0.72 - approach * 0.9) }}
                  aria-hidden="true"
                />

                {/* Slim iOS Home Indicator */}
                <div
                  className="ios-home-bar"
                  style={{ opacity: chromeOpacity }}
                  aria-hidden="true"
                />

                {/* Replay / Continue when video finishes naturally */}
                {hasEnded && approach > 0.7 && (
                  <div className="film-ended-sheet" onClick={(e) => e.stopPropagation()}>
                    <button type="button" className="ended-btn" onClick={handleReplay}>
                      <RotateCcw size={15} strokeWidth={2.1} />
                      <span>Replay</span>
                    </button>
                    <button
                      type="button"
                      className="ended-btn is-brass"
                      onClick={handleContinueDown}
                    >
                      <span>Continue</span>
                      <ArrowDown size={15} strokeWidth={2.1} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tap-to-Reveal HUD — container ALWAYS keeps pointer-events: none so taps hit the video! */}
        <div
          className={`engulf-hud${showHud ? ' is-hud-visible' : ''}`}
          aria-hidden={!showHud}
        >
          {/* Center Tap Play/Pause Circle when controls are shown */}
          <button
            type="button"
            className="hud-center-play"
            onClick={togglePlay}
            tabIndex={showHud ? 0 : -1}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause size={26} strokeWidth={2.2} />
            ) : (
              <Play size={26} fill="currentColor" strokeWidth={1.8} style={{ marginLeft: 3 }} />
            )}
          </button>

          {/* Top-right Speaker Mute/Unmute */}
          <button
            type="button"
            className={`hud-circle-btn hud-top-right${!isMuted ? ' is-unmuted' : ''}`}
            onClick={toggleMute}
            tabIndex={showHud ? 0 : -1}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX size={16} strokeWidth={2} />
            ) : (
              <Volume2 size={16} strokeWidth={2} />
            )}
          </button>

          {/* Bottom Scrubber + Continue */}
          <div className="hud-bottom-dock" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="hud-mini-btn"
              onClick={togglePlay}
              tabIndex={showHud ? 0 : -1}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause size={13} strokeWidth={2.2} />
              ) : (
                <Play size={13} fill="currentColor" strokeWidth={1.8} />
              )}
            </button>

            <div className="hud-progress-wrap">
              <div className="hud-progress-track">
                <div className="hud-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <input
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={currentTime}
                tabIndex={showHud ? 0 : -1}
                className="hud-progress-input"
                aria-label="Seek"
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setCurrentTime(next);
                  setHasEnded(false);
                  if (videoRef.current) videoRef.current.currentTime = next;
                }}
              />
            </div>

            {!isMobile && (
              <button
                type="button"
                className="hud-mini-btn"
                tabIndex={showHud ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  const t = videoRef.current?.currentTime ?? 0;
                  videoRef.current?.pause();
                  onOpenCinema(t);
                }}
                aria-label="Full screen"
              >
                <Maximize2 size={13} strokeWidth={2.1} />
              </button>
            )}

            <button
              type="button"
              className="hud-continue-btn"
              tabIndex={showHud ? 0 : -1}
              onClick={handleContinueDown}
              aria-label="Continue scrolling"
            >
              <span>Continue</span>
              <ArrowDown size={12} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Desktop Right Minimal Chapter Dots */}
        {!isMobile && (
          <div className="zoom-side zoom-side-right" style={{ opacity: sideHudOpacity }}>
            <div className="chapter-dots" role="tablist" aria-label="Film chapters">
              {FILM_CHAPTERS.map((ch) => {
                const isActive = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`chapter-dot-row${isActive ? ' is-active' : ''}`}
                    onClick={() => jumpToChapter(ch.time)}
                  >
                    <span className="chapter-dot-indicator" aria-hidden="true" />
                    <span>{ch.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
