
"use client";

import { useEffect, useRef } from "react";

const CursorTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    type Point = {
      x: number;
      y: number;
      time: number;
    };

    let points: Point[] = [];
    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const lifetime = 900;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      points.push({
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      });

      if (points.length > 100) {
        points.shift();
      }
    };

    const draw = () => {
      const now = performance.now();

      ctx.clearRect(0, 0, width, height);

      points = points.filter(
        (point) => now - point.time < lifetime
      );

      if (points.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < points.length; i++) {
          const previous = points[i - 1];
          const current = points[i];

          const age = now - current.time;
          const progress = 1 - age / lifetime;

          if (progress <= 0) continue;

          const distance = Math.hypot(
            current.x - previous.x,
            current.y - previous.y
          );

          if (distance < 0.5) continue;

          ctx.beginPath();
          ctx.moveTo(previous.x, previous.y);
          ctx.lineTo(current.x, current.y);

          ctx.globalAlpha = progress * 0.8;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2 * progress;

          ctx.shadowColor = "#ffffff";
          ctx.shadowBlur = 10 * progress;

          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationFrame = requestAnimationFrame(draw);
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove);

    animationFrame = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-9998"
    />
  );
};

export default CursorTrail;
