
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { aboutTeam } from "@/lib/data";
import FacebookIcon from "@/components/ui/icons/facebook";
import LinkedInIcon from "@/components/ui/icons/linkedin";
import BehanceIcon from "@/components/ui/icons/instagram";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startTranslate: 0,
    maxTranslate: 0,
    pointerId: -1,
  });

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Nenhuma animação automática nas imagens.
    }, section);

    return () => {
      ctx.revert();
      dragRef.current.active = false;
    };
  }, []);

  const isDesktop = () => {
    return window.matchMedia("(min-width: 1024px)").matches;
  };

  const getPanelImage = (
    panel: HTMLDivElement
  ): HTMLImageElement | null => {
    return panel.querySelector<HTMLImageElement>("img");
  };

  const getMaxTranslate = (panel: HTMLDivElement) => {
    const overlay = panel.closest(".about-reveal-overlay");

    if (!overlay) return 0;

    const leftImage = overlay.querySelector<HTMLElement>(
      ".about-reveal-left"
    );

    if (!leftImage) return 0;

    return Math.max(0, panel.clientWidth - leftImage.clientWidth);
  };

  const animatePanel = (
    panel: HTMLDivElement,
    close: boolean,
    maxTranslate?: number
  ) => {
    if (!isDesktop()) return;

    const image = getPanelImage(panel);

    if (!image) return;

    const distance = maxTranslate ?? getMaxTranslate(panel);

    gsap.killTweensOf(image);

    gsap.to(image, {
      x: close ? -distance : 0,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: true,
    });
  };

  const releasePointer = (
    panel: HTMLDivElement,
    pointerId: number
  ) => {
    if (panel.hasPointerCapture(pointerId)) {
      panel.releasePointerCapture(pointerId);
    }

    panel.style.cursor = "grab";
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDesktop()) return;

    const panel = event.currentTarget;

    if (dragRef.current.active) return;

    const image = getPanelImage(panel);

    if (!image) return;

    const maxTranslate = getMaxTranslate(panel);
    const currentX = Number(gsap.getProperty(image, "x")) || 0;

    gsap.killTweensOf(image);

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startTranslate: currentX,
      maxTranslate,
      pointerId: event.pointerId,
    };

    panel.setPointerCapture(event.pointerId);
    panel.style.cursor = "grabbing";
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDesktop()) return;

    const panel = event.currentTarget;
    const image = getPanelImage(panel);
    const drag = dragRef.current;

    if (
      !image ||
      !drag.active ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    const distance = event.clientX - drag.startX;

    const nextX = Math.max(
      -drag.maxTranslate,
      Math.min(0, drag.startTranslate + distance)
    );

    gsap.set(image, {
      x: nextX,
    });
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDesktop()) return;

    const panel = event.currentTarget;
    const drag = dragRef.current;

    if (
      !drag.active ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    drag.active = false;

    releasePointer(panel, event.pointerId);

    const image = getPanelImage(panel);

    if (!image) return;

    const currentX = Number(gsap.getProperty(image, "x")) || 0;
    const shouldClose = Math.abs(currentX) > drag.maxTranslate * 0.18;

    animatePanel(panel, shouldClose, drag.maxTranslate);
  };

  const handlePointerCancel = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const panel = event.currentTarget;
    const drag = dragRef.current;

    if (
      !drag.active ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    drag.active = false;

    releasePointer(panel, event.pointerId);

    const image = getPanelImage(panel);

    if (!image) return;

    gsap.to(image, {
      x: 0,
      duration: 0.7,
      ease: "power3.out",
      overwrite: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="about-section"
      className="relative w-full min-h-screen bg-white text-[#222] overflow-hidden"
    >
      <div className="absolute -translate-y-5 md:-translate-y-12 left-1/2 -translate-x-1/2 top-0 w-full text-center">
        <h3 className="about-title font-ivyora text-[22vw] xl:text-[19vw] uppercase font-extralight leading-[0.85]">
          Sobre
        </h3>
      </div>
      <div className="about-hero relative z-10 mt-[35vw] xl:mt-[18vw] mx-auto w-[90%] xl:w-[65%] overflow-hidden">
        <img
          src="/images/home/about/image-about.gif"
          alt="Imagem da nossa equipe"
          data-cursor-text="Parte da equipe Arch"
          className="w-full h-auto block object-contain"
        />
      </div>
      <div className="about-copy mx-auto max-w-3xl px-5 xl:px-10 pt-16 flex flex-col gap-6">
        <p className="about-copy-item text-sm leading-relaxed text-end first-letter:text-lg first-letter:font-semibold text-black">
          Desde 1985 acreditamos que cada projeto começa muito antes da construção. É na
          modelagem que ideias ganham forma, necessidades se transformam em
          soluções e cada detalhe começa a desenhar o que será vivido ali.
          Desenvolvemos projetos residenciais que equilibram arquitetura,
          funcionalidade e identidade, criando casas e apartamentos pensados
          para as pessoas que irão habitá-los.
        </p>
        <p className="about-copy-item text-sm leading-relaxed text-end first-letter:text-lg first-letter:font-semibold text-black">
          Da primeira linha do projeto à última etapa da obra, acompanhamos
          todo o processo construtivo. Executamos alvenaria e construção
          residencial com atenção à qualidade dos materiais, à precisão de
          cada etapa e à integração entre planejamento e execução. Mais do
          que construir espaços, buscamos transformar projetos em ambientes
          sólidos, acolhedores e preparados para fazer parte de novas histórias.
        </p>
        <p className="about-copy-item text-sm leading-relaxed text-end first-letter:text-lg first-letter:font-semibold text-black">
          Nosso trabalho continua depois da construção. Por meio do design
          de interiores, selecionamos cuidadosamente móveis, objetos,
          acabamentos e elementos decorativos, cuidando também da aquisição
          e composição de cada peça dentro do ambiente. Assim, entregamos
          espaços completos, onde arquitetura e interiores se conectam em
          uma única proposta, prontos para receber seus moradores.
        </p>
      </div>
      <div className="px-5 xl:px-6 py-20 xl:pb-32 flex flex-col gap-12 xl:gap-10 overflow-hidden">
        {aboutTeam.map((people, i) => (
          <article
            key={i}
            className="about-team-item relative min-h-0 xl:min-h-105"
          >
            <div className="about-reveal-overlay relative xl:absolute xl:inset-0 z-100 flex w-full h-72 sm:h-96 xl:h-full overflow-hidden pointer-events-none saturate-400 brightness-50">
              <div className="about-reveal-left relative z-20 h-full max-sm:w-full w-1/2 xl:w-57.5 shrink-0 overflow-hidden pointer-events-auto">
                <img
                  src={people.image}
                  alt={people.alt}
                  draggable={false}
                  className="w-full h-full object-cover object-left"
                />
              </div>
              <div
                className="about-reveal-panel relative z-10 h-full w-1/2 xl:w-auto min-w-0 flex-1 overflow-hidden cursor-default xl:cursor-grab xl:active:cursor-grabbing touch-pan-y select-none outline-none pointer-events-auto"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                data-cursor-text="Clique e arraste a imagem"
                role="button"
                tabIndex={0}
                aria-label={`Arraste para revelar a imagem completa de ${people.name}`}
                onKeyDown={(event) => {
                  if (!isDesktop()) return;

                  const panel = event.currentTarget;
                  const image = getPanelImage(panel);

                  if (!image) return;

                  const currentX = Number(gsap.getProperty(image, "x")) || 0;
                  const distance = getMaxTranslate(panel);

                  if (
                    event.key === "ArrowLeft" ||
                    event.key === "ArrowRight" ||
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                  }

                  if (event.key === "ArrowLeft") {
                    animatePanel(panel, true);
                  }

                  if (event.key === "ArrowRight") {
                    animatePanel(panel, false);
                  }

                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    animatePanel(
                      panel,
                      currentX > -distance * 0.5
                    );
                  }
                }}
              >
                <img
                  src={people.distortionImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute top-0 left-0 w-full h-full max-w-none object-cover object-right pointer-events-none"
                />
              </div>
            </div>
            <div className="relative z-20 grid grid-cols-1 xl:grid-cols-12 gap-5 min-h-0 xl:min-h-105 pt-6 xl:pt-0">
              <div className="hidden xl:block xl:col-span-5 2xl:col-span-4" />
              <div className="xl:-translate-x-3 xl:col-span-2">
                <div className="flex flex-col">
                  <h5 className="font-suisse text-2xl text-black">
                    {people.name}
                  </h5>
                  <p className="text-xs text-black">
                    {people.position}
                  </p>
                </div>
                <div className="mt-4 xl:mt-8">
                  <ul className="flex items-center gap-3">
                    <li>
                      <Link
                        href={people.facebook}
                        aria-label={`Facebook de ${people.name}`}
                      >
                        <FacebookIcon
                          width="15"
                          height="15"
                          fill="#000"
                        />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={people.linkedin}
                        aria-label={`LinkedIn de ${people.name}`}
                      >
                        <LinkedInIcon
                          width="22"
                          height="22"
                          fill="#000"
                        />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={people.behance}
                        aria-label={`Instagram de ${people.name}`}
                      >
                        <BehanceIcon
                          width="20"
                          height="20"
                          fill="#000"
                        />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="xl:col-span-4">
                {people.description.map((description, i) => (
                  <p
                    key={i}
                    className="mb-5 text-sm leading-relaxed text-black"
                  >
                    {description.text}
                  </p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
