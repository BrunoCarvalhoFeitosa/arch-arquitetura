
"use client";

import { useEffect, useState } from "react";

interface NavigationProps {
  isOpenMenu: boolean;
  handleOpenMenu: (isOpenMenu: boolean) => void;
}

const Navigation = ({ isOpenMenu, handleOpenMenu }: NavigationProps) => {
  const [isAboutVisible, setIsAboutVisible] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpenMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpenMenu]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpenMenu) {
        handleOpenMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpenMenu, handleOpenMenu]);

  useEffect(() => {
    const aboutSection = document.querySelector("#about-section");

    if (!aboutSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsAboutVisible(entry.isIntersecting);
      },
      {
        rootMargin: "-10% 0px -10% 0px",
        threshold: 0,
      }
    );

    observer.observe(aboutSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  const lineColor = isAboutVisible ? "bg-black" : "bg-linear-to-l from-gray-300 via-white";

  return (
    <nav className="px-4 py-6 w-full">
      <button
        type="button"
        id="menu-button"
        data-cursor-text="Clique para abrir o menu"
        aria-label="Abrir menu"
        className="p-3 flex flex-col gap-y-2 bg-none border-none outline-none cursor-pointer"
        onClick={() => handleOpenMenu(true)}
      >
        <div className={`w-16 h-0.5 ${lineColor}`} />
        <div className={`w-10 h-0.5 ${lineColor}`} />
      </button>
    </nav>
  );
};

export default Navigation;
