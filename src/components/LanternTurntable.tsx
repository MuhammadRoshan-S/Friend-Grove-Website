import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { LANTERN_MODES } from '../config/siteConfig';

const FRAMES = 24;
const COLS = 6;
const TILE_W = 224;
const TILE_H = 288;

export function LanternTurntable() {
  const [activeModeIdx, setActiveModeIdx] = useState(2);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spriteRef = useRef<HTMLImageElement | null>(null);
  const frameFloatRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef({ active: false, startX: 0, baseFrame: 0 });

  const drawFrame = useCallback((frameVal: number) => {
    const canvas = canvasRef.current;
    const sprite = spriteRef.current;
    if (!canvas || !sprite || !sprite.complete || sprite.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const idx = ((Math.round(frameVal) % FRAMES) + FRAMES) % FRAMES;
    const col = idx % COLS;
    const row = Math.floor(idx / COLS);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      sprite,
      col * TILE_W,
      row * TILE_H,
      TILE_W,
      TILE_H,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  }, []);

  const animateSpinTo = useCallback(
    (targetFrame: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

      const from = frameFloatRef.current;
      const start = performance.now();
      const duration = 420;

      const tick = (now: number) => {
        if (dragRef.current.active) return;
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        frameFloatRef.current = from + (targetFrame - from) * eased;
        drawFrame(frameFloatRef.current);
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [drawFrame],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = TILE_W * dpr;
      canvas.height = TILE_H * dpr;
    }

    const img = new Image();
    img.src = './assets/img/lantern-spin-sprite.webp';
    spriteRef.current = img;

    img.onload = () => drawFrame(frameFloatRef.current);
    if (img.complete) drawFrame(frameFloatRef.current);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  const stepMode = useCallback(
    (delta: number) => {
      setActiveModeIdx((prev) => (prev + delta + LANTERN_MODES.length) % LANTERN_MODES.length);
      const baseSnap = Math.round(frameFloatRef.current / FRAMES) * FRAMES;
      animateSpinTo(baseSnap + (delta > 0 ? -FRAMES : FRAMES));
    },
    [animateSpinTo],
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      baseFrame: frameFloatRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    frameFloatRef.current = dragRef.current.baseFrame + dx * 0.22;
    drawFrame(frameFloatRef.current);
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const dx = e.clientX - dragRef.current.startX;
    if (dx <= -32) {
      setActiveModeIdx((prev) => (prev + 1) % LANTERN_MODES.length);
      animateSpinTo(Math.floor((frameFloatRef.current - FRAMES) / FRAMES) * FRAMES);
    } else if (dx >= 32) {
      setActiveModeIdx((prev) => (prev - 1 + LANTERN_MODES.length) % LANTERN_MODES.length);
      animateSpinTo(Math.ceil((frameFloatRef.current + FRAMES) / FRAMES) * FRAMES);
    } else {
      animateSpinTo(Math.round(frameFloatRef.current / FRAMES) * FRAMES);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepMode(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepMode(-1);
    }
  };

  const handleSelectMode = (idx: number) => {
    const dir = idx >= activeModeIdx ? -1 : 1;
    setActiveModeIdx(idx);
    animateSpinTo(Math.round(frameFloatRef.current / FRAMES) * FRAMES + dir * FRAMES);
  };

  const activeMode = LANTERN_MODES[activeModeIdx] ?? LANTERN_MODES[0];

  return (
    <div className="lab-panel">
      <div>
        <span className="draft-kicker">HERITAGE LANTERN</span>
        <h3>One gesture across every space.</h3>
        <p className="lab-panel-sub">
          Swipe the brass lantern inside Friend Grove to glide effortlessly between your circle,
          Wish Tree, gifting, timeline, and vault.
        </p>
      </div>

      <div
        className="lantern-stage"
        tabIndex={0}
        role="slider"
        aria-label="Rotate Heritage Lantern"
        aria-valuemin={1}
        aria-valuemax={LANTERN_MODES.length}
        aria-valuenow={activeModeIdx + 1}
        aria-valuetext={`${activeMode.label} — ${activeMode.sub}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
      >
        <div className="lantern-reticle-circle" aria-hidden="true" />
        <canvas ref={canvasRef} className="lantern-canvas" />
        <span className="lantern-mode-pill">
          {activeMode.label} · {activeMode.sub}
        </span>
        <span className="lantern-hint">DRAG TO ROTATE</span>
      </div>

      <div className="lantern-dots" aria-label="Select space">
        {LANTERN_MODES.map((mode, idx) => (
          <button
            key={mode.id}
            type="button"
            className={`lantern-dot-btn${idx === activeModeIdx ? ' is-active' : ''}`}
            onClick={() => handleSelectMode(idx)}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  );
}
