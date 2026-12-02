import { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 5;

interface TrailPoint {
  x: number;
  y: number;
}

export function BubbleCursor() {
  const [enabled, setEnabled] = useState(false);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const burstRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(pointerFine.matches && !reducedMotion.matches);
    };

    updateEnabled();
    pointerFine.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      pointerFine.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('bubble-cursor-active');
      return;
    }

    // Hide the native browser cursor everywhere while the bubble cursor is active
    document.documentElement.classList.add('bubble-cursor-active');

    const target = { x: -100, y: -100 };
    const halo = { x: -100, y: -100 };
    const trail: TrailPoint[] = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -100,
      y: -100,
    }));

    let visible = false;
    let hoveringInteractive = false;
    let pressing = false;
    let rafId = 0;

    const setOpacityAll = (opacity: string) => {
      if (coreRef.current) coreRef.current.style.opacity = opacity;
      if (haloRef.current) haloRef.current.style.opacity = opacity;
      trailRefs.current.forEach((el, idx) => {
        if (el) {
          const factor = Math.max(0.28, 0.82 - idx * 0.13);
          el.style.opacity = opacity === '0' ? '0' : String(factor);
        }
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;

      // Exact zero-lag precision center bubble so clicking feels instantaneous without native cursor
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }

      if (!visible) {
        halo.x = target.x;
        halo.y = target.y;
        trail.forEach((p) => {
          p.x = target.x;
          p.y = target.y;
        });
        visible = true;
        setOpacityAll('1');
      }

      const el = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        el?.closest('a, button, input, textarea, select, label, [role="tab"]')
      );
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
      }
    };

    const handlePointerLeave = () => {
      visible = false;
      pressing = false;
      setOpacityAll('0');
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressing = true;
      const offsets = [
        { dx: -16, dy: -24 },
        { dx: 14, dy: -28 },
        { dx: 3, dy: -36 },
        { dx: -6, dy: -16 },
      ];
      burstRefs.current.forEach((bubble, i) => {
        if (!bubble) return;
        const { dx, dy } = offsets[i];
        bubble.style.transition = 'none';
        bubble.style.opacity = '0.92';
        bubble.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(0.75)`;
        void bubble.offsetWidth;
        bubble.style.transition = 'transform 520ms ease-out, opacity 520ms ease-out';
        bubble.style.opacity = '0';
        bubble.style.transform = `translate3d(${e.clientX + dx}px, ${e.clientY + dy}px, 0) translate(-50%, -50%) scale(1.3)`;
      });
    };

    const handlePointerUp = () => {
      pressing = false;
    };

    const animate = () => {
      halo.x += (target.x - halo.x) * 0.3;
      halo.y += (target.y - halo.y) * 0.3;

      if (haloRef.current) {
        const scale = pressing ? 0.84 : hoveringInteractive ? 1.42 : 1;
        haloRef.current.style.transform = `translate3d(${halo.x.toFixed(1)}px, ${halo.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      let prevX = halo.x;
      let prevY = halo.y;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const followRate = 0.24 - i * 0.028;
        trail[i].x += (prevX - trail[i].x) * followRate;
        trail[i].y += (prevY - trail[i].y - 1.35) * followRate;
        prevX = trail[i].x;
        prevY = trail[i].y;

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${trail[i].x.toFixed(1)}px, ${trail[i].y.toFixed(
            1
          )}px, 0) translate(-50%, -50%)`;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('bubble-cursor-active');
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const trailSizes = ['w-3.5 h-3.5', 'w-3 h-3', 'w-2.5 h-2.5', 'w-2 h-2', 'w-1.5 h-1.5'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden select-none"
    >
      {/* Trailing watercolor sea-bubbles following the cursor */}
      {trailSizes.map((sizeCls, idx) => (
        <div
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className={`fixed top-0 left-0 opacity-0 rounded-full border-[1.5px] border-[#0c2944]/70 bg-[#b6dcf5]/45 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),0_0_0_1px_rgba(255,255,255,0.65)] will-change-transform ${sizeCls}`}
        />
      ))}

      {/* Main translucent sea-bubble ring (high-contrast dual rim works on both white paper and midnight sea) */}
      <div
        ref={haloRef}
        className="fixed top-0 left-0 w-7 h-7 opacity-0 rounded-full border-[1.75px] border-[#0c2944]/85 bg-[#9ad0f5]/22 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.95),0_0_0_1.5px_rgba(255,255,255,0.8)] transition-[opacity] duration-150 will-change-transform"
      >
        <span className="block w-2 h-2 rounded-full bg-white/95 translate-x-[4px] translate-y-[3.5px]" />
      </div>

      {/* Zero-lag pinpoint water pearl inside the bubble so exact click target is always unmistakable */}
      <div
        ref={coreRef}
        className="fixed top-0 left-0 w-2 h-2 opacity-0 rounded-full bg-[#0c2944] border border-white shadow-[0_0_0_1px_rgba(12,41,68,0.3)] will-change-transform"
      />

      {/* Crisp 4-bubble upward pop on mouse click */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={`burst-${i}`}
          ref={(el) => {
            burstRefs.current[i] = el;
          }}
          className="fixed top-0 left-0 w-2.5 h-2.5 opacity-0 rounded-full border border-[#0c2944]/80 bg-[#d8eefc]/85 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95)] will-change-transform"
        />
      ))}
    </div>
  );
}
