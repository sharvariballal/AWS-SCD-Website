import React, { useRef, useEffect, useCallback, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { playSound } from '../utils/audio';

interface ShutterGateHeroProps {
  isUnlocked: boolean;
  onUnlock: () => void;
  onReplay?: () => void;
}

const TOTAL_FRAMES = 144;
const FRAME_BASE = '/assets/gate-frames-v2/frame_';
const GATE_POSTER_SRC = '/assets/cloud-city-gate-wide.jpg';

const frameUrl = (index: number) =>
  `${FRAME_BASE}${String(index + 1).padStart(3, '0')}.webp`;

export const ShutterGateHero: React.FC<ShutterGateHeroProps> = ({
  isUnlocked,
  onUnlock,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const loadedRef = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false));
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const autoOpeningRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const unlockedRef = useRef(isUnlocked);

  useEffect(() => {
    unlockedRef.current = isUnlocked;
  }, [isUnlocked]);

  // Draw target frame with cover scaling and slight top-anchored crop to keep the bottom corner clean
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let img = imagesRef.current[frameIdx];
    if (!img || !loadedRef.current[frameIdx]) {
      // Nearest loaded fallback so scrubbing never blanks or stalls
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const left = frameIdx - offset;
        const right = frameIdx + offset;
        if (left >= 0 && loadedRef.current[left] && imagesRef.current[left]) {
          img = imagesRef.current[left];
          break;
        }
        if (right < TOTAL_FRAMES && loadedRef.current[right] && imagesRef.current[right]) {
          img = imagesRef.current[right];
          break;
        }
      }
    }

    if (!img || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW = cw;
    let drawH = ch;
    let drawX = 0;
    let drawY = 0;

    if (canvasRatio > imgRatio) {
      drawH = cw / imgRatio;
      drawY = (ch - drawH) * 0.42; // keeps full archway + sky centered nicely
    } else {
      drawW = ch * imgRatio;
      drawX = (cw - drawW) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    const frameIdx = Math.max(0, lastDrawnFrameRef.current);
    drawFrame(frameIdx);
  }, [drawFrame]);

  // Preload frame 0 immediately, then decode remaining frames in parallel batches
  useEffect(() => {
    let cancelled = false;

    const loadOne = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.src = frameUrl(idx);
        const finish = () => {
          if (cancelled) return resolve();
          imagesRef.current[idx] = img;
          loadedRef.current[idx] = true;
          if (idx === 0) {
            setFirstFrameReady(true);
            resizeCanvas();
            lastDrawnFrameRef.current = 0;
            drawFrame(0);
          }
          resolve();
        };
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = () => resolve();
      });

    const preloadAll = async () => {
      await loadOne(0);
      const batchSize = 12;
      for (let start = 1; start < TOTAL_FRAMES; start += batchSize) {
        if (cancelled) break;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(start + batchSize, TOTAL_FRAMES); i++) {
          batch.push(loadOne(i));
        }
        await Promise.all(batch);
      }
    };

    preloadAll();
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [drawFrame, resizeCanvas]);

  // Apply progress directly to DOM & canvas (zero React re-renders per frame)
  const applyProgress = useCallback(
    (p: number) => {
      const clamped = Math.min(Math.max(p, 0), 1);

      // Map [0..0.92] across all 144 crisp frames
      const frameProgress = Math.min(clamped / 0.92, 1);
      const targetFrame = Math.min(
        Math.round(frameProgress * (TOTAL_FRAMES - 1)),
        TOTAL_FRAMES - 1
      );

      if (targetFrame !== lastDrawnFrameRef.current) {
        lastDrawnFrameRef.current = targetFrame;
        drawFrame(targetFrame);
      }

      // Smooth cross-fade directly from starry night frames into the Cloud City hero
      const fadeT = Math.max(0, (clamped - 0.7) / 0.27);
      const containerOpacity = Math.max(0, 1 - fadeT * fadeT);

      // Title & prompt fade cleanly during initial scroll
      const copyOpacity = Math.max(0, 1 - clamped / 0.18);
      const copyShiftY = -Math.min(clamped / 0.18, 1) * 12;

      if (copyRef.current) {
        copyRef.current.style.opacity = `${copyOpacity}`;
        copyRef.current.style.transform = `translate3d(0, ${copyShiftY}px, 0)`;
        copyRef.current.style.pointerEvents = copyOpacity > 0.08 ? 'auto' : 'none';
      }
      if (promptRef.current) {
        promptRef.current.style.opacity = `${copyOpacity}`;
        promptRef.current.style.pointerEvents = copyOpacity > 0.08 ? 'auto' : 'none';
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }
      if (rootRef.current) {
        rootRef.current.style.opacity = `${containerOpacity}`;
      }
    },
    [drawFrame]
  );

  // Main 60fps animation loop
  useEffect(() => {
    if (isUnlocked) return;

    targetProgressRef.current = 0;
    currentProgressRef.current = 0;
    lastDrawnFrameRef.current = -1;
    autoOpeningRef.current = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    applyProgress(0);

    const step = () => {
      if (autoOpeningRef.current) {
        // ~1.8s smooth continuous canvas playback on click
        targetProgressRef.current = Math.min(1, targetProgressRef.current + 0.0115);
      }

      const diff = targetProgressRef.current - currentProgressRef.current;
      const lerp = autoOpeningRef.current ? 0.18 : 0.15;
      currentProgressRef.current += diff * lerp;

      if (Math.abs(diff) < 0.0004 && targetProgressRef.current === 1) {
        currentProgressRef.current = 1;
      }

      applyProgress(currentProgressRef.current);

      if (currentProgressRef.current >= 0.97 && !unlockedRef.current) {
        onUnlock();
        return;
      }

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [isUnlocked, onUnlock, applyProgress]);

  // Input listeners: wheel, touch, keyboard
  useEffect(() => {
    if (isUnlocked) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      autoOpeningRef.current = false;
      const next = targetProgressRef.current + e.deltaY * 0.00095;
      targetProgressRef.current = Math.min(Math.max(next, 0), 1);
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      autoOpeningRef.current = false;
      const diff = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      const next = targetProgressRef.current + diff * 0.003;
      targetProgressRef.current = Math.min(Math.max(next, 0), 1);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        autoOpeningRef.current = false;
        targetProgressRef.current = Math.min(targetProgressRef.current + 0.1, 1);
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        autoOpeningRef.current = false;
        targetProgressRef.current = Math.max(targetProgressRef.current - 0.1, 0);
      } else if (e.key === 'Enter') {
        playSound('click');
        autoOpeningRef.current = true;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isUnlocked]);

  const handleAutoEnter = () => {
    playSound('click');
    autoOpeningRef.current = true;
  };

  const handleDirectSkip = () => {
    playSound('click');
    onUnlock();
  };

  if (isUnlocked) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 w-screen h-screen overflow-hidden select-none pointer-events-auto bg-[#120C24]"
    >
      {/* Instant static frame 0 shown before canvas paints its first WebP frame */}
      {!firstFrameReady && (
        <img
          src={GATE_POSTER_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%] scale-[1.06] origin-[50%_24%] pointer-events-none"
        />
      )}

      {/* Zero-lag 60fps pre-decoded WebP frame canvas */}
      <canvas
        ref={canvasRef}
        style={{
          transform: 'scale(1.06)',
          transformOrigin: '50% 24%',
        }}
        className="w-full h-full block pointer-events-none"
      />

      {/* Top scrim for strong headline contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-night/65 via-night/25 to-transparent pointer-events-none z-10"
      />

      {/* Prominent gate headline */}
      <div
        ref={copyRef}
        style={{ willChange: 'opacity, transform' }}
        className="absolute inset-x-0 top-[6svh] sm:top-[8svh] flex flex-col items-center px-4 text-center z-20"
      >
        <p
          style={{ textShadow: '0 2px 14px rgba(18, 12, 36, 0.7)' }}
          className="text-xs sm:text-sm font-mono font-medium text-white tabular mb-2 tracking-wide"
        >
          AWS Student Community Day · Pune · 7 Feb 2027
        </p>
        <h1
          style={{ textShadow: '0 6px 32px rgba(18, 12, 36, 0.72)' }}
          className="font-gate font-bold text-5xl sm:text-7xl lg:text-8xl text-white leading-[1.0]"
        >
          Cloud City 2027
        </h1>
      </div>

      {/* Scroll / click prompt */}
      <div
        ref={promptRef}
        style={{ willChange: 'opacity' }}
        className="absolute bottom-6 left-0 right-0 flex flex-col items-center justify-center z-20"
      >
        <button
          type="button"
          onClick={handleAutoEnter}
          className="group inline-flex items-center gap-2.5 h-10 px-5 rounded-xl bg-night/80 hover:bg-night backdrop-blur-md border border-white/15 text-sky-ink text-sm font-medium transition-colors duration-150 cursor-pointer"
        >
          <span>Scroll or click to enter</span>
          <ChevronDown
            className="w-4 h-4 text-sky-muted group-hover:text-sky-ink transition-transform duration-150 group-hover:translate-y-0.5"
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Top right skip control */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30">
        <button
          type="button"
          onClick={handleDirectSkip}
          className="h-9 px-3.5 rounded-lg bg-night/75 hover:bg-night backdrop-blur-md border border-white/15 text-sky-muted hover:text-sky-ink text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
        >
          <span>Skip intro</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Progress hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/15 z-30 pointer-events-none">
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
          className="h-full w-full bg-lilac"
        />
      </div>
    </div>
  );
};
