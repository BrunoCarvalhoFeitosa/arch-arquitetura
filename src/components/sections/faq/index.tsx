
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { faqItems } from "@/lib/data";
import ChevronUpIcon from "@/components/ui/icons/chevron-up";
import ChevronDownIcon from "@/components/ui/icons/chevron-down";
import LeftBracketIcon from "@/components/ui/icons/left-bracket";
import RightBracketIcon from "@/components/ui/icons/right-bracket";

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleAccordion = (index: number) => {
    const currentContent = contentRefs.current[index];

    if (!currentContent) return;

    const isOpen = activeIndex === index;

    if (activeIndex !== null) {
      const previousContent = contentRefs.current[activeIndex];

      if (previousContent) {
        gsap.killTweensOf(previousContent);

        gsap.to(previousContent, {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
    }

    if (isOpen) {
      setActiveIndex(null);
      return;
    }

    gsap.killTweensOf(currentContent);

    setActiveIndex(index);

    gsap.set(currentContent, {
      height: "auto",
      opacity: 1,
    });

    const height = currentContent.offsetHeight;

    gsap.fromTo(
      currentContent,
      {
        height: 0,
        opacity: 0,
      },
      {
        height,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out",
        onComplete: () => {
          gsap.set(currentContent, {
            height: "auto",
          });
        },
      }
    );
  };

  return (
    <section
      id="faq-section"
      className="relative py-16 md:py-40 xl:py-5 2xl:py-32 px-6 w-full min-h-screen bg-[#141414]"
    >
      <div className="mx-auto max-w-3xl">
        <div className="faq-header w-full flex flex-col justify-center">
          <span className="flex items-center text-zinc-700">
            <LeftBracketIcon
              width="16"
              height="16"
              fill="#3F3F46"
            />
            FAQ
            <RightBracketIcon
              width="16"
              height="16"
              fill="#3F3F46"
            />
          </span>
          <h5 className="mt-4 w-fit p-1 bg-zinc-700 font-suisse text-xl md:text-4xl tracking-tighter leading-none text-white">
            Tudo começa com uma boa conversa.
          </h5>
          <p className="mt-4 max-w-xl text-xs md:text-sm md:leading-6 text-zinc-400">
            Da arquitetura à escolha do último detalhe, reunimos
            tudo o que você precisa saber sobre nossa forma de
            projetar, desenvolver e transformar imóveis em
            espaços completos.
          </p>
        </div>

        <div className="pt-12 lg:pt-6 2xl:pt-16 w-full flex flex-col">
          {faqItems.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="faq-item flex flex-col border-b border-zinc-800"
              >
                <button
                  type="button"
                  onClick={() => handleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="relative py-2.5 2xl:py-6 pr-12 text-left cursor-pointer"
                >
                  <h6 className="font-suisse text-xs md:text-xl tracking-tighter text-white">
                    {item.question}
                  </h6>
                  <span className="absolute top-1/2 -translate-y-1/2 right-4">
                    {isOpen ? (
                      <ChevronUpIcon
                        width="18"
                        height="18"
                        stroke="#FFF"
                      />
                    ) : (
                      <ChevronDownIcon
                        width="18"
                        height="18"
                        stroke="#FFF"
                      />
                    )}
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  ref={(element) => { contentRefs.current[index] = element; }}
                  aria-hidden={!isOpen}
                  className="h-0 overflow-hidden opacity-0"
                >
                  <p className="max-w-2xl pb-7 pr-8 text-xs leading-5 text-zinc-400">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
