"use client";

import { useEffect, useRef } from "react";

const invite = "https://discord.gg/tNZKV2GVR";
const threshold = 88;

export function isUpSwipe(dx: number, dy: number, duration: number) {
  return dy >= threshold && dy > Math.abs(dx) * 1.6 && duration < 900;
}

export default function DiscordSwipe() {
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const cue = link.current;
    if (!cue) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let start: { x: number; y: number; time: number } | null = null;

    function reset() {
      start = null;
      cue?.style.removeProperty("transform");
      cue?.style.removeProperty("color");
    }

    function begin(event: TouchEvent) {
      reset();
      // Leave scrolling, zooming and interactive controls to the browser.
      if (event.touches.length !== 1 || (window.visualViewport?.scale ?? 1) !== 1 ||
          window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2 ||
          (event.target instanceof Element && event.target.closest("a:not([data-invite]), button, input, textarea, select, iframe"))) return;
      const touch = event.touches[0];
      start = { x: touch.clientX, y: touch.clientY, time: event.timeStamp };
    }

    function move(event: TouchEvent) {
      if (!start || !cue) return;
      if (event.touches.length !== 1) return reset();
      const touch = event.touches[0];
      const dy = start.y - touch.clientY;
      const dx = touch.clientX - start.x;
      if (dy < -12 || Math.abs(dx) > Math.max(24, dy)) return reset();
      if (dy < 8) return;
      if (event.cancelable) event.preventDefault();
      if (!motion.matches) cue.style.transform = `translateY(-${Math.min(dy / 3, 42)}px)`;
      cue.style.color = isUpSwipe(dx, dy, event.timeStamp - start.time) ? "white" : "";
    }

    function finish(event: TouchEvent) {
      const touch = event.changedTouches[0];
      const open = start && touch && !event.touches.length &&
        isUpSwipe(touch.clientX - start.x, start.y - touch.clientY, event.timeStamp - start.time);
      reset();
      if (open) window.location.assign(invite);
    }

    window.addEventListener("touchstart", begin, { passive: true });
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", finish);
    window.addEventListener("touchcancel", reset);
    return () => {
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", finish);
      window.removeEventListener("touchcancel", reset);
    };
  }, []);

  return (
    <div className="absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] flex justify-center">
      <a
        ref={link}
        data-invite
        href={invite}
        className="flex min-h-12 flex-col items-center justify-center gap-1 px-4 text-xs tracking-wide text-white/70 hover:text-white focus-visible:text-white motion-safe:transition-[transform,color]"
      >
        <svg aria-hidden="true" width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m4 13 6-6 6 6" />
          <path d="m4 8 6-6 6 6" opacity=".45" />
        </svg>
        <span><span className="pointer-fine:hidden">Swipe up to join Discord</span><span className="pointer-coarse:hidden hidden pointer-fine:inline">Join Discord ↗</span></span>
      </a>
    </div>
  );
}
