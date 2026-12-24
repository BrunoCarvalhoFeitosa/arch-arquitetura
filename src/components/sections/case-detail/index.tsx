
"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { caseImages } from "@/lib/data";
import ImageZoom from "@/components/common/image-zoom";
import MicrophoneIcon from "@/components/ui/icons/microphone";

const CaseDetailSection = () => {
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [isLightboxVisible, setIsLightboxVisible] = useState<boolean>(false);
  const [lightboxSrc, setLightboxSrc] = useState<string>("");
  const [lightboxAlt, setLightboxAlt] = useState<string>("");
  const clickedImageRef = useRef<HTMLImageElement | null>(null);
  const lightboxStageRef = useRef<HTMLDivElement>(null);
  const lightboxImageRef = useRef<HTMLImageElement>(null);
  const lightboxBackdropRef = useRef<HTMLButtonElement>(null);
  const isAnimatingRef = useRef<boolean>(false);

  const formatTime = (time: number): string => {
    const seconds = Math.floor(time || 0);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handlePlayTestimonialAudio = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      audio.play().catch(() => {
        setIsPlayingAudio(false);
      });
    } else {
      audio.pause();
    }
  };

  const openLightbox = (image: HTMLImageElement) => {
    if (isAnimatingRef.current || isLightboxOpen) return;

    const rect = image.getBoundingClientRect();

    clickedImageRef.current = image;
    isAnimatingRef.current = true;

    gsap.killTweensOf(lightboxStageRef.current);
    gsap.killTweensOf(lightboxBackdropRef.current);

    gsap.set(lightboxStageRef.current, {
      clearProps: "all",
    });

    gsap.set(lightboxBackdropRef.current, {
      opacity: 0,
    });

    setLightboxSrc(image.currentSrc || image.src);
    setLightboxAlt(image.alt);

    setIsLightboxOpen(true);
    setIsLightboxVisible(true);

    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        const stage = lightboxStageRef.current;
        const lightboxImage = lightboxImageRef.current;
        const backdrop = lightboxBackdropRef.current;

        if (!stage || !lightboxImage || !backdrop) {
          isAnimatingRef.current = false;
          return;
        }

        try {
          if (!lightboxImage.complete) {
            await new Promise<void>((resolve) => {
              lightboxImage.onload = () => resolve();
              lightboxImage.onerror = () => resolve();
            });
          }

          if (lightboxImage.decode) {
            await lightboxImage.decode().catch(() => {});
          }
        } catch {
          isAnimatingRef.current = false;
          return;
        }

        const currentStage = lightboxStageRef.current;

        if (!currentStage) {
          isAnimatingRef.current = false;
          return;
        }

        const targetRect = currentStage.getBoundingClientRect();
        const scaleX = rect.width / targetRect.width;
        const scaleY = rect.height / targetRect.height;
        const x = rect.left - targetRect.left;
        const y = rect.top - targetRect.top;

        gsap.set(currentStage, {
          x,
          y,
          scaleX,
          scaleY,
          transformOrigin: "top left",
        });

        gsap.set(backdrop, {
          opacity: 0,
        });

        gsap.timeline({
          onComplete: () => {
            isAnimatingRef.current = false;

            gsap.set(currentStage, {
              clearProps: "transform",
            });
          },
        })
          .to(currentStage, {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.8,
            ease: "power3.inOut",
          })
          .to(
            backdrop,
            {
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
            },
            0
          );
      });
    });
  };

  const closeLightbox = () => {
    if (!isLightboxOpen || isAnimatingRef.current) return;

    const stage = lightboxStageRef.current;
    const backdrop = lightboxBackdropRef.current;
    const originalImage = clickedImageRef.current;

    if (!stage || !backdrop || !originalImage) {
      setIsLightboxOpen(false);
      setIsLightboxVisible(false);
      document.body.style.overflow = "";
      return;
    }

    const rect = originalImage.getBoundingClientRect();
    const targetRect = stage.getBoundingClientRect();
    const scaleX = rect.width / targetRect.width;
    const scaleY = rect.height / targetRect.height;
    const x = rect.left - targetRect.left;
    const y = rect.top - targetRect.top;

    isAnimatingRef.current = true;

    gsap.timeline({
      onComplete: () => {
        gsap.set(stage, {
          clearProps: "all",
        });

        gsap.set(backdrop, {
          clearProps: "all",
        });

        isAnimatingRef.current = false;

        setIsLightboxOpen(false);
        setIsLightboxVisible(false);

        clickedImageRef.current = null;

        document.body.style.overflow = "";
      },
    })
      .to(stage, {
        x,
        y,
        scaleX,
        scaleY,
        duration: 0.8,
        ease: "power3.inOut",
      })
      .to(
        backdrop,
        {
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        },
        0
      );
  };

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      audio?.pause();

      document.body.style.overflow = "";

      gsap.killTweensOf(lightboxStageRef.current);
      gsap.killTweensOf(lightboxBackdropRef.current);
    };
  }, []);

  return (
    <>
      <section
        id="case-detail-section"
        className="relative w-full h-screen overflow-hidden"
      >
        <div
          className="case-detail-panel absolute inset-0 w-full h-full"
          style={{
            backgroundColor: "#222",
            zIndex: 1,
          }}
        />
        <div
          className="case-detail-panel absolute inset-0 w-full h-full"
          style={{
            backgroundColor: "#1D1D1D",
            zIndex: 2,
          }}
        />
        <div
          className="case-detail-panel absolute inset-0 w-full h-full"
          style={{
            backgroundColor: "#1B1B1B",
            zIndex: 3,
          }}
        />
        <div
          className="case-detail-panel absolute inset-0 w-full h-full"
          style={{
            backgroundColor: "#141414",
            zIndex: 4,
          }}
        >
          <div className="relative lg:py-8 grid xl:grid-cols-12 h-full">
            <div className="relative z-10 pt-20 md:pb-4 lg:pb-10 px-4 md:col-span-4 h-full flex flex-col justify-between gap-0 md:gap-5 lg:gap-0">
              <div className="w-full">
                <div className="font-suisse text-2xl md:text-4xl xl:text-5xl text-white">
                  01. Design
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="group relative">
                    <div className="size-16 md:size-20 rounded-full bg-zinc-700 overflow-hidden">
                      <img
                        src="/images/home/case/image-people.jpg"
                        alt="Co-founder da Arch, Bruno Carvalho"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                      />
                    </div>
                    <div className="absolute bottom-0 -right-3 md:-bottom-2 md:left-12 z-10">
                      <audio
                        ref={audioRef}
                        preload="auto"
                        onPlay={() => setIsPlayingAudio(true)}
                        onPause={() => setIsPlayingAudio(false)}
                        onEnded={() => {
                          setIsPlayingAudio(false);
                          setCurrentTime(0);
                        }}
                        onTimeUpdate={(event) =>
                          setCurrentTime(event.currentTarget.currentTime)
                        }
                        onLoadedMetadata={(event) =>
                          setDuration(event.currentTarget.duration)
                        }
                      >
                        <source
                          src="/audio/audio-testimonial-project.mp3"
                          type="audio/mpeg"
                        />
                      </audio>
                      <div
                        className={cn(
                          "relative flex items-center justify-center h-10 p-1",
                          "border-[1.5px] border-zinc-700 bg-black rounded-full overflow-hidden",
                          "transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isPlayingAudio ? "w-48" : "w-10"
                        )}
                      >
                        <button
                          type="button"
                          data-cursor-text={isPlayingAudio ? "Clique para pausar o depoimento" : "Clique para ouvir o depoimento"}
                          aria-label={isPlayingAudio ? "Pausar depoimento" : "Reproduzir depoimento"}
                          onClick={handlePlayTestimonialAudio}
                          className="relative z-10 flex shrink-0 items-center justify-center size-7.5 rounded-full bg-zinc-800 hover:bg-[#665C48] transition-colors duration-300 outline-none cursor-pointer"
                        >
                          {isPlayingAudio ? (
                            <div className="size-3.5 rounded-xs bg-white" />
                          ) : (
                            <MicrophoneIcon
                              width="20"
                              height="20"
                              stroke="#FFF"
                            />
                          )}
                        </button>
                        <div
                          className={cn(
                            "flex items-center justify-center gap-2 flex-1 min-w-0",
                            "transition-opacity duration-300",
                            isPlayingAudio ? "opacity-100" : "opacity-0 pointer-events-none"
                          )}
                        >
                          <span className="text-[10px] font-semibold text-zinc-300 tabular-nums whitespace-nowrap">
                            {formatTime(currentTime)} / {formatTime(duration)}
                          </span>
                          <div className="flex items-center gap-0.75">
                            {[12, 20, 15, 24, 10, 18, 13].map(
                              (height, index) => (
                                <span
                                  key={index}
                                  className="voice-bar"
                                  style={{
                                    height: `${height}px`,
                                    animationDelay: `${index * 0.09}s`,
                                  }}
                                />
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-suisse text-lg md:text-xl tracking-tighter text-white">
                      Bruno Carvalho
                    </span>
                    <span className="font-suisse text-xs text-zinc-600">
                      Co-Founder, Arch
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs md:text-sm text-balance text-white">
                    Da concepção ao resultado final, um projeto de
                    arquitetura complexo, porque reuniu grandes
                    expectativas por parte do cliente, fizemos algo
                    disruptivo, minimalista, elegante e ao mesmo
                    tempo contemporâneo.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative xl:my-3 px-4 xl:px-6 flex items-center md:col-span-4 border-l border-r border-l-zinc-800 border-r-zinc-800 z-10">
              <div className="case-detail-image-stack relative w-full aspect-4/2 xl:aspect-4/3 overflow-hidden xl:overflow-visible">
                {caseImages.map((image, index) => (
                  <div
                    key={image.image}
                    className="case-detail-image-wrapper absolute inset-0 w-full h-full overflow-hidden xl:overflow-visible"
                    data-case-image-wrapper={index}
                  >
                    <img
                      src={image.image}
                      alt={image.alt}
                      data-case-image={index}
                      data-cursor-text="Clique na imagem para aplicar zoom"
                      onClick={(event) => openLightbox(event.currentTarget)}
                      draggable={false}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="case-detail-image w-full h-full object-cover cursor-zoom-in select-none transition-transform duration-700 hover:scale-125"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-10 md:pt-3 lg:pt-0 md:pb-10 px-4 lg:px-6 md:col-span-4">
              <div className="hidden md:block mb-5 lg:mb-10">
                <p className="text-xs md:text-sm lg:text-xl tracking-tighter md:leading-7 text-balance text-white">
                  <span className="px-1.5 bg-[#444]">
                    Complexidade
                  </span>{" "}
                  é a palavra que define todo o projeto. Partimos da
                  modelagem para a mão na massa literalmente, cada tijolo
                  deste projeto traduz a história do cliente, que esperava
                  um projeto{" "}
                  <span className="px-1.5 bg-[#765C48]">
                    modernista
                  </span>{" "}
                  e ao mesmo tempo{" "}
                  <span className="px-1.5 bg-[#444]">
                    aconchegante
                  </span>.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:gap-5">
                <div className="flex flex-col">
                  <h3 className="font-suisse text-sm text-white">
                    02. Orçamento final
                  </h3>
                  <p className="pl-3 text-[11px] text-zinc-400 underline">
                    30 milhões de reais.
                  </p>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-suisse text-sm text-white">
                    03. Nº de trabalhadores
                  </h3>
                  <p className="pl-3 text-[11px] text-zinc-400 underline">
                    44 pessoas qualificadas.
                  </p>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-suisse text-sm text-white">
                    04. Dias de trabalho
                  </h3>
                  <p className="pl-3 text-[11px] text-zinc-400 underline">
                    669 dias e noites.
                  </p>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-suisse text-sm text-white">
                    05. Tamanho terreno
                  </h3>
                  <p className="pl-3 text-[11px] text-zinc-400 underline">
                    980 m<sup>2</sup>.
                  </p>
                </div>
                <div className="hidden md:flex flex-col">
                  <h3 className="font-suisse text-sm text-white">
                    06. Área construída
                  </h3>
                  <p className="pl-3 text-[11px] text-zinc-400 underline">
                    720 m<sup>2</sup>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {typeof document !== "undefined" &&
        createPortal(
          <div
            id="case-lightbox"
            aria-hidden={!isLightboxVisible}
            role="dialog"
            aria-modal="true"
            aria-label="Visualização ampliada da imagem"
            className={cn(
              "fixed inset-0 z-9999 flex items-center justify-center",
              isLightboxVisible ? "visible pointer-events-auto" : "invisible pointer-events-none"
            )}
          >
            <button
              type="button"
              ref={lightboxBackdropRef}
              id="case-lightbox-backdrop"
              data-cursor-text="Clique para fechar"
              aria-label="Fechar lightbox"
              onClick={closeLightbox}
              tabIndex={isLightboxVisible ? 0 : -1}
              className="absolute inset-0 bg-[#111] cursor-default"
              style={{ opacity: 0 }}
            />
            <div
              ref={lightboxStageRef}
              id="case-lightbox-stage"
              className="aspect-4/3 relative z-10 w-[90vw] h-dvh max-w-7xl"
            >
              {lightboxSrc && (
                <ImageZoom zoom={180}>
                  <img
                    ref={lightboxImageRef}
                    id="case-lightbox-image"
                    src={lightboxSrc}
                    alt={lightboxAlt}
                    draggable={false}
                    className="w-full h-full object-cover md:object-contain select-none"
                  />
                </ImageZoom>
              )}
            </div>
            <button
              type="button"
              id="case-lightbox-close"
              data-cursor-text="Clique para fechar"
              aria-label="Fechar imagem"
              onClick={closeLightbox}
              tabIndex={isLightboxVisible ? 0 : -1}
              className="fixed top-6 right-6 z-20 flex items-center justify-center size-12 rounded-full border border-zinc-200 text-white hover:bg-[#665C48] transition-colors duration-500 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>,
          document.body
        )}
    </>
  );
};

export default CaseDetailSection;
