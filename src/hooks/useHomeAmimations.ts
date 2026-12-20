
"use client";

import { useLayoutEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHomeAnimations(
  containerRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let heroTimeline: gsap.core.Timeline | null = null;
    let projectsTimeline: gsap.core.Timeline | null = null;
    let galleryTimeline: gsap.core.Timeline | null = null;
    let caseDetailTimeline: gsap.core.Timeline | null = null;
    let dissolveTimeline: gsap.core.Timeline | null = null;
    let aboutTimeline: gsap.core.Timeline | null = null;
    let faqTimeline: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      const heroSection = container.querySelector<HTMLElement>(
        "#hero-section"
      );

      const expertiseSection = container.querySelector<HTMLElement>(
        "#expertise-section"
      );

      const projectsSection = container.querySelector<HTMLElement>(
        "#projects-section"
      );

      const caseSection = container.querySelector<HTMLElement>(
        "#case-section"
      );

      const caseDetailSection = container.querySelector<HTMLElement>(
        "#case-detail-section"
      );

      const dissolveSection = container.querySelector<HTMLElement>(
        "#dissolve-section"
      );

      const aboutSection = container.querySelector<HTMLElement>(
        "#about-section"
      );

      const faqSection = container.querySelector<HTMLElement>(
        "#faq-section"
      );

      if (
        !heroSection ||
        !expertiseSection ||
        !projectsSection ||
        !caseSection ||
        !dissolveSection ||
        !faqSection
      ) return;

      const images = [
        heroSection.querySelector("#image-hero-01"),
        heroSection.querySelector("#image-hero-02"),
        heroSection.querySelector("#image-hero-03"),
        heroSection.querySelector("#image-hero-04"),
        heroSection.querySelector("#image-hero-05"),
        heroSection.querySelector("#image-hero-06"),
        heroSection.querySelector("#image-hero-07"),
      ];

      if (images.some((image) => !image)) return;

      const title = heroSection.querySelector("#hero-title");
      const subTitle = heroSection.querySelector("#hero-subtitle");
      const menu = document.querySelector("#menu-button");

      const number = projectsSection.querySelector<HTMLElement>(
        "#projects-number"
      );

      const description = projectsSection.querySelector(
        "#projects-description"
      );

      const panels = gsap.utils.toArray<HTMLElement>(
        caseSection.querySelectorAll(".case-panel")
      );

      if (panels.length === 0) return;

      const galleryImages = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".case-image-wrapper")
      );

      if (galleryImages.some((image) => !image)) return;

      gsap.set(images, {
        scale: 0.5,
        autoAlpha: 0,
        x: 0,
        y: 0,
        rotation: 0,
        transformOrigin: "center center",
      });

      gsap.set([title, subTitle, menu].filter(Boolean), {
        autoAlpha: 0,
        y: 40,
      });

      gsap.set(expertiseSection, {
        y: () => window.innerHeight,
      });

      gsap.set(number, {
        scale: 1,
        rotation: 0,
        color: "#fff",
        transformOrigin: "center center",
      });

      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete: createScrollAnimations,
      });

      intro.to(images, {
        scale: 1,
        autoAlpha: 1,
        duration: 1.3,
        stagger: 0.2,
      });

      intro.to(subTitle, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
      });

      intro.to(title, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
      });

      if (menu) {
        intro.to(menu, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
        });
      }

      function createScrollAnimations() {
        heroTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "+=1400",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        const firstGroupDuration = 0.35;
        const secondGroupStart = 0.38;

        heroTimeline.to(images[0], {
          x: () => window.innerWidth,
          y: -150,
          rotation: 8,
          autoAlpha: 0,
          duration: firstGroupDuration,
          ease: "none",
        }, 0);

        heroTimeline.to(images[1], {
          x: () => -window.innerWidth,
          y: -100,
          rotation: -48,
          autoAlpha: 0,
          duration: firstGroupDuration,
          ease: "none",
        }, 0);

        heroTimeline.to(images[2], {
          x: -200,
          y: () => -window.innerHeight,
          rotation: 40,
          autoAlpha: 0,
          duration: firstGroupDuration,
          ease: "none",
        }, 0);

        heroTimeline.to(images[3], {
          x: () => window.innerWidth,
          y: 200,
          rotation: -60,
          autoAlpha: 0,
          duration: firstGroupDuration,
          ease: "none",
        }, 0);

        heroTimeline.to(images[4], {
          x: 100,
          y: () => -window.innerHeight,
          rotation: -28,
          autoAlpha: 0,
          duration: 0.45,
          ease: "none",
        }, secondGroupStart);

        heroTimeline.to(images[5], {
          x: () => window.innerWidth,
          y: () => window.innerHeight,
          rotation: -90,
          autoAlpha: 0,
          duration: 0.45,
          ease: "none",
        }, secondGroupStart);

        heroTimeline.to(images[6], {
          x: () => -window.innerWidth,
          y: 150,
          rotation: 100,
          autoAlpha: 0,
          duration: 0.45,
          ease: "none",
        }, secondGroupStart);

        heroTimeline.to(expertiseSection, {
          y: 0,
          duration: 0.62,
          ease: "none",
        }, 0.1);

        projectsTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: projectsSection,
            start: "top top",
            end: "+=200%",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        projectsTimeline.to(number, {
          scale: 20,
          rotation: 90,
          color: "#222",
          duration: 1,
          ease: "none",
        });

        projectsTimeline.to(description, {
          autoAlpha: 0,
          duration: 0.5,
          ease: "none",
        }, 0);

        gsap.set(panels, {
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 1,
          visibility: "visible",
        });

        panels.forEach((panel, index) => {
          gsap.set(panel, {
            yPercent: index === 0 ? 0 : 100,
            zIndex: panels.length - index,
          });
        });

        gsap.set(galleryImages, {
          scale: (index: number) => index === 0 ? 1 : 0.85,
          rotation: (index: number) => index === 0 ? 0 : -18,
          x: (index: number) => index === 0 ? 0 : 60,
          y: (index: number) => index === 0 ? 0 : 30,
          opacity: 1,
          visibility: "visible",
          transformOrigin: "center center",
        });

        galleryTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: caseSection,
            start: "top top",
            end: () =>
              `+=${window.innerHeight * (panels.length - 1)}`,
            pin: true,
            pinSpacing: true,
            scrub: 2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        panels.forEach((panel, index) => {
          if (index === 0) return;

          const previousPanel = panels[index - 1];
          const currentImage = galleryImages[index];

          if (!currentImage) return;

          galleryTimeline!.set(panel, {
            zIndex: panels.length + index,
            visibility: "visible",
          });

          galleryTimeline!.to(panel, {
            yPercent: 0,
            duration: 1.5,
            ease: "none",
          });

          galleryTimeline!.to(
            currentImage,
            {
              rotation: -7,
              scale: 1,
              x: 0,
              y: 0,
              duration: 1.5,
              ease: "none",
            },
            "<"
          );

          galleryTimeline!.set(previousPanel, {
            visibility: "hidden",
          });
        });

        if (caseDetailSection) {
          const colorPanels = gsap.utils.toArray<HTMLElement>(
            caseDetailSection.querySelectorAll(".case-detail-panel")
          );

          const deckWrappers = gsap.utils.toArray<HTMLElement>(
            caseDetailSection.querySelectorAll(
              ".case-detail-image-wrapper"
            )
          );

          gsap.set(colorPanels, {
            clipPath: (index: number) =>
              index === 0
                ? "inset(0% 0% 0% 0%)"
                : "inset(0% 100% 0% 0%)",
          });

          gsap.set(deckWrappers, {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            yPercent: (index: number) => index === 0 ? 0 : 110,
            scale: (index: number) => index === 0 ? 1 : 0.94,
            rotation: (index: number) => index === 0 ? 0 : 8,
            zIndex: (index: number) => index + 1,
            autoAlpha: 1,
            transformOrigin: "center center",
            willChange: "transform",
          });

          if (colorPanels.length > 0 || deckWrappers.length > 0) {
            const colorTransitions = Math.max(
              colorPanels.length - 1,
              0
            );

            const imageTransitions = Math.max(
              deckWrappers.length - 1,
              0
            );

            const totalTransitions =
              colorTransitions + imageTransitions;

            caseDetailTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: caseDetailSection,
                start: "top top",
                end: () => `+=${window.innerHeight * Math.max(totalTransitions, 1)}`,
                pin: true,
                pinSpacing: true,
                scrub: 1.2,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            colorPanels.forEach((panel, index) => {
              if (index === 0) return;

              caseDetailTimeline!.to(
                panel,
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1,
                  ease: "none",
                },
                index - 1
              );
            });

            const deckStart = colorTransitions;

            deckWrappers.forEach((wrapper, index) => {
              if (index === 0) return;

              const previousWrapper = deckWrappers[index - 1];
              const position = deckStart + index - 1;

              caseDetailTimeline!.to(
                wrapper,
                {
                  yPercent: 0,
                  scale: 1,
                  rotation: 0,
                  duration: 1,
                  ease: "none",
                },
                position
              );

              caseDetailTimeline!.to(
                previousWrapper,
                {
                  yPercent: -7,
                  scale: 0.96,
                  rotation: -3,
                  duration: 1,
                  ease: "none",
                },
                position
              );
            });
          }
        }

        if (dissolveSection) {
          const pixels = gsap.utils.toArray<HTMLElement>(
            dissolveSection.querySelectorAll(".dissolve-pixel")
          );

          if (pixels.length > 0) {
            const shuffledPixels = gsap.utils.shuffle([...pixels]);
            const revealPixels = shuffledPixels;
            const dissolvePixels = shuffledPixels.slice(0, 90);

            gsap.set(pixels, {
              scale: 0,
              autoAlpha: 0,
              transformOrigin: "center center",
            });

            dissolveTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: dissolveSection,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });

            dissolveTimeline.to(revealPixels, {
              scale: 1,
              autoAlpha: 1,
              duration: 1,
              stagger: {
                each: 0.015,
                from: "random",
              },
              ease: "power2.out",
            });

            dissolveTimeline.to(dissolvePixels, {
              scale: 0,
              autoAlpha: 0,
              duration: 1,
              stagger: {
                each: 0.015,
                from: "random",
              },
              ease: "power2.in",
            });
          }
        }

        if (aboutSection) {
          const aboutTeamImages = gsap.utils.toArray<HTMLElement>(
            aboutSection.querySelectorAll(".about-team-image")
          );

          gsap.set(aboutTeamImages, {
            scale: 1.12,
            transformOrigin: "center center",
          });

          aboutTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: aboutSection,
              start: "top 75%",
              end: "bottom 70%",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          });

          aboutTimeline.to(
            aboutTeamImages,
            {
              scale: 1,
              duration: 1,
              stagger: 0.35,
              ease: "none",
            },
            0.5
          );
        }

        if (faqSection) {
          const faqHeader = faqSection.querySelector<HTMLElement>(
            ".faq-header"
          );

          const faqItems = gsap.utils.toArray<HTMLElement>(
            faqSection.querySelectorAll(".faq-item")
          );

          if (faqHeader && faqItems.length > 0) {
            gsap.set(faqHeader, {
              y: 40,
              autoAlpha: 0,
            });

            gsap.set(faqItems, {
              y: 80,
              autoAlpha: 0,
            });

            faqTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: faqSection,
                start: "top top",
                end: () =>
                  `+=${window.innerHeight * (faqItems.length + 1)}`,
                pin: true,
                pinSpacing: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            faqTimeline.to(faqHeader, {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              ease: "none",
            });

            faqItems.forEach((item, index) => {
              faqTimeline!.to(
                item,
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 1,
                  ease: "none",
                },
                index + 0.5
              );
            });
          }
        }

        ScrollTrigger.refresh();

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }
    }, container);

    return () => {
      heroTimeline?.scrollTrigger?.kill();
      heroTimeline?.kill();

      projectsTimeline?.scrollTrigger?.kill();
      projectsTimeline?.kill();

      galleryTimeline?.scrollTrigger?.kill();
      galleryTimeline?.kill();

      caseDetailTimeline?.scrollTrigger?.kill();
      caseDetailTimeline?.kill();

      dissolveTimeline?.scrollTrigger?.kill();
      dissolveTimeline?.kill();

      aboutTimeline?.scrollTrigger?.kill();
      aboutTimeline?.kill();

      faqTimeline?.scrollTrigger?.kill();
      faqTimeline?.kill();

      ctx.revert();
    };
  }, [containerRef]);
}
