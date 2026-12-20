
"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface LensProps {
  children: React.ReactNode;
  zoomFactor?: number;
  lensSize?: number;
}

const Lens: React.FC<LensProps> = ({
  children,
  zoomFactor = 1.75,
  lensSize = 180,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const handlePointerEnter = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "touch") return;

    setIsHovering(true);
    handlePointerMove(event);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="relative w-full h-full">
        {children}
      </div>
      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.85,
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              zIndex: 50,

              maskImage: `linear-gradient(
                black,
                black
              )`,

              WebkitMaskImage: `
                linear-gradient(
                  black,
                  black
                )
              `,

              clipPath: `inset(
                ${mousePosition.y - lensSize / 2}px
                ${containerRef.current
                  ? containerRef.current.clientWidth - mousePosition.x - lensSize / 2
                  : 0}px
                ${containerRef.current
                  ? containerRef.current.clientHeight - mousePosition.y - lensSize / 2
                  : 0}px
                ${mousePosition.x - lensSize / 2}px
              )`,
            }}
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                transform: `scale(${zoomFactor})`,
                transformOrigin: `${mousePosition.x}px ${mousePosition.y}px`,
              }}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Lens;
