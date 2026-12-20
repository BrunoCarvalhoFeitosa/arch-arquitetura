
"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { menuImages, menuLinks } from "@/lib/data";
import useIsMobile from "@/lib/device";

interface MenuProps {
  isOpenMenu: boolean;
  handleOpenMenu: (isOpenMenu: boolean) => void;
}

const Menu = ({ isOpenMenu, handleOpenMenu }: MenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const quickTos = useRef<
    {
      x: (value: number) => void;
      y: (value: number) => void;
    }[]
  >([]);

  const menuItemsRef = useRef<HTMLAnchorElement[]>([]);
  const menuLinesRef = useRef<HTMLSpanElement[]>([]);

  useLayoutEffect(() => {
    const menu = menuRef.current;

    if (!menu) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(
        "[data-parallax]"
      );

      quickTos.current = items.map((item) => ({
        x: gsap.quickTo(item, "x", {
          duration: 0.8,
          ease: "power3.out",
        }),
        y: gsap.quickTo(item, "y", {
          duration: 0.8,
          ease: "power3.out",
        }),
      }));

      gsap.set(menuItemsRef.current, {
        color: "#FFFFFF",
        scale: 1,
        transformOrigin: "center center",
      });

      gsap.set(menuLinesRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });
    }, menu);

    return () => {
      quickTos.current = [];
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (!isOpenMenu || !menuRef.current) return;

    const rect = menuRef.current.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (event.clientY - rect.top) / rect.height - 0.5;

    quickTos.current.forEach((quickTo, i) => {
      const intensity = [1, -0.7, 1.2, -0.8, 1.1, -1, 0.7][i % 7];

      quickTo.x(mouseX * 70 * intensity);
      quickTo.y(mouseY * 50 * intensity);
    });
  };

  const handleMouseLeave = () => {
    quickTos.current.forEach((quickTo) => {
      quickTo.x(0);
      quickTo.y(0);
    });
  };

  const handleItemEnter = (activeIndex: number) => {
    menuItemsRef.current.forEach((item, index) => {
      if (!item) return;

      const isActive = index === activeIndex;
      const line = menuLinesRef.current[index];

      gsap.to(item, {
        color: isActive ? "#665C48" : "#777777",
        scale: isActive ? 1.05 : 0.9,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (line) {
        gsap.to(line, {
          scaleX: isActive ? 1 : 0,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  };

  const handleItemLeave = () => {
    menuItemsRef.current.forEach((item, index) => {
      if (!item) return;

      const line = menuLinesRef.current[index];

      gsap.to(item, {
        color: "#FFFFFF",
        scale: 1,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (line) {
        gsap.to(line, {
          scaleX: 0,
          duration: 0.4,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      }
    });
  };

  useLayoutEffect(() => {
    if (!isOpenMenu) {
      handleMouseLeave();
      handleItemLeave();
    }
  }, [isOpenMenu]);

  return (
    <div
      ref={menuRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "fixed top-0 left-0 flex flex-col w-full h-dvh bg-[#2C2C2C] transition-all duration-1000 z-99",
        isOpenMenu ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="px-4 py-6 w-full">
        <button
          type="button"
          id="menu-button"
          data-cursor-text="Clique para fechar o menu"
          aria-label="Fechar menu"
          className="p-3 flex flex-col gap-y-2 bg-none border-none outline-none cursor-pointer"
          onClick={() => handleOpenMenu(false)}
        >
          <div className="w-12 h-0.5 bg-white rotate-45 translate-y-1.25" />
          <div className="w-12 h-0.5 bg-white -rotate-45 -translate-y-1.25" />
        </button>
      </div>
      <div className="w-full flex flex-col md:flex-row flex-1 h-full">
        <div className="order-2 md:order-1 flex-1 h-full bg-[#222]">
          <div className="grid grid-cols-3 items-center h-full gap-3 md:gap-6">
            {menuImages.map((image, i) => (
              <div
                key={i}
                data-parallax
                className="w-full overflow-hidden"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={cn(
                    "w-full h-full object-cover object-right transition-transform duration-500 hover:scale-125 cursor-zoom-in",
                    isMobile ? "w-full" : image.height
                  )}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="order:1 md:order-2 flex-1 h-full">
          <ul
            className="w-full h-full flex flex-col justify-center items-center gap-y-3"
            onMouseLeave={handleItemLeave}
          >
            {menuLinks.map((item, i) => (
              <li
                key={i}
                className="font-suisse font-bold text-3xl lg:text-5xl 2xl:text-7xl uppercase tracking-tighter"
              >
                <Link
                  ref={(el) => {if (el) menuItemsRef.current[i] = el;}}
                  href={item.link}
                  onMouseEnter={() => handleItemEnter(i)}
                  onFocus={() => handleItemEnter(i)}
                  onBlur={handleItemLeave}
                  onClick={() => handleOpenMenu(false)}
                  className="relative block w-fit"
                >
                  {item.label}
                  <span
                    ref={(el) => {
                      if (el) menuLinesRef.current[i] = el;
                    }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-current origin-left scale-x-0 pointer-events-none z-10"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Menu;
