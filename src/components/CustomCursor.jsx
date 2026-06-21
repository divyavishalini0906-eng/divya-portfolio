"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    rootRef.current?.classList.remove("hidden");

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    let raf;
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = requestAnimationFrame(animateRing);
    };
    animateRing();

    const interactiveSelector = "a, button, [role='button'], input, textarea, .cursor-hover";
    const onEnter = () => ringRef.current?.classList.add("cursor-active");
    const onLeave = () => ringRef.current?.classList.remove("cursor-active");

    const attach = () => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };
    attach();

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="hidden">
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[200] h-2 w-2 -ml-1 -mt-1 rounded-full bg-cyan-300"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[200] h-9 w-9 rounded-full border border-violet-300/60 transition-[width,height,opacity,border-color,background,margin] duration-200"
        aria-hidden="true"
      />
      <style jsx global>{`
        .cursor-ring {
          margin-left: -18px;
          margin-top: -18px;
        }
        .cursor-ring.cursor-active {
          width: 52px;
          height: 52px;
          margin-left: -26px;
          margin-top: -26px;
          border-color: rgba(34, 211, 238, 0.8);
          background: rgba(34, 211, 238, 0.06);
        }
      `}</style>
    </div>
  );
}
