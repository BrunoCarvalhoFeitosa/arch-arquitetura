
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;

    if (!cursor || !dot || !label) return;

    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!media.matches) return;

    let isVisible = false;
    let currentText = "";

    gsap.set([cursor, dot], {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });

    gsap.set(cursor, {
      width: 24,
      height: 24,
    });

    gsap.set(label, {
      opacity: 0,
      y: 5,
    });

    const cursorX = gsap.quickTo(cursor, "x", {
      duration: 0.5,
      ease: "power3.out",
    });

    const cursorY = gsap.quickTo(cursor, "y", {
      duration: 0.5,
      ease: "power3.out",
    });

    const dotX = gsap.quickTo(dot, "x", {
      duration: 0.15,
      ease: "power2.out",
    });

    const dotY = gsap.quickTo(dot, "y", {
      duration: 0.15,
      ease: "power2.out",
    });

    const move = (e: PointerEvent) => {
      cursorX(e.clientX);
      cursorY(e.clientY);

      dotX(e.clientX);
      dotY(e.clientY);

      if (!isVisible) {
        isVisible = true;

        gsap.to([cursor, dot], {
          opacity: 1,
          duration: 0.25,
        });
      }
    };

    const leave = () => {
      isVisible = false;

      gsap.to([cursor, dot], {
        opacity: 0,
        duration: 0.2,
      });
    };

    const hover = (e: PointerEvent) => {
      const target = e.target as Element;

      const contextual = target.closest<HTMLElement>(
        "[data-cursor-text]"
      );

      const interactive = target.closest(
        "a, button, [data-cursor-hover]"
      );

      const nextText = contextual?.dataset.cursorText || "";

      if (nextText !== currentText) {
        currentText = nextText;

        if (nextText) {
          label.textContent = nextText;

          const labelWidth = label.offsetWidth;

          gsap.to(cursor, {
            width: labelWidth + 28,
            height: 36,
            duration: 0.4,
            ease: "power3.out",
          });

          gsap.to(label, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });

          gsap.to(dot, {
            opacity: 0,
            duration: 0.2,
          });
        } else {
          gsap.to(cursor, {
            width: interactive ? 40 : 24,
            height: interactive ? 40 : 24,
            duration: 0.4,
            ease: "power3.out",
          });

          gsap.to(label, {
            opacity: 0,
            y: 5,
            duration: 0.2,
          });

          gsap.to(dot, {
            opacity: 1,
            duration: 0.2,
          });
        }
      } else if (!nextText) {
        gsap.to(cursor, {
          width: interactive ? 40 : 24,
          height: interactive ? 40 : 24,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerover", hover);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerover", hover);

      gsap.killTweensOf([cursor, dot, label]);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed left-0 top-0 flex items-center justify-center px-3 bg-zinc-900/90 rounded-full opacity-0 pointer-events-none z-99999 whitespace-nowrap"
      >
        <span
          ref={labelRef}
          className="font-suisse text-[10px] font-medium text-white tracking-wide opacity-0 whitespace-nowrap"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed left-0 top-0 size-1 bg-white rounded-full opacity-0 pointer-events-none z-100000"
      />
    </>
  );
};

export default Cursor;
